// 미운 아기 오리 / props: the eggs (a cup and a cap that flips off on its own pivot), the loose shell cap that rolls,
// a tear, ice shards. Paper cards built in code; each a function with options (shared-library ready).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, D2, PROFILE, pivot } from '../../lib/actor.js';
import { INK } from './ink.js';

const zig = (w, y, n = 7, a = 0.05) => Array.from({ length: n + 1 }, (_, i) => [-w + (2 * w * i) / n, y + (i % 2 ? a : -a)]);
const eggPts = (w, h, y0, y1, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const a = Math.PI * 2 * i / n, y = h / 2 - Math.cos(a) * h / 2, x = Math.sin(a) * w / 2 * (1 - 0.18 * (y / h)); if (y >= y0 && y <= y1) o.push([x, y]); } return o; };

/** An egg: { group, cap (pivot: rotate to flip it off), cup, wobble(rad) }. w x h units, a speckle or not. */
export function buildEgg(H, { w = 0.32, h = 0.42, col = '#f6efdc', speck = '#d9cdb2', name = 'egg', ppu = 380 } = {}) {
  const K = actorKit(H, { T: 0.012, ppu, edge: 0.005, edgeColor: '#fffaf0', depth: 0.2, shade: '#5a4a30' });
  const g = new THREE.Group(); g.name = name; const rock = pivot(g, 0, 0, 0, `${name} rock`);
  const mid = h * 0.55, paintOf = (P) => { P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.04), 0.4); P.marks('dot', { color: speck, alpha: 0.7, size: 0.018, density: 0.5 }); P.innerShade('#5a4a30', { alpha: 0.18, blurPx: 5 }); };
  // the cup: the egg's lower part with a zigzag top (a cross: two planes)
  const cupOutline = (sideW) => { const lo = eggPts(sideW, h, 0, mid), right = lo.filter(([x]) => x >= 0), left = lo.filter(([x]) => x < 0); return [...right.sort((a, b) => a[1] - b[1]), ...zig(sideW * 0.5 * (1 - 0.18 * mid / h), mid).reverse(), ...left.sort((a, b) => b[1] - a[1])]; };
  const cup = K.card([cupOutline(w), paintOf], { parent: rock, name: `${name} cup` });
  const cupS = K.card([cupOutline(w * 0.92), paintOf], { parent: rock, ry: PROFILE, z: 0, name: `${name} cup side` });
  cupS.userData.card.slot = 9900 + Math.round(w * 1000); cup.userData.card.slot = cupS.userData.card.slot;
  // the cap: the upper part with a zigzag bottom, on a pivot at its rim
  const cap = pivot(rock, w * 0.42, mid, 0, `${name} cap`);
  const capOutline = (sideW) => { const up = eggPts(sideW, h, mid, h); const right = up.filter(([x]) => x >= 0).sort((a, b) => a[1] - b[1]), left = up.filter(([x]) => x < 0).sort((a, b) => b[1] - a[1]); return [...zig(sideW * 0.5 * (1 - 0.18 * mid / h), mid), ...right, ...left].map(([x, y]) => [x - w * 0.42, y - mid]); };
  const capF = K.card([capOutline(w), paintOf], { parent: cap, name: `${name} cap` });
  const capS = K.card([capOutline(w * 0.92).map(([x, y]) => [x + w * 0.42, y]), paintOf], { parent: cap, ry: PROFILE, x: -w * 0.42, name: `${name} cap side` });
  capS.userData.card.slot = capF.userData.card.slot = 9950 + Math.round(w * 1000);
  return { group: g, rock, cap, cup, capF, capS, h, w,
    /** 0 = whole, 1 = the cap flipped off beside it */
    open(k) { cap.rotation.z = -k * 2.2; cap.position.y = mid + Math.sin(Math.PI * Math.min(1, k)) * h * 0.4; cap.visible = true; },
    wobble(a) { rock.rotation.z = a; } };
}

/** A loose shell cap (the hatchling's hat once it falls): a small cupped card standing on its rim. */
export function buildShellCap(H, { r = 0.25, name = 'shell cap' } = {}) {
  const K = actorKit(H, { T: 0.012, ppu: 400, edge: 0.005, edgeColor: '#fffaf0', depth: 0.2, shade: '#5a4a30' });
  const g = new THREE.Group(); g.name = name; const roll = pivot(g, 0, r * 0.45, 0, `${name} roll`);
  const pc = K.piece((c, ink) => { c.translate(0, r * 0.45); c.fillStyle = ink(INK.ring); blob(c, [[-r * 0.85, 0], [-r * 0.7, r * 0.5], [-r * 0.3, r * 0.8], [r * 0.25, r * 0.82], [r * 0.7, r * 0.5], [r * 0.85, 0], [r * 0.55, -r * 0.12], [r * 0.3, r * 0.04], [0, -r * 0.14], [-r * 0.3, r * 0.04], [-r * 0.55, -r * 0.12]]); c.translate(0, -r * 0.45); }, r * 1.9, r * 1.5, name, { layer: { depth: 0.4 } });
  K.card(pc, { parent: roll, y: -r * 0.45, name, back: (P) => P.fill('#efe6d4') });
  return { group: g, roll };
}

/** A tear: a small blue drop. */
export function buildTear(H, { s = 0.06 } = {}) {
  const K = actorKit(H, { T: 0.004, ppu: 900, edge: 0.002, edgeColor: '#e6f6fb', depth: 0.1, shade: '#20506a' });
  const g = new THREE.Group(); g.name = 'tear';
  K.card(K.piece((c, ink) => { c.fillStyle = ink(INK.tear); blob(c, [[0, s * 2], [s * 0.7, s * 0.6], [0, 0], [-s * 0.7, s * 0.6]]); c.fillStyle = ink('#e6f6fb', 'print'); D2.ell(c, -s * 0.2, s * 0.7, s * 0.18, s * 0.25); }, s * 1.8, s * 2.2, 'tear', { layer: { depth: 0.3 }, soft: 0 }), { parent: g, name: 'tear' });
  return { group: g };
}

/** An ice shard: a flat cut piece of the frozen pond (laid; it tips up when the ice cracks). */
export function buildShard(H, { pts, name = 'ice shard' } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 160, edge: 0.01, edgeColor: '#ffffff', depth: 0.25, shade: '#4a6a8a' });
  const g = new THREE.Group(); g.name = name; const tip = pivot(g, 0, 0, 0, `${name} tip`);
  K.card([pts, (P) => { P.gradient('#b9d9e8', '#dcedf4', 0.4); P.marks('tick', { color: '#ffffff', alpha: 0.7, size: 0.1, density: 0.4, angle: 0.3, width: 1.2 }); P.innerShade('#4a6a8a', { alpha: 0.2, blurPx: 5 }); }], { parent: tip, rx: -Math.PI / 2, name, back: false });
  return { group: g, tip };
}
