// native tales / actor: the paper-actor builder. A character is a small 3D paper MODEL (papercraft
// references/mechanisms.md section 12): printed cards in layers, each frontal card with its side card right behind
// it (a T), limbs on pivots beside the body, the back printed, nothing cutting into anything. This file is the
// plumbing every tale's cast shares: drawing helpers for chunky cut shapes, cards with the actor's stock, replacement
// faces (one card per expression, the way stop-motion paper puppets change face), and the clipping check.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, cardClips } from 'papercraft/lib/paperkit-3d.js';

export const PROFILE = -Math.PI / 2;      // a profile card: its +x points forward (+z of the model)
export const D2 = P2.draw2;

/** Fill a smooth closed shape through points (Catmull-Rom): the rounded, chunky outlines of cut paper. */
export function blob(g, pts, k = 1) {
  const n = pts.length; g.beginPath();
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) g.moveTo(p1[0], p1[1]);
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k / 6, p1[1] + (p2[1] - p0[1]) * k / 6, p2[0] - (p3[0] - p1[0]) * k / 6, p2[1] - (p3[1] - p1[1]) * k / 6, p2[0], p2[1]);
  }
  g.closePath(); g.fill();
}
/** A symmetric outline from its right half, top to bottom ([[x >= 0, y], ...]): mirrored to the left. */
export const sym = (half) => [...half, ...half.slice().reverse().filter(([x]) => x > 1e-6).map(([x, y]) => [-x, y])];
/** A printed stroke through points (an eyelid, a mouth, a toe line): flat ink, never part of the cut. */
export function line(g, ink, color, w, pts, smooth = true) {
  g.strokeStyle = ink(color, 'print'); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  if (smooth && pts.length === 3) g.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
  else if (smooth && pts.length === 4) g.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
  else for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
  g.stroke();
}
/** Append a smooth OPEN curve through points to the current path (Catmull-Rom), after a moveTo / lineTo to pts[0]:
 *  for shapes with one straight side (half a face at its fold, a leaf with a cut base). */
export function curveThrough(g, pts) {
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
}
/** Fill ONE tapered ribbon along a smooth path through points (a tail, an arm, a stem, a blade): one fill = one cut
 *  layer with round ends. w0 / w1 = the width at the start / end, or w0 = (u) => width at u (0..1). */
export function ribbon(g, pts, w0, w1 = w0, { n = 10 } = {}) {
  const S = [], wAt = (u) => (typeof w0 === 'function' ? w0(u) : w0 + (w1 - w0) * u) / 2;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      S.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  S.push(pts[pts.length - 1].slice(0, 2));
  const m = S.length - 1, L = [], R = [];
  const dirAt = (i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(m, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  S.forEach((p, i) => { const a = dirAt(i), w = wAt(i / m); L.push([p[0] - Math.sin(a) * w, p[1] + Math.cos(a) * w]); R.push([p[0] + Math.sin(a) * w, p[1] - Math.cos(a) * w]); });
  const cap = (p, a, w, out) => { for (let k = 1; k < 8; k++) { const b = a + Math.PI / 2 - k * Math.PI / 8; out.push([p[0] + Math.cos(b) * w, p[1] + Math.sin(b) * w]); } };
  const path = [...L]; cap(S[m], dirAt(m), wAt(1), path); path.push(...R.reverse()); cap(S[0], dirAt(0) + Math.PI, wAt(0), path);
  g.beginPath(); path.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
  return S;
}
export const ext = (pts) => pts.reduce((e, [x, y]) => ({ x0: Math.min(e.x0, x), x1: Math.max(e.x1, x), y0: Math.min(e.y0, y), y1: Math.max(e.y1, y) }), { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });
/** Keep the part of an outline with lo <= y <= hi (axis 1) or lo <= x <= hi (axis 0): trims a side card to its slot. */
export const band = (pts, lo, hi, axis = 1) => [[lo, 1], [hi, -1]].reduce((poly, [v, s]) => {
  const out = [], ok = (p) => s * (p[axis] - v) >= 0;
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; if (ok(a)) out.push(a); if (ok(a) !== ok(b)) { const t = (v - a[axis]) / (b[axis] - a[axis]); out.push(axis ? [a[0] + (b[0] - a[0]) * t, v] : [v, a[1] + (b[1] - a[1]) * t]); } });
  return out;
}, pts);

