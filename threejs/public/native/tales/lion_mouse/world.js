// 사자와 생쥐 / the world: a dry savanna at midday, printed and cut in this tale's own palette. One model world at
// one scale holds both sizes of the story: the lion's savanna (an acacia and its shade, termite mound, shrubs, far
// hills) and, in the grass beside the tree, the mouse's forest (grass taller than she is, daisies like parasols).
//   sets    'savanna' stands from the opening on; 'grass' (the thicket by the tree) lies flat on the page until the
//           tale goes there (R02), folds flat again when the lion wakes, and rises once more to take the mouse in
//   ground  the printed page; on it a paler sand clearing and a track through the grass, as flat layers of paper (the
//           track is what the lens rides close to: it is printed finer than the page)
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';
import { buildNet } from './night.js';

export const C = {
  ground: '#e7dab2', wash: '#dccb92', washDeep: '#cdb87c', washPale: '#f0e5c4', sand: '#f2e7c9', sandDeep: '#e3d3a8',
  straw: '#d9aa52', strawDeep: '#c4923f', wheat: '#e6ca7c', clay: '#b9794f', umber: '#8a5a3a', bark: '#7c583e', barkLit: '#987352',
  olive: '#8b9a4c', moss: '#6f8b40', acacia: '#80994a', acaciaDeep: '#58753c', sage: '#9daa7b', aloe: '#5f8f6c', leaf: '#a3b45c',
  coral: '#e26c5c', gold: '#f0c44e', cream: '#fbf3dc', lavender: '#8c7cb8', stone: '#b9a78e', stoneDeep: '#8f7d68', ink: '#3a2412',
  hillA: '#d2bb83', hillB: '#c0aa7c', hillC: '#ada48a', hillD: '#9c9c90',
};
export const PATCH_Y = 0.06;          // the top of the sand clearing and the track (what the cast stands on)

