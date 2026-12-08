// 골디락스와 곰 세 마리 / the bears' log cottage: a solid folded volume that opens like a dollhouse. Built in code.
//
//   shell    a floor, a back gable wall, two side walls, a two-slope roof (its ridge runs front to back, so the gable end
//            faces the lens), a chimney box through the right slope: every face a card, edge to edge, no gaps
//   facade   the front gable wall on a vertical hinge at its left edge (a dollhouse front): shut, the house is a closed
//            box with a door and two windows (holes, with muntins); open, it swings out to the left and the lens looks in
//   door     on its own hinge in the facade, swings inward
//   inside   the ground floor (kitchen: stove, pot, table, three bowls; parlour: three chairs, a rug) and the loft above
//            (a deck on a front beam, three beds, a toy chest under the back window, a ladder up through the deck)
// Local frame: the origin at the middle of the front sill; x right, y up, the house behind it (z from -D to 0).
// Every prop is a function with options (sizes, colours), so it can move to a shared library later.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';
import { C } from './ink.js';

export const HOUSE = { W: 18, D: 11, HW: 6.4, HE: 8.0, HR: 13.4, T: 0.14 };
const rad = (d) => d * Math.PI / 180;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const ellPts = (cx, cy, rx, ry, n = 28) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });

/** A card maker for the house and its props: one stock, prints at ppu px a unit. */
export function cardMaker(H, { T = 0.1, ppu = 60, edge = 0.025, edgeColor = '#efdcb8', bump = 0.6 } = {}) {
  let seed = 7000;
  return (pts, paint, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, parent = null, back = 'mirror', holes = null, name = '', k = 1, thick = T, shadow = true, rim = edge } = {}) => {
    const m = makeCard(pts, { paint, paper: H.paper, thickness: thick, edgeWidth: rim, edgeColor, pxPerUnit: ppu * k, seed: ++seed, back, folds: [], contact: null, holes, tone: 0.02, effects: 1 });
    for (const mat of [].concat(m.material)) if (mat.normalScale) mat.normalScale.multiplyScalar(bump);
    m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.name = name; m.castShadow = shadow; m.receiveShadow = true;
    if (parent) parent.add(m);
    return m;
  };
}

// ---- prints ------------------------------------------------------------------------------------------------------------------
const logsPaint = (rows = 0.62) => (P) => {
  const { box } = P;
  P.fill(C.logDeep);
  for (let y = box.y0 - rows; y < box.y0 + box.h + rows; y += rows) {
    P.layer((g) => { g.beginPath(); g.ellipse(box.x0 + box.w / 2, y + rows / 2, box.w * 0.62, rows * 0.47, 0, 0, 7); g.rect(box.x0 - 1, y + rows * 0.06, box.w + 2, rows * 0.88); }, (Math.round(y / rows) % 2) ? C.log : P2.shade(C.log, 0.04), { depth: 0.5 });
  }
  P.marks('tick', { color: C.logDeep, alpha: 0.35, size: 0.05, density: 0.6, angle: 0, width: 1.2 });
  P.innerShade('#3a2010', { alpha: 0.22, blurPx: 10 });
};
const logEnds = (P, ys, x, r) => { for (const y of ys) P.layer((g) => D2.ell(g, x, y, r, r), C.logEnd, { depth: 0.6 }); };
const plankPaint = (col = C.plank, w = 0.9, vertical = true) => (P) => {
  const { box, r } = P;
  P.gradient(P2.shade(col, -0.04), P2.shade(col, 0.04), 0.3);
  P.draw((g) => {
    g.strokeStyle = P2.rgba(P2.shade(col, -0.3), 0.6); g.lineWidth = 0.035;
    if (vertical) for (let x = box.x0; x < box.x0 + box.w; x += w) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y0 + box.h); g.stroke(); }
    else for (let y = box.y0; y < box.y0 + box.h; y += w) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x0 + box.w, y); g.stroke(); }
    g.fillStyle = P2.rgba(P2.shade(col, -0.35), 0.5);
    for (let i = 0; i < box.w * box.h * 0.12; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.beginPath(); g.ellipse(x, y, 0.05, 0.025, vertical ? Math.PI / 2 : 0, 0, 7); g.fill(); }
  });
  P.innerShade('#4a2a10', { alpha: 0.18, blurPx: 12 });
};
const wallInside = (P) => {                                  // the parlour's inside: pale limewash over the logs, a painted band
  const { box } = P;
  P.gradient(P2.shade(C.wall, -0.03), P2.shade(C.wall, 0.03), 0.5);
  P.draw((g) => { g.strokeStyle = P2.rgba(C.wallDeep, 0.7); g.lineWidth = 0.05; for (let y = box.y0 + 0.62; y < box.y0 + box.h; y += 0.62) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x0 + box.w, y); g.stroke(); } });
  P.layer([[box.x0 - 0.1, 2.5], [box.x0 + box.w + 0.1, 2.5], [box.x0 + box.w + 0.1, 2.85], [box.x0 - 0.1, 2.85]], C.coral, { depth: 0.3 });
  P.layer((g) => { for (let x = box.x0 + 0.5; x < box.x0 + box.w; x += 1.1) { D2.ell(g, x, 2.675, 0.11, 0.11); } }, C.cream, { depth: 0.2 });
  P.innerShade('#5a3a18', { alpha: 0.2, blurPx: 14 });
};
const shinglePaint = (P) => {
  const { box } = P;
  P.fill(C.roofDeep);
  const rowH = 0.7;
  for (let y = box.y0 + box.h; y > box.y0 - rowH; y -= rowH) {
    const off = (Math.round(y / rowH) % 2) * 0.45;
    P.layer((g) => { for (let x = box.x0 - 1 + off; x < box.x0 + box.w + 1; x += 0.9) { g.beginPath(); g.moveTo(x - 0.45, y); g.lineTo(x - 0.45, y - rowH * 0.55); g.quadraticCurveTo(x - 0.45, y - rowH * 1.05, x, y - rowH * 1.05); g.quadraticCurveTo(x + 0.45, y - rowH * 1.05, x + 0.45, y - rowH * 0.55); g.lineTo(x + 0.45, y); g.closePath(); g.fill(); } },
      (Math.round(y / rowH) % 3) ? C.roof : C.roofLit, { depth: 0.55 });
  }
  P.innerShade('#3a140a', { alpha: 0.25, blurPx: 10 });
};
const stonePaint = (P) => {
  const { box, r } = P;
  P.fill(C.stoneDeep);
  P.layer((g) => { for (let y = box.y0 + 0.2; y < box.y0 + box.h; y += 0.42) for (let x = box.x0 + ((y * 7) % 0.5); x < box.x0 + box.w; x += 0.55) D2.ell(g, x, y, 0.24 + r() * 0.04, 0.17, r() * 0.3); }, C.stone, { depth: 0.6 });
  P.innerShade('#2a2018', { alpha: 0.25, blurPx: 8 });
};
const woodPaint = (col) => (P) => { P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.05), 0.4); P.marks('tick', { color: P2.shade(col, -0.25), alpha: 0.4, size: 0.04, density: 0.5, angle: 0, width: 1.0 }); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 6 }); };
const flatPaint = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0.3); P.innerShade('#3a2010', { alpha: 0.16, blurPx: 6 }); };

