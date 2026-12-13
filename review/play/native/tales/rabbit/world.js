// 토끼와 거북이 / the world: a spring meadow printed and cut in this tale's palette, one long page the lens tracks along.
//   village  (x -76..-42) a forest village: five solid folded houses (walls all round, hip roofs), round trees, a path
//            and a little square; the rabbit and the turtle meet here (R01-R02), the owl postman calls (R03)
//   course   (x -40..52) the race: the start line and its stands (three solid tiers), the big stone on the track, the
//            stream with reeds, the hill (a solid folded mound: two profile cards and a strip creased over the top; it
//            is terrain, so it stands from the opening and never folds) with the shady tree on its top, the finish
//            line and its stands; far rows of trees and nested hill sails close the top
//   drum     the referee's big drum at the start (it comes when the narrator brings it, R04)
//   dream    past the finish (clear page): lilac clouds, stars, a podium and a giant carrot (the rabbit's dream, R07)
//   podium   the real prize-giving podium by the finish (R11); party: lanterns and bunting for the night (R11)
// Pieces are functions with options (a later shared library); repeated ones are printed once and stamped.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#c9d69a', wash: '#bccd86', washDeep: '#a9bf72', washPale: '#dde6b2', sand: '#efe0b6', sandDeep: '#dcc893', track: '#ead7a6',
  leaf: '#8fbf5a', moss: '#6f9d43', pine: '#4f7a34', olive: '#93a04e', sage: '#a8b98a', bark: '#7c583e', barkLit: '#987352',
  coral: '#e36b5c', pink: '#f2a6b8', lilac: '#b9a3d6', yellow: '#f2c84e', cream: '#fbf3dc', sky: '#cfe6f2',
  water: '#7cc4d8', waterDeep: '#4fa6bf', waterLit: '#bfe0f2', stone: '#b7ab98', stoneDeep: '#8f8270', ink: '#3a2412',
  hillA: '#b5c98a', hillB: '#a2b986', hillC: '#93a98a', hillD: '#8c9c92',
  walls: ['#f3e3c3', '#ecc9a2', '#d6e4e6', '#f2d3c9', '#e9ddb0'], roofs: ['#d9654f', '#6c8fc0', '#e39a4a', '#8a6fb0', '#c4574a'],
  wood: '#c8925a', woodDeep: '#a06e3e', red: '#d9534a', white: '#fbf6ea', gold: '#f2c14e', lantern: '#f6b84b', dusk: '#4a3f7a',
};
export const TRACK_Z = 1.6;                                    // the race runs along x at this z
export const X = { village: -58, start: -32, stone: -16, stream: -4, hill0: 6, top0: 13, top1: 21, hill1: 28, tree: 17, finish: 36, podium: 43 };
export const HILL_H = 2.6, HILL_Z = [-9, 6];
/** The height of the hill's top at x (0 off the hill): the cast stands on it. */
export const hillY = (x) => {
  if (x <= X.hill0 || x >= X.hill1) return 0;
  const sm = (u) => u * u * (3 - 2 * u);
  if (x < X.top0) return HILL_H * sm((x - X.hill0) / (X.top0 - X.hill0));
  if (x > X.top1) return HILL_H * sm((X.hill1 - x) / (X.hill1 - X.top1));
  return HILL_H;
};
export const groundY = (x, z) => (z > HILL_Z[0] && z < HILL_Z[1] ? hillY(x) : 0);

