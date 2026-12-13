// 헨젤과 그레텔 / the world: one printed page, four sets on it, each rising when the tale goes there.
//   room    the woodcutter's room at night (R01): plank floor, a back wall with the moon in the window, side walls, an
//           empty cupboard, a table with a candle; a door ajar on the left wall (Hansel listens behind it)
//   home    the cottage at the forest's edge (R02, R04, R11): a solid folded house (four walls, a hip roof), its
//           chimney stack, a woodpile, a yard of white pebbles, the first trees of the forest
//   forest  the wood (R03, R05, R06, R10): the lane from the cottage to the witch's clearing, the glade of
//           raspberries under a big oak, the forest floor, and the river along the front with its reeds
//   candy   the witch's clearing (R07-R09): the candy house (a solid folded house of cookie walls and a candy roof),
//           the cage, the outdoor oven with its chimney (the one hot thing: the only smoke), lollipops and gumdrops
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, prismFold, platform, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#d8d3b0', wash: '#cdcb9c', washDeep: '#bfc092', washPale: '#e4dfc2', sand: '#ede2c0', sandDeep: '#dccca0',
  moss: '#6f8b4a', mossDeep: '#4f6e3e', leaf: '#8ea45a', pine: '#3f5e44', pineLit: '#56785a', sage: '#9aaa7a', fern: '#7a9a52',
  bark: '#7a5a40', barkLit: '#94704f', barkDeep: '#5a4030', birch: '#efe8d6', stone: '#b4ab98', stoneDeep: '#8c8270',
  berry: '#d8454f', berryLit: '#ee6a6a', cream: '#fbf3dc', gold: '#efc25a', ink: '#3a2414',
  plaster: '#efe2c6', timber: '#8a6446', roofThatch: '#c79a56', roofDeep: '#a87a3e', door: '#8f5f3a', shutter: '#6f8fae',
  cookie: '#d9a066', cookieDeep: '#b97d48', icing: '#fbf5ea', candyPink: '#f2a0b4', candyMint: '#9fd6bf', candyLemon: '#f4d870', choc: '#7a4a32',
  brick: '#b8664a', brickDeep: '#8e4a36', iron: '#4a4a52', water: '#8fb0b4', waterDeep: '#6f959c', reed: '#8a9a52',
  floor: '#b98a5c', floorDeep: '#9a6e46', wall: '#e6d2ae', wallDeep: '#cdb48a', night: '#24305e',
};
export const PLACES = {
  room: { c: [-46, -20], floor: [-50.5, -41.5, -23.5, -17] },
  home: { c: [-32, 3], cottage: [-34, -2.5] },
  trail: { c: [-14, 4] },
  glade: { c: [4, -4], oak: [2.5, -9.2] },
  ground: { c: [15, 5] },
  candy: { c: [33, -1], house: [34, -7], cage: [27.5, -2.8], oven: [40.8, -4.2] },
  river: { c: [33, 19], z0: 16.4, z1: 22.6 },
};
export const LANE_PTS = [[-29.5, 4.5], [-24, 6.6], [-18, 5.6], [-12, 3.4], [-6.5, 1.2], [-1, -0.6], [4, -2.2], [9, 0.6], [14, 4.4], [19.5, 4.2], [24.5, 1.8], [29, 0.4], [32.5, -1.2]];