/**
 * actorKit(H, { T, ppu, edge, edgeColor, bump, depth, shade }): one actor's stock. T = card thickness (1.5-3 % of its
 * height), ppu = print px per unit, edge = the lit cut edge's width and edgeColor its colour (a lighter tint of the
 * actor, never white), bump = the paper tooth's strength (x the kit's), depth = the layers' lip and shadow size (1 =
 * 0.1 unit), shade = the soft inner shadow of every card. Returns { piece, card, faces }.
 */
export function actorKit(H, { T = 0.06, ppu = 90, edge = 0.04, edgeColor = 'auto', bump = 0.6, depth = 0.6, shade = '#4a2a14' } = {}) {
  let seed = 4000 + Math.round(T * 1e4);
  /** One drawing, cut and printed in layers: draw(g, ink) as paperkit's drawnPiece. Returns [pts, paint]. */
  const piece = (draw, w, h, name, { soft = 0.22, layer = {}, res = null, speckle = 0 } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: res ?? Math.min(640, Math.max(48, 380 / Math.max(w, h))), simplify: 0.7, finish: false, layer: { depth, ...layer }, name });
    const paint = (P) => {
      base(P);
      if (speckle) P.marks('dot', { color: '#2a1608', alpha: speckle, size: 0.02, density: 0.35 });
      if (soft) P.innerShade(shade, { alpha: soft, blurPx: 7 });
    };
    return [pts, paint];
  };
  /** Stand a piece as a card. back: 'mirror' (default), 'kraft', a paint fn or false. cut: another outline for the
   *  geometry (a trimmed side card). ry = PROFILE for a side card. */
  const card = ([pts, paint], { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, parent = null, back = 'mirror', name = '', cut = null, materials = null, k = 1, thick = T, rim = edge, lit = edgeColor } = {}) => {
    const m = makeCard(pts, { paint, paper: H.paper, thickness: thick, edgeWidth: rim, edgeColor: lit, pxPerUnit: ppu * k, seed: ++seed, back, folds: [], geomPts: cut, contact: null, materials, tone: 0.02 });
    for (const mat of [].concat(m.material)) if (mat.normalScale) mat.normalScale.multiplyScalar(bump);       // the lens comes close: a quiet tooth, never plush
    m.userData.actorPrint = true;
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.name = name;
    if (parent) parent.add(m);
    return m;
  };
  /**
   * Replacement faces: one card per expression at the same place, one showing at a time. draw(name) -> piece.
   * Returns { show(name), names, now }. Stop-motion paper puppets change face the same way: the card is swapped.
   */
  const faces = (names, make, place) => {
    const cards = {};
    for (const n of names) { cards[n] = card(make(n), { ...place, name: `${place.name} (${n})` }); cards[n].visible = false; }
    const f = { now: null, names, cards, show(n) { if (n === f.now) return; if (!cards[n]) throw new Error(`actor: no face "${n}" for ${place.name}`); if (f.now) cards[f.now].visible = false; cards[n].visible = true; f.now = n; } };
    f.show(names[0]);
    return f;
  };
  return { piece, card, faces, T, ppu };
}

/** Cards of a model that cut into each other in the pose it is in now: [] for a clean model (kit cardClips). */
export const clips = (group, opts) => cardClips(group, opts);
/** Mark cards as one slotted joint (a tab through a slot is how the real model is built): the check skips the pair. */
export function slotted(id, ...cards) { for (const c of cards) c.userData.card.slot = id; }

/** A group with a pivot placed at (x, y, z): rotate the returned group, add parts to it in pivot-local coordinates. */
export function pivot(parent, x = 0, y = 0, z = 0, name = '') { const g = new THREE.Group(); g.position.set(x, y, z); g.name = name; parent.add(g); return g; }