export function buildWorld(H, stage) {
  const R = P2.rng(5150), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#2e3a14', gap = '#3e4a24', lip = 0.6, lipColor = '#eef2c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(34, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));

  // ---- the pieces -------------------------------------------------------------------------------------------------------------
  const K = {
    tree({ h = rr(5.5, 7), w = rr(4.2, 5.4), col = pick([C.leaf, C.moss, C.olive]), fruit = R() < 0.4 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.08, h * 0.3], [-0.05, h * 0.55]], 0.62, 0.42);
        ribbon(g, [[0, h * 0.42], [-w * 0.18, h * 0.6]], 0.26, 0.16); ribbon(g, [[0, h * 0.46], [w * 0.16, h * 0.64]], 0.24, 0.15);
        g.fillStyle = ink(P2.shade(col, -0.16)); for (const [x, y, r] of [[-w * 0.26, h * 0.62, w * 0.27], [w * 0.26, h * 0.64, w * 0.26], [0, h * 0.8, w * 0.33], [-w * 0.1, h * 0.56, w * 0.24]]) D2.ell(g, x, y, r, r * 0.9);
        g.fillStyle = ink(col); for (const [x, y, r] of [[-w * 0.2, h * 0.7, w * 0.22], [w * 0.2, h * 0.72, w * 0.21], [0, h * 0.86, w * 0.25]]) D2.ell(g, x, y, r, r * 0.88);
        g.fillStyle = ink(P2.shade(col, 0.14)); for (const [x, y, r] of [[-w * 0.16, h * 0.8, w * 0.1], [w * 0.14, h * 0.86, w * 0.09], [0.1, h * 0.93, w * 0.1]]) D2.ell(g, x, y, r, r * 0.8);
        if (fruit) { g.fillStyle = ink(C.coral); for (const [x, y] of [[-w * 0.24, h * 0.66], [w * 0.22, h * 0.7], [w * 0.02, h * 0.78], [-w * 0.05, h * 0.62], [w * 0.3, h * 0.6]]) D2.ell(g, x, y, 0.16, 0.16); }
      }, w + 0.6, h * 1.08 + 0.3, 'tree', { depth: 1.1 });
    },
    pine({ h = rr(6, 8) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.22, -0.1, 0.44, h * 0.3);
        for (let k = 0; k < 4; k++) { const y = h * (0.2 + k * 0.19), w = h * (0.34 - k * 0.07); g.fillStyle = ink(k % 2 ? C.pine : P2.shade(C.pine, 0.1)); D2.poly(g, [[-w, y], [w, y], [0, y + h * 0.32]]); }
      }, h * 0.75, h * 1.05, 'pine');
    },
    bush({ w = rr(2.2, 3.2), col = pick([C.leaf, C.moss, C.olive]), flowers = R() < 0.6 } = {}) {
      const h = w * rr(0.55, 0.68), fc = pick([C.coral, C.pink, C.yellow, C.cream, C.lilac]);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 5 + Math.floor(R() * 2), depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 20; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * (0.1 + r() * 0.05), r() * 6.28, 0.34); }, P2.shade(col, 0.15), { depth: 0.8 });
        if (flowers) P.layer((g) => { for (let i = 0; i < 9; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.3 + r() * 0.6) * box.h, w * 0.04, w * 0.04); }, fc, { depth: 0.6 });
        P.innerShade('#2a3a10', { alpha: 0.28, blurPx: 9 });
      }];
    },
    tuft({ w = 1.8, h = 1.2, n = 7, cols = [C.leaf, C.moss, C.olive] } = {}) {
      const B = Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return { x: (u - 0.5) * w * 0.5, L: h * (0.6 + 0.4 * Math.sin(u * Math.PI)) * rr(0.85, 1.1), bend: (u - 0.5) * w * 0.8 + rr(-0.15, 0.15), col: cols[i % cols.length] }; });
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, 0.26); } g.fillStyle = ink(P2.shade(cols[1], -0.08)); D2.ell(g, 0, 0.06, w * 0.32, 0.2); }, w * 1.5 + 0.9, h * 1.15 + 0.3, 'tuft', { depth: 0.55, gap: P2.shade(cols[1], -0.45) });
    },
    flowers({ w = rr(1.6, 2.4), petal = pick([C.coral, C.pink, C.yellow, C.cream, C.lilac]) } = {}) {
      const F = Array.from({ length: 4 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.45, 1.0), r: rr(0.17, 0.24), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.4], [-w * 0.12, 0.6], [w * 0.14, 0.55], [w * 0.4, 0.42], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 3, 0.4); }
        for (const f of F) { g.fillStyle = ink(petal === C.yellow ? C.coral : C.yellow); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1.0, 1.5, 'flowers', { depth: 0.8 });
    },
    rock({ w = rr(1.2, 2.2), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.marks('dab', { color: C.sage, alpha: 0.5, size: 0.06, density: 0.25 });
        P.innerShade('#3a2c18', { alpha: 0.3, blurPx: 8 });
      }];
    },
    reed({ h = rr(1.6, 2.4) } = {}) {
      return piece((g, ink) => {
        for (const [x, b, L] of [[-0.3, -0.25, 1], [0, 0.1, 1.1], [0.3, 0.3, 0.9], [-0.1, -0.05, 0.8]]) { g.fillStyle = ink(C.olive); blade(g, x, h * L, b, 0.16, 0.6); }
        g.fillStyle = ink(C.bark); for (const [x, b, L] of [[0, 0.1, 1.1], [0.3, 0.3, 0.9]]) D2.ell(g, x + b, h * L + 0.1, 0.09, 0.3, -b * 0.4);
      }, 1.8, h * 1.25 + 0.4, 'reed', { depth: 0.6 });
    },
    cloud({ w = rr(4, 6), col = '#fbf8f0' } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(col); for (const [x, y, r] of [[-w * 0.3, 0.5, w * 0.2], [0, 0.75, w * 0.27], [w * 0.3, 0.5, w * 0.19], [w * 0.1, 0.35, w * 0.22], [-w * 0.12, 0.35, w * 0.2]]) D2.ell(g, x, y, r, r * 0.72); g.fillStyle = ink(P2.shade(col, -0.06), 'print'); D2.ell(g, 0, 0.25, w * 0.4, 0.12); }, w * 1.2, w * 0.55 + 0.6, 'cloud', { depth: 0.7, gap: '#d8d4e8', shade: '#6a6a8a', soft: 0.12 });
    },
    hill(k, w = 70) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 8 - k * 1.6, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 18; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.6, 0.7, 0.8); D2.rect(g, x - 0.08, y, 0.16, 0.5); } }, P2.shade(col, -0.18), { depth: 0.5 });
      P.innerShade('#2a3a20', { alpha: 0.2, blurPx: 10 });
    }]; },
  };
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  // stamped pieces: printed once, used many times (memory)
  const stamp = (kind, n, make = () => ({})) => Array.from({ length: n }, () => { const [pts, paint] = K[kind](make()); return { pts, paint, mat: H.printed(pts, paint, { res: 0.8 }) }; });
  const STAMPS = { tuft: stamp('tuft', 3), bush: stamp('bush', 4), flowers: stamp('flowers', 4), tree: stamp('tree', 4), pine: stamp('pine', 2), rock: stamp('rock', 2) };
  const putS = (kind, x, z, o = {}) => { const s = pick(STAMPS[kind]); return H.popup(s.pts, null, { x, z, sway: 0.4, edge: EDGE, materials: s.mat, ...o }); };

  // ---- the page ------------------------------------------------------------------------------------------------------------
  const PATH = P2.pathLine([[-78, 6.5], [-70, 4.4], [-62, 3.6], [-54, 3.4], [-46, 2.8], [-40, TRACK_Z + 0.4], [-34, TRACK_Z]], { step: 0.5 });
  const RACE = P2.pathLine([[-36, TRACK_Z], [-20, TRACK_Z], [0, TRACK_Z], [20, TRACK_Z], [40, TRACK_Z], [54, TRACK_Z + 0.4]], { step: 0.5 });
  H.printGround(({ g, ppu, X: PX, Z: PZ, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(PATH.pts, () => 1.5), P2.rgba(C.sand, 0.92));
    torn([[-66, -3], [-50, -3.5], [-49, 6], [-67, 6.5]].map(([x, z], i) => [x + Math.sin(i * 2) * 0.6, z]), P2.rgba(C.sand, 0.85));   // the village square
    torn(bandOf(RACE.pts, () => 1.7), P2.rgba(C.track, 0.95));
    line(RACE.pts, 0.12, P2.rgba(C.sandDeep, 0.5));
    const stripe = (x, check) => { const w = 0.55, z0 = TRACK_Z - 1.8, z1 = TRACK_Z + 1.8; for (let k = 0; k < 9; k++) for (let j = 0; j < 2; j++) { g.fillStyle = check ? ((k + j) % 2 ? '#3a3532' : '#fbf6ea') : '#fbf6ea'; g.fillRect(PX(x - w / 2 + j * w / 2), PZ(z0 + k * (z1 - z0) / 9), w / 2 * ppu, (z1 - z0) / 9 * ppu); } };
    stripe(X.start, false); stripe(X.finish, true);
    for (let k = 0; k < 2400; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.washDeep, -0.2), 0.4) : P2.rgba(pick([C.cream, C.yellow, C.pink, '#ffffff']), 0.7);
      g.beginPath(); g.ellipse(PX(x), PZ(z), r, r, 0, 0, 7); g.fill();
    }
    drifts((x, y) => { for (let q = 0; q < 4; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.moss : C.olive, 0.6); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); } }, { n: 9000, inside: 0.5, outside: 0.02 });
  }, { ppu: 17, seed: 33 });
  // the stream: a flat sheet of water laid across the track, its banks sand
  const flat = (poly, paint, ppu, name, y = 0.05) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 71, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const bankL = [], bankR = []; for (let z = -16; z <= 18; z += 1) { bankL.push([X.stream - 2.1 + Math.sin(z * 0.7) * 0.3, z]); bankR.push([X.stream + 2.1 + Math.sin(z * 0.6 + 1) * 0.3, z]); }
  flat([...bankL.map(([x, z]) => [x - 0.6, z]), ...bankR.slice().reverse().map(([x, z]) => [x + 0.6, z])], (P) => { P.fill(C.sand); P.marks('dot', { color: C.sandDeep, alpha: 0.6, size: 0.05, density: 0.4 }); P.innerShade('#6a5020', { alpha: 0.18, blurPx: 8 }); }, 30, 'stream banks', 0.03);
  const water = flat([...bankL, ...bankR.slice().reverse()], (P) => {
    const { box, r } = P;
    P.gradient(C.waterDeep, C.water, 0.5);
    P.draw((g) => { g.strokeStyle = P2.rgba(C.waterLit, 0.85); g.lineWidth = 0.07; g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.beginPath(); g.moveTo(x - 0.3, y); g.quadraticCurveTo(x, y + 0.14, x + 0.3, y); g.stroke(); } });
    P.innerShade('#1a4a6a', { alpha: 0.3, blurPx: 10 });
  }, 34, 'stream water', 0.06);

  // ---- the hill: a solid mound (two profile cards and a strip creased over the top) ----------------------------------------------
  {
    const xs = []; for (let x = X.hill0; x <= X.hill1 + 1e-6; x += (X.hill1 - X.hill0) / 22) xs.push(x);
    const prof = [[X.hill0 - 0.01, 0], ...xs.map((x) => [x, hillY(x)]), [X.hill1 + 0.01, 0]];
    const grass = (k) => (P) => { const { box, r } = P; P.gradient(P2.shade(C.leaf, -0.1 - k), P2.shade(C.leaf, 0.02 - k), 0); P.layer((g) => { for (let i = 0; i < box.w * box.h * 0.5; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.16, r() * 6.28, 0.3); }, P2.shade(C.moss, -k), { depth: 0.5 }); P.innerShade('#2a3a10', { alpha: 0.25, blurPx: 9 }); };
    for (const [z, name] of [[HILL_Z[1], 'hill front'], [HILL_Z[0], 'hill back']]) {
      const m = makeCard(prof.map(([x, y]) => [x - X.tree, y]), { paint: grass(name === 'hill back' ? 0.06 : 0), paper: H.paper, thickness: 0.06, edgeWidth: 0.03, pxPerUnit: 30, seed: 81, folds: [], contact: null, back: 'kraft', tone: 0 });
      m.position.set(X.tree, 0, z); m.name = name; H.scene.add(m);
    }
    const D = HILL_Z[1] - HILL_Z[0], zm = (HILL_Z[0] + HILL_Z[1]) / 2;
    for (let i = 0; i < xs.length - 1; i++) {
      const xa = xs[i], xb = xs[i + 1], ya = hillY(xa), yb = hillY(xb), L = Math.hypot(xb - xa, yb - ya);
      const grp = new THREE.Group(); grp.position.set((xa + xb) / 2, (ya + yb) / 2 + 0.03, zm); grp.rotation.z = Math.atan2(yb - ya, xb - xa);
      const ty0 = zm - (TRACK_Z + 1.7), ty1 = zm - (TRACK_Z - 1.7);
      const m = makeCard([[-L / 2 - 0.02, -D / 2], [L / 2 + 0.02, -D / 2], [L / 2 + 0.02, D / 2], [-L / 2 - 0.02, D / 2]], { paint: (P) => {
        grass(0.02 * (i % 2))(P);
        P.layer((g) => { g.beginPath(); g.rect(-L / 2 - 0.1, ty0, L + 0.2, ty1 - ty0); g.fill(); }, C.track, { depth: 0.3 });
        P.marks('dot', { color: C.sandDeep, alpha: 0.5, size: 0.05, density: 0.2 });
      }, paper: H.paper, thickness: 0.05, edgeWidth: 0, pxPerUnit: 30, seed: 90 + i, folds: [], contact: null, back: false, tone: 0 });
      m.rotation.x = -Math.PI / 2; m.name = `hill top ${i}`; grp.add(m); H.scene.add(grp);
    }
  }

  // ---- structures --------------------------------------------------------------------------------------------------------
  const wallPaint = (col, { boards = false } = {}) => (P) => { const { box, r } = P; P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.04), 0); if (boards) P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(col, -0.25), 0.5); g.lineWidth = 0.03; for (let x = box.x0; x < box.x1; x += 0.45) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); } }); P.marks('dot', { color: P2.shade(col, -0.2), alpha: 0.3, size: 0.04, density: 0.2 }); P.innerShade('#4a3018', { alpha: 0.22, blurPx: 9 }); };
  const roofPaint = (col) => (P) => { const { box } = P; P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.05), 0); P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(col, -0.3), 0.55); g.lineWidth = 0.05; for (let y = box.y0 + 0.3; y < box.y1; y += 0.4) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); } }); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 9 }); };
  /** A house: a solid folded volume (four walls and a hip roof), a door and windows cut through the front (holes into its dark inside). */
  const house = (x, z, { w = 3.6, d = 3.0, h = 2.6, wall = C.walls[0], roof = C.roofs[0], yaw = 0 } = {}) => {
    const door = [[w / 2 - 0.45, 0.02], [w / 2 + 0.45, 0.02], [w / 2 + 0.45, 1.35], [w / 2, 1.6], [w / 2 - 0.45, 1.35]];
    const win = (cx) => [[cx - 0.35, 1.25], [cx + 0.35, 1.25], [cx + 0.35, 1.95], [cx - 0.35, 1.95]];
    const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'pyramid', roofH: 1.7, paper: H.paper, seed: Math.round(x * 7), paints: { wall: wallPaint(wall, { boards: R() < 0.5 }), roof: roofPaint(roof) }, holes: { 0: [door, win(0.55), win(w - 0.55)], 1: [win(d / 2)], 3: [win(d / 2)] }, print: { pxPerUnit: 44, effects: 1 } });
    return H.popup(null, null, { node, height: h + 1.7, x, z, yaw, sway: 0 });
  };
  /** A tier of the stands: a closed box (four walls and a lid), wood planks. */
  const tier = (x, z, { w = 10, d = 1.4, h = 0.8 } = {}) => {
    const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: H.paper, seed: Math.round(x * 3 + h * 10), paints: { wall: wallPaint(C.wood, { boards: true }), roof: wallPaint(P2.shade(C.wood, 0.08), { boards: true }) }, print: { pxPerUnit: 36, effects: 1 } });
    return H.popup(null, null, { node, height: h, x, z, yaw: 0, sway: 0, level: true });
  };
  const stands = (x, z) => [0, 1, 2].map((k) => tier(x, z - k * 1.4, { h: 0.7 + k * 0.7, w: 11 - k * 0.6 }));
  /** A flag post (a cross: it reads from any side). */
  const flagPost = (x, z, { col = C.red, check = false, h = 3.2 } = {}) => put(piece((g, ink) => {
    g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.08, -0.05, 0.16, h);
    if (check) { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { g.fillStyle = ink((i + j) % 2 ? '#3a3532' : C.white); D2.rect(g, 0.08 + i * 0.3, h - 0.95 + j * 0.3, 0.3, 0.3); } }
    else { g.fillStyle = ink(col); D2.poly(g, [[0.08, h - 0.05], [1.3, h - 0.45], [0.08, h - 0.85]]); }
    g.fillStyle = ink(C.gold); D2.ell(g, 0, h + 0.05, 0.14, 0.14);
  }, 3.0, h + 0.4, 'flag post', { depth: 0.6 }), x, z, { cross: true, sway: 0.15, yaw: 0.4 });
  /** A drum: a twelve-sided closed volume (walls round, a lid), red with a gold zigzag. */
  const drum = (x, z, { r = 0.62, h = 0.95 } = {}) => {
    const fp = Array.from({ length: 12 }, (_, i) => { const a = -i / 12 * Math.PI * 2 - Math.PI / 2 - Math.PI / 12; return [Math.cos(a) * r, Math.sin(a) * r + r]; });
    const node = prismFold(fp, { h, roof: 'flat', paper: H.paper, seed: 444, paints: { wall: (P) => { const { box } = P; P.fill(C.red); P.layer((g) => { g.beginPath(); for (let k = 0; k <= 4; k++) g.lineTo(box.x0 + box.w * k / 4, box.y0 + (k % 2 ? 0.75 : 0.25) * box.h); g.lineTo(box.x1, box.y0 + 0.35 * box.h); for (let k = 4; k >= 0; k--) g.lineTo(box.x0 + box.w * k / 4, box.y0 + (k % 2 ? 0.85 : 0.35) * box.h); g.fill(); }, C.gold, { depth: 0.4 }); P.innerShade('#4a1010', { alpha: 0.25, blurPx: 6 }); }, roof: (P) => { P.fill('#f6ead0'); P.innerShade('#6a5030', { alpha: 0.3, blurPx: 8 }); } }, print: { pxPerUnit: 60, effects: 1 }, center: true });
    return H.popup(null, null, { node, height: h, x, z, yaw: 0, sway: 0, level: true });
  };
  /** A podium: three closed boxes (the middle one highest), a star on the winner's step. */
  const podium = (x, z, { w = 1.6, d = 1.3, top = C.gold } = {}) => [[-w, 1.0, C.lilac], [0, 1.6, top], [w, 0.7, C.coral]].map(([dx, h, col], i) => {
    const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: H.paper, seed: 500 + i, paints: { wall: (P) => { wallPaint(col)(P); if (i === 1) P.layer((g) => { const st = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.16 : 0.38; st.push([w / 2 + Math.cos(a) * r, h * 0.55 + Math.sin(a) * r]); } g.beginPath(); st.forEach(([px, py], q) => (q ? g.lineTo(px, py) : g.moveTo(px, py))); g.fill(); }, C.white, { depth: 0.6 }); }, roof: wallPaint(P2.shade(col, 0.1)) }, print: { pxPerUnit: 44, effects: 1 } });
    return H.popup(null, null, { node, height: h, x: x + dx, z, yaw: 0, sway: 0, level: true });
  });

  // ---- the village ---------------------------------------------------------------------------------------------------------
  const HOUSES = [[-72, -6.5], [-64.5, -8.2], [-57, -7.4], [-49.5, -8.0], [-43.5, -5.8]];
  stage.build('village', () => {
    EDGE = 0.05;
    HOUSES.forEach(([x, z], i) => house(x, z, { wall: C.walls[i], roof: C.roofs[i], w: 3.4 + (i % 2) * 0.5, h: 2.4 + (i % 3) * 0.25 }));
    for (const [x, z] of [[-76, -2], [-68, -12], [-60.5, -13], [-53, -12.5], [-46, -12], [-39, -9], [-79, -11], [-62, -18], [-50, -17], [-70, -17]]) putS(R() < 0.3 ? 'pine' : 'tree', x, z, { cross: true, sway: 0.1, scale: rr(0.85, 1.1) });
    for (const [x, z] of [[-74, 9], [-66, 10], [-56, 9.5], [-47, 9], [-60, 11.5], [-70, -1.5], [-53, -2.5], [-44, 0.5], [-61, -2]]) putS(R() < 0.5 ? 'bush' : 'flowers', x, z, { sway: 0.3 });
    for (let i = 0; i < 30; i++) { const x = rr(-80, -40), z = rr(-14, 14); if (Math.abs(z - 4) < 3 || (z > -4 && z < 7 && x > -67 && x < -49)) continue; putS(R() < 0.6 ? 'tuft' : 'flowers', x, z, { scale: rr(0.6, 0.95), sway: 0.5 }); }
  });

  // ---- the course ----------------------------------------------------------------------------------------------------------
  const STANDS = { a: [X.start - 1, -4.2], b: [X.finish + 1, -4.2] };
  let tree = null, bigStone = null;
  stage.build('course', () => {
    EDGE = 0.05;
    stands(...STANDS.a); stands(...STANDS.b);
    flagPost(X.start, TRACK_Z - 2.3, { col: C.red }); flagPost(X.start, TRACK_Z + 2.4, { col: C.red });
    flagPost(X.finish, TRACK_Z - 2.3, { check: true }); flagPost(X.finish, TRACK_Z + 2.4, { check: true });
    bigStone = put(K.rock({ w: 2.3, col: C.stone }), X.stone, TRACK_Z - 0.1, { cross: 'half', sway: 0, yaw: 0 });
    for (const [x, z] of [[X.stone - 3, TRACK_Z - 3.5], [X.stone + 2.5, TRACK_Z + 3.4], [X.stream - 9, TRACK_Z - 3.2]]) putS('rock', x, z, { sway: 0, scale: 0.8 });
    for (const sd of [-1, 1]) for (const z of [-12, -7.5, -3.5, 5.5, 9.5, 14]) put('reed', X.stream + sd * 2.6, z + rr(-0.6, 0.6), { sway: 0.6, scale: rr(0.8, 1.1) });
    // the shady tree on the hill top (on the hill: it stands at the hill's height)
    tree = put(K.tree({ h: 8.5, w: 7.4, col: C.leaf, fruit: true }), X.tree, -3.6, { cross: true, sway: 0.08, yaw: 0.2 }); tree.group.position.y = HILL_H;
    for (const [x, z, k] of [[X.tree - 4, -6, 'bush'], [X.tree + 4.5, -6.5, 'flowers'], [X.tree - 2, 4.6, 'flowers'], [X.tree + 3, 4.8, 'tuft']]) { const h = putS(k, x, z, { sway: 0.3, scale: 0.8 }); h.group.position.y = HILL_H; }
    // the meadow along the course: groups behind the track, low things in front
    for (let x = -38; x < 52; x += rr(2.4, 4)) {
      if (Math.abs(x - X.stream) < 3.4 || (x > X.hill0 - 1 && x < X.hill1 + 1) || Math.abs(x - X.start) < 7 || Math.abs(x - X.finish) < 7) continue;
      putS(R() < 0.5 ? 'bush' : 'flowers', x, rr(-6.5, -3.5), { sway: 0.3 });
      if (R() < 0.6) putS(R() < 0.5 ? 'tuft' : 'flowers', x + rr(-1, 1), rr(5.5, 8), { scale: rr(0.55, 0.8), sway: 0.5 });
    }
    for (let x = -40; x < 56; x += rr(3.5, 6)) { if (x > X.hill0 - 2 && x < X.hill1 + 2) continue; putS(R() < 0.35 ? 'pine' : 'tree', x, rr(-14, -9.5), { cross: true, sway: 0.1, scale: rr(0.9, 1.15) }); }
    for (let x = -38; x < 56; x += rr(5, 8)) putS('tree', x, rr(-22, -17), { cross: true, sway: 0.08, scale: rr(1.1, 1.4), res: 0.7 });
    for (let i = 0; i < 40; i++) { const x = rr(-40, 56), z = rr(4.8, 13); if (Math.abs(x - X.stream) < 3 || (x > X.hill0 - 1 && x < X.hill1 + 1)) continue; putS(R() < 0.6 ? 'tuft' : 'flowers', x, z, { scale: rr(0.5, 0.8), sway: 0.5 }); }
    H.stack(8, -32, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 90); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.55 });
    H.stack(-60, -30, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 60); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: 0.1, res: 0.55 });
    H.stack(50, -30, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 50); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.1, res: 0.55 });
  });
  stage.build('drum', () => { EDGE = 0.04; drum(X.start - 5.2, TRACK_Z - 2.9); });
  stage.build('podium', () => { EDGE = 0.04; podium(X.podium, -1.2); flagPost(X.podium - 3.4, -2.2, { col: C.gold, h: 3.6 }); flagPost(X.podium + 3.4, -2.2, { col: C.lilac, h: 3.6 }); });
  // the dream: behind the hill, a lilac sky of clouds and stars; a podium; a giant carrot
  const DREAM = [54, -0.5];                                       // clear page past the finish: nothing stands between it and the lens
  stage.build('dream', () => {
    EDGE = 0.04;
    podium(DREAM[0], DREAM[1] + 1.2, { top: C.gold });
    for (const [dx, dz, w] of [[-5.5, -3, 5], [5.5, -3.5, 5], [-2.5, -6, 6.5], [3, -6.5, 6], [7.5, 0.5, 3.6]]) put(K.cloud({ w, col: pick(['#f6effa', '#efe6f8', '#fbf6ee']) }), DREAM[0] + dx, DREAM[1] + dz, { sway: 0.2, yaw: 0 });
    for (const [dx, dz, s] of [[-5, -1, 1], [5, -1.5, 0.8], [-2, -4, 0.7], [2.5, -4.5, 1.1], [-8, -5, 0.9], [8, -5.5, 0.8]]) put(piece((g, ink) => { g.fillStyle = ink(C.gold); const st = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.22 : 0.5; st.push([Math.cos(a) * r, 2.6 + Math.sin(a) * r]); } D2.poly(g, st); g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.04, 0, 0.08, 2.5); }, 1.2, 3.2, 'star', { depth: 0.5 }), DREAM[0] + dx, DREAM[1] + dz, { scale: s, sway: 0.3, yaw: 0 });
    // the giant carrot (a cross: it reads from any side)
    put(piece((g, ink) => {
      g.fillStyle = ink(C.moss); for (const a of [-0.5, 0, 0.5]) ribbon(g, [[0, 2.6], [a * 0.6, 3.2], [a * 1.1, 3.9]], 0.3, 0.12);
      g.fillStyle = ink('#ee8a3a'); blob(g, [[-0.55, 2.7], [0.55, 2.7], [0.42, 1.6], [0.2, 0.6], [0, 0.05], [-0.2, 0.6], [-0.42, 1.6]]);
      g.fillStyle = ink('#c8642a', 'print'); for (const y of [1.2, 1.7, 2.2]) D2.rect(g, -0.3, y, 0.25, 0.05, 0.02);
    }, 2.6, 4.3, 'giant carrot', { depth: 0.7 }), DREAM[0] + 3.4, DREAM[1] + 2.4, { cross: true, sway: 0.2, scale: 0.85 });
  });
  // the party at night: lantern posts round the finish, bunting between them
  stage.build('party', () => {
    EDGE = 0.04;
    drum(X.finish - 2.8, 0.1, { r: 0.55, h: 0.85 });                                            // the band's drum ("둥둥 북을 치고")
    for (const [x, z] of [[X.finish - 6, -2.6], [X.finish - 1.5, -8.4], [X.finish + 4, -8.4], [X.podium + 4, -3.6], [X.finish - 7, 6.2], [X.podium + 3, 6.6]]) {
      put(piece((g, ink) => {
        g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.07, -0.05, 0.14, 3.2); D2.rect(g, -0.07, 3.0, 0.9, 0.1);
        D2.rect(g, 0.72, 2.7, 0.06, 0.4); g.fillStyle = ink(C.lantern); D2.ell(g, 0.75, 2.45, 0.32, 0.4); g.fillStyle = ink(C.red); D2.rect(g, 0.55, 2.8, 0.4, 0.12); D2.rect(g, 0.55, 2.02, 0.4, 0.1);
        g.fillStyle = ink('#fff0b8', 'print'); D2.ell(g, 0.7, 2.5, 0.12, 0.2);
      }, 2.2, 3.6, 'lantern post', { depth: 0.6 }), x, z, { cross: true, sway: 0.1 });
      H.lamp(x + 0.75, 2.4, z, 1.2, 9);
    }
    put(piece((g, ink) => { g.strokeStyle = ink(C.woodDeep, 'print'); g.fillStyle = ink(C.woodDeep); D2.rect(g, -6, 2.9, 12, 0.06); for (let k = 0; k < 15; k++) { g.fillStyle = ink([C.red, C.gold, C.lilac, C.leaf, C.pink][k % 5]); const x = -5.6 + k * 0.8; D2.poly(g, [[x - 0.3, 2.95], [x + 0.3, 2.95], [x, 2.3]]); } D2.rect(g, -6.1, -0.05, 0.12, 3.05); D2.rect(g, 5.98, -0.05, 0.12, 3.05); }, 12.6, 3.4, 'bunting', { depth: 0.5 }), X.finish + 3, -7.2, { sway: 0.15, yaw: 0 });
  });

  return { C, K, X, TRACK_Z, HILL_H, hillY, groundY, STANDS, HOUSES, DREAM, tree, bigStone, water, put, piece };
}
