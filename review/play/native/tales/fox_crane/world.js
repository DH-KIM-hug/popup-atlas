// 여우와 두루미 / the world: a forest meadow in early autumn, printed and cut in this tale's own palette, and two
// interiors on the same page. Every piece is drawn here; nothing is carried over from the kit's examples.
//   sets    'meadow'    stands from the opening on: the fox's cottage (left), the crane's round reed hut by the pond
//                       (right), the path between them, trees and dressing round the clearing, far wooded hills
//           'feast'     a long table with a checked cloth and a string of paper lanterns, in the clearing (R07-R08)
//           'kitchen'   the fox's kitchen (x = KX): a room box (back wall, two side walls, a board floor), a stove
//                       with the soup pot, the table and two stools (R02-R03)
//           'craneroom' the crane's room (x = CX): celadon walls with reeds, a round window, a woven mat, potted
//                       reeds; the tall jars stand on the floor (R05-R06)
//   houses  folded volumes (prismFold): walls all round and a closed roof; doors and windows are printed panes
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#dcdcba', wash: '#d0d2a6', washDeep: '#c2c794', washPale: '#e8e6c8', path: '#ece2c4', pathDeep: '#dccfa6',
  grass: '#8fa05a', moss: '#6f8a4a', leaf: '#a8b46a', sage: '#9daa7b', pine: '#4f7048', pineLit: '#6a8a58', olive: '#86924c',
  autumn: '#d98a3e', rust: '#c2603a', gold: '#e8bc4e', cream: '#fbf3dc', coral: '#e26c5c', lavender: '#8c7cb8', berry: '#c8463c',
  bark: '#7c583e', barkLit: '#987352', birch: '#efe8d8', stone: '#b4ab98', stoneDeep: '#8f8676', ink: '#3a2412',
  water: '#8fbcb8', waterDeep: '#6a9e9c', waterLit: '#bfdcd4', reed: '#a89a5a', thatch: '#c9ad6a', thatchDeep: '#a88a4a',
  hillA: '#a9b47e', hillB: '#94a473', hillC: '#83966c', hillD: '#768a68',
};
export const KX = -46, CX = 46, FLOOR_Y = 0.05;
export const DEN = [-10.5, -7.5], HUT = [11, -8], POND = [15.5, -1.5];

