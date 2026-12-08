// 구름 공장 / the world: one printed page holding four places, each a set that rises when the tale goes there.
//   'out'      a summer meadow: the road from the left edge, a little hill, round trees and flower clumps, and the
//              cloud factory: a solid folded box with a big door that swings open, a tall striped chimney (an open
//              tube: its mouth reads as a hole) beside it. R01-R03, R09 (the end), R10, R11.
//   'hall'     inside the factory (a room set: floor, back wall, side wall, a partition with a doorway): the long belt
//              under three drippers, the shape press, the big red button, the pipe that goes up to the chimney. R04-R06, R09.
//   'dark'     the dark-cloud room beyond the partition: a slate floor, the big water tank, the bell. R07, R08.
//   'bed'      a bedroom at night: the bed under a window with the moon. R_bed.
//   'sprouts' / 'flowers' / 'berries' / 'rainbow'  rise in the yard when R10-R11 reach them.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#dfe3c4', wash: '#d3dbb4', washDeep: '#c4cfa2', washPale: '#e8ead2', road: '#efe4c6', roadDeep: '#ddcfa8',
  leaf: '#86a85c', leafLit: '#a3c06c', leafDeep: '#5f8a4e', moss: '#6f9a56', trunk: '#8a6446', trunkLit: '#a27c5a',
  pink: '#ef9aa6', coral: '#e8776a', butter: '#f3d36a', lilac: '#a99ad0', cream: '#fbf3dc', sky: '#a8cde6', skyDeep: '#7fb0d6',
  wall: '#dbe6ee', wallDeep: '#bfd0dd', trim: '#f6efe0', roof: '#7f9fc4', roofDeep: '#5f80a8', brick: '#e7a08c',
  floor: '#e6c99a', floorDeep: '#cfae7c', steel: '#b8c4cf', steelDeep: '#8d9cab', belt: '#5d6b7a', beltLit: '#7a8898', red: '#e2493f', redDeep: '#b5322b',
  slate: '#5a6178', slateDeep: '#454b60', ink: '#3a2618', water: '#8fc4e8', waterDeep: '#5f9fca', gold: '#f0c44e', wood: '#c99a6a', woodDeep: '#a87a4e',
  night: '#2f3f63', nightDeep: '#24304e', moon: '#fbefc2', blanket: '#8fb6dd', blanketDeep: '#6f98c4',
};
export const ZONE = {
  out: { road0: [-44, 15], foot: [-27, 5.2], top: [-19, 1.6], yard: [-9, 3.2], door: [-5, -3.2] },
  hall: { belt: [19, -11], press: [29, -13], button: [31.5, -4.5], pipe: [32, -19], center: [22, -8] },
  dark: { tank: [43, -14], bell: [52, -13], corner: [55.5, -19.5], center: [47, -10] },
  bed: { bed: [-51, -27], center: [-51, -26] },
};

