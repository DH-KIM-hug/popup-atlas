// 유니콘을 찾아서 / the world: one printed page with four sets in a row, each a pop-up that rises when the tale gets
// there and folds flat when it leaves (left to right the way she travels; the forest's front edge is the road home).
//   meadow  (x -66) the hill by 다현's house: a solid folded house with a window, round trees, flowers, far hills
//   cloud   (x -22) cloud land: cloud banks and puffs, the sheep's cloud island, the sheep's little house far back
//   forest  (x  22) the starlit forest: pines and round trees, ferns, mushrooms, a bush; along its front, the road
//           with a bare tree and the bush the unicorn waits behind; the moon behind it all (it rises in R09)
//   falls   (x  66) the rainbow waterfall: a folded cliff with the water, a pool, a rainbow, rocks and flowers
// Every piece is drawn here and written as a function with options (colours, sizes) so it can move to a shared
// library.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2, sym } from '../../lib/actor.js';

export const C = {
  ground: '#b9c98c', grass: '#a9c47a', grassDeep: '#8fae62', grassPale: '#cfdca4', meadow: '#b7d08a',
  leaf: '#6f9a4c', leafLit: '#8db55c', leafDeep: '#4f7a3c', pine: '#3f6a4c', pineLit: '#57845a', pineDeep: '#2d5040', bark: '#7c5a3e', barkLit: '#987352',
  cloud: '#fbf8f2', cloudShade: '#dfe2f0', cloudDeep: '#c8cde6', sky: '#dce6f2', skyDeep: '#c4d2e8',
  forest: '#6f8f62', forestDeep: '#557a52', moss: '#7fa05a', fern: '#5c8a50', mush: '#e9785e', mushDot: '#fbf1dc',
  road: '#e9d9b0', roadDeep: '#d4c08e', stone: '#b7ad9c', stoneDeep: '#8f8676', water: '#8cc6e0', waterLit: '#c4e6f2', waterDeep: '#5fa2c8', cliff: '#a29fa6', cliffLit: '#c3bfc4', cliffDeep: '#7b7782',
  coral: '#ec7a64', pink: '#f2a6b8', lilac: '#b9a3dc', butter: '#f4d26a', cream: '#fbf3dc', white: '#fffaf2', red: '#e8454a',
  wall: '#f4e6c8', wallDeep: '#e2cfa8', roof: '#d9644e', roofDeep: '#b84a3a', door: '#8a5a3a', win: '#ffe6a0', winDeep: '#e9b860', ink: '#3a2a1c',
  hillA: '#a8c27e', hillB: '#94b27a', hillC: '#86a37c', hillD: '#7b947e',
};
export const SETS = { meadow: -66, cloud: -22, forest: 22, falls: 66 };

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#3a2a14', gap = '#3e4a2a', lip = 0.6, lipColor = '#f4efd8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));

  // ---- the pieces --------------------------------------------------------------------------------------------------------
  const K = {
    // a round tree: a trunk, a lobed crown in three greens with big countable leaves
    tree({ h = rr(5.5, 7), w = rr(4, 5), col = C.leaf, lit = C.leafLit, deep = C.leafDeep, fruit = null } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.08, h * 0.3], [-0.05, h * 0.55]], 0.62, 0.42);
        g.fillStyle = ink(deep); blob(g, [[-w * 0.5, h * 0.55], [-w * 0.42, h * 0.8], [-w * 0.2, h * 0.97], [w * 0.1, h], [w * 0.38, h * 0.9], [w * 0.5, h * 0.62], [w * 0.3, h * 0.45], [-w * 0.3, h * 0.44]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.4, h * 0.6], [-w * 0.3, h * 0.84], [0, h * 0.93], [w * 0.32, h * 0.82], [w * 0.4, h * 0.6], [0, h * 0.52]]);
        g.fillStyle = ink(lit); for (let k = 0; k < 9; k++) { const a = k * 0.7, d = 0.2 + (k % 3) * 0.1; P2.fillLeaf(g, Math.cos(a) * w * d, h * 0.72 + Math.sin(a) * h * 0.12, w * 0.15, a, 0.42); }
        if (fruit) { g.fillStyle = ink(fruit); for (let k = 0; k < 6; k++) D2.ell(g, Math.cos(k * 1.9) * w * 0.3, h * 0.7 + Math.sin(k * 1.9) * h * 0.13, 0.13, 0.13); }
      }, w + 0.6, h + 0.3, 'round tree', { depth: 1.1 });
    },
    // a pine: tiers of scalloped boughs on a trunk
    pine({ h = rr(6, 8.5), w = rr(3, 3.8), col = C.pine, lit = C.pineLit, deep = C.pineDeep } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.22, -0.1, 0.44, h * 0.3);
        for (let k = 0; k < 4; k++) {
          const y0 = h * (0.18 + k * 0.19), ww = w * (1 - k * 0.2) / 2, top = y0 + h * 0.3;
          g.fillStyle = ink(k % 2 ? col : deep); g.beginPath(); g.moveTo(-ww, y0); g.quadraticCurveTo(0, y0 - 0.25, ww, y0); g.lineTo(0, top); g.closePath(); g.fill();
          g.fillStyle = ink(lit); g.beginPath(); g.moveTo(-ww * 0.5, y0 + 0.1); g.lineTo(-ww * 0.1, y0 + 0.05); g.lineTo(-ww * 0.05, top - 0.4); g.closePath(); g.fill();
        }
      }, w + 0.4, h + 0.2, 'pine', { depth: 1 });
    },
    // a bare tree: a forked trunk and branches, no leaves (the dusk road)
    bare({ h = rr(5, 6.5) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.4], [-0.1, h * 0.7]], 0.55, 0.3);
        for (const [x, y, s] of [[-1.6, 0.85, -1], [1.5, 0.9, 1], [-0.9, 1.0, -1], [0.7, 0.98, 1], [-2.1, 0.66, -1], [1.9, 0.7, 1]]) ribbon(g, [[0, h * 0.5 + (s > 0 ? 0.3 : 0)], [x * 0.5, h * (y - 0.12)], [x, h * y]], 0.24, 0.1);
        g.fillStyle = ink(C.barkLit, 'print'); ribbon(g, [[-0.12, 0.3], [-0.05, h * 0.4]], 0.12, 0.08);
      }, 5.0, h + 0.2, 'bare tree', { depth: 0.9 });
    },
    // a bush: a lobed mound, leaf clusters, berries or flowers
    bush({ w = rr(2.4, 3.4), col = C.leaf, dots = null } = {}) {
      const h = w * rr(0.55, 0.66);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.18 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 20; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.12, r() * 6.28, 0.36); }, P2.shade(col, 0.15), { depth: 0.8 });
        P.layer((g) => { for (let i = 0; i < 8; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.1 + r() * 0.6) * box.h, w * 0.13, r() * 6.28, 0.3); }, P2.shade(col, -0.2), { depth: 0.6 });
        if (dots) P.layer((g) => { for (let i = 0; i < 9; i++) D2.ell(g, box.x0 + (0.12 + r() * 0.76) * box.w, box.y0 + (0.25 + r() * 0.6) * box.h, w * 0.035, w * 0.035); }, dots, { depth: 0.6 });
        P.innerShade('#2a2a10', { alpha: 0.28, blurPx: 9 });
      }];
    },
    tuft({ w = 2.0, h = 1.4, n = 7, cols = [C.grassDeep, C.grass, C.leafLit] } = {}) {
      const B = Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return { x: (u - 0.5) * w * 0.5, L: h * (0.6 + 0.4 * Math.sin(u * Math.PI)) * rr(0.85, 1.08), bend: (u - 0.5) * w * 0.7 + rr(-0.15, 0.15), col: cols[i % cols.length], k: R() }; }).sort((a, b) => a.k - b.k);
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.bend, 0.3); } g.fillStyle = ink(P2.shade(cols[0], -0.05)); D2.ell(g, 0, 0.08, w * 0.34, 0.22); }, w * 1.5 + 1, h * 1.12 + 0.3, 'tuft', { depth: 0.55, gap: P2.shade(cols[0], -0.45) });
    },
    flowers({ w = rr(1.8, 2.6), petal = pick([C.cream, C.pink, C.butter, C.lilac]), eye = C.butter, stem = C.leaf } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.15), r: rr(0.2, 0.28), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(stem, -0.05)); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.42], [-w * 0.15, 0.62], [w * 0.14, 0.58], [w * 0.4, 0.46], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(stem); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 7; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI * 2 / 7, 0.38); }
        for (const f of F) { g.fillStyle = ink(petal === C.butter ? C.coral : eye); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1.1, 1.75, 'flowers', { depth: 0.8 });
    },
    rock({ w = rr(1.2, 2.2), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.85], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.45, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.marks('dab', { color: C.moss, alpha: 0.5, size: 0.06, density: 0.2 });
        P.innerShade('#2a2418', { alpha: 0.3, blurPx: 8 });
      }];
    },
    // a cloud: a bank of round puffs, a pale shade layer along its belly
    cloud({ w = rr(3, 5), h = null, col = C.cloud, shade = C.cloudShade, deep = C.cloudDeep } = {}) {
      h = h ?? w * rr(0.42, 0.55);
      const P = Array.from({ length: 6 }, (_, i) => { const u = i / 5; return [(u - 0.5) * w * 0.72, h * (0.38 + 0.3 * Math.sin(u * Math.PI)) + rr(-0.1, 0.1), w * rr(0.14, 0.2)]; });
      return piece((g, ink) => {
        g.fillStyle = ink(deep); blob(g, [[-w * 0.5, 0.05], [-w * 0.46, h * 0.3], [w * 0.46, h * 0.3], [w * 0.5, 0.05]]);
        g.fillStyle = ink(shade); for (const [x, y, r] of P) D2.ell(g, x, y - r * 0.25, r * 1.05, r);
        g.fillStyle = ink(col); for (const [x, y, r] of P) D2.ell(g, x - r * 0.12, y + r * 0.08, r * 0.92, r * 0.86);
        g.fillStyle = ink('#ffffff', 'print'); for (const [x, y, r] of P.slice(1, 4)) D2.ell(g, x - r * 0.35, y + r * 0.35, r * 0.28, r * 0.18);
      }, w + 0.6, h + 0.9, 'cloud', { depth: 0.9, gap: deep, shade: '#5a5a80', soft: 0.16, lipColor: '#ffffff' });
    },
    fern({ h = rr(1.4, 2.0), col = C.fern } = {}) {
      return piece((g, ink) => {
        for (const [a, L] of [[-0.9, 0.8], [-0.4, 1], [0.1, 1.05], [0.6, 0.95], [1.0, 0.75]]) {
          const ex = Math.sin(a) * h * L, ey = Math.cos(a) * h * L;
          g.fillStyle = ink(col); ribbon(g, [[0, 0], [ex * 0.5, ey * 0.6], [ex, ey]], 0.12, 0.05);
          g.fillStyle = ink(P2.shade(col, a > 0 ? 0.12 : -0.05)); for (let k = 1; k < 6; k++) { const u = k / 6; P2.fillLeaf(g, ex * u * 0.95, ey * u, h * 0.16 * (1 - u * 0.5), Math.atan2(ey, ex) + 0.9, 0.4); P2.fillLeaf(g, ex * u * 0.95, ey * u, h * 0.16 * (1 - u * 0.5), Math.atan2(ey, ex) - 0.9, 0.4); }
        }
      }, h * 2.2, h * 1.15, 'fern', { depth: 0.7 });
    },
    mush({ h = rr(0.7, 1.0), cap = C.mush } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.cream); ribbon(g, [[0, 0], [0.02, h * 0.7]], 0.22, 0.18);
        g.fillStyle = ink(cap); blob(g, [[-h * 0.5, h * 0.62], [-h * 0.4, h * 0.9], [0, h * 1.05], [h * 0.4, h * 0.9], [h * 0.5, h * 0.62]]);
        g.fillStyle = ink(C.mushDot, 'print'); for (const [x, y] of [[-0.18, 0.82], [0.12, 0.9], [0.25, 0.72], [-0.02, 0.72]]) D2.ell(g, x * h, y * h, 0.06, 0.05);
      }, h * 1.2, h * 1.15, 'mushroom', { depth: 0.6 });
    },
    // far hills: nested sails, each nearer one lower and warmer
    hill(k, w = 40, cols = [C.hillD, C.hillC, C.hillB, C.hillA]) {
      const col = cols[k];
      return [P2.shape.hill(R, { w: w - k * 5, h: 6.5 - k * 1.3, bumps: 2 + k }), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
        P.layer((g) => { for (let i = 0; i < 12; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.45) * box.h; D2.ell(g, x, y + 0.5, 0.7, 0.6); D2.rect(g, x - 0.07, y, 0.14, 0.4); } }, P2.shade(col, -0.18), { depth: 0.5 });
        P.innerShade('#2a3418', { alpha: 0.2, blurPx: 10 });
      }];
    },
    // the rainbow: five bands in an arch, a cloud puff at each foot
    rainbow({ r = 6 } = {}) {
      const cols = ['#ee7a6c', '#f4b05e', '#f2dc6a', '#8ccf8a', '#86b4e6', '#ae98dc'];
      return piece((g, ink) => {
        cols.forEach((col, i) => { const ro = r - i * 0.42; g.fillStyle = ink(col); g.beginPath(); g.arc(0, 0.6, ro, 0, Math.PI); g.arc(0, 0.6, ro - 0.44, Math.PI, 0, true); g.closePath(); g.fill(); });
        g.fillStyle = ink(C.cloud); for (const s of [-1, 1]) { D2.ell(g, s * (r - 1.2), 0.7, 1.3, 0.75); D2.ell(g, s * (r - 0.4), 0.9, 0.9, 0.6); D2.ell(g, s * (r - 1.9), 0.95, 0.8, 0.55); }
      }, r * 2 + 1.2, r + 1.4, 'rainbow', { depth: 0.8, gap: '#f6f1e6' });
    },
  };

  // ---- the page: one print, each set's ground in its own colour ----------------------------------------------------------------
  const ROAD = P2.pathLine([[8, 10.4], [14, 9.6], [20, 10.3], [26, 9.8], [32, 10.4], [38, 9.6]], { step: 0.5 });
  const POOL = (() => { const o = []; for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; o.push([66 + Math.cos(a) * 6.5 * (1 + 0.06 * Math.sin(a * 3)), -2.4 + Math.sin(a) * 2.6]); } return o; })();
  const blobAt = (cx, cz, rx, rz, n = 26) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * rx * (1 + 0.07 * Math.sin(a * 4 + cx)), cz + Math.sin(a) * rz * (1 + 0.07 * Math.cos(a * 3))]; });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.grass, C.grassDeep, C.grassPale, C.meadow]);
    torn(blobAt(SETS.cloud, -2, 20, 17), P2.rgba(C.sky, 0.96), 'rgba(255,255,255,0.8)');                       // cloud land: a sky-blue sheet
    for (let k = 0; k < 40; k++) { const x = SETS.cloud + (rnd() - 0.5) * 36, z = -2 + (rnd() - 0.5) * 30, r = (0.8 + rnd() * 1.6) * ppu; g.fillStyle = P2.rgba('#ffffff', 0.5); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.8, r, 0, 0, 7); g.fill(); }
    torn(blobAt(SETS.forest, -3, 21, 15), P2.rgba(C.forest, 0.95), 'rgba(220,235,200,0.5)');                    // the forest floor
    washes([C.forestDeep, C.moss], { scales: [[30, 40, 120, 0.25]] });
    torn(bandOf(ROAD.pts, () => 1.6), P2.rgba(C.road, 0.97));                                                   // the road along its front
    line(ROAD.pts, 0.5, P2.rgba('#fff6dc', 0.45));
    torn(POOL, P2.rgba(C.water, 0.95), 'rgba(240,250,255,0.85)');                                              // the waterfall's pool
    for (let k = 0; k < 60; k++) { const a = rnd() * 6.28, d = rnd(); g.strokeStyle = P2.rgba(C.waterLit, 0.7); g.lineWidth = 0.08 * ppu; g.beginPath(); const x = 66 + Math.cos(a) * 5.5 * d, z = -2.4 + Math.sin(a) * 2.1 * d; g.moveTo(X(x - 0.4), Z(z)); g.lineTo(X(x + 0.4), Z(z)); g.stroke(); }
    drifts((x, y) => { const n = 2 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : C.leaf, 0.6); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); } }, { n: 9000, inside: 0.5, outside: 0.03 });
  }, { ppu: 16, seed: 41 });

  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.3, edge: EDGE, ...o }); };
  const crossy = { tree: true, pine: true, bare: true };
  const scatter = (cx, cz, list, spread, clear) => { for (const [kind, n, o = {}] of list) for (let i = 0; i < n; i++) { const x = cx + rr(-spread[0], spread[0]), z = cz + rr(-spread[1], spread[1]); if (clear && clear(x, z)) continue; put(kind, x, z, { cross: crossy[kind] || false, scale: rr(0.8, 1.1), ...o }); } };
  const house = (x, z, { w = 3.6, d = 3.0, wallH = 2.7, roofH = 1.5, wall = C.wall, roof = C.roof, win = true, door = true, yaw = 0, res = 1 } = {}) => {
    const winRect = [[0.35, 1.35], [1.3, 1.35], [1.3, 2.3], [0.35, 2.3]].map(([px, py]) => [px * w / 3.6, py * wallH / 2.7]);
    const front = (P) => {
      const { box } = P;
      P.gradient(P2.shade(wall, -0.06), P2.shade(wall, 0.04), 0.5);
      P.layer((g) => { for (let y = 0.25; y < wallH; y += 0.32) D2.rect(g, box.x0, box.y0 + y, box.w, 0.05); }, P2.shade(wall, -0.1), { depth: 0.3 });   // siding lines
      if (door) P.layer((g) => { D2.rect(g, -w * 0.36, 0, w * 0.26, wallH * 0.72, 0.12); }, C.door, { depth: 0.7 });
      if (win) P.layer((g) => { const [a, , c] = winRect; D2.rect(g, a[0] - 0.1, a[1] - 0.1, c[0] - a[0] + 0.2, c[1] - a[1] + 0.2, 0.06); }, C.cream, { depth: 0.6 });
      P.layer((g) => { D2.rect(g, -w * 0.5, 0, w, 0.22); }, P2.shade(wall, -0.2), { depth: 0.5 });
      P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 });
    };
    const gable = (P) => { P.gradient(P2.shade(wall, -0.1), P2.shade(wall, 0.0), 0.5); P.layer((g) => { const { box } = P; for (let y = 0.25; y < wallH + roofH; y += 0.32) D2.rect(g, box.x0, box.y0 + y, box.w, 0.05); }, P2.shade(wall, -0.14), { depth: 0.3 }); P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 }); };
    const roofP = (P) => { const { box } = P; P.gradient(P2.shade(roof, -0.1), P2.shade(roof, 0.06), 0.5); P.layer((g) => { for (let y = box.y0 + 0.1; y < box.y1; y += 0.34) for (let x = box.x0 + ((y * 3) % 0.5); x < box.x1; x += 0.5) D2.ell(g, x, y, 0.24, 0.17); }, P2.shade(roof, -0.14), { depth: 0.5 }); P.innerShade('#3a1a10', { alpha: 0.25, blurPx: 8 }); };
    const node = boxFold({ w, d, wallH, roofH, overhang: 0.25, paper: H.paper, seed: 600 + Math.round(x), thickness: 0.08, edgeWidth: 0.04, paints: { front, gable, roof: roofP }, holes: win ? { front: [winRect] } : {}, print: { pxPerUnit: 56 * res, effects: 1 } });
    // the back wall: the volume is closed all round (it stands only while the house stands)
    const back = makeCard(P2.shape.rect(w, wallH), { paper: H.paper, thickness: 0.08, edgeWidth: 0.04, pxPerUnit: 24, seed: 700 + Math.round(x), back: 'kraft', paint: gable, folds: [] });
    back.position.set(0, 0, -d); back.rotation.y = Math.PI; node.add(back);
    // the room behind the window: a warm back wall inside, so the hole reads as a hole into a lit room
    const inner = makeCard(P2.shape.rect(w - 0.2, wallH - 0.1), { paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: 20, seed: 710 + Math.round(x), back: false, paint: (P) => { P.gradient('#b9784a', '#e0a46a', 0.4); }, folds: [] });
    inner.position.set(0, 0.02, -d + 0.12); node.add(inner);
    const f0 = node.userData.follow; node.userData.follow = (p) => { f0(p); back.visible = inner.visible = p > 0.7; };
    const h = H.popup(null, null, { node, height: wallH + roofH, x, z, yaw, sway: 0 });
    h.house = { node, w, d, wallH, win: winRect };
    return h;
  };

  // ---- meadow: the hill by her house ---------------------------------------------------------------------------------------------
  const M = SETS.meadow; let home = null;
  stage.build('meadow', () => {
    EDGE = 0.05;
    home = house(M - 7.5, -5.5, { yaw: 0.12 });
    put('tree', M - 12.5, -8, { cross: true, make: { fruit: C.red } }); put('tree', M + 9, -9.5, { cross: true }); put('tree', M + 14, -4, { cross: true, make: { h: 5.2 } }); put('tree', M - 15, 0, { cross: true, make: { h: 5 } });
    put('bush', M - 3.5, -6.5, { make: { dots: C.pink } }); put('bush', M + 5.5, -7.5); put('bush', M - 10.5, -2.4, { make: { dots: C.butter } }); put('bush', M + 11, 1.5, { make: { dots: C.cream } });
    scatter(M, -1, [['flowers', 10], ['tuft', 14], ['rock', 3]], [16, 10], (x, z) => Math.abs(x - M + 0.5) < 6 && z > -2.5 && z < 7.5 || Math.abs(x - home.x) < 3 && z < -2);
    for (const [dx, dz] of [[-6, 9], [-2, 10.5], [3, 9.6], [7, 10.2], [10, 8.5], [-10, 8]]) put(R() < 0.5 ? 'flowers' : 'tuft', M + dx, dz, { scale: 0.8 });
    H.stack(M, -18, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 46); return { pts, paint, d: k * 2.4, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.6 });
  });
  const skyCloud = (x, z, s) => put(K.cloud({ w: 4.2 * s, h: 2.4 }), x, z, { sway: 0.08, res: 0.8 });
  stage.build('meadowSky', () => { EDGE = 0.05; skyCloud(M + 8, -6.2, 1.25); });      // the big cloud the unicorn hides behind (R01)

  // ---- cloud land ---------------------------------------------------------------------------------------------------------------
  const CL = SETS.cloud; let sheepHome = null;
  stage.build('cloud', () => {
    EDGE = 0.04;
    for (const [dx, dz, s] of [[-14, -9, 1.5], [-6, -12, 1.8], [4, -11, 1.6], [13, -9, 1.5], [-17, -2, 1.1], [17, -1, 1.2], [-11, -6, 1.0], [9, -6, 1.0]]) put(K.cloud({ w: 4.4 * s }), CL + dx, dz, { sway: 0.1, res: 0.8 });
    // the sheep's cloud island: two banks stacked, she sits on top
    put(K.cloud({ w: 3.4, h: 1.25 }), CL + 2, 0.6, { sway: 0.05, res: 1.2 });
    put(K.cloud({ w: 4.2, h: 0.9 }), CL + 2, 1.5, { sway: 0.05, res: 1.2 });
    put(K.cloud({ w: 5.0, h: 1.4 }), CL + 13, 1.2, { sway: 0.06, res: 1 });                                // the cloud bank the unicorn peeks over
    for (const [dx, dz] of [[-8, 9], [-3, 10], [3, 9.5], [9, 9], [14, 7], [-13, 7]]) put(K.cloud({ w: rr(1.8, 2.6), h: 0.8 }), CL + dx, dz, { sway: 0.05, res: 0.9 });
    for (const [dx, dz] of [[-12, 3], [-15, 6], [16, 5]]) put(K.cloud({ w: 2.4, h: 1.0 }), CL + dx, dz, { sway: 0.05 });
  });
  stage.build('sheepHome', () => {                      // the little roof far away: it rises when the story sees it (R03)
    EDGE = 0.04;
    sheepHome = house(CL + 10, -4.2, { w: 2.0, d: 1.7, wallH: 1.5, roofH: 0.9, wall: '#f6ecd6', roof: '#8fb0dc', win: false, res: 1.2 });
    put(K.cloud({ w: 3.6, h: 0.8 }), CL + 10, -2.2, { sway: 0.04 });
  });

  // ---- the starlit forest, and the road along its front ---------------------------------------------------------------------------
  const F = SETS.forest; let bush = null, roadBush = null;
  stage.build('forest', () => {
    EDGE = 0.05;
    for (const [dx, dz, k] of [[-15, -10, 'pine'], [-9, -12, 'pine'], [-3, -11, 'tree'], [3, -12.5, 'pine'], [9, -10.5, 'pine'], [15, -11, 'tree'], [-17, -5, 'pine'], [17, -5.5, 'pine'], [-12, -7, 'tree'], [12, -7.5, 'pine'], [-6, -8, 'pine'], [6, -8.2, 'tree']])
      put(k, F + dx, dz, { cross: true, make: k === 'tree' ? { col: C.forestDeep, lit: C.moss, deep: '#3d6040' } : {} });
    put('pine', F - 10.5, -1.2, { cross: true, make: { h: 7.5 } });                                           // the trunk the unicorn peeks round
    bush = put('bush', F + 6.2, -0.8, { make: { w: 3.2, col: C.forestDeep, dots: '#f6e08a' } });
    scatter(F, -3, [['fern', 12], ['mush', 6], ['tuft', 8, { make: { cols: [C.forestDeep, C.moss, C.fern] } }], ['rock', 3]], [16, 5], (x, z) => Math.abs(x - F) < 7 && z > -3.5);
    for (const [dx, dz] of [[-14, 5], [-11, 3.5], [11, 4], [15, 3], [-16, 1], [16, 0.5]]) put(R() < 0.6 ? 'fern' : 'mush', F + dx, dz, { scale: 0.9 });
  });
  stage.build('road', () => {                           // the road's own pieces (the dusk walk and the moon night)
    EDGE = 0.05;
    put('bare', F - 9.5, 7.6, { cross: true });
    roadBush = put('bush', F + 7.4, 8.2, { make: { w: 3.0, col: '#5f8656', dots: C.cream } });
    for (const [dx, dz] of [[-4, 13], [1, 13.5], [6, 12.8], [12, 13.2], [-12, 12.8]]) put('tuft', F + dx, dz, { scale: 0.75, make: { cols: [C.forestDeep, C.moss, C.grass] } });
    for (const [dx, dz] of [[-2, 7.6], [3, 7.4], [-6, 7.2], [12, 7.6]]) put('rock', F + dx, dz, { scale: 0.6 });
  });

  // ---- the rainbow waterfall ------------------------------------------------------------------------------------------------------
  const FA = SETS.falls; let spray = null;
  stage.build('falls', () => {
    EDGE = 0.05;
    // the cliff: three stepped rock plates (a stack), the water a band down the middle plate
    const cliff = (w, h, water) => [P2.roughen([[-w / 2, 0], [-w / 2, h * 0.7], [-w * 0.32, h * 0.92], [-w * 0.1, h], [w * 0.14, h * 0.96], [w * 0.36, h * 0.86], [w / 2, h * 0.66], [w / 2, 0]], R, 0.15), (P) => {
      const { box, r } = P;
      P.gradient(C.cliffDeep, C.cliffLit, 0.3);
      P.layer((g) => { for (let i = 0; i < 16; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h * 0.85, s = 0.7 + r() * 1.2; blob(g, [[x - s, y], [x - s * 0.8, y + s * 0.7], [x, y + s * 0.95], [x + s * 0.9, y + s * 0.6], [x + s, y]]); } }, P2.shade(C.cliff, 0.12), { depth: 0.8 });
      P.layer((g) => { for (let i = 0; i < 10; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h * 0.8, s = 0.5 + r() * 0.7; blob(g, [[x - s, y], [x - s * 0.6, y + s * 0.6], [x + s * 0.7, y + s * 0.5], [x + s, y]]); } }, P2.shade(C.cliff, -0.14), { depth: 0.6 });
      P.layer((g) => { for (let i = 0; i < 10; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y1 - r() * 1.2, 0.5, r() * 6.28, 0.4); }, C.leaf, { depth: 0.6 });
      if (water) {
        P.layer((g) => { g.beginPath(); g.moveTo(-1.5, -0.1); g.lineTo(1.5, -0.1); g.lineTo(1.2, h * 0.98); g.lineTo(-1.2, h * 0.98); g.closePath(); g.fill(); }, C.water, { depth: 0.8 });
        P.layer((g) => { for (let k = -3; k <= 3; k++) D2.rect(g, k * 0.36 - 0.06, 0.2 + Math.abs(k) * 0.3, 0.12, h * 0.85 - Math.abs(k) * 0.4, 0.06); }, C.waterLit, { depth: 0.4 });
      }
      P.innerShade('#2a2418', { alpha: 0.28, blurPx: 10 });
    }];
    H.stack(FA, -8.5, [cliff(24, 9, false), cliff(16, 8.4, true), cliff(26, 4.6, false)].map(([pts, paint], i) => ({ pts, paint, d: i * 1.6, dx: [0, 0, 0][i] })), { yaw: 0, res: 0.8 });
    put(K.rainbow({ r: 6.5 }), FA, -11.5, { yaw: 0, sway: 0, res: 0.8 });
    put(piece((g, ink) => {                            // the water: a falling sheet, white streaks, a foam foot
      g.fillStyle = ink(C.water); g.beginPath(); g.moveTo(-1.9, 0); g.lineTo(1.9, 0); g.lineTo(1.25, 8.2); g.lineTo(-1.25, 8.2); g.closePath(); g.fill();
      g.fillStyle = ink(C.waterDeep); for (const x of [-0.9, 0.2, 1.0]) ribbon(g, [[x * 1.3, 0.3], [x * 1.1, 4], [x, 8.0]], 0.22, 0.18);
      g.fillStyle = ink(C.waterLit); for (const x of [-1.2, -0.45, 0.55, 1.3]) ribbon(g, [[x * 1.25, 0.6], [x * 1.1, 4.4], [x * 0.95, 8.0]], 0.16, 0.1);
      g.fillStyle = ink('#f6fbff'); for (const [x, y, rr2] of [[-1.6, 0.5, 0.7], [-0.6, 0.7, 0.8], [0.5, 0.6, 0.8], [1.5, 0.5, 0.7], [0, 1.1, 0.6]]) D2.ell(g, x, y, rr2, rr2 * 0.7);
    }, 4.6, 8.6, 'waterfall', { depth: 0.8, gap: C.waterDeep, lipColor: '#f2fbff' }), FA, -5.05, { yaw: 0, sway: 0.04, res: 1 });
    spray = put(K.cloud({ w: 4.6, h: 1.4, col: '#f6fbff', shade: '#d4e8f4', deep: '#b8d6ea' }), FA + 0.5, -4.6, { sway: 0.15 });   // the spray at the foot
    put(K.cloud({ w: 3.2, h: 1.6, col: '#f6fbff', shade: '#d4e8f4', deep: '#b8d6ea' }), FA + 7.5, -1.0, { sway: 0.12 });            // the spray the unicorn peeks from
    for (const [dx, dz] of [[-7, -3.5], [6.8, -3.8], [-4.5, -0.6], [4.6, -0.4]]) put('rock', FA + dx, dz, { scale: rr(0.9, 1.3) });
    put('tree', FA - 14, -5, { cross: true }); put('tree', FA + 14, -6, { cross: true, make: { fruit: C.coral } }); put('pine', FA - 11, -9.5, { cross: true }); put('tree', FA + 11, -10, { cross: true });
    scatter(FA, 4, [['flowers', 9], ['tuft', 10], ['bush', 3]], [16, 6], (x, z) => Math.abs(x - FA) < 8.5 && z > -1 && z < 8 || Math.hypot((x - FA) / 6.5, (z + 2.4) / 2.6) < 1.2);
  });

  return { C, K, SETS, ROAD, home: () => home, sheepHome: () => sheepHome, bush: () => bush, roadBush: () => roadBush, spray: () => spray, house, put };
}