export function buildWorld(H, stage) {
  const R = P2.rng(5150), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#3a2a14', gap = '#3f4a24', lip = 0.6, lipColor = '#eef0c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));
  const fan = (n, w, h, { spread = 0.75, lo = 0.6 } = {}) => Array.from({ length: n }, (_, i) => { const u = n === 1 ? 0.5 : i / (n - 1); return { u, x: (u - 0.5) * w * 0.5, L: h * (lo + (1 - lo) * Math.sin(u * Math.PI)) * rr(0.86, 1.08), bend: (u - 0.5) * w * spread + rr(-0.18, 0.18), k: R() }; }).sort((a, b) => a.k - b.k);

  const K = {
    tuft({ w = 2.2, h = 1.6, n = 8, cols = [C.grass, C.leaf, C.moss] } = {}) {
      const B = fan(n, w, h).map((b, i) => ({ ...b, wd: rr(0.28, 0.4), col: cols[i % cols.length] }));
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd); } g.fillStyle = ink(P2.shade(cols[2], -0.06)); D2.ell(g, 0, 0.08, w * 0.34, 0.24); }, w * 1.5 + 1.2, h * 1.12 + 0.3, 'tuft', { depth: 0.55, gap: P2.shade(cols[2], -0.45) });
    },
    bush({ w = rr(2.6, 3.6), col = pick([C.grass, C.moss, C.sage, C.olive]), berry = R() < 0.5 } = {}) {
      const h = w * rr(0.6, 0.7);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6 + Math.floor(R() * 2), depth: 0.17 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 24; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.18 + r() * 0.8) * box.h, w * (0.1 + r() * 0.05), r() * 6.28, 0.34); }, P2.shade(col, 0.16), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 8; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.1 + r() * 0.6) * box.h, w * 0.12, r() * 6.28, 0.3); }, P2.shade(col, -0.2), { depth: 0.6 });
        if (berry) P.layer((g) => { for (let i = 0; i < 9; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.25 + r() * 0.6) * box.h, w * 0.03, w * 0.03); }, C.berry, { depth: 0.6 });
        P.innerShade('#2a2a10', { alpha: 0.3, blurPx: 9 });
      }];
    },
    rock({ w = rr(1.6, 2.6), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.08, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.marks('dab', { color: C.sage, alpha: 0.6, size: 0.07, density: 0.3 });
        P.innerShade('#2a2410', { alpha: 0.32, blurPx: 8 });
      }];
    },
    // a round broadleaf tree for crosses: a trunk, a lobed crown in greens with autumn leaves
    tree({ h = rr(7, 9), w = rr(4.6, 6), col = pick([C.grass, C.moss, C.olive]), fall = R() < 0.4 } = {}) {
      const L = Array.from({ length: 22 }, () => [rr(-0.42, 0.42) * w, rr(0.5, 0.96) * h, rr(0.5, 0.8), R() * 6.28, R()]);
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.35], [-0.05, h * 0.6]], 0.7, 0.42);
        ribbon(g, [[0, h * 0.45], [-w * 0.18, h * 0.62]], 0.3, 0.18); ribbon(g, [[0, h * 0.5], [w * 0.2, h * 0.66]], 0.3, 0.18);
        g.fillStyle = ink(P2.shade(col, -0.14)); blob(g, [[-w / 2, h * 0.62], [-w * 0.44, h * 0.86], [-w * 0.2, h], [w * 0.14, h * 1.01], [w * 0.42, h * 0.9], [w / 2, h * 0.66], [w * 0.3, h * 0.48], [0, h * 0.44], [-w * 0.32, h * 0.48]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.4, h * 0.68], [-w * 0.3, h * 0.88], [-w * 0.05, h * 0.96], [w * 0.28, h * 0.9], [w * 0.38, h * 0.7], [w * 0.1, h * 0.58], [-w * 0.2, h * 0.58]]);
        for (const [x, y, s, a, k] of L) { g.fillStyle = ink(fall && k < 0.45 ? (k < 0.2 ? C.autumn : C.gold) : P2.shade(col, k < 0.6 ? 0.15 : -0.08)); P2.fillLeaf(g, x * 0.9, y * 0.95 + 0.1, s, a, 0.4); }
      }, w + 1.4, h + 0.8, 'tree', { depth: 1.0 });
    },
    // a fir: stacked tiers
    fir({ h = rr(6, 8.5), w = rr(3.2, 4.2) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.22, -0.1, 0.44, h * 0.3);
        for (let k = 0; k < 4; k++) { const y0 = h * (0.18 + k * 0.2), ww = w * (1 - k * 0.2); g.fillStyle = ink(k % 2 ? C.pine : P2.shade(C.pine, 0.08)); blob(g, [[-ww / 2, y0], [0, y0 + h * 0.34], [ww / 2, y0], [0, y0 + h * 0.05]], 0.4); g.fillStyle = ink(C.pineLit); blob(g, [[-ww * 0.36, y0 + h * 0.03], [-ww * 0.05, y0 + h * 0.26], [-ww * 0.08, y0 + h * 0.06]], 0.4); }
      }, w + 1, h + 0.6, 'fir', { depth: 0.9 });
    },
    birch({ h = rr(6.5, 8) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.birch); ribbon(g, [[0, -0.1], [0.08, h * 0.5], [0, h * 0.8]], 0.5, 0.32);
        g.fillStyle = ink('#3a3430', 'print'); for (let k = 0; k < 7; k++) D2.rect(g, -0.2 + (k % 2) * 0.1, h * (0.08 + k * 0.1), 0.24, 0.07);
        g.fillStyle = ink(P2.shade(C.gold, -0.12)); blob(g, [[-1.7, h * 0.62], [-1.5, h * 0.88], [-0.6, h * 1.02], [0.6, h * 1.02], [1.5, h * 0.88], [1.7, h * 0.62], [0.6, h * 0.5], [-0.6, h * 0.5]]);
        g.fillStyle = ink(C.gold); for (let k = 0; k < 16; k++) P2.fillLeaf(g, rr(-1.3, 1.3), rr(h * 0.58, h * 0.94), rr(0.5, 0.75), R() * 6.28, 0.45);
        g.fillStyle = ink(C.leaf); for (let k = 0; k < 8; k++) P2.fillLeaf(g, rr(-1.3, 1.3), rr(h * 0.6, h * 0.95), rr(0.4, 0.6), R() * 6.28, 0.45);
      }, 4.4, h + 0.8, 'birch', { depth: 0.9 });
    },
    flowers({ w = rr(2.0, 2.8), petal = pick([C.cream, C.coral, C.lavender, C.gold]), eye = C.gold } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.15), r: rr(0.2, 0.28), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.45], [-w * 0.15, 0.68], [w * 0.14, 0.6], [w * 0.4, 0.48], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.olive); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 8; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 4, 0.36); }
        for (const f of F) { g.fillStyle = ink(petal === C.gold ? C.rust : eye); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1.2, 1.8, 'flowers', { depth: 0.8 });
    },
    mushrooms() {
      const M = [[-0.4, 0.7, 0.42], [0.35, 0.95, 0.5], [0.0, 0.45, 0.3]];
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); D2.ell(g, 0, 0.06, 1.0, 0.18);
        for (const [x, h, r] of M) { g.fillStyle = ink(C.cream); D2.rect(g, x - r * 0.25, 0, r * 0.5, h); g.fillStyle = ink(C.berry); blob(g, [[x - r, h - 0.05], [x - r * 0.7, h + r * 0.5], [x, h + r * 0.72], [x + r * 0.7, h + r * 0.5], [x + r, h - 0.05]]); g.fillStyle = ink(C.cream, 'print'); D2.ell(g, x - r * 0.4, h + r * 0.3, 0.07, 0.06); D2.ell(g, x + r * 0.3, h + r * 0.4, 0.06, 0.05); }
      }, 2.4, 1.8, 'mushrooms', { depth: 0.7 });
    },
    fern({ h = rr(1.6, 2.2) } = {}) {
      const F = fan(5, 2.2, h, { spread: 1.1 });
      return piece((g, ink) => { for (const f of F) { g.fillStyle = ink(f.k < 0.5 ? C.moss : C.grass); const S = ribbon(g, [[f.x, 0], [f.x + f.bend * 0.4, f.L * 0.5], [f.x + f.bend, f.L]], 0.12, 0.06); for (let i = 2; i < S.length - 2; i += 3) { const [x, y] = S[i]; P2.fillLeaf(g, x, y, 0.36 * (1 - i / S.length) + 0.1, Math.PI * 0.5 + 0.9, 0.35); P2.fillLeaf(g, x, y, 0.36 * (1 - i / S.length) + 0.1, Math.PI * 0.5 - 0.9 + Math.PI, 0.35); } } }, 3.6, h + 0.6, 'fern', { depth: 0.6 });
    },
    reeds({ h = rr(2.2, 3.0) } = {}) {
      const F = fan(7, 1.6, h, { spread: 0.6, lo: 0.7 });
      return piece((g, ink) => { for (const f of F) { g.fillStyle = ink(f.k < 0.5 ? C.olive : C.sage); blade(g, f.x, f.L, f.bend, 0.2, 0.7); } for (const f of F.slice(0, 3)) { g.fillStyle = ink(C.bark); D2.ell(g, f.x + f.bend * 0.96, f.L * 0.92, 0.1, 0.32, -f.bend * 0.3); } }, 2.6, h + 0.6, 'reeds', { depth: 0.6, gap: P2.shade(C.olive, -0.45) });
    },
    hill(k, w = 70) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 8 - k * 1.6, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 26; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.2 + r() * 0.55) * box.h; D2.ell(g, x, y + 0.7, 0.9, 1.0); D2.rect(g, x - 0.08, y, 0.16, 0.6); } }, P2.shade(col, -0.18), { depth: 0.5 });
      P.layer((g) => { for (let i = 0; i < 10; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.25 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.7, 0.8, 0.9); } }, k < 2 ? C.autumn : C.gold, { depth: 0.4 });
      P.innerShade('#2a3418', { alpha: 0.22, blurPx: 10 });
    }]; },
  };

  // ---- the page -------------------------------------------------------------------------------------------------------
  const PATH = P2.pathLine([[DEN[0] + 0.4, DEN[1] + 3.2], [-7, -1.5], [-3, 1.2], [1, 1.6], [5, 0.2], [8.5, -2.6], [HUT[0], HUT[1] + 3.0]], { step: 0.4 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(PATH.pts, () => 1.6), P2.rgba(C.path, 0.95));
    line(PATH.pts, 0.8, P2.rgba('#fbf4de', 0.4));
    for (let k = 0; k < 2400; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : rnd() < 0.5 ? P2.rgba(C.autumn, 0.5) : P2.rgba('#fff6e0', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.moss : rnd() < 0.5 ? C.grass : C.olive, 0.7); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 9; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); } }, { n: 12000, inside: 0.6, outside: 0.02 });
  }, { ppu: 24, seed: 41 });
  const flat = (poly, paint, ppu, name, y = 0.03) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77 + name.length, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const ring = (cx, cz, rx, rz, n = 44, wob = 0.07) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, w = 1 + wob * Math.sin(a * 3 + 0.6) + wob * 0.7 * Math.sin(a * 5 + 2); return [cx + Math.cos(a) * rx * w, cz + Math.sin(a) * rz * w]; });
  // the pond by the crane's hut: water printed with ripples, lily pads as cut layers
  flat(ring(POND[0], POND[1], 5.2, 3.4), (P) => {
    const { box, r } = P;
    P.gradient(C.waterDeep, C.water, 0.5);
    P.draw((c) => { c.strokeStyle = P2.rgba(C.waterLit, 0.7); c.lineWidth = 0.05; c.lineCap = 'round'; for (let i = 0; i < 30; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, l = 0.3 + r() * 0.6; c.beginPath(); c.moveTo(x - l, y); c.quadraticCurveTo(x, y + 0.08, x + l, y); c.stroke(); } });
    P.layer((c) => { for (let i = 0; i < 9; i++) { const x = box.x0 + (0.1 + r() * 0.8) * box.w, y = box.y0 + (0.1 + r() * 0.8) * box.h, s = 0.35 + r() * 0.3, a = r() * 6; c.beginPath(); c.moveTo(x, y); c.arc(x, y, s, a + 0.4, a + 6.0); c.closePath(); c.fill(); } }, C.moss, { depth: 0.5 });
    P.layer((c) => { for (let i = 0; i < 3; i++) D2.ell(c, box.x0 + (0.2 + r() * 0.6) * box.w, box.y0 + (0.2 + r() * 0.6) * box.h, 0.16, 0.16); }, '#f6d0d8', { depth: 0.4 });
    P.rim({ width: 0.12, color: '#d8d2b0', dark: P2.shade(C.waterDeep, -0.2), darkWidth: 0.04 });
  }, 60, 'pond');

  // ---- placement helpers ---------------------------------------------------------------------------------------------
  const keep = [[0, 1.5, 9.5], [DEN[0], DEN[1], 4.2], [HUT[0], HUT[1], 4.2], [POND[0], POND[1], 5.6]];   // the stage, the houses, the pond
  const free = (x, z, m = 0) => keep.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + m) && Math.abs(z - 1) + Math.abs(x) * 0.05 < 999;
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  const RANK = ['tree', 'fir', 'birch', 'bush', 'reeds', 'fern', 'tuft', 'rock', 'mushrooms', 'flowers'];
  const SWAY = { tree: 0.1, fir: 0.08, birch: 0.15, bush: 0.3, reeds: 0.7, fern: 0.5, tuft: 0.6, rock: 0, mushrooms: 0, flowers: 0.45 };
  const CROSS = { tree: true, fir: true, birch: true };
  const LOW = (x, z) => z > 4.5;
  const group = (x, z, kinds, size = 1) => {
    kinds = kinds.split(' ').sort((a, b) => RANK.indexOf(a) - RANK.indexOf(b));
    clusterLayout(x, z, { n: kinds.length, size: size * 5, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
      if (!free(c.x, c.z, 0.3)) return;
      const big = CROSS[kinds[i]], kind = LOW(c.x, c.z) && (big || kinds[i] === 'bush') ? 'tuft' : kinds[i];
      put(kind, c.x, c.z, { scale: CROSS[kind] ? size : Math.min(1.1, c.scale * size), sway: SWAY[kind], cross: CROSS[kind] || false });
    });
  };

  // ---- the meadow --------------------------------------------------------------------------------------------------------
  const houses = {};
  stage.build('meadow', () => {
    EDGE = 0.05;
    // the fox's cottage: a folded box (all four walls) under a hipped thatch roof; a round door and a window, printed
    {
      const W = 5.2, D = 4.0, Hh = 3.0;
      const wall = (front) => (P) => {
        const { box } = P;
        P.gradient('#c98f5c', '#d9a46e', 0.2);
        P.layer((c) => { for (let k = 0; k < 6; k++) c.fillRect(box.x0, box.y0 + k * 0.5 + 0.2, box.w, 0.07); }, '#b77b4c', { depth: 0.4 });           // board lines
        P.layer((c) => { c.fillRect(box.x0, box.y0, box.w, 0.5); }, '#8f7a66', { depth: 0.6 });                                                            // a stone footing
        if (front) {
          const dx = box.x0 + box.w * 0.36;
          P.layer((c) => { c.beginPath(); c.moveTo(dx - 0.7, box.y0 + 0.3); c.lineTo(dx - 0.7, box.y0 + 1.6); c.arc(dx, box.y0 + 1.6, 0.7, Math.PI, 0); c.lineTo(dx + 0.7, box.y0 + 0.3); c.closePath(); c.fill(); }, '#7a4a2c', { depth: 0.8 });   // the door
          P.layer((c) => { c.fillRect(dx - 0.55, box.y0 + 0.4, 0.06, 1.8); c.fillRect(dx + 0.49, box.y0 + 0.4, 0.06, 1.8); }, '#5e3820', { depth: 0.3 });
          P.layer((c) => D2.ell(c, dx + 0.42, box.y0 + 1.1, 0.07, 0.07), C.gold, { depth: 0.3 });
          const wx = box.x0 + box.w * 0.74;
          P.layer((c) => c.fillRect(wx - 0.62, box.y0 + 1.2, 1.24, 1.1), '#f0d79a', { depth: 0.6 });                                                         // a lit window
          P.layer((c) => { c.fillRect(wx - 0.04, box.y0 + 1.2, 0.08, 1.1); c.fillRect(wx - 0.62, box.y0 + 1.72, 1.24, 0.07); }, '#7a4a2c', { depth: 0.3 });
          P.layer((c) => c.fillRect(wx - 0.75, box.y0 + 1.1, 1.5, 0.14), '#8a5a3a', { depth: 0.5 });
          P.layer((c) => { for (let k = 0; k < 4; k++) D2.ell(c, wx - 0.5 + k * 0.33, box.y0 + 1.1, 0.15, 0.12); }, C.coral, { depth: 0.4 });           // a window box of flowers
        } else {
          const wx = box.x0 + box.w * 0.5;
          P.layer((c) => c.fillRect(wx - 0.5, box.y0 + 1.2, 1.0, 0.9), '#e8c88a', { depth: 0.5 }); P.layer((c) => { c.fillRect(wx - 0.04, box.y0 + 1.2, 0.08, 0.9); }, '#7a4a2c', { depth: 0.3 });
        }
        P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 });
      };
      const roof = (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(C.thatch, -0.12), P2.shade(C.thatch, 0.06), 0);
        P.layer((c) => { for (let k = 0; k < 7; k++) { const y = box.y0 + k * box.h / 7; for (let i = 0; i < 26; i++) D2.ell(c, box.x0 + i * box.w / 25, y + 0.1, 0.22, 0.26); } }, C.thatchDeep, { depth: 0.5 });
        P.innerShade('#3a2a10', { alpha: 0.25, blurPx: 8 });
      };
      const node = prismFold([[-W / 2, 0], [W / 2, 0], [W / 2, -D], [-W / 2, -D]], { h: Hh, roof: 'pyramid', roofH: 2.6, paper: H.paper, paints: { wall: [wall(true), wall(false), wall(false), wall(false)], roof }, print: { ...H.cardOpts(DEN[0], DEN[1], 1, null, 2.2) }, edgeWidth: 0.05 });
      houses.den = H.popup(null, null, { node, height: 5.6, x: DEN[0], z: DEN[1] + D / 2, yaw: 0, sway: 0 });
      // a chimney on the roof? no: nothing hot is shown outside; the kitchen's steam is the pot's
    }
    // the crane's hut: a round (ten-sided) reed hut with a cone roof, by the pond
    {
      const n = 10, Rr = 2.5, Hh = 2.8;
      const fp = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + (i + 0.5) * 0 + i * 2 * Math.PI / n; return [Math.cos(a) * Rr, -Math.sin(a) * Rr]; });
      const wall = (k) => (P) => {
        const { box } = P;
        P.gradient('#dcc890', '#e8d8a6', 0.1);
        P.layer((c) => { for (let i = 0; i < 9; i++) c.fillRect(box.x0 + i * box.w / 8 - 0.04, box.y0, 0.08, box.h); }, '#c2a86a', { depth: 0.4 });       // reed stems
        P.layer((c) => { c.fillRect(box.x0, box.y0 + box.h * 0.62, box.w, 0.12); c.fillRect(box.x0, box.y0 + box.h * 0.2, box.w, 0.12); }, '#8a6a3a', { depth: 0.5 });   // ties
        if (k === 0) { const dx = box.x0 + box.w / 2; P.layer((c) => { c.beginPath(); c.moveTo(dx - 0.55, box.y0); c.lineTo(dx - 0.55, box.y0 + 1.5); c.arc(dx, box.y0 + 1.5, 0.55, Math.PI, 0); c.lineTo(dx + 0.55, box.y0); c.closePath(); c.fill(); }, '#6a5a3a', { depth: 0.8 }); P.layer((c) => { c.fillRect(dx - 0.62, box.y0 + 2.0, 1.24, 0.1); }, C.rust, { depth: 0.4 }); }
        if (k === 2 || k === 8) { const dx = box.x0 + box.w / 2; P.layer((c) => D2.ell(c, dx, box.y0 + 1.6, 0.36, 0.36), '#f0d79a', { depth: 0.6 }); P.layer((c) => { c.fillRect(dx - 0.36, box.y0 + 1.57, 0.72, 0.06); c.fillRect(dx - 0.03, box.y0 + 1.24, 0.06, 0.72); }, '#6a5a3a', { depth: 0.3 }); }
        P.innerShade('#4a3a14', { alpha: 0.2, blurPx: 8 });
      };
      const roof = (P) => {
        const { box } = P;
        P.gradient(P2.shade(C.thatchDeep, -0.08), P2.shade(C.thatch, 0.04), 0);
        P.layer((c) => { for (let k = 0; k < 9; k++) c.fillRect(box.x0, box.y0 + k * box.h / 9, box.w, box.h / 30); }, P2.shade(C.thatchDeep, -0.15), { depth: 0.4 });
        P.innerShade('#3a2a10', { alpha: 0.25, blurPx: 8 });
      };
      const node = prismFold(fp, { h: Hh, roof: 'pyramid', roofH: 3.2, paper: H.paper, paints: { wall: Array.from({ length: n }, (_, k) => wall(k)), roof }, print: { ...H.cardOpts(HUT[0], HUT[1], 1, null, 2.2) }, center: true, edgeWidth: 0.05 });
      houses.hut = H.popup(null, null, { node, height: 6, x: HUT[0], z: HUT[1], yaw: 0, sway: 0 });
    }
    // groups round the clearing (back and sides), then far rows, reeds round the pond
    group(-17, -4, 'tree bush fern tuft mushrooms rock', 1.0);
    group(-15, -13, 'fir tree bush tuft fern', 1.05);
    group(-5, -12, 'birch bush tuft flowers rock', 1.0);
    group(3, -13, 'tree fir bush fern tuft', 1.0);
    group(19, -12, 'fir birch bush tuft rock', 1.0);
    group(23, -4, 'tree bush tuft flowers', 1.0);
    group(-22, 4, 'tree bush fern tuft rock', 1.0);
    group(22, 6, 'birch bush tuft mushrooms', 1.0);
    group(-12, 9, 'tuft flowers rock tuft', 0.8);
    group(10, 10, 'tuft flowers mushrooms tuft', 0.8);
    group(-27, -12, 'fir tree bush tuft', 1.1);
    group(28, -14, 'tree fir bush tuft', 1.1);
    group(-9, -20, 'fir tree birch bush', 1.15);
    group(9, -21, 'tree fir bush tuft', 1.15);
    group(-21, -22, 'fir fir tree', 1.2);
    group(21, -23, 'fir tree birch', 1.2);
    group(0, -24, 'fir tree fir', 1.2);
    group(-4, 12, 'tuft flowers tuft', 0.75);
    group(4, 13, 'tuft rock flowers', 0.75);
    for (let i = 0; i < 70; i++) { const x = rr(-30, 30), z = rr(-20, 15); if (!free(x, z, 0.6)) continue; const k = R(); put(k < 0.5 ? 'tuft' : k < 0.7 ? 'flowers' : k < 0.85 ? 'fern' : 'rock', x, z, { scale: rr(0.55, 0.85), sway: 0.5, res: 0.8 }); }
    for (let i = 0; i < 9; i++) { const a = 0.6 + i * 0.56, x = POND[0] + Math.cos(a) * 5.6, z = POND[1] - Math.sin(a) * 3.8; if (Math.hypot(x - HUT[0], z - HUT[1]) < 3.4) continue; put('reeds', x, z, { scale: rr(0.8, 1.1), sway: 0.7, res: 1.4 }); }
    for (const [x, z] of [[-6.5, 4.8], [6.2, 5.2], [-8.8, 0.5], [8.6, 2.4]]) put('flowers', x, z, { scale: 0.7, sway: 0.45 });
    H.stack(-6, -33, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 84); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.6 });
  });

  // ---- a room box: the back wall, two side walls, a floor sheet ---------------------------------------------------------
  const room = (X0, { w = 12, d = 7.4, h = 6.2, paper: wallP, floor: floorP, side: sideP }) => {
    flat([[X0 - w / 2 - 0.3, -d / 2 - 0.4], [X0 + w / 2 + 0.3, -d / 2 - 0.4], [X0 + w / 2 + 0.3, d / 2 + 1.6], [X0 - w / 2 - 0.3, d / 2 + 1.6]], floorP, 50, `floor ${X0}`, FLOOR_Y - 0.01);
    const rect = (ww, hh) => [[-ww / 2, 0], [ww / 2, 0], [ww / 2, hh], [-ww / 2, hh]];
    H.popup(rect(w, h), wallP, { x: X0, z: -d / 2, yaw: 0, sway: 0, edge: 0.03, res: 2.2, order: 0 });
    H.popup(rect(d, h), sideP || wallP, { x: X0 - w / 2, z: 0, yaw: Math.PI / 2, sway: 0, edge: 0.03, res: 1.6 });
    H.popup(rect(d, h), sideP || wallP, { x: X0 + w / 2, z: 0, yaw: -Math.PI / 2, sway: 0, edge: 0.03, res: 1.6 });
  };
  const boards = (col) => (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.04), 0.5);
    P.draw((c) => { c.strokeStyle = P2.rgba(P2.shade(col, -0.3), 0.5); c.lineWidth = 0.03; for (let y = box.y0; y < box.y1; y += 0.62) { c.beginPath(); c.moveTo(box.x0, y); c.lineTo(box.x1, y); c.stroke(); for (let x = box.x0 + r() * 2; x < box.x1; x += 2.4 + r()) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 0.62); c.stroke(); } } });
    P.innerShade('#4a2a14', { alpha: 0.14, blurPx: 10 });
  };
  const PIECE = (draw, w, h, name, o) => piece(draw, w, h, name, { gap: '#3a2a1a', lipColor: '#f4e8cc', ...o });

  // ---- the fox's kitchen --------------------------------------------------------------------------------------------------
  const kitchen = {};
  stage.build('kitchen', () => {
    EDGE = 0.03;
    const wallpaper = (P) => {
      const { box, r } = P;
      P.gradient('#e9c98e', '#f2d9a4', 0.3);
      P.layer((c) => { for (let x = box.x0 + 0.3; x < box.x1; x += 0.9) c.fillRect(x, box.y0 + 1.6, 0.3, box.h - 1.6); }, '#e2bb7c', { depth: 0.3 });              // stripes
      P.layer((c) => c.fillRect(box.x0, box.y0, box.w, 1.6), '#b98250', { depth: 0.6 });                                                                     // wainscot
      P.layer((c) => c.fillRect(box.x0, box.y0 + 1.5, box.w, 0.14), '#8a5a3a', { depth: 0.5 });
      if (box.w > 10) {
        // a window with the forest outside (a printed view, framed), a shelf with cups and jars, hanging spoons
        const wx = box.x0 + box.w * 0.62, wy = box.y0 + 2.6;
        P.layer((c) => c.fillRect(wx - 1.3, wy - 0.1, 2.6, 2.2), '#8a5a3a', { depth: 0.7 });
        P.layer((c) => { c.fillRect(wx - 1.15, wy, 2.3, 2.0); }, '#cfe0c8', { depth: 0.3 });
        P.layer((c) => { for (let i = 0; i < 5; i++) { D2.ell(c, wx - 1.0 + i * 0.5, wy + 0.5, 0.36, 0.5); } }, '#8fa05a', { depth: 0.3 });
        P.layer((c) => { c.fillRect(wx - 0.05, wy, 0.1, 2.0); c.fillRect(wx - 1.15, wy + 0.95, 2.3, 0.1); }, '#8a5a3a', { depth: 0.4 });
        const sx = box.x0 + box.w * 0.24, sy = box.y0 + 3.4;
        P.layer((c) => c.fillRect(sx - 1.6, sy, 3.2, 0.16), '#8a5a3a', { depth: 0.6 });
        P.layer((c) => { for (let i = 0; i < 5; i++) { const x = sx - 1.3 + i * 0.64; if (i % 2) D2.rect(c, x - 0.16, sy + 0.16, 0.32, 0.5, 0.06); else D2.ell(c, x, sy + 0.4, 0.22, 0.24); } }, '#6f9fb4', { depth: 0.5 });
        P.layer((c) => { for (let i = 0; i < 5; i++) { const x = sx - 1.3 + i * 0.64; D2.rect(c, x - 0.18, sy + 0.34, 0.36, 0.08); } }, C.cream, { depth: 0.3 });
        P.layer((c) => { for (let i = 0; i < 3; i++) { const x = sx - 0.6 + i * 0.6; c.fillRect(x - 0.03, sy - 1.3, 0.06, 0.9); D2.ell(c, x, sy - 1.36, 0.14, 0.12); } }, '#9a6a42', { depth: 0.4 });
      }
      P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 12 });
    };
    const side = (P) => { wallpaper(P); const { box } = P; P.layer((c) => { c.beginPath(); c.moveTo(box.x0 + box.w * 0.5 - 0.8, box.y0); c.lineTo(box.x0 + box.w * 0.5 - 0.8, box.y0 + 2.6); c.arc(box.x0 + box.w * 0.5, box.y0 + 2.6, 0.8, Math.PI, 0); c.lineTo(box.x0 + box.w * 0.5 + 0.8, box.y0); c.closePath(); c.fill(); }, '#7a4a2c', { depth: 0.8 }); };
    room(KX, { paper: wallpaper, floor: boards('#c99a68'), side });
    // a rug under the table
    flat(ring(KX + 0.8, 0.4, 3.6, 1.9, 40, 0.0), (P) => { P.fill('#c86a4a'); P.layer((c) => { const { box } = P; c.fillRect(box.x0 + 0.3, box.y0 + 0.3, box.w - 0.6, box.h - 0.6); }, '#e8b45a', { depth: 0.3 }); P.layer((c) => { const { box } = P; c.fillRect(box.x0 + 0.6, box.y0 + 0.6, box.w - 1.2, box.h - 1.2); }, '#c86a4a', { depth: 0.3 }); }, 50, 'kitchen rug', FLOOR_Y + 0.004);
    // the stove: a folded box (brick), the pot rides its lid
    const stoveW = 1.8, stoveD = 1.3, stoveH = 1.0;
    const brick = (P) => { const { box } = P; P.gradient('#9a5a46', '#b46c52', 0.2); P.layer((c) => { for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) c.fillRect(box.x0 + i * 0.36 + (j % 2) * 0.18, box.y0 + j * 0.2 + 0.02, 0.32, 0.16); }, '#c47a5c', { depth: 0.3 }); P.layer((c) => { const dx = box.x0 + box.w / 2; if (box.w > 1.5) { c.beginPath(); c.moveTo(dx - 0.4, box.y0); c.lineTo(dx - 0.4, box.y0 + 0.4); c.arc(dx, box.y0 + 0.4, 0.4, Math.PI, 0); c.lineTo(dx + 0.4, box.y0); c.closePath(); c.fill(); } }, '#3a1e14', { depth: 0.6 }); P.glow((c) => { const dx = box.x0 + box.w / 2; if (box.w > 1.5) { c.fillStyle = '#f2a04a'; D2.ell(c, dx, box.y0 + 0.18, 0.28, 0.16); } }); P.innerShade('#2a1008', { alpha: 0.25, blurPx: 6 }); };
    const stove = prismFold([[-stoveW / 2, 0], [stoveW / 2, 0], [stoveW / 2, -stoveD], [-stoveW / 2, -stoveD]], { h: stoveH, roof: 'flat', paper: H.paper, paints: { wall: brick, roof: (P) => { P.fill('#5a4a48'); P.innerShade('#1a1010', { alpha: 0.3, blurPx: 6 }); } }, print: { ...H.cardOpts(KX - 3.6, -2.2, 1, null, 2) }, edgeWidth: 0.03 });
    kitchen.stoveTop = stove.userData.top;
    kitchen.stove = H.popup(null, null, { node: stove, height: 1.6, x: KX - 3.4, z: -1.6, yaw: 0.25, sway: 0 });
    // stools
    const stool = PIECE((g, ink) => { g.fillStyle = ink('#9a6a42'); D2.rect(g, -0.55, 0.62, 1.1, 0.18, 0.06); g.fillStyle = ink('#7a4a2c'); D2.rect(g, -0.45, 0, 0.14, 0.64); D2.rect(g, 0.31, 0, 0.14, 0.64); D2.rect(g, -0.4, 0.26, 0.8, 0.08); }, 1.4, 1.0, 'stool');
    kitchen.stools = [[KX - 1.9, 1.0], [KX + 3.3, 1.0]].map(([x, z]) => put(stool, x, z, { sway: 0, scale: 0.9 }));
    // a broom and a basket of apples in the corners
    put(PIECE((g, ink) => { g.fillStyle = ink('#c9a24a'); blob(g, [[-0.5, 0], [0.5, 0], [0.3, 0.9], [-0.3, 0.9]]); g.fillStyle = ink('#9a6a42'); D2.rect(g, -0.06, 0.8, 0.12, 2.0); g.fillStyle = ink(C.rust, 'print'); D2.rect(g, -0.32, 0.6, 0.64, 0.08); }, 1.4, 3.0, 'broom'), KX + 5.0, -3.0, { sway: 0 });
    put(PIECE((g, ink) => { g.fillStyle = ink('#b8844a'); blob(g, [[-0.7, 0.0], [0.7, 0.0], [0.85, 0.7], [-0.85, 0.7]]); g.fillStyle = ink(C.berry); for (let i = 0; i < 5; i++) D2.ell(g, -0.56 + i * 0.28, 0.8 + (i % 2) * 0.1, 0.18, 0.17); g.fillStyle = ink('#9a6a3a', 'print'); for (let i = 0; i < 4; i++) D2.rect(g, -0.7, 0.12 + i * 0.15, 1.4, 0.04); }, 2.0, 1.3, 'apples'), KX - 5.0, -2.6, { sway: 0 });
  });

  // ---- the crane's room ---------------------------------------------------------------------------------------------------
  const craneroom = {};
  stage.build('craneroom', () => {
    EDGE = 0.03;
    const paperWall = (P) => {
      const { box, r } = P;
      P.gradient('#c9dccf', '#dbe8dc', 0.3);
      P.layer((c) => c.fillRect(box.x0, box.y0, box.w, 1.2), '#a8c2b2', { depth: 0.5 });
      P.layer((c) => c.fillRect(box.x0, box.y0 + 1.1, box.w, 0.12), '#7e9a88', { depth: 0.4 });
      P.layer((c) => { for (let i = 0; i < box.w * 1.4; i++) { const x = box.x0 + r() * box.w, h = 1.6 + r() * 2.0; c.fillRect(x - 0.035, box.y0 + 1.2, 0.07, h); D2.ell(c, x + 0.02, box.y0 + 1.2 + h, 0.08, 0.26); } }, '#8fae94', { depth: 0.4 });   // reeds printed up the wall
      if (box.w > 10) {
        const wx = box.x0 + box.w * 0.7, wy = box.y0 + 3.6;
        P.layer((c) => D2.ell(c, wx, wy, 1.25, 1.25), '#7e6a4e', { depth: 0.7 });
        P.layer((c) => D2.ell(c, wx, wy, 1.08, 1.08), '#e8eedc', { depth: 0.3 });                                                                           // a round paper window
        P.layer((c) => { c.fillRect(wx - 1.08, wy - 0.04, 2.16, 0.08); c.fillRect(wx - 0.04, wy - 1.08, 0.08, 2.16); }, '#7e6a4e', { depth: 0.3 });
        P.layer((c) => { for (let i = 0; i < 3; i++) { const x = box.x0 + box.w * 0.18 + i * 0.5; c.fillRect(x, box.y0 + 3.3 - i * 0.2, 0.4, 0.5 + i * 0.2); } }, '#d6463a', { depth: 0.3 });   // a red hanging scroll
      }
      P.innerShade('#2a3a30', { alpha: 0.2, blurPx: 12 });
    };
    const mat = (P) => { const { box } = P; P.gradient('#dccca2', '#e8dab4', 0.5); P.draw((c) => { c.strokeStyle = 'rgba(150,120,70,0.35)'; c.lineWidth = 0.025; for (let y = box.y0; y < box.y1; y += 0.22) { c.beginPath(); c.moveTo(box.x0, y); c.lineTo(box.x1, y); c.stroke(); } }); P.innerShade('#4a3a1a', { alpha: 0.12, blurPx: 10 }); };
    room(CX, { paper: paperWall, floor: mat, side: (P) => { paperWall(P); const { box } = P; P.layer((c) => { c.fillRect(box.x0 + box.w * 0.5 - 0.8, box.y0, 1.6, 3.2); }, '#7e6a4e', { depth: 0.7 }); P.layer((c) => { c.fillRect(box.x0 + box.w * 0.5 - 0.68, box.y0, 1.36, 3.06); }, '#e8eedc', { depth: 0.3 }); } });
    flat(ring(CX + 0.4, 0.2, 3.8, 2.0, 40, 0.0), (P) => { P.fill('#5f86b0'); P.layer((c) => { const { box } = P; c.fillRect(box.x0 + 0.3, box.y0 + 0.3, box.w - 0.6, box.h - 0.6); }, '#e6dcc0', { depth: 0.3 }); }, 50, 'crane rug', FLOOR_Y + 0.004);
    const pot = PIECE((g, ink) => { g.fillStyle = ink('#5f86b0'); blob(g, [[-0.5, 0], [0.5, 0], [0.62, 0.7], [-0.62, 0.7]]); g.fillStyle = ink(C.olive); for (let i = 0; i < 7; i++) blade(g, -0.4 + i * 0.13, 1.8 + (i % 3) * 0.4, (i - 3) * 0.12, 0.14, 0.7); g.fillStyle = ink(C.bark); for (const x of [-0.25, 0.2]) D2.ell(g, x + 0.1, 2.0, 0.08, 0.26); g.fillStyle = ink(C.cream, 'print'); D2.rect(g, -0.55, 0.4, 1.1, 0.08); }, 1.8, 3.0, 'potted reeds');
    put(pot, CX - 5.0, -2.8, { sway: 0.3 }); put(pot, CX + 5.0, -2.6, { sway: 0.3 });
  });

  // ---- the feast in the clearing ----------------------------------------------------------------------------------------------
  const feast = {};
  stage.build('feast', () => {
    EDGE = 0.04;
    // lantern posts with a string of lanterns between them: posts are cards, the string a ribbon card
    const post = PIECE((g, ink) => { g.fillStyle = ink('#8a5a3a'); D2.rect(g, -0.12, 0, 0.24, 4.4); g.fillStyle = ink('#6a4028'); D2.rect(g, -0.3, 4.2, 0.6, 0.16); }, 1.0, 4.6, 'lantern post');
    feast.posts = [[-5.2, -2.4], [5.2, -2.4]].map(([x, z]) => put(post, x, z, { sway: 0, yaw: 0 }));
    const bunting = PIECE((g, ink) => {
      g.fillStyle = ink('#7a5a3a'); ribbon(g, Array.from({ length: 11 }, (_, i) => [-5.2 + i * 1.04, 4.25 - 0.6 * Math.sin(i / 10 * Math.PI)]), 0.07, 0.07);
      const cols = [C.coral, C.gold, C.cream, C.lavender, C.grass];
      for (let i = 1; i < 10; i++) { const x = -5.2 + i * 1.04, y = 4.25 - 0.6 * Math.sin(i / 10 * Math.PI); g.fillStyle = ink(cols[i % 5]); D2.poly(g, [[x - 0.26, y], [x + 0.26, y], [x, y - 0.55]]); }
    }, 11.4, 4.8, 'bunting');
    feast.bunting = put(bunting, 0, -2.42, { sway: 0.2, yaw: 0 });
  });

  return { C, K, put, houses, kitchen, craneroom, feast, PATH, free };
}
