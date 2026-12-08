// 흥부와 놀부 / the world: one Korean village page in spring. Heungbu's small thatched cottage on the left, Nolbu's big
// tiled house on its stone plinth on the right, a lane and an old zelkova between them, pines and blue-green
// mountains behind.
//   sets    'village' (stands all film), 'heung' (the cottage, its fence and jars: until the gourd fairies build the
//           new house), 'nol' (Nolbu's house, walls, jar terrace: folds flat when the third gourd brings it down),
//           'giwa' (Heungbu's new tiled house: rises where the cottage folds)
//   houses  hanok(): ONE solid folded volume on one hinge: a plinth box, four walls, a hip roof of four slopes (a
//           thatch roof, or a tile roof with swept corners) and a ridge. Every part of it sits behind its front eave
//           (z <= 0 in the node), so folded, the house lies back INTO the page and rises out of it.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#ddcfa6', wash: '#d2c290', washDeep: '#c8b682', washPale: '#eadcb6', yard: '#eadcb6', yardDeep: '#dccb9f',
  thatch: '#d8b25e', thatchDeep: '#c39a4a', thatchLit: '#e8c878', mud: '#c9a47a', mudDeep: '#a9845c', timber: '#7a5236', timberLit: '#94693f',
  plaster: '#f3ead6', hanji: '#f7efda', tile: '#5f6b78', tileDeep: '#46505c', tileLit: '#7d8a97', stone: '#b4ab98', stoneDeep: '#8e8572',
  pine: '#4f7a4a', pineLit: '#6d9256', grass: '#9db46a', grassDeep: '#7d9a52', leaf: '#86a85a', bark: '#6e5038',
  persimmon: '#e2843a', blossom: '#f1b7c0', blossomLit: '#fbe3e6', gourd: '#e8eecb', onggi: '#6b4430', onggiLit: '#8a5a3e',
  mtA: '#9fb0a0', mtB: '#8ea294', mtC: '#7f9688', mtD: '#6f877c', ink: '#2e2016', cream: '#fbf3dc',
};
// the houses (world): x = centre, z = the front wall, w x d the walls' plan, wallH, the plinth's height
export const HOUSES = {
  heung: { x: -13, z: -1.0, w: 6.4, d: 3.8, wallH: 2.25, roofH: 1.7, ov: 1.0, plinth: 0.25, kind: 'thatch' },
  nol: { x: 13.5, z: -2.6, w: 9.6, d: 4.4, wallH: 2.7, roofH: 2.1, ov: 1.2, plinth: 0.75, kind: 'tile' },
  giwa: { x: -13, z: -1.6, w: 8.0, d: 4.2, wallH: 2.6, roofH: 2.0, ov: 1.15, plinth: 0.6, kind: 'tile' },
};

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  let EDGE = 0.05, SEED = 7000;
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const card = (pts, paint, { ppu = 40, back = 'kraft', thick = 0.08, edge = EDGE } = {}) => makeCard(pts, { paint, paper: H.paper, thickness: thick, edgeWidth: edge, pxPerUnit: ppu, seed: ++SEED, back, folds: [], contact: null, tone: 0.02, effects: 1 });
  const put = (m, x, y, z, rx = 0, ry = 0, parent = null) => { m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); if (parent) parent.add(m); return m; };
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#3a2a14', gap = '#3f3a22' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip: 0.6, lipColor: '#f4ead0' }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };

  // ---- prints for the houses (each a paint(P) in the card's own units, y up) ------------------------------------------
  const lattice = (g, x0, y0, x1, y1, col, n = 4, m = 5) => {    // a hanji door / window: a frame and a lattice, printed
    g.fillStyle = col; D2.rect(g, x0, y0, x1 - x0, y1 - y0);
    g.fillStyle = C.hanji; D2.rect(g, x0 + 0.06, y0 + 0.06, x1 - x0 - 0.12, y1 - y0 - 0.12);
    g.fillStyle = P2.shade(col, 0.05);
    for (let i = 1; i < n; i++) D2.rect(g, x0 + (x1 - x0) * i / n - 0.012, y0 + 0.06, 0.024, y1 - y0 - 0.12);
    for (let j = 1; j < m; j++) D2.rect(g, x0 + 0.06, y0 + (y1 - y0) * j / m - 0.012, x1 - x0 - 0.12, 0.024);
  };
  const posts = (P, xs, h, col = C.timber) => P.layer((g) => { for (const x of xs) D2.rect(g, x - 0.09, 0, 0.18, h); D2.rect(g, P.box.x0, h - 0.2, P.box.w, 0.2); }, col, { depth: 0.6 });
  const wallPaint = (kind, { w, h, front = false, doors = [], windows = [], patch = false }) => (P) => {
    const { box } = P;
    if (kind === 'mud') {
      P.gradient(P2.shade(C.mud, -0.08), P2.shade(C.mud, 0.05), 0);
      P.marks('dab', { color: C.mudDeep, alpha: 0.35, size: 0.08, density: 0.5 });
      P.marks('tick', { color: C.thatchDeep, alpha: 0.35, size: 0.05, density: 0.4, angle: 0.6 });   // straw in the mud
      P.layer(rect(box.x0, 0, box.x1, 0.32), P2.shade(C.mud, -0.16), { depth: 0.5 });
      if (patch) P.layer((g) => { g.fillStyle = '#d9bf93'; D2.ell(g, box.x0 + box.w * 0.72, h * 0.5, 0.32, 0.22, 0.3); D2.ell(g, box.x0 + box.w * 0.2, h * 0.28, 0.25, 0.18); }, '#d6bb8e', { depth: 0.5 });
    } else {
      P.fill(C.plaster); P.marks('dab', { color: '#e6dcc4', alpha: 0.3, size: 0.07, density: 0.3 });
      P.layer(rect(box.x0, 0, box.x1, 0.36), C.stone, { depth: 0.5 });
    }
    const xs = []; const n = Math.max(2, Math.round(w / 1.6)); for (let i = 0; i <= n; i++) xs.push(box.x0 + 0.12 + (box.w - 0.24) * i / n);
    posts(P, xs, h, kind === 'mud' ? C.timber : C.timberLit);
    if (doors.length || windows.length) P.layer((g) => {
      for (const [x, dw, dh] of doors) lattice(g, x - dw / 2, 0.36, x + dw / 2, 0.36 + dh, C.timber, 3, 6);
      for (const [x, y, ww, wh] of windows) lattice(g, x - ww / 2, y, x + ww / 2, y + wh, C.timber, 3, 3);
    }, C.timber, { depth: 0.7 });
    P.innerShade('#3a2410', { alpha: 0.22, blurPx: 10 });
  };
  const thatchPaint = (P) => {
    const { box, g, r } = P;
    P.gradient(C.thatchDeep, C.thatchLit, 0);
    P.draw(() => { g.lineCap = 'round'; for (let i = 0; i < box.w * box.h * 26; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.strokeStyle = P2.rgba(r() < 0.5 ? C.thatchDeep : '#f1d690', 0.55); g.lineWidth = 0.02; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 0.06, y - 0.22 - r() * 0.2); g.stroke(); } });
    P.layer((gg) => { for (let y = box.y0 + 0.7; y < box.y1 - 0.2; y += 0.95) { gg.beginPath(); gg.moveTo(box.x0, y); for (let x = box.x0; x <= box.x1 + 0.2; x += 0.2) gg.lineTo(x, y + 0.04 * Math.sin(x * 3.1)); gg.lineTo(box.x1 + 0.2, y + 0.045); for (let x = box.x1 + 0.2; x >= box.x0; x -= 0.2) gg.lineTo(x, y + 0.045 + 0.04 * Math.sin(x * 3.1)); gg.fill(); } }, P2.shade(C.thatchDeep, -0.05), { depth: 0.25 });   // the binding ropes, sparse
    P.layer(rect(box.x0, box.y0, box.x1, box.y0 + 0.3), P2.shade(C.thatchDeep, -0.06), { depth: 0.5 });                 // the eave's cut fringe
    P.innerShade('#4a3212', { alpha: 0.28, blurPx: 10 });
  };
  const tilePaint = (P) => {
    const { box } = P;
    P.gradient(C.tileDeep, C.tile, 0);
    P.layer((g) => { for (let x = box.x0 + 0.1; x < box.x1; x += 0.3) D2.rect(g, x, box.y0, 0.14, box.h); }, C.tileLit, { depth: 0.45 });   // the round tiles' rows
    P.layer((g) => { for (let x = box.x0 + 0.17; x < box.x1; x += 0.3) D2.ell(g, x, box.y0 + 0.13, 0.11, 0.11); }, P2.shade(C.tileLit, 0.12), { depth: 0.5 });   // the eave-end tiles
    P.innerShade('#1e2630', { alpha: 0.3, blurPx: 10 });
  };
  const soffit = (P) => { P.fill(P2.shade(C.timber, -0.1)); P.marks('stripe', { color: C.timberLit, alpha: 0.6, size: 0.08, angle: 1.5708 }); };
  const stonePaint = (P) => { P.gradient(C.stoneDeep, C.stone, 0); P.marks('brick', { color: P2.shade(C.stoneDeep, -0.2), alpha: 0.45, size: 0.1 }); P.innerShade('#2a2418', { alpha: 0.25, blurPx: 8 }); };
  const woodPaint = (P) => { P.gradient(C.timber, C.timberLit, 0); P.marks('stripe', { color: P2.shade(C.timber, -0.15), alpha: 0.5, size: 0.06 }); P.innerShade('#2a1608', { alpha: 0.2, blurPx: 6 }); };

  /** A closed box (front, back, two ends, a lid): a plinth, a porch, a wall. Front face at z = 0 of the box. */
  const slab = (parent, { x = 0, y = 0, z = 0, w, h, d, front, side = front, top = front, back = side }) => {
    put(card(rect(-w / 2, 0, w / 2, h), front), x, y, z, 0, 0, parent);
    put(card(rect(-w / 2, 0, w / 2, h), back), x, y, z - d, 0, Math.PI, parent);
    put(card(rect(-d, 0, 0, h), side), x - w / 2, y, z, 0, -Math.PI / 2, parent);
    put(card(rect(0, 0, d, h), side), x + w / 2, y, z, 0, Math.PI / 2, parent);
    put(card(rect(-w / 2, 0, w / 2, d), top), x, y + h, z, -Math.PI / 2, 0, parent);
  };

  /** One hanok, a solid folded volume: returns { node, eaveY, frontZ (node-local front wall), top }. */
  const hanok = ({ w, d, wallH, roofH, ov, plinth, kind, patch = false, porch = false, wallKind }) => {
    const g = new THREE.Group(), pl = plinth ? 0.45 : 0, y0 = plinth, tile = kind === 'tile';
    if (plinth) slab(g, { y: 0, z: pl, w: w + 2 * pl, h: plinth, d: d + 2 * pl, front: stonePaint });
    const wk = wallKind || (tile ? 'plaster' : 'mud');
    const doorsF = tile ? [[-w * 0.3, 0.8, 1.7], [-w * 0.1, 0.8, 1.7], [w * 0.1, 0.8, 1.7], [w * 0.3, 0.8, 1.7]] : [[-w * 0.18, 0.75, 1.5], [w * 0.2, 0.75, 1.5]];
    put(card(rect(-w / 2, 0, w / 2, wallH), wallPaint(wk, { w, h: wallH, front: true, doors: doorsF, patch })), 0, y0, 0, 0, 0, g);
    put(card(rect(-w / 2, 0, w / 2, wallH), wallPaint(wk, { w, h: wallH, windows: [[0, 1.0, 0.7, 0.6]] })), 0, y0, -d, 0, Math.PI, g);
    put(card(rect(-d, 0, 0, wallH), wallPaint(wk, { w: d, h: wallH, windows: [[-d / 2, 1.0, 0.6, 0.55]], patch })), -w / 2, y0, 0, 0, -Math.PI / 2, g);
    put(card(rect(0, 0, d, wallH), wallPaint(wk, { w: d, h: wallH, windows: [[d / 2, 1.0, 0.6, 0.55]] })), w / 2, y0, 0, 0, Math.PI / 2, g);
    if (porch) slab(g, { y: y0, z: 0.75, w: w * 0.62, h: 0.42, d: 0.75, front: woodPaint });
    // the roof: four slopes from the eave rectangle to a ridge
    const yE = y0 + wallH - 0.04, W = w + 2 * ov, Dd = d + 2 * ov, rl = tile ? Math.max(1, w - d * 0.55) : Math.max(0.6, (w - d) * 0.8);
    const phi = Math.atan2(roofH, Dd / 2), sl = Math.hypot(Dd / 2, roofH), run2 = (W - rl) / 2, phi2 = Math.atan2(roofH, run2), sl2 = Math.hypot(run2, roofH) + 0.02;
    const fl = tile ? 0.2 : 0, fu = tile ? 0.26 : 0;          // a tile roof's swept corners
    const slopeF = tile ? [[-W / 2 - fl, fu], [-W / 2 + 0.7, 0], [W / 2 - 0.7, 0], [W / 2 + fl, fu], [rl / 2 + 0.02, sl + 0.02], [-rl / 2 - 0.02, sl + 0.02]] : [[-W / 2, 0], [W / 2, 0], [rl / 2 + 0.02, sl + 0.02], [-rl / 2 - 0.02, sl + 0.02]];
    const hip = tile ? [[-Dd / 2 - fl, fu], [-Dd / 2 + 0.7, 0], [Dd / 2 - 0.7, 0], [Dd / 2 + fl, fu], [0, sl2]] : [[-Dd / 2, 0], [Dd / 2, 0], [0, sl2]];
    const rp = tile ? tilePaint : thatchPaint, under = tile ? soffit : (P) => { P.fill(P2.shade(C.thatchDeep, -0.25)); };
    const tilt = -(Math.PI / 2 - phi), tilt2 = -(Math.PI / 2 - phi2);
    put(card(slopeF, rp, { back: under }), 0, yE, ov, tilt, 0, g);
    put(card(slopeF, rp, { back: under }), 0, yE, -d - ov, tilt, Math.PI, g);
    put(card(hip, rp, { back: under }), W / 2, yE, -d / 2, tilt2, Math.PI / 2, g);
    put(card(hip, rp, { back: under }), -W / 2, yE, -d / 2, tilt2, -Math.PI / 2, g);
    // the ridge: a straw roll or a tile ridge with turned-up ends, on the ridge line
    const rpts = tile ? [[-rl / 2 - 0.5, 0], [rl / 2 + 0.5, 0], [rl / 2 + 0.75, 0.62], [rl / 2 + 0.3, 0.42], [-rl / 2 - 0.3, 0.42], [-rl / 2 - 0.75, 0.62]] : [[-rl / 2 - 0.35, 0], [rl / 2 + 0.35, 0], [rl / 2 + 0.2, 0.34], [-rl / 2 - 0.2, 0.34]];
    const ridgePaint = tile ? (P) => { P.fill(C.tileDeep); P.layer(rect(P.box.x0, 0.12, P.box.x1, 0.2), C.plaster, { depth: 0.4 }); P.innerShade('#141a20', { alpha: 0.3, blurPx: 6 }); }
      : (P) => { P.gradient(C.thatchDeep, C.thatchLit, 0); P.layer((gg) => { for (let x = P.box.x0; x < P.box.x1; x += 0.22) { gg.beginPath(); gg.moveTo(x, 0.02); gg.lineTo(x + 0.11, 0.32); gg.lineTo(x + 0.17, 0.32); gg.lineTo(x + 0.06, 0.02); gg.fill(); } }, P2.shade(C.thatchDeep, -0.15), { depth: 0.4 }); };
    put(card(rpts, ridgePaint, { back: ridgePaint }), 0, yE + roofH - 0.14, -d / 2, 0, 0, g);
    // everything behind the front-most point (the eave, or the plinth's front): it folds back into the page
    const front = Math.max(ov, pl);
    g.position.z = -front;
    const node = new THREE.Group(); node.add(g);
    return { node, eaveY: yE, top: yE + roofH + (tile ? 0.6 : 0.3), front };
  };
  const placeHouse = (key, extra = {}) => {
    const hs = HOUSES[key], hk = hanok({ ...hs, ...extra });
    const h = H.popup(null, null, { node: hk.node, height: hk.top, x: hs.x, z: hs.z + hk.front, yaw: 0, sway: 0, level: true });   // plumb: the nest, the vine and the gourds sit on it in world space
    return { ...hs, hinge: h, eaveY: hk.eaveY, top: hk.top };
  };

  // ---- small pieces (cards and crosses) ----------------------------------------------------------------------------------
  const K = {
    pine({ h = rr(6.5, 8.5) } = {}) {
      const bend = rr(-0.6, 0.6);
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [bend * 0.4, h * 0.35], [bend, h * 0.62], [bend * 0.6, h * 0.92]], 0.5, 0.22);
        for (const [y, w, c] of [[0.5, 3.4, C.pine], [0.7, 2.8, C.pineLit], [0.88, 2.0, C.pine]]) { g.fillStyle = ink(c); blob(g, [[bend - w / 2, h * y], [bend - w * 0.3, h * y + 0.55], [bend, h * y + 0.8], [bend + w * 0.32, h * y + 0.6], [bend + w / 2, h * y], [bend, h * y - 0.25]]); }
      }, 4.4, h + 1.4, 'pine', { gap: P2.shade(C.pine, -0.4) });
    },
    persimmon({ h = 5.2 } = {}) {
      const F = Array.from({ length: 12 }, () => [rr(-1.7, 1.7), h * rr(0.6, 0.95)]);
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.45], [-0.3, h * 0.7]], 0.42, 0.2); ribbon(g, [[0.05, h * 0.45], [0.9, h * 0.7]], 0.22, 0.12);
        g.fillStyle = ink(C.leaf); blob(g, [[-2.3, h * 0.62], [-1.8, h * 0.9], [-0.5, h * 1.02], [1.0, h], [2.2, h * 0.82], [1.9, h * 0.6], [0, h * 0.55]]);
        g.fillStyle = ink(P2.shade(C.leaf, 0.12)); blob(g, [[-1.6, h * 0.75], [-0.6, h * 0.95], [0.8, h * 0.93], [1.5, h * 0.78], [0, h * 0.7]]);
        g.fillStyle = ink(C.persimmon); for (const [x, y] of F) D2.ell(g, x, y, 0.16, 0.15);
      }, 5.2, h * 1.1 + 0.4, 'persimmon tree', { gap: P2.shade(C.leaf, -0.4) });
    },
    zelkova({ h = 9.5 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.2, h * 0.3], [-0.2, h * 0.5]], 1.3, 0.7); ribbon(g, [[-0.1, h * 0.45], [-1.8, h * 0.68]], 0.5, 0.25); ribbon(g, [[0.1, h * 0.45], [1.9, h * 0.7]], 0.5, 0.25);
        g.fillStyle = ink(P2.shade(C.leaf, -0.12)); blob(g, [[-4.2, h * 0.6], [-3.6, h * 0.85], [-1.6, h], [1.4, h * 1.0], [3.8, h * 0.86], [4.3, h * 0.62], [1.5, h * 0.5], [-1.5, h * 0.52]]);
        g.fillStyle = ink(C.leaf); blob(g, [[-3.0, h * 0.7], [-1.4, h * 0.92], [1.2, h * 0.93], [3.1, h * 0.74], [0.6, h * 0.62], [-1.2, h * 0.63]]);
        g.fillStyle = ink(P2.shade(C.leaf, 0.14)); blob(g, [[-1.6, h * 0.82], [0, h * 0.9], [1.6, h * 0.82], [0, h * 0.76]]);
      }, 9.4, h * 1.08, 'zelkova', { gap: P2.shade(C.leaf, -0.45) });
    },
    blossom({ w = rr(2.2, 3.0) } = {}) {
      const F = Array.from({ length: 22 }, () => [rr(-0.45, 0.45) * w, rr(0.6, 1.9)]);
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, 0], [-0.2, 1.1], [-0.6, 1.9]], 0.18, 0.08); ribbon(g, [[0, 0.5], [0.5, 1.5], [0.8, 1.9]], 0.14, 0.07);
        g.fillStyle = ink(C.blossom); for (const [x, y] of F) D2.ell(g, x, y, 0.2, 0.18);
        g.fillStyle = ink(C.blossomLit); for (const [x, y] of F.slice(0, 10)) D2.ell(g, x - 0.05, y + 0.05, 0.1, 0.09);
      }, w + 1.2, 2.5, 'plum blossom', { depth: 0.7, gap: P2.shade(C.blossom, -0.4) });
    },
    shrub({ w = rr(2.0, 3.0), col = pick([C.grass, C.grassDeep, C.leaf]) } = {}) {
      const hh = w * 0.6;
      return [P2.roughen(P2.shape.mound(R, { w, h: hh, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.06), 0);
        P.layer((g) => { for (let i = 0; i < 20; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.1, r() * 6.28, 0.34); }, P2.shade(col, 0.15), { depth: 0.7 });
        P.innerShade('#2a3010', { alpha: 0.28, blurPx: 8 });
      }];
    },
    rock({ w = rr(1.0, 1.8) } = {}) {
      const col = pick([C.stone, C.stoneDeep]);
      return [P2.roughen(P2.shape.mound(R, { w, h: w * 0.55, lobes: 4, depth: 0.1 }), R), (P) => { P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.08), 0.4); P.marks('dab', { color: C.grass, alpha: 0.4, size: 0.07, density: 0.25 }); P.innerShade('#2a2410', { alpha: 0.3, blurPx: 8 }); }];
    },
    tuft({ w = rr(1.2, 1.8), h = rr(0.8, 1.2) } = {}) {
      return piece((g, ink) => { for (let i = 0; i < 7; i++) { const u = i / 6 - 0.5; g.fillStyle = ink(i % 2 ? C.grass : C.grassDeep); ribbon(g, [[u * w * 0.4, -0.05], [u * w * 0.7, h * (0.7 + 0.3 * Math.cos(u * 3))]], 0.22, 0.05); } }, w + 0.6, h + 0.3, 'grass tuft', { depth: 0.5, gap: P2.shade(C.grassDeep, -0.4) });
    },
    jar({ h = rr(0.8, 1.2) } = {}) {
      const w = h * rr(0.8, 0.95);
      return piece((g, ink) => {
        g.fillStyle = ink(C.onggi); blob(g, [[-w * 0.3, 0], [-w * 0.5, h * 0.4], [-w * 0.42, h * 0.78], [-w * 0.28, h * 0.92], [w * 0.28, h * 0.92], [w * 0.42, h * 0.78], [w * 0.5, h * 0.4], [w * 0.3, 0]]);
        g.fillStyle = ink(C.onggiLit); blob(g, [[-w * 0.38, h * 0.3], [-w * 0.4, h * 0.62], [-w * 0.2, h * 0.75], [-w * 0.18, h * 0.35]]);
        g.fillStyle = ink(P2.shade(C.onggi, -0.15)); D2.rect(g, -w * 0.3, h * 0.88, w * 0.6, h * 0.1);
      }, w + 0.3, h + 0.2, 'onggi jar', { depth: 0.6 });
    },
    fence({ w = 4 } = {}) {      // a brushwood fence: dense sticks, a wavy top, two binding rails
      return piece((g, ink) => {
        g.fillStyle = ink(C.thatchDeep); blob(g, [[-w / 2, 0], [-w / 2, 1.0], [-w / 4, 1.12], [0, 1.02], [w / 4, 1.14], [w / 2, 1.0], [w / 2, 0]], 0.4);
        g.fillStyle = ink(P2.shade(C.thatchDeep, -0.18), 'print'); for (let x = -w / 2 + 0.06; x < w / 2; x += 0.09) D2.rect(g, x, 0.02, 0.025, 0.95);
        g.fillStyle = ink(C.bark); D2.rect(g, -w / 2, 0.3, w, 0.07); D2.rect(g, -w / 2, 0.72, w, 0.07);
      }, w + 0.3, 1.4, 'brushwood fence', { depth: 0.6 });
    },
    hill(k, w = 70) { const col = [C.mtD, C.mtC, C.mtB, C.mtA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 13 - k * 2.4, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.06), 0);
      P.layer((g) => { for (let i = 0; i < 22; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.12 + r() * 0.45) * box.h; D2.ell(g, x, y + 0.6, 0.8, 0.5); D2.rect(g, x - 0.08, y, 0.16, 0.6); } }, P2.shade(col, -0.2), { depth: 0.5 });   // far pines as marks
      P.innerShade('#28342e', { alpha: 0.2, blurPx: 10 });
    }]; },
  };
  const pop = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.3, edge: EDGE, ...o }); };

  // ---- the page ------------------------------------------------------------------------------------------------------------
  const LANE = P2.pathLine([[-30, 9], [-20, 7.5], [-8, 6.8], [0, 5.5], [8, 5.8], [18, 6.6], [30, 8]], { step: 0.6 });
  const BACKLANE = P2.pathLine([[0.5, 5.5], [0, -4], [1.5, -14], [-1, -26]], { step: 0.6 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(LANE.pts, () => 1.6), P2.rgba(C.yard, 0.85));
    torn(bandOf(BACKLANE.pts, (u) => 1.3 - u * 0.5), P2.rgba(C.yard, 0.8));
    for (let k = 0; k < 2400; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.55 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : P2.rgba('#fff6e0', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.6 ? C.grass : C.grassDeep, 0.75); g.lineWidth = 1.8; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); } }, { n: 12000, inside: 0.5, outside: 0.05 });
  }, { ppu: 24, seed: 37 });
  // the two yards: paler packed earth laid on the page
  const flat = (poly, col, name) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint: (P) => { P.gradient(P2.shade(col, -0.03), P2.shade(col, 0.02), 0.6); P.marks('dot', { color: C.washDeep, alpha: 0.35, size: 0.03, density: 0.5 }); P.marks('dot', { color: '#fffaf0', alpha: 0.4, size: 0.025, density: 0.4 }); P.innerShade('#6a4a20', { alpha: 0.14, blurPx: 12 }); P.rim({ width: 0.04, color: '#f6eccf', dark: P2.shade(C.yardDeep, -0.15), darkWidth: 0.01 }); },
      paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: 30, seed: 88, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = 0.02; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const yardPoly = (cx, cz, rx, rz) => { const o = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, k = 1 + 0.05 * Math.sin(a * 3 + cx) + 0.04 * Math.sin(a * 5); o.push([cx + Math.cos(a) * rx * k, cz + Math.sin(a) * rz * k]); } return o; };
  flat(yardPoly(-13, 2.2, 8.4, 5.2), C.yard, 'heung yard');
  flat(yardPoly(13.5, 1.8, 9.6, 5.0), C.yard, 'nol yard');

  // ---- the village (always up) ---------------------------------------------------------------------------------------------
  stage.build('village', () => {
    EDGE = 0.05;
    pop('zelkova', 1.5, -6.5, { cross: true, sway: 0.08, res: 0.8 });
    pop('pine', -25, -6, { cross: true, sway: 0.08, res: 0.7 }); pop('pine', -21.5, -11, { cross: true, sway: 0.08, res: 0.7 });
    pop('pine', 26, -8, { cross: true, sway: 0.08, res: 0.7 }); pop('pine', 23, -13, { cross: true, sway: 0.08, res: 0.7 });
    pop('pine', -6, -14, { cross: true, sway: 0.08, res: 0.7 }); pop('pine', 7, -15, { cross: true, sway: 0.08, res: 0.7 });
    pop('persimmon', -21.5, 0.5, { cross: true, sway: 0.12, res: 0.9 });
    pop('blossom', -4.6, -1.5, { sway: 0.3, res: 1.2 }); pop('blossom', 5.6, -0.8, { sway: 0.3, res: 1.2 });
    for (const [x, z, k] of [[-6.5, 1.2, 'shrub'], [-3.5, -3.5, 'rock'], [4.2, -3.8, 'shrub'], [7.0, 1.4, 'rock'], [-27, 3, 'shrub'], [27, 2.5, 'shrub'], [-24, 9, 'tuft'], [24, 10, 'tuft'], [-3, 10.5, 'tuft'], [3.5, 11, 'rock'], [-9, 12, 'tuft'], [10, 12.5, 'tuft'], [-30, -3, 'shrub'], [31, -4, 'rock'], [-15, -10, 'shrub'], [16, -11.5, 'shrub'], [-1.5, -10, 'tuft'], [-10.5, -9, 'rock'], [11, -9.5, 'tuft']]) pop(k, x, z, { sway: k === 'tuft' ? 0.6 : 0.2, res: 0.9 });
    H.stack(-6, -36, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 80); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 6 }; }), { yaw: 0, res: 0.5 });
    H.stack(32, -32, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 50); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.25, res: 0.5 });
    H.stack(-38, -30, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 50); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: 0.3, res: 0.5 });
  });

  // ---- Heungbu's cottage, fence and jars --------------------------------------------------------------------------------------
  let heung = null, nol = null, giwa = null;
  stage.build('heung', () => {
    EDGE = 0.05;
    heung = placeHouse('heung', { patch: true, porch: true });
    pop('fence', -20.6, 1.5, { yaw: 1.25, sway: 0.05 }); pop('fence', -20.2, 5.4, { yaw: 1.4, sway: 0.05 });
    pop('fence', -5.6, 1.2, { yaw: -1.3, sway: 0.05 });
    pop('jar', -17.8, -1.6, { cross: true, sway: 0 }); pop('jar', -17.0, -1.9, { cross: true, sway: 0, make: { h: 0.75 } });
  });
  // ---- Nolbu's tiled house, its walls and jar terrace ---------------------------------------------------------------------------
  stage.build('nol', () => {
    EDGE = 0.05;
    nol = placeHouse('nol');
    for (const [x, z, h] of [[20.6, -1.0, 1.2], [21.4, -1.3, 0.95], [20.9, -0.2, 0.8], [21.8, -0.4, 1.05]]) pop('jar', x, z, { cross: true, sway: 0, make: { h } });
    // the walls round the yard: solid low boxes with a tile cap
    const wallBox = (x, z, len, yaw) => { const node = new THREE.Group(), gg = new THREE.Group(); node.add(gg); gg.position.z = -0.1; slab(gg, { w: len, h: 1.3, d: 0.5, front: (P) => { P.gradient(P2.shade(C.mud, -0.05), P2.shade(C.mud, 0.05), 0); P.marks('brick', { color: C.mudDeep, alpha: 0.35, size: 0.12 }); P.layer(rect(P.box.x0, P.box.y1 - 0.22, P.box.x1, P.box.y1), C.tileDeep, { depth: 0.5 }); }, top: tilePaint }); return H.popup(null, null, { node, height: 1.4, x, z, yaw, sway: 0 }); };
    wallBox(4.5, 0.6, 5.2, -1.45); wallBox(23.4, 1.6, 7.5, 1.5);
  });
  // ---- Heungbu's new tiled house (rises where the cottage folds) -------------------------------------------------------------------
  stage.build('giwa', () => {
    EDGE = 0.05;
    giwa = placeHouse('giwa', { porch: true });
    pop('jar', -19.2, -1.6, { cross: true, sway: 0 }); pop('jar', -18.4, -2.0, { cross: true, sway: 0, make: { h: 0.8 } }); pop('jar', -19.0, -0.7, { cross: true, sway: 0, make: { h: 0.7 } });
    pop('blossom', -7.6, -0.4, { sway: 0.3, res: 1.2 });
  });

  return { C, K, HOUSES, houses: { heung, nol, giwa }, LANE, card, rect, put, piece };
}
