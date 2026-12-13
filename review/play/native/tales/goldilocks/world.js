// 골디락스와 곰 세 마리 / the world: a beech-and-fir wood in early summer with the bears' log cottage in a clearing.
//   sets    'wood' stands from the opening on: the cottage (a solid volume on one hinge, level), the trees round the
//           clearing, bushes, ferns, flowers, mushrooms, rocks, far hills; the cottage opens like a dollhouse for the
//           scenes inside (house.js), so the lens goes into the very house it saw from the path
//   ground  the printed page (moss and leaf litter) and, laid on it as flat paper, the path from the left (Goldilocks
//           comes that way) to the door and on to the right (the bears' walk)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';
import { C } from './ink.js';
import { buildHouse } from './house.js';

export const PATH_Y = 0.06;
export const GOLDI_PATH = [[-44, 17], [-36, 15.5], [-28, 13.6], [-20, 11.4], [-13, 8.6], [-7, 5.2], [-2.4, 3.0], [0, 2.4]];
export const BEAR_PATH = [[0, 2.4], [4, 3.6], [10, 5.6], [17, 8.6], [25, 11.4], [34, 14]];

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#2a2a10', gap = '#2f3a1c', lip = 0.6, lipColor = '#eef0c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const K = {
    beech({ h = rr(13, 17), w = rr(8, 10.5), col = pick([C.leaf, C.leafDeep, C.moss]) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.35], [-0.1, h * 0.6]], 1.0, 0.6);
        ribbon(g, [[0, h * 0.45], [-w * 0.18, h * 0.62]], 0.4, 0.25); ribbon(g, [[0, h * 0.5], [w * 0.16, h * 0.66]], 0.4, 0.25);
        g.fillStyle = ink(C.barkLit); ribbon(g, [[-0.25, 0.3], [-0.15, h * 0.35]], 0.28, 0.18);
        const cy = h * 0.68;
        g.fillStyle = ink(P2.shade(col, -0.12)); blob(g, [[-w / 2, cy - 1], [-w * 0.45, cy + h * 0.15], [-w * 0.2, cy + h * 0.3], [w * 0.15, cy + h * 0.32], [w * 0.45, cy + h * 0.16], [w / 2, cy - 1], [w * 0.2, cy - h * 0.14], [-w * 0.25, cy - h * 0.13]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.4, cy], [-w * 0.32, cy + h * 0.17], [-w * 0.05, cy + h * 0.27], [w * 0.28, cy + h * 0.2], [w * 0.38, cy + 0.2], [w * 0.1, cy - h * 0.06], [-w * 0.2, cy - h * 0.07]]);
        g.fillStyle = ink(P2.shade(col, 0.14)); for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = R() * 0.32; P2.fillLeaf(g, Math.cos(a) * w * d, cy + h * 0.08 + Math.sin(a) * h * 0.12, 1.4, R() * 6.28, 0.42); }
      }, w + 1, h * 1.04 + 0.5, 'beech');
    },
    fir({ h = rr(14, 19), w = rr(6, 7.5) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.barkDeep); ribbon(g, [[0, -0.1], [0, h * 0.3]], 0.8, 0.7);
        for (let k = 0; k < 4; k++) { const y0 = h * (0.16 + k * 0.19), ww = w * (1 - k * 0.2) / 2, y1 = y0 + h * 0.34; g.fillStyle = ink(k % 2 ? C.fir : C.firDeep); g.beginPath(); g.moveTo(-ww, y0); g.quadraticCurveTo(-ww * 0.4, y0 + 0.4, 0, y0 - 0.2); g.quadraticCurveTo(ww * 0.4, y0 + 0.4, ww, y0); g.lineTo(0, y1); g.closePath(); g.fill(); }
      }, w + 1, h + 0.4, 'fir');
    },
    bush({ w = rr(3, 4.4), col = pick([C.leaf, C.moss, C.fern]), berry = R() < 0.5 } = {}) {
      const h = w * rr(0.55, 0.7);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.17 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 24; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.11, r() * 6.28, 0.34); }, P2.shade(col, 0.16), { depth: 0.8 });
        if (berry) P.layer((g) => { for (let i = 0; i < 9; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.25 + r() * 0.6) * box.h, w * 0.03, w * 0.03); }, C.coral, { depth: 0.6 });
        P.innerShade('#1a2a10', { alpha: 0.3, blurPx: 9 });
      }];
    },
    flowers({ w = rr(2.0, 2.8), petal = pick([C.cream, C.pinkF, C.gold, C.lavender]) } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.55, 1.2), r: rr(0.2, 0.28), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w * 0.5, 0], [-w * 0.42, 0.45], [-w * 0.15, 0.7], [w * 0.14, 0.62], [w * 0.4, 0.5], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.leafDeep); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 7; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI * 2 / 7, 0.4); }
        for (const f of F) { g.fillStyle = ink(petal === C.gold ? C.coral : C.gold); D2.ell(g, f.x, f.y, f.r * 0.34, f.r * 0.34); }
      }, w + 1.2, 1.8, 'flowers', { depth: 0.8 });
    },
    fern({ h = rr(1.6, 2.4) } = {}) {
      return piece((g, ink) => {
        for (let k = 0; k < 6; k++) { const a = Math.PI * (0.15 + 0.7 * k / 5), L = h * rr(0.8, 1.1); g.fillStyle = ink(k % 2 ? C.fern : C.leafDeep); ribbon(g, [[0, 0], [Math.cos(a) * L * 0.5, Math.sin(a) * L * 0.7], [Math.cos(a) * L, Math.sin(a) * L * 0.8]], (u) => 0.5 * (1 - u * 0.8)); }
      }, h * 2.2, h * 1.1, 'fern', { depth: 0.6 });
    },
    mushroom({ h = rr(0.8, 1.2) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.cream); ribbon(g, [[0, 0], [0.03, h * 0.7]], 0.32, 0.26);
        g.fillStyle = ink(C.coral); blob(g, [[-0.62, h * 0.62], [-0.45, h * 0.95], [0, h * 1.1], [0.45, h * 0.95], [0.62, h * 0.62]]);
        g.fillStyle = ink(C.cream, 'print'); for (const [x, y] of [[-0.25, h * 0.85], [0.18, h * 0.95], [0.38, h * 0.75]]) D2.ell(g, x, y, 0.07, 0.06);
      }, 1.6, h * 1.25, 'mushroom', { depth: 0.6 });
    },
    rock({ w = rr(1.6, 2.8), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => { P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4); P.marks('dab', { color: C.moss, alpha: 0.6, size: 0.07, density: 0.3 }); P.innerShade('#2a2410', { alpha: 0.3, blurPx: 8 }); }];
    },
    hill(k, w = 70) { const col = [C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 9 - k * 2, bumps: 3 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 26; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.2 + r() * 0.5) * box.h; g.beginPath(); g.moveTo(x - 0.7, y); g.lineTo(x, y + 2.2); g.lineTo(x + 0.7, y); g.closePath(); g.fill(); } }, P2.shade(col, -0.2), { depth: 0.5 });
      P.innerShade('#2a3418', { alpha: 0.22, blurPx: 10 });
    }]; },
  };

  // ---- the page and the path ------------------------------------------------------------------------------------------------
  const pathPts = (ctrl, w0) => { const L = P2.pathLine(ctrl, { step: 0.6 }).pts, A = [], B = []; L.forEach(([x, z], i) => { const [ax, az] = L[Math.max(0, i - 1)], [bx, bz] = L[Math.min(L.length - 1, i + 1)], tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1, w = w0 * (1 + 0.15 * Math.sin(i * 0.7)); A.push([x - tz / n * w, z + tx / n * w]); B.push([x + tz / n * w, z - tx / n * w]); }); return [...A, ...B.reverse()]; };
  H.printGround(({ g, ppu, X, Z, rnd, washes, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    for (let k = 0; k < 2400; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.06 + rnd() * 0.1) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(C.leafDeep, 0.45) : rnd() < 0.5 ? P2.rgba('#b98a52', 0.45) : P2.rgba('#f4f0d0', 0.5);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.4, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.moss : C.fern, 0.7); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 9; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); } }, { n: 9000, inside: 0.5, outside: 0.05 });
  }, { ppu: 22, seed: 41 });
  const flat = (poly, col, ppu, name) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint: (P) => { const { box, r, g } = P; P.gradient(P2.shade(col, -0.03), P2.shade(col, 0.02), 0.6);
      P.draw(() => { for (let i = 0; i < box.w * box.h * 3; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, s = 0.02 + r() * 0.05; g.fillStyle = r() < 0.55 ? P2.rgba(P2.shade(C.pathDeep, -0.2), 0.5) : P2.rgba('#fffaf0', 0.7); g.beginPath(); g.ellipse(x, y, s * 1.3, s, r() * 3, 0, 7); g.fill(); } });
      P.layer((gg) => { for (let i = 0; i < box.w * box.h * 0.03; i++) D2.ell(gg, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.08 + r() * 0.1, 0.06 + r() * 0.06, r() * 3); }, '#d8ccb0', { depth: 0.25, shade: 0.4 });
      P.innerShade('#5a4a20', { alpha: 0.14, blurPx: 12 }); P.rim({ width: 0.04, color: '#f6efd8', dark: P2.shade(C.pathDeep, -0.2), darkWidth: 0.01 }); },
      paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 88, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = PATH_Y - 0.02; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  flat(pathPts(GOLDI_PATH, 1.5), C.path, 34, 'path (goldilocks)');
  const bp = flat(pathPts(BEAR_PATH, 1.4), C.path, 30, 'path (bears)'); bp.position.y += 0.003;
  flat([[-6, 4.2], [6, 4.2], [7.5, 1.6], [6.5, -0.2], [-6.5, -0.2], [-7.5, 1.6]], C.path, 34, 'yard').position.y -= 0.004;

  // ---- placement ---------------------------------------------------------------------------------------------------------------
  const dSeg = (x, z, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t); };
  const nearPath = (x, z, path, r) => path.some((p, i) => i && dSeg(x, z, path[i - 1], p) < r);
  const free = (x, z, m = 0) => {
    if (x > -11 - m && x < 11 + m && z > -13 - m && z < 5 + m) return false;              // the cottage and its yard
    if (x < -9 && x > -27 && z > -1 && z < 10 && z < (-(x + 9)) * 0.6 + 1.5) return false;  // where the facade swings open
    if (nearPath(x, z, GOLDI_PATH, 2.4 + m) || nearPath(x, z, BEAR_PATH, 2.3 + m)) return false;
    return true;
  };
  const EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  const RANK = ['beech', 'fir', 'bush', 'fern', 'rock', 'flowers', 'mushroom'];
  const SWAY = { beech: 0.1, fir: 0.08, bush: 0.3, fern: 0.6, rock: 0, flowers: 0.45, mushroom: 0 };
  const CROSS = { beech: true, fir: true };
  const LOW = (x, z) => z > 9;
  const group = (x, z, kinds, size = 1) => {
    kinds = kinds.split(' ').sort((a, b) => RANK.indexOf(a) - RANK.indexOf(b));
    clusterLayout(x, z, { n: kinds.length, size: size * 5, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
      if (!free(c.x, c.z, 0.3)) return;
      let kind = kinds[i]; if (LOW(c.x, c.z) && (kind === 'beech' || kind === 'fir')) kind = 'bush';
      const big = kind === 'beech' || kind === 'fir';
      put(kind, c.x, c.z, { scale: big ? size : Math.min(1.2, c.scale * size), sway: SWAY[kind], cross: CROSS[kind] || false, res: big ? 0.7 : 0.9 });
    });
  };

  let house = null;
  stage.build('wood', () => {
    house = buildHouse(H);
    H.popup(null, null, { node: house.group, height: 13.4, x: 0, z: 0, yaw: 0, sway: 0, level: true, order: 0 });
    // the trees close round the clearing; the wood thickens behind
    group(-18, -12, 'beech fir bush fern rock', 1.0); group(18, -12, 'fir beech bush flowers fern', 1.0);
    group(-8, -20, 'fir beech bush rock', 1.05); group(8, -21, 'beech fir bush fern', 1.05); group(0, -27, 'fir beech fir bush', 1.1);
    group(-26, -4, 'beech bush fern mushroom', 1.0); group(26, -3, 'beech fir bush mushroom rock', 1.0);
    group(-34, 6, 'fir beech bush fern flowers', 1.0); group(-22, 22, 'bush flowers fern rock mushroom', 0.9);
    group(-40, -10, 'beech fir bush', 1.1); group(38, -12, 'fir beech bush', 1.1); group(-16, -30, 'beech fir bush', 1.15); group(18, -32, 'fir fir beech', 1.15);
    group(32, 4, 'beech bush flowers fern', 1.0); group(12, 18, 'bush flowers rock mushroom', 0.85); group(-6, 16, 'flowers fern mushroom', 0.8);
    group(-30, 20, 'bush flowers fern', 0.9); group(24, 21, 'bush fern flowers', 0.9); group(-48, 4, 'fir beech bush', 1.1); group(44, 2, 'beech fir bush', 1.1);
    group(-12, 13, 'flowers mushroom fern', 0.8); group(6, 11, 'flowers fern', 0.7);
    // flowers along Goldilocks's path (she picks three)
    for (const [x, z] of [[-34, 18.6], [-27, 16.6], [-22, 9.6], [-17, 13.6], [-31, 12.4]]) if (free(x, z, -1.2)) put('flowers', x, z, { scale: 0.9, sway: 0.5, make: { petal: pick([C.pinkF, C.gold, C.cream]) } });
    for (let i = 0; i < 60; i++) { const x = rr(-50, 46), z = rr(-34, 26); if (!free(x, z, 0.8)) continue; const k = R(), kind = k < 0.35 ? 'fern' : k < 0.6 ? 'flowers' : k < 0.75 ? 'mushroom' : k < 0.88 ? 'rock' : 'bush'; put(kind, x, z, { scale: rr(0.6, 0.95), sway: SWAY[kind], res: 0.8 }); }
    H.stack(-6, -42, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k, 86); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.6 });
  });
  return { K, house, free, put };
}
