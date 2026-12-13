// 황소와 개구리 / the world: a pond and a meadow on one printed page, in this tale's own palette. One model world at one
// scale: the frogs' pond on the left (lily pads, reeds, cattails), a sandy track out of it, and the meadow on the right
// where the ox grazes (grass, daisies, clover, an oak). Far hills close the top.
//   sets    'pond' stands from the opening on (with the far hills); 'meadow' lies flat until the babies go there (R02),
//           folds when they run home (R04) and rises again for R07; 'night' (a moon and stars on stalks behind the
//           pond) rises for R08, when the light goes from day to night
//   ground  the printed page; on it the water and its muddy rim, the lily pads and the track, as flat layers of paper
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#b7c98c', wash: '#a9bf7c', washDeep: '#97b06c', washPale: '#c8d6a0', sand: '#e6dcb4', sandDeep: '#d2c497',
  water: '#8ec0cc', waterDeep: '#6e9fb6', waterLit: '#b6dbe0', mud: '#b6a27a', mudDeep: '#93805c',
  pad: '#6d9a4c', padLit: '#86b25c', padDeep: '#527a3a', lily: '#f2a6b8', lilyDeep: '#e08aa2', cream: '#fbf3dc', gold: '#f0c44e',
  reed: '#7f9a4a', reedDeep: '#62803c', cattail: '#7a5232', iris: '#8c7cb8', irisDeep: '#6f5f9e',
  grass: '#7fa650', grassLit: '#97bc62', grassDeep: '#5f8a40', olive: '#8b9a4c', sage: '#9daa7b', leaf: '#a3b45c',
  stone: '#b3ad98', stoneDeep: '#8f8a76', bark: '#7c583e', barkLit: '#987352', oak: '#5f8f4a', oakDeep: '#477538', oakLit: '#7aa85a',
  coral: '#e26c5c', lavender: '#8c7cb8', ink: '#2e241c',
  hillA: '#a9c08a', hillB: '#98b384', hillC: '#8ba48a', hillD: '#83968e',
  moon: '#f7ebb8', star: '#f8e7a0', starDeep: '#e7cf7a', night: '#3a4a7a',
};
export const WATER_Y = 0.035, PAD_Y = 0.055, TRACK_Y = 0.05;
export const POND = { x: -10, z: 1.4, rx: 7.6, rz: 4.9 };
/** the lily pads: [x, z, r]; the frogs' own are named */
export const PADS = {
  p1: [-12.6, 4.0, 0.62], p2: [-10.5, 4.65, 0.62], p3: [-8.5, 4.05, 0.62], mom: [-10.4, 2.2, 0.95], bank: [-4.9, 4.3, 0.72], uncle: [-6.9, 2.9, 0.75],
};
const DECO_PADS = [[-14.6, 1.2, 0.8], [-6.6, 0.6, 0.7], [-12.8, -1.2, 0.9], [-8.2, -1.6, 0.75], [-15.4, 3.4, 0.6], [-11.6, 0.6, 0.5], [-4.6, 2.2, 0.5], [-16.2, -0.6, 0.55], [-9.4, -0.2, 0.45], [-13.4, 5.4, 0.45]];
export const TRACK_PTS = [[-3.2, 3.7], [-1.2, 3.4], [1.2, 3.0], [3.8, 2.4], [6.2, 1.9], [8.6, 1.5]];
export const OX0 = { x: 13, z: -1.6, yaw: 90 };

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#2a3a14', gap = '#3f4a24', lip = 0.6, lipColor = '#e8f0c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));
  const fan = (n, w, h, { spread = 0.75, lo = 0.6 } = {}) => Array.from({ length: n }, (_, i) => {
    const u = n === 1 ? 0.5 : i / (n - 1);
    return { u, x: (u - 0.5) * w * 0.5, L: h * (lo + (1 - lo) * Math.sin(u * Math.PI)) * rr(0.86, 1.08), bend: (u - 0.5) * w * spread + rr(-0.18, 0.18), k: R() };
  }).sort((a, b) => a.k - b.k);

  // ---- the pieces (each returns [outline, print]) ----------------------------------------------------------------------
  const K = {
    tuft({ w = 2.2, h = 1.6, n = 8, cols = [C.grass, C.grassLit, C.grassDeep] } = {}) {
      const B = fan(n, w, h).map((b, i) => ({ ...b, wd: rr(0.28, 0.4), col: cols[i % cols.length] }));
      return piece((g, ink) => {
        for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd); }
        g.fillStyle = ink(P2.shade(cols[2], -0.06)); D2.ell(g, 0, 0.08, w * 0.34, 0.24);
      }, w * 1.5 + 1.2, h * 1.12 + 0.3, 'grass tuft', { depth: 0.55, gap: P2.shade(cols[2], -0.45) });
    },
    tall({ w = 1.7, h = 3.2, n = 6, cols = [C.olive, C.grass, C.sage], heads = 2, head = '#d9c27a' } = {}) {
      const B = fan(n, w, h, { spread: 0.95, lo: 0.72 }).map((b, i) => ({ ...b, wd: rr(0.32, 0.44), col: cols[i % cols.length], ear: i < heads }));
      return piece((g, ink) => {
        for (const b of B) {
          g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd, b.ear ? 0.62 : 0.8);
          if (b.ear) { const a = Math.atan2(b.L * 0.5, b.bend * 0.7) - Math.PI / 2; g.fillStyle = ink(head); D2.ell(g, b.x + b.bend * 1.04, b.L + 0.16, 0.18, 0.46, a); }
        }
        g.fillStyle = ink(P2.shade(cols[1], -0.1)); D2.ell(g, 0, 0.08, w * 0.36, 0.26);
      }, w * 1.9 + 1.4, h * 1.14 + 0.9, 'tall grass', { depth: 0.55, gap: P2.shade(cols[1], -0.5) });
    },
    // reeds with cattails: long blades, brown velvet heads on stems
    reeds({ h = rr(3.4, 4.4), n = 7 } = {}) {
      const B = fan(n, 1.8, h, { spread: 0.6, lo: 0.7 }), heads = [-0.35, 0.15, 0.55].map((x) => ({ x: x + rr(-0.1, 0.1), L: h * rr(0.9, 1.12), b: rr(-0.25, 0.25) }));
      return piece((g, ink) => {
        for (const s of heads) { g.fillStyle = ink(C.reedDeep); ribbon(g, [[s.x, 0], [s.x + s.b * 0.4, s.L * 0.5], [s.x + s.b, s.L + 0.4]], 0.09, 0.07); }
        for (const s of heads) { g.fillStyle = ink(C.cattail); D2.ell(g, s.x + s.b * 0.95, s.L, 0.15, 0.42); }
        for (const b of B) { g.fillStyle = ink(b.k < 0.5 ? C.reed : C.grassLit); blade(g, b.x, b.L, b.bend, 0.26, 0.85); }
        g.fillStyle = ink(P2.shade(C.reedDeep, -0.1)); D2.ell(g, 0, 0.08, 0.7, 0.22);
      }, 3.0, h * 1.25 + 0.6, 'reeds', { depth: 0.6, gap: P2.shade(C.reedDeep, -0.45) });
    },
    // irises: strap leaves and violet flowers
    iris({ h = rr(1.8, 2.4) } = {}) {
      const S = [-0.4, 0.1, 0.5].map((x) => ({ x: x + rr(-0.1, 0.1), L: h * rr(0.75, 1), b: rr(-0.2, 0.2) })), LV = fan(5, 1.4, h * 0.75);
      return piece((g, ink) => {
        for (const b of LV) { g.fillStyle = ink(C.reed); blade(g, b.x, b.L, b.bend, 0.24); }
        for (const s of S) { g.fillStyle = ink(C.reedDeep); ribbon(g, [[s.x, 0], [s.x + s.b, s.L]], 0.08, 0.07); }
        for (const s of S) { g.fillStyle = ink(C.iris); for (let k = 0; k < 3; k++) P2.fillLeaf(g, s.x + s.b, s.L, 0.26, Math.PI / 2 + (k - 1) * 1.2, 0.5); g.fillStyle = ink(C.gold); D2.ell(g, s.x + s.b, s.L - 0.02, 0.06, 0.06); }
      }, 2.6, h * 1.3 + 0.4, 'iris', { depth: 0.7 });
    },
    daisies({ w = rr(2.0, 2.8), petal = C.cream, eye = C.gold } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.15), r: rr(0.2, 0.28), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.grassDeep); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.45], [-w * 0.15, 0.7], [w * 0.14, 0.62], [w * 0.4, 0.5], [w * 0.5, 0]]);
        for (const f of F) for (const [c, k] of [[C.grass, undefined], [P2.shade(C.grass, -0.03), 'print']]) { g.fillStyle = ink(c, k); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 8; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 4, 0.36); }
        for (const f of F) { g.fillStyle = ink(eye); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1.2, 1.8, 'daisies', { depth: 0.8 });
    },
    pinks({ w = rr(1.8, 2.4) } = {}) { return K.daisies({ w, petal: '#f4b6c6', eye: C.cream }); },
    clover({ n = 3 + Math.floor(R() * 2) } = {}) {
      const S = Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.46 + rr(-0.07, 0.07), h: rr(0.42, 0.78), t: rr(-0.3, 0.3) })).sort((a, b) => b.h - a.h);
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(C.grass, -0.1)); blob(g, [[-n * 0.27 - 0.2, 0], [-n * 0.22, 0.26], [0, 0.4], [n * 0.22, 0.26], [n * 0.27 + 0.2, 0]]);
        for (const s of S) { g.fillStyle = ink(C.grass); ribbon(g, [[s.x * 0.7, 0.1], [s.x, s.h]], 0.2, 0.16); }
        for (const s of S) { g.fillStyle = ink(C.leaf); for (let k = 0; k < 3; k++) { const a = s.t + Math.PI / 2 + (k - 1) * 2.1; D2.ell(g, s.x + Math.cos(a) * 0.17, s.h + Math.sin(a) * 0.17, 0.2, 0.17, a); } }
        for (const s of S) { g.fillStyle = ink('#f3eef8', 'print'); D2.ell(g, s.x, s.h, 0.06, 0.06); }
      }, n * 0.5 + 1.4, 1.5, 'clover', { depth: 0.6, gap: P2.shade(C.grass, -0.3) });
    },
    rock({ w = rr(1.6, 2.6), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.08, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.marks('dab', { color: C.sage, alpha: 0.6, size: 0.07, density: 0.3 });
        P.innerShade('#2a2a1a', { alpha: 0.3, blurPx: 8 });
      }];
    },
    pebble() { return K.rock({ w: rr(0.6, 1.0) }); },
    shrub({ w = rr(2.8, 3.8), col = pick([C.oak, C.grassDeep, C.olive]) } = {}) {
      const h = w * rr(0.58, 0.68);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6 + Math.floor(R() * 2), depth: 0.17 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 24; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.18 + r() * 0.8) * box.h; P2.fillLeaf(g, x, y, w * (0.1 + r() * 0.05), r() * 6.28, 0.34); } }, P2.shade(col, 0.16), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 8; i++) { const x = box.x0 + (0.1 + r() * 0.8) * box.w, y = box.y0 + (0.25 + r() * 0.6) * box.h; D2.ell(g, x, y, w * 0.03, w * 0.03); } }, pick([C.cream, C.lily, C.gold]), { depth: 0.6 });
        P.innerShade('#1f2e10', { alpha: 0.3, blurPx: 9 });
      }];
    },
    // a round oak for the far rows and the meadow: a trunk, a lumpy crown in three greens
    oak({ h = rr(7, 9), w = rr(6, 7.5) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.3], [-0.1, h * 0.55]], 0.9, 0.55);
        ribbon(g, [[-0.05, h * 0.42], [-w * 0.18, h * 0.6]], 0.38, 0.2); ribbon(g, [[0.05, h * 0.45], [w * 0.2, h * 0.62]], 0.36, 0.2);
        g.fillStyle = ink(C.oakDeep); blob(g, [[-w / 2, h * 0.58], [-w * 0.46, h * 0.82], [-w * 0.2, h * 0.98], [w * 0.12, h], [w * 0.42, h * 0.88], [w / 2, h * 0.62], [w * 0.2, h * 0.5], [-w * 0.2, h * 0.5]]);
        g.fillStyle = ink(C.oak); blob(g, [[-w * 0.38, h * 0.66], [-w * 0.3, h * 0.86], [-w * 0.05, h * 0.94], [w * 0.28, h * 0.85], [w * 0.34, h * 0.66], [0, h * 0.6]]);
        g.fillStyle = ink(C.oakLit); blob(g, [[-w * 0.24, h * 0.78], [-w * 0.1, h * 0.88], [w * 0.12, h * 0.86], [w * 0.16, h * 0.76], [-w * 0.05, h * 0.72]]);
      }, w + 0.8, h + 0.4, 'oak');
    },
    hill(k, w = 46) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 5, h: 7 - k * 1.4, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.6, 0.8, 0.7); D2.rect(g, x - 0.07, y, 0.14, 0.5); } }, P2.shade(col, -0.18), { depth: 0.5 });
      P.innerShade('#26341a', { alpha: 0.2, blurPx: 10 });
    }]; },
    // the night: a crescent moon and stars, cut out and stood up on thin stalks behind the pond
    moon() {
      return piece((g, ink) => {
        g.fillStyle = ink(C.reedDeep); D2.rect(g, -0.07, 0, 0.14, 6.45, 0.05);
        g.fillStyle = ink(C.moon); g.beginPath(); g.arc(0, 7.3, 1.25, 0, Math.PI * 2); g.arc(0.55, 7.55, 1.05, 0, Math.PI * 2, true); g.fill('evenodd');
      }, 2.8, 8.7, 'moon', { depth: 0.8, gap: C.night });
    },
    star({ h = rr(3.5, 6.5), r = rr(0.32, 0.5) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.reedDeep); D2.rect(g, -0.04, 0, 0.08, h, 0.03);
        g.fillStyle = ink(C.star); g.beginPath(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * 0.45 : r; g.lineTo(Math.cos(a) * q, h + Math.sin(a) * q); } g.closePath(); g.fill();
        g.fillStyle = ink(C.starDeep, 'print'); D2.ell(g, 0, h, r * 0.2, r * 0.2);
      }, 1.2, h + 0.7, 'star', { depth: 0.6 });
    },
  };

  // ---- the page ------------------------------------------------------------------------------------------------------------
  const TRACK = P2.pathLine(TRACK_PTS, { step: 0.4 });
  const pondPts = (k = 1, n = 56) => { const out = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w = 1 + 0.06 * Math.sin(a * 3 + 0.6) + 0.05 * Math.sin(a * 5 + 2) + 0.03 * Math.sin(a * 9); out.push([POND.x + Math.cos(a) * POND.rx * w * k, POND.z + Math.sin(a) * POND.rz * w * k]); } return out; };
  const inPoly = (x, z, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
  const RIM = pondPts(1.1), WATER = pondPts(1);
  H.printGround(({ g, ppu, X, Z, rnd, washes, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    for (let k = 0; k < 2200; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.6 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : P2.rgba('#f4f8e0', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => {
      const n = 3 + Math.floor(rnd() * 3);
      for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : rnd() < 0.5 ? C.olive : C.grassLit, 0.7); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 9; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 6 - rnd() * 6); g.stroke(); }
    }, { n: 12000, inside: 0.6, outside: 0.02 });
  }, { ppu: 26, seed: 37 });
  // flat layers of paper on the page: the mud rim, the water, the track (printed finer than the page: the lens comes close)
  const flat = (poly, paint, ppu, name, y, rim = '#eef2d8') => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint: (P) => { paint(P); P.rim({ width: 0.04, color: rim, dark: P2.shade(C.mudDeep, -0.1), darkWidth: 0.011 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: ppu, seed: 77 + Math.round(y * 1000), folds: [] });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; m.receiveShadow = true; H.scene.add(m); return m;
  };
  flat(RIM, (P) => { P.gradient(P2.shade(C.mud, -0.05), P2.shade(C.mud, 0.06), 0.5); P.marks('dot', { color: C.mudDeep, alpha: 0.5, size: 0.05, density: 0.35 }); P.innerShade('#4a3a20', { alpha: 0.2, blurPx: 10 }); }, 40, 'pond rim', WATER_Y - 0.012, '#d9cfa6');
  flat(WATER, (P) => {
    const { box, r, g } = P;
    P.gradient(C.waterDeep, C.water, 0.7);
    P.draw(() => {
      g.lineCap = 'round';
      for (let i = 0; i < 70; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, L = 0.5 + r() * 1.4; g.strokeStyle = P2.rgba(r() < 0.6 ? C.waterLit : '#e8f6f4', 0.55); g.lineWidth = 0.05; g.beginPath(); g.moveTo(x - L / 2, y); g.quadraticCurveTo(x, y + 0.08, x + L / 2, y); g.stroke(); }
    });
    P.innerShade('#2a4a5a', { alpha: 0.28, blurPx: 18 });
  }, 46, 'pond water', WATER_Y, '#cfe6e4');
  const lanePoly = (() => { const L = [], Rt = [], p = TRACK.pts; p.forEach(([x, z], i) => { const [ax, az] = p[Math.max(0, i - 1)], [bx, bz] = p[Math.min(p.length - 1, i + 1)], tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1, w = 0.85 + 0.18 * Math.sin(i * 0.9); L.push([x - tz / n * w, z + tx / n * w]); Rt.push([x + tz / n * w, z - tx / n * w]); }); return [...L, ...Rt.reverse()]; })();
  flat(lanePoly, (P) => { P.gradient(P2.shade(C.sand, -0.04), P2.shade(C.sand, 0.03), 0.6); P.marks('dot', { color: C.sandDeep, alpha: 0.7, size: 0.04, density: 0.5 }); P.marks('dot', { color: '#fffaf0', alpha: 0.6, size: 0.03, density: 0.3 }); P.innerShade('#5a4a20', { alpha: 0.14, blurPx: 10 }); }, 70, 'track', TRACK_Y);
  // the lily pads: flat round leaves with a notch cut to the middle (a cut, so it reads as a gap onto the water)
  const pad = ([x, z, r], i, flower = false) => {
    const a0 = R() * 6.28, pts = []; for (let k = 0; k <= 40; k++) { const a = a0 + 0.42 + k / 40 * (Math.PI * 2 - 0.84); pts.push([Math.cos(a) * r, Math.sin(a) * r]); } pts.push([0, 0]);
    const m = makeCard(pts, { paint: (P) => { P.gradient(C.padDeep, C.padLit, 0.3); P.draw((g) => { g.strokeStyle = P2.rgba(C.padDeep, 0.6); g.lineWidth = 0.025; for (let k = 0; k < 9; k++) { const a = a0 + 0.6 + k / 9 * 5.2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9); g.stroke(); } }); P.innerShade('#1f3a10', { alpha: 0.22, blurPx: 7 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0.012, edgeColor: C.padLit, pxPerUnit: 120, seed: 300 + i, folds: [] });
    m.rotation.x = -Math.PI / 2; m.position.set(x, PAD_Y, z); m.name = `lily pad ${i}`; m.castShadow = true; m.receiveShadow = true; H.scene.add(m); return m;
  };
  const pads = {}; Object.entries(PADS).forEach(([k, v], i) => { pads[k] = pad(v, i); });
  DECO_PADS.forEach((v, i) => pad(v, 20 + i));

  // ---- placement ------------------------------------------------------------------------------------------------------------
  const dSeg = (x, z, x0, z0, x1, z1) => { const vx = x1 - x0, vz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * vx + (z - z0) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(x - x0 - vx * t, z - z0 - vz * t); };
  const clearOf = (list) => (x, z, m = 0) => list.every((k) => (k.length === 3 ? Math.hypot(x - k[0], z - k[1]) > k[2] + m : dSeg(x, z, k[0], k[1], k[2], k[3]) > k[4] + m));
  const OXZONE = [[8.6, -1.6, 18.6, -1.6, 2.6], [11.2, 0.6, 3.4], [15.2, 4.2, 2.8], [7.4, 2.6, 2.6]];       // the ox (both his places) and the frogs' ground in the meadow
  const BANK = [[-3.6, 3.6, 1.2, 3.2, 2.3]];
  const TR = []; for (let i = 0; i < TRACK.pts.length - 1; i += 2) TR.push([...TRACK.pts[i], ...TRACK.pts[Math.min(TRACK.pts.length - 1, i + 2)], 1.5]);
  const free = clearOf([...OXZONE, ...BANK, ...TR]);
  const wet = (x, z, m = 0.6) => inPoly(x, z, pondPts(1.1 + m / 6));
  const LOW = (x, z) => z > 6.0;           // the lens's corridor in front of the stage: low things only
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.45, edge: EDGE, ...o }); };
  const RANK = ['oak', 'reeds', 'shrub', 'tall', 'iris', 'rock', 'tuft', 'daisies', 'pinks', 'clover', 'pebble'];
  const SWAY = { oak: 0.08, reeds: 0.6, shrub: 0.3, tall: 0.75, iris: 0.4, rock: 0, pebble: 0, tuft: 0.6, daisies: 0.45, pinks: 0.45, clover: 0.3 };
  const SHORT = { tall: 'tuft', shrub: 'rock', reeds: 'iris', oak: 'tuft', iris: 'clover' };
  const group = (x, z, kinds, size = 1) => {
    kinds = kinds.split(' ').sort((a, b) => RANK.indexOf(a) - RANK.indexOf(b));
    clusterLayout(x, z, { n: kinds.length, size: size * 5.0, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
      if (!free(c.x, c.z, 0.3) || wet(c.x, c.z, 0)) return;
      const low = LOW(c.x, c.z), kind = low ? (SHORT[kinds[i]] || kinds[i]) : kinds[i];
      put(kind, c.x, c.z, { scale: kind === 'oak' ? size : Math.min(low ? 0.8 : 9, c.scale * size), sway: SWAY[kind], cross: kind === 'oak' });
    });
  };

  // ---- the pond (stands from the opening on), with the far hills -------------------------------------------------------------
  stage.build('pond', () => {
    EDGE = 0.04;
    // reeds and cattails along the back of the pond, irises at its sides
    for (let i = 0; i < 14; i++) {
      const a = Math.PI * (1.08 + 0.84 * i / 13), x = POND.x + Math.cos(a) * POND.rx * 1.08 + rr(-0.4, 0.4), z = POND.z + Math.sin(a) * POND.rz * 1.1 - rr(0.2, 0.9);
      put(i % 3 === 1 ? 'iris' : 'reeds', x, z, { sway: i % 3 === 1 ? 0.4 : 0.6, res: 1.3 });
    }
    for (const [x, z, k] of [[-18.2, 2.6, 'reeds'], [-17.4, 4.6, 'iris'], [-16.6, 6.4, 'tuft'], [-3.2, -0.6, 'reeds'], [-2.6, 0.8, 'iris'], [-4.4, -2.4, 'reeds'], [-13.6, 7.0, 'clover'], [-7.6, 6.9, 'clover'], [-10.6, 7.3, 'pebble']]) put(k, x, z, { sway: SWAY[k], res: 1.3, scale: LOW(x, z) ? 0.7 : 1 });
    // water lilies on a few pads (pink flowers: small cut pieces standing on the leaves)
    for (const [x, z] of [[-14.6, 1.2], [-12.8, -1.2], [-6.6, 0.6], [-15.4, 3.4]]) put(piece((g, ink) => { g.fillStyle = ink(C.lily); for (let k = 0; k < 7; k++) P2.fillLeaf(g, 0, 0.12, 0.42, Math.PI / 2 + (k - 3) * 0.42, 0.42); g.fillStyle = ink(C.cream); for (let k = 0; k < 4; k++) P2.fillLeaf(g, 0, 0.12, 0.28, Math.PI / 2 + (k - 1.5) * 0.45, 0.42); g.fillStyle = ink(C.gold); D2.ell(g, 0, 0.2, 0.08, 0.06); }, 1.0, 0.65, 'water lily', { depth: 0.6 }), x + 0.15, z + 0.1, { sway: 0.15, res: 2 });
    group(-20.5, -4.5, 'oak shrub tall tuft rock', 1.0);
    group(-12.5, -8.5, 'shrub tall tuft reeds rock', 1.0);
    group(-4.5, -7.0, 'oak tall tuft pinks pebble', 0.95);
    group(-22, 6.5, 'shrub tall tuft daisies', 0.9);
    group(-1.5, 8.5, 'tuft clover pebble daisies', 0.7);
    group(-17.5, 9.2, 'tuft daisies pebble', 0.7);
    group(-25.5, -0.5, 'tall shrub tuft rock', 1.05);
    group(-8.5, -12.5, 'oak shrub tall tuft', 1.05);
    for (let i = 0; i < 46; i++) {
      const x = rr(-28, 1), z = rr(-14, 11);
      if (!free(x, z, 0.5) || wet(x, z, 0.8)) continue;
      const k = R(), low = LOW(x, z), kind = k < 0.55 ? 'tuft' : k < 0.72 ? 'pebble' : k < 0.86 ? 'daisies' : low ? 'clover' : 'tall';
      put(kind, x, z, { scale: low ? rr(0.5, 0.7) : rr(0.6, 0.95), sway: SWAY[kind], res: 0.8 });
    }
    H.stack(-6, -30, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 64); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.6 });
    H.stack(26, -27, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 46); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.2, res: 0.6 });
  });

  // ---- the meadow (rises when the babies go there) ----------------------------------------------------------------------------
  stage.build('meadow', () => {
    EDGE = 0.04;
    group(20.5, -9.5, 'oak shrub tall tuft rock', 1.05);
    group(8.5, -9.0, 'shrub tall tuft pinks daisies', 1.0);
    group(24.5, 1.5, 'tall shrub tuft rock daisies', 1.0);
    group(3.5, -4.5, 'tall tuft daisies clover pebble', 0.9);
    group(21.5, 8.0, 'tuft daisies clover pebble', 0.8);
    group(2.0, 8.0, 'tuft clover pinks', 0.7);
    group(10.5, 8.6, 'tuft daisies pebble clover', 0.7);
    group(28, -6, 'tall shrub tuft', 1.1);
    group(14.5, -12.5, 'oak tall tuft', 1.1);
    for (let i = 0; i < 70; i++) {
      const x = rr(2, 30), z = rr(-14, 11);
      if (!free(x, z, 0.6)) continue;
      const k = R(), low = LOW(x, z), kind = k < 0.5 ? 'tuft' : k < 0.64 ? 'clover' : k < 0.8 ? 'daisies' : k < 0.88 ? 'pinks' : low ? 'clover' : 'tall';
      put(kind, x, z, { scale: low ? rr(0.5, 0.7) : rr(0.6, 0.95), sway: SWAY[kind], res: 0.8 });
    }
    // small things at the frogs' height along the track's edges
    for (let i = 0; i < 10; i++) { const p = TRACK.pts[Math.min(TRACK.pts.length - 1, 4 + i * 3)]; if (!p) break; const sd = i % 2 ? 1 : -1; put(i % 3 === 0 ? 'pebble' : 'clover', p[0] + rr(-0.2, 0.2), p[1] + sd * rr(1.25, 1.5), { scale: rr(0.6, 0.85), sway: 0.3, res: 1.6 }); }
  });

  // ---- the night: the moon and stars on stalks behind the pond ----------------------------------------------------------------
  stage.build('night', () => {
    EDGE = 0.03;
    put('moon', -16.5, -6.5, { sway: 0.05, res: 1.4 });
    for (const [x, z] of [[-6.5, -6.2], [-10.8, -7.4], [-2.2, -5.4], [-20.5, -3.8], [-13.6, -5.4], [-0.5, -8.4], [-8.4, -9.6], [-18.8, -8.6], [-4.2, -10.2]]) put('star', x, z, { sway: 0.25, res: 1.6 });
  });

  return { C, K, TRACK, pads, POND, PADS, OX0, free, put, inPond: (x, z) => inPoly(x, z, WATER) };
}
