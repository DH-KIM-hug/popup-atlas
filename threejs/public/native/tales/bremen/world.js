// 브레멘 음악대 / the world: one road across one printed page, from the mill (far left) through the village and the
// meadow into the dark woods and the robbers' house (far right). The lens travels the road with the four friends.
//   sets    'village'  the mill, the bush, the stone wall, the cottage, the meadow (stands from the opening on)
//           'woods'    pines and oaks, the tall tree, the owl (rises at R06)
//           'house'    the robbers' house: a solid folded volume (four walls, gables, two roof slopes, a ridge), its
//                      lit windows real holes into a real room (table, hearth, straw, beam, door) (rises at R07)
//   ground  the printed page: meadow washes on the left, moss and needles on the right, a sand road through both
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2, sym } from '../../lib/actor.js';

export const C = {
  ground: '#d3d7a2', wash: '#c7cd92', washDeep: '#b6bf82', washPale: '#e2e3b8', road: '#efe1bd', roadDeep: '#dcc99c',
  moss: '#7f8c58', mossDeep: '#64714a', needle: '#9a7a52',
  leaf: '#7fa04e', leafDeep: '#5b7f3e', leafLit: '#a2bd62', pine: '#3f6448', pineDeep: '#2e4c3a', pineLit: '#5a7f58',
  bark: '#7c583e', barkLit: '#987352', stone: '#b9ae98', stoneDeep: '#94897a', stoneLit: '#d2c8b2',
  plaster: '#f1e4c8', plasterDeep: '#dccaa6', timber: '#7a5236', roofRed: '#c2553e', roofDeep: '#9c3f30', thatch: '#d9b464', thatchDeep: '#b8913f',
  wood: '#a87a50', woodDeep: '#7e5634', woodLit: '#c49a6a', plank: '#b48a5e',
  coral: '#e26c5c', gold: '#f0c44e', cream: '#fbf3dc', lavender: '#8c7cb8', sky: '#9fc3d6', ink: '#3a2412',
  straw: '#e3bd5a', strawDeep: '#c49a3c', ember: '#ff8a3a', glass: '#3a3040',
  hillA: '#b7c28a', hillB: '#a2b07e', hillC: '#8f9e7a', hillD: '#7e8c78',
};
// where the story happens (world x, z): the road runs left to right
export const SPOT = {
  mill: [-36, -5], millFront: [-31.5, 1.2], bush: [-19.5, -0.6], wall: [-8.5, -3.2], cottage: [3.5, -4.6], meadow: [12.5, 1.5],
  tallTree: [27, -2.6], owlTree: [22, -6.5], house: [41, -6.5],
};
export const HOUSE = { w: 10, d: 7, wallH: 4.6, roofH: 2.6, x: 41, z: -6.5 };   // the robbers' house: centre of its footprint

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#3a2a14', gap = '#3e4a24', lip = 0.6, lipColor = '#eef0c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  // ---- pieces --------------------------------------------------------------------------------------------------------
  const K = {
    tree({ h = rr(5.5, 7.5), w = rr(4.2, 5.4), cols = [C.leafDeep, C.leaf, C.leafLit] } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.35], [-0.05, h * 0.6]], 0.6, 0.36);
        ribbon(g, [[0, h * 0.45], [-w * 0.2, h * 0.62]], 0.26, 0.14); ribbon(g, [[0, h * 0.5], [w * 0.18, h * 0.66]], 0.24, 0.12);
        g.fillStyle = ink(cols[0]); blob(g, [[-w / 2, h * 0.6], [-w * 0.42, h * 0.86], [-w * 0.15, h * 0.99], [w * 0.2, h * 0.98], [w * 0.46, h * 0.82], [w / 2, h * 0.6], [w * 0.25, h * 0.48], [-w * 0.25, h * 0.5]]);
        g.fillStyle = ink(cols[1]); blob(g, [[-w * 0.38, h * 0.68], [-w * 0.2, h * 0.9], [w * 0.15, h * 0.93], [w * 0.36, h * 0.74], [w * 0.1, h * 0.62], [-w * 0.2, h * 0.6]]);
        g.fillStyle = ink(cols[2]); blob(g, [[-w * 0.2, h * 0.8], [0, h * 0.9], [w * 0.2, h * 0.84], [0, h * 0.74]]);
      }, w + 0.8, h + 0.4, 'tree');
    },
    pine({ h = rr(6, 9), w = rr(3, 4) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.22, -0.1, 0.44, h * 0.3);
        for (let k = 0; k < 4; k++) { const y0 = h * (0.18 + k * 0.19), ww = w * (1 - k * 0.2) / 2; g.fillStyle = ink(k % 2 ? C.pine : C.pineDeep); blob(g, [[-ww, y0], [ww, y0], [ww * 0.3, y0 + h * 0.2], [0, y0 + h * 0.3], [-ww * 0.3, y0 + h * 0.2]], 0.6); }
        g.fillStyle = ink(C.pineLit, 'print'); for (let k = 0; k < 4; k++) D2.ell(g, -w * 0.12, h * (0.24 + k * 0.19), w * 0.12, 0.08);
      }, w + 0.6, h + 0.3, 'pine', { gap: '#1e3020' });
    },
    bush({ w = rr(2.4, 3.2), h = null, col = C.leaf } = {}) {
      h = h ?? w * 0.62;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 24; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.1, r() * 6.28, 0.34); }, P2.shade(col, 0.16), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 8; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.1 + r() * 0.6) * box.h, w * 0.11, r() * 6.28, 0.3); }, P2.shade(col, -0.2), { depth: 0.6 });
        P.innerShade('#2a3010', { alpha: 0.3, blurPx: 9 });
      }];
    },
    flowers({ w = rr(1.8, 2.6), petal = pick([C.cream, C.coral, C.lavender, C.gold]) } = {}) {
      const F = Array.from({ length: 6 }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.1), r: rr(0.18, 0.26), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.leafDeep); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.4], [0, 0.6], [w * 0.4, 0.42], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.leaf); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 3, 0.4); g.fillStyle = ink(C.gold); D2.ell(g, f.x, f.y, f.r * 0.35, f.r * 0.35); }
      }, w + 1, 1.6, 'flowers', { depth: 0.8 });
    },
    tuft({ w = 1.8, h = 1.2, cols = [C.leaf, C.leafDeep, C.leafLit] } = {}) {
      const B = Array.from({ length: 7 }, (_, i) => ({ x: (i / 6 - 0.5) * w * 0.5, L: h * rr(0.7, 1.05), b: (i / 6 - 0.5) * w * 0.7 + rr(-0.15, 0.15), c: cols[i % 3] }));
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.c); ribbon(g, [[b.x, -0.05], [b.x + b.b * 0.3, b.L * 0.5], [b.x + b.b, b.L]], (u) => 0.3 * (1 - 0.8 * u)); } g.fillStyle = ink(cols[1]); D2.ell(g, 0, 0.06, w * 0.3, 0.2); }, w * 1.6 + 1, h + 0.4, 'tuft', { depth: 0.55 });
    },
    rock({ w = rr(1.2, 2.2), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => { const { box } = P; P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4); P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.85], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.45, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 }); P.innerShade('#3a2410', { alpha: 0.3, blurPx: 8 }); }];
    },
    hill(k, w = 60, cols = [C.hillD, C.hillC, C.hillB, C.hillA]) { const col = cols[k]; return [P2.shape.hill(R, { w: w - k * 5, h: 8 - k * 1.6, bumps: 2 + k }), (P) => { P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0); P.marks('dab', { color: P2.shade(col, -0.2), alpha: 0.4, size: 0.4, density: 0.2 }); P.innerShade('#2a3418', { alpha: 0.22, blurPx: 10 }); }]; },
  };

  // ---- the page --------------------------------------------------------------------------------------------------------
  const ROAD = P2.pathLine([[-46, 3.5], [-38, 2.5], [-30, 3.2], [-22, 2.2], [-14, 1.4], [-6, 1.6], [2, 1.2], [10, 3.2], [18, 2.6], [25, 1.2], [31, 0.6], [36, -0.5], [40, -1.6], [43, -2.2]], { step: 0.5 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale]);
    // the woods: moss and needles from x = 16 on (a soft edge)
    for (let k = 0; k < 900; k++) {
      const x = 14 + rnd() * 44, z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (1.4 + rnd() * 2.6) * ppu * (x < 19 ? 0.6 : 1);
      g.fillStyle = P2.rgba(rnd() < 0.6 ? C.moss : C.mossDeep, x < 18 ? 0.35 : 0.75); g.beginPath(); g.ellipse(X(x), Z(z), r, r * 0.7, rnd() * 3, 0, 7); g.fill();
    }
    torn(bandOf(ROAD.pts, () => 1.6), P2.rgba(C.road, 0.95));
    line(ROAD.pts, 0.5, P2.rgba(C.roadDeep, 0.5));
    for (let k = 0; k < 3000; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.08) * ppu;
      g.fillStyle = x > 16 ? P2.rgba(rnd() < 0.5 ? C.needle : C.mossDeep, 0.6) : P2.rgba(rnd() < 0.55 ? C.washDeep : '#f4f2d6', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { for (let q = 0; q < 3; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.leafDeep : C.leaf, 0.6); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); } }, { n: 9000, inside: 0.5, outside: 0.02 });
  }, { ppu: 22, seed: 41 });
  const roadAt = (x) => { const p = ROAD.pts; for (let i = 0; i < p.length - 1; i++) if (x >= p[i][0] && x <= p[i + 1][0]) { const k = (x - p[i][0]) / (p[i + 1][0] - p[i][0]); return p[i][1] + (p[i + 1][1] - p[i][1]) * k; } return x < p[0][0] ? p[0][1] : p[p.length - 1][1]; };

  // ---- a solid house: four walls, two gables, two roof slopes meeting at a ridge (a closed, tight volume) ----------------
  // opts: w (x), d (z), wallH, roofH, ov (eave overhang), paints { wall(P, side), roof(P), inside(P) }, holes { front, back,
  // left, right: [outline in that wall's drawing frame] }, ppu. The node's origin is the middle of the BACK wall's foot,
  // the house stands in front of it (z from 0 to d), so folded flat it lies on its back on the page, never under it.
  const house = ({ w = 6, d = 4.5, wallH = 3.2, roofH = 2.0, ov = 0.35, paints = {}, holes = {}, ppu = 34, T = 0.09, inside = 'kraft' }) => {
    const node = new THREE.Group(), base = { paper: H.paper, thickness: T, edgeWidth: 0.03, pxPerUnit: ppu, effects: 1, folds: [], contact: null, tone: 0.02 };
    const card = (pts, paint, back, hs, seed) => makeCard(pts, { ...base, paint, back: back || inside, holes: hs || null, seed });
    const rect = (W, Hh) => [[-W / 2, 0], [W / 2, 0], [W / 2, Hh], [-W / 2, Hh]];
    const gable = [[-d / 2, 0], [d / 2, 0], [d / 2, wallH], [0, wallH + roofH], [-d / 2, wallH]];
    const parts = {};
    parts.front = card(rect(w + T * 2, wallH), (P) => paints.wall(P, 'front'), null, holes.front, 11); parts.front.position.set(0, 0, d - T / 2);
    parts.back = card(rect(w + T * 2, wallH), (P) => paints.wall(P, 'back'), null, holes.back, 12); parts.back.position.set(0, 0, T / 2); parts.back.rotation.y = Math.PI;
    parts.right = card(gable, (P) => paints.wall(P, 'right'), null, holes.right, 13); parts.right.position.set(w / 2, 0, d / 2); parts.right.rotation.y = Math.PI / 2;
    parts.left = card(gable, (P) => paints.wall(P, 'left'), null, holes.left, 14); parts.left.position.set(-w / 2, 0, d / 2); parts.left.rotation.y = -Math.PI / 2;
    const phi = Math.atan2(roofH, d / 2), S = Math.hypot(d / 2, roofH), RW = w + ov * 2;
    const slope = (front) => {
      const pv = new THREE.Group(); pv.position.set(0, wallH + roofH + T * 0.6, d / 2); if (!front) pv.rotation.y = Math.PI;
      const m = card([[-RW / 2, -(S + ov)], [RW / 2, -(S + ov)], [RW / 2, 0], [-RW / 2, 0]], paints.roof, paints.under || 'kraft', null, front ? 15 : 16);
      m.rotation.x = -(Math.PI / 2 - phi); pv.add(m); node.add(pv); return pv;
    };
    parts.roofFront = slope(true); parts.roofBack = slope(false);
    // the ridge cap: a narrow strip folded over the ridge (two small cards meeting above the slopes' joint)
    const cap = new THREE.Group(); cap.position.set(0, wallH + roofH + T * 0.9, d / 2);
    for (const sd of [1, -1]) { const m = card([[-RW / 2 - 0.05, -0.32], [RW / 2 + 0.05, -0.32], [RW / 2 + 0.05, 0], [-RW / 2 - 0.05, 0]], (P) => { P.fill(P2.shade(C.roofDeep, -0.08)); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 4 }); }, 'kraft', null, 17 + sd); m.rotation.x = -(Math.PI / 2 - phi); const pv = new THREE.Group(); if (sd < 0) pv.rotation.y = Math.PI; pv.add(m); cap.add(pv); }
    node.add(cap);
    for (const k of ['front', 'back', 'right', 'left']) node.add(parts[k]);
    for (const k in parts) parts[k].traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    node.userData.parts = parts;
    return node;
  };
  const wallPaint = (col, deep, { timber = false, stones = false, planks = false } = {}) => (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.04), 0.5);
    if (planks) P.draw((g) => { g.strokeStyle = P2.rgba(deep, 0.55); g.lineWidth = 0.04; for (let x = box.x0; x < box.x1; x += 0.42) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); } for (let i = 0; i < box.w * box.h * 0.8; i++) { g.fillStyle = P2.rgba(deep, 0.5); D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.03, 0.05); } });
    if (stones) P.layer((g) => { for (let i = 0; i < box.w * 2.2; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * Math.min(box.h, 0.9); D2.ell(g, x, y, 0.22 + r() * 0.16, 0.14 + r() * 0.08); } }, C.stoneDeep, { depth: 0.5 });
    if (timber) P.layer((g) => { D2.rect(g, box.x0, box.y0 + 0.02, box.w, 0.2); D2.rect(g, box.x0, box.y1 - 0.24, box.w, 0.2); for (let x = box.x0 + 0.05; x < box.x1; x += 1.6) D2.rect(g, x, box.y0, 0.18, box.h); }, C.timber, { depth: 0.5 });
    P.innerShade('#4a3018', { alpha: 0.18, blurPx: 10 });
  };
  const roofPaint = (col, deep, { thatch = false } = {}) => (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.06), 0.4);
    if (thatch) P.draw((g) => { g.lineCap = 'round'; for (let i = 0; i < box.w * box.h * 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.strokeStyle = P2.rgba(r() < 0.5 ? deep : P2.shade(col, 0.15), 0.6); g.lineWidth = 0.03; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 0.05, y - 0.25); g.stroke(); } });
    else P.layer((g) => { for (let y = box.y0 + 0.1; y < box.y1; y += 0.42) for (let x = box.x0 + ((y * 7) % 0.5); x < box.x1; x += 0.5) D2.rect(g, x, y, 0.44, 0.34, 0.06); }, P2.shade(col, 0.07), { depth: 0.45 });
    P.innerShade('#3a1a0a', { alpha: 0.25, blurPx: 8 });
  };
  /** A printed window (day houses: glass, frame, shutters); used through paint layers. */
  const printWindow = (P, x, y, w, h, { glass = C.glass, frame = C.woodLit, shutter = '#6f8f9a', box = true } = {}) => {
    P.layer((g) => { D2.rect(g, x - w / 2 - 0.08, y - 0.08, w + 0.16, h + 0.16, 0.04); }, frame, { depth: 0.6 });
    P.layer((g) => { D2.rect(g, x - w / 2, y, w, h, 0.03); }, glass, { depth: 0.4 });
    P.layer((g) => { D2.rect(g, x - 0.03, y, 0.06, h); D2.rect(g, x - w / 2, y + h / 2 - 0.03, w, 0.06); }, frame, { depth: 0.3 });
    if (shutter) P.layer((g) => { D2.rect(g, x - w / 2 - 0.5, y, 0.4, h, 0.03); D2.rect(g, x + w / 2 + 0.1, y, 0.4, h, 0.03); }, shutter, { depth: 0.6 });
    if (box) P.layer((g) => { D2.rect(g, x - w / 2 - 0.15, y - 0.3, w + 0.3, 0.22, 0.04); }, C.woodDeep, { depth: 0.6 });
  };
  const printDoor = (P, x, w, h, col = C.wood) => {
    P.layer((g) => { blob(g, [[x - w / 2, 0], [x - w / 2, h * 0.8], [x - w * 0.35, h * 0.97], [x, h], [x + w * 0.35, h * 0.97], [x + w / 2, h * 0.8], [x + w / 2, 0]], 0.5); }, P2.shade(col, -0.12), { depth: 0.7 });
    P.layer((g) => { for (let k = -1; k <= 1; k++) D2.rect(g, x + k * w * 0.28 - 0.04, 0.05, 0.08, h * 0.85); D2.ell(g, x + w * 0.3, h * 0.45, 0.07, 0.07); }, P2.shade(col, -0.3), { depth: 0.3 });
  };
  const onPage = (node, x, z, yaw, height, d) => {   // the house's centre at (x, z): its back wall's foot is d/2 behind
    const bx = x - Math.sin(yaw) * d / 2, bz = z - Math.cos(yaw) * d / 2;
    return H.popup(null, null, { node, height, x: bx, z: bz, yaw, sway: 0, level: true });
  };

  // ---- placement helpers -----------------------------------------------------------------------------------------------
  const KEEP = [];                                  // [x, z, r]: where nothing may stand (the stages, the road)
  const free = (x, z, m = 0) => KEEP.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + m) && Math.abs(z - roadAt(x)) > 2.2 + m;
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.3, edge: EDGE, ...o }); };

  // =========================================================================================================== village
  const out = { C, K, SPOT, HOUSE, roadAt, free };
  stage.build('village', () => {
    EDGE = 0.05;
    // the mill: a stone-footed, timbered house with a thatched roof and a water wheel on its gable
    {
      const w = 6.4, d = 4.6, wallH = 3.4, roofH = 2.4;
      const node = house({ w, d, wallH, roofH, paints: {
        wall: (P, side) => { wallPaint(C.plaster, C.plasterDeep, { timber: true, stones: true })(P); if (side === 'front') { printDoor(P, -1.4, 1.2, 2.2, C.wood); printWindow(P, 1.4, 1.5, 1.0, 0.9, {}); } if (side === 'left' || side === 'right') printWindow(P, 0, 2.0, 0.7, 0.7, { shutter: null, box: false }); },
        roof: roofPaint(C.thatch, C.thatchDeep, { thatch: true }) } });
      // the wheel: a round card standing beside the right gable (spokes printed, paddles cut), on its own pivot
      const wheelPts = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, rr2 = i % 4 < 2 ? 1.75 : 1.5; wheelPts.push([Math.cos(a) * rr2, Math.sin(a) * rr2]); }
      const wheel = makeCard(wheelPts, { paper: H.paper, thickness: 0.1, edgeWidth: 0.03, pxPerUnit: 40, effects: 1, folds: [], contact: null, back: 'mirror', seed: 31, paint: (P) => { P.fill(C.woodDeep); P.layer((g) => { D2.ell(g, 0, 0, 1.3, 1.3); }, C.wood, { depth: 0.5 }); P.layer((g) => { for (let k = 0; k < 8; k++) { g.save(); g.rotate(k * Math.PI / 4); D2.rect(g, -0.08, 0, 0.16, 1.3); g.restore(); } D2.ell(g, 0, 0, 0.3, 0.3); }, C.woodDeep, { depth: 0.5 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 6 }); } });
      const wp = new THREE.Group(); wp.position.set(w / 2 + 0.35, 1.8, d / 2); wp.rotation.y = Math.PI / 2; wp.add(wheel); node.add(wp);
      out.millWheel = wheel;
      onPage(node, SPOT.mill[0], SPOT.mill[1], 0.18, 5.8, d);
      // flour sacks by the door
      for (const [dx, dz, s] of [[-3.6, 0.6, 1], [-3.0, 1.1, 0.85]]) put([[[-0.45, 0], [0.45, 0], [0.5, 0.6], [0.3, 0.95], [0, 1.05], [-0.3, 0.95], [-0.5, 0.6]], (P) => { P.gradient('#e8dcc0', '#f6eedc', 0.5); P.layer((g) => { D2.rect(g, -0.25, 0.86, 0.5, 0.08); }, '#b8a27a', { depth: 0.4 }); P.innerShade('#4a3018', { alpha: 0.25, blurPx: 6 }); }], SPOT.mill[0] + dx, SPOT.mill[1] + 2.9 + dz, { scale: s, sway: 0 });
      KEEP.push([SPOT.millFront[0], SPOT.millFront[1], 3.2], [SPOT.mill[0], SPOT.mill[1], 4.8]);
    }
    // the bush the dog hides behind (its own handle: it shakes)
    out.bush = put(K.bush({ w: 3.4, h: 2.0, col: C.leaf }), SPOT.bush[0], SPOT.bush[1], { sway: 0.2, yaw: 0 });
    put(K.bush({ w: 2.2, h: 1.3, col: C.leafDeep }), SPOT.bush[0] - 2.2, SPOT.bush[1] - 1.0, { sway: 0.2 });
    KEEP.push([SPOT.bush[0], SPOT.bush[1] + 2, 3.2]);
    // the stone wall the cat sits on: a solid block (front, back, ends and a cap), a village house behind it
    {
      const L = 7, Hh = 1.9, Dp = 0.9, node = new THREE.Group(), base = { paper: H.paper, thickness: 0.08, edgeWidth: 0.03, pxPerUnit: 40, effects: 1, folds: [], contact: null, tone: 0.02, back: 'kraft' };
      const stonePaint = (P) => { const { box, r } = P; P.gradient(P2.shade(C.stone, -0.08), P2.shade(C.stone, 0.05), 0.5); P.layer((g) => { for (let y = box.y0 + 0.05; y < box.y1; y += 0.36) for (let x = box.x0 + ((y * 3.1) % 0.6) - 0.3; x < box.x1; x += 0.55 + r() * 0.2) D2.rect(g, x, y, 0.5 + r() * 0.1, 0.3, 0.08); }, C.stoneLit, { depth: 0.5 }); P.innerShade('#3a2a18', { alpha: 0.25, blurPx: 8 }); };
      const add = (pts, x, y, z, ry = 0, rx = 0, seed = 1) => { const m = makeCard(pts, { ...base, paint: stonePaint, seed }); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.castShadow = m.receiveShadow = true; node.add(m); return m; };
      const rect = (W, h2) => [[-W / 2, 0], [W / 2, 0], [W / 2, h2], [-W / 2, h2]];
      add(rect(L, Hh), 0, 0, Dp, 0, 0, 41); add(rect(L, Hh), 0, 0, 0, Math.PI, 0, 42);
      add(rect(Dp, Hh), L / 2, 0, Dp / 2, Math.PI / 2, 0, 43); add(rect(Dp, Hh), -L / 2, 0, Dp / 2, -Math.PI / 2, 0, 44);
      add([[-L / 2 - 0.08, 0], [L / 2 + 0.08, 0], [L / 2 + 0.08, Dp + 0.16], [-L / 2 - 0.08, Dp + 0.16]], 0, Hh + 0.04, Dp + 0.08, 0, -Math.PI / 2, 45);
      out.wallTop = Hh + 0.08;
      H.popup(null, null, { node, height: Hh, x: SPOT.wall[0], z: SPOT.wall[1] - Dp / 2, yaw: 0, sway: 0, level: true });
      const hw = 5.2, hd = 4, hh = 3.0;
      onPage(house({ w: hw, d: hd, wallH: hh, roofH: 1.9, paints: { wall: (P, side) => { wallPaint('#eadcc0', C.plasterDeep, { timber: true })(P); if (side === 'front') { printWindow(P, -1.2, 1.4, 0.8, 0.8, { shutter: '#8a6a9a' }); printWindow(P, 1.2, 1.4, 0.8, 0.8, { shutter: '#8a6a9a' }); } }, roof: roofPaint('#b55a4a', C.roofDeep) } }), SPOT.wall[0] + 1, SPOT.wall[1] - 5.2, -0.1, 4.9, hd);
      KEEP.push([SPOT.wall[0], SPOT.wall[1] + 3.5, 4.2], [SPOT.wall[0] + 1, SPOT.wall[1] - 5.2, 3.8]);
    }
    // the cottage the rooster stands on: red tiles, a ridge he can walk
    {
      const w = 6, d = 4.4, wallH = 3.0, roofH = 2.2;
      onPage(house({ w, d, wallH, roofH, paints: { wall: (P, side) => { wallPaint('#f3e6c9', C.plasterDeep, { timber: true, stones: true })(P); if (side === 'front') { printDoor(P, 0, 1.1, 2.0, '#8a5a3a'); printWindow(P, -1.8, 1.3, 0.8, 0.8, {}); printWindow(P, 1.8, 1.3, 0.8, 0.8, {}); } }, roof: roofPaint(C.roofRed, C.roofDeep) } }), SPOT.cottage[0], SPOT.cottage[1], 0, 5.2, d);
      out.ridge = { x: SPOT.cottage[0], y: wallH + roofH + 0.12, z: SPOT.cottage[1] };
      KEEP.push([SPOT.cottage[0], SPOT.cottage[1], 4.4], [SPOT.cottage[0], SPOT.cottage[1] + 4.6, 3.0]);
    }
    KEEP.push([SPOT.meadow[0], SPOT.meadow[1] + 1.5, 4.5]);
    // trees, bushes, flowers along the road; far hills
    for (const [x, z, s] of [[-42, -8, 1.1], [-27, -9, 1.0], [-24, -3.5, 0.9], [-14, -7, 1.05], [-2, -9, 1.1], [9, -7, 1.0], [14, -4, 0.85], [-40, 8, 0.9], [-12, 9, 1.0], [6, 9.5, 0.95], [-30, -12, 1.2], [0, -14, 1.2], [-18, -14, 1.15]]) if (free(x, z)) put('tree', x, z, { scale: s, cross: true, sway: 0.12 });
    for (let i = 0; i < 70; i++) { const x = rr(-45, 16), z = rr(-16, 13); if (!free(x, z, 0.4)) continue; const k = R(); put(k < 0.35 ? 'flowers' : k < 0.65 ? 'tuft' : k < 0.85 ? 'bush' : 'rock', x, z, { scale: rr(0.6, 0.95), sway: k < 0.65 ? 0.5 : 0.1, res: 0.85 }); }
    for (let i = 0; i < 12; i++) { const x = SPOT.meadow[0] + rr(-4, 4), z = SPOT.meadow[1] + rr(-3.5, 0.5); if (Math.hypot(x - SPOT.meadow[0], z - SPOT.meadow[1] - 1.5) > 3.2) put('flowers', x, z, { scale: rr(0.7, 1.0), sway: 0.5 }); }
    H.stack(-14, -26, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 70); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.55 });
  });

  // ============================================================================================================== woods
  stage.build('woods', () => {
    EDGE = 0.05;
    KEEP.push([SPOT.tallTree[0], SPOT.tallTree[1] + 3.6, 3.2], [HOUSE.x, HOUSE.z, 7.6], [HOUSE.x + 6.5, HOUSE.z + 1, 3.0], [HOUSE.x - 1, HOUSE.z + 6.5, 4.5],
      [HOUSE.x + 9, HOUSE.z + 6, 4.5], [HOUSE.x + 12, HOUSE.z + 10, 4.5], [HOUSE.x + 13.5, HOUSE.z + 3, 3.5], [HOUSE.x + 8, HOUSE.z + 12.5, 4.0], [HOUSE.x - 12, HOUSE.z + 9, 4.5]);   // the lens's places round the tower and the robbers' meeting
    // the tall tree the rooster flies up (its own handle)
    out.tallTree = put(K.tree({ h: 9.5, w: 5.6, cols: [C.pineDeep, C.leafDeep, C.leaf] }), SPOT.tallTree[0], SPOT.tallTree[1], { cross: true, sway: 0.08, yaw: 0.25 });
    out.treeTop = [SPOT.tallTree[0], 8.4, SPOT.tallTree[1] + 0.2];
    // the owl's tree, the owl on a branch (a card that blinks: two prints)
    put(K.tree({ h: 7.5, w: 5, cols: [C.pineDeep, C.pine, C.leafDeep] }), SPOT.owlTree[0], SPOT.owlTree[1], { cross: true, sway: 0.06, yaw: -0.2 });
    const owlPaint = (shut) => (P) => {
      P.fill('#8a6a4a'); P.layer((g) => { blob(g, sym([[0, 0.95], [0.25, 0.9], [0.34, 0.6], [0.3, 0.2], [0, 0.05]])); }, '#c9a878', { depth: 0.5 });
      P.layer((g) => { D2.ell(g, -0.15, 0.68, 0.14, 0.14); D2.ell(g, 0.15, 0.68, 0.14, 0.14); }, '#fbf3dc', { depth: 0.5 });
      if (shut) P.layer((g) => { D2.rect(g, -0.26, 0.66, 0.2, 0.04); D2.rect(g, 0.06, 0.66, 0.2, 0.04); }, '#2a1a10', { depth: 0.3 });
      else P.layer((g) => { D2.ell(g, -0.15, 0.68, 0.07, 0.08); D2.ell(g, 0.15, 0.68, 0.07, 0.08); }, '#2a1a10', { depth: 0.3 });
      P.layer((g) => { g.beginPath(); g.moveTo(-0.05, 0.58); g.lineTo(0.05, 0.58); g.lineTo(0, 0.48); g.closePath(); g.fill(); }, '#e6a83a', { depth: 0.3 });
    };
    const owlPts = [[-0.4, 0], [0.4, 0], [0.45, 0.6], [0.4, 1.0], [0.25, 1.15], [0.15, 1.0], [-0.15, 1.0], [-0.25, 1.15], [-0.4, 1.0], [-0.45, 0.6]];
    const owl = new THREE.Group(); const mk = (shut) => { const m = makeCard(owlPts, { paper: H.paper, thickness: 0.05, edgeWidth: 0.02, pxPerUnit: 120, effects: 1, folds: [], contact: null, back: 'kraft', seed: shut ? 61 : 62, paint: owlPaint(shut) }); owl.add(m); return m; };
    out.owl = { group: owl, open: mk(false), shut: mk(true) }; out.owl.shut.visible = false;
    owl.position.set(SPOT.owlTree[0] - 1.1, 5.0, SPOT.owlTree[1] + 0.35); owl.scale.setScalar(0.9); H.scene.add(owl);
    // the forest: pines and oaks either side of the road, denser further in
    for (let i = 0; i < 60; i++) {
      const x = rr(17, 56), z = rr(-22, 14); if (!free(x, z, 0.8)) continue;
      const near = z > 3, k = R();
      if (near) { put(k < 0.6 ? 'tuft' : 'rock', x, z, { make: k < 0.6 ? { cols: [C.moss, C.mossDeep, C.leafDeep] } : {}, scale: rr(0.6, 0.85), sway: 0.3, res: 0.8 }); continue; }   // in front of the road: low things only (the lens stands there)
      if (near && k < 0.5) put('bush', x, z, { make: { col: pick([C.leafDeep, C.pine]) }, scale: rr(0.7, 1.0), sway: 0.15, res: 0.8 });
      else put(k < 0.6 ? 'pine' : 'tree', x, z, { make: k < 0.6 ? {} : { cols: [C.pineDeep, C.leafDeep, C.pine] }, scale: rr(0.8, 1.2) * (near ? 0.75 : 1), cross: true, sway: 0.08, res: 0.75 });
    }
    for (let i = 0; i < 40; i++) { const x = rr(17, 56), z = rr(-20, 14); if (!free(x, z, 0.3)) continue; put(R() < 0.6 ? 'tuft' : 'rock', x, z, { make: R() < 0.6 ? { cols: [C.moss, C.mossDeep, C.leafDeep] } : {}, scale: rr(0.6, 0.9), sway: 0.3, res: 0.8 }); }
    H.stack(42, -30, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k, 60, ['#5a6a5a', '#62705a', '#6c7a5c']); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.5 });
  });

  // ============================================================================================================== house
  stage.build('house', () => {
    const { w, d, wallH, roofH } = HOUSE, win = (x, y, ww, hh) => [[x - ww / 2, y], [x + ww / 2, y], [x + ww / 2, y + hh], [x - ww / 2, y + hh]];
    // holes (in each wall's own drawing frame: x across as seen from outside, y up): the big window on the right gable
    // (the tower's window), a small one in front, the door on the left gable
    const WR = { z: 0.3, y: 3.2, w: 1.5, h: 1.35 }, WF = { x: 2.2, y: 1.7, w: 1.3, h: 1.1 }, DL = { z: 1.2, w: 1.4, h: 2.5 };
    const insidePaint = (P) => { const { box, r } = P; P.gradient('#9a7650', '#b08a5e', 0.5); P.draw((g) => { g.strokeStyle = P2.rgba('#6e4e30', 0.6); g.lineWidth = 0.05; for (let y = box.y0; y < box.y1; y += 0.5) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); } for (let i = 0; i < box.w * box.h; i++) { g.fillStyle = P2.rgba('#6e4e30', 0.5); D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.04, 0.03); } }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 10 }); };
    const frameAround = (P, x, y, ww, hh) => { P.layer((g) => { D2.rect(g, x - ww / 2 - 0.16, y - 0.16, ww + 0.32, 0.16); D2.rect(g, x - ww / 2 - 0.16, y + hh, ww + 0.32, 0.16); D2.rect(g, x - ww / 2 - 0.16, y, 0.16, hh); D2.rect(g, x + ww / 2, y, 0.16, hh); }, C.woodDeep, { depth: 0.6 }); P.layer((g) => { D2.rect(g, x - ww / 2 - 0.3, y - 0.28, ww + 0.6, 0.14, 0.04); }, C.wood, { depth: 0.6 }); };
    const node = house({ w, d, wallH, roofH, ov: 0.45, ppu: 30, inside: insidePaint, paints: {
      wall: (P, side) => {
        wallPaint('#b89a72', '#7e6448', { planks: true, stones: true })(P);
        if (side === 'front') frameAround(P, WF.x, WF.y, WF.w, WF.h);
        if (side === 'right') frameAround(P, -WR.z, WR.y, WR.w, WR.h);
        if (side === 'left') P.layer((g) => { D2.rect(g, DL.z - DL.w / 2 - 0.16, 0, 0.16, DL.h + 0.16); D2.rect(g, DL.z + DL.w / 2, 0, 0.16, DL.h + 0.16); D2.rect(g, DL.z - DL.w / 2 - 0.16, DL.h, DL.w + 0.32, 0.16); }, C.woodDeep, { depth: 0.6 });
      },
      roof: roofPaint('#6e5a48', '#4e3e30'), under: insidePaint,
    }, holes: { front: [win(WF.x, WF.y, WF.w, WF.h)], right: [win(-WR.z, WR.y, WR.w, WR.h)], left: [[[DL.z - DL.w / 2, 0.0], [DL.z + DL.w / 2, 0.0], [DL.z + DL.w / 2, DL.h], [DL.z - DL.w / 2, DL.h]]] } });
    // the room inside (in the node's frame: x across, z from the back wall (0) to the front wall (d))
    const P0 = node.userData.parts, base = { paper: H.paper, thickness: 0.06, edgeWidth: 0.02, pxPerUnit: 44, effects: 1, folds: [], contact: null, tone: 0.02, back: 'kraft' };
    const inner = new THREE.Group(); node.add(inner);
    const add = (pts, paint, pos, rot = [0, 0, 0], seed = 1, o = {}) => { const m = makeCard(pts, { ...base, paint, seed, ...o }); m.position.set(...pos); m.rotation.set(...rot); m.castShadow = m.receiveShadow = true; inner.add(m); return m; };
    const rect = (W, h2, x0 = -W / 2) => [[x0, 0], [x0 + W, 0], [x0 + W, h2], [x0, h2]];
    // floor boards
    add(rect(w - 0.1, d - 0.1, -(w - 0.1) / 2), (P) => { const { box, r } = P; P.gradient('#a07a52', '#b8915f', 0.3); P.draw((g) => { g.strokeStyle = P2.rgba('#6a4a2c', 0.7); g.lineWidth = 0.04; for (let x = box.x0; x < box.x1; x += 0.55) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); } for (let i = 0; i < box.w * box.h * 0.6; i++) { g.fillStyle = P2.rgba('#6a4a2c', 0.4); D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.05, 0.02); } }); P.innerShade('#2a1408', { alpha: 0.35, blurPx: 14 }); }, [0, 0.04, 0.05], [-Math.PI / 2, 0, 0], 71);
    // the table: a top on two trestles, gold coins, a loaf, a ham
    const TB = { x: 0.6, z: d * 0.48, w: 3.2, d: 1.5, h: 1.25 };
    const wood = (P) => { P.gradient(C.woodDeep, C.wood, 0.4); P.marks('tick', { color: '#5a3a20', alpha: 0.4, size: 0.06, density: 0.4, angle: 0, width: 1 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 6 }); };
    add(rect(TB.w, TB.d), wood, [TB.x, TB.h, TB.z + TB.d / 2], [-Math.PI / 2, 0, 0], 72);
    for (const sx of [-1, 1]) add([[-0.6, 0], [0.6, 0], [0.18, TB.h - 0.05], [-0.18, TB.h - 0.05]], wood, [TB.x + sx * TB.w * 0.36, 0.04, TB.z], [0, Math.PI / 2, 0], 73 + sx);
    for (const sx of [-1, 1]) add(rect(TB.w * 0.9, 0.22), wood, [TB.x, TB.h - 0.24, TB.z + sx * (TB.d / 2 - 0.08)], [0, 0, 0], 75 + sx);
    out.coins = [];
    for (let i = 0; i < 14; i++) { const a = i * 2.4, rr3 = 0.1 + (i % 5) * 0.08, cx = TB.x - 0.7 + Math.cos(a) * rr3, cz = TB.z + 0.1 + Math.sin(a) * rr3 * 0.7; const disc = []; for (let q = 0; q < 14; q++) disc.push([Math.cos(q / 14 * 6.283) * 0.12, Math.sin(q / 14 * 6.283) * 0.12]); out.coins.push(add(disc, (P) => { P.fill('#e8b53c'); P.layer((g) => D2.ell(g, 0, 0, 0.08, 0.08), '#f6d36a', { depth: 0.3 }); }, [cx, TB.h + 0.08 + (i % 3) * 0.035, cz], [-Math.PI / 2, 0, a], 80 + i)); }
    const loaf = add([[-0.42, 0], [0.42, 0], [0.4, 0.2], [0.2, 0.34], [-0.2, 0.34], [-0.4, 0.2]], (P) => { P.gradient('#b8743a', '#dca060', 0.4); P.layer((g) => { for (const x of [-0.2, 0, 0.2]) D2.rect(g, x - 0.03, 0.14, 0.06, 0.14, 0.02); }, '#f0cc8a', { depth: 0.3 }); }, [TB.x + 0.5, TB.h + 0.06, TB.z + 0.25], [0, 0.4, 0], 96);
    const ham = add([[-0.3, 0], [0.34, 0], [0.4, 0.22], [0.18, 0.4], [-0.1, 0.36], [-0.34, 0.16]], (P) => { P.gradient('#b8504a', '#d8786a', 0.4); P.layer((g) => { D2.ell(g, 0.36, 0.26, 0.09, 0.09); }, '#f6ecd6', { depth: 0.4 }); }, [TB.x + 1.2, TB.h + 0.06, TB.z - 0.2], [0, -0.3, 0], 97);
    out.food = [loaf, ham];
    // the hearth against the back wall: a stone chimney breast with an arched opening, embers glowing in it
    const HX = -2.6, hw = 2.0, hh = 2.1, hd = 0.8;
    const stone = (P) => { const { box, r } = P; P.gradient('#8e8474', '#aaa090', 0.5); P.layer((g) => { for (let y = box.y0 + 0.05; y < box.y1; y += 0.34) for (let x = box.x0 + ((y * 3.3) % 0.5) - 0.25; x < box.x1; x += 0.45 + r() * 0.15) D2.rect(g, x, y, 0.4, 0.28, 0.08); }, '#bdb3a0', { depth: 0.5 }); P.innerShade('#2a1a10', { alpha: 0.3, blurPx: 8 }); };
    const arch = []; arch.push([-0.55, 0]); for (let q = 0; q <= 12; q++) { const a = Math.PI * q / 12; arch.push([-Math.cos(a) * 0.55, 0.8 + Math.sin(a) * 0.45]); } arch.push([0.55, 0]);
    add(rect(hw, hh), stone, [HX, 0.04, hd + 0.08], [0, 0, 0], 99, { holes: [arch.map(([x, y]) => [x, y + 0.02])] });
    for (const sx of [-1, 1]) add(rect(hd, hh), stone, [HX + sx * hw / 2, 0.04, hd / 2 + 0.08], [0, sx * Math.PI / 2, 0], 100 + sx);
    add(rect(hw + 0.2, hd + 0.1), stone, [HX, hh + 0.04, hd + 0.13], [-Math.PI / 2, 0, 0], 102);
    add([[-0.6, 0], [0.6, 0], [0.6, 0.9], [-0.6, 0.9]], (P) => { P.fill('#2a1a14'); P.innerShade('#000000', { alpha: 0.5, blurPx: 10 }); }, [HX, 0.05, 0.12], [0, 0, 0], 103);
    const emberMat = new THREE.MeshBasicMaterial({ color: '#ff8a3a' }), embers = new THREE.Group();
    for (let i = 0; i < 7; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.07 + (i % 3) * 0.03, 10), emberMat); m.rotation.x = -Math.PI / 2; m.position.set(HX - 0.35 + i * 0.11, 0.08 + (i % 2) * 0.03, 0.45 + (i % 3) * 0.08); embers.add(m); }
    const logs = add([[-0.5, 0], [0.5, 0], [0.45, 0.2], [-0.45, 0.2]], (P) => { P.fill('#5a3a24'); P.layer((g) => { D2.ell(g, -0.42, 0.1, 0.08, 0.08); D2.ell(g, 0.42, 0.1, 0.08, 0.08); }, '#c8a070', { depth: 0.3 }); }, [HX, 0.06, 0.62], [0, 0, 0], 104);
    inner.add(embers); out.embers = embers; out.emberMat = emberMat;
    // the straw pile (back right): three golden mounds, one in front of the other
    for (const [dx, dz, s, col] of [[0, 0.5, 1.15, C.strawDeep], [-0.5, 1.1, 1.0, C.straw], [0.6, 1.3, 0.85, '#ecd07a']]) {
      const pts = []; for (let q = 0; q <= 16; q++) { const a = Math.PI * q / 16; pts.push([-Math.cos(a) * 1.2 * s, Math.sin(a) * 0.95 * s * (1 + 0.08 * Math.sin(q * 3.1))]); }
      add(pts, (P) => { const { box, r } = P; P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.08), 0.3); P.draw((g) => { g.lineCap = 'round'; for (let i = 0; i < 260; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.strokeStyle = P2.rgba(r() < 0.5 ? C.strawDeep : '#f6e08a', 0.7); g.lineWidth = 0.025; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 0.3, y + 0.15); g.stroke(); } }); P.innerShade('#4a3010', { alpha: 0.25, blurPx: 8 }); }, [3.0 + dx, 0.05, 0.4 + dz], [0, -0.15, 0], 110 + Math.round(dx * 10));
    }
    // the beam (들보) across the room under the roof: a long square timber (four cards)
    const BY = wallH - 0.3, BZ = d * 0.36, BL = w - 0.2;
    for (const [ry, rx, y, z] of [[0, 0, BY - 0.14, BZ + 0.14], [Math.PI, 0, BY - 0.14, BZ - 0.14], [0, -Math.PI / 2, BY + 0.14, BZ + 0.14], [0, Math.PI / 2, BY - 0.14, BZ - 0.14]]) add(rect(BL, 0.28), wood, [0, y, z], [rx, ry, 0], 120 + Math.round(y * 10 + z));
    // the lantern over the table (it glows while the robbers feast; dark after the friends put the light out)
    const lantern = new THREE.Group(), lanMat = new THREE.MeshBasicMaterial({ color: '#ffd27a' });
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.36, 10), lanMat); lantern.add(glass);
    const capM = add([[-0.24, 0], [0.24, 0], [0, 0.22]], (P) => P.fill('#3a2a20'), [0, 0, 0], [0, 0, 0], 130); inner.remove(capM); capM.position.set(0, 0.18, 0); lantern.add(capM);
    lantern.position.set(TB.x, BY - 0.62, BZ); inner.add(lantern);
    const lamp = new THREE.PointLight('#ffb36a', 0, 9, 1.2); lamp.position.set(TB.x, BY - 0.9, BZ + 0.3); inner.add(lamp);
    const ember = new THREE.PointLight('#ff7a2a', 0, 4.5, 1.5); ember.position.set(HX, 0.5, 0.9); inner.add(ember);
    const moon = new THREE.PointLight('#9fb4ff', 0, 11, 1.0); moon.position.set(w / 2 - 1.0, wallH - 0.6, d / 2 + WR.z); inner.add(moon); out.moon = moon;
    out.lantern = lantern; out.lanMat = lanMat; out.lamp = lamp; out.emberLight = ember; out.wild = [P0.front, P0.roofFront];
    // the door (on the left gable, hinged at its back edge: it swings out)
    const doorP = new THREE.Group(); doorP.position.set(-w / 2 - 0.05, 0.02, d / 2 + DL.z - DL.w / 2); doorP.rotation.y = -Math.PI / 2;
    const door = makeCard([[0, 0], [DL.w - 0.04, 0], [DL.w - 0.04, DL.h - 0.04], [0, DL.h - 0.04]], { ...base, thickness: 0.08, pxPerUnit: 40, seed: 140, paint: (P) => { printDoor(P, (DL.w - 0.04) / 2, DL.w - 0.04, DL.h * 1.12, '#6e4a2e'); }, back: (P) => P.fill('#5e3e26') });
    door.castShadow = true; doorP.add(door); node.add(doorP); out.door = doorP;
    out.houseNode = node;
    out.houseHandle = onPage(node, HOUSE.x, HOUSE.z, 0, 7.5, d);
    // world places inside and around (the node is level and unrotated: local (x, z) -> world (HOUSE.x + x, HOUSE.z - d/2 + z))
    const Wp = (x, y, z) => [HOUSE.x + x, y, HOUSE.z - d / 2 + z];
    out.room = { table: Wp(TB.x, TB.h, TB.z), tableTop: TB.h + 0.04, hearth: Wp(HX, 0, hd + 0.9), straw: Wp(3.0, 0, 2.6), beam: Wp(1.6, BY + 0.14, BZ), door: Wp(-w / 2 + 0.9, 0, d / 2 + DL.z), doorOut: Wp(-w / 2 - 1.6, 0, d / 2 + DL.z),
      window: Wp(w / 2, WR.y, d / 2 + WR.z), windowIn: Wp(w / 2 - 0.9, 0, d / 2 + WR.z), floorY: 0.1, Wp, TB, centre: Wp(0, 0, d / 2) };
    out.tower = Wp(w / 2 + 1.25, 0, d / 2 + WR.z);
  });
  return out;
}
