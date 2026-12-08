// 완두콩 공주 / the props, each a function with options so it can move into a shared library: the pea, a paper box
// (every solid thing here is a closed box of cards: front, back, two sides, a lid), the mattresses, the bed, the quilt and
// the pillow, the ladder (its gaps cut through), the ship (a prism-fold hull with a deck), the glass case (a frame whose
// panes are holes), a lantern, a water drop, a sparkle. All in code, no generated images.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { D2, blob, sym, ribbon } from '../../lib/actor.js';
import { INK } from './ink.js';

let SEED = 5100;
const rect = (w, h, x0 = -w / 2, y0 = 0) => [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
/** One card with this tale's stock: pts (x, y), paint(P). o: ppu, edge, edgeColor, back, holes, thick. */
export function card(H, pts, paint, { ppu = 60, edge = 0.02, edgeColor = 'auto', back = 'mirror', holes = null, thick = 0.04, name = '' } = {}) {
  const m = makeCard(pts, { paint, paper: H.paper, thickness: thick, edgeWidth: edge, edgeColor, pxPerUnit: ppu, seed: ++SEED, back, folds: [], contact: null, holes, tone: 0.02 });
  for (const mat of [].concat(m.material)) if (mat.normalScale) mat.normalScale.multiplyScalar(0.6);
  m.name = name; return m;
}
/**
 * paperBox(H, { w, h, d, front, side, top, back, ppu, edge, holes: { front, side } }): a closed box of five cards standing
 * on y = 0, centred on x and z (front faces +z). Paints are P => {} printers (side defaults to front, back to side).
 */
export function paperBox(H, { w = 2, h = 1, d = 1, front, side = null, top = null, back = null, ppu = 60, edge = 0.02, holes = {}, name = 'box', thick = 0.04 } = {}) {
  const g = new THREE.Group(); g.name = name; const T = thick;
  const f = card(H, rect(w, h), front, { ppu, edge, holes: holes.front || null, thick: T, name: `${name} front` }); f.position.z = d / 2 - T / 2; g.add(f);
  const b = card(H, rect(w, h), back || side || front, { ppu: ppu * 0.6, edge, thick: T, name: `${name} back` }); b.position.z = -d / 2 + T / 2; b.rotation.y = Math.PI; g.add(b);
  for (const sd of [-1, 1]) { const s = card(H, rect(d - 2 * T - 0.004, h), side || front, { ppu, edge, holes: holes.side || null, thick: T, name: `${name} side` }); s.position.x = sd * (w / 2 - T / 2); s.rotation.y = sd * Math.PI / 2; g.add(s); }
  const t = card(H, rect(w, d, -w / 2, -d / 2), top || side || front, { ppu, edge, thick: T, name: `${name} top` }); t.rotation.x = -Math.PI / 2; t.position.y = h + T / 2; g.add(t);
  return g;
}

// ---- the pea: two crossed discs (it reads from every side), a lit cap ----------------------------------------------------------
export function buildPea(H, { r = 0.2, col = INK.pea } = {}) {
  const g = new THREE.Group(); g.name = 'pea';
  const disc = (P) => { P.fill(col); P.layer((gg) => D2.ell(gg, -r * 0.25, r * 1.3, r * 0.5, r * 0.42), INK.peaLit, { depth: 0.5 }); P.layer((gg) => D2.ell(gg, -r * 0.35, r * 1.45, r * 0.16, r * 0.12), '#e8f6c8', { depth: 0.3 }); P.innerShade(INK.peaDeep, { alpha: 0.5, blurPx: 6 }); };
  const pts = Array.from({ length: 24 }, (_, i) => [Math.cos(i / 24 * Math.PI * 2) * r, r + Math.sin(i / 24 * Math.PI * 2) * r]);
  for (const ry of [0, Math.PI / 2]) { const c = card(H, pts, disc, { ppu: 420, edge: 0.006, thick: 0.02, name: 'pea disc' }); c.rotation.y = ry; c.userData.card.slot = 8801; g.add(c); }
  return g;
}

// ---- a mattress: a box with ticking stripes, piping and tufts ---------------------------------------------------------------------
export const MATTRESS_INKS = [['#f3c6cf', '#fbeef0'], ['#bfe0d0', '#f2faf5'], ['#f6dc8e', '#fff6dc'], ['#bcd2ee', '#eef4fb'], ['#e5c8ec', '#f8eefa'], ['#f7c9a4', '#fff0e2']];
export function buildMattress(H, { w = 6, h = 0.42, d = 3.6, k = 0 } = {}) {
  const [a, b] = MATTRESS_INKS[k % MATTRESS_INKS.length], kind = k % 3;
  const front = (P) => {
    const { box, g } = P; P.fill(b);
    P.draw(() => {
      g.fillStyle = a;
      if (kind === 0) for (let x = box.x0; x < box.x0 + box.w; x += 0.32) g.fillRect(x, box.y0, 0.14, box.h);                   // ticking stripes
      else if (kind === 1) for (let x = box.x0 + 0.15; x < box.x0 + box.w; x += 0.36) for (let y = box.y0 + 0.11; y < box.y0 + box.h; y += 0.2) { g.beginPath(); g.ellipse(x + ((y * 5) % 2) * 0.18, y, 0.06, 0.06, 0, 0, 7); g.fill(); }   // dots
      else { g.fillRect(box.x0, box.y0 + box.h * 0.38, box.w, box.h * 0.24); }                                                     // a band
      g.fillStyle = P2.shade(a, -0.12); g.fillRect(box.x0, box.y0, box.w, 0.035); g.fillRect(box.x0, box.y0 + box.h - 0.035, box.w, 0.035);   // piping
    });
    P.innerShade('#5a3a3a', { alpha: 0.18, blurPx: 5 });
  };
  const top = (P) => { P.fill(P2.shade(b, -0.02)); P.marks('dot', { color: P2.shade(a, -0.1), alpha: 0.8, size: 0.05, density: 0.3 }); P.innerShade('#5a3a3a', { alpha: 0.12, blurPx: 8 }); };
  return paperBox(H, { w, h, d, front, top, ppu: 70, edge: 0.012, name: `mattress ${k}` });
}

// ---- the bed: a box base on four legs, a carved headboard and footboard at the ends ---------------------------------------------
export function buildBed(H, { w = 6.4, d = 4.0, h = 1.1, wood = '#b4794a', woodLit = '#c99464' } = {}) {
  const g = new THREE.Group(); g.name = 'bed';
  const woodPaint = (P) => { P.gradient(P2.shade(wood, -0.08), P2.shade(wood, 0.06), 0); P.marks('tick', { color: P2.shade(wood, -0.25), alpha: 0.4, size: 0.06, density: 0.4, angle: 0, width: 1 }); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 6 }); };
  const base = paperBox(H, { w, h: h - 0.35, d, front: woodPaint, ppu: 60, name: 'bed base' }); base.position.y = 0.35; g.add(base);
  for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const leg = paperBox(H, { w: 0.34, h: 0.36, d: 0.34, front: woodPaint, ppu: 50, name: 'bed leg' }); leg.position.set(x * (w / 2 - 0.25), 0, z * (d / 2 - 0.25)); g.add(leg); }
  // the ends: a carved board at each end (the headboard taller), turned across the bed
  const end = (hh, name) => {
    const pts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; pts.push([-Math.cos(a) * d / 2, hh - 0.6 + Math.sin(a) * 0.6]); }
    const outline = [[-d / 2 - 0.12, 0], [d / 2 + 0.12, 0], [d / 2 + 0.12, hh - 0.6], ...pts.reverse(), [-d / 2 - 0.12, hh - 0.6]];
    const paint = (P) => { woodPaint(P); P.layer((gg) => { D2.ell(gg, 0, hh - 0.75, d * 0.3, 0.32); }, woodLit, { depth: 0.6 }); P.layer((gg) => { D2.ell(gg, 0, hh - 0.75, 0.16, 0.16); }, INK.gold, { depth: 0.4 }); };
    const c = card(H, outline, paint, { ppu: 50, edge: 0.02, name }); c.rotation.y = Math.PI / 2; return c;
  };
  const head = end(3.2, 'headboard'); head.position.x = -w / 2 - 0.06; g.add(head);
  const foot = end(2.0, 'footboard'); foot.position.x = w / 2 + 0.06; g.add(foot);
  g.userData.top = h;
  return g;
}

