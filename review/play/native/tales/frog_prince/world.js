// 개구리 왕자 / the world: three sets on one printed page, each drawn and cut here in this tale's own palette.
//   yard    the castle garden (R01, R10): a castle of solid folded volumes (a keep, three round towers with cone roofs
//           and flags), rose hedges, topiaries, flower beds and blossom trees round a pale paved yard
//   spring  the spring in the wood (R02-R05): a round spring of clear water laid on the page (a flat card), stones on
//           its far rim, lily pads, reeds, blossom trees and ferns; a castle tower far off
//   hall    inside the castle (R06-R09), a dollhouse open to the lens: the dining room (a door in its back wall into a
//           dark corridor, two arched windows on the evening, a long table under a cloth with plates, bread and a
//           candle) and, past a short wall, the princess's room (an arched night window, a bed with a crown headboard
//           and a pillow)
// One set stands at a time; the lens travels across the page between them while one folds and the next rises.
// Every piece is a function with options (colours, sizes), so it can move into a shared cast and prop library.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#a9bd78', wash: '#9db46c', washDeep: '#8aa35e', washPale: '#bccb8c', meadow: '#b3c47e',
  pave: '#ece0c4', paveDeep: '#d9c8a4', stone: '#e9d9c2', stoneDeep: '#cdb89c', stoneDark: '#a8937a', roof: '#c4574a', roofDeep: '#9e4038', roofLit: '#d8705e',
  leaf: '#6f9a4e', leafDeep: '#527d3c', leafLit: '#8db466', moss: '#5d8a46', sage: '#94ad6e', rose: '#d9505a', pink: '#f2a0b0', blossom: '#f6c6d0', white: '#fbf3e4', gold: '#e8b84a', goldDeep: '#c9952f', lav: '#9a86c4', sky: '#cfe3ea',
  water: '#7fb8c0', waterDeep: '#5e9fae', waterLit: '#b7dde0', pad: '#6fa052', padDeep: '#4f8040', reed: '#8a9a4c', cattail: '#7a5034',
  wood: '#c89a66', woodDeep: '#a87a4a', woodLit: '#dcb382', wall: '#f3e6cc', wallDeep: '#e2cfae', band: '#c9a046', carpet: '#5a74b0', carpetDeep: '#46609a', cloth: '#fbf4e6', clothDeep: '#e9dcc4',
  dusk: '#e8a27a', duskHi: '#f4c99a', night: '#2e3a6e', nightDeep: '#222c58', moon: '#fbefc4', valance: '#f0a8b8', valanceDeep: '#dc8ea0', quilt: '#f6d8e0', bread: '#d99a4e', breadDeep: '#b87a34', ink: '#3a2412',
  hillA: '#9fb880', hillB: '#8aa874', hillC: '#7e9a7e', hillD: '#7d8f8a',
};
export const AREA = { yard: [-40, 0], spring: [0, 0], hall: [40, 0] };
export const POND = { x: 1.5, z: -1.2, rx: 5.0, rz: 3.4 };
export const TABLE = { x: 34.4, z: -2.6, w: 7.0, d: 2.6, h: 1.25 };
export const BED = { x: 52.2, z: -4.5, w: 4.4, d: 4.6, h: 1.05 };
export const PILLOW = { x: 52.2, z: -6.0, y: BED.h + 0.22 };
export const DOOR = { x: 28.2, z: -7.0, w: 2.2, h: 3.4 };

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  // one drawing, cut and printed in layers; a gap closed in by its parts stays inside the card, printed a deep shade
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#2a3414', gap = '#3a4a24', lip = 0.6, lipColor = '#f2ecc8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  let EDGE = 0.05;
  const put = (pc, x, z, o = {}) => H.popup(pc[0], pc[1], { x, z, sway: 0.3, edge: EDGE, ...o });

  // ---- the pieces: each returns [outline, print] -------------------------------------------------------------------------
  const K = {
    // a rose hedge: a long leafy mound, darker leaves, roses
    hedge({ w = 5, h = 1.6, col = C.leaf, flower = C.rose } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.08)); blob(g, [[-w / 2, 0], [-w / 2 - 0.1, h * 0.6], [-w * 0.35, h], [-w * 0.1, h * 0.92], [w * 0.15, h * 1.02], [w * 0.38, h * 0.94], [w / 2 + 0.1, h * 0.6], [w / 2, 0]]);
        g.fillStyle = ink(col); for (let i = 0; i < Math.round(w * 2.2); i++) { const x = rr(-w * 0.45, w * 0.45), y = rr(h * 0.25, h * 0.85); D2.ell(g, x, y, rr(0.35, 0.5), rr(0.25, 0.34)); }
        g.fillStyle = ink(C.leafLit, 'print'); for (let i = 0; i < Math.round(w * 3); i++) P2.fillLeaf(g, rr(-w * 0.45, w * 0.45), rr(h * 0.3, h * 0.9), 0.22, rr(0, 6.28), 0.4);
        if (flower) { g.fillStyle = ink(flower); for (let i = 0; i < Math.round(w * 1.4); i++) { const x = rr(-w * 0.42, w * 0.42), y = rr(h * 0.3, h * 0.88); D2.ell(g, x, y, 0.15, 0.14); } }
      }, w + 0.6, h + 0.3, 'rose hedge', { depth: 0.7 });
    },
    // a topiary: a clipped ball (or two) on a stem in a clay pot
    topiary({ h = 3.2, col = C.leafDeep, pot = '#c97a52', two = false } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.08, 0.5, 0.16, h * 0.6, 0.04);
        g.fillStyle = ink(col); D2.ell(g, 0, h * 0.72, 0.85, 0.82); if (two) D2.ell(g, 0, h * 0.36, 0.55, 0.5);
        g.fillStyle = ink(C.leaf); D2.ell(g, -0.2, h * 0.78, 0.55, 0.5); if (two) D2.ell(g, -0.12, h * 0.4, 0.34, 0.3);
        g.fillStyle = ink(C.leafLit, 'print'); for (let i = 0; i < 14; i++) P2.fillLeaf(g, rr(-0.6, 0.6), h * 0.72 + rr(-0.55, 0.55), 0.16, rr(0, 6.28), 0.4);
        g.fillStyle = ink(pot); D2.poly(g, [[-0.5, 0.62], [0.5, 0.62], [0.38, 0], [-0.38, 0]]); g.fillStyle = ink(P2.shade(pot, 0.12)); D2.rect(g, -0.56, 0.5, 1.12, 0.16, 0.04);
      }, 2.0, h + 0.2, 'topiary', { depth: 0.8 });
    },
    // a blossom tree: a short trunk, a round crown, blossoms
    tree({ h = 6, w = 4.6, col = C.leaf, bloom = C.blossom } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.woodDeep); ribbon(g, [[0, -0.05], [0.1, h * 0.3], [-0.05, h * 0.55]], 0.6, 0.35);
        ribbon(g, [[0, h * 0.42], [-w * 0.18, h * 0.6]], 0.3, 0.18); ribbon(g, [[0, h * 0.45], [w * 0.2, h * 0.62]], 0.28, 0.16);
        g.fillStyle = ink(P2.shade(col, -0.12)); blob(g, [[-w / 2, h * 0.62], [-w * 0.42, h * 0.86], [-w * 0.2, h], [w * 0.1, h * 1.0], [w * 0.4, h * 0.9], [w / 2, h * 0.66], [w * 0.3, h * 0.48], [0, h * 0.44], [-w * 0.3, h * 0.48]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.4, h * 0.68], [-w * 0.3, h * 0.86], [-w * 0.05, h * 0.94], [w * 0.25, h * 0.88], [w * 0.36, h * 0.7], [w * 0.1, h * 0.56], [-w * 0.2, h * 0.56]]);
        if (bloom) { g.fillStyle = ink(bloom); for (let i = 0; i < 26; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 0.85; D2.ell(g, Math.cos(a) * w * 0.4 * d, h * 0.73 + Math.sin(a) * h * 0.2 * d, 0.2, 0.18); } }
        g.fillStyle = ink(C.white, 'print'); if (bloom) for (let i = 0; i < 14; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 0.8; D2.ell(g, Math.cos(a) * w * 0.4 * d, h * 0.73 + Math.sin(a) * h * 0.2 * d, 0.06, 0.06); }
      }, w + 0.8, h + 0.4, 'blossom tree', { depth: 1 });
    },
    // a low bush with flowers
    bush({ w = rr(1.8, 2.8), col = pick([C.leaf, C.moss, C.sage]), flower = pick([C.rose, C.pink, C.white, C.lav, null]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.1)); blob(g, [[-w / 2, 0], [-w * 0.45, h * 0.6], [-w * 0.2, h], [w * 0.15, h * 0.95], [w * 0.44, h * 0.62], [w / 2, 0]]);
        g.fillStyle = ink(col); for (let i = 0; i < 7; i++) D2.ell(g, rr(-w * 0.35, w * 0.35), rr(h * 0.3, h * 0.75), w * 0.16, h * 0.2);
        g.fillStyle = ink(C.leafLit, 'print'); for (let i = 0; i < 10; i++) P2.fillLeaf(g, rr(-w * 0.4, w * 0.4), rr(h * 0.3, h * 0.85), 0.16, rr(0, 6.28), 0.4);
        if (flower) { g.fillStyle = ink(flower); for (let i = 0; i < 6; i++) D2.ell(g, rr(-w * 0.36, w * 0.36), rr(h * 0.35, h * 0.85), 0.11, 0.1); }
      }, w + 0.4, h + 0.3, 'bush', { depth: 0.7 });
    },
    // a flower bed: leaves and tall flowers in several colours
    flowers({ w = rr(1.6, 2.4), cols = [C.rose, C.gold, C.lav, C.white, C.pink] } = {}) {
      const F = Array.from({ length: 7 }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.45, 1.0), c: pick(cols) }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w / 2, 0], [-w * 0.4, 0.42], [0, 0.6], [w * 0.4, 0.42], [w / 2, 0]]);
        for (const f of F) { g.fillStyle = ink(C.leafDeep); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.08, 0.06); }
        for (const f of F) { g.fillStyle = ink(f.c); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, 0.17, k * Math.PI / 3, 0.45); g.fillStyle = ink(C.gold, 'print'); D2.ell(g, f.x, f.y, 0.05, 0.05); }
      }, w + 0.6, 1.3, 'flower bed', { depth: 0.6 });
    },
    rock({ w = rr(0.8, 1.6), col = pick([C.stone, C.stoneDeep, '#bfb2a0']) } = {}) {
      const h = w * rr(0.45, 0.6);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.85], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.45, box.y0 + box.h * 0.3]], P2.shade(col, 0.15), { depth: 0.6 });
        P.marks('dab', { color: C.sage, alpha: 0.5, size: 0.08, density: 0.3 });
        P.innerShade('#3a3020', { alpha: 0.3, blurPx: 8 });
      }];
    },
    // reeds and cattails at the water's edge
    reeds({ h = rr(2.2, 3.0), n = 7 } = {}) {
      const B = Array.from({ length: n }, (_, i) => ({ x: (i / (n - 1) - 0.5) * 1.2 + rr(-0.1, 0.1), L: h * rr(0.7, 1.05), b: rr(-0.35, 0.35), cat: i % 3 === 1 }));
      return piece((g, ink) => {
        for (const b of B) { g.fillStyle = ink(b.cat ? C.leafDeep : pick([C.reed, C.sage, C.moss])); ribbon(g, [[b.x, -0.05], [b.x + b.b * 0.3, b.L * 0.5], [b.x + b.b, b.L]], b.cat ? 0.08 : 0.16, b.cat ? 0.06 : 0.03); }
        for (const b of B) if (b.cat) { g.fillStyle = ink(C.cattail); D2.ell(g, b.x + b.b * 0.92, b.L * 0.86, 0.09, 0.26, -b.b * 0.3); }
        g.fillStyle = ink(C.moss); D2.ell(g, 0, 0.06, 0.8, 0.16);
      }, 2.6, h * 1.1 + 0.3, 'reeds', { depth: 0.6 });
    },
    fern({ w = rr(1.6, 2.2) } = {}) {
      return piece((g, ink) => {
        for (let i = 0; i < 6; i++) { const a = Math.PI * (0.15 + 0.7 * i / 5), L = w * rr(0.45, 0.6); g.fillStyle = ink(i % 2 ? C.leaf : C.moss); P2.fillLeaf(g, Math.cos(a) * 0.08, 0, L, a, 0.26); }
      }, w * 1.3 + 0.4, w * 0.75 + 0.3, 'fern', { depth: 0.6 });
    },
    hill(k, w = 60) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 7 - k * 1.4, bumps: 2 + k }), (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 18; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.5, 0.8, 0.7); } }, P2.shade(col, -0.16), { depth: 0.5 });   // far trees as marks
      P.innerShade('#2a3424', { alpha: 0.2, blurPx: 10 });
    }]; },
  };

  // ---- the castle: folded volumes (every side and the roof there; no flat fronts) --------------------------------------
  const stonePaint = (col = C.stone, { windows = [], door = null, band = true } = {}) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.05), 0);
    P.draw((g) => { g.strokeStyle = P2.rgba(P2.shade(col, -0.22), 0.5); g.lineWidth = 0.035; for (let y = 0.5, row = 0; y < box.h; y += 0.5, row++) { g.beginPath(); g.moveTo(box.x0, box.y0 + y); g.lineTo(box.x1, box.y0 + y); g.stroke(); for (let x = (row % 2) * 0.45; x < box.w; x += 0.9) { g.beginPath(); g.moveTo(box.x0 + x, box.y0 + y); g.lineTo(box.x0 + x, box.y0 + y - 0.5); g.stroke(); } } });
    if (band) P.layer((g) => D2.rect(g, box.x0, box.y1 - 0.42, box.w, 0.22), P2.shade(col, -0.12), { depth: 0.5 });
    for (const [wx, wy, ww, wh] of windows) {
      P.layer((g) => { D2.rect(g, box.x0 + wx - ww / 2 - 0.08, box.y0 + wy - 0.08, ww + 0.16, wh, 0.06); D2.ell(g, box.x0 + wx, box.y0 + wy + wh - 0.08, ww / 2 + 0.08, ww / 2 + 0.08); }, C.gold, { depth: 0.5 });
      P.layer((g) => { D2.rect(g, box.x0 + wx - ww / 2, box.y0 + wy, ww, wh - 0.1); D2.ell(g, box.x0 + wx, box.y0 + wy + wh - 0.1, ww / 2, ww / 2); }, '#3a4a78', { depth: 0.5 });
      P.layer((g) => D2.rect(g, box.x0 + wx - 0.03, box.y0 + wy, 0.06, wh + ww / 2 - 0.15), C.gold, { depth: 0.3 });
    }
    if (door) {
      const [dx, dw, dh] = door;
      P.layer((g) => { D2.rect(g, box.x0 + dx - dw / 2 - 0.15, box.y0, dw + 0.3, dh); D2.ell(g, box.x0 + dx, box.y0 + dh, dw / 2 + 0.15, dw / 2 + 0.15); }, C.stoneDark, { depth: 0.6 });
      P.layer((g) => { D2.rect(g, box.x0 + dx - dw / 2, box.y0, dw, dh); D2.ell(g, box.x0 + dx, box.y0 + dh, dw / 2, dw / 2); }, C.woodDeep, { depth: 0.6 });
      P.draw((g) => { g.strokeStyle = P2.rgba(C.ink, 0.35); g.lineWidth = 0.04; for (let x = -dw / 2 + dw / 4; x < dw / 2; x += dw / 4) { g.beginPath(); g.moveTo(box.x0 + dx + x, box.y0); g.lineTo(box.x0 + dx + x, box.y0 + dh + dw * 0.4); g.stroke(); } });
      P.layer((g) => D2.ell(g, box.x0 + dx + dw * 0.3, box.y0 + dh * 0.5, 0.08, 0.08), C.gold, { depth: 0.3 });
    }
    P.innerShade('#4a3420', { alpha: 0.22, blurPx: 10 });
  };
  const roofPaint = (col = C.roof) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.06), 0);
    P.draw((g) => { g.fillStyle = P2.rgba(P2.shade(col, -0.25), 0.55); for (let y = 0.3, row = 0; y < box.h; y += 0.42, row++) for (let x = (row % 2) * 0.25; x < box.w; x += 0.5) { g.beginPath(); g.ellipse(box.x0 + x, box.y0 + y, 0.2, 0.14, 0, Math.PI, 0); g.fill(); } });
    P.innerShade('#3a1a10', { alpha: 0.25, blurPx: 8 });
  };
  const octagon = (r) => Array.from({ length: 8 }, (_, i) => { const a = Math.PI / 2 + (i + 0.5) * Math.PI / 4; return [Math.cos(a) * r, Math.sin(a) * r]; });
  /** A round tower: an eight-sided folded tube, a cone roof, a flag on top (shown once it stands). */
  const tower = (x, z, { r = 1.6, h = 8, roofH = 3.4, col = C.stone, roofCol = C.roof, flag = C.rose, res = 0.8 } = {}) => {
    const L = 2 * r * Math.sin(Math.PI / 8);
    const node = new THREE.Group(), body = prismFold(octagon(r), { h, roof: 'pyramid', roofH, paper: H.paper, seed: Math.round(x * 7 + z), edgeWidth: 0.04, paints: { wall: stonePaint(col, { windows: [[L / 2, h * 0.55, Math.min(0.55, L * 0.45), 0.9]] }), roof: roofPaint(roofCol) }, print: H.cardOpts(x, z, 1, null, res), center: true });
    node.add(body);
    let fl = null;
    if (flag) {
      fl = new THREE.Group(); fl.position.set(0, h + roofH - 0.1, 0);
      const [pp, pn] = piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.05, 0, 0.1, 1.8); g.fillStyle = ink(flag); D2.poly(g, [[0.04, 1.75], [1.2, 1.5], [0.9, 1.3], [1.2, 1.1], [0.04, 0.95]]); g.fillStyle = ink(C.gold); D2.ell(g, 0, 1.82, 0.1, 0.1); }, 2.6, 2.0, 'flag', { depth: 0.5 });
      fl.add(makeCard(pp, { ...H.cardOpts(x, z, 1, null, 1.4), paint: pn, folds: [], contact: null, back: 'mirror' })); node.add(fl);
    }
    node.userData.follow = (p) => { body.userData.follow(p); if (fl) fl.visible = p > 0.92; };
    node.userData.follow(1);
    return H.popup(null, null, { node, height: h + roofH, x, z, yaw: 0, sway: 0 });
  };
  /** A keep: a box on a rectangular plan with a flat roof and battlements standing on its lid. */
  const keep = (x, z, { w = 9, d = 4, h = 6.5, col = C.stone, res = 0.8 } = {}) => {
    const fp = [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
    const front = stonePaint(col, { windows: [[w * 0.2, h * 0.5, 0.7, 1.3], [w * 0.8, h * 0.5, 0.7, 1.3], [w * 0.5, h * 0.66, 0.9, 1.4]], door: [w / 2, 1.6, 2.2] }), side = stonePaint(col, { windows: [[d / 2, h * 0.55, 0.6, 1.1]] });
    const lidPaint = (P) => { P.fill(P2.shade(col, -0.1)); P.marks('dab', { color: P2.shade(col, -0.2), alpha: 0.4, size: 0.06, density: 0.4 }); };
    const node = prismFold(fp, { h, roof: 'flat', paper: H.paper, seed: 71, edgeWidth: 0.04, paints: { wall: [front, side, stonePaint(col), side], roof: lidPaint }, print: H.cardOpts(x, z, 1, null, res) });
    // battlements: a cut strip standing on the lid's front edge (it rides the lid as it closes)
    const n = 9, seg = w / (2 * n), edge = [];
    for (let i = 0; i < 2 * n; i++) { const xa = -w / 2 + i * seg, y = i % 2 === 0 ? 0.6 : 0.3; edge.push([xa, y], [xa + seg, y]); }
    const bm = makeCard([[-w / 2, 0], [w / 2, 0], ...edge.reverse()], { ...H.cardOpts(x, z, 1, null, res), paint: stonePaint(col, { band: false }), folds: [], contact: null, back: 'mirror' });
    bm.position.set(0, 0, d / 2 - 0.06); node.userData.top.add(bm);
    return H.popup(null, null, { node, height: h + 0.6, x, z, yaw: 0, sway: 0 });
  };

  // ---- the page -----------------------------------------------------------------------------------------------------------
  const YX = AREA.yard[0], HX = AREA.hall[0];
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.meadow]);
    // the yard's paved oval and the path to the gate
    const oval = (cx, cz, rx, rz, n = 48) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * rx * (1 + 0.03 * Math.sin(a * 5)), cz + Math.sin(a) * rz * (1 + 0.03 * Math.sin(a * 3 + 1))]; });
    torn([[YX - 1.6, -9.6], [YX + 1.6, -9.6], [YX + 1.9, -3], [YX - 1.9, -3]], P2.rgba(C.pave, 0.95));
    torn(oval(YX, 1.2, 9.5, 5.6), P2.rgba(C.pave, 0.95));
    g.strokeStyle = P2.rgba(C.paveDeep, 0.6); g.lineWidth = 0.05 * ppu;
    for (let i = 0; i < 90; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 0.92, x = YX + Math.cos(a) * 9.5 * d, z = 1.2 + Math.sin(a) * 5.6 * d, s = (0.35 + rnd() * 0.3) * ppu; g.beginPath(); g.ellipse(X(x), Z(z), s, s * 0.7, rnd() * 3, 0, 7); g.stroke(); }
    // the spring's bank: a ring of deeper grass round where the water lies
    torn(oval(POND.x, POND.z, POND.rx + 1.6, POND.rz + 1.3), P2.rgba(C.washDeep, 0.55));
    // the hall's floor: planks; a blue carpet in the dining room, a round rug in the bedroom
    torn([[HX - 16.5, -7.4], [HX + 18.5, -7.4], [HX + 18.5, 9.5], [HX - 16.5, 9.5]], C.wood, 'rgba(250,236,210,0.5)');
    g.strokeStyle = P2.rgba(C.woodDeep, 0.7); g.lineWidth = 0.05 * ppu;
    for (let z = -7.4; z < 9.5; z += 0.8) { g.beginPath(); g.moveTo(X(HX - 16.5), Z(z)); g.lineTo(X(HX + 18.5), Z(z)); g.stroke(); for (let x = HX - 16.5 + ((z * 1.25) % 2) * 1.5; x < HX + 18.5; x += 3) { g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x), Z(z + 0.8)); g.stroke(); } }
    g.fillStyle = '#2e2018'; g.fillRect(X(DOOR.x - 2.1), Z(-9.4), 4.2 * ppu, 2.3 * ppu);                                          // the corridor behind the door: dark
    torn([[HX - 12.5, -5.8], [HX + 2.0, -5.8], [HX + 2.0, 5.5], [HX - 12.5, 5.5]], C.carpet, 'rgba(240,220,160,0.8)');
    g.strokeStyle = P2.rgba(C.gold, 0.8); g.lineWidth = 0.12 * ppu; g.strokeRect(X(HX - 12.0), Z(-5.3), (14.0) * ppu, 10.3 * ppu);
    torn(oval(HX + 10.5, 1.2, 3.6, 2.4), C.valance, 'rgba(250,236,220,0.8)');
    g.strokeStyle = P2.rgba(C.white, 0.7); g.lineWidth = 0.1 * ppu; g.beginPath(); g.ellipse(X(HX + 10.5), Z(1.2), 3.1 * ppu, 1.95 * ppu, 0, 0, 7); g.stroke();
    // grass ticks and daisies in drifts over the meadow (not on the floors)
    drifts((x, y) => {
      const wx = x / ppu + H.bounds.x0, wz = y / ppu + H.bounds.z0;
      if (wx > HX - 17 && wz > -7.6) return;
      for (let q = 0; q < 3; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.leafDeep : C.leafLit, 0.6); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); }
      if (rnd() < 0.08) { g.fillStyle = P2.rgba(rnd() < 0.5 ? C.white : C.gold, 0.9); g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill(); }
    }, { n: 9000, inside: 0.6, outside: 0.05 });
  }, { ppu: 20, seed: 33 });

  // the spring's water: a flat sheet of paper on the page, ringed and lit (the lens comes close: printed fine)
  const pondPts = Array.from({ length: 56 }, (_, i) => { const a = i / 56 * Math.PI * 2; return [POND.x + Math.cos(a) * POND.rx * (1 + 0.035 * Math.sin(a * 4 + 1)), POND.z + Math.sin(a) * POND.rz * (1 + 0.04 * Math.sin(a * 3))]; });
  const water = makeCard(pondPts.map(([x, z]) => [x, -z]), { paint: (P) => {
    const { box, r } = P;
    P.gradient(C.waterDeep, C.water, 0.3);
    P.draw((g) => { for (let i = 0; i < 4; i++) { g.strokeStyle = P2.rgba(C.waterLit, 0.22 - i * 0.04); g.lineWidth = 0.04; g.beginPath(); g.ellipse(box.x0 + box.w * 0.5, box.y0 + box.h * 0.5, box.w * (0.12 + i * 0.06), box.h * (0.12 + i * 0.06), 0, 0, 7); g.stroke(); } });
    P.layer((g) => { for (let i = 0; i < 4; i++) D2.ell(g, box.x0 + (0.2 + r() * 0.6) * box.w, box.y0 + (0.25 + r() * 0.5) * box.h, 0.35 + r() * 0.3, 0.04, 0); }, P2.rgba(C.waterLit, 0.55), { depth: 0.15, shadow: 0, lip: 0 });
    P.rim({ width: 0.12, color: '#e6efe0', dark: C.waterDeep, darkWidth: 0.03 });
    P.innerShade('#1e4050', { alpha: 0.3, blurPx: 14 });
  }, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: 48, seed: 91, folds: [], contact: null, back: false, tone: 0 });
  water.rotation.x = -Math.PI / 2; water.position.y = 0.035; water.name = 'spring water'; water.castShadow = false; H.scene.add(water);

  // ---- the yard (R01, R10) ----------------------------------------------------------------------------------------------------
  stage.build('yard', () => {
    EDGE = 0.05;
    keep(YX, -10.2, { w: 10, d: 4.2, h: 6.6 });
    tower(YX - 6.6, -10.8, { r: 1.7, h: 8.4, roofH: 3.6, flag: C.rose });
    tower(YX + 6.6, -10.8, { r: 1.7, h: 8.4, roofH: 3.6, flag: C.carpet });
    tower(YX, -15.6, { r: 1.5, h: 11.5, roofH: 4.0, flag: C.gold, res: 0.7 });
    // hedges round the yard, roses in them; topiaries at the corners; trees and beds beyond
    for (const [x, z, w, f] of [[-8.6, -6.4, 5.2, C.rose], [8.6, -6.4, 5.2, C.pink], [-12.6, -1.5, 4.6, C.rose], [12.6, -1.5, 4.6, C.white], [-13.2, 4.5, 4.2, C.pink], [13.2, 4.5, 4.2, C.rose]]) put(K.hedge({ w, h: rr(1.4, 1.7), flower: f }), YX + x, z, { sway: 0.1, res: 0.9 });
    for (const [x, z, two] of [[-4.8, -7.4, false], [4.8, -7.4, true], [-10.8, 7.8, true], [10.8, 7.8, false]]) put(K.topiary({ two, h: rr(3.0, 3.5) }), YX + x, z, { cross: true, sway: 0.1, res: 1.1 });
    for (const [x, z, s] of [[-16, -8, 1], [16.5, -7.5, 0.95], [-19, 1.5, 1.05], [19, 2.5, 1], [-22, -12, 1.1], [22, -13, 1.1]]) put(K.tree({ h: rr(5.5, 6.5), w: rr(4.2, 5), bloom: pick([C.blossom, C.white, C.pink]) }), YX + x, z, { cross: true, sway: 0.12, scale: s, res: 0.8 });
    for (const [x, z] of [[-7.5, 10.8], [-2.8, 11.6], [3.2, 11.4], [7.8, 10.6], [-15.5, 9.8], [15.5, 9.6], [-11.5, -9.2], [11.6, -9.0]]) put(K.flowers({ w: rr(1.8, 2.6) }), YX + x, z, { sway: 0.35, res: 1.2 });
    for (let i = 0; i < 14; i++) { const x = YX + rr(-24, 24), z = rr(-20, 14); if (Math.abs(x - YX) < 15 && z > -9 && z < 10) continue; put(K.bush(), x, z, { sway: 0.25, res: 0.9 }); }
    H.stack(YX, -27, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 62); return { pts, paint, d: k * 2.4, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.5 });
  });

  // ---- the spring (R02-R05) ---------------------------------------------------------------------------------------------------
  const lilies = [];
  stage.build('spring', () => {
    EDGE = 0.04;
    // stones on the far rim; reeds at the right; trees and ferns round the back; a castle tower far off
    for (let i = 0; i < 11; i++) { const a = Math.PI * (1.08 + 0.84 * i / 10), x = POND.x + Math.cos(a) * (POND.rx + 0.3), z = POND.z + Math.sin(a) * (POND.rz + 0.25); put(K.rock({ w: rr(0.8, 1.4) }), x, z, { sway: 0, res: 1.3 }); }
    put(K.reeds({ h: 2.8 }), POND.x + POND.rx + 0.2, POND.z + 0.8, { sway: 0.6, res: 1.2 });
    put(K.reeds({ h: 2.3, n: 6 }), POND.x + POND.rx - 0.6, POND.z + 2.6, { sway: 0.6, res: 1.2 });
    put(K.reeds({ h: 2.5, n: 5 }), POND.x - POND.rx - 0.4, POND.z - 2.4, { sway: 0.6, res: 1.2 });
    for (const [x, z, s, b] of [[-9, -8, 1.0, C.blossom], [9.5, -8.5, 1.05, C.white], [-14, -2, 0.95, C.pink], [14.5, -1.5, 1.0, C.blossom], [-3, -12, 1.1, C.white], [5, -13, 1.05, C.pink], [-17, -11, 1.1, null], [17, -12, 1.1, null]]) put(K.tree({ h: rr(5.5, 6.6), w: rr(4.2, 5.2), bloom: b }), AREA.spring[0] + x, z, { cross: true, sway: 0.12, scale: s, res: 0.8 });
    for (const [x, z] of [[-6.5, -5.2], [6.8, -5.4], [-9.8, 2.5], [10.2, 2.8], [-4.5, -6.8], [3.2, -6.6], [-11.5, 6.5], [11.5, 6.8]]) put(K.fern(), x, z, { sway: 0.4, res: 1.1 });
    for (const [x, z] of [[-7.8, 4.8], [7.6, 5.4], [-2.6, 6.6], [4.8, 7.0], [-12.5, -5.5], [12.5, -5.0]]) put(K.flowers(), x, z, { sway: 0.35, res: 1.1 });
    for (let i = 0; i < 12; i++) { const x = rr(-22, 22), z = rr(-18, 12); if (Math.hypot((x - POND.x) / (POND.rx + 4), (z - POND.z) / (POND.rz + 4)) < 1 || (z > 1 && Math.abs(x) < 9)) continue; put(K.bush(), x, z, { sway: 0.25, res: 0.9 }); }
    tower(11, -22, { r: 1.3, h: 8, roofH: 3, flag: C.rose, res: 0.55 });
    H.stack(0, -28, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 62); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 4 }; }), { yaw: 0, res: 0.5 });
  });
  // lily pads lie on the water (flat cards, not on hinges: they float there in every scene)
  for (const [x, z, r, fl] of [[4.4, -0.4, 0.7, true], [5.2, -2.2, 0.55, false], [3.4, 0.9, 0.5, false], [4.0, -3.4, 0.62, true], [-1.6, -3.4, 0.5, false]]) {
    const pts = Array.from({ length: 28 }, (_, i) => { const a = 0.35 + i / 27 * (Math.PI * 2 - 0.7); return [Math.cos(a) * r, Math.sin(a) * r * 0.92]; }); pts.push([0, 0]);
    const m = makeCard(pts, { paint: (P) => { P.gradient(C.padDeep, C.pad, 0.5); P.draw((g) => { g.strokeStyle = P2.rgba(C.padDeep, 0.8); g.lineWidth = 0.025; for (let k = 0; k < 7; k++) { const a = 0.6 + k * 0.8; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.85); g.stroke(); } }); P.innerShade('#1a3010', { alpha: 0.3, blurPx: 6 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0.015, pxPerUnit: 90, seed: 300 + lilies.length, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.set(-Math.PI / 2, 0, R() * 6.28); m.position.set(x, 0.06, z); m.name = 'lily pad'; H.scene.add(m); lilies.push(m);
    if (fl) {
      const [fp, fpaint] = piece((g, ink) => { g.fillStyle = ink(C.pink); for (let k = 0; k < 7; k++) P2.fillLeaf(g, 0, 0.05, 0.32, Math.PI * (0.1 + 0.8 * k / 6), 0.42); g.fillStyle = ink(C.blossom); for (let k = 0; k < 4; k++) P2.fillLeaf(g, 0, 0.05, 0.22, Math.PI * (0.25 + 0.5 * k / 3), 0.4); g.fillStyle = ink(C.gold); D2.ell(g, 0, 0.12, 0.07, 0.05); }, 0.8, 0.45, 'water lily', { depth: 0.5 });
      const f = makeCard(fp, { paint: fpaint, paper: H.paper, thickness: 0.03, edgeWidth: 0.012, pxPerUnit: 140, seed: 320 + lilies.length, folds: [], contact: null });
      f.position.set(x + 0.15, 0.07, z + 0.1); f.name = 'water lily'; H.scene.add(f);
    }
  }

  // ---- the hall (R06-R09) -------------------------------------------------------------------------------------------------------
  const lit = [];                                                // candle flames (printed glow), flickered by the staging
  const wallPaint = ({ w, h, windows = [], night = false, door = null }) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.wall, -0.05), P2.shade(C.wall, 0.04), 0);
    P.draw((g) => { g.fillStyle = P2.rgba(C.wallDeep, 0.5); for (let x = 0.6; x < w; x += 1.2) g.fillRect(box.x0 + x, box.y0 + 0.9, 0.05, h - 2.2); });   // a quiet stripe
    P.layer((g) => D2.rect(g, box.x0, box.y0, w, 0.8), C.woodDeep, { depth: 0.5 });                                                                       // the skirting
    P.layer((g) => D2.rect(g, box.x0, box.y1 - 1.25, w, 0.75), C.band, { depth: 0.6 });                                                                  // the gold tapestry band
    P.draw((g) => { g.fillStyle = P2.rgba(C.roofDeep, 0.85); for (let x = 0.4; x < w; x += 0.8) { g.beginPath(); g.moveTo(box.x0 + x, box.y1 - 0.62); g.lineTo(box.x0 + x + 0.22, box.y1 - 0.87); g.lineTo(box.x0 + x, box.y1 - 1.12); g.lineTo(box.x0 + x - 0.22, box.y1 - 0.87); g.closePath(); g.fill(); } });
    for (const [wx, wy, ww, wh] of windows) {
      const sky = (g) => { D2.rect(g, box.x0 + wx - ww / 2, box.y0 + wy, ww, wh); D2.ell(g, box.x0 + wx, box.y0 + wy + wh, ww / 2, ww / 2); };
      P.layer((g) => { D2.rect(g, box.x0 + wx - ww / 2 - 0.16, box.y0 + wy - 0.16, ww + 0.32, wh + 0.16); D2.ell(g, box.x0 + wx, box.y0 + wy + wh, ww / 2 + 0.16, ww / 2 + 0.16); }, C.woodLit, { depth: 0.6 });
      P.layer(sky, night ? C.night : C.dusk, { depth: 0.5 });
      P.layer((g) => D2.rect(g, box.x0 + wx - ww / 2, box.y0 + wy, ww, wh * 0.45), night ? C.nightDeep : C.duskHi, { depth: 0.3, shadow: 0 });
      P.layer((g) => D2.ell(g, box.x0 + wx + ww * 0.18, box.y0 + wy + wh * 0.95, ww * 0.16, ww * 0.16), C.moon, { depth: 0.4 });
      P.draw((g) => { g.fillStyle = '#fff6d8'; for (let k = 0; k < (night ? 7 : 3); k++) { const sx = box.x0 + wx - ww * 0.38 + ((k * 0.37) % 1) * ww * 0.76, sy = box.y0 + wy + wh * (0.5 + ((k * 0.61) % 1) * 0.55); g.beginPath(); for (let q = 0; q < 10; q++) { const a = q * Math.PI / 5, rr2 = q % 2 ? 0.035 : 0.09; g.lineTo(sx + Math.cos(a) * rr2, sy + Math.sin(a) * rr2); } g.closePath(); g.fill(); } });
      P.layer((g) => { D2.rect(g, box.x0 + wx - 0.04, box.y0 + wy, 0.08, wh + ww / 2); D2.rect(g, box.x0 + wx - ww / 2, box.y0 + wy + wh * 0.5, ww, 0.08); }, C.woodLit, { depth: 0.3 });
    }
    if (door) { const [dx, dw, dh] = door; P.layer((g) => { D2.rect(g, box.x0 + dx - dw / 2 - 0.22, box.y0, dw + 0.44, dh + 0.1); D2.ell(g, box.x0 + dx, box.y0 + dh, dw / 2 + 0.22, dw / 2 + 0.22); }, C.woodLit, { depth: 0.7 }); }
    P.innerShade('#4a3018', { alpha: 0.2, blurPx: 12 });
  };
  const candle = (parent, x, y, z, { h = 0.5, holder = C.gold } = {}) => {      // a candle in a gold stick, its flame printed lit
    const [pts, paint] = piece((g, ink) => { g.fillStyle = ink(holder); D2.poly(g, [[-0.16, 0], [0.16, 0], [0.05, 0.12], [-0.05, 0.12]]); D2.rect(g, -0.13, 0.1, 0.26, 0.06, 0.02); g.fillStyle = ink(C.cloth); D2.rect(g, -0.06, 0.15, 0.12, h, 0.02); g.fillStyle = ink('#ffd36a'); D2.ell(g, 0, h + 0.27, 0.07, 0.12); g.fillStyle = ink('#fff4c8', 'print'); D2.ell(g, 0, h + 0.24, 0.035, 0.06); }, 0.5, h + 0.45, 'candle', { depth: 0.5 });
    const m = crossCard(pts, { paint: (P) => { paint(P); P.glow((g) => D2.ell(g, 0, h + 0.27, 0.08, 0.13)); }, paper: H.paper, thickness: 0.02, edgeWidth: 0.01, pxPerUnit: 160, seed: 700 + lit.length, angle: 90 });
    m.position.set(x, y, z); parent.add(m); lit.push(m); return m;
  };
  let table = null, bed = null, pillow = null, door = null;
  const plates = [], breads = [];
  stage.build('hall', () => {
    EDGE = 0.03;
    const BZ = -7.0;
    // the back walls: the dining room's (a door at its left end, two arched evening windows) and the bedroom's
    const dw = 20.5, dx0 = HX - 16.2;
    const dining = H.popup([[-dw / 2, 0], [dw / 2, 0], [dw / 2, 7.2], [-dw / 2, 7.2]], wallPaint({ w: dw, h: 7.2, windows: [[dw * 0.45, 2.4, 1.9, 2.4], [dw * 0.78, 2.4, 1.9, 2.4]], door: [DOOR.x - dx0, DOOR.w, DOOR.h] }),
      { x: dx0 + dw / 2, z: BZ, yaw: 0, sway: 0, edge: 0.03, res: 0.75, holes: [[[DOOR.x - dx0 - dw / 2 - DOOR.w / 2, 0.08], [DOOR.x - dx0 - dw / 2 + DOOR.w / 2, 0.08], ...Array.from({ length: 13 }, (_, i) => { const a = i / 12 * Math.PI; return [DOOR.x - dx0 - dw / 2 + Math.cos(a) * DOOR.w / 2, DOOR.h + Math.sin(a) * DOOR.w / 2]; })]] });
    // behind the door: a dark corridor (so the doorway reads as a hole into the castle), its far wall lit by a sconce
    put([[[-1.9, 0], [1.9, 0], [1.9, 4.6], [-1.9, 4.6]], (P) => { const { box } = P; P.gradient('#3a2a22', '#5a4434', 0); P.layer((g) => D2.ell(g, 0.4, 2.6, 0.5, 0.7), '#a8744a', { depth: 0.4, shadow: 0 }); P.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 0.5), '#2a1c16', { depth: 0.4 }); }], DOOR.x, BZ - 1.6, { yaw: 0, sway: 0, res: 0.6 });
    for (const sd of [-1, 1]) put([[[-0.9, 0], [0.9, 0], [0.9, 4.6], [-0.9, 4.6]], (P) => { P.gradient('#4a3628', '#5e4836', 0); }], DOOR.x + sd * (DOOR.w / 2 + 0.05), BZ - 0.8, { yaw: sd * Math.PI / 2, sway: 0, res: 0.5 });
    // the door leaf, standing open into the room
    door = put([[[0, 0], [DOOR.w, 0], [DOOR.w, DOOR.h], ...Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return [DOOR.w / 2 + Math.cos(a) * DOOR.w / 2, DOOR.h + Math.sin(a) * DOOR.w / 2]; }).slice(1, -1), [0, DOOR.h]], (P) => {
      const { box } = P; P.gradient(C.woodDeep, C.wood, 0.2);
      P.draw((g) => { g.strokeStyle = P2.rgba(C.ink, 0.35); g.lineWidth = 0.04; for (let x = 0.55; x < DOOR.w; x += 0.55) { g.beginPath(); g.moveTo(box.x0 + x, 0); g.lineTo(box.x0 + x, DOOR.h + 0.7); g.stroke(); } });
      P.layer((g) => { D2.rect(g, 0.1, 0.8, DOOR.w - 0.2, 0.14); D2.rect(g, 0.1, 2.6, DOOR.w - 0.2, 0.14); }, '#6a4a30', { depth: 0.4 });
      P.layer((g) => D2.ell(g, DOOR.w - 0.3, 1.7, 0.09, 0.09), C.gold, { depth: 0.3 });
    }], DOOR.x - DOOR.w / 2 - 0.05, BZ + 0.05, { yaw: -Math.PI * 0.62, sway: 0, res: 0.8 });
    const bw = 14.5, bx0 = HX + 4.3;
    H.popup([[-bw / 2, 0], [bw / 2, 0], [bw / 2, 7.2], [-bw / 2, 7.2]], wallPaint({ w: bw, h: 7.2, windows: [[bw * 0.3, 2.2, 2.4, 2.8]], night: true }), { x: bx0 + bw / 2, z: BZ, yaw: 0, sway: 0, edge: 0.03, res: 0.75 });
    // a short wall between the two rooms (from the back wall forward)
    H.popup([[-2.2, 0], [2.2, 0], [2.2, 7.0], [-2.2, 7.0]], wallPaint({ w: 4.4, h: 7.0 }), { x: bx0 - 0.1, z: BZ + 2.25, yaw: Math.PI / 2, sway: 0, edge: 0.03, res: 0.6 });
    // the table: a cloth over it to the floor (a folded box with a flat lid), plates, bread and a candle on the lid
    {
      const { x, z, w, d, h } = TABLE;
      const clothSide = (P) => { const { box } = P; P.gradient(C.clothDeep, C.cloth, 0); P.layer((g) => { for (let k = 0; k < box.w / 0.5; k++) D2.ell(g, box.x0 + 0.25 + k * 0.5, box.y0 + 0.12, 0.25, 0.16); D2.rect(g, box.x0, box.y0 + 0.1, box.w, 0.16); }, C.rose, { depth: 0.4 }); P.draw((g) => { g.strokeStyle = P2.rgba(C.clothDeep, 0.9); g.lineWidth = 0.03; for (let k = 0.35; k < box.w; k += 0.7) { g.beginPath(); g.moveTo(box.x0 + k, box.y0 + 0.3); g.lineTo(box.x0 + k, box.y1); g.stroke(); } }); P.innerShade('#4a3020', { alpha: 0.18, blurPx: 8 }); };
      const clothTop = (P) => { const { box } = P; P.fill(C.cloth); P.layer((g) => { D2.rect(g, box.x0 + 0.25, box.y0 + 0.25, box.w - 0.5, 0.12); D2.rect(g, box.x0 + 0.25, box.y1 - 0.37, box.w - 0.5, 0.12); }, C.gold, { depth: 0.3 }); };
      const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: H.paper, seed: 800, edgeWidth: 0.02, paints: { wall: clothSide, roof: clothTop }, print: H.cardOpts(x, z + d / 2, 1, null, 1.2) });
      const top = node.userData.top;                                  // y up, z toward the lens; origin at the lid's centre
      const flat = (pts, paint, px, pz, name, ppu = 110) => { const m = makeCard(pts, { paint, paper: H.paper, thickness: 0.02, edgeWidth: 0.01, pxPerUnit: ppu, seed: 820 + plates.length + breads.length, folds: [], contact: null, back: false, tone: 0 }); m.rotation.x = -Math.PI / 2; m.position.set(px, 0.012, pz); m.name = name; top.add(m); return m; };
      const disc = (r, n = 32) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 6.283) * r, Math.sin(i / n * 6.283) * r]);
      for (const [px, pz] of [[-1.5, 0.6], [1.2, -0.5]]) plates.push(flat(disc(0.55), (P) => { P.fill(C.white); P.layer((g) => { g.lineWidth = 0.06; g.strokeStyle = C.carpet; g.beginPath(); g.arc(0, 0, 0.45, 0, 7); g.stroke(); }, C.carpet, { depth: 0.2 }); P.innerShade('#4a3a30', { alpha: 0.2, blurPx: 6 }); }, px, pz, 'plate'));
      flat(disc(0.75), (P) => { P.fill(C.gold); P.layer((g) => { g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.62, 0, 7); g.stroke(); }, C.goldDeep, { depth: 0.2 }); }, -0.1, 0.1, 'bread plate');
      // three round loaves on the middle plate; each bitten loaf is a replacement card (whole -> bitten)
      const loaf = (bitten) => piece((g, ink) => { g.fillStyle = ink(C.breadDeep); D2.ell(g, 0, 0.17, 0.3, 0.18); g.fillStyle = ink(C.bread); D2.ell(g, -0.03, 0.2, 0.24, 0.14); g.fillStyle = ink('#f0c27a', 'print'); for (const sx of [-0.1, 0, 0.1]) line2(g, ink, '#f0c27a', 0.02, [[sx - 0.04, 0.28], [sx + 0.04, 0.12]]); if (bitten) { g.fillStyle = ink('#f6e2b8'); D2.ell(g, 0.24, 0.26, 0.11, 0.1); } }, 0.75, 0.42, bitten ? 'bitten loaf' : 'loaf', { depth: 0.5 });
      const W0 = loaf(false), W1 = loaf(true);
      for (const [bx, bz, yaw] of [[-0.42, 0.25, 0.3], [0.22, 0.22, -0.2], [-0.1, -0.15, 0.1]]) {
        const grp = new THREE.Group(); grp.position.set(bx, 0.02, bz); grp.rotation.y = yaw; top.add(grp);
        const mk = (pc) => { const m = crossCard(pc[0], { paint: pc[1], paper: H.paper, thickness: 0.02, edgeWidth: 0.01, pxPerUnit: 150, seed: 860 + breads.length * 2, angle: 90 }); m.rotation.y = Math.PI / 4; grp.add(m); return m; };   // two crossed loaf cards: a round loaf from every side
        const whole = mk(W0), bit = mk(W1); bit.visible = false; breads.push({ grp, whole, bit, bite(b) { whole.visible = !b; bit.visible = !!b; } });
      }
      candle(top, 2.7, 0.0, 0.3, { h: 0.6 }); candle(top, -3.0, 0.0, -0.85, { h: 0.5 });
      table = H.popup(null, null, { node, height: h, x, z: z + d / 2, yaw: 0, sway: 0 });
      // the princess's chair behind the table: a tall back with a crown top (a card), its seat hidden by the cloth
      put(piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.75, 0, 0.16, 2.8); D2.rect(g, 0.59, 0, 0.16, 2.8); g.fillStyle = ink(C.roof); D2.rect(g, -0.7, 1.2, 1.4, 1.5, 0.12); g.fillStyle = ink(C.gold); D2.poly(g, [[-0.75, 2.6], [0.75, 2.6], [0.75, 3.0], [0.4, 2.85], [0, 3.15], [-0.4, 2.85], [-0.75, 3.0]]); g.fillStyle = ink(C.roofLit, 'print'); D2.ell(g, 0, 1.95, 0.3, 0.45); }, 1.8, 3.3, 'chair', { depth: 0.6 }), TABLE.x + 1.2, TABLE.z - TABLE.d / 2 - 1.15, { yaw: 0, sway: 0, res: 1.2 });
    }
    // a sideboard with fruit against the dining wall (a folded box), candles on the walls
    {
      const sb = prismFold([[-1.6, 0], [1.6, 0], [1.6, -0.9], [-1.6, -0.9]], { h: 1.4, roof: 'flat', paper: H.paper, seed: 900, edgeWidth: 0.02, paints: { wall: (P) => { const { box } = P; P.gradient(C.woodDeep, C.wood, 0); P.layer((g) => { D2.rect(g, box.x0 + 0.15, box.y0 + 0.2, box.w / 2 - 0.25, box.h - 0.45, 0.06); D2.rect(g, box.x0 + box.w / 2 + 0.1, box.y0 + 0.2, box.w / 2 - 0.25, box.h - 0.45, 0.06); }, C.woodLit, { depth: 0.4 }); }, roof: (P) => P.fill(C.woodDeep) }, print: H.cardOpts(HX - 0.2, BZ + 1, 1, null, 0.9) });
      const fr = piece((g, ink) => { g.fillStyle = ink(C.gold); D2.poly(g, [[-0.6, 0.18], [0.6, 0.18], [0.3, 0], [-0.3, 0]]); for (const [fx, fy, c] of [[-0.3, 0.32, C.rose], [0.05, 0.36, '#e8a23a'], [0.32, 0.3, '#8fae4a'], [-0.12, 0.52, '#7a3a6a'], [0.18, 0.55, C.rose]]) { g.fillStyle = ink(c); D2.ell(g, fx, fy, 0.17, 0.16); } }, 1.4, 0.8, 'fruit bowl', { depth: 0.5 });
      const fm = crossCard(fr[0], { paint: fr[1], paper: H.paper, thickness: 0.02, edgeWidth: 0.01, pxPerUnit: 120, seed: 905, angle: 90 }); fm.position.set(0, 0.02, 0); sb.userData.top.add(fm);
      H.popup(null, null, { node: sb, height: 1.4, x: HX - 0.2, z: BZ + 1.0, yaw: 0, sway: 0 });
    }
    // the bed: a folded box (pink valance round it, a patchwork quilt on the lid), a crown headboard, the pillow
    {
      const { x, z, w, d, h } = BED;
      const val = (P) => { const { box } = P; P.gradient(C.valanceDeep, C.valance, 0); P.layer((g) => { for (let k = 0; k < box.w / 0.6; k++) D2.ell(g, box.x0 + 0.3 + k * 0.6, box.y0 + 0.16, 0.3, 0.2); }, C.white, { depth: 0.4 }); P.draw((g) => { g.strokeStyle = P2.rgba(C.valanceDeep, 0.9); g.lineWidth = 0.04; for (let k = 0.3; k < box.w; k += 0.6) { g.beginPath(); g.moveTo(box.x0 + k, box.y0 + 0.36); g.lineTo(box.x0 + k, box.y1 - 0.08); g.stroke(); } }); };
      const quilt = (P) => { const { box } = P; P.fill(C.quilt); const cols = [C.quilt, C.blossom, '#f8e8c8', '#d8e4f0', C.valance]; P.layer((g) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) D2.rect(g, box.x0 + i * box.w / 6, box.y0 + j * box.h / 7, box.w / 6, box.h / 7); }, cols[2], { depth: 0.2 }); P.layer((g) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) if ((i * 3 + j) % 5 === 0) D2.rect(g, box.x0 + i * box.w / 6 + 0.06, box.y0 + j * box.h / 7 + 0.06, box.w / 6 - 0.12, box.h / 7 - 0.12); }, cols[3], { depth: 0.2 }); P.layer((g) => D2.rect(g, box.x0, box.y1 - 1.4, box.w, 1.4), C.white, { depth: 0.4 }); };
      const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: H.paper, seed: 950, edgeWidth: 0.02, paints: { wall: val, roof: quilt }, print: H.cardOpts(x, z + d / 2, 1, null, 1.1) });
      // the pillow on the lid near the head: a soft top card and its front lip (it rides the lid)
      const top = node.userData.top;
      const pw = 2.2, pd = 0.9, ph = 0.22;
      const pTop = makeCard(Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 6.283, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), 0.5) * pw / 2, Math.sign(s) * Math.pow(Math.abs(s), 0.5) * pd / 2]; }), { paint: (P) => { P.gradient('#efe6f6', '#ffffff', 0.4); P.layer((g) => { g.lineWidth = 0.04; g.strokeStyle = C.valance; g.strokeRect(-pw / 2 + 0.2, -pd / 2 + 0.15, pw - 0.4, pd - 0.3); }, C.valance, { depth: 0.2 }); P.innerShade('#6a5060', { alpha: 0.22, blurPx: 10 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0.015, pxPerUnit: 110, seed: 960, folds: [], contact: null, back: false, tone: 0 });
      pTop.rotation.x = -Math.PI / 2; pTop.position.set(0, ph, (PILLOW.z - (z - d / 2 + d / 2))); pTop.name = 'pillow';
      const pFront = makeCard([[-pw / 2 + 0.12, 0], [pw / 2 - 0.12, 0], [pw / 2 - 0.02, ph * 0.6], [pw / 2 - 0.15, ph], [-pw / 2 + 0.15, ph], [-pw / 2 + 0.02, ph * 0.6]], { paint: (P) => P.gradient('#e4d8ec', '#f6f0fa', 0), paper: H.paper, thickness: 0.03, edgeWidth: 0.012, pxPerUnit: 110, seed: 961, folds: [], contact: null, back: false });
      pFront.position.set(0, 0, pTop.position.z + pd / 2 - 0.02); pFront.name = 'pillow front';
      pillow = new THREE.Group(); pillow.add(pTop, pFront); top.add(pillow);
      bed = H.popup(null, null, { node, height: h, x, z: z + d / 2, yaw: 0, sway: 0 });
      // the headboard: a crown-topped board against the wall
      put(piece((g, ink) => { g.fillStyle = ink(C.woodLit); D2.rect(g, -w / 2 - 0.1, 0, w + 0.2, 2.4, 0.12); g.fillStyle = ink(C.gold); D2.poly(g, [[-w / 2 - 0.1, 2.2], [w / 2 + 0.1, 2.2], [w / 2 + 0.1, 3.0], [w * 0.25, 2.6], [0, 3.4], [-w * 0.25, 2.6], [-w / 2 - 0.1, 3.0]]); g.fillStyle = ink(C.valance); D2.rect(g, -w / 2 + 0.2, 0.9, w - 0.4, 1.1, 0.2); g.fillStyle = ink(C.rose, 'print'); for (const sx of [-0.25, 0, 0.25]) D2.ell(g, sx * w, 2.75 + (sx ? 0 : 0.2), 0.09, 0.09); }, w + 0.6, 3.6, 'headboard', { depth: 0.6 }), x, z - d / 2 - 0.08, { yaw: 0, sway: 0, res: 1.0 });
      // a little table with a candle beside the bed
      const nt = prismFold([[-0.6, 0], [0.6, 0], [0.6, -0.8], [-0.6, -0.8]], { h: 1.1, roof: 'flat', paper: H.paper, seed: 980, edgeWidth: 0.02, paints: { wall: (P) => { P.gradient(C.woodDeep, C.wood, 0); P.layer((g) => D2.ell(g, 0.6, 0.6, 0.06, 0.06), C.gold, { depth: 0.3 }); }, roof: (P) => P.fill(C.woodDeep) }, print: H.cardOpts(x + w / 2 + 1.1, z - 1.2, 1, null, 1) });
      candle(nt.userData.top, 0, 0, 0, { h: 0.55 });
      H.popup(null, null, { node: nt, height: 1.1, x: x + w / 2 + 1.1, z: z - 1.2, yaw: 0, sway: 0 });
    }
    // the candles' warm pools (lit once the light turns to evening: lamps are dark by day)
    for (const [lx, ly, lz] of [[TABLE.x + 2.7, TABLE.h + 1.0, TABLE.z + 0.3], [TABLE.x - 3.0, TABLE.h + 0.9, TABLE.z - 0.85], [HX - 6.2, 3.3, BZ + 1.2], [HX + 2.6, 3.3, BZ + 1.2], [BED.x + BED.w / 2 + 1.1, 2.0, BED.z - 1.6]]) H.lamp(lx, ly, lz, 0.55, 9);
    // two tall candle stands in the dining room
    for (const cx of [HX - 6.2, HX + 2.6]) { const g0 = new THREE.Group(); const [sp, spp] = piece((g, ink) => { g.fillStyle = ink(C.goldDeep); D2.poly(g, [[-0.35, 0], [0.35, 0], [0.08, 0.3], [0.06, 2.3], [-0.06, 2.3], [-0.08, 0.3]]); g.fillStyle = ink(C.gold); D2.ell(g, 0, 2.32, 0.28, 0.06); }, 0.8, 2.5, 'candle stand', { depth: 0.5 }); g0.add(crossCard(sp, { paint: spp, paper: H.paper, thickness: 0.03, edgeWidth: 0.012, pxPerUnit: 110, seed: 990 + Math.round(cx), angle: 90 })); candle(g0, 0, 2.36, 0, { h: 0.55 }); g0.userData.follow = () => {}; H.popup(null, null, { node: g0, height: 2.9, x: cx, z: BZ + 1.1, yaw: 0, sway: 0 }); }
  });

  return { C, K, POND, TABLE, BED, PILLOW, DOOR, AREA, water, lilies, plates, breads, pillow, lit, table, bed, door };
}

function line2(g, ink, color, w, pts) { g.strokeStyle = ink(color, 'print'); g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.stroke(); }
