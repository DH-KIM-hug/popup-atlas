// 개미와 베짱이 / the world: a meadow at insect scale, printed and cut in this tale's own palette. Grass blades stand
// like trees, a daisy is a parasol, a grain of wheat is a boulder; the ants' trail runs from a fallen wheat ear to the
// ants' storehouse (창고), a small wooden barn with a gable front. The seasons re-dress the same page:
//   sets    'home'    the storehouse and its stones: stands from the opening to the end
//           'meadow'  summer grass, flowers, clover, the wheat and the leaf the grasshopper sings on: up R01-R05,
//                     folds flat for the snow (R06), rises again for spring (R10)
//           'autumn'  orange and red bushes, acorn heaps, two maple saplings: rises R05, folds R06
//           'winter'  snow drifts (nested sails), bare stalks, snowy stones: rises R06, folds R10
//   snow    the ground's snow is flat white sheets that spread out from their middles as it settles (R06) and shrink
//           as it melts (R10); caps of snow spread on the roof the same way
//   house   a solid folded volume: gable front and back, two side walls, two roof planes, a floor. The front wall is a
//           flap hinged at its foot: it swings down onto the page to show the store inside (R08-R09, a pop-up book's
//           cutaway), and the door on it swings open on its own hinge (R06-R07)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2, line } from '../../lib/actor.js';