export function buildWorld(H, stage, { lion }) {
  const R = P2.rng(4242), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  // One drawing, cut and printed in layers. The cut is the drawing's OUTER outline, so a gap closed in by its parts
  // (between two blades, under a leaf) stays inside the card: it is printed `gap`, a deep shade, and reads as a hole
  // into shadow, never as a pale patch. The lip on the lit edges is a tint of the world, not white.
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#4a2a14', gap = '#4f4a24', lip = 0.6, lipColor = '#f4e9b8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));
  const fan = (n, w, h, { spread = 0.75, lo = 0.6 } = {}) => Array.from({ length: n }, (_, i) => {
    const u = n === 1 ? 0.5 : i / (n - 1);
    return { u, x: (u - 0.5) * w * 0.5, L: h * (lo + (1 - lo) * Math.sin(u * Math.PI)) * rr(0.86, 1.08), bend: (u - 0.5) * w * spread + rr(-0.18, 0.18), k: R() };
  }).sort((a, b) => a.k - b.k);

  // ---- the pieces (each returns [outline, print]) --------------------------------------------------------------------------
  const K = {
    // a dry grass tuft: fat straw blades in a fan, a foot mound
    tuft({ w = 2.5, h = 1.9, n = 8, cols = [C.straw, C.wheat, C.strawDeep] } = {}) {
      const B = fan(n, w, h).map((b, i) => ({ ...b, wd: rr(0.3, 0.42), col: cols[i % cols.length] }));
      return piece((g, ink) => {
        for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd); }
        g.fillStyle = ink(P2.shade(cols[2] || cols[0], -0.06)); D2.ell(g, 0, 0.08, w * 0.34, 0.24);
      }, w * 1.5 + 1.2, h * 1.12 + 0.3, 'grass tuft', { depth: 0.55, gap: P2.shade(cols[2] || cols[0], -0.45) });
    },
    // tall grass with seed heads: long blades, a few wheat ears
    tall({ w = 1.7, h = 3.7, n = 6, cols = [C.olive, C.moss, C.sage], heads = 2, head = C.wheat } = {}) {
      const B = fan(n, w, h, { spread: 0.95, lo: 0.72 }).map((b, i) => ({ ...b, wd: rr(0.34, 0.46), col: cols[i % cols.length], ear: i < heads }));
      return piece((g, ink) => {
        for (const b of B) {
          g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd, b.ear ? 0.62 : 0.8);
          if (b.ear) { const a = Math.atan2(b.L * 0.5, b.bend * 0.7) - Math.PI / 2; g.fillStyle = ink(head); D2.ell(g, b.x + b.bend * 1.04, b.L + 0.16, 0.19, 0.5, a); g.fillStyle = ink(P2.shade(head, -0.22), 'print'); for (let k = -1; k <= 1; k++) D2.ell(g, b.x + b.bend * (1.04 + k * 0.03), b.L + 0.16 + k * 0.24, 0.13, 0.035, a); }
        }
        g.fillStyle = ink(P2.shade(cols[1], -0.1)); D2.ell(g, 0, 0.08, w * 0.36, 0.26);
      }, w * 1.9 + 1.4, h * 1.14 + 0.9, 'tall grass', { depth: 0.55, gap: P2.shade(cols[1], -0.5) });
    },
    // a thorn shrub: a lobed body, lighter leaf clusters, a few berries
    shrub({ w = rr(3.2, 4.2), col = pick([C.olive, C.moss, C.sage]), berry = R() < 0.6 } = {}) {
      const h = w * rr(0.58, 0.68);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6 + Math.floor(R() * 2), depth: 0.17 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 26; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.18 + r() * 0.8) * box.h; P2.fillLeaf(g, x, y, w * (0.1 + r() * 0.05), r() * 6.28, 0.34); } }, P2.shade(col, 0.16), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 9; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.1 + r() * 0.6) * box.h; P2.fillLeaf(g, x, y, w * 0.12, r() * 6.28, 0.3); } }, P2.shade(col, -0.2), { depth: 0.6 });
        if (berry) P.layer((g) => { for (let i = 0; i < 10; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.25 + r() * 0.6) * box.h, w * 0.03, w * 0.03); }, C.coral, { depth: 0.6 });
        P.innerShade('#3a2a10', { alpha: 0.3, blurPx: 9 });
      }];
    },
    // a rock: a low mound with two cut facets and lichen
    rock({ w = rr(1.8, 3.0), col = pick([C.stone, C.stoneDeep, C.clay]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.08, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.layer([[box.x0 + box.w * 0.62, box.y0 - 0.1], [box.x0 + box.w * 0.7, box.y0 + box.h * 0.62], [box.x0 + box.w * 0.96, box.y0 + box.h * 0.3], [box.x0 + box.w * 1.02, box.y0 - 0.1]], P2.shade(col, -0.16), { depth: 0.6 });
        P.marks('dab', { color: C.sage, alpha: 0.6, size: 0.07, density: 0.25 }); P.marks('dot', { color: C.gold, alpha: 0.5, size: 0.05, density: 0.2 });
        P.innerShade('#3a2410', { alpha: 0.32, blurPx: 8 });
      }];
    },
    pebble() { return K.rock({ w: rr(0.7, 1.2) }); },
    // an aloe: fat grey-green spikes, a coral flower on a stalk
    aloe({ h = rr(2.0, 2.6) } = {}) {
      const S = Array.from({ length: 8 }, (_, i) => ({ a: Math.PI * (0.12 + 0.76 * i / 7) + rr(-0.06, 0.06), L: h * rr(0.55, 0.8), k: R() })).sort((a, b) => a.k - b.k), fx = rr(-0.2, 0.2);
      return piece((g, ink) => {
        g.fillStyle = ink(C.olive); ribbon(g, [[fx, 0], [fx + 0.1, h * 0.6], [fx - 0.05, h * 1.02]], 0.16, 0.13);
        g.fillStyle = ink(C.coral); D2.ell(g, fx - 0.05, h * 1.1, 0.24, 0.44); g.fillStyle = ink(C.gold); D2.ell(g, fx - 0.05, h * 0.98, 0.2, 0.2);
        S.forEach((s, i) => { g.fillStyle = ink(i % 3 ? C.aloe : P2.shade(C.aloe, 0.12)); P2.fillLeaf(g, Math.cos(s.a) * 0.1, 0, s.L, s.a, 0.2); });
      }, h * 1.7, h * 1.4, 'aloe');
    },
    // red-hot pokers: coral and gold cones on stems, strap leaves
    poker({ h = rr(2.4, 3.0) } = {}) {
      const S = [-0.55, 0.05, 0.6].map((x) => ({ x: x + rr(-0.1, 0.1), L: h * rr(0.72, 1), b: rr(-0.25, 0.25) })), LV = fan(5, 1.6, h * 0.55);
      return piece((g, ink) => {
        for (const s of S) { g.fillStyle = ink(C.moss); ribbon(g, [[s.x, 0], [s.x + s.b * 0.4, s.L * 0.5], [s.x + s.b, s.L]], 0.15, 0.12); }
        for (const s of S) { g.fillStyle = ink(C.gold); D2.ell(g, s.x + s.b, s.L + 0.12, 0.2, 0.36); g.fillStyle = ink(C.coral); D2.ell(g, s.x + s.b, s.L + 0.4, 0.17, 0.34); }
        for (const b of LV) { g.fillStyle = ink(C.olive); blade(g, b.x, b.L, b.bend, 0.3); }
        g.fillStyle = ink(P2.shade(C.moss, -0.1)); D2.ell(g, 0, 0.08, 1.0, 0.22);
      }, 3.4, h * 1.3 + 0.4, 'poker');
    },
    // daisies: a low leaf mound, flower heads on short stems
    daisies({ w = rr(2.2, 3.0), petal = C.cream, eye = C.gold } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.55, 1.25), r: rr(0.22, 0.3), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.45], [-w * 0.15, 0.7], [w * 0.14, 0.62], [w * 0.4, 0.5], [w * 0.5, 0]]);
        for (const f of F) for (const [c, k] of [[C.olive, undefined], [P2.shade(C.olive, -0.03), 'print']]) { g.fillStyle = ink(c, k); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.13, 0.11); }   // thin stems: cut (they hold the heads), then printed flat over (a cut layer this thin is all lip)
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 8; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 4, 0.36); }
        for (const f of F) { g.fillStyle = ink(eye); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1.2, 1.9, 'daisies', { depth: 0.8 });
    },
    lavender({ w = rr(2.0, 2.6) } = {}) { return K.daisies({ w, petal: C.lavender, eye: C.cream }); },
    // a termite mound: lumps of clay, a few dark holes
    termite() {
      const Hs = Array.from({ length: 6 }, () => [rr(-0.7, 0.7), rr(0.8, 3.6)]);
      return piece((g, ink) => {
        g.fillStyle = ink(C.clay); blob(g, [[-1.55, -0.2], [-1.4, 1.2], [-0.95, 2.2], [-0.78, 3.4], [-0.3, 4.6], [0.1, 5.0], [0.46, 4.4], [0.6, 3.2], [1.05, 2.3], [1.32, 1.1], [1.55, -0.2]]);
        g.fillStyle = ink(P2.shade(C.clay, 0.12)); blob(g, [[-1.15, -0.2], [-0.98, 1.0], [-0.5, 1.7], [0.0, 1.2], [0.2, -0.2]]);
        g.fillStyle = ink(P2.shade(C.clay, -0.12)); blob(g, [[0.3, -0.2], [0.5, 1.4], [0.9, 2.0], [1.2, 1.0], [1.38, -0.2]]);
        g.fillStyle = ink(P2.shade(C.clay, 0.08)); blob(g, [[-0.5, 3.0], [-0.3, 4.2], [0.1, 4.7], [0.36, 3.9], [0.2, 3.0]]);
        g.fillStyle = ink(C.umber, 'print'); for (const [x, y] of Hs) D2.ell(g, x * (1 - y / 6), y, 0.1, 0.14);
      }, 3.7, 5.3, 'termite mound');
    },
    // an umbrella acacia for the far rows: a forked trunk, a flat crown in two greens
    acacia({ h = rr(7.5, 9.5), w = rr(8.5, 11) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.12, h * 0.34], [-0.15, h * 0.62]], 0.8, 0.5);
        ribbon(g, [[-0.15, h * 0.58], [-w * 0.14, h * 0.74], [-w * 0.3, h * 0.84]], 0.46, 0.26); ribbon(g, [[-0.15, h * 0.58], [w * 0.1, h * 0.74], [w * 0.27, h * 0.85]], 0.46, 0.26);
        g.fillStyle = ink(C.acaciaDeep); blob(g, [[-w / 2, h * 0.8], [-w * 0.42, h * 0.9], [-w * 0.16, h * 0.97], [w * 0.12, h], [w * 0.4, h * 0.93], [w / 2, h * 0.82], [w * 0.3, h * 0.77], [0, h * 0.79], [-w * 0.3, h * 0.76]]);
        g.fillStyle = ink(C.acacia); blob(g, [[-w * 0.4, h * 0.87], [-w * 0.16, h * 0.945], [w * 0.12, h * 0.975], [w * 0.36, h * 0.905], [w * 0.1, h * 0.865], [-w * 0.16, h * 0.85]]);
        g.fillStyle = ink(C.leaf); blob(g, [[-w * 0.2, h * 0.92], [0, h * 0.955], [w * 0.2, h * 0.93], [0, h * 0.905]]);
      }, w + 0.8, h + 0.4, 'acacia');
    },
    // a baobab: a bottle trunk, stubby limbs, small leaf puffs
    baobab({ h = rr(8.5, 10) } = {}) {
      const col = '#b08c70', L = [[-2.6, 0.9, -0.5], [-1.2, 1.06, -0.2], [0.3, 1.1, 0.1], [1.7, 1.02, 0.35], [2.9, 0.86, 0.6]];
      return piece((g, ink) => {
        g.fillStyle = ink(col); blob(g, [[-1.7, -0.2], [-1.5, h * 0.3], [-1.05, h * 0.62], [-0.8, h * 0.74], [0.85, h * 0.74], [1.1, h * 0.6], [1.55, h * 0.3], [1.75, -0.2]]);
        for (const [x, k, b] of L) ribbon(g, [[b * 1.2, h * 0.68], [x * 0.6, h * 0.82], [x, h * k]], 0.62, 0.3);
        g.fillStyle = ink(P2.shade(col, 0.1)); blob(g, [[-1.2, 0.2], [-1.0, h * 0.3], [-0.6, h * 0.56], [-0.2, h * 0.3], [-0.4, 0.2]]);
        g.fillStyle = ink(C.acaciaDeep); for (const [x, k] of L) D2.ell(g, x * 1.06, h * k + 0.36, 0.95, 0.6);
        g.fillStyle = ink(C.acacia); for (const [x, k] of L) D2.ell(g, x * 1.06 - 0.15, h * k + 0.5, 0.56, 0.32);
      }, 8.6, h * 1.2 + 0.4, 'baobab');
    },
    // the mouse's forest: a daisy as tall as a parasol
    parasol({ h = rr(2.6, 3.3), petal = C.cream } = {}) {
      const b = rr(-0.4, 0.4), t = R() * 6.28, r = rr(0.52, 0.62);
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); ribbon(g, [[0, -0.05], [b * 0.35, h * 0.5], [b, h]], 0.17, 0.14);
        g.fillStyle = ink(C.olive); P2.fillLeaf(g, b * 0.12, h * 0.2, 0.95, 0.5, 0.26); P2.fillLeaf(g, b * 0.2, h * 0.36, 0.85, 2.5, 0.26);
        g.fillStyle = ink(petal); for (let k = 0; k < 11; k++) P2.fillLeaf(g, b, h + 0.06, r, t + k * 2 * Math.PI / 11, 0.3);
        g.fillStyle = ink(C.gold); D2.ell(g, b, h + 0.06, r * 0.36, r * 0.34);
        g.fillStyle = ink(P2.shade(C.gold, -0.2), 'print'); for (let k = 0; k < 5; k++) D2.ell(g, b + Math.cos(k * 1.3) * r * 0.16, h + 0.06 + Math.sin(k * 1.3) * r * 0.16, 0.03, 0.03);
      }, 2.6, h + 0.95, 'tall daisy', { depth: 0.8 });
    },
    // clover: a low mound, leaflets in threes sitting on it (no stems to speak of: nothing thin, no gaps)
    clover({ n = 3 + Math.floor(R() * 2) } = {}) {
      const S = Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.46 + rr(-0.07, 0.07), h: rr(0.42, 0.78), t: rr(-0.3, 0.3) })).sort((a, b) => b.h - a.h);
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(C.moss, -0.1)); blob(g, [[-n * 0.27 - 0.2, 0], [-n * 0.22, 0.26], [0, 0.4], [n * 0.22, 0.26], [n * 0.27 + 0.2, 0]]);
        for (const s of S) { g.fillStyle = ink(C.moss); ribbon(g, [[s.x * 0.7, 0.1], [s.x, s.h]], 0.2, 0.16); }
        for (const s of S) { g.fillStyle = ink(C.leaf); for (let k = 0; k < 3; k++) { const a = s.t + Math.PI / 2 + (k - 1) * 2.1; D2.ell(g, s.x + Math.cos(a) * 0.17, s.h + Math.sin(a) * 0.17, 0.2, 0.17, a); } }
        for (const s of S) { g.fillStyle = ink(P2.shade(C.leaf, 0.2), 'print'); D2.ell(g, s.x, s.h, 0.07, 0.07); }
      }, n * 0.5 + 1.4, 1.5, 'clover', { depth: 0.6, gap: P2.shade(C.moss, -0.3) });
    },
    // a dandelion clock: a cream ball of seeds on a stem
    clock({ h = rr(2.6, 3.1) } = {}) {
      const b = rr(-0.3, 0.3);
      return piece((g, ink) => {
        g.fillStyle = ink(C.sage); ribbon(g, [[0, -0.05], [b * 0.4, h * 0.5], [b, h]], 0.15, 0.12);
        g.fillStyle = ink(C.olive); P2.fillLeaf(g, 0, 0.1, 1.0, 0.45, 0.2); P2.fillLeaf(g, 0, 0.1, 0.9, 2.6, 0.2);
        g.fillStyle = ink(C.cream); for (let k = 0; k < 14; k++) P2.fillLeaf(g, b, h + 0.05, 0.6, k * 2 * Math.PI / 14, 0.2);
        g.fillStyle = ink(C.washDeep); D2.ell(g, b, h + 0.05, 0.16, 0.16);
      }, 2.6, h + 0.9, 'dandelion clock', { depth: 0.6 });
    },
    // a far hill: one sail of a nested stack
    hill(k, w = 46) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 5, h: 7.5 - k * 1.5, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 16; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.5, 1.1, 0.34); D2.rect(g, x - 0.07, y, 0.14, 0.5); } }, P2.shade(col, -0.2), { depth: 0.5 });   // far acacias, as marks
      P.marks('tick', { color: P2.shade(col, -0.25), alpha: 0.35, size: 0.045, density: 0.5, angle: 1.3, width: 1.4 });
      P.innerShade('#4a3418', { alpha: 0.22, blurPx: 10 });
    }]; },
  };

  // ---- the page ------------------------------------------------------------------------------------------------------------
  const LANE = P2.pathLine([[-10.6, 8.3], [-8.6, 7.2], [-6.2, 7.3], [-3.6, 6.7], [-1.2, 6.9], [1.0, 6.2], [2.9, 5.5], [4.6, 5.3]], { step: 0.4 });
  const TRACK = P2.pathLine([[9.5, 2.8], [13, -1.5], [15.5, -7], [15, -13], [18, -20], [22, -30]], { step: 0.6 });   // the animals' track going on, printed
  const patchPts = (() => { const out = []; for (let i = 0; i < 44; i++) { const a = i / 44 * Math.PI * 2, w = 1 + 0.08 * Math.sin(a * 3 + 0.6) + 0.06 * Math.sin(a * 5 + 2) + 0.04 * Math.sin(a * 9); out.push([1.3 + Math.cos(a) * 8.6 * w, 0.9 + Math.sin(a) * 7.0 * w]); } return out; })();
  const inPoly = (x, z, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(TRACK.pts, (u) => 1.5 - u * 0.5), P2.rgba(C.sand, 0.9));                                 // the track beyond the clearing
    line(TRACK.pts, 0.7, P2.rgba('#fbf2da', 0.4));
    for (let k = 0; k < 2600; k++) {                                                                      // grit and pebbles, everywhere
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.09) * ppu;
      g.fillStyle = rnd() < 0.55 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.5) : P2.rgba('#fff6e0', 0.65);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => {                                                                                    // dry grass ticks gathered in drifts
      const n = 3 + Math.floor(rnd() * 3);
      for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.strawDeep : rnd() < 0.5 ? C.olive : '#b79a52', 0.7); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 9; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); }
    }, { n: 14000, inside: 0.6, outside: 0.02 });
  }, { ppu: 26, seed: 31 });
  // the clearing and the track through the grass: flat layers of paler paper on the page (the page prints at ~40 px a
  // unit; these print at 90-120, because the lens rides close over them)
  const flat = (poly, paint, ppu, name) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint: (P) => { paint(P); P.rim({ width: 0.045, color: '#fbf5e2', dark: P2.shade(C.sandDeep, -0.16), darkWidth: 0.011 }); }, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77, folds: [], contact: null, back: false, tone: 0 });   // a sheet laid on the page: its cut edge stays quiet
    m.rotation.x = -Math.PI / 2; m.position.y = PATCH_Y - 0.02; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const sandPaint = (grit) => (P) => {
    const { box, r, g } = P;
    P.gradient(P2.shade(C.sand, -0.03), P2.shade(C.sand, 0.02), 0.6);
    P.draw(() => {
      for (let i = 0; i < 26; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, rad = 1 + r() * 2.4, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, P2.rgba(r() < 0.5 ? C.sandDeep : '#fbf4de', 0.34)); gr.addColorStop(1, P2.rgba(C.sand, 0)); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); }
      for (let i = 0; i < box.w * box.h * grit; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, s = 0.018 + r() * 0.04; g.fillStyle = r() < 0.55 ? P2.rgba(P2.shade(C.sandDeep, -0.22), 0.55) : P2.rgba('#fffaf0', 0.8); g.beginPath(); g.ellipse(x, y, s * 1.3, s, r() * 3, 0, 7); g.fill(); }
      g.lineCap = 'round';
      for (let i = 0; i < box.w * box.h * 0.5; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, a = r() * 6.28, l = 0.1 + r() * 0.2; g.strokeStyle = P2.rgba(r() < 0.5 ? C.strawDeep : '#b89a58', 0.5); g.lineWidth = 0.022; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    });
    P.layer((gg) => { for (let i = 0; i < box.w * box.h * 0.035; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; D2.ell(gg, x, y, 0.06 + r() * 0.08, 0.045 + r() * 0.05, r() * 3); } }, '#d9cbb0', { depth: 0.25, shade: 0.4 });   // a few pale pebbles, as cut dots
    P.innerShade('#6a4a20', { alpha: 0.16, blurPx: 12 });
  };
  const lanePoly = (() => { const L = [], Rt = [], p = LANE.pts; p.forEach(([x, z], i) => { const [ax, az] = p[Math.max(0, i - 1)], [bx, bz] = p[Math.min(p.length - 1, i + 1)], tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1, w = 1.05 + 0.25 * Math.sin(i * 0.5) + (i > p.length - 6 ? 0.5 : 0); L.push([x - tz / n * w, z + tx / n * w]); Rt.push([x + tz / n * w, z - tx / n * w]); }); return [...L, ...Rt.reverse()]; })();
  flat(patchPts, sandPaint(5), 92, 'sand clearing');
  const lane = flat(lanePoly, sandPaint(7), 120, 'track'); lane.position.y += 0.002;

  // ---- placement -------------------------------------------------------------------------------------------------------------
  // where nothing may stand: [x, z, r] or a capsule [x0, z0, x1, z1, r]
  const dSeg = (x, z, x0, z0, x1, z1) => { const vx = x1 - x0, vz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * vx + (z - z0) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(x - x0 - vx * t, z - z0 - vz * t); };
  const clearOf = (list) => (x, z, m = 0) => list.every((k) => (k.length === 3 ? Math.hypot(x - k[0], z - k[1]) > k[2] + m : dSeg(x, z, k[0], k[1], k[2], k[3]) > k[4] + m));
  // the lion's place: the body, the head and paws, the tail's sweep; then the cast's stages
  lion.group.updateMatrixWorld(true);
  const W = (lx, lz) => { const v = lion.group.localToWorld(new THREE.Vector3(lx, 0, lz)); return [v.x, v.z]; };
  const LION = [[...W(0, -3.6), ...W(0, 2.4), 2.5], [...W(0, 3), ...W(0, 6.4), 2.9], [...W(0.6, -5.6), 1.9]];
  const TREE = [-10.2, 6.4];
  const STAGE = [[...W(-3.4, 6.5), 3.2], [...W(2.6, 7.2), 2.8], [TREE[0], TREE[1], 1.7]];          // before the near paw; beside the far paw (the dialogue); the trunk
  const GRASS = []; for (let i = 0; i < LANE.pts.length - 1; i += 2) GRASS.push([...LANE.pts[i], ...LANE.pts[Math.min(LANE.pts.length - 1, i + 2)], 4.6]);   // the thicket's own ground
  const offLion = clearOf(LION), free = clearOf([...LION, ...STAGE, ...GRASS]);
  /** How far a card at (x, z) can fold back (cards lie back, away from the lens) before it meets the lion: a piece
   *  taller than this would lie in him while the set is flat and sweep through him as it rises. */
  const roomBehind = (x, z, h) => { for (let d = 0; d <= h + 0.3; d += 0.2) if (!offLion(x, z - d, 0.15)) return Math.max(0, d - 0.3); return h + 0.3; };
  const LOW = (x, z) => z > 7.2 && x > -15 && x < 14;       // the lens's corridor in front of the stage: low things only
  // The printed cut edge (a pale lip on the lit edges, harness default 0.08 world units) is sized for the follow distance:
  // the macro shots in the grass come so close that 0.08 prints a wide cream band round every blade and a pale blob in
  // every notch, which reads as a sticker rim (user rule: no white rims). `edge` sets it per set: thinner on the
  // savanna, thinnest in the grass the mouse walks through.
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => {
    const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind, h = P2.bbox(pts).h * (o.scale ?? 1), room = roomBehind(x, z, h);
    if (room < h) { if (room < 0.7) return null; o = { ...o, scale: (o.scale ?? 1) * room / h }; }
    return H.popup(pts, paint, { x, z, sway: 0.45, edge: EDGE, ...o });
  };
  const RANK = ['acacia', 'baobab', 'termite', 'shrub', 'tall', 'aloe', 'poker', 'rock', 'tuft', 'lavender', 'daisies', 'pebble'];
  const SWAY = { acacia: 0.12, baobab: 0.05, termite: 0, rock: 0, pebble: 0, shrub: 0.3, tall: 0.75, tuft: 0.6, aloe: 0.2, poker: 0.5, daisies: 0.45, lavender: 0.45 };
  const CROSS = { acacia: true, baobab: true, aloe: true, termite: 'half' };
  const SHORT = { tall: 'tuft', shrub: 'rock', poker: 'daisies', aloe: 'lavender', termite: 'rock', acacia: 'tuft', baobab: 'rock' };
  /** A group: 4-8 DIFFERENT pieces tight together, the biggest at the back. */
  const group = (x, z, kinds, size = 1) => {
    kinds = kinds.split(' ').sort((a, b) => RANK.indexOf(a) - RANK.indexOf(b));
    clusterLayout(x, z, { n: kinds.length, size: size * 5.2, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
      if (!free(c.x, c.z, 0.3)) return;
      const low = LOW(c.x, c.z), kind = low ? (SHORT[kinds[i]] || kinds[i]) : kinds[i], big = kind === 'acacia' || kind === 'baobab';
      put(kind, c.x, c.z, { scale: big ? size : Math.min(low ? 0.85 : 9, c.scale * size), sway: SWAY[kind], cross: CROSS[kind] || false });
    });
  };

  // ---- the savanna (stands from the opening on) --------------------------------------------------------------------------------
  let tree = null;
  stage.build('savanna', () => {
    EDGE = 0.05;
    // the acacia: a trunk and limbs slotted crosswise, a flat crown of three die-cut plates; its shade lies on the lion
    {
      const node = new THREE.Group(), o = { ...H.cardOpts(TREE[0], TREE[1], 1, null, 1.5), effects: 1 };
      const tp = piece((g, ink) => {
        g.fillStyle = ink(C.bark);
        ribbon(g, [[0, -0.1], [0.16, 2.6], [-0.1, 5.2], [0.2, 7.4]], 1.5, 0.8);
        ribbon(g, [[-0.1, 5.0], [-1.6, 6.8], [-3.5, 8.3], [-5.0, 9.2]], 0.82, 0.36); ribbon(g, [[0.1, 5.6], [1.5, 7.2], [3.1, 8.5], [4.4, 9.3]], 0.76, 0.34);
        ribbon(g, [[0.2, 7.2], [0.0, 8.4], [-0.9, 9.4]], 0.6, 0.32); ribbon(g, [[0.2, 7.3], [1.0, 8.5], [1.5, 9.5]], 0.52, 0.3);
        g.fillStyle = ink(C.barkLit); ribbon(g, [[-0.28, 0.3], [-0.12, 2.6], [-0.36, 5.0]], 0.36, 0.2);
        g.fillStyle = ink(P2.shade(C.bark, -0.2)); ribbon(g, [[0.36, 0.3], [0.5, 2.4], [0.28, 4.6]], 0.26, 0.14);
        g.fillStyle = ink(C.umber, 'print'); for (const [x, y] of [[-0.05, 1.2], [0.12, 3.3], [-0.2, 6.1], [0.05, 4.4]]) D2.ell(g, x, y, 0.1, 0.2);
      }, 11.4, 9.9, 'acacia trunk', { depth: 1.2 });
      const trunk = crossCard(tp[0], { ...o, paint: tp[1] }); node.add(trunk);
      const plates = [[-0.5, 9.55, -1.2, 5.6, 4.6, C.acaciaDeep], [0.9, 10.35, -1.5, 4.5, 3.6, C.acacia], [-0.9, 11.05, -0.6, 3.1, 2.5, C.leaf]].map(([cx, cy, cz, rx, rz, col], i) => {
        const pts = P2.shape.radial(R, { rx, ry: rz, lobes: 9 - i, depth: 0.2, wobble: 0.07 });
        const holes = Array.from({ length: i === 2 ? 0 : 4 - i }, (_, k) => { const a = k * 1.9 + i, d = 0.42 + 0.16 * (k % 2), hx = Math.cos(a) * rx * d, hy = Math.sin(a) * rz * d, hr = 0.55 + 0.25 * ((k + i) % 3); return P2.shape.radial(R, { cx: hx, cy: hy, rx: hr * 1.3, ry: hr, lobes: 5, depth: 0.2, n: 28 }); });
        const top = (P) => {
          const { box, r } = P;
          P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.06), 0.8);
          const leaves = (n, L, tint, depth) => P.layer((g) => { for (let q = 0; q < n; q++) { const a = q / n * 6.28 + r() * 0.5, d = 0.2 + 0.62 * Math.sqrt(r()); P2.fillLeaf(g, Math.cos(a) * rx * d, Math.sin(a) * rz * d, L * (0.85 + r() * 0.3), a + (r() - 0.5) * 1.2, 0.36); } }, tint, { depth });
          leaves(13 - i * 2, 1.9 - i * 0.2, P2.shade(col, 0.16), 0.9);            // big, countable leaves: a lighter and a darker green
          leaves(8 - i, 1.5 - i * 0.2, P2.shade(col, -0.17), 0.7);
          P.layer((g) => { for (let q = 0; q < 9 - i * 2; q++) { const a = r() * 6.28, d = 0.25 + 0.6 * r(); D2.ell(g, Math.cos(a) * rx * d, Math.sin(a) * rz * d, 0.2, 0.2); } }, C.gold, { depth: 0.5 });   // the acacia's yellow puffs
          P.innerShade('#2e2a10', { alpha: 0.3, blurPx: 10 });
        };
        const under = (P) => { P.fill(P2.shade(col, -0.3)); P.marks('leaf', { color: P2.shade(col, -0.45), alpha: 0.5, size: 0.07 }); };
        const m = makeCard(pts, { ...o, paint: top, holes, folds: [], contact: null, back: under, seed: 900 + i }); m.name = `acacia crown ${i}`;
        m.position.set(cx, cy, cz); m.userData.cz = cz; m.userData.fz = 0.12 + 0.1 * i; node.add(m); return m;
      });
      node.userData.follow = (p) => {                        // folded, the crown lies in the trunk's plane (never under the page)
        trunk.userData.follow?.(p); const k = Math.min(1, Math.max(0, p));
        for (const m of plates) { m.rotation.x = -Math.PI / 2 * k; m.position.z = m.userData.fz + (m.userData.cz - m.userData.fz) * k; }
      };
      node.userData.follow(1);
      tree = H.popup(null, null, { node, height: 11.5, x: TREE[0], z: TREE[1], yaw: 0.22, sway: 0.1 });
    }
    // groups around the clearing (clear of the lion and the stage), then the middle and far rows
    group(-12.5, -2.5, 'shrub tall rock tuft daisies pebble', 1.0);
    group(-7.4, -6.4, 'shrub aloe tuft rock lavender', 0.95);
    group(-1.2, -8.2, 'termite tall tuft poker pebble', 1.0);
    group(4.2, -7.2, 'shrub rock tuft daisies tall', 0.9);
    group(9.8, -4.6, 'termite shrub tuft aloe rock pebble', 1.0);
    group(12.6, 1.2, 'shrub tall tuft lavender rock', 0.9);
    group(11.2, 6.6, 'rock tuft daisies pebble tuft', 0.8);
    group(-13.8, 3.2, 'tall shrub tuft poker pebble', 0.9);
    group(-16.5, 9.5, 'shrub tall tuft rock', 1.0);
    group(6.4, 10.2, 'tuft pebble daisies tuft', 0.75);
    group(15.5, 10.5, 'shrub tall tuft rock poker', 1.0);
    group(-3.5, 12.6, 'tall tuft rock tuft pebble', 0.9);
    group(1.8, 13.6, 'tuft tall pebble lavender', 0.85);
    group(10.5, 14.2, 'tall shrub tuft', 1.05);
    group(-11, 13.8, 'tall tuft shrub pebble', 1.05);
    group(-18.5, -8.5, 'acacia shrub tall tuft rock', 1.0);
    group(-9.5, -13.5, 'shrub tall tuft rock aloe poker', 1.05);
    group(1.5, -14.5, 'acacia tuft shrub rock tall', 1.0);
    group(9.5, -12.2, 'shrub tall tuft lavender pebble', 1.0);
    group(17.5, -6.5, 'tall shrub tuft rock daisies', 1.0);
    group(19.5, -15.5, 'baobab shrub tall tuft rock', 1.0);
    group(-20.5, -17.5, 'shrub tall rock tuft', 1.1);
    group(-4.5, -21.5, 'shrub tall tuft rock termite', 1.15);
    group(8.5, -22.5, 'acacia shrub tuft tall', 1.1);
    group(-14.5, -25.5, 'acacia tall shrub tuft', 1.15);
    group(22.5, 3.5, 'shrub tall tuft rock', 1.05);
    group(-22.5, 2.5, 'shrub tall tuft rock aloe', 1.05);
    group(24.5, -24.5, 'acacia shrub tall', 1.2);
    group(-25.5, -11.5, 'tall shrub rock tuft', 1.1);
    group(27, -8, 'shrub tall tuft', 1.1);
    // low fillers between the groups: tufts and pebbles in drifts, never on the clearing
    for (let i = 0; i < 120; i++) {
      const x = rr(-28, 30), z = rr(-27, 16.5);
      if (!free(x, z, 0.6) || inPoly(x, z, patchPts)) continue;
      const k = R(), low = LOW(x, z), kind = k < 0.55 ? 'tuft' : k < 0.75 ? 'pebble' : k < 0.88 ? 'daisies' : low ? 'lavender' : 'tall';
      put(kind, x, z, { scale: low ? rr(0.55, 0.8) : rr(0.6, 0.95), sway: SWAY[kind], res: 0.8 });
    }
    // a few pebbles on the clearing's rim (nothing tall where the cast plays)
    for (const [x, z] of [[-5.6, 3.2], [7.9, -2.6], [9.2, 5.6], [-2.4, -5.3], [9.6, 1.4]]) if (free(x, z, -0.6)) put('pebble', x, z, { scale: 0.8, sway: 0 });
    // the far hills: nested sails, each nearer one lower and warmer; they close the top of the low shots
    H.stack(-4, -40, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 64); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.6 });
    H.stack(34, -36, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 44); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.2, res: 0.6 });
    H.stack(-40, -33, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 44); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: 0.25, res: 0.6 });
  });

  // ---- the grass beside the tree: the mouse's forest (rises when the tale goes there) -----------------------------------------
  const laneAt = (u) => { const p = LANE.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  stage.build('grass', () => {
    EDGE = 0.025;
    const lush = [C.olive, C.moss, C.leaf], dry = [C.sage, C.olive, C.straw];
    const grass = (x, z, hWant, o = {}) => {                   // tall grass as high as the room behind it allows; low plants where there is none
      const room = roomBehind(x, z, hWant * 1.16 + 1.2);
      if (room < 1.5) return put(R() < 0.6 ? 'clover' : 'pebble', x, z, { scale: rr(0.8, 1.0), sway: 0.3, res: 2 });
      const h = Math.min(hWant, (room - 0.9) / 1.16);
      return put(K.tall({ h, n: 5 + Math.floor(R() * 3), cols: R() < 0.7 ? lush : dry, heads: R() < 0.55 ? 2 : 0, w: rr(1.5, 2.1) * Math.min(1, h / 3) }), x, z, { sway: 0.8, res: 1.9, ...o });
    };
    // behind the track (toward the lion): the tall wall of the forest; in front of it: lower, sparser, with gaps to see through
    for (let i = 0; i < 26; i++) {
      const u = 0.04 + 0.8 * i / 25, [lx, lz] = laneAt(u), back = i % 2 === 0, off = back ? -rr(1.55, 3.0) : rr(1.9, 3.2), x = lx + rr(-0.35, 0.35), z = lz + off;
      if (!back && (i % 4 !== 1 || (u > 0.1 && u < 0.34))) { put(R() < 0.5 ? 'clover' : 'pebble', x, z, { scale: rr(0.8, 1.1), sway: 0.3, res: 2 }); continue; }   // (she stops at u = 0.2)
      const k = R();
      if (k < 0.62) grass(x, z, back ? rr(3.6, 4.7) : rr(1.5, 1.9), { cross: back && R() < 0.5 });
      else if (k < 0.82) put(K.parasol({ petal: R() < 0.7 ? C.cream : '#f6d7dc', h: back ? rr(2.8, 3.4) : rr(1.6, 1.9) }), x, z, { sway: 0.7, res: 2.2 });
      else if (k < 0.92) put('clock', x, z, { sway: 0.7, res: 2.2 });
      else put(K.tuft({ w: 2.2, h: back ? 2.4 : 1.5, cols: lush }), x, z, { sway: 0.6, res: 1.8 });
    }
    // a second, taller row further back, and the thick foot of the tree
    for (let i = 0; i < 9; i++) { const [lx, lz] = laneAt(0.05 + 0.62 * i / 8); grass(lx + rr(-0.5, 0.5), lz - rr(3.3, 4.2), rr(4.2, 5.2), { res: 1.5 }); }
    for (const [dx, dz, kind] of [[1.9, 0.9, 'tall'], [-1.7, 1.2, 'tall'], [1.4, -1.6, 'parasol'], [-2.2, -0.6, 'clover'], [2.6, -0.4, 'clover'], [0.5, 2.6, 'pebble']]) {
      if (kind === 'tall') grass(TREE[0] + dx, TREE[1] + dz, rr(3.2, 4.2)); else put(kind, TREE[0] + dx, TREE[1] + dz, { sway: 0.7, res: 1.9 });
    }
    // small things at the track's edge, at the mouse's own height
    for (let i = 0; i < 12; i++) { const [lx, lz] = laneAt(0.06 + 0.76 * i / 11), sd = i % 2 ? 1 : -1; put(i % 3 === 0 ? 'pebble' : 'clover', lx + rr(-0.2, 0.2), lz + sd * rr(1.25, 1.5), { scale: rr(0.7, 1.0), sway: i % 3 ? 0.4 : 0, res: 2.2 }); }
  });

  // ---- the night (R06-R07) and the morning (R08): built after the savanna and the grass, so those are exactly as before ----
  // Where a new piece may stand: clear of every piece already standing, of the lion, and of the net lying open beside him.
  const taken = H.hinges.map((h) => [h.x, h.z]);
  const roomAt = (x, z, r) => taken.every(([hx, hz]) => Math.hypot(x - hx, z - hz) > r);
  const _l = new THREE.Vector3();
  const inNet = (x, z) => { lion.group.worldToLocal(_l.set(x, PATCH_Y, z)); return Math.abs(_l.x) > 2.2 && Math.abs(_l.x) < 6.9 && _l.z > -5.6 && _l.z < 2.4; };
  const near = (x0, z0, r, test) => { for (let k = 0; k < 30; k++) { const a = k * 2.4, d = 0.55 * Math.sqrt(k), x = x0 + Math.cos(a) * d, z = z0 + Math.sin(a) * d; if (test(x, z)) return [x, z]; } return null; };
  const N = { crown: '#46604c', crownDeep: '#2f4436', crownLit: '#66845e', trunk: '#5e4a3a', trunkLit: '#76604c', petal: '#f4efdc', eye: '#e6d08a' };
  // a night tree: a round, lobed crown in three greens on a forked trunk (a cross: two printed planes slotted at 90 deg)
  K.nightTree = ({ h = rr(7.2, 8.8), w = rr(4.8, 5.8) } = {}) => piece((g, ink) => {
    g.fillStyle = ink(N.trunk); ribbon(g, [[0, -0.1], [0.1, h * 0.3], [-0.05, h * 0.55]], 0.75, 0.45);
    ribbon(g, [[0, h * 0.42], [-w * 0.18, h * 0.6]], 0.36, 0.22); ribbon(g, [[0, h * 0.46], [w * 0.16, h * 0.64]], 0.34, 0.2);
    g.fillStyle = ink(N.trunkLit); ribbon(g, [[-0.2, 0.2], [-0.12, h * 0.3]], 0.22, 0.14);
    g.fillStyle = ink(N.crownDeep); blob(g, [[-w * 0.5, h * 0.62], [-w * 0.46, h * 0.8], [-w * 0.3, h * 0.95], [0, h], [w * 0.3, h * 0.95], [w * 0.48, h * 0.8], [w * 0.5, h * 0.62], [w * 0.3, h * 0.5], [0, h * 0.54], [-w * 0.3, h * 0.5]]);
    g.fillStyle = ink(N.crown); blob(g, [[-w * 0.4, h * 0.66], [-w * 0.34, h * 0.84], [-w * 0.12, h * 0.94], [w * 0.16, h * 0.92], [w * 0.36, h * 0.8], [w * 0.3, h * 0.64], [0, h * 0.6]]);
    g.fillStyle = ink(N.crownLit); for (const [x, y, r] of [[-0.24, 0.84, 0.12], [0.06, 0.9, 0.1], [0.2, 0.76, 0.11], [-0.1, 0.72, 0.1]]) D2.ell(g, x * w, y * h, r * w, r * w * 0.8);
  }, w + 0.8, h + 0.5, 'night tree', { gap: '#1e2a22', shade: '#1a2418' });

  stage.build('night_net', () => {
    EDGE = 0.05;
    // the forest edge: dark trees behind and beside the lion, each where there is room
    for (const [x0, z0] of [[-15.5, -5.0], [-9.5, -11.0], [-3.0, -12.5], [5.0, -11.5], [12.0, -8.5], [16.0, -0.5], [-18.5, 4.0], [17.5, 8.0]]) {
      const at = near(x0, z0, 3.0, (x, z) => roomAt(x, z, 3.0) && offLion(x, z, 2.8) && !inNet(x, z));
      if (!at) continue;
      put(K.nightTree(), at[0], at[1], { cross: true, sway: 0.08, res: 0.7 }); taken.push(at);
    }
    // pale moonflowers open round the clearing (never where the net will lie, never on the mouse's way in)
    for (const [x0, z0] of [[7.5, -1.0], [9.0, 4.2], [-6.8, -4.6], [3.8, -7.4], [-2.6, -7.8], [10.5, -3.6], [-9.2, 0.4], [6.4, 7.6]]) {
      const at = near(x0, z0, 1.6, (x, z) => roomAt(x, z, 1.7) && offLion(x, z, 0.6) && !inNet(x, z));
      if (!at) continue;
      put(K.daisies({ w: rr(1.8, 2.4), petal: N.petal, eye: N.eye }), at[0], at[1], { sway: 0.4, res: 1.2, scale: 0.9 }); taken.push(at);
    }
  });
  // the net: in the lion's own frame at his resting place; the tale shows it, springs it and opens it
  const net = buildNet(H);
  lion.group.updateMatrixWorld(true);
  net.root.position.copy(lion.group.position); net.root.rotation.y = lion.group.rotation.y; net.root.visible = false;
  H.scene.add(net.root);

  // the morning: flowers wake round the clearing, outside the ring the lion runs
  stage.build('morning', () => {
    EDGE = 0.05;
    const MK = [() => K.poker({ h: rr(2.2, 2.7) }), () => K.daisies({ w: rr(2.0, 2.6), petal: C.coral, eye: C.gold }), () => K.daisies({ w: rr(2.0, 2.6) }), () => K.lavender({ w: rr(1.9, 2.4) })];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + 0.2, x0 = 1.3 + Math.cos(a) * 8.6 * 1.12, z0 = 0.9 + Math.sin(a) * 7.0 * 1.12;
      if (z0 > 9.5) continue;                                           // nothing tall in the lens's corridor
      const at = near(x0, z0, 1.6, (x, z) => roomAt(x, z, 1.8) && offLion(x, z, 0.3) && Math.hypot((x - 1.3) / 8.4, (z - 0.9) / 6.8) > 1.0);
      if (!at) continue;
      put(MK[i % MK.length](), at[0], at[1], { sway: 0.45, res: 1.1, scale: 0.85 }); taken.push(at);
    }
  });

  return { C, K, LANE, laneAt, TREE, tree, patchPts, inPatch: (x, z) => inPoly(x, z, patchPts), free, put, PATCH_Y, net };
}