// ---- the quilt and the pillow -----------------------------------------------------------------------------------------------------
export const QUILT_PAINT = (P) => { const { box, g: c } = P; P.fill('#fbe7c6'); P.draw(() => { const cols = ['#f2a8a0', '#a8d0b8', '#f6d27a', '#a9c3e8']; let i = 0; for (let x = box.x0; x < box.x0 + box.w; x += 0.5) for (let y = box.y0; y < box.y0 + box.h; y += 0.5) { if ((i++ % 2) === 0) { c.fillStyle = cols[(i >> 1) % 4]; c.fillRect(x + 0.03, y + 0.03, 0.44, 0.44); } } }); P.innerShade('#6a3a2a', { alpha: 0.18, blurPx: 7 }); };
export function buildQuilt(H, { w = 6.3, d = 3.9, drop = 0.55 } = {}) {
  const g = new THREE.Group(); g.name = 'quilt';
  const patch = (P) => { const { box, g: c } = P; P.fill('#fbe7c6'); P.draw(() => { const cols = ['#f2a8a0', '#a8d0b8', '#f6d27a', '#a9c3e8']; let i = 0; for (let x = box.x0; x < box.x0 + box.w; x += 0.7) for (let y = box.y0; y < box.y0 + box.h; y += 0.7) { if ((i++ % 2) === 0) { c.fillStyle = cols[(i >> 1) % 4]; c.fillRect(x + 0.04, y + 0.04, 0.62, 0.62); } } }); P.innerShade('#6a3a2a', { alpha: 0.18, blurPx: 7 }); };
  const top = card(H, rect(w, d, -w / 2, -d / 2), patch, { ppu: 50, edge: 0.012, name: 'quilt top' }); top.rotation.x = -Math.PI / 2; top.position.y = 0.06; g.add(top);
  const front = card(H, rect(w, drop, -w / 2, -drop), patch, { ppu: 50, edge: 0.012, name: 'quilt drop' }); front.position.set(0, 0.06, d / 2 + 0.02); g.add(front);
  return g;
}
export function buildPillow(H, { w = 1.5, h = 0.5, d = 1.0 } = {}) {
  const paint = (P) => { P.fill('#fffaf0'); P.layer((gg) => D2.rect(gg, -w / 2, h * 0.4, w, h * 0.16), '#f2c7cf', { depth: 0.4 }); P.innerShade('#6a4a4a', { alpha: 0.2, blurPx: 6 }); };
  return paperBox(H, { w, h, d, front: paint, ppu: 70, edge: 0.012, name: 'pillow' });
}

