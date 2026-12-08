// 은혜 갚은 까치 / the world: a spring mountain road, printed and cut in this tale's own palette. One model world holds
// the tale's four places along one road, each a set that rises when the story first goes there:
//   'road'    the road from the front left: wildflowers, azaleas, small pines, rocks, the far ridges (from the opening)
//   'pine'    the big pine (a solid bark tube, tiered pine pads) with the magpies' nest on a branch (R02)
//   'house'   the lone thatched house: a solid folded volume, its paper doors open on a lamp-lit room (R05)
//   'temple'  the bell pavilion up the road: a stone base, four posts, a tiled pyramid roof, the bronze bell (R07-R08)
//   'night'   the moon on its wire behind the pine, up from dusk to dawn
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, clusterLayout, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#dcdcb8', wash: '#d0d3a6', washDeep: '#c2c896', washPale: '#e8e6c8', road: '#efe2c0', roadDeep: '#dccb9e',
  moss: '#6f8b52', pine: '#4f7048', pineDeep: '#3a5838', pineLit: '#7f9c5c', leaf: '#8fae62', leafDeep: '#6a8a4c', sage: '#9daa7b', olive: '#8b9a4c',
  bark: '#8a4f3a', barkLit: '#a8674a', barkDeep: '#62362a', azalea: '#e58aa6', azaleaDeep: '#c9637f', cream: '#fbf3dc', gold: '#f0c44e', violet: '#8f7cc0', coral: '#e26c5c',
  stone: '#b8b2a2', stoneDeep: '#8f897a', stoneLit: '#d4cfc0', plaster: '#efe4cc', plasterDeep: '#d9c9a8', wood: '#8a5a3a', woodDeep: '#5e3c26', thatch: '#d4b16a', thatchDeep: '#a9874a', thatchLit: '#e6c987',
  paperDoor: '#f6efdc', tile: '#5b6470', tileLit: '#78828c', tileDeep: '#424a54', dancheong: '#3f8a76', vermilion: '#b8483a', bronze: '#6e7a5a', bronzeLit: '#8e9a72', bronzeDeep: '#4c5640',
  moon: '#fbefc4', hillA: '#b9c39a', hillB: '#a4b18e', hillC: '#909f86', hillD: '#7f8e80', ink: '#2e2016',
};
export const PINE = [-10, -2], HOUSE = [15, -5], PAVILION = [-1, -25];
export const ROAD_PTS = [[-30, 14], [-22, 11.5], [-15, 8.5], [-8, 6.2], [-1, 6.4], [5, 5.6], [10, 3.6], [13.5, 1.6], [11.5, -2.5], [7, -7], [3.5, -13], [1, -18], [-0.6, -20.6]];

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#2a3018', gap = '#3a4424', lip = 0.6, lipColor = '#eef0d0' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));

  // ---- the pieces --------------------------------------------------------------------------------------------------------------
  const K = {
    tuft({ w = 2.2, h = 1.5, cols = [C.moss, C.leaf, C.sage] } = {}) {
      const B = Array.from({ length: 7 }, (_, i) => ({ x: (i / 6 - 0.5) * w * 0.5, L: h * rr(0.7, 1.05), bend: (i / 6 - 0.5) * w * 0.7 + rr(-0.15, 0.15), col: cols[i % cols.length], k: R() })).sort((a, b) => a.k - b.k);
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, rr(0.28, 0.38)); } g.fillStyle = ink(P2.shade(cols[0], -0.08)); D2.ell(g, 0, 0.08, w * 0.32, 0.22); }, w * 1.5 + 1, h * 1.15 + 0.3, 'tuft', { depth: 0.55 });
    },
    flowers({ w = rr(2.0, 2.8), petal = pick([C.cream, C.gold, C.violet, C.cream]), eye = C.gold } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.1), r: rr(0.2, 0.27), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.42], [-w * 0.15, 0.62], [w * 0.14, 0.58], [w * 0.4, 0.46], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.leafDeep); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.13, 0.11); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 3, 0.4); }
        for (const f of F) { g.fillStyle = ink(petal === C.gold ? C.coral : eye); D2.ell(g, f.x, f.y, f.r * 0.34, f.r * 0.34); }
      }, w + 1.2, 1.7, 'wildflowers', { depth: 0.8 });
    },
    azalea({ w = rr(2.8, 3.6) } = {}) {   // 진달래: a low shrub thick with pink blossom
      const h = w * 0.62;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(C.leafDeep, -0.1), P2.shade(C.leaf, 0.0), 0);
        P.layer((g) => { for (let i = 0; i < 18; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.15 + r() * 0.75) * box.h, w * 0.1, r() * 6.28, 0.36); }, C.leaf, { depth: 0.7 });
        P.layer((g) => { for (let i = 0; i < 16; i++) { const x = box.x0 + (0.08 + r() * 0.84) * box.w, y = box.y0 + (0.2 + r() * 0.7) * box.h; for (let k = 0; k < 5; k++) P2.fillLeaf(g, x, y, w * 0.06, k * 1.256 + r(), 0.5); } }, C.azalea, { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 10; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.25 + r() * 0.65) * box.h, w * 0.02, w * 0.02); }, C.azaleaDeep, { depth: 0.5 });
        P.innerShade('#2a3018', { alpha: 0.3, blurPx: 9 });
      }];
    },
    shrub({ w = rr(2.8, 3.8), col = pick([C.moss, C.leafDeep, C.sage]) } = {}) {
      const h = w * rr(0.58, 0.7);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 7, depth: 0.17 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 24; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.18 + r() * 0.8) * box.h, w * (0.1 + r() * 0.05), r() * 6.28, 0.34); }, P2.shade(col, 0.16), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 8; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.1 + r() * 0.6) * box.h, w * 0.12, r() * 6.28, 0.3); }, P2.shade(col, -0.2), { depth: 0.6 });
        P.innerShade('#2a3018', { alpha: 0.3, blurPx: 9 });
      }];
    },
    rock({ w = rr(1.6, 2.8), col = pick([C.stone, C.stoneDeep, C.stoneLit]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.08, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.marks('dab', { color: C.sage, alpha: 0.6, size: 0.07, density: 0.3 });
        P.innerShade('#2a2a18', { alpha: 0.32, blurPx: 8 });
      }];
    },
    pebble() { return K.rock({ w: rr(0.6, 1.1) }); },
    // a small pine for the rows: a red trunk, three tiers of dark pads
    spine({ h = rr(5.5, 7.5) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.2, h * 0.4], [-0.1, h * 0.8]], 0.6, 0.32);
        for (const [y, w, dx] of [[0.42, 3.2, -0.3], [0.62, 2.6, 0.4], [0.8, 1.9, -0.1], [0.94, 1.1, 0.1]]) {
          g.fillStyle = ink(C.pineDeep); blob(g, [[dx - w / 2, h * y], [dx - w * 0.3, h * y + 0.6], [dx + w * 0.2, h * y + 0.75], [dx + w / 2, h * y + 0.2], [dx + w * 0.2, h * y - 0.25], [dx - w * 0.25, h * y - 0.2]]);
          g.fillStyle = ink(C.pine); blob(g, [[dx - w * 0.38, h * y + 0.15], [dx - w * 0.15, h * y + 0.6], [dx + w * 0.25, h * y + 0.55], [dx + w * 0.35, h * y + 0.2], [dx, h * y + 0.05]]);
          g.fillStyle = ink(C.pineLit, 'print'); for (let k = 0; k < 4; k++) ribbon(g, [[dx - w * 0.3 + k * w * 0.18, h * y + 0.3], [dx - w * 0.22 + k * w * 0.18, h * y + 0.5]], 0.07, 0.05);
        }
      }, 4.0, h + 1.2, 'small pine', { depth: 1.0 });
    },
    // a round broadleaf tree in spring green
    tree({ h = rr(5, 6.5), w = rr(3.6, 4.6) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.wood); ribbon(g, [[0, -0.1], [0.1, h * 0.5], [-0.05, h * 0.7]], 0.55, 0.35);
        g.fillStyle = ink(C.leafDeep); blob(g, [[-w / 2, h * 0.62], [-w * 0.42, h * 0.86], [-w * 0.15, h * 0.98], [w * 0.2, h], [w * 0.46, h * 0.84], [w / 2, h * 0.62], [w * 0.2, h * 0.5], [-w * 0.25, h * 0.5]]);
        g.fillStyle = ink(C.leaf); blob(g, [[-w * 0.36, h * 0.72], [-w * 0.18, h * 0.9], [w * 0.16, h * 0.92], [w * 0.34, h * 0.76], [w * 0.05, h * 0.62], [-w * 0.2, h * 0.62]]);
        g.fillStyle = ink(P2.shade(C.leaf, 0.14), 'print'); for (let k = 0; k < 8; k++) P2.fillLeaf(g, rr(-0.3, 0.3) * w, h * rr(0.62, 0.9), 0.4, R() * 6, 0.4);
      }, w + 0.8, h + 0.4, 'broadleaf', { depth: 1.0 });
    },
    // a stone lantern: a lit window in its fire box (the lit pane glows at night)
    lantern() {
      return [[[-0.5, 0], [0.5, 0], [0.4, 0.35], [0.18, 0.4], [0.18, 1.3], [0.6, 1.36], [0.6, 2.2], [0.86, 2.3], [0.2, 2.75], [0, 2.95], [-0.2, 2.75], [-0.86, 2.3], [-0.6, 2.2], [-0.6, 1.36], [-0.18, 1.3], [-0.18, 0.4], [-0.4, 0.35]], (P) => {
        P.gradient(P2.shade(C.stone, -0.1), P2.shade(C.stone, 0.06), 0.3);
        P.layer((g) => D2.rect(g, -0.32, 1.5, 0.64, 0.56), '#f6d690', { depth: 0.6 });
        P.glow((g) => D2.rect(g, -0.32, 1.5, 0.64, 0.56));
        P.layer((g) => D2.poly(g, [[-0.86, 2.3], [0.86, 2.3], [0, 2.95]]), C.stoneDeep, { depth: 0.6 });
        P.marks('dab', { color: C.sage, alpha: 0.5, size: 0.06, density: 0.3 });
        P.innerShade('#2a2a18', { alpha: 0.3, blurPx: 7 });
      }];
    },
    hill(k, w = 52) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 5, h: 9 - k * 1.7, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 18; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.55) * box.h; D2.ell(g, x, y + 0.6, 0.7, 0.9); D2.rect(g, x - 0.08, y, 0.16, 0.5); } }, P2.shade(col, -0.2), { depth: 0.5 });   // far pines, as marks
      P.marks('tick', { color: P2.shade(col, -0.25), alpha: 0.3, size: 0.045, density: 0.5, angle: 1.3, width: 1.4 });
      P.innerShade('#2a3420', { alpha: 0.22, blurPx: 10 });
    }]; },
  };

  // ---- the page ----------------------------------------------------------------------------------------------------------------
  const ROAD = P2.pathLine(ROAD_PTS, { step: 0.5 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(ROAD.pts, (u) => 2.3 - u * 0.6), P2.rgba(C.road, 0.95));
    line(ROAD.pts, 0.9, P2.rgba('#fbf3dc', 0.35));
    torn(bandOf([[PAVILION[0] - 6, PAVILION[1] + 6], [PAVILION[0] + 6, PAVILION[1] + 6]], () => 1.4), P2.rgba(C.roadDeep, 0.6));
    for (let k = 0; k < 2400; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : P2.rgba('#f6f2dc', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => {
      const n = 3 + Math.floor(rnd() * 3);
      for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.moss : rnd() < 0.5 ? C.olive : '#9aa868', 0.7); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 9; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); }
      if (rnd() < 0.08) { g.fillStyle = P2.rgba(rnd() < 0.5 ? C.azalea : C.cream, 0.8); g.beginPath(); g.arc(x, y - 3, 2.2, 0, 7); g.fill(); }
    }, { n: 13000, inside: 0.6, outside: 0.02 });
  }, { ppu: 24, seed: 41 });

  // ---- placement ---------------------------------------------------------------------------------------------------------------
  const dSeg = (x, z, x0, z0, x1, z1) => { const vx = x1 - x0, vz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * vx + (z - z0) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(x - x0 - vx * t, z - z0 - vz * t); };
  const KEEP = [];                                             // where nothing may stand: [x, z, r] or [x0, z0, x1, z1, r]
  for (let i = 0; i < ROAD_PTS.length - 1; i++) KEEP.push([...ROAD_PTS[i], ...ROAD_PTS[i + 1], 3.0]);
  KEEP.push([PAVILION[0], PAVILION[1] + 3, PAVILION[0] + 1, PAVILION[1] + 22, 6.5], [HOUSE[0] - 1, HOUSE[1] + 4, HOUSE[0] - 4, HOUSE[1] + 18, 4.5], [PINE[0], PINE[1], 4.2], [PINE[0] + 3, PINE[1] + 5, 3.4], [HOUSE[0], HOUSE[1], 6.6], [HOUSE[0] - 1, HOUSE[1] + 6, 4.2], [PAVILION[0], PAVILION[1], 7.2], [PAVILION[0], PAVILION[1] + 7, 4.0]);
  const free = (x, z, m = 0) => KEEP.every((k) => (k.length === 3 ? Math.hypot(x - k[0], z - k[1]) > k[2] + m : dSeg(x, z, k[0], k[1], k[2], k[3]) > k[4] + m));
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  const RANK = ['spine', 'tree', 'lantern', 'shrub', 'azalea', 'tuft', 'rock', 'flowers', 'pebble'];
  const SWAY = { spine: 0.1, tree: 0.15, lantern: 0, shrub: 0.3, azalea: 0.3, tuft: 0.6, rock: 0, flowers: 0.45, pebble: 0 };
  const CROSS = { spine: true, tree: true };
  const group = (x, z, kinds, size = 1) => {
    kinds = kinds.split(' ').sort((a, b) => RANK.indexOf(a) - RANK.indexOf(b));
    clusterLayout(x, z, { n: kinds.length, size: size * 5, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
      if (!free(c.x, c.z, 0.3)) return;
      const kind = kinds[i], big = kind === 'spine' || kind === 'tree';
      put(kind, c.x, c.z, { scale: big ? size : Math.min(1.6, c.scale * size), sway: SWAY[kind], cross: CROSS[kind] || false, res: big ? 0.7 : 0.85 });
    });
  };
  const fill = (x0, x1, z0, z1, n, near = false) => {
    for (let i = 0; i < n; i++) {
      const x = rr(x0, x1), z = rr(z0, z1); if (!free(x, z, 0.5)) continue;
      const k = R(), kind = k < 0.45 ? 'tuft' : k < 0.65 ? 'flowers' : k < 0.8 ? 'pebble' : near ? 'azalea' : 'shrub';
      put(kind, x, z, { scale: rr(0.6, 0.9), sway: SWAY[kind], res: 0.75 });
    }
  };
  const cardO = (x, z, res = 1.2) => ({ ...H.cardOpts(x, z, 1, null, res), effects: 1 });

  // ---- the road (stands from the opening) ---------------------------------------------------------------------------------------
  stage.build('road', () => {
    EDGE = 0.05;
    group(-27, 7, 'spine azalea tuft rock flowers', 1.0);
    group(-20, 4.5, 'tree shrub flowers tuft pebble', 1.0);
    group(-24, 18, 'azalea flowers tuft rock', 0.8);
    group(-14, 14, 'azalea flowers tuft pebble flowers', 0.8);
    group(-5, 12.5, 'flowers tuft azalea pebble', 0.75);
    group(3, 12, 'tuft flowers rock flowers', 0.75);
    group(-32, -2, 'spine tree shrub tuft', 1.1);
    group(-24, -8, 'spine shrub azalea rock', 1.05);
    group(8, 11, 'azalea tuft flowers pebble', 0.8);
    fill(-34, 6, 6, 19, 46, true);
    for (let i = 0; i < 6; i++) { const x = -36 + i * 7 + rr(-1, 1), z = -14 + rr(-2, 2); if (free(x, z, 1.5)) put('spine', x, z, { scale: rr(1.0, 1.3), cross: true, sway: 0.1, res: 0.6 }); }
    H.stack(-6, -46, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 70); return { pts, paint, d: k * 2.8, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.55 });
    H.stack(-40, -30, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 46); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: 0.3, res: 0.55 });
    H.stack(36, -34, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 46); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.3, res: 0.55 });
  });

  // ---- the big pine and the nest -------------------------------------------------------------------------------------------------
  const TRUNK_R = 0.62, BRANCH_Y = 6.3, NEST_X = 2.1;            // the nest sits on a branch to the trunk's right, toward the lens
  const nest = new THREE.Group(); nest.name = 'nest anchor';     // the nest's floor centre: chicks stand here
  let pineNode = null;
  stage.build('pine', () => {
    EDGE = 0.04;
    const node = new THREE.Group(), o = cardO(PINE[0], PINE[1], 1.2);
    const bark = (P) => { const { box, r } = P; P.gradient(C.barkDeep, C.barkLit, 0.5); P.layer((g) => { for (let i = 0; i < box.w * box.h * 0.5; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; D2.ell(g, x, y, 0.12 + r() * 0.1, 0.22 + r() * 0.16, r() * 0.3); } }, C.bark, { depth: 0.6 }); P.marks('tick', { color: C.barkDeep, alpha: 0.5, size: 0.06, density: 0.6, angle: 1.5 }); P.innerShade('#2a1408', { alpha: 0.25, blurPx: 8 }); };
    const oct = (r, n = 8) => Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n; return [Math.cos(a) * r, -Math.sin(a) * r]; }).reverse();
    const trunk = prismFold(oct(TRUNK_R), { ...o, h: 8.8, roof: 'flat', center: true, paints: { wall: bark, roof: bark }, print: o });
    node.add(trunk);
    // the branch for the nest: a square beam out of the trunk, then the nest: a woven drum with a floor, open on top
    const branchG = new THREE.Group(); branchG.position.set(TRUNK_R * 0.7, BRANCH_Y, 0.3); branchG.rotation.z = -Math.PI / 2 + 0.08; node.add(branchG);
    const branch = prismFold([[-0.17, 0.17], [0.17, 0.17], [0.17, -0.17], [-0.17, -0.17]], { ...o, h: NEST_X + 0.6, roof: 'flat', center: true, paints: { wall: bark, roof: bark }, print: o });
    branchG.add(branch);
    const twig = (P) => { const { box, r } = P; P.gradient(P2.shade(C.wood, -0.1), P2.shade(C.thatch, -0.05), 0); P.layer((g) => { for (let i = 0; i < box.w * 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; ribbon(g, [[x - 0.25, y - 0.05], [x + 0.25, y + 0.05 * (r() - 0.5)]], 0.05, 0.04); } }, C.thatchDeep, { depth: 0.6 }); P.layer((g) => { for (let i = 0; i < box.w * 8; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; ribbon(g, [[x - 0.2, y + 0.04], [x + 0.2, y - 0.04]], 0.04, 0.03); } }, C.thatchLit, { depth: 0.5 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 6 }); };
    const nestG = new THREE.Group(); nestG.position.set(TRUNK_R + NEST_X, BRANCH_Y + 0.2, 0.3); node.add(nestG);
    const drum = prismFold(oct(1.06, 10), { ...o, h: 0.85, roof: 'none', center: true, paints: { wall: twig }, print: o });
    drum.position.y = -0.33; nestG.add(drum);
    const floor = makeCard(oct(1.03, 10).map(([x, z]) => [x, -z]), { ...o, paint: twig, folds: [], contact: null, back: twig });
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.06; nestG.add(floor);
    nest.position.set(0, 0.1, 0); nestG.add(nest);
    // the crown: tiered pads of pine needles on short bark stubs (each pad rests on the one below: nothing crosses)
    const pad = (rx, rz, col, seed) => {
      const pts = P2.shape.radial(R, { rx, ry: rz, lobes: 9, depth: 0.22, wobble: 0.08 });
      const top = (P) => { const { r } = P; P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.06), 0.8);
        P.layer((g) => { for (let q = 0; q < 26; q++) { const a = r() * 6.28, d = 0.2 + 0.7 * Math.sqrt(r()); const x = Math.cos(a) * rx * d, y = Math.sin(a) * rz * d; for (let k = -2; k <= 2; k++) ribbon(g, [[x, y], [x + Math.cos(a + k * 0.3) * 0.5, y + Math.sin(a + k * 0.3) * 0.5]], 0.07, 0.04); } }, P2.shade(col, 0.15), { depth: 0.8 });
        P.layer((g) => { for (let q = 0; q < 12; q++) { const a = r() * 6.28, d = 0.3 + 0.6 * r(); D2.ell(g, Math.cos(a) * rx * d, Math.sin(a) * rz * d, 0.32, 0.22, a); } }, P2.shade(col, -0.16), { depth: 0.6 });
        P.innerShade('#1a2a12', { alpha: 0.3, blurPx: 9 }); };
      const under = (P) => { P.fill(P2.shade(col, -0.32)); P.marks('tick', { color: P2.shade(col, -0.45), alpha: 0.5, size: 0.07 }); };
      return makeCard(pts, { ...o, paint: top, folds: [], contact: null, back: under, seed });
    };
    const tiers = [[0, 8.85, 0, 4.6, 3.4, C.pineDeep], [-0.8, 10.1, -0.3, 3.6, 2.7, C.pine], [0.6, 11.25, -0.2, 2.6, 2.0, C.pine], [0.0, 12.2, -0.3, 1.5, 1.2, C.pineLit]];
    tiers.forEach(([x, y, z, rx, rz, col], i) => {
      const m = pad(rx, rz, col, 700 + i); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.name = `pine pad ${i}`; node.add(m);
      if (i) { const [px, py, pz] = tiers[i - 1]; const stub = prismFold(oct(0.28, 6), { ...o, h: y - py - 0.12, roof: 'flat', center: true, paints: { wall: bark, roof: bark }, print: o }); stub.position.set((x + px) / 2, py + 0.06, (z + pz) / 2); node.add(stub); }
    });
    const side1 = pad(2.2, 1.5, C.pine, 720); side1.rotation.x = -Math.PI / 2; side1.position.set(-3.0, 7.4, 0.4); node.add(side1);        // a low pad on the left, on its own limb
    const limb = prismFold([[-0.15, 0.15], [0.15, 0.15], [0.15, -0.15], [-0.15, -0.15]], { ...o, h: 2.2, roof: 'flat', center: true, paints: { wall: bark, roof: bark }, print: o });
    const limbG = new THREE.Group(); limbG.position.set(-TRUNK_R * 0.7, 6.6, 0.4); limbG.rotation.z = Math.PI / 2 - 0.35; limbG.add(limb); node.add(limbG);
    node.userData.follow = (p) => { for (const c of [trunk, branch, drum, limb]) c.userData.follow?.(p); node.traverse((c) => { if (c.userData.follow && c !== node && ![trunk, branch, drum, limb].includes(c)) c.userData.follow(p); }); };
    pineNode = H.popup(null, null, { node, height: 12.5, x: PINE[0], z: PINE[1], yaw: 0, sway: 0.04, level: true });
    group(PINE[0] - 7, PINE[1] - 3, 'spine shrub azalea tuft rock', 1.0);
    group(PINE[0] + 6.5, PINE[1] - 5, 'tree shrub tuft flowers', 0.95);
    group(PINE[0] - 4.5, PINE[1] + 1.5, 'tuft flowers pebble', 0.8);
    fill(PINE[0] - 12, PINE[0] + 10, PINE[1] - 10, PINE[1] + 2, 26);
  });

  // ---- the lone house ---------------------------------------------------------------------------------------------------------------
  const HW = 7.6, HD = 5.4, WALL = 4.4, DOOR_W = 3.2, DOOR_H = 3.5;
  let houseNode = null;
  stage.build('house', () => {
    EDGE = 0.04;
    const node = new THREE.Group(), o = cardO(HOUSE[0], HOUSE[1], 1.3);
    const plaster = (front) => (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(C.plaster, -0.05), P2.shade(C.plaster, 0.03), 0.3);
      P.layer((g) => { D2.rect(g, box.x0, box.y0, 0.32, box.h); D2.rect(g, box.x1 - 0.32, box.y0, 0.32, box.h); D2.rect(g, box.x0, box.y1 - 0.4, box.w, 0.4); D2.rect(g, box.x0, box.y0, box.w, 0.3); }, C.wood, { depth: 0.7 });
      if (front) {
        const cx = (box.x0 + box.x1) / 2;
        P.layer((g) => { D2.rect(g, cx - DOOR_W / 2 - 0.22, 0.3, 0.22, DOOR_H + 0.2); D2.rect(g, cx + DOOR_W / 2, 0.3, 0.22, DOOR_H + 0.2); D2.rect(g, cx - DOOR_W / 2 - 0.22, DOOR_H + 0.35, DOOR_W + 0.44, 0.22); }, C.woodDeep, { depth: 0.7 });
        for (const sx of [-1, 1]) {                                   // the slid-back paper doors beside the opening: lattice over paper
          const x0 = cx + sx * (DOOR_W / 2 + 0.3) - (sx < 0 ? 1.3 : 0);
          P.layer((g) => D2.rect(g, x0, 0.7, 1.3, 2.9), C.paperDoor, { depth: 0.6 });
          P.glow((g) => D2.rect(g, x0 + 0.1, 0.8, 1.1, 2.7));
          P.draw((g) => { g.fillStyle = P2.rgba(C.woodDeep, 0.85); for (let k = 0; k <= 4; k++) g.fillRect(x0 + k * 1.3 / 4 - 0.025, 0.7, 0.05, 2.9); for (let k = 0; k <= 7; k++) g.fillRect(x0, 0.7 + k * 2.9 / 7 - 0.025, 1.3, 0.05); });
        }
      } else {
        const cx = (box.x0 + box.x1) / 2;
        P.layer((g) => D2.rect(g, cx - 0.7, 1.6, 1.4, 1.2), C.paperDoor, { depth: 0.6 }); P.glow((g) => D2.rect(g, cx - 0.62, 1.68, 1.24, 1.04));
        P.draw((g) => { g.fillStyle = P2.rgba(C.woodDeep, 0.85); for (let k = 0; k <= 3; k++) g.fillRect(cx - 0.7 + k * 1.4 / 3 - 0.025, 1.6, 0.05, 1.2); for (let k = 0; k <= 3; k++) g.fillRect(cx - 0.7, 1.6 + k * 0.4 - 0.025, 1.4, 0.05); });
      }
      P.marks('dab', { color: C.plasterDeep, alpha: 0.4, size: 0.08, density: 0.3 });
      P.innerShade('#3a2410', { alpha: 0.22, blurPx: 9 });
    };
    const rect = [[-HW / 2, HD / 2], [HW / 2, HD / 2], [HW / 2, -HD / 2], [-HW / 2, -HD / 2]];
    const door = [[[HW / 2 - DOOR_W / 2, 0.36], [HW / 2 + DOOR_W / 2, 0.36], [HW / 2 + DOOR_W / 2, DOOR_H + 0.3], [HW / 2 - DOOR_W / 2, DOOR_H + 0.3]]];
    const walls = prismFold(rect, { ...o, h: WALL, roof: 'none', center: true, paints: { wall: [plaster(true), plaster(false), plaster(false), plaster(false)] }, holes: { 0: door }, print: o });
    node.add(walls);
    // the thatch: an eave band a little wider than the walls and a tent of straw on it (a solid volume over the room)
    const eave = (P) => { const { box, r } = P; P.gradient(C.thatchDeep, C.thatch, 0.2); P.layer((g) => { for (let i = 0; i < box.w * 9; i++) { const x = box.x0 + r() * box.w; ribbon(g, [[x, box.y0 - 0.05], [x + (r() - 0.5) * 0.1, box.y1 + 0.05]], 0.08, 0.05); } }, C.thatchLit, { depth: 0.6 }); P.innerShade('#3a2410', { alpha: 0.3, blurPx: 6 }); };
    const straw = (P) => { const { box, r } = P; P.gradient(C.thatchDeep, C.thatchLit, 0.5); P.layer((g) => { for (let i = 0; i < box.w * box.h * 3; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; ribbon(g, [[x, y], [x + (r() - 0.5) * 0.2, y + 0.5]], 0.07, 0.04); } }, C.thatch, { depth: 0.6 }); P.layer((g) => { for (let k = 1; k < 5; k++) D2.rect(g, box.x0, box.y0 + k * box.h / 5, box.w, 0.07); }, C.thatchDeep, { depth: 0.4 }); P.innerShade('#3a2410', { alpha: 0.25, blurPx: 8 }); };
    const RW = HW + 1.2, RD = HD + 1.2, rr8 = [[-RW / 2 + 0.6, RD / 2], [RW / 2 - 0.6, RD / 2], [RW / 2, RD / 2 - 0.6], [RW / 2, -RD / 2 + 0.6], [RW / 2 - 0.6, -RD / 2], [-RW / 2 + 0.6, -RD / 2], [-RW / 2, -RD / 2 + 0.6], [-RW / 2, RD / 2 - 0.6]];
    const roof = prismFold(rr8, { ...o, h: 0.5, roof: 'pyramid', roofH: 2.8, center: true, paints: { wall: eave, roof: straw }, print: o });
    roof.position.y = WALL - 0.3; node.add(roof);
    // the room: a yellow floor paper inside, a stepping stone at the door, a little oil lamp (its flame glows; no smoke)
    const floorM = makeCard([[-HW / 2 + 0.2, 0.2 - HD / 2 + 0.1], [HW / 2 - 0.2, 0.2 - HD / 2 + 0.1], [HW / 2 - 0.2, HD / 2 - 0.2], [-HW / 2 + 0.2, HD / 2 - 0.2]].map(([x, z]) => [x, z]), { ...o, paint: (P) => { P.gradient('#e6c47a', '#f0d494', 0.2); P.marks('tick', { color: '#c9a45a', alpha: 0.35, size: 0.05, density: 0.4 }); }, folds: [], contact: null, back: false });
    floorM.rotation.x = -Math.PI / 2; floorM.position.y = 0.05; node.add(floorM);
    const stoneM = makeCard(P2.shape.roundedRect(1.8, 0.9, 0.3).map(([x, y]) => [x, y - 0.45]), { ...o, paint: (P) => { P.gradient(C.stoneDeep, C.stoneLit, 0.4); P.innerShade('#2a2a18', { alpha: 0.3, blurPx: 6 }); }, folds: [], contact: null, back: false });
    stoneM.rotation.x = -Math.PI / 2; stoneM.position.set(0, 0.06, HD / 2 + 0.75); node.add(stoneM);
    const lampM = makeCard([[-0.12, 0], [0.12, 0], [0.1, 0.5], [0.18, 0.56], [0.06, 0.62], [0.0, 0.9], [-0.06, 0.62], [-0.18, 0.56], [-0.1, 0.5]], { ...o, paint: (P) => { P.fill(C.woodDeep); P.layer((g) => blob(g, [[0, 0.56], [0.07, 0.66], [0, 0.9], [-0.07, 0.66]]), '#ffd27a', { depth: 0.4 }); P.glow((g) => blob(g, [[0, 0.56], [0.07, 0.66], [0, 0.9], [-0.07, 0.66]])); }, folds: [], contact: null, back: 'mirror' });
    lampM.position.set(-2.2, 0.06, -1.2); node.add(lampM);
    node.userData.follow = (p) => { walls.userData.follow(p); roof.userData.follow(p); };
    houseNode = H.popup(null, null, { node, height: 7.5, x: HOUSE[0], z: HOUSE[1], yaw: 0, sway: 0, level: true });
    H.glowing(node);
    H.lamp(HOUSE[0] - 1.2, 2.2, HOUSE[1] - 0.6, 1.4, 9);
    group(HOUSE[0] + 7, HOUSE[1] - 2, 'spine shrub tuft rock', 1.0);
    group(HOUSE[0] - 7.5, HOUSE[1] - 3.5, 'tree shrub tuft pebble', 1.0);
    group(HOUSE[0] + 2, HOUSE[1] - 8.5, 'spine spine shrub tuft', 1.05);
    group(HOUSE[0] + 8.5, HOUSE[1] + 5, 'shrub tuft flowers rock', 0.9);
    fill(HOUSE[0] - 10, HOUSE[0] + 12, HOUSE[1] - 10, HOUSE[1] + 9, 22);
  });

  // ---- the bell pavilion -------------------------------------------------------------------------------------------------------------
  const PB = 7.0, PH = 0.45, POST = 5.4, BELL_TOP = PH + POST - 0.35;
  const bell = new THREE.Group(); bell.name = 'bell swing';
  let pavNode = null;
  stage.build('temple', () => {
    EDGE = 0.04;
    const node = new THREE.Group(), o = cardO(PAVILION[0], PAVILION[1], 1.3);
    const stoneP = (P) => { const { box } = P; P.gradient(C.stoneDeep, C.stoneLit, 0.3); P.layer((g) => { for (let x = box.x0; x < box.x1; x += 1.1) D2.rect(g, x + 0.04, box.y0 + 0.04, 1.02, box.h - 0.08, 0.06); }, C.stone, { depth: 0.6 }); P.innerShade('#2a2a18', { alpha: 0.25, blurPx: 6 }); };
    const sq = (w) => [[-w / 2, w / 2], [w / 2, w / 2], [w / 2, -w / 2], [-w / 2, -w / 2]];
    const base = prismFold(sq(PB), { ...o, h: PH, roof: 'flat', center: true, paints: { wall: stoneP, roof: (P) => { P.gradient(C.stone, C.stoneLit, 0.3); P.layer((g) => { const { box } = P; for (let x = box.x0; x < box.x1; x += 1.4) for (let y = box.y0; y < box.y1; y += 1.4) D2.rect(g, x + 0.05, y + 0.05, 1.3, 1.3, 0.08); }, P2.shade(C.stone, 0.06), { depth: 0.4 }); } }, print: o });
    node.add(base);
    const postP = (P) => { const { box } = P; P.gradient(P2.shade(C.vermilion, -0.15), C.vermilion, 0.2); P.layer((g) => { D2.rect(g, box.x0, box.y1 - 0.7, box.w, 0.5); }, C.dancheong, { depth: 0.5 }); P.innerShade('#2a1408', { alpha: 0.25, blurPx: 5 }); };
    const posts = [];
    for (const [x, z] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { const p = prismFold(sq(0.42), { ...o, h: POST, roof: 'flat', center: true, paints: { wall: postP, roof: postP }, print: o }); p.position.set(x * (PB / 2 - 0.6), PH, z * (PB / 2 - 0.6)); node.add(p); posts.push(p); }
    const eaveP = (P) => { const { box, r } = P; P.gradient(C.dancheong, P2.shade(C.dancheong, 0.1), 0); P.layer((g) => { for (let x = box.x0 + 0.2; x < box.x1; x += 0.6) { D2.ell(g, x, (box.y0 + box.y1) / 2, 0.16, 0.16); } }, C.vermilion, { depth: 0.4 }); P.layer((g) => { for (let x = box.x0 + 0.2; x < box.x1; x += 0.6) D2.ell(g, x, (box.y0 + box.y1) / 2, 0.07, 0.07); }, C.cream, { depth: 0.3 }); P.innerShade('#1a2a22', { alpha: 0.25, blurPx: 5 }); };
    const tiles = (P) => { const { box } = P; P.gradient(C.tileDeep, C.tileLit, 0.5); P.layer((g) => { for (let x = box.x0; x < box.x1; x += 0.36) D2.rect(g, x, box.y0, 0.2, box.h); }, C.tile, { depth: 0.6 }); P.layer((g) => { for (let y = box.y0 + 0.4; y < box.y1; y += 0.9) D2.rect(g, box.x0, y, box.w, 0.08); }, C.tileDeep, { depth: 0.4 }); P.innerShade('#141820', { alpha: 0.25, blurPx: 8 }); };
    const roofP = prismFold(sq(PB + 1.4), { ...o, h: 0.55, roof: 'pyramid', roofH: 3.0, center: true, paints: { wall: eaveP, roof: tiles }, print: o });
    roofP.position.y = PH + POST - 0.05; node.add(roofP);
    const ceil = makeCard(sq(PB + 1.3).map(([x, z]) => [x, z]), { ...o, paint: (P) => { P.gradient(C.woodDeep, C.wood, 0.3); P.layer((g) => { const { box } = P; for (let x = box.x0; x < box.x1; x += 0.8) D2.rect(g, x, box.y0, 0.14, box.h); }, C.dancheong, { depth: 0.4 }); }, folds: [], contact: null, back: (P) => P.fill(C.woodDeep) });
    ceil.rotation.x = Math.PI / 2; ceil.position.y = PH + POST + 0.02; node.add(ceil);    // the pavilion's ceiling (printed face down)
    // the bell: a 12-sided bronze drum with a shoulder, hung from the ceiling on a hook; it swings about the hook
    const bronze = (P) => { const { box } = P; P.gradient(C.bronzeDeep, C.bronzeLit, 0.5); P.layer((g) => { D2.rect(g, box.x0, box.y1 - 0.34, box.w, 0.22); D2.rect(g, box.x0, box.y0 + 0.16, box.w, 0.2); }, C.bronzeDeep, { depth: 0.5 }); P.layer((g) => D2.ell(g, (box.x0 + box.x1) / 2, box.y0 + 0.75, 0.16, 0.16), C.bronzeLit, { depth: 0.5 }); P.marks('dab', { color: '#9ab08a', alpha: 0.35, size: 0.05, density: 0.3 }); P.innerShade('#141a10', { alpha: 0.25, blurPx: 6 }); };
    bell.position.set(0, PH + POST - 0.02, 0); node.add(bell);
    const drum = prismFold(Array.from({ length: 12 }, (_, i) => { const a = -Math.PI / 2 - Math.PI / 12 + i * Math.PI / 6; return [Math.cos(a) * 1.05, -Math.sin(a) * 1.05]; }).reverse(), { ...o, h: 2.2, roof: 'pyramid', roofH: 0.45, center: true, paints: { wall: bronze, roof: bronze }, print: o });
    drum.position.y = -(2.2 + 0.45 + 0.5); bell.add(drum);
    const hook = makeCard([[-0.25, 0], [0.25, 0], [0.25, 0.12], [0.1, 0.18], [0.1, 0.52], [-0.1, 0.52], [-0.1, 0.18], [-0.25, 0.12]], { ...o, paint: bronze, folds: [], contact: null, back: 'mirror' });
    hook.position.set(0, -0.52, 0); bell.add(hook);
    node.userData.follow = (p) => { for (const c of [base, roofP, drum, ...posts]) c.userData.follow(p); };
    pavNode = H.popup(null, null, { node, height: 9.5, x: PAVILION[0], z: PAVILION[1], yaw: 0, sway: 0, level: true });
    for (const [x, z] of [[PAVILION[0] - 5.4, PAVILION[1] + 5.2], [PAVILION[0] + 5.4, PAVILION[1] + 5.2]]) put('lantern', x, z, { scale: 1.1, sway: 0, res: 1.4 });
    H.glowing(node);
    group(PAVILION[0] - 9, PAVILION[1] - 2, 'spine spine shrub tuft rock', 1.15);
    group(PAVILION[0] + 9, PAVILION[1] - 1, 'spine tree shrub tuft', 1.1);
    group(PAVILION[0] - 6, PAVILION[1] - 9, 'spine shrub tuft', 1.2);
    group(PAVILION[0] + 6, PAVILION[1] - 9, 'spine shrub azalea', 1.2);
    group(PAVILION[0] - 10, PAVILION[1] + 7, 'shrub tuft flowers rock', 0.9);
    group(PAVILION[0] + 10, PAVILION[1] + 7, 'azalea tuft rock flowers', 0.9);
    fill(PAVILION[0] - 14, PAVILION[0] + 14, PAVILION[1] - 8, PAVILION[1] + 10, 20);
  });

  // ---- the moon on its wire (night) --------------------------------------------------------------------------------------------------
  stage.build('night', () => {
    const pts = [[-0.08, 0], [0.08, 0], [0.08, 9.4], [0.9, 9.6], [1.7, 10.4], [2.0, 11.4], [1.7, 12.4], [0.9, 13.2], [0, 13.4], [-0.9, 13.2], [-1.7, 12.4], [-2.0, 11.4], [-1.7, 10.4], [-0.9, 9.6], [-0.08, 9.4]];
    put([pts, (P) => { P.fill('#8a8070'); P.layer((g) => D2.ell(g, 0, 11.4, 2.0, 2.0), C.moon, { depth: 0.6 }); P.layer((g) => { D2.ell(g, -0.6, 11.9, 0.4, 0.34); D2.ell(g, 0.5, 10.9, 0.3, 0.26); D2.ell(g, 0.7, 12.1, 0.18, 0.16); }, '#efe0ae', { depth: 0.4 }); P.glow((g) => D2.ell(g, 0, 11.4, 1.9, 1.9)); }], PINE[0] + 6, PINE[1] - 9, { scale: 1.0, sway: 0.05, res: 1.0 });
  });
  for (const h of stage.sets.night) H.glowing(h.group);

  const roadAt = (u) => { const p = ROAD.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  return { C, K, ROAD, roadAt, nest, bell, pineNode, houseNode, pavNode, TRUNK_R, BRANCH_Y, NEST_X, HW, HD, WALL, DOOR_W, PH, POST, BELL_TOP, put, free };
}