export const C = {
  ground: '#cfdc9c', wash: '#bfd18a', washDeep: '#a9c172', washPale: '#e1e8b8', path: '#eadbb2', pathDeep: '#d6c08e',
  grass: '#7fae4a', grassDeep: '#5e8f3a', grassLit: '#a3c766', sage: '#9db87a', clover: '#6aa04a', olive: '#8b9a4c',
  petal: '#fbf3dc', pink: '#f4b6c2', yellow: '#f2c94c', coral: '#e8806c', lilac: '#b49ad6', stone: '#b9b0a0', stoneDeep: '#8f8676',
  wood: '#c98a4a', woodDeep: '#9a6232', woodLit: '#dfa564', plank: '#b97d45', roof: '#c0563e', roofDeep: '#8f3c2c', roofLit: '#d6704f',
  snow: '#f6f8fa', snowShade: '#cfdae6', snowDeep: '#aebfd2', bark: '#8a6a4a', autumnR: '#d9603c', autumnO: '#e8923c', autumnY: '#e8c04a', acorn: '#b8763a', acornCap: '#7a5230',
  wheat: '#e8c66a', wheatDeep: '#c9a24a', ink: '#3a2412',
};
export const HOUSE = { x: 8.2, z: -3.8, w: 6.4, d: 4.4, wall: 3.0, ridge: 5.2, ov: 0.35 };
export const DOOR = { w: 1.3, h: 2.05 };
export const LEAF = { x: -4.8, z: 7.0, y: 1.05 };          // the leaf the grasshopper lies on (R01) and sings on (R03)
export const GRAIN = [-12.4, 2.0];                         // the fallen wheat: where the ants' line begins
const TRAIL_CTRL = [[-12.0, 3.2], [-9.2, 4.1], [-5.8, 4.3], [-2.0, 3.8], [1.6, 3.0], [4.6, 2.2], [7.0, 1.3], [8.2, 0.2], [8.2, -1.0]];

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#2a2a10', gap = '#3f4a1c', lip = 0.6, lipColor = '#eef0c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));
  const fan = (n, w, h, { spread = 0.75, lo = 0.6 } = {}) => Array.from({ length: n }, (_, i) => {
    const u = n === 1 ? 0.5 : i / (n - 1);
    return { u, x: (u - 0.5) * w * 0.5, L: h * (lo + (1 - lo) * Math.sin(u * Math.PI)) * rr(0.86, 1.08), bend: (u - 0.5) * w * spread + rr(-0.2, 0.2), k: R() };
  }).sort((a, b) => a.k - b.k);

  // ---- the pieces ----------------------------------------------------------------------------------------------------------
  const K = {
    // grass at insect scale: broad blades like young trees
    grass({ w = 2.4, h = 4.4, n = 6, cols = [C.grass, C.grassDeep, C.grassLit] } = {}) {
      const B = fan(n, w, h, { spread: 0.9, lo: 0.6 }).map((b, i) => ({ ...b, wd: rr(0.42, 0.6), col: cols[i % cols.length] }));
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, b.wd, 0.85); g.fillStyle = ink(P2.shade(b.col, 0.12), 'print'); blade(g, b.x + b.bend * 0.04, b.L * 0.9, b.bend * 0.9, 0.05, 0.6); } g.fillStyle = ink(P2.shade(cols[1], -0.08)); D2.ell(g, 0, 0.08, w * 0.3, 0.22); },
        w * 2 + 1.4, h * 1.12 + 0.3, 'grass', { depth: 0.55, gap: P2.shade(cols[1], -0.45) });
    },
    // a daisy as tall as a tree: a stem, two leaves, a big flower head
    flower({ h = rr(3.2, 4.6), petal = pick([C.petal, C.pink, C.petal, C.lilac]), eye = C.yellow, r = rr(0.75, 1.0) } = {}) {
      const bend = rr(-0.4, 0.4);
      return piece((g, ink) => {
        g.fillStyle = ink(C.grassDeep); ribbon(g, [[0, -0.05], [bend * 0.4, h * 0.5], [bend, h]], 0.17, 0.12);
        g.fillStyle = ink(C.grass); P2.fillLeaf(g, bend * 0.15, h * 0.22, 1.1, 0.5, 0.32); P2.fillLeaf(g, bend * 0.25, h * 0.36, 0.9, Math.PI - 0.5, 0.32);
        g.fillStyle = ink(petal); for (let k = 0; k < 11; k++) P2.fillLeaf(g, bend, h, r, k * Math.PI * 2 / 11, 0.34);
        g.fillStyle = ink(eye); D2.ell(g, bend, h, r * 0.34, r * 0.34);
        g.fillStyle = ink(P2.shade(eye, -0.2), 'print'); for (let k = 0; k < 9; k++) D2.ell(g, bend + Math.cos(k * 0.7) * r * 0.18, h + Math.sin(k * 0.7) * r * 0.18, 0.04, 0.04);
      }, 2 * r + 1.6 + Math.abs(bend) * 2, h + r + 0.3, 'flower', { depth: 0.6 });
    },
    // clover: three heart leaves on short stems
    clover({ s = rr(0.8, 1.1) } = {}) {
      return piece((g, ink) => {
        for (const [x, h] of [[-0.35 * s, 0.75 * s], [0.3 * s, 0.95 * s], [0.0, 0.6 * s]]) {
          g.fillStyle = ink(C.grassDeep); ribbon(g, [[x * 0.4, -0.04], [x, h]], 0.07, 0.06);
          g.fillStyle = ink(C.clover); for (let k = 0; k < 3; k++) { const a = Math.PI / 2 + (k - 1) * 2.1; D2.ell(g, x + Math.cos(a) * 0.2 * s, h + Math.sin(a) * 0.2 * s, 0.2 * s, 0.17 * s, a); }
          g.fillStyle = ink(C.grassLit, 'print'); D2.ell(g, x, h, 0.05 * s, 0.05 * s);
        }
      }, 1.8 * s, 1.5 * s, 'clover', { depth: 0.5 });
    },
    // a pebble: a boulder at this scale
    pebble({ w = rr(1.0, 1.8), col = pick([C.stone, C.stoneDeep, '#c4b8a4']), snow = false } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.15), { depth: 0.7 });
        if (snow) P.layer((g) => blob(g, [[box.x0 + box.w * 0.08, box.y0 + box.h * 0.72], [box.x0 + box.w * 0.3, box.y0 + box.h * 1.02], [box.x0 + box.w * 0.7, box.y0 + box.h * 1.02], [box.x0 + box.w * 0.92, box.y0 + box.h * 0.7], [box.x0 + box.w * 0.5, box.y0 + box.h * 0.8]]), C.snow, { depth: 0.8 });
        P.innerShade('#2a2a20', { alpha: 0.3, blurPx: 8 });
      }];
    },
    // the fallen wheat ear: a long stalk lying across, fat golden grains (boulders to an ant)
    wheat() {
      return piece((g, ink) => {
        g.fillStyle = ink(C.wheatDeep); ribbon(g, [[-2.2, 0.15], [0, 0.35], [2.2, 0.55]], 0.16, 0.12);
        for (let k = 0; k < 9; k++) { const x = -1.6 + k * 0.42, y = 0.42 + k * 0.02; g.fillStyle = ink(k % 2 ? C.wheat : P2.shade(C.wheat, 0.08)); D2.ell(g, x, y + 0.28, 0.24, 0.36, -0.5); D2.ell(g, x + 0.1, y - 0.06, 0.22, 0.32, 0.5); }
        g.fillStyle = ink(C.wheat); for (let k = 0; k < 5; k++) D2.ell(g, -1.9 + k * 0.5 + (k % 2) * 0.1, 0.22, 0.26, 0.22);
      }, 5.2, 1.6, 'wheat', { depth: 0.7, gap: '#6a5020' });
    },
    // an autumn bush: a leafy mound in orange and red
    bush({ w = rr(2.2, 3.2), col = pick([C.autumnR, C.autumnO, C.autumnY]) } = {}) {
      const h = w * rr(0.62, 0.75);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.18 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 22; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.12, r() * 6.28, 0.36); }, P2.shade(col, 0.16), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 8; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.1 + r() * 0.6) * box.h, w * 0.12, r() * 6.28, 0.3); }, P2.shade(col, -0.2), { depth: 0.6 });
        P.innerShade('#3a1a08', { alpha: 0.3, blurPx: 9 });
      }];
    },
    // acorns in a heap (each one bigger than an ant)
    acorns({ n = 5 } = {}) {
      const A = Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.46 + rr(-0.04, 0.04), y: i % 2 ? 0.3 : 0.0, a: rr(-0.3, 0.3) })).sort((a, b) => b.y - a.y);
      return piece((g, ink) => {
        for (const q of A) {
          g.save(); g.translate(q.x, q.y); g.rotate(q.a);
          g.fillStyle = ink(C.acorn); blob(g, sym([[0, 0.0], [0.22, 0.08], [0.32, 0.3], [0.3, 0.46], [0, 0.48]]));
          g.fillStyle = ink(C.acornCap); blob(g, sym([[0, 0.7], [0.07, 0.68], [0.35, 0.56], [0.36, 0.42], [0, 0.4]]));
          g.fillStyle = ink('#d4985a', 'print'); D2.ell(g, -0.1, 0.22, 0.06, 0.1);
          g.restore();
        }
      }, n * 0.62 + 1.0, 1.6, 'acorns', { depth: 0.6, gap: '#4a3018' });
    },
    // a maple sapling in autumn: a thin trunk, a round crown of orange leaves
    maple({ h = rr(4.4, 5.4), col = pick([C.autumnO, C.autumnR]) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.05], [0.1, h * 0.5], [-0.05, h * 0.75]], 0.3, 0.18);
        g.fillStyle = ink(col); blob(g, [[-1.5, h * 0.66], [-1.6, h * 0.86], [-0.9, h * 1.02], [0, h * 1.06], [0.9, h * 1.02], [1.6, h * 0.86], [1.5, h * 0.66], [0.6, h * 0.56], [-0.6, h * 0.56]]);
        g.fillStyle = ink(P2.shade(col, 0.15)); for (let k = 0; k < 9; k++) P2.fillLeaf(g, -1.1 + (k % 3) * 1.1 + rr(-0.2, 0.2), h * (0.66 + Math.floor(k / 3) * 0.12), 0.55, rr(0, 6.28), 0.4);
        g.fillStyle = ink(P2.shade(col, -0.18)); for (let k = 0; k < 5; k++) P2.fillLeaf(g, -0.9 + k * 0.45, h * 0.62, 0.45, rr(0, 6.28), 0.36);
      }, 3.8, h * 1.1 + 0.3, 'maple', { depth: 0.6, gap: '#4a2410' });
    },
    // a snow drift: a soft white sail with a blue-grey foot
    drift(w, h) {
      const pts = P2.roughen(P2.shape.mound(R, { w, h, lobes: 3, depth: 0.08 }), R);
      return [pts, (P) => { P.gradient(C.snowShade, C.snow, 0.5); P.layer((g) => { const { box } = P; blob(g, [[box.x0, box.y0], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.22], [box.x0 + box.w * 0.7, box.y0 + box.h * 0.18], [box.x1, box.y0]]); }, C.snowDeep, { depth: 0.4 }); P.marks('dot', { color: '#ffffff', alpha: 0.5, size: 0.03, density: 0.2 }); P.innerShade('#5a6a80', { alpha: 0.2, blurPx: 10 }); }];
    },
    // a bare winter stalk: a dry grass blade bent over, snow along its top
    stalk({ h = rr(2.6, 4.2) } = {}) {
      const bend = rr(0.5, 1.2) * (R() < 0.5 ? -1 : 1);
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); blade(g, 0, h, bend, 0.32, 0.7); blade(g, 0.2, h * 0.7, bend * 0.6 + 0.4, 0.26, 0.7);
        g.fillStyle = ink(C.snow); ribbon(g, [[bend * 0.2, h * 0.62], [bend * 0.6, h * 0.86], [bend, h]], 0.12, 0.06);
        g.fillStyle = ink(C.snow); D2.ell(g, 0.1, 0.1, 0.7, 0.26);
      }, 2 * Math.abs(bend) + 2.2, h + 0.4, 'stalk', { depth: 0.55, gap: '#4a3a28' });
    },
  };

  // ---- the page ------------------------------------------------------------------------------------------------------------
  const TRAIL = P2.pathLine(TRAIL_CTRL, { step: 0.4 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line: gline, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    for (let k = 0; k < 2200; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.washDeep, -0.2), 0.45) : P2.rgba('#f4f6dc', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { const n = 2 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : C.olive, 0.6); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); } }, { n: 12000, inside: 0.6, outside: 0.02 });
  }, { ppu: 24, seed: 41 });
  // the ants' trail: a flat layer of pale earth laid on the page
  const flat = (poly, paint, ppu, name, y = 0.04) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: ppu, seed: 77, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const trailPoly = (() => { const L = [], Rt = [], p = TRAIL.pts; p.forEach(([x, z], i) => { const [ax, az] = p[Math.max(0, i - 1)], [bx, bz] = p[Math.min(p.length - 1, i + 1)], tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1, w = 0.85 + 0.18 * Math.sin(i * 0.6); L.push([x - tz / n * w, z + tx / n * w]); Rt.push([x + tz / n * w, z - tx / n * w]); }); return [...L, ...Rt.reverse()]; })();
  flat(trailPoly, (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(C.path, -0.03), P2.shade(C.path, 0.03), 0.6);
    P.draw((g) => { for (let i = 0; i < box.w * box.h * 5; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, s = 0.02 + r() * 0.04; g.fillStyle = r() < 0.55 ? P2.rgba(P2.shade(C.pathDeep, -0.2), 0.5) : P2.rgba('#fffaf0', 0.7); g.beginPath(); g.ellipse(x, y, s * 1.3, s, r() * 3, 0, 7); g.fill(); } });
    P.rim({ width: 0.04, color: '#f6ecd0', dark: P2.shade(C.pathDeep, -0.15), darkWidth: 0.01 });
    P.innerShade('#5a4a20', { alpha: 0.14, blurPx: 10 });
  }, 70, 'trail');
  const trailAt = (u) => { const p = TRAIL.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };

  // ---- placement -------------------------------------------------------------------------------------------------------------
  const dSeg = (x, z, x0, z0, x1, z1) => { const vx = x1 - x0, vz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * vx + (z - z0) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(x - x0 - vx * t, z - z0 - vz * t); };
  const HX = HOUSE.x, HZ = HOUSE.z;
  const KEEP = [[HX - 4.2, HZ - 3.0, HX + 4.2, HZ + 7.6, 1.2], [LEAF.x, LEAF.z, 2.6], [GRAIN[0], GRAIN[1], 2.6], [-1.0, 7.6, 7.0, 8.0, 1.6]];
  for (let i = 0; i < TRAIL.pts.length - 1; i += 2) { const a = TRAIL.pts[i], b = TRAIL.pts[Math.min(TRAIL.pts.length - 1, i + 2)]; KEEP.push([a[0], a[1], b[0], b[1], 1.6]); }
  const free = (x, z, m = 0) => KEEP.every((k) => (k.length === 3 ? Math.hypot(x - k[0], z - k[1]) > k[2] + m : dSeg(x, z, k[0], k[1], k[2], k[3]) > k[4] + m));
  const LOW = (x, z) => z > 8.5;
  let EDGE = 0.04;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };

  // ---- the storehouse (창고) ---------------------------------------------------------------------------------------------------
  const house = {};
  stage.build('home', () => {
    EDGE = 0.04;
    const { w: W, d: D, wall: HW, ridge: HR, ov: OV } = HOUSE, node = new THREE.Group(); node.name = 'storehouse';
    const o = { ...H.cardOpts(HX, HZ, 1, null, 1.7), effects: 1 };
    let sd = 600;
    const card = (pts, paint, back, holes = null, name = '') => { const m = makeCard(pts, { ...o, edgeWidth: 0.035, paint, back, folds: [], contact: null, holes, seed: ++sd }); m.name = name; return m; };
    const planks = (col, vertical = true, step = 0.42) => (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.05), vertical ? 0 : 0.5);
      P.draw((g) => {
        g.strokeStyle = P2.rgba(P2.shade(col, -0.3), 0.55); g.lineWidth = 0.025;
        if (vertical) for (let x = box.x0 + step; x < box.x1; x += step) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); }
        else for (let y = box.y0 + step; y < box.y1; y += step) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); }
        for (let i = 0; i < box.w * box.h * 1.2; i++) { g.fillStyle = P2.rgba(P2.shade(col, -0.35), 0.35); D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.03, 0.012, vertical ? Math.PI / 2 : 0); }
      });
      P.innerShade('#3a2010', { alpha: 0.25, blurPx: 10 });
    };
    const gable = [[-W / 2, 0], [W / 2, 0], [W / 2, HW + 0.05], [0, HR + 0.07], [-W / 2, HW + 0.05]];
    const doorPts = (() => { const p = [[-DOOR.w / 2, 0.12], [DOOR.w / 2, 0.12]]; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI; p.push([Math.cos(a) * DOOR.w / 2, DOOR.h - DOOR.w / 2 + Math.sin(a) * DOOR.w / 2]); } return p; })();
    const win = (cx, cy, r) => Array.from({ length: 20 }, (_, i) => [cx + Math.cos(i / 20 * 6.283) * r, cy + Math.sin(i / 20 * 6.283) * r]);
    // the front wall: a flap hinged at its foot (it swings down onto the page for R08-R09); the door on its own hinge
    const flap = new THREE.Group(); flap.position.set(0, 0, D / 2); node.add(flap);
    const front = card(gable, (P) => {
      planks(C.wood)(P);
      P.layer((g) => { g.beginPath(); doorPts.forEach(([x, y], i) => { const s = 1.14, yy = (y - 0.12) * 1.07 + 0.06; i ? g.lineTo(x * s, yy) : g.moveTo(x * s, yy); }); g.closePath(); g.fill(); }, C.woodDeep, { depth: 0.6 });
      P.layer((g) => { D2.ell(g, 0, 3.75, 0.62, 0.62); }, C.woodDeep, { depth: 0.6 });
      P.layer((g) => { D2.rect(g, -W / 2, HW - 0.12, W, 0.16, 0.02); }, C.woodDeep, { depth: 0.5 });
    }, planks(C.plank), [doorPts, win(0, 3.75, 0.46)], 'storehouse front');
    flap.add(front);
    const doorPivot = new THREE.Group(); doorPivot.position.set(-DOOR.w / 2, 0, 0.07); flap.add(doorPivot);
    const door = card(doorPts.map(([x, y]) => [x + DOOR.w / 2, y]), (P) => {
      planks(P2.shade(C.wood, -0.12), true, 0.26)(P);
      P.layer((g) => { D2.rect(g, 0.02, 0.45, DOOR.w - 0.04, 0.12, 0.03); D2.rect(g, 0.02, 1.35, DOOR.w - 0.04, 0.12, 0.03); }, '#6a5040', { depth: 0.5 });
      P.layer((g) => { D2.ell(g, DOOR.w - 0.22, 1.0, 0.08, 0.08); }, C.yellow, { depth: 0.6 });
    }, planks(C.plank, true, 0.26), null, 'storehouse door');
    doorPivot.add(door);
    // the side walls, the back wall (its inside face is the store's shelves: 창고 칸), the roof, the floor
    const side = (sx) => { const m = card([[-D / 2, 0], [D / 2, 0], [D / 2, HW + 0.05], [-D / 2, HW + 0.05]], planks(C.plank, false, 0.36), (P) => { planks(C.wood)(P); P.layer((g) => { D2.ell(g, 0, 1.8, 0.5, 0.5); }, C.woodDeep, { depth: 0.6 }); P.layer((g) => { D2.ell(g, 0, 1.8, 0.4, 0.4); }, '#6a8ab0', { depth: 0.4 }); }, null, `storehouse side ${sx}`); m.rotation.y = sx < 0 ? Math.PI / 2 : -Math.PI / 2; m.position.set(sx * W / 2, 0, 0); node.add(m); return m; };
    side(-1); side(1);
    const shelves = (P) => {
      planks(C.plank, false, 0.36)(P);
      const cw = 1.0, ch = 0.82, x0 = -2.5, rows = [0.5, 1.45];
      P.layer((g) => { D2.rect(g, x0 - 0.12, 0.3, 5 * cw + 0.24, 2.05, 0.04); }, C.woodDeep, { depth: 0.7 });
      P.layer((g) => { for (const y of rows) for (let k = 0; k < 5; k++) D2.rect(g, x0 + k * cw + 0.06, y, cw - 0.12, ch - 0.1, 0.03); }, '#4a3020', { depth: 0.5 });
      P.layer((g) => { for (const y of rows) for (let k = 0; k < 5; k++) { const cx = x0 + k * cw + cw / 2; if ((k + (y > 1 ? 1 : 0)) % 2) { for (let q = 0; q < 6; q++) D2.ell(g, cx - 0.28 + (q % 3) * 0.28, y + 0.14 + Math.floor(q / 3) * 0.2, 0.15, 0.12); } else { for (let q = 0; q < 3; q++) blob(g, [[cx - 0.3 + q * 0.3, y + 0.08], [cx - 0.42 + q * 0.3, y + 0.3], [cx - 0.3 + q * 0.3, y + 0.5], [cx - 0.18 + q * 0.3, y + 0.3]]); } } }, C.wheat, { depth: 0.6 });
      P.layer((g) => { for (let k = 0; k < 4; k++) { const x = -2.4 + k * 1.6; D2.ell(g, x, 3.2, 0.16, 0.16); } }, C.yellow, { depth: 0.5 });
    };
    const back = card(gable, shelves, planks(C.wood), null, 'storehouse back'); back.position.set(0, 0, -D / 2); node.add(back);
    const slope = Math.atan2(HR + 0.12 - (HW - 0.15), W / 2 + OV), L = Math.hypot(W / 2 + OV, HR + 0.12 - (HW - 0.15)) + 0.06;
    const shingles = (P) => {
      const { box } = P;
      P.gradient(P2.shade(C.roof, -0.08), P2.shade(C.roof, 0.06), 0.3);
      P.layer((g) => { for (let x = box.x0 + 0.1; x < box.x1; x += 0.46) for (let y = box.y0, j = 0; y < box.y1; y += 0.5, j++) { blob(g, [[x - 0.2 + (j % 2) * 0.23, y], [x + 0.2 + (j % 2) * 0.23, y], [x + 0.2 + (j % 2) * 0.23, y + 0.3], [x + (j % 2) * 0.23, y + 0.4], [x - 0.2 + (j % 2) * 0.23, y + 0.3]]); } }, C.roofLit, { depth: 0.5 });
      P.innerShade('#3a1008', { alpha: 0.25, blurPx: 10 });
    };
    const roofs = [-1, 1].map((sx) => {
      const gr = new THREE.Group(); gr.position.set(sx * (W / 2 + OV), HW - 0.15, 0); gr.rotation.z = sx < 0 ? slope : -slope; node.add(gr);
      const pts = sx < 0 ? [[0, -D / 2 - OV], [L, -D / 2 - OV], [L, D / 2 + OV], [0, D / 2 + OV]] : [[-L, -D / 2 - OV], [0, -D / 2 - OV], [0, D / 2 + OV], [-L, D / 2 + OV]];
      const m = card(pts, shingles, (P) => P.fill(P2.shade(C.woodDeep, -0.1)), null, `storehouse roof ${sx}`); m.rotation.x = -Math.PI / 2; gr.add(m);
      // a cap of snow on the roof: spread out from the ridge as it settles (staging scales it)
      const cap = new THREE.Group(); cap.position.set(sx < 0 ? L * 0.98 : -L * 0.98, 0.07, 0); gr.add(cap);
      const cpts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; cpts.push([(sx < 0 ? -1 : 1) * (L * 0.9 + 0.12 * Math.sin(u * 19)), -D / 2 - OV + 0.1 + u * (D + 2 * OV - 0.2)]); }
      cpts.push([0, D / 2 + OV - 0.1], [0, -D / 2 - OV + 0.1]);
      const cm = card(cpts.map(([x, y]) => [x, y]), (P) => { P.gradient(C.snowShade, C.snow, 0.5); P.innerShade('#5a6a80', { alpha: 0.18, blurPx: 10 }); }, false, null, `snow cap ${sx}`); cm.rotation.x = -Math.PI / 2; cap.add(cm); cap.scale.set(0.001, 1, 1);
      return { gr, cap };
    });
    const floor = card([[-W / 2 + 0.06, -D / 2 + 0.06], [W / 2 - 0.06, -D / 2 + 0.06], [W / 2 - 0.06, D / 2 - 0.06], [-W / 2 + 0.06, D / 2 - 0.06]], planks(C.woodLit, true, 0.5), false, null, 'storehouse floor'); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.03; node.add(floor);
    // inside: heaps of grain and acorns along the walls, a lantern on the wall
    const heap = (x, z, kind, s = 1) => { const [pts, paint] = kind === 'acorns' ? K.acorns({ n: 4 }) : K.wheat(); const m = makeCard(pts, { ...o, edgeWidth: 0.03, paint, back: 'kraft', folds: [], contact: null, seed: ++sd }); m.scale.setScalar(s); m.position.set(x, 0.03, z); node.add(m); return m; };
    heap(-2.2, -1.75, 'acorns', 0.7); heap(2.2, -1.75, 'acorns', 0.7); heap(-2.75, -0.6, 'wheat', 0.38).rotation.y = Math.PI / 2; heap(2.75, -0.6, 'wheat', 0.38).rotation.y = -Math.PI / 2;
    const lamp = new THREE.PointLight('#ffcf8a', 0, 9, 1.4); lamp.position.set(0, 3.2, 0.2); node.add(lamp);
    H.popup(null, null, { node, height: HR, x: HX, z: HZ, yaw: 0, sway: 0, level: true });
    Object.assign(house, { node, flap, door: doorPivot, lamp, roofs, caps: roofs.map((r) => r.cap) });
    for (const [x, z, s] of [[HX - 4.4, HZ + 2.6, 0.8], [HX + 4.5, HZ + 1.8, 1.0], [HX + 4.0, HZ - 2.6, 1.2]]) put('pebble', x, z, { scale: s, sway: 0 });
  });

  // ---- summer: the meadow ------------------------------------------------------------------------------------------------------
  let leaf = null;
  stage.build('meadow', () => {
    EDGE = 0.04;
    // the leaf the grasshopper lies and sings on: a stem and a broad leaf plate (folded, the plate lies in the stem's plane)
    {
      const node = new THREE.Group(), o = { ...H.cardOpts(LEAF.x, LEAF.z, 1, null, 1.6), effects: 1 };
      const sp = piece((g, ink) => { g.fillStyle = ink(C.grassDeep); ribbon(g, [[0, -0.05], [0.08, LEAF.y * 0.6], [0, LEAF.y + 0.05]], 0.24, 0.18); g.fillStyle = ink(C.grass); P2.fillLeaf(g, 0.05, 0.25, 0.7, 0.6, 0.3); }, 1.4, LEAF.y + 0.3, 'leaf stem', { depth: 0.8 });
      const stem = crossCard(sp[0], { ...o, paint: sp[1] }); node.add(stem);
      const pts = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * Math.PI * 2, x = Math.cos(t) * 1.75, y = Math.sin(t) * 0.95 * (0.75 + 0.25 * Math.cos(t)); pts.push([x + (Math.cos(t) > 0.96 ? 0.25 : 0), y]); }
      const top = (P) => { P.gradient(P2.shade(C.grass, -0.06), P2.shade(C.grassLit, 0.02), 0.2); P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(C.grassLit, 0.15), 0.9); g.lineWidth = 0.05; g.beginPath(); g.moveTo(-1.6, 0); g.lineTo(1.8, 0); g.stroke(); g.lineWidth = 0.03; for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(k * 0.45, 0); g.lineTo(k * 0.45 + 0.35, 0.55 * (1 - Math.abs(k) / 5)); g.moveTo(k * 0.45, 0); g.lineTo(k * 0.45 + 0.35, -0.55 * (1 - Math.abs(k) / 5)); g.stroke(); } }); P.innerShade('#1a3008', { alpha: 0.25, blurPx: 9 }); };
      const plate = makeCard(pts, { ...o, paint: top, folds: [], contact: null, back: (P) => P.fill(P2.shade(C.grassDeep, -0.1)), seed: 950 }); plate.name = 'singing leaf';
      plate.position.set(0.1, LEAF.y, 0.0); node.add(plate);
      node.userData.follow = (p) => { stem.userData.follow?.(p); const k = Math.min(1, Math.max(0, p)); plate.rotation.set(-Math.PI / 2 * k + 0.06 * k, 0, 0); };
      node.userData.follow(1);
      leaf = H.popup(null, null, { node, height: LEAF.y + 1, x: LEAF.x, z: LEAF.z, yaw: 0, sway: 0, level: true });
    }
    // the fallen wheat at the trail's start
    put('wheat', GRAIN[0] - 0.4, GRAIN[1] - 0.8, { sway: 0.1, cross: 'half' });
    // groups: grass, flowers and clover round the trail; tall rows at the back close the top of the low shots
    const kinds = ['grass', 'grass', 'flower', 'clover', 'grass', 'flower', 'pebble', 'clover'];
    const spots = [[-15, -2], [-10, -4.5], [-5.5, -6.5], [-1, -6], [3, -9], [13.5, -6.5], [14.5, 0.5], [13.5, 6], [-15.5, 7.5], [-10, 9.5], [-2, 10.5], [4.5, 10.5], [11, 10], [-8.5, -1], [-2.5, -1.5], [1.5, 6.4], [-0.5, 0.5], [3.4, -3], [-17, 3], [17, -3]];
    for (const [cx, cz] of spots) {
      clusterLayout(cx, cz, { n: 5, size: 4.6, seed: Math.round(cx * 13 + cz * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
        if (!free(c.x, c.z, 0.4)) return;
        let kind = kinds[(i + Math.abs(Math.round(cx + cz))) % kinds.length];
        if (LOW(c.x, c.z) && (kind === 'grass' || kind === 'flower')) kind = 'clover';
        const o = kind === 'grass' ? { make: { h: rr(3.0, 4.6), n: 5 + Math.floor(R() * 3) }, sway: 0.55 } : kind === 'flower' ? { sway: 0.5 } : kind === 'clover' ? { sway: 0.35, scale: rr(0.9, 1.2) } : { sway: 0, scale: rr(0.8, 1.2) };
        put(kind, c.x, c.z, { res: 0.9, ...o });
      });
    }
    for (let i = 0; i < 22; i++) { const x = -26 + i * 2.5 + rr(-0.6, 0.6), z = -12 - rr(0, 5); put(i % 3 === 1 ? K.flower({ h: rr(5, 6.6), r: rr(1.0, 1.3) }) : K.grass({ w: 2.8, h: rr(5.4, 7.4), n: 7 }), x, z, { sway: 0.4, res: 0.7 }); }
    for (let i = 0; i < 40; i++) { const x = rr(-22, 22), z = rr(-10, 12); if (!free(x, z, 0.5)) continue; put(R() < 0.6 ? 'clover' : 'pebble', x, z, { scale: rr(0.6, 0.9), sway: 0.3, res: 0.8 }); }
  });

  // ---- autumn: re-dressing the meadow -------------------------------------------------------------------------------------------
  stage.build('autumn', () => {
    EDGE = 0.04;
    for (const [x, z] of [[-14, -1], [-9, -3.5], [-3, -5.5], [2.5, -6.5], [13, -4.5], [14, 3], [-14.5, 7.5], [11.5, 9], [-0.5, 8.6]]) if (free(x, z, 0.4)) put('bush', x, z, { sway: 0.3, res: 0.8, scale: 1.3 });
    const gold = [C.autumnY, C.wheat, C.autumnO];
    for (const [x, z] of [[-12, 0.5], [-7.5, 0.8], [-3.5, 0.2], [0.5, -0.5], [3.5, -1.8], [-10.5, 7.2], [-1.5, 6.6], [2.5, 6.0], [12.5, 5.5], [13.5, -1.5], [-16, 4], [-6, -8], [1, -9.5], [10, -8.5], [-12, -7]]) if (free(x, z, 0.3)) put(K.grass({ w: 2.2, h: rr(2.6, 3.8), n: 6, cols: gold }), x, z, { sway: 0.5, res: 0.8 });
    for (const [x, z] of [[-6.5, -9.5], [5.5, -10.5], [16, -9]]) put('maple', x, z, { sway: 0.2, res: 0.7, cross: true });
    put(K.acorns({ n: 6 }), GRAIN[0] + 1.8, GRAIN[1] - 1.6, { sway: 0 });
    put(K.acorns({ n: 4 }), HX - 4.6, HZ + 0.6, { sway: 0, scale: 0.9 });
  });

  // ---- the shower: storm clouds as nested sails along the back (rise for R04, fold for R05) ------------------------------------
  stage.build('storm', () => {
    EDGE = 0.04;
    const cloud = (w, h, col) => { const pts = []; const n = 7; for (let i = 0; i <= n; i++) { const u = i / n, x = -w / 2 + u * w, bump = Math.sin(u * Math.PI) * h * (0.75 + 0.25 * Math.sin(i * 2.3)); pts.push([x, h * 0.35 + bump * 0.65]); } pts.push([w / 2, 0], [-w / 2, 0]);
      return [P2.roughen(pts.map(([x, y], i) => [x, i < pts.length - 2 ? y : y]), R), (P) => { P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.08), 0.7); P.layer((g) => { const { box } = P; for (let k = 0; k < 5; k++) D2.ell(g, box.x0 + box.w * (0.15 + k * 0.18), box.y0 + box.h * 0.62, box.w * 0.1, box.h * 0.16); }, P2.shade(col, 0.12), { depth: 0.6 }); P.innerShade('#202838', { alpha: 0.3, blurPx: 12 }); }]; };
    for (const [x, z, w, h, col] of [[-16, -21, 16, 9, '#7d8798'], [-1, -23, 18, 10, '#6f7a8c'], [14, -21, 15, 8.5, '#848ea0'], [-8, -19, 11, 6.5, '#9aa3b2'], [7, -19.5, 12, 6.8, '#939cad']]) {
      const [pts, paint] = cloud(w, h, col); H.popup(pts, paint, { x, z, sway: 0.05, edge: EDGE, res: 0.5, yaw: 0 });
    }
  });

  // ---- winter: drifts, bare stalks, snowy stones ------------------------------------------------------------------------------
  stage.build('winter', () => {
    EDGE = 0.04;
    const drifts = [[-15, -2], [-10, -5], [-4.5, -7], [1, -7], [3.5, -10], [13.5, -6], [15, 1.5], [13.5, 7.5], [-15, 7], [-10, 10.5], [-3, 11.2], [4, 11], [11, 11], [-8, -0.5], [-1.5, -1.5], [2, 6.8], [-0.5, 1.0], [-20, -9], [-12, -13], [0, -14], [12, -14], [20, -10]];
    for (const [x, z] of drifts) {
      const big = z < -8, w = big ? rr(6, 9) : rr(3.2, 5.0), h = big ? rr(2.4, 3.4) : LOW(x, z) ? rr(0.7, 1.1) : rr(1.1, 1.8);
      H.stack(x, z, [0, 1].map((k) => { const [pts, paint] = K.drift(w * (1 - k * 0.25), h * (1 - k * 0.35)); return { pts, paint, d: k * 0.9, dx: (k ? 1 : -1) * 0.6 }; }), { res: 0.7, sway: 0 });
    }
    for (let i = 0; i < 16; i++) { const x = rr(-18, 18), z = rr(-9, 9); if (!free(x, z, 0.6)) continue; put(LOW(x, z) ? K.pebble({ snow: true, w: rr(0.9, 1.4) }) : K.stalk(), x, z, { sway: 0.25, res: 0.8 }); }
    for (let i = 0; i < 18; i++) { const x = -26 + i * 3 + rr(-0.6, 0.6), z = -15 - rr(0, 3); put(K.stalk({ h: rr(4.5, 6.5) }), x, z, { sway: 0.2, res: 0.6 }); }
  });

  // ---- the ground's snow: flat sheets that spread as it settles (staging scales them) -----------------------------------------
  const snowSheets = [];
  {
    const sheets = [[-9, 2, 9, 6], [-1, 4, 8, 5], [2.4, 3.6, 4.6, 5], [-15, -4, 8, 6], [-4, -5, 10, 6], [8, -11, 12, 6], [-14, 8, 9, 5], [2, 10, 12, 5], [15.6, 4, 6, 9], [-22, 1, 8, 9], [20, -4, 8, 8], [-8, -12, 12, 6], [8.2, 7.6, 7, 4.6], [2.2, -2.6, 4.6, 6], [14.2, -3.0, 5, 6.5], [-4.5, 9.8, 10, 5], [14.5, 10, 8, 5], [8.2, -8.6, 8, 4], [-12, 3, 8, 6], [8.2, 1.25, 7.6, 5.6]];
    sheets.forEach(([x, z, w, d], i) => {
      const g = new THREE.Group(); g.position.set(x, 0.05 + i * 0.002, z); H.scene.add(g);
      const pts = []; for (let k = 0; k < 28; k++) { const a = k / 28 * Math.PI * 2, r = 1 + 0.12 * Math.sin(a * 3 + i) + 0.07 * Math.sin(a * 7 + i * 2); pts.push([Math.cos(a) * w / 2 * r, Math.sin(a) * d / 2 * r]); }
      const m = makeCard(pts, { paint: (P) => { P.gradient(C.snowShade, C.snow, 0.4); P.marks('dot', { color: '#ffffff', alpha: 0.5, size: 0.04, density: 0.15 }); P.rim({ width: 0.06, color: '#ffffff', dark: C.snowDeep, darkWidth: 0.02 }); P.innerShade('#5a6a80', { alpha: 0.12, blurPx: 12 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: 14, seed: 300 + i, folds: [], contact: null, back: false, tone: 0 });
      m.rotation.x = -Math.PI / 2; m.castShadow = false; m.name = `snow sheet ${i}`; g.add(m); g.scale.set(0.001, 1, 0.001); g.visible = false;
      g.userData.porch = x === HOUSE.x && z === 1.25;          // in front of the barn: brushed away when the front wall swings down
      snowSheets.push(g);
    });
  }

  return { C, K, HOUSE, LEAF, GRAIN, house, leaf, trailAt, snowSheets, free, put, props: {} };
}
