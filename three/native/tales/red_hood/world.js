// 빨간 모자 / the world: a soft spring forest printed and cut in this tale's palette.
//   sets    'forest'  hood's home (a solid cottage, mama at its door), the winding path, the trees, the flower meadow
//                     behind the path and granny's clearing: stands from the opening on
//           'cottage' granny's house, a solid folded volume (walls, hip roof, a door that opens): stands outside
//           'room'    granny's room as a cutaway in the same clearing (the cottage folds flat and hides, the room rises):
//                     a floor, back wall with a real window hole, side wall with a door, the bed, the wardrobe (a closed
//                     volume with two doors), the round table
//   ground  the printed page (greens, a path of pale earth, flower ticks in the meadow) + a finer path laid on it
// Every piece and house is a function of options (shared-library ready).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, prismFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#b9c98a', wash: '#a9bd7c', washDeep: '#94ab6a', washPale: '#cbd89e', earth: '#e6d2a6', earthDeep: '#cdb284',
  leaf: '#6f9a4a', leafLit: '#8db35a', leafDeep: '#4f7a3c', fir: '#3f6e4a', firLit: '#5a8a58', bark: '#7c583e', barkLit: '#987352',
  red: '#d94a3c', yellow: '#f0c44e', blue: '#6f8fd0', pink: '#ef9fb0', cream: '#fbf3dc', white: '#fffaf0',
  plaster: '#f3e6cc', plasterG: '#efe2d6', timber: '#8a5a3a', roof: '#c8643e', roofG: '#9a6a8a', stone: '#b8ab98', door: '#9a5a36', doorG: '#6f8a5a',
  wall: '#f1dfc2', wallpaper: '#efd8c4', floor: '#c99a66', floorDeep: '#a87a4c', quilt: '#e88f8a', quiltDeep: '#c96f6a', wood: '#a8724a', woodDeep: '#7c5234', cloth: '#f4ecdc', ink: '#3a2412',
};
export const GROUND_Y = 0.0;
export const P = {
  home: [-30, -7], homeDoor: [-30, -3.4], cottage: [28, -7], cottageDoor: [28, -3.4],
  room: [28, -5],                 // the room's centre (floor 14 x 10, back wall at z = -10, open front at z = 0)
};
export const PATH = [[-30, -2.6], [-27, 0.6], [-22, 2.4], [-16, 3.2], [-10, 2.0], [-4, 2.6], [2, 3.4], [8, 2.2], [14, 1.6], [19, 0.4], [24, -1.4], [28, -2.6]];
export const SHORT = [[-4, 2.6], [0, 8.2], [8, 9.4], [16, 8.0], [22, 4.6], [26, 0.2], [27.4, -2.4]];   // the wolf's shortcut, in front
export const MEADOW = [2, -9.5];
export const TREE_W = [-4.5, -2.6];                           // the wolf's tree, by the path (R03-R04)

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#2a3a14', gap = '#3a4a24', lip = 0.6, lipColor = '#eef2c8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (Pp) => { Pp.fill(gap); base(Pp); Pp.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const PATHL = P2.pathLine(PATH, { step: 0.5 }), SHORTL = P2.pathLine(SHORT, { step: 0.6 });
  const dSeg = (x, z, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * vx + (z - a[1]) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(x - a[0] - vx * t, z - a[1] - vz * t); };
  const dPath = (x, z, L) => { let d = 1e9; for (let i = 0; i < L.length - 1; i++) d = Math.min(d, dSeg(x, z, L[i], L[i + 1])); return d; };

  // ---- the pieces ---------------------------------------------------------------------------------------------------------------
  const K = {
    tree({ h = rr(7, 9), w = rr(5, 6.5), col = pick([C.leaf, C.leafDeep, '#7aa050']), trunk = 0.7 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.3], [-0.05, h * 0.55]], trunk, trunk * 0.6);
        ribbon(g, [[0, h * 0.4], [-w * 0.18, h * 0.58]], 0.3, 0.16); ribbon(g, [[0, h * 0.44], [w * 0.16, h * 0.6]], 0.28, 0.15);
        g.fillStyle = ink(P2.shade(col, -0.06)); blob(g, [[-w / 2, h * 0.58], [-w * 0.44, h * 0.8], [-w * 0.2, h * 0.97], [w * 0.1, h], [w * 0.4, h * 0.88], [w / 2, h * 0.66], [w * 0.3, h * 0.48], [0, h * 0.5], [-w * 0.3, h * 0.47]]);
        g.fillStyle = ink(P2.shade(col, 0.12)); blob(g, [[-w * 0.36, h * 0.7], [-w * 0.2, h * 0.88], [w * 0.06, h * 0.92], [w * 0.28, h * 0.8], [w * 0.1, h * 0.68], [-w * 0.14, h * 0.64]]);
        g.fillStyle = ink(P2.shade(col, 0.22)); blob(g, [[-w * 0.16, h * 0.8], [0, h * 0.88], [w * 0.14, h * 0.83], [0, h * 0.76]]);
      }, w + 0.6, h + 0.3, 'tree', { depth: 0.9 });
    },
    fir({ h = rr(7.5, 10), w = rr(3.6, 4.6) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.3, -0.1, 0.6, h * 0.25);
        for (let i = 0; i < 4; i++) { const y0 = h * (0.16 + i * 0.19), ww = w * (1 - i * 0.2) / 2; g.fillStyle = ink(i % 2 ? C.firLit : C.fir); blob(g, [[-ww, y0], [-ww * 0.5, y0 + h * 0.12], [0, y0 + h * 0.3], [ww * 0.5, y0 + h * 0.12], [ww, y0], [0, y0 + h * 0.05]], 0.4); }
      }, w + 0.4, h + 0.2, 'fir', { depth: 0.9 });
    },
    bush({ w = rr(2.2, 3.2), col = pick([C.leaf, C.leafDeep, C.leafLit]), berry = R() < 0.4 } = {}) {
      const h = w * rr(0.55, 0.7);
      return piece((g, ink) => {
        g.fillStyle = ink(col); blob(g, [[-w / 2, 0], [-w * 0.48, h * 0.5], [-w * 0.25, h * 0.92], [w * 0.05, h], [w * 0.32, h * 0.86], [w / 2, h * 0.45], [w * 0.46, 0]]);
        g.fillStyle = ink(P2.shade(col, 0.14)); blob(g, [[-w * 0.3, h * 0.5], [-w * 0.15, h * 0.8], [w * 0.1, h * 0.82], [w * 0.22, h * 0.56], [0, h * 0.45]]);
        if (berry) { g.fillStyle = ink(C.red, 'print'); for (let i = 0; i < 6; i++) D2.ell(g, rr(-0.35, 0.35) * w, rr(0.25, 0.8) * h, 0.08, 0.08); }
      }, w + 0.4, h + 0.3, 'bush', { depth: 0.7 });
    },
    flowers({ w = rr(1.4, 2.2), col = pick([C.red, C.yellow, C.blue, C.pink, C.cream]) } = {}) {
      const F = Array.from({ length: 4 + Math.floor(R() * 3) }, () => ({ x: rr(-0.4, 0.4) * w, y: rr(0.45, 0.95), r: rr(0.16, 0.22), t: R() * 6 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.leafDeep); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.35], [0, 0.5], [w * 0.4, 0.35], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.leaf); ribbon(g, [[f.x * 0.7, 0.1], [f.x, f.y]], 0.07, 0.06); }
        for (const f of F) { g.fillStyle = ink(col); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 3, 0.42); g.fillStyle = ink(col === C.yellow ? '#d9862e' : C.yellow); D2.ell(g, f.x, f.y, f.r * 0.32, f.r * 0.32); }
      }, w + 0.6, 1.4, 'flowers', { depth: 0.7 });
    },
    mushroom() {
      return piece((g, ink) => { g.fillStyle = ink(C.cream); D2.rect(g, -0.12, 0, 0.24, 0.4, 0.06); g.fillStyle = ink(C.red); blob(g, [[-0.38, 0.36], [-0.3, 0.56], [0, 0.66], [0.3, 0.56], [0.38, 0.36]]); g.fillStyle = ink(C.white, 'print'); for (const [x, y] of [[-0.16, 0.48], [0.12, 0.52], [0.0, 0.42]]) D2.ell(g, x, y, 0.05, 0.04); }, 0.9, 0.75, 'mushroom', { depth: 0.6 });
    },
    rock({ w = rr(1.0, 1.8) } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(C.stone); blob(g, [[-w / 2, 0], [-w * 0.4, w * 0.35], [0, w * 0.5], [w * 0.38, w * 0.36], [w / 2, 0]]); g.fillStyle = ink(P2.shade(C.stone, 0.12)); blob(g, [[-w * 0.3, w * 0.1], [-w * 0.2, w * 0.36], [0, w * 0.42], [-0.05, w * 0.12]]); }, w + 0.3, w * 0.6, 'rock', { depth: 0.6 });
    },
    fence(len = 4) {
      return piece((g, ink) => { g.fillStyle = ink(C.cream); for (let x = -len / 2; x <= len / 2 + 1e-6; x += 0.6) blob(g, [[x - 0.12, 0], [x - 0.12, 0.9], [x, 1.05], [x + 0.12, 0.9], [x + 0.12, 0]], 0.3); D2.rect(g, -len / 2, 0.35, len, 0.14); D2.rect(g, -len / 2, 0.7, len, 0.12); }, len + 0.6, 1.2, 'fence', { depth: 0.6, gap: '#4a5a34' });
    },
  };

  // ---- the page ------------------------------------------------------------------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(SHORTL.pts, () => 0.9), P2.rgba('#cfd9a0', 0.55));                  // the wolf's shortcut: a faint trodden line
    torn(bandOf(PATHL.pts, () => 2.2), P2.rgba(C.earth, 0.95));
    line(PATHL.pts, 0.8, P2.rgba('#fbf0d6', 0.4));
    for (let k = 0; k < 3200; k++) {                                                   // grass ticks and clover dots
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.6 ? P2.rgba(P2.shade(C.washDeep, -0.2), 0.45) : P2.rgba('#e8f0c0', 0.55);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    for (let k = 0; k < 900; k++) {                                                    // the meadow: flower dots in three colours
      const a = rnd() * 6.28, d = Math.sqrt(rnd()) * 7.5, x = MEADOW[0] + Math.cos(a) * d * 1.5, z = MEADOW[1] + Math.sin(a) * d * 0.8;
      g.fillStyle = [C.red, C.yellow, C.blue, C.cream][k % 4]; g.beginPath(); g.ellipse(X(x), Z(z), 0.09 * ppu, 0.08 * ppu, 0, 0, 7); g.fill();
    }
    drifts((x, y) => { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.leafDeep : '#8aa860', 0.6); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 4 - rnd() * 5); g.stroke(); }, { n: 9000, inside: 0.5, outside: 0.05 });
  }, { ppu: 24, seed: 41 });
  // the path, finer, as a sheet laid on the page (the lens rides close over it)
  const pathPoly = (() => { const L = [], Rt = [], p = PATHL.pts; p.forEach(([x, z], i) => { const [ax, az] = p[Math.max(0, i - 1)], [bx, bz] = p[Math.min(p.length - 1, i + 1)], tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1, w = 1.25 + 0.18 * Math.sin(i * 0.7); L.push([x - tz / n * w, z + tx / n * w]); Rt.push([x + tz / n * w, z - tx / n * w]); }); return [...L, ...Rt.reverse()]; })();
  const flatSheet = (poly, paint, ppu, name, y = 0.03) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: ppu, seed: 77, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  flatSheet(pathPoly, (Pp) => {
    const { box, r, g } = Pp; Pp.gradient(P2.shade(C.earth, -0.03), P2.shade(C.earth, 0.03), 0.6);
    Pp.draw(() => { for (let i = 0; i < box.w * box.h * 2; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, s = 0.02 + r() * 0.04; g.fillStyle = r() < 0.5 ? P2.rgba(C.earthDeep, 0.5) : P2.rgba('#fff8e8', 0.7); g.beginPath(); g.ellipse(x, y, s * 1.3, s, r() * 3, 0, 7); g.fill(); } });
    Pp.innerShade('#6a4a20', { alpha: 0.14, blurPx: 10 }); Pp.rim({ width: 0.04, color: '#f6ecd0', dark: P2.shade(C.earthDeep, -0.15), darkWidth: 0.01 });
  }, 34, 'path');

  // ---- placement -------------------------------------------------------------------------------------------------------------------
  const KEEP = [[P.home[0], P.home[1] + 1.5, 7.5], [P.cottage[0], P.cottage[1] + 2, 9.5], [MEADOW[0], MEADOW[1], 6.5]];
  const free = (x, z, m = 0) => dPath(x, z, PATH) > 2.4 + m && dPath(x, z, SHORT) > 1.3 + m && KEEP.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m);
  const pathZ = (x) => { for (let i = 0; i < PATH.length - 1; i++) { const a = PATH[i], b = PATH[i + 1]; if (x >= a[0] && x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return x < PATH[0][0] ? PATH[0][1] : PATH[PATH.length - 1][1]; };
  const LOW = (x, z) => z > pathZ(x) - 1.0 || (Math.abs(x - P.home[0]) < 11 && z > P.home[1] - 7) || (Math.abs(x - P.cottage[0]) < 12 && z > P.cottage[1] - 8) || (Math.abs(x - MEADOW[0]) < 12 && z > MEADOW[1] - 3);   // the lens looks over the path from the front: low things only there
  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  // trees printed once each and stamped (a forest of many from a few prints)
  const stamp = (kind, n, make) => Array.from({ length: n }, () => { const [pts, paint] = K[kind](make); return { pts, mat: H.printed(pts, paint, { res: 0.7, cross: true }) }; });
  let TREES = null, FIRS = null;
  const tree = (x, z, s = 1, fir = R() < 0.4) => { const t = pick(fir ? FIRS : TREES); return H.popup(t.pts, null, { x, z, cross: true, materials: t.mat, scale: s, sway: 0.1, edge: EDGE, res: 0.7 }); };

  // ---- houses: a solid folded volume (prism walls on a rectangle, a hip roof), a door that opens --------------------------------------
  /** house({ w, d, h, roofH, wall, roof, trim, door, x, z }): returns { hinge, door (a pivot: rotation.y opens it), doorAt } */
  const house = ({ w = 7, d = 6, h = 4.0, roofH = 2.8, wall = C.plaster, roof = C.roof, trim = C.timber, door = C.door, x = 0, z = 0, flowers = C.red } = {}) => {
    const DW = 1.6, DH = 3.0, d0 = w / 2 - DW / 2;
    const wallPaint = (front) => (Pp) => {
      const { box } = Pp; Pp.gradient(P2.shade(wall, -0.04), P2.shade(wall, 0.04), 0.5);
      Pp.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 0.55), C.stone, { depth: 0.6 });                                    // a stone footing
      Pp.layer((g) => { D2.rect(g, box.x0, box.y0 + box.h - 0.32, box.w, 0.32); D2.rect(g, box.x0, box.y0, 0.28, box.h); D2.rect(g, box.x0 + box.w - 0.28, box.y0, 0.28, box.h); }, trim, { depth: 0.6 });
      const win = (cx) => {
        Pp.layer((g) => D2.rect(g, cx - 0.75, 2.0, 1.5, 1.4, 0.08), trim, { depth: 0.7 });
        Pp.layer((g) => { D2.rect(g, cx - 0.62, 2.12, 1.24, 1.16, 0.05); }, '#3c3a44', { depth: 0.4 });
        Pp.layer((g) => { D2.rect(g, cx - 0.04, 2.12, 0.08, 1.16); D2.rect(g, cx - 0.62, 2.66, 1.24, 0.08); }, trim, { depth: 0.4 });
        Pp.layer((g) => { D2.rect(g, cx - 1.25, 2.0, 0.45, 1.4, 0.05); D2.rect(g, cx + 0.8, 2.0, 0.45, 1.4, 0.05); }, door, { depth: 0.7 });          // shutters
        Pp.layer((g) => { for (let k = 0; k < 6; k++) D2.ell(g, cx - 0.65 + k * 0.26, 1.92, 0.16, 0.14); }, C.leaf, { depth: 0.6 });             // a window box
        Pp.layer((g) => { for (let k = 0; k < 5; k++) D2.ell(g, cx - 0.52 + k * 0.26, 2.02, 0.09, 0.09); }, flowers, { depth: 0.5 });
      };
      if (front) { win(box.x0 + box.w * 0.16 + 0.3); win(box.x0 + box.w * 0.84 - 0.3); Pp.layer((g) => D2.rect(g, d0 - 0.18, 0, DW + 0.36, DH + 0.2, 0.1), trim, { depth: 0.6 }); }
      else win(box.x0 + box.w / 2);
      Pp.innerShade('#4a3020', { alpha: 0.18, blurPx: 10 });
    };
    const roofPaint = (Pp) => { const { box } = Pp; Pp.gradient(P2.shade(roof, -0.06), P2.shade(roof, 0.05), 0.3); Pp.layer((g) => { for (let y = box.y0 + 0.3; y < box.y1; y += 0.5) for (let x = box.x0 + ((y * 2) % 1) * 0.5; x < box.x1; x += 0.7) D2.rect(g, x, y, 0.6, 0.42, 0.18); }, P2.shade(roof, 0.08), { depth: 0.5 }); Pp.innerShade('#3a1a10', { alpha: 0.22, blurPx: 10 }); };
    const doorHole = [[d0, 0], [d0 + DW, 0], [d0 + DW, DH - 0.4], [d0 + DW * 0.75, DH - 0.08], [d0 + DW / 2, DH], [d0 + DW * 0.25, DH - 0.08], [d0, DH - 0.4]];
    const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'pyramid', roofH, paper: H.paper, thickness: 0.08, edgeWidth: 0.04, paints: { wall: [wallPaint(true), wallPaint(false), wallPaint(false), wallPaint(false)], roof: roofPaint }, holes: { 0: [doorHole] }, print: H.cardOpts(x, z, 1, null, 1.4) });
    const holder0 = node.children[0].children[0];                                    // the front wall's frame: x 0..w, y up, z out
    const dp = new THREE.Group(); dp.position.set(d0, 0, 0.05); holder0.add(dp);
    const dc = makeCard(doorHole.map(([px, py]) => [px - d0, py]), { paint: (Pp) => { Pp.gradient(P2.shade(door, -0.06), P2.shade(door, 0.06), 0.5); Pp.layer((g) => { D2.rect(g, 0.18, 0.3, DW - 0.36, 1.0, 0.06); D2.rect(g, 0.18, 1.5, DW - 0.36, 1.0, 0.06); }, P2.shade(door, -0.1), { depth: 0.5 }); Pp.layer((g) => D2.ell(g, DW - 0.25, 1.4, 0.08, 0.08), '#e0b85a', { depth: 0.5 }); Pp.innerShade('#3a1a10', { alpha: 0.2, blurPx: 6 }); }, paper: H.paper, thickness: 0.06, edgeWidth: 0.03, pxPerUnit: 70, seed: 300 + Math.round(x), folds: [], contact: null, back: 'mirror' });
    dp.add(dc);
    // the dark inside behind the door hole: a card just inside the front wall, so the open door shows a doorway into shadow
    const inside = makeCard([[0, 0], [DW + 0.4, 0], [DW + 0.4, DH + 0.2], [0, DH + 0.2]], { paint: (Pp) => { Pp.fill('#2e2a2c'); Pp.layer((g) => D2.rect(g, 0.2, 0, DW, 0.12), '#5a4636', { depth: 0.3 }); }, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: 20, seed: 9, folds: [], contact: null, back: false });
    inside.position.set(d0 - 0.2, 0, -0.9); holder0.add(inside);
    const hg = H.popup(null, null, { node, height: h + roofH, x, z: z + d / 2, yaw: 0, sway: 0 });
    return { hinge: hg, door: dp, doorAt: [x - w / 2 + d0 + DW / 2, z + d / 2 + 0.6] };
  };

  // ---- the forest set ----------------------------------------------------------------------------------------------------------------
  let home = null;
  stage.build('forest', () => {
    EDGE = 0.05;
    TREES = stamp('tree', 3); FIRS = stamp('fir', 2);
    home = house({ x: P.home[0], z: P.home[1] - 3, w: 7, d: 6, roof: C.roof, wall: C.plaster, door: C.door, flowers: C.red });
    put(K.fence(4.2), P.home[0] - 6.2, P.home[1] + 4.2, { yaw: 0.15, sway: 0 }); put(K.fence(4.2), P.home[0] + 6.4, P.home[1] + 4.0, { yaw: -0.15, sway: 0 });
    for (const [dx, dz, k] of [[-4.6, 1.5, 'flowers'], [4.8, 1.2, 'flowers'], [-5.8, -1.2, 'bush'], [6.0, -1.5, 'bush'], [-3.2, 3.6, 'flowers'], [3.4, 3.4, 'flowers']]) put(k, P.home[0] + dx, P.home[1] + dz, { sway: 0.35 });
    // the forest: rows of trees on both sides of the path, thicker behind, low things in front
    for (let i = 0; i < 260; i++) {
      const x = rr(-44, 46), z = rr(-34, 20);
      if (!free(x, z, 0.4)) continue;
      if (LOW(x, z)) { const k = R(); put(k < 0.45 ? 'flowers' : k < 0.7 ? 'bush' : k < 0.85 ? 'mushroom' : 'rock', x, z, { scale: rr(0.7, 1.0), sway: 0.35, res: 0.9 }); continue; }
      if (R() < 0.62) tree(x, z, rr(0.55, 0.8)); else { const k = R(); put(k < 0.5 ? 'bush' : k < 0.8 ? 'flowers' : k < 0.9 ? 'mushroom' : 'rock', x, z, { scale: rr(0.8, 1.1), sway: 0.35, res: 0.9 }); }
    }
    // the trees that line the path (the wolf hides behind one: TREE_W)
    for (let i = 1; i < PATH.length - 2; i++) { const [x, z] = PATH[i]; if (Math.abs(x - TREE_W[0]) > 3 && (x < MEADOW[0] - 12 || x > MEADOW[0] + 12)) tree(x + rr(-1, 1), z - rr(3.6, 4.6), rr(0.68, 0.8), false); if (i % 2) put('bush', x + rr(-1, 1), z + rr(3.0, 3.6), { scale: 0.7, sway: 0.35 }); }
    // the meadow: clumps of red, yellow and blue flowers off the path
    for (let i = 0; i < 34; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 6.4, x = MEADOW[0] + Math.cos(a) * d * 1.45, z = MEADOW[1] + Math.sin(a) * d * 0.75; if (Math.hypot(x - MEADOW[0], z - MEADOW[1]) < 1.6) continue; put(K.flowers({ col: [C.red, C.yellow, C.blue][i % 3], w: rr(1.4, 2.0) }), x, z, { sway: 0.5, res: 1.3 }); }
  });
  stage.build('forest', () => { put(K.tree({ h: 6.4, w: 5.2, trunk: 1.7 }), TREE_W[0], TREE_W[1], { cross: true, sway: 0.08, res: 1.2 }); put('bush', TREE_W[0] + 1.6, TREE_W[1] + 0.6, { scale: 0.9, sway: 0.35 }); });

  // ---- granny's cottage (outside) --------------------------------------------------------------------------------------------------------
  let cottage = null;
  stage.build('cottage', () => {
    EDGE = 0.05;
    cottage = house({ x: P.cottage[0], z: P.cottage[1] - 3, w: 8, d: 6.5, roof: '#a8627a', wall: '#f4e4d6', trim: '#7a5a48', door: C.doorG, flowers: C.pink });
    for (const [dx, dz, k] of [[-5.6, 1.2, 'flowers'], [5.6, 1.4, 'flowers'], [-6.2, -2.0, 'bush'], [6.4, -2.4, 'bush'], [-3.4, 3.6, 'mushroom']]) put(k, P.cottage[0] + dx, P.cottage[1] + dz, { sway: 0.35 });
  });

  // ---- granny's room (inside): the same clearing, as a cutaway ---------------------------------------------------------------------------
  const RX = P.room[0], RB = P.room[1] - 5, RW = 14, RD = 10, RH = 6.4;          // back wall at z = RB, side walls RD deep
  const ROOM = { x: RX, back: RB, w: RW, d: RD, h: RH, left: RX - RW / 2, right: RX + RW / 2, front: RB + RD,
    bed: [RX - 4.6, RB + 2.4], wardrobe: [RX + 4.4, RB + 0.9], table: [RX + 2.6, RB + 6.4], window: [RX - 0.4, RB], door: [RX - RW / 2, RB + 7.2] };
  const roomParts = {};
  const floor = flatSheet([[ROOM.left, RB], [ROOM.right, RB], [ROOM.right, ROOM.front], [ROOM.left, ROOM.front]], (Pp) => {
    const { box } = Pp; Pp.gradient(P2.shade(C.floor, -0.04), P2.shade(C.floor, 0.04), 0);
    Pp.layer((g) => { for (let y = box.y0; y < box.y1; y += 0.9) D2.rect(g, box.x0, y + 0.06, box.w, 0.78); }, P2.shade(C.floor, 0.06), { depth: 0.3 });
    Pp.layer((g) => D2.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.5, 3.4, 2.2), '#c96f6a', { depth: 0.5 });          // a round rug
    Pp.layer((g) => D2.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.5, 2.7, 1.6), '#f0d6a8', { depth: 0.4 });
    Pp.innerShade('#3a2010', { alpha: 0.2, blurPx: 14 });
  }, 30, 'room floor', 0.08);
  floor.visible = false; roomParts.floor = floor;
  stage.build('room', () => {
    EDGE = 0.03;
    const wallPaint = (Pp) => {
      const { box } = Pp; Pp.gradient(P2.shade(C.wallpaper, -0.05), P2.shade(C.wallpaper, 0.04), 0.5);
      Pp.layer((g) => { for (let x = box.x0 + 0.4; x < box.x1; x += 0.9) for (let y = box.y0 + 1.6; y < box.y1 - 0.4; y += 0.9) D2.ell(g, x + ((y * 1.1) % 0.45), y, 0.07, 0.07); }, '#e0b4a4', { depth: 0.3 });
      Pp.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 1.3), C.wood, { depth: 0.6 });                                               // wainscot
      Pp.layer((g) => D2.rect(g, box.x0, box.y0 + box.h - 0.35, box.w, 0.35), C.woodDeep, { depth: 0.6 });                          // a beam
      Pp.innerShade('#3a2010', { alpha: 0.24, blurPx: 12 });
    };
    // the back wall: a real window hole (the forest shows through; the hunter passes behind it), a picture, a shelf
    const WX = ROOM.window[0] - ROOM.left, win = [[WX - 1.5, 1.6], [WX + 1.5, 1.6], [WX + 1.5, 3.9], [WX - 1.5, 3.9]];
    const backPts = [[0, 0], [RW, 0], [RW, RH], [0, RH]].map(([x, y]) => [x - RW / 2, y]);
    const back = makeCard(backPts, { paint: (Pp) => {
      wallPaint(Pp);
      Pp.layer((g) => D2.rect(g, WX - RW / 2 - 1.75, 1.35, 3.5, 2.8, 0.06), C.woodDeep, { depth: 0.6 });
      Pp.layer((g) => { D2.rect(g, WX - RW / 2 - 2.6, 1.4, 0.8, 2.7, 0.05); D2.rect(g, WX - RW / 2 + 1.8, 1.4, 0.8, 2.7, 0.05); }, '#d98a84', { depth: 0.6 });   // curtains
      Pp.layer((g) => D2.rect(g, 1.6, 3.4, 1.6, 1.2, 0.04), C.woodDeep, { depth: 0.6 }); Pp.layer((g) => D2.rect(g, 1.75, 3.55, 1.3, 0.9), '#a8c4d8', { depth: 0.4 }); Pp.layer((g) => blob(g, [[1.8, 3.6], [2.2, 4.1], [2.5, 3.8], [2.9, 4.2], [3.0, 3.6]]), C.leaf, { depth: 0.3 });   // a little painting
    }, holes: [win.map(([x, y]) => [x - RW / 2, y])], paper: H.paper, thickness: 0.08, edgeWidth: 0.03, pxPerUnit: 46, seed: 501, folds: ['bottom'], contact: { amount: 0.1, height: 0.5 }, back: 'kraft' });
    const bw = new THREE.Group(); bw.add(back);
    // window bars inside the hole (a cross of glazing bars, so it reads as a window)
    const bars = makeCard([[-0.05, 1.6], [0.05, 1.6], [0.05, 3.9], [-0.05, 3.9]].map(([x, y]) => [x + WX - RW / 2, y]), { paint: (Pp) => Pp.fill(C.woodDeep), paper: H.paper, thickness: 0.05, edgeWidth: 0, pxPerUnit: 30, seed: 502, folds: [], contact: null }); bw.add(bars);
    roomParts.back = H.popup(null, null, { node: bw, height: RH, x: RX, z: RB, yaw: 0, sway: 0, order: 0 });
    // the side walls (the left one with the door)
    const DXL = RD / 2 - (ROOM.door[1] - RB), side = (withDoor) => makeCard([[0, 0], [RD, 0], [RD, RH], [0, RH]].map(([x, y]) => [x - RD / 2, y]), { paint: wallPaint, holes: withDoor ? [[[DXL - 0.9, 0], [DXL + 0.9, 0], [DXL + 0.9, 3.3], [DXL, 3.6], [DXL - 0.9, 3.3]]] : null, paper: H.paper, thickness: 0.08, edgeWidth: 0.03, pxPerUnit: 40, seed: withDoor ? 503 : 504, folds: ['bottom'], contact: { amount: 0.1, height: 0.5 }, back: 'kraft' });
    const lw = new THREE.Group(), lc = side(true); lw.add(lc);
    const ldp = new THREE.Group(); ldp.position.set(DXL + 0.9, 0, 0.05); lw.add(ldp);         // the room's door, hinged at its far edge
    ldp.add(makeCard([[0, 0], [-1.8, 0], [-1.8, 3.3], [-0.9, 3.6], [0, 3.3]], { paint: (Pp) => { Pp.gradient(P2.shade(C.doorG, -0.06), P2.shade(C.doorG, 0.06), 0.5); Pp.layer((g) => { D2.rect(g, -1.6, 0.3, 1.4, 1.2, 0.06); D2.rect(g, -1.6, 1.8, 1.4, 1.2, 0.06); }, P2.shade(C.doorG, -0.1), { depth: 0.5 }); Pp.layer((g) => D2.ell(g, -1.55, 1.6, 0.08, 0.08), '#e0b85a', { depth: 0.5 }); }, paper: H.paper, thickness: 0.06, edgeWidth: 0.03, pxPerUnit: 60, seed: 505, folds: [], contact: null, back: 'mirror' }));
    roomParts.door = ldp;
    roomParts.left = H.popup(null, null, { node: lw, height: RH, x: ROOM.left, z: RB + RD / 2, yaw: Math.PI / 2, sway: 0, order: 1 });
    const rw = new THREE.Group(); rw.add(side(false));
    roomParts.right = H.popup(null, null, { node: rw, height: RH, x: ROOM.right, z: RB + RD / 2, yaw: -Math.PI / 2, sway: 0, order: 1 });
    // the bed: a solid base box, a headboard and a footboard (the quilt is the tale's: it moves)
    const woodPaint = (col) => (Pp) => { Pp.gradient(P2.shade(col, -0.05), P2.shade(col, 0.05), 0.4); Pp.marks('dab', { color: P2.shade(col, -0.12), alpha: 0.4, size: 0.05, density: 0.3 }); Pp.innerShade('#2a1408', { alpha: 0.2, blurPx: 8 }); };
    const [bx, bz] = ROOM.bed;
    const base = prismFold([[-1.4, 0], [1.4, 0], [1.4, -4.4], [-1.4, -4.4]], { h: 1.0, roof: 'flat', paper: H.paper, thickness: 0.06, edgeWidth: 0.03, paints: { wall: woodPaint(C.wood), roof: (Pp) => { Pp.fill('#fbf3e6'); Pp.innerShade('#4a3020', { alpha: 0.2, blurPx: 8 }); } }, print: H.cardOpts(bx, bz, 1, null, 1.2) });
    H.popup(null, null, { node: base, height: 1, x: bx, z: bz + 2.2, yaw: 0, sway: 0 });
    const board = (w, h, top) => piece((g, ink) => { g.fillStyle = ink(C.wood); blob(g, [[-w / 2, 0], [-w / 2, h * 0.86], [-w * 0.3, h * top], [0, h], [w * 0.3, h * top], [w / 2, h * 0.86], [w / 2, 0]], 0.5); g.fillStyle = ink(P2.shade(C.wood, -0.12)); D2.rect(g, -w * 0.36, h * 0.3, w * 0.72, h * 0.4, 0.1); g.fillStyle = ink('#e88f8a', 'print'); D2.ell(g, 0, h * 0.5, 0.16, 0.16); }, w + 0.2, h + 0.2, 'bed board', { depth: 0.8, gap: '#3a2414' });
    put(board(3.0, 2.8, 0.95), bx, bz - 2.0, { yaw: 0, sway: 0 });
    put(board(3.0, 1.5, 0.9), bx, bz + 2.3, { yaw: 0, sway: 0 });
    // the wardrobe: a closed volume with two doors (hood hides in it)
    const [wx, wz] = ROOM.wardrobe;
    const wardrobe = prismFold([[-1.4, 0], [1.4, 0], [1.4, -1.6], [-1.4, -1.6]], { h: 4.6, roof: 'flat', paper: H.paper, thickness: 0.07, edgeWidth: 0.03, paints: { wall: [(Pp) => { woodPaint(C.wood)(Pp); Pp.layer((g) => D2.rect(g, -1.4 + 0.1 + 1.4, 4.1, 2.6, 0.4), C.woodDeep, { depth: 0.5 }); }, woodPaint(C.woodDeep), woodPaint(C.woodDeep), woodPaint(C.woodDeep)], roof: woodPaint(C.woodDeep) }, holes: { 0: [[[0.2, 0.3], [2.6, 0.3], [2.6, 4.0], [0.2, 4.0]]] }, print: H.cardOpts(wx, wz, 1, null, 1.2) });
    const wf = wardrobe.children[0].children[0];
    const inner = makeCard([[0, 0], [2.6, 0], [2.6, 3.9], [0, 3.9]], { paint: (Pp) => { Pp.fill('#241c18'); Pp.layer((g) => { for (let k = 0; k < 4; k++) D2.rect(g, 0.3 + k * 0.55, 2.2, 0.4, 1.4, 0.1); }, '#4a3a4a', { depth: 0.4 }); }, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: 24, seed: 520, folds: [], contact: null, back: false });
    inner.position.set(0.1, 0.2, -1.4); wf.add(inner);
    const wdoor = (sd) => { const p = new THREE.Group(); p.position.set(sd > 0 ? 2.6 : 0.2, 0.3, 0.05); wf.add(p); p.add(makeCard((sd > 0 ? [[0, 0], [-1.2, 0], [-1.2, 3.7], [0, 3.7]] : [[0, 0], [1.2, 0], [1.2, 3.7], [0, 3.7]]), { paint: (Pp) => { woodPaint(C.wood)(Pp); Pp.layer((g) => D2.rect(g, sd > 0 ? -1.0 : 0.2, 0.4, 0.8, 2.9, 0.1), P2.shade(C.wood, -0.1), { depth: 0.5 }); Pp.layer((g) => D2.ell(g, sd > 0 ? -1.05 : 1.05, 1.9, 0.07, 0.07), '#e0b85a', { depth: 0.5 }); }, paper: H.paper, thickness: 0.05, edgeWidth: 0.025, pxPerUnit: 60, seed: 530 + sd, folds: [], contact: null, back: 'mirror' })); return p; };
    roomParts.wardrobeDoors = [wdoor(-1), wdoor(1)];
    H.popup(null, null, { node: wardrobe, height: 4.6, x: wx, z: wz + 0.8, yaw: 0, sway: 0 });
    // the round table: a drum of tablecloth (a closed prism of ten sides), the top a lid
    const [tx, tz] = ROOM.table, TP = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 - Math.PI / 10 + i * Math.PI / 5; return [Math.cos(a) * 1.7, Math.sin(a) * 1.7]; }).reverse();
    const table = prismFold(TP, { h: 1.25, roof: 'flat', paper: H.paper, thickness: 0.05, edgeWidth: 0.025, center: true, paints: { wall: (Pp) => { Pp.fill(C.cloth); Pp.layer((g) => { const { box } = Pp; for (let x = box.x0; x < box.x1; x += 0.3) D2.ell(g, x, box.y0 + 0.08, 0.13, 0.1); }, '#e8a0a0', { depth: 0.4 }); Pp.innerShade('#4a3020', { alpha: 0.2, blurPx: 6 }); }, roof: (Pp) => { Pp.fill(C.cloth); Pp.marks('dot', { color: '#e8a0a0', alpha: 0.5, size: 0.05, density: 0.3 }); } }, print: H.cardOpts(tx, tz, 1, null, 1.2) });
    roomParts.table = H.popup(null, null, { node: table, height: 1.25, x: tx, z: tz, yaw: 0, sway: 0 });
    // a few things by the walls: a plant, a stool
    put('flowers', RX + 1.6, RB + 0.6, { scale: 0.8, sway: 0.1 });
  });

  const pathAt = (u) => { const p = PATHL.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  const shortAt = (u) => { const p = SHORTL.pts, f = Math.max(0, Math.min(1, u)) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), k = f - i; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; };
  return { C, K, P, home, cottage, ROOM, roomParts, TREE_W, pathAt, shortAt, MEADOW };
}
