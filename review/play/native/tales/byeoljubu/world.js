// 별주부전 / the world: one printed page holds both worlds of the tale, left to right: the dragon king's palace on the
// sea floor, the shore where the turtle comes up, and the mountain forest where the rabbit lives.
//   sets    'palace' (x < -10: the hall with its hip roof, two coral towers, the throne on its dais, the gate with three
//           doors, coral, kelp, rocks), 'shore' (the waterline's wave cards, the rabbit's flat rock, the gull's rock,
//           dune grass, a pine), 'forest' (pines and round trees, bushes, the squirrel's stump, the big rock, far hills).
//           Each set lies flat until the tale goes there; the folds and rises are waves on the tale clock.
//   ground  the printed page: pale sea-floor sand with ripples, the water at the shore, sand, then meadow with a path
//           that forks twice on its way up to the big rock.
// Every piece is drawn here (cards, crosses, folded volumes); nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, crossCard, makeCard } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2, sym } from '../../lib/actor.js';

export const C = {
  ground: '#d9d6bc', floor: '#d3dfcf', floorDeep: '#b9cfc4', ripple: '#eef3e6', sea: '#79aebf', seaPale: '#a9d3d6', foam: '#f4f6ee',
  sand: '#eedfb6', sandDeep: '#dcc894', meadow: '#b4c784', meadowDeep: '#98b26a', path: '#eadab0',
  coral: '#ea7a6a', coralDeep: '#cf5a52', coralPink: '#f0a0a6', kelp: '#5f9a6a', kelpDeep: '#43784f', kelpLit: '#86b878',
  red: '#c8423a', redDeep: '#9e2f2a', wall: '#f3ead6', roof: '#3f6f78', roofDeep: '#2f565e', gold: '#e8b84a', jade: '#5fa38f',
  rock: '#a9a294', rockDeep: '#857e72', rockLit: '#c4bdae', pine: '#4f7f4a', pineDeep: '#3c6639', leaf: '#7da552', leafLit: '#9cbe62',
  bark: '#7c583e', barkLit: '#987352', flower: '#f2c94c', flowerPink: '#ef9fb0', hillA: '#a8c08a', hillB: '#8fae7e', hillC: '#7f9e86', hillD: '#7a8f96',
  reefA: '#7fb0a8', reefB: '#6a9e9c', reefC: '#5d8c94',
};
export const SPOT = {
  THRONE: [-38, 0.62, -9.2], DOCTOR: [-41.2, 0, -6.4], OCTO: [-41.0, 0, -4.4], CRAB_HALL: [-34.0, 0, -3.2],
  JARA_HALL: [-35.2, 0, -5.0], RABBIT_HALL: [-37.0, 0, -5.0],
  GATE: [-22, 0, -0.6], GATE_FRONT: [-21.6, 0, 3.0], CRAB_GATE: [-18.4, 0, 1.8],
  WATER_UP: [-1.8, 0, 4.4], SHORE_JARA: [0.6, 0, 2.6], GULL_ROCK: [2.6, 0, -0.8], FLAT_ROCK: [6.4, 0, 0.8],
  SAGE: [6.6, 0, 3.6], LIE: [3.0, 0, 4.6],
  PATH0: [13.5, 0, 4.4], SQ_STUMP: [24.4, 0, -0.6], JARA_SQ: [22.2, 0, 1.6], BOAR: [35.4, 0, -1.6], JARA_BOAR: [32.8, 0, 0.8],
  BIG_ROCK: [46.6, 0, -9.2], JARA_MEET: [42.0, 0, -4.4], RABBIT_MEET: [44.4, 0, -5.4],
};
export const ROCK_TOP = 1.05, GULL_TOP = 0.72, STUMP_TOP = 0.62;

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a);
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#2a2a1a', gap = '#2c3a2a', lip = 0.6, lipColor = '#f4ecd0' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  let EDGE = 0.05;
  const pop = ([pts, paint], x, z, o = {}) => H.popup(pts, paint, { x, z, sway: 0.2, edge: EDGE, ...o });
  // ---- pieces ---------------------------------------------------------------------------------------------------------
  const K = {
    kelp: ({ h = rr(2.2, 3.6), n = 4 } = {}) => piece((g, ink) => { g.fillStyle = ink(C.kelpDeep); D2.ell(g, 0, 0.08, n * 0.2, 0.2); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.32, bend = rr(-0.5, 0.5); g.fillStyle = ink([C.kelp, C.kelpDeep, C.kelpLit][i % 3]); ribbon(g, [[x, -0.05], [x + bend * 0.5, h * 0.35], [x - bend * 0.3, h * 0.7], [x + bend, h * (0.8 + 0.2 * R())]], (u) => 0.24 * (1 - 0.7 * u)); } }, 2.4, h + 0.3, 'kelp', { depth: 0.6, gap: C.kelpDeep }),
    coral: ({ h = rr(1.6, 2.6), col = C.coral } = {}) => piece((g, ink) => { g.fillStyle = ink(col); const br = (x, y, a, L, w, d) => { const x1 = x + Math.sin(a) * L, y1 = y + Math.cos(a) * L; ribbon(g, [[x, y], [x1, y1]], w, w * 0.75); if (d > 0) { br(x1, y1, a - 0.5, L * 0.72, w * 0.75, d - 1); br(x1, y1, a + 0.45, L * 0.7, w * 0.75, d - 1); } else D2.ell(g, x1, y1, w * 0.7, w * 0.7); }; br(0, -0.05, 0, h * 0.42, 0.32, 3); g.fillStyle = ink(P2.shade(col, 0.15), 'print'); for (let i = 0; i < 10; i++) D2.ell(g, rr(-0.8, 0.8), rr(0.3, h * 0.9), 0.04, 0.04); }, 2.6, h * 1.3, 'coral', { depth: 0.7, gap: P2.shade(col, -0.4) }),
    rock: ({ w = rr(1.4, 2.4), h = rr(0.7, 1.2), col = C.rock } = {}) => piece((g, ink) => { g.fillStyle = ink(col); blob(g, [[-w / 2, 0], [-w * 0.45, h * 0.55], [-w * 0.2, h], [w * 0.15, h * 0.92], [w * 0.45, h * 0.6], [w / 2, 0]]); g.fillStyle = ink(P2.shade(col, 0.1)); blob(g, [[-w * 0.3, h * 0.5], [-w * 0.15, h * 0.85], [w * 0.05, h * 0.8], [-w * 0.05, h * 0.5]]); g.fillStyle = ink(P2.shade(col, -0.15), 'print'); for (let i = 0; i < 6; i++) D2.ell(g, rr(-w * 0.35, w * 0.35), rr(0.1, h * 0.7), 0.05, 0.035); }, w + 0.2, h + 0.15, 'rock', { depth: 0.7 }),
    shell: ({ col = C.coralPink } = {}) => piece((g, ink) => { g.fillStyle = ink(col); blob(g, [[-0.32, 0.02], [-0.3, 0.2], [0, 0.42], [0.3, 0.2], [0.32, 0.02]]); g.fillStyle = ink(P2.shade(col, -0.18), 'print'); for (const a of [-0.6, -0.3, 0, 0.3, 0.6]) { g.save(); g.translate(0, 0.02); g.rotate(a); D2.rect(g, -0.01, 0, 0.02, 0.36); g.restore(); } }, 0.8, 0.5, 'shell', { depth: 0.5 }),
    anemone: ({ col = C.coralPink } = {}) => piece((g, ink) => { g.fillStyle = ink(col); for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 1.6; ribbon(g, [[0, 0.1], [Math.sin(a) * 0.4, 0.1 + Math.cos(a) * 0.55]], 0.09, 0.06); } g.fillStyle = ink(P2.shade(col, -0.2)); D2.ell(g, 0, 0.12, 0.3, 0.14); }, 1.2, 0.85, 'anemone', { depth: 0.55 }),
    wave: ({ w = rr(4, 6), h = 0.7 } = {}) => [P2.shape.waves(R, { w, h, crests: Math.round(w / 1.2) }), (P) => { P.gradient(C.sea, C.seaPale, 0); P.layer((g) => { for (let i = 0; i < 5; i++) D2.ell(g, rr(-w / 2, w / 2), rr(h * 0.55, h * 0.9), 0.4, 0.07); }, C.foam, { depth: 0.4 }); P.innerShade('#1a3a4a', { alpha: 0.18, blurPx: 6 }); }],
    grass: ({ h = rr(0.8, 1.4), col = C.meadowDeep } = {}) => piece((g, ink) => { for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.12, b = (i - 3) * 0.12 + rr(-0.08, 0.08); g.fillStyle = ink(i % 2 ? col : P2.shade(col, 0.12)); ribbon(g, [[x, -0.05], [x + b * 0.4, h * 0.5], [x + b, h * rr(0.75, 1)]], (u) => 0.13 * (1 - 0.8 * u)); } }, 1.6, h + 0.2, 'grass', { depth: 0.5, gap: P2.shade(col, -0.45) }),
    pine: ({ h = rr(5, 7.5) } = {}) => piece((g, ink) => { g.fillStyle = ink(C.bark); D2.rect(g, -0.16, 0, 0.32, h * 0.3); for (let i = 0; i < 4; i++) { const y = h * (0.18 + i * 0.19), w = (1 - i * 0.2) * h * 0.3; g.fillStyle = ink(i % 2 ? C.pine : C.pineDeep); blob(g, [[-w, y], [w, y], [w * 0.4, y + h * 0.16], [0, y + h * 0.3], [-w * 0.4, y + h * 0.16]], 0.6); } }, h * 0.7, h * 1.02, 'pine', { depth: 0.8, gap: C.pineDeep }),
    tree: ({ h = rr(4.5, 6.5), col = C.leaf } = {}) => piece((g, ink) => { g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.05], [0.05, h * 0.4], [-0.05, h * 0.55]], 0.42, 0.28); g.fillStyle = ink(col); for (const [x, y, r] of [[0, h * 0.72, h * 0.27], [-h * 0.2, h * 0.6, h * 0.2], [h * 0.2, h * 0.6, h * 0.2], [0, h * 0.88, h * 0.16]]) D2.ell(g, x, y, r, r * 0.9); g.fillStyle = ink(P2.shade(col, 0.14), 'print'); for (let i = 0; i < 12; i++) D2.ell(g, rr(-h * 0.3, h * 0.3), rr(h * 0.5, h * 0.95), 0.18, 0.12); }, h * 0.9, h * 1.06, 'tree', { depth: 0.8, gap: P2.shade(col, -0.45) }),
    bush: ({ w = rr(1.6, 2.6), col = C.leaf } = {}) => piece((g, ink) => { g.fillStyle = ink(col); for (let i = 0; i < 5; i++) D2.ell(g, (i - 2) * w * 0.18, 0.4 + Math.sin(i * 1.7) * 0.15, w * 0.24, 0.42); g.fillStyle = ink(C.flower, 'print'); for (let i = 0; i < 6; i++) D2.ell(g, rr(-w * 0.4, w * 0.4), rr(0.3, 0.8), 0.06, 0.06); }, w + 0.3, 1.1, 'bush', { depth: 0.6, gap: P2.shade(col, -0.45) }),
    flowers: ({ col = C.flowerPink } = {}) => piece((g, ink) => { g.fillStyle = ink(C.meadowDeep); D2.ell(g, 0, 0.06, 0.5, 0.12); for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.18, h = rr(0.4, 0.7); g.fillStyle = ink(C.meadowDeep); D2.rect(g, x - 0.015, 0, 0.03, h); g.fillStyle = ink(i % 2 ? col : C.flower); D2.ell(g, x, h, 0.09, 0.09); } }, 1.2, 0.85, 'flowers', { depth: 0.5 }),
    hill: (k, w, cols) => [P2.shape.hill(R, { w: w - k * 5, h: 7 - k * 1.4, bumps: 2 + k }), (P) => { const col = cols[k]; P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0); P.innerShade('#2a3418', { alpha: 0.2, blurPx: 10 }); }],
  };
  const cross = (pc, x, z, o = {}) => pop(pc, x, z, { cross: true, ...o });

  // ---- the page -------------------------------------------------------------------------------------------------------
  const PATH = P2.pathLine([[12, 5], [17, 3.6], [22.5, 2.4], [28, 1.6], [33.5, 1.2], [38, -1.6], [42, -4.4], [45, -6.8]], { step: 0.5 });
  const BRANCH_L = P2.pathLine([[22.5, 2.4], [21, -4], [19, -12]], { step: 0.6 }), BRANCH_R2 = P2.pathLine([[33.5, 1.2], [40, 2.6], [50, 2.2]], { step: 0.6 }), BRANCH_L2 = P2.pathLine([[33.5, 1.2], [32, -6], [30, -14]], { step: 0.6 });
  H.printGround(({ g, X, Z, rnd, washes, torn, bandOf, line, W: GW, H: GH }) => {
    const b = H.bounds, sx = (x) => X(x);
    const grad = g.createLinearGradient(sx(-62), 0, sx(62), 0);
    const stop = (x, col) => grad.addColorStop((x - b.x0) / (b.x1 - b.x0), col);
    stop(-62, C.floorDeep); stop(-14, C.floor); stop(-9.5, C.seaPale); stop(-6, C.sea); stop(-1.2, C.seaPale); stop(0.2, C.sand); stop(9, C.sand); stop(13, C.meadow); stop(62, C.meadowDeep);
    g.fillStyle = grad; g.fillRect(0, 0, GW, GH);
    for (let k = 0; k < 900; k++) {                                                          // sea-floor ripples and land speckle
      const x = b.x0 + rnd() * (b.x1 - b.x0), z = b.z0 + rnd() * (b.z1 - b.z0);
      if (x < -11) { g.strokeStyle = P2.rgba(C.ripple, 0.5); g.lineWidth = 2; g.beginPath(); g.ellipse(X(x), Z(z), 26, 5, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
      else if (x > 0.5 && x < 11) { g.fillStyle = P2.rgba(rnd() < 0.5 ? C.sandDeep : '#fff6e0', 0.6); g.beginPath(); g.arc(X(x), Z(z), 1.6, 0, 7); g.fill(); }
      else if (x > 13) { g.fillStyle = P2.rgba(rnd() < 0.5 ? P2.shade(C.meadowDeep, -0.15) : '#d8e6a8', 0.5); g.beginPath(); g.ellipse(X(x), Z(z), 2.4, 1.2, rnd() * 3, 0, 7); g.fill(); }
    }
    for (let i = 0; i < 4; i++) { g.strokeStyle = P2.rgba(C.foam, 0.75 - i * 0.15); g.lineWidth = 3; g.beginPath(); for (let z = b.z0; z <= b.z1; z += 1) { const x = -1.0 - i * 1.6 + Math.sin(z * 0.6 + i) * 0.35; z === b.z0 ? g.moveTo(X(x), Z(z)) : g.lineTo(X(x), Z(z)); } g.stroke(); }
    torn(bandOf(PATH.pts, () => 1.5), P2.rgba(C.path, 0.95)); torn(bandOf(BRANCH_L.pts, () => 1.1), P2.rgba(C.path, 0.9)); torn(bandOf(BRANCH_R2.pts, () => 1.1), P2.rgba(C.path, 0.9)); torn(bandOf(BRANCH_L2.pts, () => 1.1), P2.rgba(C.path, 0.9));
    torn(bandOf([[-30, 3.5], [-26, 1.2], [-22, 0.5]], () => 2.2), P2.rgba('#e9eedf', 0.8));      // the pale walk to the gate
    torn(bandOf([[-38, -3], [-38, -7.5]], () => 2.6), P2.rgba('#e9eedf', 0.8));                   // and before the throne
  }, { ppu: 22, seed: 51 });

  // ---- the palace on the sea floor --------------------------------------------------------------------------------------
  const hall = (x, z, w, d, h, roofH, yaw, name, doors = 0) => {
    const o = H.cardOpts(x, z, 1, null, 1.2);
    const wall = (wi) => (P) => {
      const { box } = P; P.fill(C.wall);
      P.layer((gg) => { const n = Math.max(2, Math.round(box.w / 1.6)); for (let i = 0; i <= n; i++) D2.rect(gg, box.x0 + i * box.w / n - 0.14, box.y0, 0.28, box.h); }, C.red, { depth: 0.6 });
      P.layer((gg) => { D2.rect(gg, box.x0, box.y0 + box.h - 0.5, box.w, 0.5); }, C.jade, { depth: 0.5 });
      P.layer((gg) => { D2.rect(gg, box.x0, box.y0 + box.h - 0.62, box.w, 0.12); }, C.gold, { depth: 0.4 });
      if (!doors) {                                                         // lattice windows in every bay, and a door in the front
        const n = Math.max(2, Math.round(box.w / 1.6)), bw = box.w / n;
        for (let i = 0; i < n; i++) { const cx = box.x0 + (i + 0.5) * bw, isDoor = wi === 0 && i === Math.floor(n / 2), ww = bw * 0.62, wh = isDoor ? box.h * 0.62 : box.h * 0.34, y0 = isDoor ? box.y0 : box.y0 + box.h * 0.3;
          P.layer((gg) => D2.rect(gg, cx - ww / 2, y0, ww, wh), isDoor ? C.redDeep : '#7a3a2a', { depth: 0.7 });
          P.layer((gg) => { const m = 0.08; D2.rect(gg, cx - ww / 2 + m, y0 + m, ww - 2 * m, wh - 2 * m); }, isDoor ? C.red : '#f6ecd2', { depth: 0.4 });
          P.layer((gg) => { const m = 0.08, k = isDoor ? 2 : 4; for (let q = 1; q < k; q++) D2.rect(gg, cx - ww / 2 + q * ww / k - 0.025, y0 + m, 0.05, wh - 2 * m); for (let q = 1; q < 3; q++) D2.rect(gg, cx - ww / 2 + m, y0 + q * wh / 3 - 0.025, ww - 2 * m, 0.05); }, isDoor ? C.gold : '#9a4a34', { depth: 0.3 });
        }
      }
      if (doors && wi === 0) for (let k = 0; k < 3; k++) { const cx = box.x0 + box.w * (0.2 + 0.3 * k), dw = k === 1 ? 1.5 : 1.2, dh = k === 1 ? 2.1 : 1.8;
        P.layer((gg) => { gg.beginPath(); gg.moveTo(cx - dw / 2, box.y0); gg.lineTo(cx - dw / 2, box.y0 + dh - dw / 2); gg.arc(cx, box.y0 + dh - dw / 2, dw / 2, Math.PI, 0, true); gg.lineTo(cx + dw / 2, box.y0); gg.closePath(); gg.fill(); }, k === 1 ? '#2a1612' : C.redDeep, { depth: 0.8 });
        if (k !== 1) P.layer((gg) => { D2.rect(gg, cx - 0.03, box.y0, 0.06, dh - 0.1); for (const sx of [-1, 1]) for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) D2.ell(gg, cx + sx * (0.18 + q * 0.22) * dw / 1.2, box.y0 + 0.4 + r * 0.45, 0.045, 0.045); }, C.gold, { depth: 0.4 }); }
      P.innerShade('#3a2a1a', { alpha: 0.18, blurPx: 10 });
    };
    const roof = (P) => { P.fill(C.roof); P.marks('tick', { color: C.roofDeep, alpha: 0.6, size: 0.12, density: 0.7, angle: 1.57, width: 2 }); P.innerShade('#10282c', { alpha: 0.25, blurPx: 8 }); };
    const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'pyramid', roofH, paper: H.paper, seed: 300 + Math.round(x), paints: { wall: [wall(0), wall(1), wall(2), wall(3)], roof }, print: o, center: true });
    node.name = name; return H.popup(null, null, { node, height: h + roofH, x, z, yaw, sway: 0, self: false });
  };
  const tower = (x, z, r, h, col) => {
    const fp = Array.from({ length: 10 }, (_, i) => [Math.cos(-i / 10 * Math.PI * 2) * r, Math.sin(-i / 10 * Math.PI * 2) * r]);
    const node = prismFold(fp, { h, roof: 'pyramid', roofH: r * 1.6, paper: H.paper, seed: 500 + Math.round(x), print: H.cardOpts(x, z, 1, null, 1), center: true,
      paints: { wall: (P) => { P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.06), 0); P.layer((gg) => { const { box } = P; for (let i = 0; i < 8; i++) D2.ell(gg, box.x0 + rr(0, box.w), box.y0 + rr(0, box.h), 0.1, 0.1); }, P2.shade(col, 0.18), { depth: 0.4 }); P.innerShade('#3a1a1a', { alpha: 0.2, blurPx: 8 }); }, roof: (P) => { P.fill(C.gold); P.innerShade('#5a3a10', { alpha: 0.25, blurPx: 6 }); } } });
    return H.popup(null, null, { node, height: h + r * 1.6, x, z, yaw: 0, sway: 0 });
  };
  const handles = {};
  stage.build('palace', () => {
    EDGE = 0.05;
    hall(-38, -17.5, 12, 5.5, 4.6, 2.6, 0, 'palace hall');
    tower(-47, -15.5, 1.3, 6.2, C.coralPink); tower(-29, -15.5, 1.3, 6.2, C.coralPink);
    handles.gate = hall(-22, -0.6, 7.6, 1.6, 3.0, 1.1, 0.12, 'palace gate', 3);
    // the middle door's two leaves (they stand only while the gate does; they swing in when the crab says so)
    { const g = new THREE.Group(); g.position.set(-22, 0.02, -0.6); g.rotation.y = 0.12; g.name = 'gate leaves'; H.scene.add(g);
      const dw = 1.5, dh = 2.1, r = dw / 2;
      const leaf = (sd) => {
        const poly = [[0, 0]];
        if (sd > 0) { poly.push([r, 0]); for (let i = 0; i <= 8; i++) { const a = Math.PI / 2 + i / 8 * Math.PI / 2; poly.push([r + r * Math.cos(a), dh - r + r * Math.sin(a)]); } }
        else { for (let i = 0; i <= 8; i++) { const a = Math.PI - i / 8 * Math.PI / 2; poly.push([-(r + r * Math.cos(a)), dh - r + r * Math.sin(a)]); } poly.push([-r, 0]); }
        const card = makeCard(poly, { paint: (P) => { P.fill(C.redDeep); P.layer((gg) => { const { box } = P; for (let row = 0; row < 3; row++) for (let q = 0; q < 2; q++) D2.ell(gg, box.x0 + box.w * (0.3 + q * 0.4), box.y0 + 0.4 + row * 0.45, 0.045, 0.045); }, C.gold, { depth: 0.4 }); P.innerShade('#2a0a08', { alpha: 0.2, blurPx: 6 }); },
          paper: H.paper, thickness: 0.05, edgeWidth: 0.02, pxPerUnit: 70, seed: 811 + (sd > 0 ? 1 : 0), back: 'kraft', folds: [], contact: null });
        const pv = new THREE.Group(); pv.position.set(-sd * r, 0, 0.86); pv.add(card); g.add(pv); return pv;
      };
      handles.leaves = { group: g, left: leaf(1), right: leaf(-1) };
    }
    // the throne: a dais (a low folded box) and the chair's back
    { const x = SPOT.THRONE[0], z = SPOT.THRONE[2];
      const dais = prismFold([[-2.3, 0], [2.3, 0], [2.3, -2.2], [-2.3, -2.2]], { h: 0.6, roof: 'flat', paper: H.paper, seed: 700, center: true, print: H.cardOpts(x, z, 1, null, 1.2), paints: { wall: (P) => { P.fill(C.red); P.layer((gg) => { const { box } = P; D2.rect(gg, box.x0, box.y0 + box.h - 0.12, box.w, 0.12); }, C.gold, { depth: 0.4 }); P.innerShade('#3a1a1a', { alpha: 0.2, blurPx: 6 }); }, roof: (P) => { P.fill('#e9d9a8'); P.innerShade('#5a3a10', { alpha: 0.15, blurPx: 8 }); } } });
      H.popup(null, null, { node: dais, height: 0.6, x, z: z + 0.2, yaw: 0, sway: 0 });
      handles.throne = pop(piece((g, ink) => { g.fillStyle = ink(C.gold); blob(g, sym([[0, 3.3], [0.7, 3.2], [1.15, 2.7], [1.2, 0.6], [1.4, 0.5], [1.4, 0], [0, 0]]), 0.8); g.fillStyle = ink(C.red); blob(g, sym([[0, 2.95], [0.6, 2.85], [0.92, 2.5], [0.95, 0.7], [0, 0.7]]), 0.8); g.fillStyle = ink(C.gold, 'print'); D2.ell(g, 0, 2.45, 0.3, 0.3); g.fillStyle = ink(C.jade, 'print'); D2.ell(g, 0, 2.45, 0.17, 0.17); }, 3.0, 3.4, 'throne'), x, z - 1.0, { yaw: 0, sway: 0, scale: 0.86 });
    }
    for (const [x, z, col] of [[-44, -6.5, C.coral], [-32, -6.5, C.coralPink], [-46, -2, C.coralPink], [-30, -1.5, C.coral], [-27, 4, C.coral], [-15.5, 0.2, C.coralPink], [-52, -8, C.coral], [-14, -6, C.coral]]) cross(K.coral({ col }), x, z, { sway: 0.15 });
    for (const [x, z] of [[-48, -4], [-28.5, -4.5], [-43, 1.5], [-25.5, 6], [-13, 2.5], [-18, -5], [-50, 2], [-34, 5.5], [-55, -12], [-12, -12], [-24, -9], [-52, -16]]) pop(K.kelp(), x, z, { sway: 0.8 });
    for (const [x, z] of [[-45, 4], [-31, 3.5], [-19, 6.5], [-52, 4.5], [-15, -1]]) pop(K.rock({ col: C.rockLit }), x, z, { cross: 'half', sway: 0 });
    for (const [x, z, col] of [[-40.5, 1.5, C.coralPink], [-35, 2.5, '#f2c4a0'], [-24, 5.5, C.coralPink], [-29, 6.5, '#f2c4a0']]) pop(K.shell({ col }), x, z, { sway: 0 });
    for (const [x, z] of [[-43, -1], [-33, 0.5], [-17, 3.2]]) pop(K.anemone({ col: [C.coralPink, '#f5b46a', '#b9a0d8'][Math.floor(rr(0, 3))] }), x, z, { sway: 0.5 });
    H.stack(-38, -30, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k, 44, [C.reefC, C.reefB, C.reefA]); return { pts, paint, d: k * 2.2, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.6 });
  });
  // ---- the shore ---------------------------------------------------------------------------------------------------------
  stage.build('shore', () => {
    EDGE = 0.05;
    for (const [x, z] of [[-3.6, 8.5], [-4.2, 2.5], [-3.4, -3.5], [-4.6, -10], [-6.5, 5.5], [-7, -6]]) pop(K.wave(), x, z, { sway: 0.3, yaw: 0.25 });
    handles.flatRock = pop(piece((g, ink) => { g.fillStyle = ink(C.rock); blob(g, [[-1.4, 0], [-1.35, 0.8], [-1.0, 1.05], [0.9, 1.08], [1.3, 0.8], [1.45, 0]]); g.fillStyle = ink(C.rockLit); blob(g, [[-1.0, 0.95], [0.9, 0.98], [0.6, 0.7], [-0.8, 0.7]]); g.fillStyle = ink(C.rockDeep, 'print'); for (let i = 0; i < 8; i++) D2.ell(g, rr(-1.1, 1.1), rr(0.1, 0.6), 0.06, 0.04); }, 3.1, 1.2, 'flat rock'), SPOT.FLAT_ROCK[0], SPOT.FLAT_ROCK[2] - 0.3, { yaw: 0, sway: 0, cross: 'half' });
    pop(K.rock({ w: 1.5, h: GULL_TOP }), SPOT.GULL_ROCK[0], SPOT.GULL_ROCK[2] - 0.2, { yaw: 0, sway: 0, cross: 'half' });
    for (const [x, z] of [[1.5, -5], [9, -2.5], [4, 7.5], [-0.5, -9], [8.5, 6.5]]) pop(K.rock(), x, z, { cross: 'half', sway: 0 });
    for (const [x, z] of [[3.5, -3.5], [9.5, 3], [7.5, -6], [11, -1], [5, 6.8], [10.5, 7.5], [2, 8.5]]) pop(K.grass({ col: '#9fb06a' }), x, z, { sway: 0.6 });
    for (const [x, z] of [[10.5, -8.5], [-1, -14]]) cross(K.pine({ h: 6 }), x, z, { sway: 0.1 });
    for (const [x, z, col] of [[2.5, 6.2, C.coralPink], [8, 4.8, '#f2c4a0']]) pop(K.shell({ col }), x, z, { sway: 0 });
  });
  // ---- the mountain forest -------------------------------------------------------------------------------------------------
  stage.build('forest', () => {
    EDGE = 0.05;
    pop(piece((g, ink) => { g.fillStyle = ink(C.bark); blob(g, [[-0.55, 0], [-0.5, STUMP_TOP], [0.5, STUMP_TOP], [0.55, 0]]); g.fillStyle = ink('#e3c48e'); D2.ell(g, 0, STUMP_TOP, 0.5, 0.1); }, 1.3, STUMP_TOP + 0.15, 'stump'), SPOT.SQ_STUMP[0], SPOT.SQ_STUMP[2] - 0.15, { yaw: 0, sway: 0, cross: 'half' });
    handles.bigRock = pop(piece((g, ink) => { g.fillStyle = ink(C.rock); blob(g, [[-2.4, 0], [-2.3, 1.8], [-1.4, 3.1], [0.2, 3.4], [1.8, 2.8], [2.5, 1.4], [2.6, 0]]); g.fillStyle = ink(C.rockLit); blob(g, [[-1.5, 2.6], [-0.2, 3.1], [1.2, 2.6], [0.2, 2.0], [-1.0, 1.9]]); g.fillStyle = ink(C.rockDeep, 'print'); for (let i = 0; i < 12; i++) D2.ell(g, rr(-2, 2), rr(0.2, 2.4), 0.09, 0.06); g.fillStyle = ink(C.leaf); D2.ell(g, -1.9, 0.35, 0.7, 0.4); D2.ell(g, 2.0, 0.3, 0.6, 0.35); }, 5.4, 3.6, 'big rock'), SPOT.BIG_ROCK[0], SPOT.BIG_ROCK[2], { yaw: -0.1, sway: 0, cross: 'half' });
    for (const [x, z, h] of [[18, -6, 6.5], [27, -7, 7.2], [15, -12, 6], [38, -10, 7], [52, -4, 6.5], [30, -16, 7.5], [56, -14, 7], [41, -18, 6.5], [20, -18, 7]]) cross(K.pine({ h }), x, z, { sway: 0.12 });
    for (const [x, z, col] of [[26, -2.8, C.leaf], [37.5, -5, C.leafLit], [48.5, -1.5, C.leaf], [16.5, -1.8, C.leafLit], [58, 3, C.leaf]]) cross(K.tree({ col }), x, z, { sway: 0.15 });
    for (const [x, z] of [[36.8, -2.6], [33.6, -3.4], [29, 4.8], [19.5, 5.5], [40.5, -6.8], [49.5, -7.5], [44, -10.6]]) pop(K.bush(), x, z, { sway: 0.3 });
    for (const [x, z] of [[20, 0.2], [27.5, 3.8], [31, -1.2], [39, 0.5], [45.5, -3.2], [14.5, 1.5], [36, 4.2]]) pop(K.flowers({ col: R() < 0.5 ? C.flowerPink : '#c9b2e8' }), x, z, { sway: 0.4 });
    for (const [x, z] of [[17.5, 2.2], [25.5, 0.8], [30.5, 2.8], [41, -2.2], [47.5, -5], [21, -1.2], [35, 2.6]]) pop(K.grass(), x, z, { sway: 0.6 });
    H.stack(36, -30, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 60, [C.hillD, C.hillC, C.hillB, C.hillA]); return { pts, paint, d: k * 2.4, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.6 });
  });
  return { handles, PATH };
}