// ---- the ladder: two rails and rungs, the gaps between them cut through --------------------------------------------------------------
export function buildLadder(H, { L = 11, w = 1.1, rung = 0.8, col = '#c08a52' } = {}) {
  const n = Math.floor(L / rung), holes = [];
  for (let k = 0; k < n; k++) { const y0 = k * rung + 0.14, y1 = Math.min(L - 0.14, (k + 1) * rung - 0.04); if (y1 > y0 + 0.1) holes.push(rect(w - 0.32, y1 - y0, -(w - 0.32) / 2, y0)); }
  const paint = (P) => { P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.06), 0); P.marks('tick', { color: P2.shade(col, -0.3), alpha: 0.35, size: 0.06, density: 0.4, angle: 1.57, width: 1 }); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 5 }); };
  const g = new THREE.Group(); g.name = 'ladder';
  const c = card(H, rect(w, L), paint, { ppu: 46, edge: 0.016, holes, thick: 0.06, name: 'ladder' }); g.add(c);
  g.userData.rung = rung; g.userData.L = L;
  return g;
}

// ---- the ship: a prism-fold hull (walls round a pointed footprint, the deck its lid), a mast and two sails along it ---------------------
export function buildShip(H, { L = 7.4, beam = 2.4, h = 1.3, hull = '#a8643c', stripe = '#f0c24e', sail = '#fbf3e0', flag = '#d8485a' } = {}) {
  const g = new THREE.Group(); g.name = 'ship';
  const fp = [[-L / 2, beam / 2], [L / 2 - 1.3, beam / 2], [L / 2, 0], [L / 2 - 1.3, -beam / 2], [-L / 2, -beam / 2]];
  const wall = (P) => { const { box, g: c } = P; P.gradient(P2.shade(hull, -0.1), P2.shade(hull, 0.06), 0); P.draw(() => { c.fillStyle = P2.shade(hull, -0.2); for (let y = box.y0 + 0.25; y < box.y0 + box.h; y += 0.3) c.fillRect(box.x0, y, box.w, 0.025); c.fillStyle = stripe; c.fillRect(box.x0, box.y0 + box.h - 0.32, box.w, 0.12); c.fillStyle = '#3a2a2a'; for (let x = box.x0 + 0.7; x < box.x0 + box.w - 0.4; x += 1.1) { c.beginPath(); c.ellipse(x, box.y0 + box.h * 0.48, 0.13, 0.13, 0, 0, 7); c.fill(); } }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 6 }); };
  const deck = (P) => { const { box, g: c } = P; P.fill('#d9b07a'); P.draw(() => { c.fillStyle = '#b98a58'; for (let y = box.y0; y < box.y0 + box.h; y += 0.32) c.fillRect(box.x0, y, box.w, 0.03); }); P.innerShade('#4a2a10', { alpha: 0.2, blurPx: 6 }); };
  const body = prismFold(fp, { h, roof: 'flat', paints: { wall, roof: deck }, paper: H.paper, thickness: 0.05, edgeWidth: 0.02, print: { pxPerUnit: 50, effects: 1 }, center: true, seed: ++SEED });
  body.userData.follow(1); g.add(body);
  const mastPaint = (P) => { P.fill('#8a5a34'); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 4 }); };
  const mast = card(H, rect(0.18, 5.6), mastPaint, { ppu: 50, edge: 0.012, name: 'mast' }); mast.position.set(-0.2, h, 0.0); g.add(mast);
  const sailPaint = (col) => (P) => { P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.03), 0.3); P.layer((gg) => D2.rect(gg, -3, 1.4, 6, 0.22), P2.shade(stripe, 0.1), { depth: 0.4 }); P.innerShade('#6a4a2a', { alpha: 0.2, blurPx: 8 }); };
  const main = card(H, [[0, 0.1], [2.7, 0.3], [2.4, 4.0], [0, 5.0]], sailPaint(sail), { ppu: 46, edge: 0.014, name: 'mainsail' }); main.position.set(-0.1, h + 0.4, 0.05); main.rotation.y = 0.18; g.add(main);
  const jib = card(H, [[0, 0], [2.2, 0.2], [0, 3.6]], sailPaint(sail), { ppu: 46, edge: 0.014, name: 'jib' }); jib.position.set(-0.32, h + 0.6, 0.05); jib.rotation.y = Math.PI - 0.2; g.add(jib);
  const flg = card(H, [[0, 0], [0.9, 0.2], [0, 0.45]], (P) => { P.fill(flag); P.innerShade('#4a1010', { alpha: 0.2, blurPx: 3 }); }, { ppu: 60, edge: 0.01, name: 'flag' }); flg.position.set(-0.11, h + 5.2, 0.0); g.add(flg);
  g.userData.deckY = h + 0.05; g.userData.flag = flg; g.userData.sails = [main, jib];
  return g;
}