// ---- props (each a function with options; returns a group, origin on the floor at its middle) ------------------------------
/** A table: a top on four panels (each panel an apron with two legs cut from one card), so it is a solid from any side. */
export function table(card, { w = 6.4, d = 3.0, h = 1.9, col = C.wood } = {}) {
  const g = new THREE.Group(); g.name = 'table';
  card(rect(-w / 2 - 0.15, 0, w / 2 + 0.15, d + 0.3), (P) => { plankPaint(col, 0.7, false)(P); }, { parent: g, rx: -Math.PI / 2, y: h, z: d / 2 + 0.15, name: 'table top', back: flatPaint(P2.shade(col, -0.2)) });
  const panel = (len) => { const L = 0.22; return [[-len / 2, 0], [-len / 2 + L, 0], [-len / 2 + L, h - 0.4], [len / 2 - L, h - 0.4], [len / 2 - L, 0], [len / 2, 0], [len / 2, h - 0.04], [-len / 2, h - 0.04]]; };
  for (const sz of [-1, 1]) card(panel(w - 0.3), woodPaint(P2.shade(col, -0.08)), { parent: g, z: sz * (d / 2 - 0.12), name: 'table panel', back: woodPaint(P2.shade(col, -0.14)) });
  for (const sx of [-1, 1]) card(panel(d - 0.3), woodPaint(P2.shade(col, -0.12)), { parent: g, x: sx * (w / 2 - 0.3), ry: Math.PI / 2, name: 'table side', back: woodPaint(P2.shade(col, -0.14)) });
  g.userData.top = h;
  return g;
}
/** A bowl of porridge: a bowl in two crossed profile cards, the porridge a flat disc at the rim. size = rim radius. */
export function bowl(card, { r = 0.5, col = C.bowlA, band = C.cream, fill = true } = {}) {
  const g = new THREE.Group(); g.name = 'bowl';
  const h = r * 0.62;
  const shape = [[-r, h], [r, h], ...Array.from({ length: 11 }, (_, i) => { const a = (i + 1) / 12 * Math.PI; return [Math.cos(a) * r, h - Math.sin(a) * h * 0.96]; })];
  const paint = (P) => { P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.08), 0.2); P.layer([[-r, h * 0.62], [r, h * 0.62], [r, h * 0.78], [-r, h * 0.78]], band, { depth: 0.3 }); P.innerShade('#1a1010', { alpha: 0.25, blurPx: 5 }); };
  const a = card(shape, paint, { parent: g, name: 'bowl', k: 2.4, thick: 0.03 });
  const b = card(shape, paint, { parent: g, ry: Math.PI / 2, name: 'bowl side', k: 2.4, thick: 0.03 });
  a.userData.card && (a.userData.card.slot = 8801); b.userData.card && (b.userData.card.slot = 8801);
  card(ellPts(0, 0, r * 0.99, r * 0.99, 30), flatPaint(P2.shade(col, 0.25)), { parent: g, rx: -Math.PI / 2, y: h + 0.008, name: 'bowl inside', k: 2.4, thick: 0.015, back: false, shadow: false });
  const top = card(ellPts(0, 0, r * 0.96, r * 0.96, 30), (P) => { P.gradient(C.porridgeDeep, C.porridge, 0.6); P.marks('dot', { color: '#fff6dc', alpha: 0.6, size: 0.05, density: 0.4 }); P.innerShade('#6a4a20', { alpha: 0.25, blurPx: 4 }); },
    { parent: g, rx: -Math.PI / 2, y: h + 0.024, name: 'porridge', k: 2.4, thick: 0.015, back: false });
  const rim = card(ellPts(0, 0, r, r, 30), flatPaint(P2.shade(col, -0.2)), { parent: g, rx: -Math.PI / 2, y: 0.015, name: 'bowl foot', k: 1, thick: 0.02, back: false, shadow: false });
  g.userData = { r, h, porridge: top, rim };
  top.visible = fill;
  return g;
}
/** A chair: a seat on a front panel and a back panel (legs and the backrest cut from one card), two side rails.
 *  kind: 'plain' | 'cushion' (a puffy seat) ; parts are named for the small chair that breaks. */
