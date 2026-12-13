// Make folded solids from the two drawings of a puppet part. The original pivots, expression
// switches and hand anchors stay in place. Only paper made by actorKit is eligible.
import * as THREE from 'three';
import { critterHead } from './critters.js';
import { portrait } from './portraits.js';

const clamp = THREE.MathUtils.clamp;
const label = m => m.name.toLowerCase().replace(/\s*\(.*/, '').trim();
const side = m => Math.abs(Math.sin(m.rotation.y)) > 0.97;

// Horizontal sections of a cut shape. Use the outermost intersections for the core;
// the cut print above it keeps the small notches (curls, fingers, scalloped hems).
function sections(outline, steps) {
  const ys = outline.map(p => p[1]), lo = Math.min(...ys), hi = Math.max(...ys);
  const rows = [];
  for (let j = 0; j <= steps; j++) {
    const y = lo + (hi - lo) * clamp(j / steps, 0.018, 0.982);
    let left = Infinity, right = -Infinity;
    for (let i = 0; i < outline.length; i++) {
      const [x0, y0] = outline[i], [x1, y1] = outline[(i + 1) % outline.length];
      if ((y0 > y) === (y1 > y)) continue;
      const x = x0 + (x1 - x0) * (y - y0) / (y1 - y0);
      left = Math.min(left, x); right = Math.max(right, x);
    }
    if (left < right) rows.push({ y, x: (left + right) / 2, r: (right - left) / 2 });
  }
  return rows;
}

// A flat front panel, two bevels and a tapered back. Each edge has its own normals.
// The front of the volume ends exactly on the underside of the printed layer.
function fold(m, kind, profile, tint, eyeCups) {
  const { outline, thickness, color } = m.userData.card;
  const rows = sections(outline, kind === 'head' ? 8 : 12);
  // The two cups close the top independently. Do not span the gap between them.
  if (eyeCups && kind === 'head') rows.splice(6);
  if (rows.length < 2) return;
  const width = 2 * Math.max(...rows.map(row => row.r)), height = rows.at(-1).y - rows[0].y;
  const span = Math.min(width, height);
  if (span < thickness * 1.3) return;
  const across = kind === 'flank', head = kind === 'head', limb = kind === 'limb';
  const ratio = { head: 0.69, trunk: 0.58, flank: 0.55, limb: 0.68, shoe: 0.63, lock: 0.28, nose: 0.54, wing: 0.2 }[kind];
  let depth = span * ratio;
  if (profile) {
    const xs = profile.userData.card.outline.map(p => p[0]);
    depth = clamp(Math.max(...xs) - Math.min(...xs), 0.8 * depth, depth * 1.26);
  }
  const advance = across || limb ? depth * 0.5 : kind === 'nose' ? depth * 0.65 : 0;
  // Move the print in local coordinates without changing the animation's frame.
  if (advance) m.geometry = m.geometry.clone().translate(0, 0, advance);
  const front = advance - thickness / 2, positions = [], uv = [], colors = [];
  const paint = new THREE.Color(tint || profile?.userData.card.color || color || '#c79962');
  const edge = new THREE.Color(color || tint || '#c79962');
  const white = new THREE.Color('#ffefcf');
  const ring = ({x, y, r}) => {
    const d = depth * clamp(Math.pow(2 * r / width, head ? 0.5 : 0.8), 0.27, 1);
    const a = front, b = a - d;
    const k = head ? 0.69 : 0.6;
    const pair = (u, z) => [x + r * u, y, z];
    return [pair(-0.91, a), pair(0.91, a), pair(1, a - 0.19*d), pair(0.96, b + 0.29*d),
      pair(k, b), pair(-k, b), pair(-0.96, b + 0.29*d), pair(-1, a - 0.19*d)];
  };
  const rings = rows.map(ring);
  function triangle(a, b, c, col) {
    for (const p of [a,b,c]) {
      positions.push(...p); uv.push(p[0] + p[2], p[1] - p[2]); colors.push(col.r, col.g, col.b);
    }
  }
  for (let i = 1; i < rings.length; i++) {
    const lower = rings[i-1], upper = rings[i];
    for (let j = 1; j < 8; j++) {
      const next = (j + 1) % 8;
      const ink = (j === 1 || j === 7 ? edge : paint).clone();
      if (j === 3 || j === 5) ink.multiplyScalar(0.87);
      if (i === 1 && kind === 'trunk') ink.lerp(white, 0.16);
      triangle(lower[j], lower[next], upper[next], ink);
      triangle(lower[j], upper[next], upper[j], ink);
    }
  }
  for (const ring of [rings[0].slice().reverse(), rings.at(-1)]) {
    for (let i = 1; i < 7; i++) triangle(ring[0], ring[i], ring[i+1], paint);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  const mat = m.material[1].clone();
  mat.vertexColors = true; mat.color.setScalar(1);
  const solid = new THREE.Mesh(geo, mat);
  solid.name = m.name + ' folded ' + kind;
  solid.castShadow = solid.receiveShadow = true;
  m.add(solid);
  return true;
}

export function foldCast(H, tale) {
  const groups = new Map();
  H.scene.traverse(m => {
    if (!m.userData.actorPrint || !m.name) return;
    const list = groups.get(m.parent) || [];
    groups.set(m.parent, list); list.push(m);
  });
  for (const [parent, cards] of groups) {
    if (portrait(H, tale, parent, cards) || critterHead(H, tale, parent, cards)) continue;
    const eyeCups = (tale === 'frog' || tale === 'frog_prince') && parent.name.includes('frog');
    const find = pattern => cards.find(m => pattern.test(label(m)));
    const skull = find(/\b(skull|head side)$/), hair = find(/\bhair( back)?$/);
    const cross = find(/\b(cross|chest|rump)$/);
    const trunk = find(/\b(body|dress|skirt|coat|robe|breast|torso)(?! side)\b/);
    const profiles = new Set();
    for (const m of cards) {
      const n = label(m);
      let kind, profile, tint;
      if (/\b(mud|soup|ink|sleigh|basket|jar|bowl|cup|pumpkin|lantern|coach)\b/.test(n)) continue;
      if (/\b(face|head)( white)?$/.test(n) && !side(m)) {
        kind = 'head'; profile = skull; tint = hair?.userData.card.color;
      } else if (/\b(body|dress|robe|coat|torso|breast|skirt)\b/.test(n) && !/\bside\b/.test(n)) {
        kind = side(m) ? 'flank' : 'trunk';
        profile = cards.find(p => side(p) && (label(p) === n.replace(/\b(body|dress|robe|coat|torso|skirt)\b/, '$1 side') || label(p) === n.replace(/breast$/, 'side')));
        if (!profile && trunk === m) profile = cards.find(p => side(p) && /\b(body )?side( \d+)?$/.test(label(p)));
      } else if (/\bbody side$/.test(n) && cross && !trunk) {
        kind = 'flank'; profile = cross;
      } else if (/\b(arm|leg|sleeve|trouser)\b/.test(n) && !/\b(side|inner|outer|front)\b/.test(n)) kind = 'limb';
      else if (/\b(foot|shoe|paw)\b/.test(n)) kind = 'shoe';
      else if (/\b(hair|bun|topknot|beard|mane|haunch|wing|tail)\b/.test(n) && !/\b(side|flat)\b/.test(n)) kind = 'lock';
      else if (/\b(muzzle|snout|bill|beak)$/.test(n)) kind = 'nose';
      else if (/\bflank (near|far)$/.test(n)) kind = 'wing';
      if (kind && fold(m, kind, profile, tint, eyeCups) && profile && profile !== m) profiles.add(profile);
    }
    // Keep the profile objects available to costume changes, but don't render a second silhouette.
    for (const p of profiles) p.layers.disable(0);
  }
}