export function buildWorld(H, stage) {
  const pf = (fp, o) => prismFold(fp, { paper: H.paper, thickness: 0.06, edgeWidth: 0.04, ...o });
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#3a3020', gap = '#3f4a2a', lip = 0.6, lipColor = '#f4f0d8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  let EDGE = 0.05;
  const put = (pc, x, z, o = {}) => H.popup(pc[0], pc[1], { x, z, sway: 0.3, edge: EDGE, ...o });
  const opts = (x, z, res = 1) => ({ ...H.cardOpts(x, z, 1, null, res), edgeWidth: EDGE });

  // ---- pieces --------------------------------------------------------------------------------------------------------
  const K = {
    tree({ h = rr(5.5, 7), w = rr(3.6, 4.6), col = pick([C.leaf, C.moss, C.leafDeep]) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.trunk); ribbon(g, [[0, -0.1], [0.1, h * 0.35], [-0.05, h * 0.6]], 0.55, 0.36);
        g.fillStyle = ink(P2.shade(col, -0.1)); blob(g, [[-w / 2, h * 0.52], [-w * 0.45, h * 0.8], [-w * 0.2, h * 0.98], [w * 0.15, h], [w * 0.45, h * 0.84], [w / 2, h * 0.56], [w * 0.2, h * 0.42], [-w * 0.2, h * 0.42]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.38, h * 0.6], [-w * 0.3, h * 0.84], [0, h * 0.94], [w * 0.32, h * 0.84], [w * 0.38, h * 0.6], [0, h * 0.5]]);
        g.fillStyle = ink(P2.shade(col, 0.16)); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, d = 0.22 + 0.12 * (i % 3); P2.fillLeaf(g, Math.cos(a) * w * d, h * 0.72 + Math.sin(a) * h * 0.14, w * 0.17, a, 0.4); }
        g.fillStyle = ink(C.coral, 'print'); for (let i = 0; i < 5; i++) D2.ell(g, rr(-0.3, 0.3) * w, h * rr(0.6, 0.86), 0.1, 0.1);
      }, w + 0.6, h + 0.3, 'round tree', { depth: 1.1 });
    },
    bush({ w = rr(2.2, 3.2), col = pick([C.leaf, C.moss, C.leafLit]), flower = pick([C.pink, C.butter, C.cream, null]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.06), 0);
        P.layer((g) => { for (let i = 0; i < 18; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.12, r() * 6.28, 0.36); }, P2.shade(col, 0.16), { depth: 0.8 });
        if (flower) P.layer((g) => { for (let i = 0; i < 8; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.3 + r() * 0.6) * box.h, w * 0.045, w * 0.045); }, flower, { depth: 0.6 });
        P.innerShade('#2a3a10', { alpha: 0.28, blurPx: 9 });
      }];
    },
    flowers({ w = rr(1.8, 2.6), petal = pick([C.pink, C.butter, C.cream, C.lilac, C.coral]) } = {}) {
      const F = Array.from({ length: 5 + Math.floor(R() * 3) }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.1), r: rr(0.2, 0.27), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.moss); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.42], [-w * 0.12, 0.62], [w * 0.15, 0.58], [w * 0.4, 0.44], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.leafDeep); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 3, 0.5); }
        for (const f of F) { g.fillStyle = ink(petal === C.butter ? C.coral : C.butter); D2.ell(g, f.x, f.y, f.r * 0.34, f.r * 0.34); }
      }, w + 1.0, 1.7, 'flowers', { depth: 0.8 });
    },
    tuft({ w = rr(1.4, 2.0), h = rr(0.9, 1.3), col = pick([C.leaf, C.moss, C.leafLit]) } = {}) {
      return piece((g, ink) => { for (let i = 0; i < 6; i++) { const u = i / 5, x = (u - 0.5) * w * 0.3, L = h * (0.6 + 0.4 * Math.sin(u * Math.PI)); g.fillStyle = ink(i % 2 ? col : P2.shade(col, 0.12)); ribbon(g, [[x, -0.05], [x + (u - 0.5) * 0.3, L * 0.5], [x + (u - 0.5) * w * 0.6, L]], (q) => 0.26 * (1 - 0.75 * q)); } g.fillStyle = ink(P2.shade(col, -0.08)); D2.ell(g, 0, 0.06, w * 0.3, 0.16); }, w + 0.8, h + 0.3, 'tuft', { depth: 0.6 });
    },
    fence({ w = 3.2 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.cream); for (const x of [-w / 2 + 0.15, 0, w / 2 - 0.15]) { D2.rect(g, x - 0.12, 0, 0.24, 1.15); g.beginPath(); g.moveTo(x - 0.12, 1.15); g.lineTo(x, 1.32); g.lineTo(x + 0.12, 1.15); g.fill(); }
        g.fillStyle = ink(P2.shade(C.cream, -0.06)); D2.rect(g, -w / 2, 0.75, w, 0.16); D2.rect(g, -w / 2, 0.35, w, 0.16);
      }, w + 0.4, 1.5, 'fence', { depth: 0.7, gap: '#5a6a3a' });
    },
    hill(k, w) {
      const col = [C.leafDeep, C.moss, C.leaf][k];
      return [P2.shape.hill(R, { w, h: 3.6 - k * 0.9, bumps: 2 }), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
        P.layer((g) => { for (let i = 0; i < 14; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.15 + r() * 0.55) * box.h, 0.5, r() * 6.28, 0.4); }, P2.shade(col, 0.14), { depth: 0.5 });
        P.layer((g) => { for (let i = 0; i < 10; i++) D2.ell(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.5) * box.h, 0.12, 0.12); }, pick([C.butter, C.cream, C.pink]), { depth: 0.4 });
        P.innerShade('#2a3a18', { alpha: 0.22, blurPx: 10 });
      }];
    },
  };

  // ---- the page --------------------------------------------------------------------------------------------------------
  const ROAD = P2.pathLine([[-46, 16], [-40, 12], [-33, 8.4], [-27, 5.2], [-22, 3], [-17, 1.6], [-12, 1.4], [-8, 0.2], [-5, -2.6]], { step: 0.5 });
  const roadAt = (u) => { const p = ROAD.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  const roadU = (x, z) => { let best = 0, bd = 1e9; for (let i = 0; i <= 200; i++) { const [a, b] = roadAt(i / 200), d = Math.hypot(a - x, b - z); if (d < bd) { bd = d; best = i / 200; } } return best; };
  const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(ROAD.pts, (u) => 1.6 + 0.3 * Math.sin(u * 9)), P2.rgba(C.road, 0.95));
    torn(bandOf(ROAD.pts.slice(-6).concat([[-5, -4.2]]), () => 2.4), P2.rgba(C.road, 0.95));
    const floor = (x0, z0, x1, z1, col, deep, plank) => {
      g.fillStyle = col; g.fillRect(X(x0), Z(z0), (x1 - x0) * ppu, (z1 - z0) * ppu);
      g.strokeStyle = P2.rgba(deep, 0.7); g.lineWidth = 0.06 * ppu;
      if (plank) for (let z = z0 + plank; z < z1; z += plank) { g.beginPath(); g.moveTo(X(x0), Z(z)); g.lineTo(X(x1), Z(z)); g.stroke(); for (let x = x0 + rnd() * 3; x < x1; x += 3 + rnd() * 2) { g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x), Z(z + plank)); g.stroke(); } }
      g.strokeStyle = 'rgba(40,28,18,0.4)'; g.lineWidth = 0.08 * ppu; g.strokeRect(X(x0), Z(z0), (x1 - x0) * ppu, (z1 - z0) * ppu);
    };
    floor(6.5, -25, 35.5, 6, C.floor, C.floorDeep, 1.6);                     // the factory hall: boards
    floor(35.5, -25, 59, 6, C.slate, C.slateDeep, 2.2);                      // the dark-cloud room: slate
    floor(-59, -35, -43, -19, C.wood, C.woodDeep, 1.2);                       // the bedroom
    for (let k = 0; k < 1600; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      if (x > 6.5 || (x < -43 && z < -19)) continue;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(C.leafDeep, 0.35) : P2.rgba('#fbf8e6', 0.6); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { if (x > X(6.5)) return; const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.moss : C.leafLit, 0.7); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 9; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); } }, { n: 9000, inside: 0.6, outside: 0.02 });
    void rect; void line;
  }, { ppu: 24, seed: 41 });

  const near = (x, z, pts, r) => pts.some(([a, b]) => Math.hypot(a - x, b - z) < r);
  const offRoad = (x, z, m = 2.3) => { for (let i = 0; i <= 80; i++) { const [a, b] = roadAt(i / 80); if (Math.hypot(a - x, b - z) < m) return false; } return true; };
  const KEEP = [[-9, 3], [-4, 2], [-13, 4], [-5, -2], [-20, 1.5], [-27, 5], [-38, 12]];   // the yard and the cast's marks: low things only

  // ---- the meadow and the factory ------------------------------------------------------------------------------------
  const out = {};
  stage.build('out', () => {
    EDGE = 0.05;
    // the factory: a folded box, flat lid, a big arched door in its front wall
    const FW = 9, FD = 6.5, FH = 5.6, FX = -5, FZ = -3.9, DW = 2.4, DH = 3.4;
    const door = (L) => { const c = L / 2, pts = [[c - DW / 2, 0], [c + DW / 2, 0], [c + DW / 2, DH - DW / 2]]; for (let i = 1; i < 12; i++) { const a = i / 12 * Math.PI; pts.push([c + Math.cos(a) * DW / 2, DH - DW / 2 + Math.sin(a) * DW / 2]); } pts.push([c - DW / 2, DH - DW / 2]); return pts; };
    const wallPaint = (front) => (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(C.wall, -0.04), P2.shade(C.wall, 0.04), 0.5);
      P.layer((g) => D2.rect(g, box.x0, box.y0 + box.h - 0.55, box.w, 0.55), C.roof, { depth: 0.6 });
      P.layer((g) => { for (let x = box.x0 + 0.8; x < box.x0 + box.w - 0.6; x += 2.0) { if (front && Math.abs(x + 0.55 - (box.x0 + box.w / 2)) < 2.2) continue; D2.rect(g, x, box.y0 + 3.0, 1.1, 1.3, 0.5); } }, C.trim, { depth: 0.6 });
      P.layer((g) => { for (let x = box.x0 + 0.8; x < box.x0 + box.w - 0.6; x += 2.0) { if (front && Math.abs(x + 0.55 - (box.x0 + box.w / 2)) < 2.2) continue; D2.rect(g, x + 0.14, box.y0 + 3.14, 0.82, 1.02, 0.4); } }, C.skyDeep, { depth: 0.4 });
      P.layer((g) => { for (let x = box.x0 + 0.5; x < box.x0 + box.w; x += 1.4) { D2.ell(g, x, box.y0 + 0.15, 0.4, 0.22); } }, C.wallDeep, { depth: 0.4 });
      if (front) { const cx = box.x0 + box.w / 2; P.layer((g) => { D2.ell(g, cx - 0.5, box.y0 + DH + 0.75, 0.42, 0.32); D2.ell(g, cx, box.y0 + DH + 0.9, 0.55, 0.45); D2.ell(g, cx + 0.5, box.y0 + DH + 0.72, 0.4, 0.3); }, C.cream, { depth: 0.7 }); }
      P.innerShade('#2a3448', { alpha: 0.2, blurPx: 10 }); void r;
    };
    const fac = pf([[-FW / 2, 0], [FW / 2, 0], [FW / 2, -FD], [-FW / 2, -FD]], { h: FH, roof: 'flat', paints: { wall: [wallPaint(true), wallPaint(false), wallPaint(false), wallPaint(false)], roof: (P) => { P.gradient(C.roofDeep, C.roof, 0); P.innerShade('#2a3448', { alpha: 0.2, blurPx: 10 }); } }, holes: { 0: [door(FW)] }, print: opts(FX, FZ, 0.8) });
    out.factory = H.popup(null, null, { node: fac, height: FH, x: FX, z: FZ, yaw: 0 });
    // the door panel: hinged at the left of the doorway, in the front wall's own frame (it folds with the wall)
    const wall0 = fac.children[0].children[0];
    const doorPiv = new THREE.Group(); doorPiv.position.set(FW / 2 - DW / 2, 0, 0.05); wall0.add(doorPiv);
    const dpts = door(DW).map(([x, y]) => [x, y]);
    const dm = makeCard(dpts, { ...opts(FX, FZ, 1.2), paint: (P) => { const { box } = P; P.gradient(P2.shade(C.red, -0.08), P2.shade(C.red, 0.05), 0); P.layer((g) => { D2.rect(g, box.x0 + 0.25, box.y0 + 0.3, box.w - 0.5, box.h * 0.4, 0.1); D2.rect(g, box.x0 + 0.25, box.y0 + box.h * 0.55, box.w - 0.5, box.h * 0.3, 0.5); }, P2.shade(C.red, 0.1), { depth: 0.6 }); P.layer((g) => D2.ell(g, box.x0 + box.w - 0.35, box.y0 + 1.6, 0.1, 0.1), C.gold, { depth: 0.6 }); P.innerShade('#3a1410', { alpha: 0.25, blurPx: 8 }); }, folds: [], contact: null, back: 'kraft', thickness: 0.06 });
    dm.position.x = 0; doorPiv.add(dm); out.doorPivot = doorPiv;
    // the dark inside behind the doorway: a deep-blue card just inside the front wall (a hole reads as a hole)
    const inside = makeCard([[-DW / 2 - 0.2, 0], [DW / 2 + 0.2, 0], [DW / 2 + 0.2, DH + 0.2], [-DW / 2 - 0.2, DH + 0.2]], { ...opts(FX, FZ), paint: (P) => { P.gradient('#2c3550', '#46527a', 0.5); }, folds: [], contact: null, back: false, thickness: 0.03, edgeWidth: 0 });
    inside.position.set(FW / 2, 0, -2.8); wall0.add(inside);
    // the chimney: an open striped tube beside the factory
    const n = 12, CR = 1.35, CHH = 13.5, CX = 1.6, CZ = -9.4;
    const ring = Array.from({ length: n }, (_, i) => { const a = (90 + 180 / n - i * 360 / n) * Math.PI / 180; return [Math.cos(a) * CR, Math.sin(a) * CR]; });
    const chim = pf(ring, { h: CHH, roof: 'none', center: true, paints: { wall: (P) => { const { box } = P; P.fill(C.trim); P.layer((g) => { for (let y = box.y0 + 1.2; y < box.y0 + box.h - 0.5; y += 2.2) D2.rect(g, box.x0 - 0.1, y, box.w + 0.2, 1.0); }, C.brick, { depth: 0.5 }); P.layer((g) => D2.rect(g, box.x0 - 0.1, box.y0 + box.h - 0.6, box.w + 0.2, 0.6), C.roofDeep, { depth: 0.5 }); P.innerShade('#4a2a20', { alpha: 0.12, blurPx: 6 }); } }, print: opts(CX, CZ, 0.7) });
    out.chimney = H.popup(null, null, { node: chim, height: CHH, x: CX, z: CZ, yaw: 0 });
    out.CHIMNEY_TOP = [CX, CHH + 0.3, CZ];
    // a little hill behind the road's rise, nested sails
    H.stack(-24, -3.5, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k, 18 - k * 3); return { pts, paint, d: k * 1.6, dx: (k % 2 ? 1 : -1) * 1.5 }; }), { yaw: 0, res: 0.7, edge: EDGE });
    // trees, bushes, flowers, fences: around the road and the yard
    const trees = [[-41, 4], [-35, -4], [-31, 15.5], [-44, -6], [-15, -10], [-21, -12], [-12, 12], [-3, 11], [5, 6], [-36, 20], [-48, 10], [5.5, -14], [-29, -14], [-46, 22]];
    for (const [x, z] of trees) put(K.tree(), x, z, { cross: true, sway: 0.12, res: 0.8 });
    for (let i = 0; i < 34; i++) {
      const x = rr(-50, 5), z = rr(-14, 22);
      if (!offRoad(x, z) || near(x, z, KEEP, 3.2) || near(x, z, trees, 2.6) || (x > -11 && x < 4 && z < -2)) continue;
      const k = R(); put(k < 0.4 ? K.bush() : k < 0.75 ? K.flowers() : K.tuft(), x, z, { sway: 0.4, res: 0.9 });
    }
    for (const [x, z] of [[-34, 11.2], [-30.4, 9.4], [-14.5, 4.6], [-18, 5.2]]) put(K.fence(), x, z, { sway: 0, res: 0.9 });
    for (const [x, z] of [[-16, -1.5], [-10.5, 6.5], [-1.5, 5.5], [2.5, 1.5], [-24, 7.6], [-38, 15]]) put(K.flowers({ w: 1.6 }), x, z, { sway: 0.4, res: 1.1 });
  });

  // ---- R10: sprouts, flowers and strawberries rise in the yard; R11: the rainbow behind the factory --------------------
  const sproutPc = (s = 1) => piece((g, ink) => { g.fillStyle = ink(C.leafDeep); ribbon(g, [[0, -0.05], [0.04, 0.5 * s]], 0.09, 0.08); g.fillStyle = ink(C.leafLit); P2.fillLeaf(g, 0.03, 0.48 * s, 0.42 * s, 0.5, 0.5); P2.fillLeaf(g, 0.03, 0.48 * s, 0.38 * s, 2.6, 0.5); }, 1.2 * s, 0.9 * s, 'sprout', { depth: 0.6 });
  const bloomPc = (col) => piece((g, ink) => { g.fillStyle = ink(C.leafDeep); ribbon(g, [[0, -0.05], [0.05, 0.6], [0, 1.1]], 0.1, 0.09); g.fillStyle = ink(C.leaf); P2.fillLeaf(g, 0.03, 0.35, 0.4, 0.5, 0.45); P2.fillLeaf(g, 0.03, 0.4, 0.36, 2.7, 0.45); g.fillStyle = ink(col); for (let k = 0; k < 6; k++) P2.fillLeaf(g, 0, 1.15, 0.3, k * Math.PI / 3, 0.55); g.fillStyle = ink(C.butter); D2.ell(g, 0, 1.15, 0.11, 0.11); }, 1.0, 1.55, 'bloom', { depth: 0.7 });
  const berryPc = () => piece((g, ink) => {
    g.fillStyle = ink(C.leafDeep); for (const a of [0.6, 1.57, 2.5]) P2.fillLeaf(g, 0, 0.05, 0.62, a, 0.55);
    g.fillStyle = ink(C.leafLit); for (const a of [1.0, 2.1]) P2.fillLeaf(g, 0, 0.08, 0.45, a, 0.5);
    for (const [x, y] of [[-0.35, 0.22], [0.32, 0.18], [0.02, 0.5]]) { g.fillStyle = ink(C.red); blob(g, [[x - 0.13, y + 0.1], [x + 0.13, y + 0.1], [x + 0.1, y - 0.06], [x, y - 0.16], [x - 0.1, y - 0.06]]); g.fillStyle = ink(C.cream, 'print'); for (const [dx, dy] of [[-0.05, 0.03], [0.05, 0.02], [0, -0.06]]) D2.ell(g, x + dx, y + dy, 0.015, 0.02); g.fillStyle = ink(C.leaf); D2.ell(g, x, y + 0.12, 0.08, 0.035); }
  }, 1.6, 1.0, 'strawberries', { depth: 0.7 });
  const YARD = [[-14, 6.2], [-11.5, 7.4], [-7.5, 7.6], [-4, 6.8], [-1, 5.2], [-15.5, 3.4], [0.5, 2.4], [-12.5, 0.4], [-2.5, 0.8]];
  EDGE = 0.025;
  out.sprouts = stage.build('sprouts', () => { YARD.forEach(([x, z], i) => put(sproutPc(rr(0.9, 1.2)), x + rr(-0.4, 0.4), z + rr(-0.3, 0.3), { sway: 0.5, res: 1.6 })); YARD.slice(0, 5).forEach(([x, z]) => put(sproutPc(0.8), x + 1.0, z - 0.6, { sway: 0.5, res: 1.6 })); });
  out.flowers = stage.build('flowers', () => { YARD.forEach(([x, z], i) => put(bloomPc([C.pink, C.butter, C.lilac, C.coral, C.cream][i % 5]), x + 0.6, z + 0.35, { sway: 0.5, res: 1.5 })); });
  out.berries = stage.build('berries', () => { for (const [x, z] of [[-6, 7.9], [-10, 8.2], [-2.2, 6.4], [-13.4, 7.6]]) put(berryPc(), x, z, { sway: 0.3, res: 1.6 }); });
  EDGE = 0.05;
  out.rainbow = stage.build('rainbow', () => {
    const RW = 15, RT = 2.6, bands = ['#e8625a', '#f09a52', '#f2cf5b', '#86b85c', '#6fa6d6', '#5a6fb8', '#9a7cc4'];
    const arc = (r0, r1) => { const pts = []; for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40; pts.push([Math.cos(a) * r1, Math.sin(a) * r1]); } for (let i = 40; i >= 0; i--) { const a = Math.PI * i / 40; pts.push([Math.cos(a) * r0, Math.sin(a) * r0]); } return pts; };
    const pts = arc(RW - RT * 2.1, RW);
    put([pts, (P) => { P.fill(bands[6]); bands.forEach((b, i) => { const r1 = RW - i * RT * 2.1 / 7; P.layer(arc(r1 - RT * 2.1 / 7, r1), b, { depth: 0.5 }); }); P.innerShade('#3a3060', { alpha: 0.12, blurPx: 10 }); }], -8, -19, { yaw: 0, sway: 0, res: 0.7 });
  });

  // ---- the hall: inside the factory ---------------------------------------------------------------------------------------
  const hall = {};
  stage.build('hall', () => {
    EDGE = 0.04;
    const wallCard = (w, h, paint, x, z, yaw, holes = null, res = 0.55) => H.popup([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], paint, { x, z, yaw, sway: 0, edge: EDGE, res, holes });
    const hallWall = (P) => {
      const { box } = P;
      P.gradient(P2.shade(C.wall, -0.06), P2.shade(C.wall, 0.03), 0.5);
      P.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 1.2), C.wallDeep, { depth: 0.5 });
      P.layer((g) => { for (let x = box.x0 + 2; x < box.x0 + box.w - 1; x += 5) { D2.rect(g, x, box.y0 + 1.2, 0.35, box.h - 1.2); } D2.rect(g, box.x0, box.y0 + 6.2, box.w, 0.35); }, C.steel, { depth: 0.6 });
      P.layer((g) => { for (let x = box.x0 + 4.4; x < box.x0 + box.w - 1; x += 5) { D2.ell(g, x, box.y0 + 4.2, 0.55, 0.55); } }, C.cream, { depth: 0.6 });
      P.layer((g) => { for (let x = box.x0 + 4.4; x < box.x0 + box.w - 1; x += 5) { D2.rect(g, x - 0.04, box.y0 + 4.2, 0.08, 0.42); } }, C.ink, { depth: 0.3 });
      P.layer((g) => { for (let x = box.x0 + 1; x < box.x0 + box.w; x += 3.3) { D2.ell(g, x, box.y0 + 7.6, 0.7, 0.4); D2.ell(g, x + 0.6, box.y0 + 7.8, 0.6, 0.45); } }, C.cream, { depth: 0.5 });
      P.innerShade('#2a3448', { alpha: 0.22, blurPx: 12 });
    };
    hall.back = wallCard(29, 9, hallWall, 21, -24.2, 0);
    hall.left = wallCard(30, 9, hallWall, 6.6, -9.5, Math.PI / 2);
    // the partition to the dark room, with a doorway (a hole) near the front
    const PW = 19, ph = [[[PW / 2 - 6.4, 0], [PW / 2 - 3.6, 0], [PW / 2 - 3.6, 3.6], [PW / 2 - 6.4, 3.6]]];
    hall.part = wallCard(PW, 9, hallWall, 35.6, -14.6, -Math.PI / 2, ph);
    // the belt: a long folded box, its top printed as the belt with rollers, on legs
    const BL = 12, BD = 1.7, BH = 1.15, [bx, bz] = ZONE.hall.belt;
    const belt = pf([[-BL / 2, 0], [BL / 2, 0], [BL / 2, -BD], [-BL / 2, -BD]], { h: BH, roof: 'flat', paints: { wall: (P) => { const { box } = P; P.gradient(C.steelDeep, C.steel, 0.5); P.layer((g) => { for (let x = box.x0 + 0.4; x < box.x0 + box.w; x += 1.2) D2.ell(g, x, box.y0 + box.h * 0.6, 0.26, 0.26); }, C.beltLit, { depth: 0.6 }); P.layer((g) => D2.rect(g, box.x0, box.y0 + box.h - 0.22, box.w, 0.22), C.belt, { depth: 0.5 }); P.innerShade('#1a2030', { alpha: 0.2, blurPx: 6 }); },
      roof: (P) => { const { box } = P; P.fill(C.belt); P.layer((g) => { for (let x = box.x0 + 0.3; x < box.x0 + box.w; x += 0.8) D2.rect(g, x, box.y0 + 0.1, 0.12, box.h - 0.2); }, C.beltLit, { depth: 0.3 }); } }, print: opts(bx, bz, 0.9) });
    hall.belt = H.popup(null, null, { node: belt, height: BH, x: bx, z: bz + BD / 2, yaw: 0 });
    hall.BELT = { x0: bx - BL / 2 + 0.5, x1: bx + BL / 2 - 0.5, y: BH + 0.02, z: bz };
    // the drippers: a gantry behind the belt (posts and a beam, the gaps cut through: holes read as holes), three nozzles
    const gw = BL + 1, gh = 4.6;
    const gantry = [[-gw / 2, 0], [-gw / 2 + 0.45, 0], [-gw / 2 + 0.45, gh - 2.1], [gw / 2 - 0.45, gh - 2.1], [gw / 2 - 0.45, 0], [gw / 2, 0], [gw / 2, gh], [-gw / 2, gh]];
    put([gantry, (P) => { const { box } = P; P.gradient(C.steelDeep, C.steel, 0.4); P.layer((g) => { for (const k of [-1, 0, 1]) { const x = box.x0 + box.w / 2 + k * 3.6; D2.rect(g, x - 0.28, box.y0 + box.h - 1.6, 0.56, 0.75); g.beginPath(); g.moveTo(x - 0.28, box.y0 + box.h - 1.6); g.lineTo(x + 0.28, box.y0 + box.h - 1.6); g.lineTo(x, box.y0 + box.h - 2.0); g.fill(); } }, C.skyDeep, { depth: 0.6 }); P.layer((g) => D2.rect(g, box.x0, box.y0 + box.h - 0.35, box.w, 0.2), C.cream, { depth: 0.4 }); P.innerShade('#1a2030', { alpha: 0.2, blurPx: 8 }); }], bx, bz - BD - 0.3, { yaw: 0, sway: 0, res: 0.9 });
    hall.NOZZLES = [-1, 0, 1].map((k) => [bx + k * 3.6, gh - 2.0, bz - BD - 0.25]);
    // the shape press: a folded box, its stamp a plate that comes down on a piston
    const [px, pz] = ZONE.hall.press, PWd = 3.0, PDp = 2.4, PHt = 3.6;
    const press = pf([[-PWd / 2, 0], [PWd / 2, 0], [PWd / 2, -PDp], [-PWd / 2, -PDp]], { h: PHt, roof: 'flat', paints: { wall: (P) => { const { box } = P; P.gradient(P2.shade(C.butter, -0.1), C.butter, 0.4); P.layer((g) => { D2.rect(g, box.x0 + 0.3, box.y0 + 0.3, box.w - 0.6, 1.2, 0.2); }, '#3e4a63', { depth: 0.6 }); P.layer((g) => { for (const [x, c] of [[0.25, 0], [0.5, 1], [0.75, 2]]) D2.ell(g, box.x0 + box.w * x, box.y0 + 2.6, 0.22, 0.22); }, C.coral, { depth: 0.6 }); P.layer((g) => { D2.ell(g, box.x0 + box.w * 0.5, box.y0 + 3.2, 0.5, 0.18); }, C.cream, { depth: 0.5 }); P.innerShade('#4a3410', { alpha: 0.2, blurPx: 8 }); },
      roof: (P) => { P.gradient(C.steelDeep, C.steel, 0); } }, print: opts(px, pz, 1) });
    hall.press = H.popup(null, null, { node: press, height: PHt, x: px, z: pz, yaw: -0.25 });
    const stampG = new THREE.Group(); stampG.position.set(px + 0.3, 0, pz + 0.55); H.scene.add(stampG); hall.stamp = stampG;
    const sm = makeCard([[-0.9, 0], [0.9, 0], [0.9, 0.35], [0.25, 0.35], [0.25, 1.6], [-0.25, 1.6], [-0.25, 0.35], [-0.9, 0.35]], { ...opts(px, pz, 1.4), paint: (P) => { P.gradient(C.steelDeep, C.steel, 0.3); P.innerShade('#1a2030', { alpha: 0.2, blurPx: 6 }); }, folds: [], contact: null, back: 'mirror', thickness: 0.06 });
    stampG.add(sm); stampG.visible = false;
    // the big red button on its pedestal, in the corner
    const [ux, uz] = ZONE.hall.button;
    const ped = pf([[-0.55, 0], [0.55, 0], [0.55, -1.1], [-0.55, -1.1]], { h: 1.2, roof: 'flat', paints: { wall: (P) => { P.gradient(C.steelDeep, C.steel, 0.4); P.innerShade('#1a2030', { alpha: 0.2, blurPx: 6 }); }, roof: (P) => P.fill(C.steel) }, print: opts(ux, uz, 1.5) });
    hall.ped = H.popup(null, null, { node: ped, height: 1.2, x: ux, z: uz + 0.55, yaw: -0.3 });
    const capG = new THREE.Group(); capG.position.set(ux, 1.22, uz); H.scene.add(capG); hall.cap = capG; capG.visible = false;
    const capRing = Array.from({ length: 10 }, (_, i) => { const a = (90 + 18 - i * 36) * Math.PI / 180; return [Math.cos(a) * 0.42, Math.sin(a) * 0.42]; });
    const cap = pf(capRing, { h: 0.26, roof: 'flat', center: true, paints: { wall: (P) => { P.gradient(C.redDeep, C.red, 0.4); }, roof: (P) => { P.fill(C.red); P.layer((g) => D2.ell(g, 0, 0, 0.18, 0.18), P2.shade(C.red, 0.18), { depth: 0.4 }); } }, print: opts(ux, uz, 2) });
    capG.add(cap);
    // the pipe up to the chimney: a tall tube in the far corner, a dark mouth at its foot
    const [qx, qz] = ZONE.hall.pipe, pr = Array.from({ length: 12 }, (_, i) => { const a = (90 + 15 - i * 30) * Math.PI / 180; return [Math.cos(a) * 1.25, Math.sin(a) * 1.25]; });
    const pipe = pf(pr, { h: 9, roof: 'none', center: true, paints: { wall: (P) => { const { box } = P; P.gradient(C.steelDeep, C.steel, 0.5); P.layer((g) => { for (let y = box.y0 + 1.5; y < box.y0 + box.h; y += 2.5) D2.rect(g, box.x0 - 0.1, y, box.w + 0.2, 0.25); }, C.trim, { depth: 0.5 }); P.innerShade('#1a2030', { alpha: 0.15, blurPx: 6 }); } }, holes: { 0: [[[0.05, 0.6], [0.6, 0.6], [0.6, 2.8], [0.05, 2.8]]], 11: [[[0.05, 0.6], [0.6, 0.6], [0.6, 2.8], [0.05, 2.8]]] }, print: opts(qx, qz, 0.8) });
    hall.pipe = H.popup(null, null, { node: pipe, height: 9, x: qx, z: qz, yaw: 0 });
    hall.PIPE_MOUTH = [qx, 1.7, qz + 1.3];
  });

  // ---- the dark-cloud room --------------------------------------------------------------------------------------------------
  const dark = {};
  stage.build('dark', () => {
    EDGE = 0.04;
    const darkWall = (P) => { const { box } = P; P.gradient(C.nightDeep, C.night, 0.5); P.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 1.0), C.slateDeep, { depth: 0.5 }); P.layer((g) => { for (let x = box.x0 + 2; x < box.x0 + box.w; x += 4) { D2.ell(g, x, box.y0 + 6.5, 0.9, 0.5); D2.ell(g, x + 0.7, box.y0 + 6.8, 0.7, 0.55); } }, C.slate, { depth: 0.6 }); P.layer((g) => { for (let x = box.x0 + 1; x < box.x0 + box.w; x += 2.6) { D2.rect(g, x, box.y0 + 5.0, 0.08, 0.5); D2.rect(g, x + 1.1, box.y0 + 4.2, 0.08, 0.6); } }, C.water, { depth: 0.3 }); P.innerShade('#10142a', { alpha: 0.25, blurPx: 12 }); };
    dark.back = H.popup([[-12, 0], [12, 0], [12, 9], [-12, 9]], darkWall, { x: 47.5, z: -24.2, yaw: 0, sway: 0, edge: EDGE, res: 0.55 });
    dark.right = H.popup([[-14, 0], [14, 0], [14, 9], [-14, 9]], darkWall, { x: 59.4, z: -10.5, yaw: -Math.PI / 2, sway: 0, edge: EDGE, res: 0.55 });
    // the water tank: an open folded tube, the water a disc inside it
    const [tx, tz] = ZONE.dark.tank, n = 14, TR = 2.4, TH = 2.4;
    const ring = Array.from({ length: n }, (_, i) => { const a = (90 + 180 / n - i * 360 / n) * Math.PI / 180; return [Math.cos(a) * TR, Math.sin(a) * TR]; });
    const tank = pf(ring, { h: TH, roof: 'none', center: true, paints: { wall: (P) => { const { box } = P; P.gradient(C.woodDeep, C.wood, 0.4); P.layer((g) => { D2.rect(g, box.x0 - 0.1, box.y0 + 0.4, box.w + 0.2, 0.22); D2.rect(g, box.x0 - 0.1, box.y0 + box.h - 0.6, box.w + 0.2, 0.22); }, C.steelDeep, { depth: 0.5 }); P.innerShade('#2a1a10', { alpha: 0.2, blurPx: 6 }); } }, print: opts(tx, tz, 1) });
    dark.tank = H.popup(null, null, { node: tank, height: TH, x: tx, z: tz, yaw: 0 });
    const wpts = ring.map(([x, z]) => [x * 0.94, -z * 0.94]);
    const water = makeCard(wpts, { ...opts(tx, tz, 1.2), paint: (P) => { P.gradient(C.waterDeep, C.water, 0.3); P.layer((g) => { D2.ell(g, -0.6, 0.4, 0.7, 0.12); D2.ell(g, 0.7, -0.5, 0.5, 0.1); }, '#c4e4f6', { depth: 0.3 }); }, folds: [], contact: null, back: false, thickness: 0.02, edgeWidth: 0 });
    water.rotation.x = -Math.PI / 2; const wg = new THREE.Group(); wg.position.set(tx, TH - 0.5, tz); wg.add(water); H.scene.add(wg); dark.water = wg; wg.visible = false;
    dark.TANK = [tx, TH, tz, TR];
    // the bell on its frame (posts and a beam: the gap between them cut through)
    const [lx, lz] = ZONE.dark.bell, fw = 3.4, fh = 4.4;
    put([[[-fw / 2, 0], [-fw / 2 + 0.35, 0], [-fw / 2 + 0.35, fh - 0.5], [fw / 2 - 0.35, fh - 0.5], [fw / 2 - 0.35, 0], [fw / 2, 0], [fw / 2, fh], [-fw / 2, fh]], (P) => { P.gradient(C.woodDeep, C.wood, 0.4); P.innerShade('#2a1a10', { alpha: 0.2, blurPx: 6 }); }], lx, lz - 0.4, { yaw: -0.2, sway: 0, res: 1 });
    const bellG = new THREE.Group(); bellG.position.set(lx, fh - 0.5, lz - 0.2); bellG.rotation.y = -0.2; H.scene.add(bellG); dark.bell = bellG; bellG.visible = false;
    const bm = makeCard([[-0.7, -1.5], [0.7, -1.5], [0.55, -0.9], [0.4, -0.3], [0.1, -0.05], [-0.1, -0.05], [-0.4, -0.3], [-0.55, -0.9]], { ...opts(lx, lz, 1.5), paint: (P) => { const { box } = P; P.gradient(P2.shade(C.gold, -0.15), C.gold, 0.3); P.layer((g) => D2.rect(g, box.x0, box.y0 + 0.15, box.w, 0.18), P2.shade(C.gold, -0.2), { depth: 0.5 }); P.layer((g) => D2.ell(g, box.x0 + box.w * 0.35, box.y0 + box.h * 0.6, 0.12, 0.3), '#fff0b8', { depth: 0.4 }); P.innerShade('#4a3410', { alpha: 0.2, blurPx: 6 }); }, folds: [], contact: null, back: 'mirror', thickness: 0.05 });
    bellG.add(bm);
  });

  // ---- the bedroom ---------------------------------------------------------------------------------------------------------
  const bed = {};
  stage.build('bed', () => {
    EDGE = 0.04;
    const roomWall = (P) => { const { box } = P; P.gradient('#b9c6dc', '#cfd8e8', 0.5); P.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 0.9), '#a0aec8', { depth: 0.5 }); P.layer((g) => { for (let x = box.x0 + 0.8; x < box.x0 + box.w; x += 1.6) for (let y = box.y0 + 1.6; y < box.y0 + box.h - 0.4; y += 1.6) D2.ell(g, x + ((y * 3) % 1.6) * 0.4, y, 0.12, 0.12); }, '#f3e6b6', { depth: 0.3 }); P.innerShade('#1a2238', { alpha: 0.22, blurPx: 10 }); };
    const win = [[[1.6, 2.4], [5.4, 2.4], [5.4, 5.6], [1.6, 5.6]]];
    bed.back = H.popup([[-8, 0], [8, 0], [8, 7.5], [-8, 7.5]], roomWall, { x: -51, z: -33.4, yaw: 0, sway: 0, edge: EDGE, res: 0.7, holes: win });
    bed.left = H.popup([[-7.5, 0], [7.5, 0], [7.5, 7.5], [-7.5, 7.5]], roomWall, { x: -59, z: -26, yaw: Math.PI / 2, sway: 0, edge: EDGE, res: 0.7 });
    // outside the window: the night sky and the moon (cards behind the wall)
    put([[[-3.2, 0], [3.2, 0], [3.2, 6.4], [-3.2, 6.4]], (P) => { const { box, r } = P; P.gradient(C.nightDeep, C.night, 0.5); P.layer((g) => { for (let i = 0; i < 14; i++) D2.ell(g, box.x0 + r() * box.w, box.y0 + 2 + r() * (box.h - 2), 0.05, 0.05); }, '#f6e9b8', { depth: 0.3 }); }], -47.5, -35.2, { yaw: 0, sway: 0, res: 1 });
    bed.MOON = [-47.5, 4.6, -34.9];
    put([[[-0.75, 3.85], [0.75, 3.85], [0.75, 5.35], [-0.75, 5.35]].map(([x, y]) => [x, y]), (P) => { P.fill(C.night); P.layer((g) => D2.ell(g, 0, 4.6, 0.6, 0.6), C.moon, { depth: 0.6 }); P.layer((g) => D2.ell(g, 0.22, 4.75, 0.5, 0.5), C.night, { depth: 0.4 }); }], -47.5, -34.9, { yaw: 0, sway: 0, res: 2 });
    // the bed: a folded box, a headboard, the blanket and pillows on top
    const [bx, bz] = ZONE.bed.bed, BW = 5.2, BD = 3.6, BH = 0.8;
    const bedBox = pf([[-BW / 2, 0], [BW / 2, 0], [BW / 2, -BD], [-BW / 2, -BD]], { h: BH, roof: 'flat', paints: { wall: (P) => { P.gradient(C.woodDeep, C.wood, 0.4); P.innerShade('#2a1a10', { alpha: 0.2, blurPx: 6 }); }, roof: (P) => P.fill(C.cream) }, print: opts(bx, bz, 1) });
    bed.box = H.popup(null, null, { node: bedBox, height: BH, x: bx, z: bz + BD / 2, yaw: 0 });
    put([[[-BW / 2, 0], [BW / 2, 0], [BW / 2, 2.0], [BW * 0.3, 2.4], [-BW * 0.3, 2.4], [-BW / 2, 2.0]], (P) => { P.gradient(C.woodDeep, C.wood, 0.4); P.layer((g) => { for (let k = -2; k <= 2; k++) D2.ell(g, k * 0.9, 1.5, 0.22, 0.22); }, C.butter, { depth: 0.5 }); P.innerShade('#2a1a10', { alpha: 0.2, blurPx: 6 }); }], bx, bz - BD / 2 - 0.05, { yaw: 0, sway: 0, res: 1.2 });
    bed.TOP = BH + 0.02; bed.BED = [bx, bz, BW, BD];
  });
  // the blanket and pillows are plain cards, laid when the bedroom stands (staging shows them)
  const blanketG = new THREE.Group(); blanketG.visible = false; H.scene.add(blanketG);
  {
    const [bx, bz] = ZONE.bed.bed, BW = 5.2;
    const pil = makeCard([[-0.75, 0], [0.75, 0], [0.8, 0.5], [0.75, 0.9], [-0.75, 0.9], [-0.8, 0.5]], { ...opts(bx, bz, 2), paint: (P) => { P.gradient('#efe6d6', C.cream, 0.3); P.innerShade('#4a3a2a', { alpha: 0.18, blurPx: 6 }); }, folds: [], contact: null, back: false, thickness: 0.05 });
    for (const x of [-1.7, 0, 1.7]) { const m = pil.clone(); m.rotation.x = -Math.PI / 2 + 0.25; m.position.set(bx + x, 0.84, bz - 1.65); blanketG.add(m); }
    const bl = makeCard([[-BW / 2 - 0.1, 0], [BW / 2 + 0.1, 0], [BW / 2 + 0.1, 2.5], [-BW / 2 - 0.1, 2.5]], { ...opts(bx, bz, 1.2), paint: (P) => { const { box } = P; P.gradient(C.blanketDeep, C.blanket, 0.3); P.layer((g) => { for (let x = box.x0 + 0.5; x < box.x0 + box.w; x += 1.0) for (let y = box.y0 + 0.4; y < box.y0 + box.h; y += 0.9) D2.ell(g, x, y, 0.16, 0.16); }, C.cream, { depth: 0.4 }); P.layer((g) => D2.rect(g, box.x0, box.y0 + box.h - 0.45, box.w, 0.45), C.cream, { depth: 0.5 }); P.innerShade('#1a2a48', { alpha: 0.2, blurPx: 8 }); }, folds: [], contact: null, back: 'mirror', thickness: 0.05 });
    bl.rotation.x = -Math.PI / 2 + 0.06; bl.position.set(bx, 1.32, bz + 1.85); blanketG.add(bl);
  }
  bed.blanket = blanketG;

  return { C, K, ROAD, roadAt, roadU, out, hall, dark, bed, ZONE };
}