export function buildWorld(H, stage) {
  const R = P2.rng(5150), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  // one drawing, cut and printed in layers (the cut is the outer outline; closed-in gaps print a deep shade)
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#3a2414', gap = '#3a4424', lip = 0.6, lipColor = '#f1ebcf', res = null } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: res ?? Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const LANE = P2.pathLine(LANE_PTS, { step: 0.5 });
  const laneAt = (u) => { const p = LANE.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  const laneU = (x, z) => { let best = 0, bd = 1e9; const p = LANE.pts; for (let i = 0; i < p.length; i++) { const d = Math.hypot(p[i][0] - x, p[i][1] - z); if (d < bd) { bd = d; best = i; } } return best / (p.length - 1); };
  const dLane = (x, z) => { let bd = 1e9; for (const [px, pz] of LANE.pts) bd = Math.min(bd, Math.hypot(px - x, pz - z)); return bd; };
  const RIVER = P2.pathLine([[6, 21.5], [16, 19.2], [26, 20.0], [36, 18.8], [46, 19.8], [60, 18.6]], { step: 0.6 });

  // ---- the page ---------------------------------------------------------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts, water }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(LANE.pts, 1.5), P2.rgba(C.sand, 0.95));                                                    // the lane
    line(LANE.pts, 0.5, P2.rgba('#f8efd6', 0.45));
    torn((() => { const o = []; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; o.push([-32 + Math.cos(a) * 7.5 * (1 + 0.06 * Math.sin(a * 3)), 3 + Math.sin(a) * 5.0]); } return o; })(), P2.rgba(C.sand, 0.9));   // the yard
    torn((() => { const o = []; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; o.push([33 + Math.cos(a) * 9 * (1 + 0.05 * Math.sin(a * 4)), -2 + Math.sin(a) * 6.0]); } return o; })(), P2.rgba('#f2dcd0', 0.92));   // the sugar clearing
    torn((() => { const o = []; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; o.push([4 + Math.cos(a) * 6.5, -4.5 + Math.sin(a) * 4.6]); } return o; })(), P2.rgba('#dfe0b0', 0.9));    // the glade
    torn((() => { const o = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; o.push([-46 + Math.cos(a) * 7, -20 + Math.sin(a) * 5]); } return o; })(), P2.rgba(C.washDeep, 0.6));
    water(bandOf(RIVER.pts, 3.1), { colors: [C.water, C.waterDeep], rim: '#e9e1c8', rimPts: bandOf(RIVER.pts, 3.7), deepPts: bandOf(RIVER.pts, 1.4), flow: 0.05, markColor: 'rgba(246,242,226,0.75)' });
    for (let k = 0; k < 2400; k++) {                                                                         // grit, leaf litter
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      if (Math.abs(z - 20) < 3.6 && x > 5) continue;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : rnd() < 0.5 ? P2.rgba('#fff6e0', 0.6) : P2.rgba(C.leaf, 0.5);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.moss : C.sage, 0.6); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); } }, { n: 9000, inside: 0.6, outside: 0.02 });
  }, { ppu: 22, seed: 41 });

  // ---- pieces ---------------------------------------------------------------------------------------------------------------
  const K = {
    oak({ h = rr(7, 9), w = rr(6, 7.5), col = pick([C.moss, C.mossDeep, C.leaf]), fruit = null } = {}) {
      const L = Array.from({ length: 18 }, () => ({ a: R() * 6.28, d: 0.25 + 0.6 * Math.sqrt(R()), s: rr(0.8, 1.2) }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.3], [-0.1, h * 0.55]], 0.9, 0.55); ribbon(g, [[0, h * 0.45], [-w * 0.2, h * 0.62]], 0.4, 0.25); ribbon(g, [[0, h * 0.5], [w * 0.2, h * 0.66]], 0.4, 0.25);
        g.fillStyle = ink(P2.shade(col, -0.12)); blob(g, [[-w / 2, h * 0.62], [-w * 0.45, h * 0.85], [-w * 0.2, h * 0.99], [w * 0.12, h], [w * 0.42, h * 0.88], [w / 2, h * 0.66], [w * 0.3, h * 0.52], [0, h * 0.55], [-w * 0.3, h * 0.5]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.4, h * 0.68], [-w * 0.3, h * 0.88], [0, h * 0.95], [w * 0.32, h * 0.86], [w * 0.38, h * 0.68], [0, h * 0.62]]);
        g.fillStyle = ink(P2.shade(col, 0.15)); for (const l of L) P2.fillLeaf(g, Math.cos(l.a) * w * 0.4 * l.d, h * 0.76 + Math.sin(l.a) * h * 0.2 * l.d, w * 0.13 * l.s, l.a, 0.36);
        if (fruit) { g.fillStyle = ink(fruit); for (let i = 0; i < 7; i++) D2.ell(g, rr(-0.35, 0.35) * w, h * rr(0.62, 0.9), 0.18, 0.18); }
      }, w + 0.6, h + 0.3, 'oak', { depth: 1.0, gap: P2.shade(col, -0.45) });
    },
    pine({ h = rr(7.5, 10), w = rr(4, 5) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.barkDeep); D2.rect(g, -0.3, -0.1, 0.6, h * 0.25);
        for (let k = 0; k < 4; k++) { const y0 = h * (0.18 + k * 0.19), ww = w * (1 - k * 0.2) / 2; g.fillStyle = ink(k % 2 ? C.pineLit : C.pine); blob(g, [[-ww, y0], [-ww * 0.5, y0 + h * 0.08], [0, y0 + h * 0.3], [ww * 0.5, y0 + h * 0.08], [ww, y0], [0, y0 - h * 0.03]], 0.6); }
        g.fillStyle = ink(P2.shade(C.pine, 0.2), 'print'); for (let k = 0; k < 9; k++) D2.ell(g, rr(-0.3, 0.3) * w, h * rr(0.25, 0.8), 0.07, 0.07);
      }, w + 0.6, h + 0.4, 'pine', { depth: 1.0, gap: P2.shade(C.pine, -0.4) });
    },
    birch({ h = rr(7, 9), w = rr(4, 5.4) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.birch); ribbon(g, [[0, -0.1], [0.12, h * 0.4], [-0.05, h * 0.7]], 0.55, 0.3);
        g.fillStyle = ink(C.ink, 'print'); for (let k = 0; k < 6; k++) D2.rect(g, -0.2 + R() * 0.12, h * (0.08 + k * 0.1), 0.22, 0.06);
        g.fillStyle = ink(C.leaf); blob(g, [[-w / 2, h * 0.6], [-w * 0.35, h * 0.9], [0, h], [w * 0.38, h * 0.88], [w / 2, h * 0.6], [0, h * 0.5]]);
        g.fillStyle = ink(P2.shade(C.leaf, 0.18)); for (let k = 0; k < 12; k++) P2.fillLeaf(g, rr(-0.36, 0.36) * w, h * rr(0.6, 0.92), w * 0.12, R() * 6.28, 0.4);
      }, w + 0.6, h + 0.3, 'birch', { depth: 1.0, gap: P2.shade(C.leaf, -0.45) });
    },
    bush({ w = rr(2.4, 3.4), col = pick([C.moss, C.fern, C.sage]), berries = null } = {}) {
      const h = w * rr(0.55, 0.7);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 22; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.13, r() * 6.28, 0.36); }, P2.shade(col, 0.16), { depth: 0.8 });
        if (berries) P.layer((g) => { for (let i = 0; i < 16; i++) { const x = box.x0 + (0.1 + r() * 0.8) * box.w, y = box.y0 + (0.25 + r() * 0.6) * box.h; D2.ell(g, x, y, w * 0.045, w * 0.045); } }, berries, { depth: 0.7 });
        P.innerShade('#2a3010', { alpha: 0.3, blurPx: 9 });
      }];
    },
    fern({ w = rr(1.8, 2.4) } = {}) {
      const F = Array.from({ length: 6 }, (_, i) => ({ a: Math.PI * (0.18 + 0.64 * i / 5), L: w * rr(0.5, 0.65) }));
      return piece((g, ink) => { for (const f of F) { g.fillStyle = ink(R() < 0.5 ? C.fern : C.moss); P2.fillLeaf(g, 0, 0, f.L, f.a, 0.22); } }, w * 1.4, w * 0.75, 'fern', { depth: 0.6 });
    },
    mushroom({ cap = pick([C.berry, '#c9763a', '#e7c79a']) } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(C.cream); D2.rect(g, -0.14, -0.05, 0.28, 0.5, 0.06); g.fillStyle = ink(cap); blob(g, [[-0.42, 0.42], [-0.3, 0.7], [0, 0.78], [0.3, 0.7], [0.42, 0.42]]); g.fillStyle = ink(C.cream, 'print'); for (const [x, y] of [[-0.18, 0.58], [0.12, 0.64], [0.24, 0.5]]) D2.ell(g, x, y, 0.05, 0.04); }, 1.0, 0.9, 'mushroom', { depth: 0.6 });
    },
    rock({ w = rr(1.4, 2.4), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P; P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.32, box.y0 + box.h * 0.88], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.45, box.y0 + box.h * 0.3]], P2.shade(col, 0.15), { depth: 0.7 });
        P.marks('dab', { color: C.sage, alpha: 0.5, size: 0.07, density: 0.3 }); P.innerShade('#3a2410', { alpha: 0.3, blurPx: 8 });
      }];
    },
    reed({ h = rr(1.8, 2.6) } = {}) {
      const B = Array.from({ length: 6 }, (_, i) => ({ x: (i - 2.5) * 0.18 + rr(-0.05, 0.05), L: h * rr(0.7, 1), b: rr(-0.3, 0.3), cat: i % 2 === 0 }));
      return piece((g, ink) => { g.fillStyle = ink(P2.shade(C.reed, -0.15)); D2.ell(g, 0, 0.05, 0.62, 0.22); for (const b of B) { g.fillStyle = ink(C.reed); ribbon(g, [[b.x, -0.05], [b.x + b.b * 0.4, b.L * 0.5], [b.x + b.b, b.L]], 0.13, 0.06); if (b.cat) { g.fillStyle = ink(C.bark); D2.ell(g, b.x + b.b * 0.9, b.L * 0.86, 0.09, 0.24); } } }, 2.0, h + 0.3, 'reeds', { depth: 0.6 });
    },
    lolly({ h = rr(2.2, 3.0), col = pick([C.candyPink, C.candyMint, C.candyLemon]) } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(C.cream); D2.rect(g, -0.08, -0.05, 0.16, h * 0.7); g.fillStyle = ink(col); D2.ell(g, 0, h * 0.78, 0.62, 0.62); g.fillStyle = ink(C.icing); for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(0, h * 0.78, 0.18 + k * 0.15, k, k + 3.6); g.lineWidth = 0.07; g.strokeStyle = ink(C.icing); g.stroke(); } }, 1.6, h + 0.6, 'lollipop', { depth: 0.8 });
    },
    gumdrop({ col = pick([C.candyPink, C.candyMint, C.candyLemon, '#c7a0e0']) } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(col); blob(g, [[-0.5, 0], [-0.42, 0.42], [0, 0.66], [0.42, 0.42], [0.5, 0]]); g.fillStyle = ink(C.icing, 'print'); for (let k = 0; k < 7; k++) D2.ell(g, rr(-0.32, 0.32), rr(0.1, 0.5), 0.03, 0.03); }, 1.2, 0.8, 'gumdrop', { depth: 0.7 });
    },
    cane() { return piece((g, ink) => { g.fillStyle = ink(C.icing); ribbon(g, [[0, -0.05], [0, 1.4], [0.15, 1.75], [0.45, 1.8], [0.6, 1.55]], 0.2, 0.2); g.fillStyle = ink(C.berry, 'print'); for (let k = 0; k < 6; k++) D2.rect(g, -0.1, 0.1 + k * 0.24, 0.2, 0.09); }, 1.2, 2.0, 'candy cane', { depth: 0.7 }); },
    woodpile() { return piece((g, ink) => { g.fillStyle = ink(C.barkDeep); blob(g, [[-1.3, 0.02], [-1.0, 1.0], [-0.3, 1.62], [0.3, 1.62], [1.0, 1.0], [1.3, 0.02]]); for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++) { const x = (k - (3 - r) / 2) * 0.62, y = 0.3 + r * 0.52; g.fillStyle = ink(C.bark); D2.ell(g, x, y, 0.3, 0.28); g.fillStyle = ink(C.sandDeep, 'print'); D2.ell(g, x, y, 0.2, 0.18); g.fillStyle = ink(C.barkDeep, 'print'); D2.ell(g, x, y, 0.05, 0.05); } }, 3.0, 1.8, 'woodpile', { depth: 0.7 }); },
  };

  // ---- placement ---------------------------------------------------------------------------------------------------------
  let EDGE = 0.05;
  const keep = [];                                   // where nothing may stand: [x, z, r]
  const free = (x, z, m = 0) => keep.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + m);
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  const shared = {};                                 // one print, many cards: a forest from a few prints
  const tree = (kind, x, z, o = {}) => {
    const key = kind + (o.v ?? 0);
    if (!shared[key]) { const [pts, paint] = K[kind](o.make); shared[key] = { pts, mats: H.printed(pts, paint, { res: o.res ?? 0.8, cross: true }) }; }
    return H.popup(shared[key].pts, null, { x, z, cross: true, materials: shared[key].mats, sway: 0.12, edge: EDGE, scale: o.scale ?? 1, res: o.res ?? 0.8 });
  };
  const group = (x, z, kinds, size = 1) => clusterLayout(x, z, { n: kinds.length, size: size * 4.6, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
    if (!free(c.x, c.z, 0.2)) return;
    const k = kinds[i]; if (['oak', 'pine', 'birch'].includes(k)) tree(k, c.x, c.z, { v: i % 2, scale: size * rr(0.85, 1.05) }); else put(k, c.x, c.z, { scale: c.scale * size, sway: k === 'rock' ? 0 : 0.4, res: 0.9 });
  });

  // ---- the room (R01) ------------------------------------------------------------------------------------------------------
  const RM = PLACES.room.floor, rw = RM[1] - RM[0], rd = RM[3] - RM[2], WH = 4.6;
  const out = { lamps: [], props: {} };
  stage.build('room', () => {
    EDGE = 0.035;
    const planks = (P) => { const { box } = P; P.gradient(C.floorDeep, C.floor, 0.3); P.layer((g) => { for (let k = 0; k < 14; k++) D2.rect(g, box.x0 + k * box.w / 14 + 0.03, box.y0, box.w / 14 - 0.06, box.h); }, C.floor, { depth: 0.35 }); P.marks('dot', { color: C.floorDeep, alpha: 0.5, size: 0.03, density: 0.4 }); P.innerShade('#3a2010', { alpha: 0.3, blurPx: 14 }); };
    const fl = makeCard([[RM[0], RM[3]], [RM[1], RM[3]], [RM[1], RM[2]], [RM[0], RM[2]]].map(([x, z]) => [x, -z]), { paint: planks, paper: H.paper, thickness: 0.04, edgeWidth: 0.02, pxPerUnit: 60, seed: 81, folds: [], contact: null, back: false, tone: 0 });
    fl.geometry.translate(0, 0, 0); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.03; fl.name = 'room floor'; H.scene.add(fl); out.props.floor = fl;
    const wallPaint = (w, h, deco) => (P) => {
      const { box } = P; P.gradient(C.wallDeep, C.wall, 0.2);
      P.layer((g) => { D2.rect(g, box.x0, box.y0, box.w, h * 0.28); }, P2.shade(C.timber, 0.1), { depth: 0.6 });         // the wainscot
      P.layer((g) => { for (let k = 0; k < Math.floor(w / 0.9); k++) D2.rect(g, box.x0 + k * 0.9 + 0.04, box.y0 + 0.05, 0.82, h * 0.26 - 0.1); }, P2.shade(C.timber, 0.2), { depth: 0.4 });
      P.layer((g) => { D2.rect(g, box.x0, box.y0 + h - 0.35, box.w, 0.35); }, C.timber, { depth: 0.7 });                   // the top beam
      P.marks('dot', { color: C.wallDeep, alpha: 0.4, size: 0.03, density: 0.3 });
      if (deco) deco(P);
      P.innerShade('#3a2010', { alpha: 0.32, blurPx: 16 });
    };
    // the back wall: the window with the moon, a shelf with an empty pot
    const back = put([P2.shape.rect(rw, WH), wallPaint(rw, WH, (P) => {
      const cx = 1.5;
      P.layer((g) => D2.rect(g, cx - 1.25, 1.75, 2.5, 2.0, 0.1), C.timber, { depth: 0.8 });
      P.layer((g) => D2.rect(g, cx - 1.05, 1.92, 2.1, 1.66, 0.06), C.night, { depth: 0.5 });
      P.layer((g) => { g.beginPath(); g.arc(cx + 0.45, 3.05, 0.36, 0, Math.PI * 2); g.fill(); }, '#f6edc8', { depth: 0.5 });
      P.layer((g) => { g.beginPath(); g.arc(cx + 0.6, 3.15, 0.3, 0, Math.PI * 2); g.fill(); }, C.night, { depth: 0.3 });
      P.layer((g) => { for (const [x, y] of [[cx - 0.6, 3.2], [cx - 0.2, 2.5], [cx - 0.75, 2.3], [cx + 0.1, 3.35]]) D2.ell(g, x, y, 0.05, 0.05); }, '#f6edc8', { depth: 0.2 });
      P.layer((g) => { D2.rect(g, cx - 0.05, 1.92, 0.1, 1.66); D2.rect(g, cx - 1.05, 2.7, 2.1, 0.08); }, C.timber, { depth: 0.5 });
      P.layer((g) => { blob(g, [[cx - 1.35, 3.85], [cx - 0.75, 3.85], [cx - 0.95, 2.6], [cx - 1.3, 1.65], [cx - 1.45, 2.6]]); blob(g, [[cx + 1.35, 3.85], [cx + 0.75, 3.85], [cx + 0.95, 2.6], [cx + 1.3, 1.65], [cx + 1.45, 2.6]]); }, '#c45a4a', { depth: 0.8 });
      P.layer((g) => D2.rect(g, -3.6, 2.5, 2.2, 0.14), C.timber, { depth: 0.7 });
      P.layer((g) => { D2.rect(g, -3.3, 2.64, 0.5, 0.5, 0.1); D2.rect(g, -2.4, 2.64, 0.36, 0.34, 0.06); }, '#b9794f', { depth: 0.6 });
      P.glow((g) => { g.globalAlpha = 0.5; D2.ell(g, cx + 0.45, 3.05, 0.34, 0.34); });
    })], RM[0] + rw / 2, RM[2], { yaw: 0, level: true, sway: 0, res: 1.4 });
    H.glowing(back.group);
    // the left wall (the door on it) and the right wall (the cupboard), facing in; they fold outward
    put([P2.shape.rect(rd, WH), wallPaint(rd, WH, (P) => {
      P.layer((g) => D2.rect(g, rd / 2 - 2.6, 0, 2.0, 3.3, 0.12), C.timber, { depth: 0.8 });
      P.layer((g) => D2.rect(g, rd / 2 - 2.45, 0, 1.7, 3.15, 0.08), '#2a1c14', { depth: 0.5 });            // the doorway, dark beyond
    })], RM[0], RM[2] + rd / 2, { yaw: Math.PI / 2, level: true, sway: 0, res: 1.2 });
    put([P2.shape.rect(rd, WH), wallPaint(rd, WH, (P) => {
      P.layer((g) => D2.rect(g, -1.2, 0.0, 2.8, 3.6, 0.1), C.timber, { depth: 0.9 });                         // the cupboard, open and empty
      P.layer((g) => { D2.rect(g, -1.0, 0.25, 2.4, 3.1, 0.05); }, '#5a3a26', { depth: 0.5 });
      P.layer((g) => { for (let k = 0; k < 3; k++) D2.rect(g, -1.0, 0.9 + k * 0.85, 2.4, 0.1); }, P2.shade(C.timber, 0.15), { depth: 0.5 });
      P.layer((g) => { D2.rect(g, -1.95, 0.25, 0.75, 3.1, 0.05); D2.rect(g, 1.6, 0.25, 0.75, 3.1, 0.05); }, P2.shade(C.timber, 0.08), { depth: 0.8 });   // the doors stand open
      P.layer((g) => { D2.rect(g, 0.6, 2.62, 0.4, 0.3, 0.06); }, C.cream, { depth: 0.4 });                   // one empty bowl
    })], RM[1], RM[2] + rd / 2, { yaw: -Math.PI / 2, level: true, sway: 0, res: 1.2 });
    // the door, ajar into the room (Hansel listens behind it)
    out.props.door = put([P2.shape.rect(1.7, 3.15), (P) => { const { box } = P; P.gradient(P2.shade(C.door, -0.1), C.door, 0); P.layer((g) => { for (let k = 0; k < 4; k++) D2.rect(g, box.x0 + 0.08 + k * 0.4, 0.06, 0.34, 3.0); }, P2.shade(C.door, 0.12), { depth: 0.5 }); P.layer((g) => D2.ell(g, 0.6, 1.5, 0.08, 0.08), C.gold, { depth: 0.5 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 8 }); }],
      RM[0] + 0.56, RM[2] + 1.92, { yaw: 0.927, level: true, sway: 0, res: 1.3 });
    // the table (a level deck on a face with the legs cut) and the candle on it (a hot thing; no smoke)
    const tw = 2.8, td = 1.5, th = 1.25;
    const tbl = platform({ w: tw, d: td, h: th, paper: H.paper, support: true, edgeWidth: 0.03, print: { pxPerUnit: 60, effects: 1 },
      facePts: [[-tw / 2, 0], [-tw / 2 + 0.25, 0], [-tw / 2 + 0.25, th - 0.3], [tw / 2 - 0.25, th - 0.3], [tw / 2 - 0.25, 0], [tw / 2, 0], [tw / 2, th], [-tw / 2, th]],
      supportPts: [[-tw * 0.45, -th], [-tw * 0.45 + 0.25, -th], [-tw * 0.45 + 0.25, -0.3], [tw * 0.45 - 0.25, -0.3], [tw * 0.45 - 0.25, -th], [tw * 0.45, -th], [tw * 0.45, 0], [-tw * 0.45, 0]],
      paints: { face: (P) => { P.gradient(C.timber, P2.shade(C.timber, 0.1), 0); P.innerShade('#2a1408', { alpha: 0.25, blurPx: 6 }); }, deck: (P) => { P.gradient(P2.shade(C.timber, 0.05), P2.shade(C.timber, 0.15), 0); P.layer((g) => D2.ell(g, 0.2, 0.75, 0.4, 0.3), C.cream, { depth: 0.4 }); P.innerShade('#2a1408', { alpha: 0.2, blurPx: 6 }); }, support: (P) => P.fill(P2.shade(C.timber, -0.15)) } });
    H.popup(null, null, { node: tbl, height: th, x: RM[0] + rw / 2 - 0.4, z: RM[2] + 3.6, yaw: 0, level: true });
    const candle = piece((g, ink) => { g.fillStyle = ink(C.cream); D2.rect(g, -0.08, 0, 0.16, 0.44, 0.03); g.fillStyle = ink(C.gold); D2.ell(g, 0, 0.53, 0.07, 0.13); g.fillStyle = ink('#fff2c0', 'print'); D2.ell(g, 0, 0.53, 0.03, 0.06); }, 0.4, 0.75, 'candle');
    const cd = H.popup(candle[0], (P) => { candle[1](P); P.glow((g) => D2.ell(g, 0, 0.56, 0.07, 0.13)); }, { parent: tbl.userData.deck, x: -0.6, z: -0.7, order: 3, edge: 0.02, res: 3 });
    H.glowing(cd.group);
    out.lamps.push([RM[0] + rw / 2 - 1.0, th + 0.7, RM[2] + 3.0, 1.4, 9]);
  });

  // ---- home (R02, R04, R11): the cottage, its chimney stack, the yard ------------------------------------------------------
  const prism = (x, z, yaw, w, d, h, roofH, paints, o = {}) => {
    const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: o.roof ?? 'pyramid', roofH, paper: H.paper, thickness: 0.08, edgeWidth: EDGE, paints, print: { pxPerUnit: 40 * (o.res ?? 1.2), effects: 1 }, seed: o.seed ?? 3 });
    const hd = H.popup(null, null, { node, height: h + roofH, x, z, yaw, level: true, sway: 0 });
    return { hd, node };
  };
  const cottageFront = (w, h) => (P) => {
    P.gradient(P2.shade(C.plaster, -0.06), C.plaster, 0.2);
    P.layer((g) => { D2.rect(g, 0, 0, w, 0.5); D2.rect(g, 0, h - 0.35, w, 0.35); D2.rect(g, 0, 0, 0.32, h); D2.rect(g, w - 0.32, 0, 0.32, h); }, C.timber, { depth: 0.8 });   // the frame
    P.layer((g) => { blob(g, [[w / 2 - 0.7, 0.0], [w / 2 - 0.7, 1.7], [w / 2 - 0.45, 2.2], [w / 2, 2.35], [w / 2 + 0.45, 2.2], [w / 2 + 0.7, 1.7], [w / 2 + 0.7, 0]]); }, C.door, { depth: 0.9 });
    P.layer((g) => { for (let k = 0; k < 3; k++) D2.rect(g, w / 2 - 0.55 + k * 0.38, 0.1, 0.3, 1.9); }, P2.shade(C.door, 0.12), { depth: 0.4 });
    P.layer((g) => D2.ell(g, w / 2 + 0.42, 1.0, 0.07, 0.07), C.gold, { depth: 0.4 });
    for (const wx of [w * 0.2, w * 0.8]) {
      P.layer((g) => D2.rect(g, wx - 0.62, 1.15, 1.24, 1.2, 0.06), C.timber, { depth: 0.8 });
      P.layer((g) => D2.rect(g, wx - 0.48, 1.28, 0.96, 0.94, 0.04), '#3a3a50', { depth: 0.5 });
      P.layer((g) => { D2.rect(g, wx - 0.04, 1.28, 0.08, 0.94); D2.rect(g, wx - 0.48, 1.72, 0.96, 0.07); }, C.timber, { depth: 0.4 });
      P.layer((g) => { D2.rect(g, wx - 1.0, 1.1, 0.34, 1.3, 0.04); D2.rect(g, wx + 0.66, 1.1, 0.34, 1.3, 0.04); }, C.shutter, { depth: 0.7 });
      P.layer((g) => { D2.rect(g, wx - 0.7, 1.0, 1.4, 0.16, 0.04); }, '#c45a4a', { depth: 0.6 });                // a flower box
      P.glow((g) => D2.rect(g, wx - 0.48, 1.28, 0.96, 0.94));
    }
    P.marks('dot', { color: C.wallDeep, alpha: 0.35, size: 0.03, density: 0.3 });
    P.innerShade('#3a2010', { alpha: 0.25, blurPx: 12 });
  };
  const cottageSide = (w, h, win) => (P) => {
    P.gradient(P2.shade(C.plaster, -0.1), P2.shade(C.plaster, -0.02), 0.2);
    P.layer((g) => { D2.rect(g, 0, 0, w, 0.5); D2.rect(g, 0, h - 0.35, w, 0.35); D2.rect(g, 0, 0, 0.3, h); D2.rect(g, w - 0.3, 0, 0.3, h); D2.rect(g, w / 2 - 0.12, 0, 0.24, h); }, C.timber, { depth: 0.7 });
    if (win) { P.layer((g) => D2.rect(g, w * 0.25 - 0.45, 1.2, 0.9, 0.9, 0.05), C.timber, { depth: 0.7 }); P.layer((g) => D2.rect(g, w * 0.25 - 0.33, 1.32, 0.66, 0.66), '#3a3a50', { depth: 0.4 }); P.glow((g) => D2.rect(g, w * 0.25 - 0.33, 1.32, 0.66, 0.66)); }
    P.innerShade('#3a2010', { alpha: 0.28, blurPx: 12 });
  };
  const thatch = (P) => {
    const { box } = P; P.gradient(C.roofDeep, C.roofThatch, 0);
    P.layer((g) => { for (let r = 0; r < 9; r++) for (let k = 0; k < 16; k++) { const y = box.y0 + r * box.h / 9, x = box.x0 + (k + (r % 2) * 0.5) * box.w / 15; blob(g, [[x - 0.32, y + 0.1], [x - 0.2, y + 0.55], [x + 0.2, y + 0.55], [x + 0.32, y + 0.1], [x, y - 0.05]]); } }, P2.shade(C.roofThatch, 0.1), { depth: 0.5 });
    P.marks('tick', { color: C.roofDeep, alpha: 0.5, size: 0.05, density: 0.6, angle: 1.4 });
    P.innerShade('#3a2010', { alpha: 0.3, blurPx: 10 });
  };
  const brickPaint = (P) => { const { box } = P; P.gradient(C.brickDeep, C.brick, 0); P.layer((g) => { for (let r = 0; r < Math.ceil(box.h / 0.32); r++) for (let k = -1; k < Math.ceil(box.w / 0.6) + 1; k++) D2.rect(g, box.x0 + k * 0.6 + (r % 2) * 0.3 + 0.03, box.y0 + r * 0.32 + 0.03, 0.54, 0.26, 0.03); }, P2.shade(C.brick, 0.1), { depth: 0.4 }); P.innerShade('#3a1a10', { alpha: 0.3, blurPx: 8 }); };
  const flatTop = (col) => (P) => { P.fill(col); P.layer((g) => { const { box } = P; D2.rect(g, box.x0 + box.w * 0.2, box.y0 + box.h * 0.2, box.w * 0.6, box.h * 0.6, 0.05); }, '#1e1410', { depth: 0.4 }); };
  const CT = PLACES.home.cottage, CW = 6.4, CD = 5.0, CH = 3.2;
  stage.build('home', () => {
    EDGE = 0.05;
    const yaw = 0.12;
    const cot = prism(CT[0], CT[1] + CD / 2, yaw, CW, CD, CH, 3.1, { wall: [cottageFront(CW, CH), cottageSide(CD, CH, true), cottageSide(CW, CH, false), cottageSide(CD, CH, true)], roof: thatch }, { seed: 11 });
    H.glowing(cot.node);
    out.props.cottage = cot;
    out.cottageDoor = [CT[0] + Math.sin(yaw) * (CD / 2 + 0.3), 0, CT[1] + CD / 2 + 0.35];
    out.cottageWindow = [CT[0] - CW * 0.3, 1.7, CT[1] + CD / 2 + 0.1];
    prism(CT[0] + CW / 2 + 0.75, CT[1] - 0.6, yaw, 1.1, 1.1, 6.6, 0, { wall: brickPaint, roof: flatTop(C.brickDeep) }, { roof: 'flat', seed: 21, res: 1 });    // the chimney stack (cold: no smoke)
    put('woodpile', CT[0] - CW / 2 - 1.6, CT[1] + 1.2, { sway: 0, res: 1.2 });
    keep.push([CT[0], CT[1], 4.8], [PLACES.home.c[0], PLACES.home.c[1] + 2, 4.6]);
    // the edge of the wood behind and beside the cottage
    for (const [x, z, k] of [[-42, -5, 'oak'], [-30, -10, 'birch'], [-25, -8, 'oak'], [-45, 0, 'pine'], [-33, -15, 'pine'], [-27, -13, 'oak'], [-49, -3, 'birch'], [-21, -11, 'pine'], [-52, 4, 'oak'], [-56, -8, 'oak'], [-37, -6, 'pine']]) tree(k, x, z, { v: Math.round(x) & 1, scale: rr(0.9, 1.1) });
    group(-41, 7, ['bush', 'fern', 'rock', 'mushroom'], 0.7); group(-24, -3, ['bush', 'fern', 'rock'], 0.8); group(-38, 13, ['rock', 'fern', 'mushroom'], 0.6);
    for (let i = 0; i < 16; i++) { const x = rr(-52, -20), z = rr(-16, 14); if (free(x, z, 0.5) && dLane(x, z) > 2.4) put(R() < 0.6 ? 'fern' : 'mushroom', x, z, { scale: rr(0.7, 1.0), res: 0.9 }); }
  });
  // the yard's white pebbles (they shine in the moonlight; Hansel fills his pockets with them)
  const pebbleP = piece((g, ink) => { g.fillStyle = ink('#f4f1e6'); D2.ell(g, 0, 0.12, 0.2, 0.14); g.fillStyle = ink('#fffdf6', 'print'); D2.ell(g, -0.06, 0.16, 0.06, 0.04); }, 0.5, 0.32, 'pebble', { depth: 0.4 });
  const pebbleMats = H.printed(pebbleP[0], pebbleP[1], { res: 2.5 });
  const mkPebble = (x, z, s = 1) => { const m = makeCard(pebbleP[0], { materials: pebbleMats, paper: H.paper, thickness: 0.03, edgeWidth: 0.01, folds: [], contact: null, back: false }); m.scale.setScalar(s * 0.7); m.position.set(x, 0.02, z); m.rotation.x = -0.9; m.name = 'pebble'; H.scene.add(m); return m; };
  out.yardPebbles = []; for (let i = 0; i < 18; i++) { const a = R() * 6.28, d = 1.2 + R() * 3.4; out.yardPebbles.push(mkPebble(-31.5 + Math.cos(a) * d * 1.3, 5.2 + Math.sin(a) * d * 0.55, rr(0.8, 1.2))); }
  out.trailPebbles = []; for (let i = 0; i < 12; i++) { const [x, z] = laneAt(0.04 + i * 0.022); out.trailPebbles.push(mkPebble(x + rr(-0.3, 0.3), z + rr(-0.3, 0.3), 0.9)); }
  const sparkP = piece((g, ink) => { g.fillStyle = ink('#fff8d8'); blob(g, [[0, 0.32], [0.05, 0.05], [0.32, 0], [0.05, -0.05], [0, -0.32], [-0.05, -0.05], [-0.32, 0], [-0.05, 0.05]].map(([x, y]) => [x, y + 0.34]), 0.2); }, 0.7, 0.7, 'sparkle', { depth: 0.2 });
  const sparkMats = H.printed(sparkP[0], (P) => { sparkP[1](P); P.glow((g) => D2.ell(g, 0, 0.34, 0.3, 0.3)); }, { res: 2, cross: true });
  out.sparkles = (n, at) => Array.from({ length: n }, (_, i) => { const m = makeCard(sparkP[0], { materials: sparkMats, paper: H.paper, thickness: 0.02, edgeWidth: 0, folds: [], contact: null, back: 'mirror' }); m.scale.setScalar(0.5); const [x, y, z] = at(i); m.position.set(x, y, z); m.visible = false; m.name = 'sparkle'; H.scene.add(m); H.glowing(m); return m; });
  // breadcrumbs (they appear as Hansel drops them, and are gone when the children look for them)
  const crumbP = piece((g, ink) => { g.fillStyle = ink('#d9a866'); blob(g, [[-0.14, 0], [-0.1, 0.14], [0.06, 0.18], [0.15, 0.06], [0.1, -0.02]]); g.fillStyle = ink('#f4dfb0', 'print'); D2.ell(g, 0, 0.08, 0.06, 0.05); }, 0.45, 0.3, 'crumb', { depth: 0.4 });
  const crumbMats = H.printed(crumbP[0], crumbP[1], { res: 2.5 });
  out.crumbs = []; for (let i = 0; i < 22; i++) { const [x, z] = laneAt(0.03 + i * 0.016); const m = makeCard(crumbP[0], { materials: crumbMats, paper: H.paper, thickness: 0.03, edgeWidth: 0.01, folds: [], contact: null, back: false }); m.position.set(x + rr(-0.35, 0.35), 0.02, z + rr(-0.3, 0.3)); m.rotation.x = -1.0; m.rotation.y = rr(-0.5, 0.5); m.visible = false; m.name = 'crumb'; H.scene.add(m); out.crumbs.push(m); }

  // ---- the forest (R03, R05, R06, R10) -------------------------------------------------------------------------------------
  const OAK = PLACES.glade.oak;
  stage.build('forest', () => {
    EDGE = 0.05;
    keep.push([PLACES.glade.c[0], PLACES.glade.c[1], 4.0], [PLACES.ground.c[0], PLACES.ground.c[1], 3.0], [PLACES.candy.c[0], PLACES.candy.c[1] - 2, 9.5], [CT[0], CT[1], 6]);
    tree('oak', OAK[0], OAK[1], { v: 9, scale: 1.25, make: { h: 9, w: 8, col: C.moss } });          // the big oak of the glade
    keep.push([OAK[0], OAK[1], 2.2]);
    // the wood along the lane: dense behind it, sparse in front (the lens's side)
    for (let i = 0; i < 70; i++) {
      const u = i / 69, [lx, lz] = laneAt(0.1 + u * 0.78), back = i % 3 !== 0, off = back ? -rr(5.0, 12) : rr(4.0, 7.5), x = lx + rr(-2, 2), z = lz + off;
      if (!free(x, z, 1.2) || dLane(x, z) < 3.6 || Math.abs(z - 20) < 5 || x < -26) continue;
      if (!back) { put(R() < 0.5 ? 'fern' : R() < 0.5 ? 'bush' : 'rock', x, z, { scale: rr(0.6, 0.85), sway: 0.3, res: 0.8 }); continue; }
      const k = R(); tree(k < 0.45 ? 'oak' : k < 0.75 ? 'pine' : 'birch', x, z, { v: i % 2, scale: rr(0.95, 1.15) });
    }
    for (const [x, z, kinds] of [[-16, -2, ['bush', 'fern', 'rock', 'mushroom']], [-8, 8, ['fern', 'rock', 'mushroom']], [-3, -7, ['bush', 'fern', 'rock']], [10, -3, ['bush', 'fern', 'mushroom', 'rock']], [18, 9, ['fern', 'rock', 'mushroom']], [20, -1, ['bush', 'fern', 'rock']], [-20, 10, ['bush', 'fern', 'rock']], [6, 9, ['fern', 'mushroom', 'rock']]]) group(x, z, kinds, 0.8);
    // the glade: raspberry canes round its edge
    out.berryBushes = [];
    for (const [x, z] of [[0.2, -2.6], [7.6, -3.0], [8.4, -6.4], [-0.8, -6.0], [5.6, -7.6]]) out.berryBushes.push(put(K.bush({ w: rr(2.4, 3.0), col: C.fern, berries: C.berry }), x, z, { sway: 0.35, res: 1.3 }));
    for (let i = 0; i < 40; i++) { const x = rr(-24, 28), z = rr(-14, 14); if (free(x, z, 0.4) && dLane(x, z) > 2.2 && Math.abs(z - 20) > 5) put(R() < 0.5 ? 'fern' : R() < 0.5 ? 'mushroom' : 'rock', x, z, { scale: rr(0.6, 0.95), sway: 0.3, res: 0.8 }); }
    // the river: reeds and stones on both banks, a few trees beyond
    for (let i = 0; i < 22; i++) { const x = 10 + i * 2.2 + rr(-0.6, 0.6), near = i % 2 === 0, z = (near ? 23.6 : 15.6) + rr(-0.3, 0.3) + 0.6 * Math.sin(x * 0.2); if (x > 56) continue; put(R() < 0.7 ? 'reed' : 'rock', x, z, { scale: near ? rr(0.6, 0.8) : rr(0.8, 1.1), sway: 0.6, res: 1.0 }); }
    for (const [x, z, k] of [[44, 11, 'pine'], [52, 12, 'oak'], [8, 11, 'pine'], [58, 10, 'birch']]) tree(k, x, z, { v: 1, scale: 0.95 });
  });

  // ---- the witch's clearing (R07-R09) ------------------------------------------------------------------------------------------
  const HS = PLACES.candy.house, HW = 5.8, HD = 4.6, HH = 2.4;
  const cookieWall = (w, h, front) => (P) => {
    const { box, r } = P; P.gradient(C.cookieDeep, C.cookie, 0.2);
    P.layer((g) => { for (let k = 0; k < Math.ceil(w / 0.9); k++) for (let j = 0; j < Math.ceil(h / 0.9); j++) D2.rect(g, k * 0.9 + 0.06, j * 0.9 + 0.06, 0.78, 0.78, 0.12); }, P2.shade(C.cookie, 0.08), { depth: 0.5 });   // biscuit tiles
    P.marks('dot', { color: C.cookieDeep, alpha: 0.7, size: 0.035, density: 0.5 });
    P.layer((g) => { for (let k = 0; k < Math.ceil(w / 0.5); k++) D2.ell(g, k * 0.5 + 0.25, h - 0.1, 0.27, 0.2); }, C.icing, { depth: 0.6 });   // icing drips
    if (front) {
      P.layer((g) => { blob(g, [[w / 2 - 0.62, 0], [w / 2 - 0.62, 1.4], [w / 2 - 0.4, 1.85], [w / 2, 2.0], [w / 2 + 0.4, 1.85], [w / 2 + 0.62, 1.4], [w / 2 + 0.62, 0]]); }, C.choc, { depth: 0.9 });
      P.layer((g) => { for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) D2.rect(g, w / 2 - 0.5 + k * 0.52, 0.12 + j * 0.42, 0.46, 0.36, 0.05); }, P2.shade(C.choc, 0.12), { depth: 0.4 });
      for (const wx of [w * 0.18, w * 0.82]) { P.layer((g) => D2.ell(g, wx, 1.35, 0.52, 0.52), C.icing, { depth: 0.7 }); P.layer((g) => D2.ell(g, wx, 1.35, 0.4, 0.4), C.candyLemon, { depth: 0.5 }); P.layer((g) => { D2.rect(g, wx - 0.04, 0.95, 0.08, 0.8); D2.rect(g, wx - 0.4, 1.31, 0.8, 0.08); }, C.icing, { depth: 0.3 }); P.glow((g) => D2.ell(g, wx, 1.35, 0.4, 0.4)); }
      P.layer((g) => { for (let k = 0; k < 9; k++) D2.ell(g, 0.3 + k * (w - 0.6) / 8, 0.25, 0.17, 0.17); }, C.candyPink, { depth: 0.6 });   // a row of gumdrops along the foot
    } else {
      P.layer((g) => { D2.ell(g, w / 2, h * 0.55, 0.5, 0.5); }, C.icing, { depth: 0.7 }); P.layer((g) => D2.ell(g, w / 2, h * 0.55, 0.38, 0.38), C.candyMint, { depth: 0.5 });
      P.layer((g) => { for (let k = 0; k < 6; k++) D2.ell(g, 0.4 + k * (w - 0.8) / 5, 0.25, 0.16, 0.16); }, C.candyMint, { depth: 0.6 });
    }
    P.innerShade('#4a2410', { alpha: 0.25, blurPx: 10 });
  };
  const candyRoof = (P) => {
    const { box, r } = P; P.gradient(P2.shade(C.candyPink, -0.08), C.candyPink, 0);
    P.layer((g) => { for (let j = 0; j < 8; j++) for (let k = 0; k < 14; k++) { const x = box.x0 + (k + (j % 2) * 0.5) * box.w / 13, y = box.y0 + j * box.h / 8; blob(g, [[x - 0.3, y + 0.32], [x - 0.28, y + 0.05], [x, y - 0.06], [x + 0.28, y + 0.05], [x + 0.3, y + 0.32]]); } }, C.icing, { depth: 0.5 });
    P.layer((g) => { for (let k = 0; k < 26; k++) D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.85, 0.17, 0.17); }, C.candyMint, { depth: 0.6 });
    P.layer((g) => { for (let k = 0; k < 20; k++) D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.85, 0.15, 0.15); }, C.candyLemon, { depth: 0.6 });
    P.layer((g) => { for (let k = 0; k < 14; k++) D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.85, 0.15, 0.15); }, C.berry, { depth: 0.6 });
    P.innerShade('#5a2030', { alpha: 0.25, blurPx: 10 });
  };
  const OV = PLACES.candy.oven, OW = 3.2, OD = 3.0, OH = 2.3;
  const ovenFront = (w, h) => (P) => {
    brickPaint(P);
    P.layer((g) => { blob(g, [[w / 2 - 0.85, 0.25], [w / 2 - 0.85, 1.0], [w / 2 - 0.6, 1.55], [w / 2, 1.78], [w / 2 + 0.6, 1.55], [w / 2 + 0.85, 1.0], [w / 2 + 0.85, 0.25]]); }, '#3a2018', { depth: 0.9 });   // the mouth, dark
    P.layer((g) => { blob(g, [[w / 2 - 0.6, 0.25], [w / 2 - 0.45, 0.8], [w / 2 - 0.15, 0.55], [w / 2, 1.05], [w / 2 + 0.2, 0.6], [w / 2 + 0.45, 0.85], [w / 2 + 0.62, 0.25]]); }, '#f08a3a', { depth: 0.6 });   // the fire (hot)
    P.layer((g) => { blob(g, [[w / 2 - 0.35, 0.25], [w / 2 - 0.2, 0.6], [w / 2, 0.45], [w / 2 + 0.22, 0.65], [w / 2 + 0.35, 0.25]]); }, '#f7d060', { depth: 0.4 });
    P.glow((g) => { g.globalAlpha = 0.9; blob(g, [[w / 2 - 0.6, 0.25], [w / 2 - 0.45, 0.8], [w / 2, 1.05], [w / 2 + 0.45, 0.85], [w / 2 + 0.62, 0.25]]); });
    P.layer((g) => D2.rect(g, 0, h - 0.3, w, 0.3), C.brickDeep, { depth: 0.6 });
  };
  stage.build('candy', () => {
    EDGE = 0.05;
    const hs = prism(HS[0], HS[1] + HD / 2, 0.0, HW, HD, HH, 2.6, { wall: [cookieWall(HW, HH, true), cookieWall(HD, HH, false), cookieWall(HW, HH, false), cookieWall(HD, HH, false)], roof: candyRoof }, { seed: 31, res: 1.3 });
    H.glowing(hs.node);
    out.props.house = hs;
    // the oven: a brick box with its mouth (the fire inside), the chimney stack behind it; the only smoke in the tale
    const ov = prism(OV[0], OV[1] + OD / 2, -0.25, OW, OD, OH, 0, { wall: [ovenFront(OW, OH), brickPaint, brickPaint, brickPaint], roof: flatTop(C.brickDeep) }, { roof: 'flat', seed: 41, res: 1.3 });
    H.glowing(ov.node);
    out.props.oven = ov;
    prism(OV[0] + 0.35, OV[1] - 0.2, -0.25, 1.0, 1.0, 5.2, 0, { wall: brickPaint, roof: flatTop(C.brickDeep) }, { roof: 'flat', seed: 43, res: 1.1 });
    out.chimneyTop = [OV[0] + 0.35 - Math.sin(-0.25) * 0.5, 5.25, OV[1] - 0.2 - 0.5];
    out.ovenMouth = [OV[0] + Math.sin(-0.25) * (OD / 2 + 0.1), 0.9, OV[1] + OD / 2 + 0.05];
    // the cage: eight barred walls round Hansel, a cone roof with a ring; its door is a barred card on a pivot
    const CG = PLACES.candy.cage, cr = 1.35, n = 8, fp = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n; return [Math.cos(a) * cr, Math.sin(a) * cr + cr * Math.cos(Math.PI / n)]; }).map(([x, z]) => [x, -z]);
    const L0 = 2 * cr * Math.sin(Math.PI / n), barHoles = (front) => { const hs2 = []; const nb = front ? 0 : 3; for (let k = 0; k < nb; k++) { const x0 = L0 * (k + 0.5) / nb - 0.1; hs2.push([[x0, 0.3], [x0 + 0.2, 0.3], [x0 + 0.2, 2.2], [x0, 2.2]]); } return hs2; };
    const goldBars = (P) => { P.gradient('#b88a3a', '#d8aa4a', 0); P.innerShade('#4a3010', { alpha: 0.2, blurPx: 4 }); };
    const holes = {}; for (let i = 1; i < n; i++) holes[i] = barHoles(false);
    holes[0] = [[[0.1, 0.25], [L0 - 0.1, 0.25], [L0 - 0.1, 2.25], [0.1, 2.25]]];
    const cageNode = prismFold(fp, { h: 2.45, roof: 'pyramid', roofH: 0.9, paper: H.paper, thickness: 0.05, edgeWidth: 0.03, paints: { wall: goldBars, roof: goldBars }, holes, print: { pxPerUnit: 80, effects: 1 }, seed: 51 });
    const cg = H.popup(null, null, { node: cageNode, height: 3.3, x: CG[0], z: CG[1] + cr, yaw: 0.15, level: true, sway: 0 });
    const doorP = [[0, 0], [L0 - 0.16, 0], [L0 - 0.16, 1.92], [0, 1.92]], doorH = []; for (let k = 0; k < 3; k++) { const x0 = (L0 - 0.16) * (k + 0.5) / 3 - 0.07; doorH.push([[x0, 0.12], [x0 + 0.14, 0.12], [x0 + 0.14, 1.8], [x0, 1.8]]); }
    const door = makeCard(doorP, { paint: (P) => { goldBars(P); P.layer((g) => { const s = 0.11; blob(g, Array.from({ length: 10 }, (_, k) => { const a = Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? s * 0.45 : s; return [L0 - 0.36 + Math.cos(a) * rr2, 0.95 + Math.sin(a) * rr2]; })); }, '#6a4a1a', { depth: 0.4 }); }, holes: doorH, paper: H.paper, thickness: 0.05, edgeWidth: 0.03, pxPerUnit: 90, seed: 53, folds: [], contact: null, back: 'mirror' });
    const doorPv = new THREE.Group(); doorPv.position.set(-L0 / 2 + 0.08, 0.28, 0.06); doorPv.add(door); cageNode.add(doorPv);
    out.props.cage = { hd: cg, doorPv, at: [CG[0], 0, CG[1]] };
    // the garden: lollipops, gumdrops, candy canes
    for (const [x, z, k] of [[25, -8, 'lolly'], [29, -10.5, 'lolly'], [38.5, -10, 'lolly'], [44.5, -8, 'lolly'], [23.5, -4.5, 'gumdrop'], [24.5, 2, 'cane'], [26.5, 3.4, 'gumdrop'], [44, -0.5, 'gumdrop'], [45, 2.4, 'cane'], [38, 3.2, 'gumdrop'], [31, -10.8, 'gumdrop'], [41.5, -10.5, 'gumdrop'], [21.5, -1, 'lolly'], [47, -3.5, 'lolly']]) put(k, x, z, { sway: k === 'lolly' ? 0.2 : 0, res: 1.2, cross: k === 'lolly' ? 'half' : false });
    for (const [x, z, k] of [[22, -12, 'oak'], [28, -15, 'pine'], [36, -15, 'oak'], [44, -14, 'pine'], [49, -8, 'oak'], [50, 1, 'pine'], [18, -8, 'pine']]) tree(k, x, z, { v: 0, scale: 1.0 });
  });
  // the missing candies Hansel puts back on the roof: on the front slope, shown when the story reaches them
  out.roofCandies = [];
  {
    const hs = out.props.house, tri = hs.node.children[0];
    const cp = piece((g, ink) => { g.fillStyle = ink(C.candyLemon); D2.ell(g, 0, 0.2, 0.2, 0.2); g.fillStyle = ink(C.icing, 'print'); D2.ell(g, -0.06, 0.26, 0.06, 0.05); }, 0.5, 0.45, 'roof candy');
    const yawH = 0.0, roofAt = (dx, up) => [HS[0] + dx, HH + up * 2.3, HS[1] + HD / 2 - up * (HD / 2) + 0.12];
    for (let i = 0; i < 4; i++) {
      const m = makeCard(cp[0], { paint: cp[1], paper: H.paper, thickness: 0.03, edgeWidth: 0.01, pxPerUnit: 90, seed: 60 + i, folds: [], contact: null, back: false });
      const [x, y, z] = roofAt(-1.6 + i * 1.05, 0.22 + (i % 2) * 0.12); m.position.set(x, y, z); m.rotation.x = -Math.atan2(HD / 2, 2.6) * 0.6; m.name = 'roof candy'; m.visible = false; H.scene.add(m); out.roofCandies.push(m);
    }
  }
  // smoke puffs above the oven chimney (paper puffs that climb and drift; the oven is hot)
  const puffP = piece((g, ink) => { g.fillStyle = ink('#e8e2da'); blob(g, [[-0.5, 0.1], [-0.55, 0.45], [-0.25, 0.75], [0.15, 0.78], [0.5, 0.5], [0.45, 0.1]]); g.fillStyle = ink('#f6f2ea'); blob(g, [[-0.3, 0.35], [-0.2, 0.62], [0.1, 0.65], [0.25, 0.4]]); }, 1.3, 1.0, 'smoke puff', { depth: 0.5, soft: 0.1 });
  const puffMats = H.printed(puffP[0], puffP[1], { res: 1.6, cross: true });
  out.puffs = Array.from({ length: 6 }, (_, i) => { const m = makeCard(puffP[0], { materials: puffMats, paper: H.paper, thickness: 0.03, edgeWidth: 0.015, folds: [], contact: null, back: 'mirror' }); m.name = 'smoke'; m.visible = false; H.scene.add(m); return m; });

  return { C, K, LANE, laneAt, laneU, dLane, out, PLACES, piece };
}