export function chair(card, { seat = 1.4, w = 1.8, d = 1.6, back = 1.8, col = C.wood, cushion = null, heart = true } = {}) {
  const g = new THREE.Group(); g.name = 'chair';
  const L = Math.max(0.14, w * 0.1), parts = {};
  const legsPanel = (len, top) => [[-len / 2, 0], [-len / 2 + L, 0], [-len / 2 + L, top - 0.3], [len / 2 - L, top - 0.3], [len / 2 - L, 0], [len / 2, 0], [len / 2, top], [-len / 2, top]];
  parts.front = new THREE.Group(); parts.front.position.z = d / 2 - 0.08; g.add(parts.front);
  card(legsPanel(w, seat - 0.06), woodPaint(P2.shade(col, -0.06)), { parent: parts.front, name: 'chair front', back: woodPaint(P2.shade(col, -0.14)) });
  parts.back = new THREE.Group(); parts.back.position.z = -d / 2 + 0.08; g.add(parts.back);
  const bk = [[-w / 2, 0], [-w / 2 + L, 0], [-w / 2 + L, seat - 0.3], [w / 2 - L, seat - 0.3], [w / 2 - L, 0], [w / 2, 0], [w / 2, seat + back * 0.86], [w * 0.3, seat + back], [-w * 0.3, seat + back], [-w / 2, seat + back * 0.86]];
  const hh = heart ? [[[0, seat + back * 0.35], [w * 0.16, seat + back * 0.55], [w * 0.13, seat + back * 0.68], [0, seat + back * 0.62], [-w * 0.13, seat + back * 0.68], [-w * 0.16, seat + back * 0.55]]] : null;
  card(bk, woodPaint(col), { parent: parts.back, name: 'chair back', holes: hh, back: woodPaint(P2.shade(col, -0.12)) });
  parts.sides = [-1, 1].map((sx) => { const s = new THREE.Group(); s.position.x = sx * (w / 2 - 0.08); g.add(s); card(rect(-d / 2 + 0.1, seat - 0.34, d / 2 - 0.1, seat - 0.06), woodPaint(P2.shade(col, -0.1)), { parent: s, ry: Math.PI / 2, name: 'chair rail' }); return s; });
  parts.seat = new THREE.Group(); parts.seat.position.y = seat; g.add(parts.seat);
  card(rect(-w / 2 - 0.05, 0, w / 2 + 0.05, d + 0.04), woodPaint(P2.shade(col, 0.06)), { parent: parts.seat, rx: -Math.PI / 2, z: d / 2 + 0.02, name: 'chair seat', back: flatPaint(P2.shade(col, -0.2)) });
  if (cushion) {
    parts.cushion = new THREE.Group(); parts.cushion.position.y = seat + 0.05; g.add(parts.cushion);
    const cw = w * 0.5, ch = 0.5;
    const cpts = [[-cw, 0], [cw, 0], [cw * 1.02, ch * 0.5], [cw * 0.8, ch], [-cw * 0.8, ch], [-cw * 1.02, ch * 0.5]];
    const cp = (P) => { P.gradient(P2.shade(cushion, -0.1), P2.shade(cushion, 0.08), 0.1); P.marks('dot', { color: P2.shade(cushion, 0.25), alpha: 0.7, size: 0.06, density: 0.5 }); P.innerShade('#4a1a20', { alpha: 0.3, blurPx: 8 }); };
    for (const sz of [-1, 1]) card(cpts, cp, { parent: parts.cushion, z: sz * (d / 2 - 0.12), name: 'cushion side' });
    for (const sx of [-1, 1]) card(cpts.map(([x, y]) => [x * (d - 0.24) / (2 * cw), y]), cp, { parent: parts.cushion, x: sx * (w / 2 - 0.1), ry: Math.PI / 2, name: 'cushion end' });
    card(rect(-w / 2 + 0.1, 0, w / 2 - 0.1, d - 0.24), cp, { parent: parts.cushion, rx: -Math.PI / 2, y: ch * 0.98, z: d / 2 - 0.12, name: 'cushion top' });
  }
  g.userData = { seat, w, d, back, parts };
  return g;
}
/** A bed: headboard and footboard, two side rails, a mattress (top + sides), a pillow and a quilt on a hinge at the foot
 *  (the quilt lifts at the head). len along -z from the foot (z = 0) to the head. */
