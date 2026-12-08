// 미운 아기 오리 / the world: one printed page holding four places at one scale, each a set that rises when the tale
// goes there. Every piece is drawn here; nothing is carried over from the kit's examples.
//   pond     (x ~ 0)   the duck pond: the nest on the near bank, reeds, rocks, the water as a laid sheet; the seasons
//                      re-dress it: 'summer', 'autumn', 'winter' (+ the snow sheet laid over the page, the pond frozen
//                      in it), 'spring' (trees, flowers, drifts and leaf piles rise and fold on their own hinges)
//   farm     (x ~ 30)  the farm yard: a barn and a hen house (solid folded volumes, closed all round), a fence, bales
//   marsh    (x ~ -32) reeds taller than the duckling, the swamp pool with lily pads
//   cabin    (x ~ 60)  grandma's room: plank walls on three sides, the stove (a solid iron box, a fire in its window),
//                      a rocking chair, a rug, a basket
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, boxFold, prismFold, clusterLayout, cloneMaterial } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2, sym } from '../../lib/actor.js';

export const C = {
  ground: '#b9cf86', meadow: '#a9c477', meadowDeep: '#93b166', meadowPale: '#c9da9a', bank: '#d9cfa0', bankDeep: '#c4b886', mud: '#9c8a62', mudDeep: '#7e6e4c',
  lagoon: '#2f7f96', turq: '#3fa7a2', aqua: '#86cfd2', swampW: '#3d6f6a', swampLit: '#5f8f7f',
  leaf: '#8cbf5a', leafDeep: '#5e8c5a', pine: '#3f6b4f', sage: '#a9c49a', reed: '#8aa45a', reedDeep: '#6a8446', cattail: '#7a5132', straw: '#e2c27a', strawDeep: '#c9a35a',
  bark: '#7c5a40', barkLit: '#9a7656', stone: '#b4ab9c', stoneDeep: '#8e8678', cream: '#fbf3dc', sun: '#f2c94e', pink: '#f2a7b5', candy: '#e8a0b8', magenta: '#c2397a', plum: '#7b4f8c', poppy: '#d9553f',
  tangerine: '#f28c28', persimmon: '#e8703a', bean: '#a93b32', marigold: '#f5b700', fawn: '#c98b5a',
  snow: '#f4f6fa', snowShade: '#cdd4e6', snowDeep: '#aab4d0', ice: '#cfe6f0', iceDeep: '#9cc6da',
  dirt: '#d8bf8c', dirtDeep: '#bfa070', barn: '#a93b32', barnDeep: '#86302a', trim: '#f6ecd8', roof: '#6e5a4c', roofDeep: '#584638', hay: '#e8c86a', fence: '#c9a77a',
  plank: '#b98a5c', plankDeep: '#9a6e46', plankLit: '#cfa274', iron: '#3c3936', ironLit: '#56524d', fire: '#f5a64b', fireHot: '#f7d77a', rug: '#b84a3c', rugB: '#e8c86a', wall: '#c99a68',
  hillA: '#bfd3b4', hillB: '#a9c0a4', hillC: '#97ad9c', hillD: '#d7cce8',
};
export const WATER_Y = 0.06;                                 // the pond and the swamp: the top of the laid water sheet
export const POND = { cx: 1, cz: -1.8, rx: 9.6, rz: 5.4 };
export const SWAMP = { cx: -35, cz: -4.5, rx: 6.4, rz: 3.4 };
export const FARM = [30, -2], CABIN = [60, -5], MARSH = [-30, 0];
export const NEST = [-6.6, 5.0];

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#2a3a14', gap = '#3a4a24', lip = 0.6, lipColor = '#eef0c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));
  const fan = (n, w, h, { spread = 0.75, lo = 0.6 } = {}) => Array.from({ length: n }, (_, i) => {
    const u = n === 1 ? 0.5 : i / (n - 1);
    return { u, x: (u - 0.5) * w * 0.5, L: h * (lo + (1 - lo) * Math.sin(u * Math.PI)) * rr(0.86, 1.08), bend: (u - 0.5) * w * spread + rr(-0.18, 0.18), k: R() };
  }).sort((a, b) => a.k - b.k);
  const crownBlob = (g, cx, cy, rx, ry, n = 9, j = 0.12) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, k = 1 + j * Math.sin(i * 2.7 + cx); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } blob(g, pts); };

  // ---- the pieces (each returns [outline, print]) --------------------------------------------------------------------------
  const K = {
    // reeds: long blades in a fan, brown cattail heads on a few
    reed({ w = 1.6, h = 3.2, n = 7, heads = 3, cols = [C.reed, C.reedDeep, C.sage], snow = false } = {}) {
      const B = fan(n, w, h, { spread: 0.6, lo: 0.7 }).map((b, i) => ({ ...b, wd: rr(0.16, 0.24), col: cols[i % cols.length], head: i < heads }));
      return piece((g, ink) => {
        for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd, b.head ? 0.5 : 0.85); }
        for (const b of B) if (b.head) { g.fillStyle = ink(C.cattail); ribbon(g, [[b.x + b.bend * 0.92, b.L * 0.86], [b.x + b.bend * 1.0, b.L * 1.02]], 0.2, 0.2); if (snow) { g.fillStyle = ink(C.snow); D2.ell(g, b.x + b.bend, b.L * 1.04, 0.13, 0.08); } }
        g.fillStyle = ink(P2.shade(cols[1], -0.08)); D2.ell(g, 0, 0.06, w * 0.3, 0.2);
      }, w * 1.6 + 0.8, h * 1.12 + 0.3, 'reeds', { depth: 0.55, lip: 0.28, lipColor: '#c9cf8e', gap: P2.shade(cols[1], -0.45) });
    },
    // a round tree: a trunk with two limbs, a crown of lobes in two or three tones; bare: limbs only; snow: white caps
    tree({ h = rr(6.5, 8), w = rr(5, 6.5), crown = [C.leafDeep, C.leaf, '#a6cf6e'], dots = null, bare = false, snow = false } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.3], [-0.05, h * 0.55]], 0.62, 0.36);
        ribbon(g, [[0, h * 0.42], [-w * 0.16, h * 0.6], [-w * 0.3, h * 0.72]], 0.3, 0.14); ribbon(g, [[0, h * 0.46], [w * 0.14, h * 0.62], [w * 0.28, h * 0.75]], 0.28, 0.12);
        g.fillStyle = ink(C.barkLit); ribbon(g, [[-0.16, 0.2], [-0.08, h * 0.3], [-0.2, h * 0.5]], 0.16, 0.08);
        if (bare) {
          g.fillStyle = ink(C.bark); for (const [x0, y0, x1, y1] of [[-w * 0.3, h * 0.72, -w * 0.42, h * 0.88], [-w * 0.2, h * 0.66, -w * 0.12, h * 0.9], [w * 0.28, h * 0.75, w * 0.4, h * 0.9], [w * 0.16, h * 0.68, w * 0.08, h * 0.92], [0, h * 0.55, 0.05, h * 0.95]]) ribbon(g, [[x0 * 0.6, y0 * 0.9], [x0, y0], [x1, y1]], 0.16, 0.06);
          if (snow) { g.fillStyle = ink(C.snow); for (const [x, y] of [[-w * 0.36, h * 0.8], [-w * 0.15, h * 0.8], [w * 0.34, h * 0.83], [w * 0.12, h * 0.82], [0.03, h * 0.78]]) D2.ell(g, x, y, 0.36, 0.13); }
          return;
        }
        g.fillStyle = ink(crown[0]); crownBlob(g, 0, h * 0.74, w * 0.5, h * 0.27, 11, 0.1);
        g.fillStyle = ink(crown[1]); crownBlob(g, -w * 0.12, h * 0.8, w * 0.34, h * 0.18, 9, 0.12); crownBlob(g, w * 0.22, h * 0.72, w * 0.22, h * 0.13, 8, 0.12);
        if (crown[2]) { g.fillStyle = ink(crown[2]); crownBlob(g, -w * 0.16, h * 0.86, w * 0.16, h * 0.07, 7, 0.12); }
        if (dots) { g.fillStyle = ink(dots[0], 'print'); for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 0.85; D2.ell(g, Math.cos(a) * w * 0.44 * d, h * 0.74 + Math.sin(a) * h * 0.23 * d, 0.16, 0.16); } if (dots[1]) { g.fillStyle = ink(dots[1], 'print'); for (let i = 0; i < 14; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 0.8; D2.ell(g, Math.cos(a) * w * 0.44 * d, h * 0.74 + Math.sin(a) * h * 0.23 * d, 0.1, 0.1); } } }
        if (snow) { g.fillStyle = ink(C.snow); crownBlob(g, -w * 0.05, h * 0.95, w * 0.38, h * 0.06, 8, 0.1); }
      }, w + 0.8, h + 0.3, 'tree', { depth: 1.0 });
    },
    // a bush: a lobed mound, lighter leaf clusters, berries or blossom
    bush({ w = rr(2.2, 3.2), col = pick([C.leafDeep, C.leaf, C.pine]), dots = null, snow = false } = {}) {
      const h = w * rr(0.55, 0.66);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 5 + Math.floor(R() * 2), depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 20; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.18 + r() * 0.75) * box.h; P2.fillLeaf(g, x, y, w * (0.1 + r() * 0.05), r() * 6.28, 0.34); } }, P2.shade(col, 0.16), { depth: 0.8 });
        if (dots) P.layer((g) => { for (let i = 0; i < 12; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.25 + r() * 0.6) * box.h, w * 0.035, w * 0.035); }, dots, { depth: 0.6 });
        if (snow) P.layer((g) => { blob(g, [[box.x0 + box.w * 0.1, box.y0 + box.h * 0.7], [box.x0 + box.w * 0.3, box.y0 + box.h * 1.0], [box.x0 + box.w * 0.7, box.y0 + box.h * 1.0], [box.x0 + box.w * 0.92, box.y0 + box.h * 0.66], [box.x0 + box.w * 0.5, box.y0 + box.h * 0.78]]); }, C.snow, { depth: 0.7 });
        P.innerShade('#22301a', { alpha: 0.3, blurPx: 9 });
      }];
    },
    rock({ w = rr(1.2, 2.2), col = pick([C.stone, C.stoneDeep]), snow = false } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.08, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        if (snow) P.layer((g) => blob(g, [[box.x0 + box.w * 0.15, box.y0 + box.h * 0.75], [box.x0 + box.w * 0.5, box.y0 + box.h * 1.02], [box.x0 + box.w * 0.85, box.y0 + box.h * 0.72], [box.x0 + box.w * 0.5, box.y0 + box.h * 0.82]]), C.snow, { depth: 0.6 });
        else P.marks('dab', { color: C.sage, alpha: 0.6, size: 0.07, density: 0.25 });
        P.innerShade('#3a3020', { alpha: 0.3, blurPx: 8 });
      }];
    },
    // flowers: a leaf mound, heads on short stems
    flowers({ w = rr(1.8, 2.6), petal = C.cream, eye = C.sun, n = 6 } = {}) {
      const F = Array.from({ length: n }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.15), r: rr(0.2, 0.28), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.leafDeep); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.45], [-w * 0.15, 0.66], [w * 0.14, 0.6], [w * 0.4, 0.48], [w * 0.5, 0]]);
        for (const f of F) for (const [c, k] of [[C.leaf, undefined], [P2.shade(C.leaf, -0.03), 'print']]) { g.fillStyle = ink(c, k); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.13, 0.11); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 7; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI * 2 / 7, 0.38); }
        for (const f of F) { g.fillStyle = ink(eye); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1.2, 1.8, 'flowers', { depth: 0.8, lip: 0.22, lipColor: '#cfd08a', gap: P2.shade(C.leafDeep, -0.4) });
    },
    // a snow drift: a soft white mound with lilac-blue shade
    drift({ w = rr(2.4, 4.0) } = {}) {
      const h = w * rr(0.32, 0.42);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 3, depth: 0.08 }), R), (P) => {
        const { box } = P;
        P.gradient(C.snowShade, C.snow, 0.5);
        P.layer((g) => blob(g, [[box.x0 + box.w * 0.1, box.y0], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.8], [box.x0 + box.w * 0.62, box.y0 + box.h * 0.92], [box.x0 + box.w * 0.9, box.y0]]), '#ffffff', { depth: 0.5 });
        P.innerShade('#5a6a9a', { alpha: 0.22, blurPx: 10 });
      }];
    },
    // a leaf pile: an orange mound of cut leaves
    leaves({ w = rr(1.6, 2.4) } = {}) {
      const h = w * 0.38;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.14 }), R), (P) => {
        const { box, r } = P;
        P.gradient(C.persimmon, C.tangerine, 0.3);
        P.layer((g) => { for (let i = 0; i < 18; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.9, 0.22, r() * 6.28, 0.4); }, C.marigold, { depth: 0.5 });
        P.layer((g) => { for (let i = 0; i < 10; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.8, 0.2, r() * 6.28, 0.4); }, C.bean, { depth: 0.5 });
        P.innerShade('#4a2010', { alpha: 0.25, blurPx: 8 });
      }];
    },
    // a far hill: one sail of a nested stack
    hill(k, w = 50, cols = [C.hillD, C.hillC, C.hillB, C.hillA]) { const col = cols[k]; return [P2.shape.hill(R, { w: w - k * 5, h: 7 - k * 1.4, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.6, 0.7, 0.8); D2.rect(g, x - 0.08, y, 0.16, 0.6); } }, P2.shade(col, -0.16), { depth: 0.5 });
      P.innerShade('#2a3a30', { alpha: 0.2, blurPx: 10 });
    }]; },
    // a fence: posts and two rails
    fence({ w = 6, h = 1.2 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.fence); D2.rect(g, -w / 2, h * 0.55, w, 0.16, 0.04); D2.rect(g, -w / 2, h * 0.2, w, 0.16, 0.04);
        g.fillStyle = ink(P2.shade(C.fence, -0.1)); for (let x = -w / 2 + 0.1; x <= w / 2; x += 1.2) blob(g, [[x - 0.12, 0], [x + 0.12, 0], [x + 0.12, h], [x, h + 0.14], [x - 0.12, h]]);
      }, w + 0.4, h + 0.3, 'fence', { depth: 0.6, gap: '#3a2a14' });
    },
    bale({ w = 1.6 } = {}) {
      return [P2.shape.mound(R, { w, h: w * 0.7, lobes: 2, depth: 0.02 }), (P) => { P.gradient(C.strawDeep, C.hay, 0.4); P.marks('tick', { color: C.strawDeep, alpha: 0.6, size: 0.08, density: 0.9, angle: 1.4, width: 1.4 }); P.layer((g) => { const { box } = P; D2.rect(g, box.x0, box.y0 + box.h * 0.45, box.w, 0.1); }, '#a8823a', { depth: 0.3 }); P.innerShade('#4a3010', { alpha: 0.25, blurPx: 8 }); }];
    },
  };

  // ---- the page --------------------------------------------------------------------------------------------------------------
  const ell = (cx, cz, rx, rz, n = 48, j = 0.06, ph = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, k = 1 + j * Math.sin(a * 3 + ph) + j * 0.6 * Math.sin(a * 5 + 1.3 + ph); return [cx + Math.cos(a) * rx * k, cz + Math.sin(a) * rz * k]; });
  const PATH = P2.pathLine([[-6, 8], [4, 9.5], [14, 7.5], [22, 3], [28, 1]], { step: 0.5 });
  const PATH2 = P2.pathLine([[-12, 7], [-18, 5], [-24, 3.5], [-29, 1.5]], { step: 0.5 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.meadow, C.meadowDeep, C.meadowPale, C.meadow]);
    torn(ell(POND.cx, POND.cz, POND.rx + 1.6, POND.rz + 1.3, 56, 0.05), P2.rgba(C.bank, 0.95));           // the pond's sandy bank
    torn(ell(SWAMP.cx, SWAMP.cz, SWAMP.rx + 2.4, SWAMP.rz + 1.8, 48, 0.08, 2), P2.rgba(C.mud, 0.9));       // the swamp's mud
    torn([[FARM[0] - 11, FARM[1] - 9], [FARM[0] + 11, FARM[1] - 9], [FARM[0] + 12, FARM[1] + 7], [FARM[0] - 12, FARM[1] + 7]], P2.rgba(C.dirt, 0.95));   // the yard
    torn([[CABIN[0] - 8.6, CABIN[1] - 7.6], [CABIN[0] + 8.6, CABIN[1] - 7.6], [CABIN[0] + 8.6, CABIN[1] + 7], [CABIN[0] - 8.6, CABIN[1] + 7]], P2.rgba(C.plank, 1), 'rgba(240,220,190,0.5)');   // the room's floor
    torn(bandOf(PATH.pts, () => 0.9), P2.rgba(C.bank, 0.85)); torn(bandOf(PATH2.pts, () => 0.7), P2.rgba(C.bankDeep, 0.6));
    // planks on the room's floor
    g.strokeStyle = P2.rgba(C.plankDeep, 0.8); g.lineWidth = 0.06 * ppu;
    for (let x = CABIN[0] - 8.4; x < CABIN[0] + 8.6; x += 1.1) { g.beginPath(); g.moveTo(X(x), Z(CABIN[1] - 7.5)); g.lineTo(X(x), Z(CABIN[1] + 6.9)); g.stroke(); }
    for (let k = 0; k < 2200; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu;
      if (Math.abs(x - CABIN[0]) < 8.8 && Math.abs(z - CABIN[1]) < 7.6) continue;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.meadowDeep, -0.2), 0.45) : P2.rgba('#f6f8e0', 0.5);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => {
      const n = 3 + Math.floor(rnd() * 3);
      for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.meadowDeep : rnd() < 0.5 ? C.leafDeep : '#c9d98a', 0.7); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 6); g.stroke(); }
    }, { n: 9000, inside: 0.5, outside: 0.02 });
  }, { ppu: 20, seed: 31 });

  // flat sheets laid on the page: the waters, the snow, the rug, the reflection
  const flat = (poly, paint, ppu, name, { y = WATER_Y - 0.02, rim = true, holes = null } = {}) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint: (P) => { paint(P); if (rim) P.rim({ width: 0.05, color: '#f2f6ee', dark: '#28504a', darkWidth: 0.012 }); }, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77 + Math.round(ppu), folds: [], contact: null, back: false, tone: 0, holes });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; m.receiveShadow = true; H.scene.add(m); return m;
  };
  const waterPaint = (deep, mid, lit, pads = 9) => (P) => {
    const { box, r, g } = P;
    P.gradient(deep, mid, 0.5);
    P.layer((gg) => { const cx = box.x0 + box.w / 2, cy = box.y0 + box.h / 2; for (let i = 0; i < 3; i++) { const k = 0.8 - i * 0.22; D2.ell(gg, cx + (i - 1) * 0.4, cy - i * 0.25, box.w * 0.5 * k, box.h * 0.5 * k); } }, mid, { depth: 0.4 });
    P.draw(() => { g.lineCap = 'round'; for (let i = 0; i < box.w * box.h * 0.5; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, l = 0.3 + r() * 0.8; g.strokeStyle = P2.rgba(lit, 0.55); g.lineWidth = 0.05; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + l / 2, y + 0.06, x + l, y); g.stroke(); } });
    P.layer((gg) => { for (let i = 0; i < pads; i++) { const a = r() * 6.28, d = 0.55 + 0.35 * r(), x = box.x0 + box.w / 2 + Math.cos(a) * box.w * 0.45 * d, y = box.y0 + box.h / 2 + Math.sin(a) * box.h * 0.45 * d, rad = 0.35 + r() * 0.3; gg.beginPath(); gg.moveTo(x, y); gg.arc(x, y, rad, a + 0.3, a + 0.3 + Math.PI * 1.8); gg.closePath(); gg.fill(); } }, C.leaf, { depth: 0.6 });
    P.innerShade('#0a2a30', { alpha: 0.3, blurPx: 14 });
  };
  const pondWater = flat(ell(POND.cx, POND.cz, POND.rx, POND.rz, 56, 0.05), waterPaint(C.lagoon, C.turq, C.aqua, 11), 44, 'pond water');
  const swampWater = flat(ell(SWAMP.cx, SWAMP.cz, SWAMP.rx, SWAMP.rz, 48, 0.08, 2), waterPaint('#2c524e', C.swampW, C.swampLit, 9), 40, 'swamp water');
  // the snow sheet (laid over the pond's page for the winter; the pond frozen in it)
  const snowPoly = ell(POND.cx + 0.5, POND.cz + 2.2, 17.5, 11.5, 64, 0.04, 1);
  const snow = flat(snowPoly, (P) => {
    const { box, r, g } = P;
    P.gradient(C.snowShade, C.snow, 0.7);
    P.draw(() => { for (let i = 0; i < 40; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, rad = 0.8 + r() * 2.2, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, P2.rgba(r() < 0.5 ? C.snowShade : '#ffffff', 0.45)); gr.addColorStop(1, P2.rgba(C.snow, 0)); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); } });
    // the frozen pond (sheet coordinates: x, -z)
    P.layer((gg) => { const pts = ell(POND.cx, -POND.cz, POND.rx * 1.02, POND.rz * 1.02, 56, 0.05); gg.beginPath(); pts.forEach(([x, y], i) => (i ? gg.lineTo(x, y) : gg.moveTo(x, y))); gg.closePath(); gg.fill(); }, C.ice, { depth: 0.5, shade: 0.5 });
    P.draw(() => { g.lineCap = 'round'; for (let i = 0; i < 38; i++) { const a = r() * 6.28, d = r() * 0.85, x = POND.cx + Math.cos(a) * POND.rx * d, y = -POND.cz + Math.sin(a) * POND.rz * d, l = 0.6 + r() * 1.6; g.strokeStyle = P2.rgba('#ffffff', 0.75); g.lineWidth = 0.07; g.beginPath(); g.moveTo(x, y); g.lineTo(x + l, y + (r() - 0.5) * 0.3); g.stroke(); g.strokeStyle = P2.rgba(C.iceDeep, 0.6); g.lineWidth = 0.035; g.beginPath(); g.moveTo(x + 0.2, y - 0.12); g.lineTo(x + l * 0.7, y - 0.1 + (r() - 0.5) * 0.3); g.stroke(); } });
    P.innerShade('#4a5a8a', { alpha: 0.16, blurPx: 16 });
  }, 30, 'snow sheet', { y: WATER_Y + 0.012, rim: false });
  snow.visible = false;
  // the swan's face in the water (R10): the white bird cut out of paper and laid on the water, upside down (head toward
  // the lens, body under the swan), ripple lines printed across it in the water's colour
  const reflection = (() => {
    const [pts, paint] = piece((g, ink) => {
      g.fillStyle = ink('#eef4f1');
      D2.ell(g, 0, 2.15, 0.98, 0.44);                                                       // the body, under the swan
      ribbon(g, [[0.12, 1.85], [0.42, 1.25], [0.2, 0.7], [-0.02, 0.42]], (u) => 0.26 - 0.08 * u);   // the long neck
      D2.ell(g, -0.04, 0.3, 0.25, 0.21);                                                     // the head
      g.fillStyle = ink('#e7955a'); D2.ell(g, -0.12, 0.08, 0.08, 0.12);
      g.fillStyle = ink('#2b2420', 'print'); D2.ell(g, -0.16, 0.34, 0.035, 0.035);
      g.strokeStyle = ink(C.aqua, 'print'); g.lineWidth = 0.05; g.lineCap = 'round';
      for (let k = 0; k < 8; k++) { const y = 0.2 + k * 0.32; g.beginPath(); g.moveTo(-1.1, y); g.quadraticCurveTo(0, y + 0.08, 1.1, y); g.stroke(); }
    }, 2.3, 2.75, 'reflection', { depth: 0.25, soft: 0.1, lip: 0.15, lipColor: '#f4f7f2', gap: '#cfe2dc', shade: '#3a6a64' });
    const m = makeCard(pts, { paint, paper: H.paper, thickness: 0.006, edgeWidth: 0, pxPerUnit: 110, seed: 4242, folds: [], contact: null, back: false });
    m.rotation.x = -Math.PI / 2; m.castShadow = false; m.receiveShadow = true; m.name = 'reflection'; H.scene.add(m); return m;
  })();
  reflection.visible = false;
  // ripple rings for the swimmers (a pool the staging places): laid rings, a hole in each
  const ringPts = (r0) => Array.from({ length: 28 }, (_, i) => [Math.cos(i / 28 * Math.PI * 2) * r0, Math.sin(i / 28 * Math.PI * 2) * r0]);
  const ripples = Array.from({ length: 10 }, (_, i) => {
    const m = makeCard(ringPts(0.6), { paint: (P) => P.fill(C.aqua), paper: H.paper, thickness: 0.004, edgeWidth: 0, pxPerUnit: 60, seed: 990 + i, folds: [], contact: null, back: false, tone: 0, holes: [ringPts(0.555).reverse()] });
    const fade = (mt) => { const c = cloneMaterial(mt); c.transparent = true; c.opacity = 0.42; c.depthWrite = false; return c; };
    m.traverse((o) => { if (o.material) o.material = Array.isArray(o.material) ? o.material.map(fade) : fade(o.material); o.castShadow = false; o.receiveShadow = false; });
    m.rotation.x = -Math.PI / 2; m.position.y = WATER_Y + 0.006; m.name = `ripple ${i}`; m.visible = false; H.scene.add(m); return m;
  });

  // ---- placement --------------------------------------------------------------------------------------------------------
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  const inEll = (x, z, E, m = 0) => ((x - E.cx) / (E.rx + m)) ** 2 + ((z - E.cz) / (E.rz + m)) ** 2 < 1;
  const nearPond = (x, z) => inEll(x, z, POND, 1.0);

  // a solid folded house: boxFold (front, gables, roof) + its back wall: closed all round
  const house = (x, z, { w, d, wallH, roofH, overhang = 0.3, front, gable, roof, back, yaw = 0, res = 1 }) => {
    const o = H.cardOpts(x, z, 1, null, res);
    const node = boxFold({ w, d, wallH, roofH, overhang, paper: H.paper, seed: o.seed, edgeWidth: EDGE, paints: { front, gable, roof }, print: { pxPerUnit: o.pxPerUnit * 1.2, effects: 1 } });
    const backWall = makeCard(P2.shape.rect(w, wallH), { paper: H.paper, seed: o.seed + 11, thickness: 0.08, edgeWidth: EDGE, pxPerUnit: o.pxPerUnit * 0.8, effects: 1, paint: back || front, folds: ['bottom', 'left', 'right'], back: 'kraft' });
    backWall.rotation.y = Math.PI; backWall.position.z = -d + 0.04; node.add(backWall);
    const f0 = node.userData.follow;
    node.userData.follow = (p) => { f0(p); backWall.visible = p > 0.97; };
    return H.popup(null, null, { node, height: wallH + roofH, x, z, yaw, sway: 0 });
  };

  // ---- the pond (stands for the opening; stays) ---------------------------------------------------------------------------
  let nest = null;
  stage.build('pond', () => {
    EDGE = 0.05;
    // reeds round the far and left banks; a few at the near bank's ends
    for (let i = 0; i < 16; i++) {
      const a = Math.PI * (0.95 + 1.15 * i / 15) + rr(-0.05, 0.05), k = rr(1.02, 1.14), x = POND.cx + Math.cos(a) * POND.rx * k, z = POND.cz + Math.sin(a) * POND.rz * k;
      put('reed', x, z, { make: { h: rr(2.2, 3.2), n: 6 + Math.floor(R() * 3), heads: Math.floor(R() * 3) }, sway: 0.7, res: 1.4 });
    }
    for (const [x, z] of [[POND.cx + POND.rx * 0.96, POND.cz + 2.6], [POND.cx + POND.rx * 1.02, POND.cz + 0.6]]) put('reed', x, z, { make: { h: 2.0, n: 6, heads: 2 }, sway: 0.7, res: 1.4 });
    for (const [x, z, w] of [[-9.8, 3.4, 1.6], [11.4, 2.6, 1.9], [8.6, 4.6, 1.2], [-3.6, -8.4, 1.8], [12.6, -4.8, 1.5], [-12.4, -2.2, 1.4]]) put('rock', x, z, { make: { w }, sway: 0 });
    // the nest: a ring of twigs and straw on the near bank (a back rim and a front rim on one hinge)
    {
      const node = new THREE.Group(), o = { ...H.cardOpts(NEST[0], NEST[1], 1, null, 2.4), effects: 1 };
      const rim = (wide, tall, col, name) => { const [pts, paint] = piece((g, ink) => { g.fillStyle = ink(col); blob(g, [[-wide, 0], [-wide * 1.02, tall * 0.6], [-wide * 0.7, tall], [0, tall * 0.86], [wide * 0.7, tall], [wide * 1.02, tall * 0.6], [wide, 0]]); g.strokeStyle = ink(P2.shade(col, -0.25), 'print'); g.lineWidth = 0.035; g.lineCap = 'round'; for (let i = 0; i < 22; i++) { const x = -wide + R() * wide * 2, y = 0.08 + R() * tall * 0.8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + rr(-0.5, 0.5), y + rr(-0.12, 0.12)); g.stroke(); } }, wide * 2.2, tall + 0.1, name, { depth: 0.6, gap: '#4a3418' }); return makeCard(pts, { ...o, paint, folds: [], contact: null, seed: o.seed + name.length }); };
      const NRX = 1.38, NRZ = 0.88, NN = 10;
      for (let i = 0; i < NN; i++) {
        const a0 = (i / NN) * Math.PI * 2, a1 = ((i + 1) / NN) * Math.PI * 2, am = (a0 + a1) / 2;
        const x0 = Math.cos(a0) * NRX, z0 = Math.sin(a0) * NRZ, x1 = Math.cos(a1) * NRX, z1 = Math.sin(a1) * NRZ;
        const half = Math.hypot(x1 - x0, z1 - z0) / 2 + 0.05, tall = 0.5 - 0.15 * Math.sin(am);
        const sg = rim(half, tall, i % 2 ? C.straw : P2.shade(C.straw, -0.07), `nest rim ${i}`);
        let ry = -Math.atan2(z1 - z0, x1 - x0); if (Math.cos(ry) < 0) ry += Math.PI;   // the printed side to the lens
        sg.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); sg.rotation.y = ry; node.add(sg);
      }
      nest = H.popup(null, null, { node, height: 0.7, x: NEST[0], z: NEST[1], yaw: 0, sway: 0 });
    }
    // bushes behind the pond and the far rows, hills to close the low shots
    for (const [x, z] of [[-14, -6], [-7, -10.5], [6, -10.8], [15.5, -6.5], [-16, 3], [17, 2.5]]) put('bush', x, z, { sway: 0.25 });
    H.stack(2, -24, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 70); return { pts, paint, d: k * 2.4, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.5 });
    H.stack(-34, -22, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 44); return { pts, paint, d: k * 2.2, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: 0.15, res: 0.5 });
    H.stack(36, -24, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 50); return { pts, paint, d: k * 2.2, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.1, res: 0.5 });
  });

  // ---- the seasons at the pond: trees and low pieces at the same places, one dressing per season -------------------------
  const TREES = [[-11.5, -7.5, 1.0], [-2.5, -11.5, 1.1], [9.5, -10, 0.95], [14.5, -2.5, 0.8], [-15, 6.5, 0.85]];
  const LOWS = [[-10.5, 7.8], [-3, 8.6], [5.5, 8.4], [10.5, 6.6], [-13.2, 0.8], [13.5, 4.8], [3.5, -8.8], [-8, -9.4]];
  stage.build('summer', () => {
    EDGE = 0.05;
    for (const [x, z, s] of TREES) put('tree', x, z, { make: { crown: [C.leafDeep, C.leaf, '#a6cf6e'] }, scale: s, cross: true, sway: 0.12, res: 0.9 });
    LOWS.forEach(([x, z], i) => put('flowers', x, z, { make: { petal: [C.cream, C.pink, C.sun, C.poppy][i % 4], eye: i % 4 === 2 ? C.persimmon : C.sun }, sway: 0.45, res: 1.4, scale: 0.8 }));
  });
  stage.build('autumn', () => {
    EDGE = 0.05;
    TREES.forEach(([x, z, s], i) => put('tree', x, z, { make: { crown: i % 2 ? [C.persimmon, C.tangerine, C.marigold] : [C.bean, C.persimmon, C.tangerine] }, scale: s, cross: true, sway: 0.12, res: 0.9 }));
    LOWS.forEach(([x, z], i) => put(i % 2 ? 'leaves' : 'bush', x, z, { make: i % 2 ? {} : { col: C.fawn, dots: C.bean }, sway: 0.2, res: 1.2, scale: 0.75 }));
  });
  stage.build('winter', () => {
    EDGE = 0.05;
    for (const [x, z, s] of TREES) put('tree', x, z, { make: { bare: true, snow: true }, scale: s, cross: true, sway: 0.08, res: 0.9 });
    LOWS.forEach(([x, z], i) => put('drift', x, z, { sway: 0, res: 1.2, scale: i % 3 ? 0.8 : 1.0 }));
    for (const [x, z] of [[-17, -1], [18.5, -1], [-6, -12.6], [6.5, -12.5], [0, 11.5]]) put('drift', x, z, { sway: 0, res: 1.0, scale: 1.3 });
  });
  stage.build('spring', () => {
    EDGE = 0.05;
    TREES.forEach(([x, z, s], i) => put('tree', x, z, { make: i % 2 ? { crown: [C.leafDeep, C.leaf, '#b9db82'], dots: [C.cream] } : { crown: [C.candy, C.pink, '#f8cdd6'], dots: [C.magenta, C.cream] }, scale: s, cross: true, sway: 0.12, res: 0.9 }));
    LOWS.forEach(([x, z], i) => put('flowers', x, z, { make: { petal: [C.pink, C.sun, C.plum, C.cream][i % 4], eye: C.sun, n: 7 }, sway: 0.45, res: 1.4, scale: 0.85 }));
  });

  // ---- the farm yard -----------------------------------------------------------------------------------------------------
  const [fx, fz] = FARM;
  stage.build('farm', () => {
    EDGE = 0.05;
    const boards = (col) => (P) => { const { box, g } = P; P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.04), 0.2); P.draw(() => { g.strokeStyle = P2.rgba(P2.shade(col, -0.25), 0.7); g.lineWidth = 0.05; for (let x = box.x0 + 0.5; x < box.x1; x += 0.55) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); } }); P.innerShade('#3a1a10', { alpha: 0.22, blurPx: 10 }); };
    const barnFront = (P) => { boards(C.barn)(P); const { box } = P, mx = box.x0 + box.w / 2; P.layer((g) => { D2.rect(g, mx - 1.3, box.y0, 2.6, 2.9, 0.1); }, C.trim, { depth: 0.8 }); P.layer((g) => { D2.rect(g, mx - 1.1, box.y0, 2.2, 2.7, 0.06); }, C.barnDeep, { depth: 0.7 }); P.layer((g) => { g.lineWidth = 0.18; g.strokeStyle = g.fillStyle; g.beginPath(); g.moveTo(mx - 1.0, box.y0 + 0.1); g.lineTo(mx + 1.0, box.y0 + 2.6); g.moveTo(mx + 1.0, box.y0 + 0.1); g.lineTo(mx - 1.0, box.y0 + 2.6); g.stroke(); D2.rect(g, mx - 1.0, box.y0 + 1.3, 2.0, 0.16); }, C.trim, { depth: 0.5 }); P.layer((g) => D2.rect(g, mx - 0.5, box.y0 + 3.2, 1.0, 0.8, 0.05), '#3a2a20', { depth: 0.6 }); };
    const roof = (P) => { P.gradient(C.roofDeep, C.roof, 0.3); P.marks('tick', { color: C.roofDeep, alpha: 0.6, size: 0.12, density: 0.6, angle: 0, width: 2 }); P.innerShade('#2a1a10', { alpha: 0.25, blurPx: 10 }); };
    house(fx + 5.5, fz - 7.5, { w: 6.4, d: 4.6, wallH: 4.2, roofH: 2.4, front: barnFront, gable: boards(C.barn), roof, back: boards(C.barn), yaw: -0.12, res: 0.9 });
    const coopFront = (P) => { boards('#c9a06a')(P); const { box } = P, mx = box.x0 + box.w / 2; P.layer((g) => D2.rect(g, mx - 0.45, box.y0 + 0.3, 0.9, 1.0, 0.4), '#3a2a20', { depth: 0.7 }); };
    house(fx - 6.5, fz - 6.6, { w: 3.4, d: 2.6, wallH: 2.2, roofH: 1.3, front: coopFront, gable: boards('#c9a06a'), roof, back: boards('#c9a06a'), yaw: 0.2, res: 1.0 });
    put('fence', fx - 1, fz - 4.6, { make: { w: 7 }, yaw: 0, sway: 0, res: 1.2 });
    put('fence', fx + 9.5, fz - 2.0, { make: { w: 5 }, yaw: -0.5, sway: 0, res: 1.2 });
    put('fence', fx - 10.5, fz - 1.5, { make: { w: 5 }, yaw: 0.6, sway: 0, res: 1.2 });
    for (const [x, z] of [[fx + 9.2, fz + 1.6], [fx - 9.6, fz - 4.0], [fx + 1.8, fz - 5.8]]) put('bale', x, z, { sway: 0, res: 1.2 });
    for (const [x, z] of [[fx - 11, fz + 4], [fx + 11.5, fz + 5], [fx - 2, fz - 11], [fx + 13, fz - 6]]) put('bush', x, z, { sway: 0.25 });
    for (const [x, z] of [[fx + 6, fz + 6.5], [fx - 6.5, fz + 6.8]]) put('flowers', x, z, { make: { petal: C.sun }, sway: 0.4, res: 1.2, scale: 0.8 });
    put('tree', fx - 12.5, fz - 8, { make: { crown: [C.leafDeep, C.leaf, '#a6cf6e'] }, cross: true, sway: 0.12, res: 0.9 });
  });

  // ---- the marsh: reeds taller than the duckling, the swamp pool ------------------------------------------------------------
  const LANE = P2.pathLine([[-19, 4.5], [-22, 3.6], [-25, 2.4], [-28, 1.0], [-30.5, -0.6]], { step: 0.4 });
  const laneAt = (u) => { const p = LANE.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  stage.build('marsh', () => {
    EDGE = 0.03;
    for (let i = 0; i < 22; i++) {
      const u = i / 21, [lx, lz] = laneAt(u), back = i % 2 === 0, off = back ? -rr(1.2, 2.2) : rr(1.4, 2.4);
      put('reed', lx + rr(-0.3, 0.3), lz + off, { make: { h: back ? rr(3.4, 4.4) : rr(2.0, 2.8), w: 1.4, n: 7, heads: 2 + Math.floor(R() * 2) }, sway: 0.75, res: 1.6 });
    }
    for (let i = 0; i < 8; i++) { const [lx, lz] = laneAt(0.05 + 0.85 * i / 7); put('reed', lx + rr(-0.4, 0.4), lz - rr(3.2, 4.2), { make: { h: rr(4.0, 5.0), w: 1.6, n: 8, heads: 3 }, sway: 0.7, res: 1.3 }); }
    for (let i = 0; i < 12; i++) {
      const a = Math.PI * (0.9 + 1.25 * i / 11), x = SWAMP.cx + Math.cos(a) * SWAMP.rx * 1.12, z = SWAMP.cz + Math.sin(a) * SWAMP.rz * 1.15;
      put('reed', x, z, { make: { h: rr(2.6, 3.6), n: 7, heads: 2 }, sway: 0.7, res: 1.3 });
    }
    for (const [x, z] of [[-41.5, 0.5], [-29.5, -8.5], [-38, -9.5], [-44, -5]]) put('bush', x, z, { make: { col: C.pine }, sway: 0.25 });
    for (const [x, z, w] of [[-30.4, -3.0, 1.4], [-39.8, -0.2, 1.2]]) put('rock', x, z, { make: { w }, sway: 0 });
    put('tree', -42, -9, { make: { crown: [C.pine, C.leafDeep, null] }, cross: true, sway: 0.1, res: 0.9 });
  });

  // ---- grandma's room ----------------------------------------------------------------------------------------------------------
  const [cx, cz] = CABIN;
  stage.build('cabin', () => {
    EDGE = 0.04;
    const planks = (P) => { const { box, g } = P; P.gradient(P2.shade(C.wall, -0.1), P2.shade(C.wall, 0.04), 0.2); P.draw(() => { g.strokeStyle = P2.rgba(C.plankDeep, 0.8); g.lineWidth = 0.06; for (let y = box.y0 + 0.6; y < box.y1; y += 0.62) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); } }); P.innerShade('#3a2010', { alpha: 0.28, blurPx: 14 }); };
    const W = 17, D = 13.2, WH = 6.2;
    // the back wall: a window on the winter night, a shelf with jars
    const backWall = (P) => {
      planks(P); const { box } = P, mx = box.x0 + box.w * 0.62, y0 = box.y0 + 2.4;
      P.layer((g) => D2.rect(g, mx - 1.6, y0, 3.2, 2.4, 0.08), C.plankLit, { depth: 0.8 });
      P.layer((g) => { D2.rect(g, mx - 1.4, y0 + 0.2, 1.3, 0.95); D2.rect(g, mx + 0.1, y0 + 0.2, 1.3, 0.95); D2.rect(g, mx - 1.4, y0 + 1.25, 1.3, 0.95); D2.rect(g, mx + 0.1, y0 + 1.25, 1.3, 0.95); }, '#3a4a7a', { depth: 0.6 });
      P.layer((g) => { for (let i = 0; i < 14; i++) D2.ell(g, mx - 1.3 + ((i * 0.37) % 2.6), y0 + 0.3 + ((i * 0.61) % 2.0), 0.05, 0.05); D2.rect(g, mx - 1.4, y0 + 0.2, 2.8, 0.3, 0.1); }, '#eef2fa', { depth: 0.3 });   // snow at the window
      P.layer((g) => D2.rect(g, box.x0 + 1.2, box.y0 + 3.6, 3.4, 0.18), C.plankDeep, { depth: 0.6 });
      P.layer((g) => { D2.rect(g, box.x0 + 1.4, box.y0 + 3.78, 0.5, 0.7, 0.12); D2.rect(g, box.x0 + 2.2, box.y0 + 3.78, 0.6, 0.5, 0.12); D2.rect(g, box.x0 + 3.2, box.y0 + 3.78, 0.45, 0.8, 0.12); }, '#c9a06a', { depth: 0.6 });
    };
    put([P2.shape.rect(W, WH), backWall], cx, cz - D / 2, { yaw: 0, sway: 0, res: 0.8, order: 1 });
    const sideWall = (P) => { planks(P); const { box } = P, mx = box.x0 + box.w * 0.45; P.layer((g) => D2.rect(g, mx - 0.9, box.y0, 1.8, 3.6, 0.1), C.plankDeep, { depth: 0.8 }); P.layer((g) => D2.ell(g, mx + 0.6, box.y0 + 1.8, 0.09, 0.09), C.sun, { depth: 0.4 }); };
    put([P2.shape.rect(D - 1.2, WH * 0.92), sideWall], cx - W / 2 + 0.3, cz - 0.6, { yaw: Math.PI / 2, sway: 0, res: 0.8, order: 2 });
    put([P2.shape.rect(D - 1.2, WH * 0.92), planks], cx + W / 2 - 0.3, cz - 0.6, { yaw: -Math.PI / 2, sway: 0, res: 0.8, order: 2 });
    // the stove: a solid iron box, its fire behind a grate, a pipe up the wall (hot: the only warm glow in the room)
    {
      const sx = cx - 4.6, sz = cz - 4.6, o = H.cardOpts(sx, sz, 1, null, 1.4);
      const iron = (P) => { P.gradient(C.iron, C.ironLit, 0.2); P.innerShade('#000000', { alpha: 0.25, blurPx: 8 }); };
      const front = (P) => { iron(P); const { box } = P, mx = box.x0 + box.w / 2; P.layer((g) => D2.rect(g, mx - 0.7, box.y0 + 0.5, 1.4, 1.0, 0.2), C.fire, { depth: 0.7 }); P.layer((g) => { blob(g, [[mx - 0.5, box.y0 + 0.55], [mx - 0.3, box.y0 + 1.2], [mx - 0.1, box.y0 + 0.9], [mx + 0.1, box.y0 + 1.35], [mx + 0.3, box.y0 + 0.95], [mx + 0.5, box.y0 + 0.55]]); }, C.fireHot, { depth: 0.5 }); P.layer((g) => { for (const dx of [-0.35, 0, 0.35]) D2.rect(g, mx + dx - 0.05, box.y0 + 0.5, 0.1, 1.0); }, '#26231f', { depth: 0.4 }); };
      const node = prismFold([[-1.2, 0], [1.2, 0], [1.2, -1.6], [-1.2, -1.6]], { h: 2.0, roof: 'flat', paper: H.paper, seed: o.seed, edgeWidth: EDGE, paints: { wall: [front, iron, iron, iron], roof: iron }, print: { pxPerUnit: o.pxPerUnit, effects: 1 }, center: true });
      const pipe = prismFold([[-0.25, 0], [0.25, 0], [0.25, -0.5], [-0.25, -0.5]], { h: 4.2, roof: 'flat', paper: H.paper, seed: o.seed + 9, edgeWidth: EDGE, paints: { wall: iron, roof: iron }, print: { pxPerUnit: o.pxPerUnit, effects: 1 } });
      pipe.position.set(0, 2.0, -0.5); node.add(pipe);
      const f0 = node.userData.follow; node.userData.follow = (p) => { f0(p); pipe.userData.follow(Math.min(1, Math.max(0, (p - 0.6) / 0.4))); pipe.visible = p > 0.3; };
      H.popup(null, null, { node, height: 6, x: sx, z: sz, yaw: 0.25, sway: 0 });
      H.lamp(sx, 1.2, sz + 1.2, 0.8, 8);
    }
    // the rocking chair (grandma's), a basket by the stove (the cat's), the hen's straw box
    const chair = piece((g, ink) => { g.fillStyle = ink(C.plankDeep); D2.rect(g, -0.9, 0.3, 0.2, 2.6, 0.08); D2.rect(g, 0.7, 0.3, 0.2, 2.6, 0.08); D2.rect(g, -0.9, 1.2, 1.8, 0.24, 0.06); g.fillStyle = ink(C.plank); D2.rect(g, -0.7, 1.4, 1.4, 1.4, 0.2); g.fillStyle = ink(C.rug); D2.rect(g, -0.6, 1.5, 1.2, 1.0, 0.25); g.fillStyle = ink(C.plankDeep); blob(g, [[-1.3, 0.3], [1.3, 0.3], [1.1, 0.0], [0, -0.05], [-1.1, 0.0]]); }, 2.8, 3.0, 'rocking chair', { depth: 0.6, gap: '#2a1a10' });
    put(chair, cx + 4.2, cz - 3.4, { yaw: -0.3, sway: 0, res: 1.4, cross: 'half' });
    const basket = piece((g, ink) => { g.fillStyle = ink('#c9a06a'); blob(g, [[-1.0, 0], [-1.1, 0.6], [1.1, 0.6], [1.0, 0]]); g.fillStyle = ink('#a8823a', 'print'); for (let x = -0.9; x < 1; x += 0.25) D2.rect(g, x, 0.05, 0.08, 0.5); g.fillStyle = ink('#b8664a'); D2.ell(g, 0, 0.62, 1.0, 0.16); }, 2.4, 0.9, 'basket', { depth: 0.5 });
    put(basket, cx - 1.2, cz - 1.4, { yaw: 0, sway: 0, res: 1.6, cross: 'half' });
    const box = piece((g, ink) => { g.fillStyle = ink(C.plank); D2.rect(g, -0.9, 0, 1.8, 0.8, 0.06); g.fillStyle = ink(C.hay); for (let i = 0; i < 9; i++) blade(g, -0.7 + i * 0.17, 0.95 + R() * 0.2, rr(-0.2, 0.2), 0.08); g.fillStyle = ink(C.plankDeep, 'print'); D2.rect(g, -0.9, 0.36, 1.8, 0.07); }, 2.2, 1.3, 'straw box', { depth: 0.5 });
    put(box, cx + 3.0, cz + 0.6, { yaw: -0.2, sway: 0, res: 1.6, cross: 'half' });
  });
  // the rug, laid on the floor
  const rug = flat(ell(cx - 0.2, cz + 0.6, 4.2, 2.6, 36, 0.02), (P) => { const { box } = P; P.fill(C.rug); P.layer((g) => D2.ell(g, box.x0 + box.w / 2, box.y0 + box.h / 2, box.w * 0.38, box.h * 0.36), C.rugB, { depth: 0.3 }); P.layer((g) => D2.ell(g, box.x0 + box.w / 2, box.y0 + box.h / 2, box.w * 0.28, box.h * 0.26), C.rug, { depth: 0.3 }); }, 30, 'rug', { y: 0.03, rim: false });

  return { C, K, put, nest, snow, reflection, ripples, pondWater, swampWater, rug, laneAt, LANE, TREES, nearPond, inEll };
}