// ---- the glass case on its pedestal: a frame whose panes are holes, a velvet cushion with the pea --------------------------------------
export function buildCase(H, { w = 1.6, h = 1.4, ped = 2.0, col = '#e9dcc0', velvet = '#b8344a' } = {}) {
  const g = new THREE.Group(); g.name = 'glass case';
  const stone = (P) => { P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.05), 0); P.layer((gg) => D2.rect(gg, -2, ped - 0.22, 4, 0.12), P2.shade(col, -0.15), { depth: 0.4 }); P.innerShade('#4a3a20', { alpha: 0.2, blurPx: 6 }); };
  g.add(paperBox(H, { w: w + 0.3, h: ped, d: w + 0.3, front: stone, ppu: 50, name: 'pedestal' }));
  const cushion = paperBox(H, { w: w * 0.6, h: 0.22, d: w * 0.6, front: (P) => { P.fill(velvet); P.innerShade('#3a0a10', { alpha: 0.35, blurPx: 5 }); }, ppu: 70, name: 'cushion' }); cushion.position.y = ped + 0.04; g.add(cushion);
  const frame = (P) => { P.fill(INK.gold); P.innerShade(INK.goldDeep, { alpha: 0.4, blurPx: 4 }); };
  const pane = [rect(w - 0.24, h - 0.24, -(w - 0.24) / 2, 0.12)];
  const glass = paperBox(H, { w, h, d: w, front: frame, side: frame, top: (P) => { P.fill(INK.gold); P.layer((gg) => D2.rect(gg, -w / 2 + 0.12, -w / 2 + 0.12, w - 0.24, w - 0.24), '#dff0f6', { depth: 0.3 }); P.innerShade(INK.goldDeep, { alpha: 0.3, blurPx: 4 }); }, holes: { front: pane, side: pane }, ppu: 60, name: 'case frame' });
  glass.position.y = ped; g.add(glass);
  g.userData.podY = ped + 0.26;
  return g;
}