export function bed(card, { len = 4.4, w = 2.6, top = 1.2, head = 2.2, foot = 1.4, col = C.wood, quilt = C.quilt, quiltB = C.quiltB, sheet = C.sheet, puffy = 0.3 } = {}) {
  const g = new THREE.Group(); g.name = 'bed';
  const board = (h) => [[-w / 2 - 0.1, 0], [w / 2 + 0.1, 0], [w / 2 + 0.1, h * 0.86], [w * 0.25, h], [-w * 0.25, h], [-w / 2 - 0.1, h * 0.86]];
  card(board(top + head - 1.0), woodPaint(col), { parent: g, z: -len, name: 'headboard', back: woodPaint(P2.shade(col, -0.12)) });
  card(board(top + foot - 1.0), woodPaint(col), { parent: g, z: 0, name: 'footboard', back: woodPaint(P2.shade(col, -0.12)) });
  for (const sx of [-1, 1]) card(rect(0.1, top - 0.5, len - 0.1, top - 0.12), woodPaint(P2.shade(col, -0.1)), { parent: g, x: sx * (w / 2), ry: Math.PI / 2, name: 'bed rail' });
  const mattress = new THREE.Group(); mattress.position.y = top; g.add(mattress);
  card(rect(-w / 2, 0, w / 2, len - 0.12), flatPaint(sheet, 0.03), { parent: mattress, rx: -Math.PI / 2, z: -0.06, y: puffy, name: 'mattress top', back: false });
  for (const sx of [-1, 1]) card(rect(0.06, -0.12, len - 0.06, puffy), flatPaint(P2.shade(sheet, -0.04)), { parent: mattress, x: sx * (w / 2 - 0.02), ry: Math.PI / 2, name: 'mattress side' });
  card(rect(-w / 2, -0.12, w / 2, puffy), flatPaint(P2.shade(sheet, -0.06)), { parent: mattress, z: -0.08, name: 'mattress end' });
  const pillow = card([[-w * 0.36, 0], [w * 0.36, 0], [w * 0.4, 0.4], [w * 0.36, 0.8], [-w * 0.36, 0.8], [-w * 0.4, 0.4]], (P) => { P.gradient('#f4ead8', '#fffaf0', 0.5); P.innerShade('#6a5030', { alpha: 0.2, blurPx: 6 }); },
    { parent: mattress, rx: -rad(62), y: puffy + 0.06, z: -len + 0.45, name: 'pillow', back: flatPaint('#efe4d0') });
  // the quilt: hinged at the foot, its head end lifts
  const qp = new THREE.Group(); qp.position.set(0, top + puffy + 0.06, 0.02); g.add(qp);
  const qlen = len * 0.68;
  card(rect(-w / 2 - 0.12, 0, w / 2 + 0.12, qlen), (P) => {
    const { box } = P;
    P.fill(quilt);
    P.layer((gg) => { const s = 0.62; for (let y = box.y0; y < box.y0 + box.h; y += s) for (let x = box.x0 + ((Math.round(y / s) % 2) ? s : 0); x < box.x0 + box.w; x += 2 * s) D2.rect(gg, x + 0.04, y + 0.04, s - 0.08, s - 0.08); }, quiltB, { depth: 0.4 });
    P.layer([[box.x0, box.y0 + box.h - 0.4], [box.x0 + box.w, box.y0 + box.h - 0.4], [box.x0 + box.w, box.y0 + box.h], [box.x0, box.y0 + box.h]], sheet, { depth: 0.4 });
    P.innerShade('#4a1a10', { alpha: 0.22, blurPx: 9 });
  }, { parent: qp, rx: -Math.PI / 2, name: 'quilt', back: flatPaint(P2.shade(quilt, -0.15)) });
  for (const sx of [-1, 1]) card(rect(0, -0.32, qlen, 0.02), flatPaint(P2.shade(quilt, -0.1)), { parent: qp, x: sx * (w / 2 + 0.12), ry: Math.PI / 2, name: 'quilt fall' });
  g.userData = { len, w, top: top + puffy, quilt: qp, qlen, pillowZ: -len + 0.7 };
  return g;
}
/** A stove: an iron box (front with an oven door, top, sides), a stone hearth slab, a pot on the hob. */
export function stove(card, { w = 2.6, d = 2.0, h = 2.2 } = {}) {
  const g = new THREE.Group(); g.name = 'stove';
  const iron = (P) => { P.gradient(C.iron, C.ironLit, 0.2); P.innerShade('#000000', { alpha: 0.3, blurPx: 6 }); };
  card(rect(-w / 2, 0, w / 2, h), (P) => { iron(P); P.layer(rect(-w * 0.32, h * 0.18, w * 0.32, h * 0.62), '#2e2a28', { depth: 0.5 }); P.layer(ellPts(0, h * 0.4, w * 0.12, h * 0.1), C.fire, { depth: 0.4 }); P.layer(rect(-w * 0.45, h * 0.74, w * 0.45, h * 0.8), C.ironLit, { depth: 0.3 }); }, { parent: g, z: d / 2, name: 'stove front' });
  for (const sx of [-1, 1]) card(rect(-d / 2, 0, d / 2, h), iron, { parent: g, x: sx * w / 2, ry: Math.PI / 2, name: 'stove side' });
  card(rect(-w / 2, 0, w / 2, h), iron, { parent: g, z: -d / 2, name: 'stove back' });
  card(rect(-w / 2 - 0.1, 0, w / 2 + 0.1, d + 0.2), (P) => { P.gradient('#3a3634', '#58504a', 0.4); P.layer(ellPts(0, d * 0.55, w * 0.22, w * 0.22), '#2a2624', { depth: 0.4 }); }, { parent: g, rx: -Math.PI / 2, y: h, z: d / 2 + 0.1, name: 'stove top' });
  // the pot (crossed profile cards and a lid)
  const pw = 0.8, ph = 0.9, pot = new THREE.Group(); pot.position.set(0, h, 0.0); g.add(pot);
  const potPts = [[-pw, 0.06], [-pw * 1.02, ph * 0.9], [-pw * 1.18, ph * 0.9], [-pw * 1.18, ph], [pw * 1.18, ph], [pw * 1.18, ph * 0.9], [pw * 1.02, ph * 0.9], [pw, 0.06], [pw * 0.9, 0]];
  potPts.push([-pw * 0.9, 0]);
  for (const ry of [0, Math.PI / 2]) card(potPts, (P) => { P.gradient('#5a5452', '#7c7470', 0.2); P.innerShade('#000', { alpha: 0.3, blurPx: 5 }); }, { parent: pot, ry, name: 'pot', k: 1.6 });
  card(ellPts(0, 0, pw * 1.15, pw * 1.15), (P) => { P.gradient('#625a56', '#8a827c', 0.5); P.layer(ellPts(0, 0, 0.16, 0.16), '#3a3432', { depth: 0.5 }); }, { parent: pot, rx: -Math.PI / 2, y: ph + 0.02, name: 'pot lid', k: 1.6 });
  g.userData = { pot, potTop: h + ph };
  return g;
}
/** A ladder: two rails and rungs cut from one card (the gaps are holes). */
export function ladder(card, { h = 6.6, w = 1.3, col = C.pine } = {}) {
  const holes = []; for (let y = 0.25; y < h - 0.5; y += 0.7) holes.push(rect(-w / 2 + 0.17, y, w / 2 - 0.17, y + 0.52));
  const g = new THREE.Group(); g.name = 'ladder';
  card(rect(-w / 2, 0, w / 2, h), woodPaint(col), { parent: g, holes, name: 'ladder', back: woodPaint(P2.shade(col, -0.1)) });
  return g;
}
/** A box (a toy chest): four sides and a lid. */
export function chest(card, { w = 1.8, d = 1.1, h = 1.0, col = C.wood, band = C.coral } = {}) {
  const g = new THREE.Group(); g.name = 'chest';
  const p = (P) => { woodPaint(col)(P); P.layer(rect(P.box.x0, h * 0.62, P.box.x0 + P.box.w, h * 0.74), band, { depth: 0.3 }); };
  for (const sz of [-1, 1]) card(rect(-w / 2, 0, w / 2, h), p, { parent: g, z: sz * d / 2, name: 'chest side' });
  for (const sx of [-1, 1]) card(rect(-d / 2, 0, d / 2, h), p, { parent: g, x: sx * w / 2, ry: Math.PI / 2, name: 'chest end' });
  card(rect(-w / 2 - 0.06, 0, w / 2 + 0.06, d + 0.12), woodPaint(P2.shade(col, 0.06)), { parent: g, rx: -Math.PI / 2, y: h, z: d / 2 + 0.06, name: 'chest lid' });
  return g;
}

/** The cottage. Returns { group, facade, door, setOpen(k), setDoor(k), spots, props }. */
export function buildHouse(H, { W = HOUSE.W, D = HOUSE.D, HW = HOUSE.HW, HE = HOUSE.HE, HR = HOUSE.HR, T = HOUSE.T } = {}) {
  const card = cardMaker(H, { T, ppu: 44, edge: 0.03 }), small = cardMaker(H, { T: 0.06, ppu: 120, edge: 0.018 });
  const g = new THREE.Group(); g.name = 'cottage';
  const roofCasters = [];
  // the floor and the shell
  card(rect(-W / 2, 0, W / 2, D), plankPaint(C.plank, 0.8, true), { parent: g, rx: -Math.PI / 2, y: 0.05, name: 'floor', back: false });
  const gable = (w) => [[-w / 2, 0], [w / 2, 0], [w / 2, HE], [0, HR], [-w / 2, HE]];
  const backWin = rect(0.0, 8.35, 2.0, 10.05);
  const backWall = card(gable(W), wallInside, { parent: g, z: -D + T / 2, name: 'back wall', holes: [backWin], back: logsPaint() });
  const sidePts = rect(0, 0, D, HE);
  card(sidePts, wallInside, { parent: g, x: -W / 2 + T / 2, ry: Math.PI / 2, name: 'left wall', back: logsPaint(), holes: [rect(D * 0.3, 2.2, D * 0.3 + 2.2, 4.4)] });
  card(sidePts.map(([x, y]) => [x - D, y]), wallInside, { parent: g, x: W / 2 - T / 2, ry: -Math.PI / 2, name: 'right wall', back: logsPaint(), holes: [rect(-D * 0.3 - 2.2, 2.2, -D * 0.3, 4.4)] });
  // muntins in the side and back windows
  const muntin = (w, h) => [[-w / 2, -0.06], [-0.06, -0.06], [-0.06, -h / 2], [0.06, -h / 2], [0.06, -0.06], [w / 2, -0.06], [w / 2, 0.06], [0.06, 0.06], [0.06, h / 2], [-0.06, h / 2], [-0.06, 0.06], [-w / 2, 0.06]];
  small(muntin(2.0, 1.7), woodPaint(C.trim), { parent: g, x: 1.0, y: 9.2, z: -D + T / 2, name: 'back muntin' });
  small(muntin(2.2, 2.2), woodPaint(C.trim), { parent: g, x: -W / 2 + T / 2, y: 3.3, z: -D * 0.3 - 1.1, ry: Math.PI / 2, name: 'left muntin' });
  small(muntin(2.2, 2.2), woodPaint(C.trim), { parent: g, x: W / 2 - T / 2, y: 3.3, z: -D * 0.3 - 1.1, ry: -Math.PI / 2, name: 'right muntin' });
  // the roof: two slopes meeting at the ridge, flush with the gables in front and behind
  const oh = 0.7, L = Math.hypot(W / 2 + oh, (HR - HE) * (W / 2 + oh) / (W / 2)), a = Math.atan2(HR - HE, W / 2);
  for (const sd of [-1, 1]) {
    const s = new THREE.Group(); s.position.set(0, HR + 0.06, 0); s.rotation.z = -sd * a; g.add(s);
    const m = card(sd < 0 ? rect(-L, 0, 0.05, D + 0.3) : rect(-0.05, 0, L, D + 0.3), shinglePaint, { parent: s, rx: -Math.PI / 2, z: 0.0, name: 'roof slope', back: plankPaint(C.pineDeep, 0.7, false), thick: 0.16 });
    roofCasters.push(m);
  }
  card(rect(-0.25, 0, 0.25, D + 0.3), flatPaint(C.roofDeep), { parent: g, rx: -Math.PI / 2, y: HR + 0.17, name: 'ridge cap' });
  // the chimney: a stone box through the right slope
  const chim = new THREE.Group(); chim.position.set(5.6, 0, -7.4); g.add(chim);
  const cw = 1.5, cy0 = HE + (HR - HE) * (1 - 6.4 / (W / 2)), cy1 = HR + 1.6;
  for (const sz of [-1, 1]) roofCasters.push(card(rect(-cw / 2, cy0, cw / 2, cy1), stonePaint, { parent: chim, z: sz * cw / 2, name: 'chimney' }));
  for (const sx of [-1, 1]) roofCasters.push(card(rect(-cw / 2, cy0, cw / 2, cy1), stonePaint, { parent: chim, x: sx * cw / 2, ry: Math.PI / 2, name: 'chimney side' }));
  card(rect(-cw / 2 - 0.15, -cw / 2 - 0.15, cw / 2 + 0.15, cw / 2 + 0.15).map(([x, y]) => [x, y]), (P) => { P.fill(C.stoneDeep); P.layer(rect(-cw / 2 + 0.2, -cw / 2 + 0.2, cw / 2 - 0.2, cw / 2 - 0.2), '#2a2420', { depth: 0.6 }); }, { parent: chim, rx: -Math.PI / 2, y: cy1, name: 'chimney cap' });
  // the loft: a deck on a front beam, a hole for the ladder
  const deckHole = rect(6.9, 0.5, 8.7, 2.9);
  card(rect(-W / 2 + T, 0.12, W / 2 - T, D - T), plankPaint(C.plank, 0.8, true), { parent: g, rx: -Math.PI / 2, y: HW, name: 'loft deck', holes: [deckHole], back: plankPaint(C.pineDeep, 0.8, false) });
  const beam = card(rect(-W / 2 + T, HW - 0.5, W / 2 - T, HW + 0.06), woodPaint(C.woodDeep), { parent: g, z: -0.12, name: 'loft beam' });
  roofCasters.push(beam);
  // the facade: the front gable on a hinge at its left edge; the door on its own hinge
  const facade = new THREE.Group(); facade.name = 'facade hinge'; facade.position.set(-W / 2, 0, 0); g.add(facade);
  const doorW = 2.6, doorH = 4.5, dx0 = W / 2 - doorW / 2;
  const winL = rect(W / 2 - 6.4, 2.3, W / 2 - 4.0, 4.6), winR = rect(W / 2 + 4.0, 2.3, W / 2 + 6.4, 4.6), winTop = ellPts(W / 2, 10.0, 0.9, 0.9, 20);
  const doorHole = [[dx0, 0], [dx0 + doorW, 0], [dx0 + doorW, doorH - doorW / 2], ...Array.from({ length: 9 }, (_, i) => { const t = (i + 1) / 10 * Math.PI; return [W / 2 + Math.cos(t) * doorW / 2, doorH - doorW / 2 + Math.sin(t) * doorW / 2]; }), [dx0, doorH - doorW / 2]];
  const front = (P) => {
    logsPaint()(P);
    logEnds(P, [0.31, 0.93, 1.55, 2.17, 2.79, 3.41, 4.03, 4.65, 5.27, 5.89, 6.51, 7.13, 7.75], 0.16, 0.27); logEnds(P, [0.31, 0.93, 1.55, 2.17, 2.79, 3.41, 4.03, 4.65, 5.27, 5.89, 6.51, 7.13, 7.75], W - 0.16, 0.27);
    for (const wr of [winL, winR]) { const b = P2.bbox(wr); P.layer(rect(b.x0 - 0.25, b.y0 - 0.3, b.x1 + 0.25, b.y1 + 0.2), C.trim, { depth: 0.5 }); P.layer(rect(b.x0 - 0.45, b.y0 - 0.45, b.x1 + 0.45, b.y0 - 0.2), C.woodDeep, { depth: 0.6 });
      P.layer((gg) => { for (let k = 0; k < 4; k++) D2.ell(gg, b.x0 - 0.1 + k * (b.x1 - b.x0 + 0.2) / 3, b.y0 - 0.15, 0.22, 0.2); }, C.coral, { depth: 0.5 }); }
    P.layer(ellPts(W / 2, 10.0, 1.2, 1.2), C.trim, { depth: 0.5 });
    P.layer([[dx0 - 0.3, 0], [dx0 + doorW + 0.3, 0], [dx0 + doorW + 0.3, doorH - doorW / 2], [W / 2, doorH + 0.35], [dx0 - 0.3, doorH - doorW / 2]], C.woodDeep, { depth: 0.6 });
  };
  const fc = card(gable(W).map(([x, y]) => [x + W / 2, y]), front, { parent: facade, z: -T / 2, name: 'facade', holes: [doorHole, winL, winR, winTop], back: wallInside });
  small(muntin(2.4, 2.3), woodPaint(C.trim), { parent: facade, x: W / 2 - 5.2, y: 3.45, z: -T / 2, name: 'facade muntin' });
  small(muntin(2.4, 2.3), woodPaint(C.trim), { parent: facade, x: W / 2 + 5.2, y: 3.45, z: -T / 2, name: 'facade muntin' });
  small(muntin(1.8, 1.8), woodPaint(C.trim), { parent: facade, x: W / 2, y: 10.0, z: -T / 2, name: 'facade muntin' });
  const door = new THREE.Group(); door.name = 'door hinge'; door.position.set(dx0 + 0.04, 0.02, -T / 2); facade.add(door);
  const doorPts = doorHole.map(([x, y]) => [x - dx0, y]).map(([x, y]) => [Math.min(doorW - 0.08, Math.max(0, x)), y]);
  small(doorPts, (P) => { plankPaint(C.wood, 0.55, true)(P); P.layer(rect(0.2, 1.4, doorW - 0.2, 1.62), C.woodDeep, { depth: 0.5 }); P.layer(rect(0.2, 3.0, doorW - 0.2, 3.22), C.woodDeep, { depth: 0.5 }); P.layer(ellPts(doorW - 0.45, 2.3, 0.14, 0.14), C.gold, { depth: 0.6 }); P.layer(ellPts(doorW / 2, 3.75, 0.32, 0.32), C.coral, { depth: 0.4 }); },
    { parent: door, name: 'door', back: plankPaint(C.woodDeep, 0.55, true), k: 0.6, thick: 0.1 });
  // a step before the door
  card(rect(-2.2, 0, 2.2, 1.2), stonePaint, { parent: g, rx: -Math.PI / 2, y: 0.14, z: 1.2, name: 'door step' });
  card(rect(-2.2, 0, 2.2, 0.14), stonePaint, { parent: g, y: 0, z: 1.2, name: 'door step front' });

  // ---- inside -------------------------------------------------------------------------------------------------------------------
  const P = {};
  P.stove = stove(card); P.stove.position.set(-6.9, 0.05, -9.8); g.add(P.stove);
  P.table = table(card, { h: 1.25 }); P.table.position.set(-4.4, 0.05, -4.8); g.add(P.table);
  const T0 = P.table.userData.top + 0.05;
  P.bowls = [[0.62, C.bowlA, -6.2], [0.5, C.bowlB, -4.4], [0.38, C.bowlC, -2.6]].map(([r, col, x]) => { const b = bowl(small, { r, col }); b.position.set(x, T0 + 0.02, -5.5); g.add(b); return b; });
  P.bowl4 = bowl(small, { r: 0.44, col: C.bowlD }); P.bowl4.position.set(-1.6, T0 + 0.02, -4.2); g.add(P.bowl4); P.bowl4.visible = false;
  P.rug = card(ellPts(0, 0, 4.2, 2.4, 36), (Pp) => { Pp.fill(C.coral); Pp.layer(ellPts(0, 0, 3.6, 1.9, 36), C.quiltB, { depth: 0.3 }); Pp.layer(ellPts(0, 0, 2.8, 1.3, 36), C.cream, { depth: 0.3 }); Pp.innerShade('#4a1a10', { alpha: 0.2, blurPx: 10 }); },
    { parent: g, rx: -Math.PI / 2, x: 5.0, y: 0.1, z: -5.0, name: 'rug', back: false, shadow: false, thick: 0.04 });
  P.chairs = [{ seat: 2.0, w: 2.5, d: 2.1, back: 2.2, col: C.woodDeep, x: 2.3 }, { seat: 1.35, w: 2.2, d: 1.9, back: 1.7, col: C.wood, cushion: C.cushion, x: 5.0 }, { seat: 0.85, w: 1.5, d: 1.3, back: 1.2, col: C.pine, x: 7.3 }]
    .map((o) => { const c = chair(card, o); c.position.set(o.x, 0.1, -5.6); g.add(c); return c; });
  P.ladder = ladder(small, { h: 7.0 }); P.ladder.position.set(7.8, 0.05, -0.9); P.ladder.rotation.x = -rad(17); g.add(P.ladder);
  P.beds = [{ len: 4.6, w: 3.0, top: 1.25, head: 2.0, foot: 1.6, col: C.woodDeep, quilt: '#6f8fb8', quiltB: '#9ab2d0', puffy: 0.18, x: -5.4 }, { len: 3.9, w: 2.6, top: 0.95, head: 1.7, foot: 1.3, col: C.wood, quilt: C.cushion, quiltB: '#f2b8c2', puffy: 0.45, x: -1.6 },
    { len: 3.1, w: 2.1, top: 0.75, head: 1.4, foot: 1.1, col: C.pine, quilt: C.quilt, quiltB: C.quiltB, puffy: 0.3, x: 4.0 }]
    .map((o) => { const b = bed(small, o); b.position.set(o.x, HW + 0.05, -D + 0.25 + o.len); g.add(b); return b; });
  P.chest = chest(small, { w: 1.9, d: 1.1, h: 1.0 }); P.chest.position.set(1.0, HW + 0.05, -D + 0.8); g.add(P.chest);

  // castShadow off for what roofs the room while it is open (the lens looks in under the loft; a real dollhouse is lit from
  // its open side)
  const insideShadow = [];
  g.traverse((o) => { if (o.isMesh && /^(roof slope|ridge cap|loft deck|loft beam|left wall|back wall|chimney)/.test(o.name)) insideShadow.push(o); });
  const house = {
    group: g, facade, door, props: P, W, D, HW, HE, HR, floorY: 0.05, loftY: HW + 0.05, tableTop: T0,
    /** k = 0 shut .. 1 open (the facade swung out to the left, ~150 deg). */
    setOpen(k) { facade.rotation.y = -rad(152) * k; for (const m of insideShadow) m.castShadow = k < 0.02; },
    /** k = 0 shut .. 1 the door open inward (~80 deg). */
    setDoor(k) { door.rotation.y = rad(82) * k; },
  };
  house.setOpen(0); house.setDoor(0);
  return house;
}