// ---- small things: a lantern, a water drop, a sparkle, a petal --------------------------------------------------------------------------
export function buildLantern(H) {
  return card(H, [[-0.05, 0.52], [0.05, 0.52], [0.05, 0.44], [0.2, 0.36], [0.22, 0.04], [0.14, -0.02], [-0.14, -0.02], [-0.22, 0.04], [-0.2, 0.36], [-0.05, 0.44]],
    (P) => { P.fill('#6a4a2a'); P.layer((gg) => D2.rect(gg, -0.15, 0.06, 0.3, 0.28, 0.04), '#ffd27a', { depth: 0.4 }); P.layer((gg) => D2.ell(gg, 0, 0.2, 0.06, 0.09), '#fff3c4', { depth: 0.3 }); }, { ppu: 140, edge: 0.008, name: 'lantern' });
}
export function buildDrop(H, { col = INK.wet } = {}) {
  return card(H, [[0, 0.16], [0.05, 0.06], [0.06, 0.02], [0.03, -0.02], [-0.03, -0.02], [-0.06, 0.02], [-0.05, 0.06]], (P) => { P.fill(col); P.layer((gg) => D2.ell(gg, -0.015, 0.03, 0.012, 0.02), '#e8f6ff', { depth: 0.3 }); }, { ppu: 300, edge: 0.004, thick: 0.01, name: 'drop' });
}
export function buildSparkle(H, { r = 0.22, col = '#fff1a8' } = {}) {
  const pts = []; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, rr = i % 2 ? r * 0.3 : r; pts.push([Math.sin(a) * rr, r + Math.cos(a) * rr]); }
  return card(H, pts, (P) => { P.fill(col); P.innerShade('#c9952e', { alpha: 0.3, blurPx: 3 }); }, { ppu: 160, edge: 0.006, thick: 0.01, name: 'sparkle' });
}
