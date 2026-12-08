// 빨간 암탉 / the world: one sunny farm page, printed and cut in this tale's own palette.
//   sets    'farm'     the farmyard (the hen's cottage, the big tree, the kennel, hay, fence), the field beside it and,
//                      far back on its rise, the windmill: it stands from the opening on
//           'sprouts'  green shoots in the field's rows (R02, while the sun goes over)
//           'wheat'    the ripe gold wheat (rises as it grows, is cut down row by row in R03)
//           'sheaves'  bundles where the hen has cut (R03-R04)
//           'kitchen'  the hen's kitchen, a room set beside the yard: floor, back wall with a window onto the yard,
//                      a side wall, the oven, the table (R05-R07; R09)
// Houses are solid folded volumes (boxFold closed by a back wall, prismFold); nothing is felt: smooth card everywhere.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, boxFold, prismFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#cfd9a4', wash: '#c3cf92', washDeep: '#b4c283', washPale: '#dfe6bc', dirt: '#e6d3a8', dirtDeep: '#d2ba88', soil: '#a8784e', soilDeep: '#8a5e3c', soilLit: '#bf8f62',
  grass: '#8fb05a', grassDeep: '#6f9446', leaf: '#a9c46a', moss: '#5f8a44', olive: '#8b9a4c', wheat: '#e9c25a', wheatDeep: '#cf9f3c', wheatLit: '#f4d97e', straw: '#e3c071',
  wall: '#f3e6cc', wallDeep: '#dcc9a6', roof: '#c4473a', roofDeep: '#9c3a30', roofLit: '#d8604c', wood: '#a8774e', woodDeep: '#7c5538', woodLit: '#c49468', door: '#3e7cb1', doorDeep: '#2f6290',
  cream: '#fbf3dc', sky: '#bfd8e6', blue: '#3e7cb1', coral: '#e8705c', pink: '#f2a7b5', gold: '#f2c94e', lavender: '#9d8cc4', white: '#fffaf0',
  stone: '#c2b8a3', stoneDeep: '#9d927d', brick: '#c8664a', brickDeep: '#a24f3a', tile: '#e9dcc0', tileDeep: '#d4c29e', ink: '#3a2412',
  hillA: '#b9c98c', hillB: '#a8bc80', hillC: '#9fb18a', hillD: '#98a596', mud: '#8a6a4c',
};
export const PATCH_Y = 0.05;          // the top of the flat ground layers (the yard, the field, the kitchen floor)
export const SPOTS = {
  yard: [0, 1.5], cottage: [-6.5, -5.2], tree: [8.2, -4.8], kennel: [12.6, 2.8], bale: [2.6, -1.2], mud: [4.2, 4.0],
  field: [-15.5, 1.6], mill: [-24, -15], kitchen: [31, 0], window: [30.6, -3.0],
};
export const KIT = { x0: 26, x1: 35.5, z0: -3.0, z1: 3.2, wallH: 4.3, win: [28.6, 32.6, 1.05, 2.55] };   // the kitchen: floor box, wall height, the window (x0, x1, y0, y1)
export const FIELD = { x0: -20.5, x1: -10.5, z0: -2.2, z1: 5.4, rows: [-1.4, -0.1, 1.2, 2.5, 3.8], step: 1.15 };

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#3a2a14', gap = '#4a4a24', lip = 0.6, lipColor = '#f4ecc4', res = null } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: res ?? Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));
  let EDGE = 0.04;
  const put = (pp, x, z, o = {}) => H.popup(pp[0], pp[1], { x, z, sway: 0.3, edge: EDGE, ...o });

  // ---- pieces --------------------------------------------------------------------------------------------------------
  const K = {
    bush({ w = rr(2.4, 3.4), col = pick([C.grass, C.grassDeep, C.moss]), flowers = R() < 0.6 ? pick([C.coral, C.pink, C.white, C.gold]) : null } = {}) {
      const h = w * rr(0.55, 0.68);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.06), 0);
        P.layer((g) => { for (let i = 0; i < 22; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * (0.1 + r() * 0.05), r() * 6.28, 0.36); }, P2.shade(col, 0.16), { depth: 0.8 });
        if (flowers) P.layer((g) => { for (let i = 0; i < 9; i++) { const x = box.x0 + (0.12 + r() * 0.76) * box.w, y = box.y0 + (0.3 + r() * 0.6) * box.h; for (let k = 0; k < 5; k++) P2.fillLeaf(g, x, y, w * 0.045, k * 1.256, 0.6); } }, flowers, { depth: 0.6 });
        P.innerShade('#2a3010', { alpha: 0.28, blurPx: 9 });
      }];
    },
    tuft({ w = 1.6, h = 1.1, cols = [C.grass, C.leaf, C.grassDeep] } = {}) {
      const B = Array.from({ length: 7 }, (_, i) => ({ x: (i / 6 - 0.5) * w * 0.5, L: h * rr(0.7, 1.05), b: (i / 6 - 0.5) * w * 0.7 + rr(-0.1, 0.1), col: cols[i % 3], k: R() })).sort((a, b) => a.k - b.k);
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.col); blade(g, b.x, b.L, b.b, 0.26); } g.fillStyle = ink(P2.shade(cols[2], -0.08)); D2.ell(g, 0, 0.06, w * 0.32, 0.18); }, w * 1.6 + 0.8, h * 1.2 + 0.3, 'tuft', { depth: 0.55, gap: P2.shade(cols[2], -0.45) });
    },
    flowers({ w = rr(1.8, 2.6), petal = pick([C.coral, C.white, C.lavender, C.gold, C.pink]) } = {}) {
      const F = Array.from({ length: 6 }, () => ({ x: rr(-0.42, 0.42) * w, y: rr(0.5, 1.1), r: rr(0.18, 0.26), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.grassDeep); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.42], [-w * 0.12, 0.62], [w * 0.15, 0.56], [w * 0.42, 0.44], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.grass); ribbon(g, [[f.x * 0.8, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * Math.PI / 3, 0.5); }
        for (const f of F) { g.fillStyle = ink(C.gold); D2.ell(g, f.x, f.y, f.r * 0.35, f.r * 0.35); }
      }, w + 1.0, 1.6, 'flowers', { depth: 0.7 });
    },
    rock({ w = rr(1.0, 1.8), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => { const { box } = P; P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4); P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.32, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.45, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 }); P.innerShade('#3a2410', { alpha: 0.3, blurPx: 8 }); }];
    },
    // ripe wheat: gold stalks, each with a fat ear; a darker foot
    wheat({ h = rr(1.6, 2.0), n = 7, gold = true } = {}) {
      const B = Array.from({ length: n }, (_, i) => ({ x: (i / (n - 1) - 0.5) * 0.7, L: h * rr(0.82, 1.04), b: (i / (n - 1) - 0.5) * 0.6 + rr(-0.12, 0.12), k: R() })).sort((a, b) => a.k - b.k);
      const stem = gold ? C.straw : C.grass, ear = gold ? C.wheat : C.leaf, earD = gold ? C.wheatDeep : C.grassDeep;
      return piece((g, ink) => {
        for (const b of B) {
          g.fillStyle = ink(stem); ribbon(g, [[b.x, -0.04], [b.x + b.b * 0.4, b.L * 0.5], [b.x + b.b, b.L]], 0.11, 0.08);
          const a = Math.atan2(b.L * 0.5, b.b * 0.6) - Math.PI / 2;
          g.fillStyle = ink(ear); D2.ell(g, b.x + b.b * 1.02, b.L + 0.12, 0.13, 0.32, a);
          g.fillStyle = ink(earD, 'print'); for (let k = -1; k <= 1; k++) D2.ell(g, b.x + b.b * 1.02 - Math.sin(a) * k * 0.16, b.L + 0.18 + Math.cos(a) * k * 0.16, 0.1, 0.03, a);
        }
        g.fillStyle = ink(gold ? C.grassDeep : C.moss); for (const s of [-1, 1]) P2.fillLeaf(g, s * 0.1, 0.05, h * 0.42, Math.PI / 2 + s * 0.6, 0.26);
        g.fillStyle = ink(gold ? C.wheatDeep : C.moss); D2.ell(g, 0, 0.1, 0.5, 0.16);                                       // the foot: one cut holds every stalk
      }, 2.2, h + 0.7, gold ? 'wheat' : 'green wheat', { depth: 0.6, gap: P2.shade(gold ? C.wheatDeep : C.grassDeep, -0.4) });
    },
    sprout() {
      return piece((g, ink) => { g.fillStyle = ink(C.leaf); for (const [a, L] of [[1.2, 0.5], [1.9, 0.55], [1.55, 0.7]]) P2.fillLeaf(g, 0, 0, L, a, 0.3); g.fillStyle = ink(C.grassDeep); D2.ell(g, 0, 0.04, 0.16, 0.07); }, 1.2, 0.85, 'sprout', { depth: 0.5 });
    },
    sheaf() {
      return piece((g, ink) => {
        g.fillStyle = ink(C.straw); for (const [x, b] of [[-0.2, -0.35], [0, 0], [0.2, 0.35], [-0.1, -0.15], [0.1, 0.15]]) ribbon(g, [[x * 1.6, 0], [x * 0.5, 0.8], [x + b, 1.7]], 0.14, 0.12);
        g.fillStyle = ink(C.wheat); for (const [x, b] of [[-0.2, -0.35], [0, 0], [0.2, 0.35], [-0.1, -0.15], [0.1, 0.15]]) D2.ell(g, x + b * 1.1, 1.9, 0.14, 0.3, -b * 0.5);
        g.fillStyle = ink(C.wood); D2.rect(g, -0.32, 0.72, 0.64, 0.16, 0.05);                                   // the twine band
      }, 1.8, 2.4, 'sheaf', { depth: 0.7 });
    },
    fence(w = 4) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.woodLit); D2.rect(g, -w / 2, 0.42, w, 0.2, 0.05); D2.rect(g, -w / 2, 0.92, w, 0.2, 0.05);
        g.fillStyle = ink(C.wood); for (let x = -w / 2 + 0.15; x <= w / 2; x += w / 3) { D2.poly(g, [[x - 0.14, 0], [x + 0.14, 0], [x + 0.14, 1.2], [x, 1.36], [x - 0.14, 1.2]]); }
      }, w + 0.4, 1.5, 'fence', { depth: 0.7 });
    },
    hill(k, w = 46) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 5, h: 7 - k * 1.4, bumps: 2 + k }), (P) => {
      const { box, r } = P; P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0);
      P.layer((g) => { for (let i = 0; i < 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.6, 0.8, 0.7); D2.rect(g, x - 0.08, y, 0.16, 0.6); } }, P2.shade(col, -0.18), { depth: 0.5 });
      P.innerShade('#2a3418', { alpha: 0.2, blurPx: 10 });
    }]; },
  };

  // ---- the page ------------------------------------------------------------------------------------------------------
  const PATH = P2.pathLine([[-2, 4], [-8, 6.5], [-13, 7.2], [-19, 6.8], [-23, 3], [-24.5, -4], [-24, -11.5]], { step: 0.5 });
  const PATH2 = P2.pathLine([[2, 3.5], [10, 6.5], [18, 6.2], [25, 4.4]], { step: 0.5 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    for (const P of [PATH, PATH2]) { torn(bandOf(P.pts, () => 1.3), P2.rgba(C.dirt, 0.95)); line(P.pts, 0.5, P2.rgba('#fbf2da', 0.35)); }
    for (let k = 0; k < 2200; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu;
      g.fillStyle = rnd() < 0.55 ? P2.rgba(P2.shade(C.washDeep, -0.2), 0.45) : P2.rgba('#f6f8e0', 0.55);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : C.moss, 0.6); g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); } }, { n: 12000, inside: 0.6, outside: 0.03 });
  }, { ppu: 24, seed: 37 });
  // flat layers on the page: the yard, the mud, the field's tilled soil, the kitchen floor (printed finer: the lens comes close)
  const flat = (poly, paint, ppu, name, y = PATCH_Y - 0.02) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint: (P) => { paint(P); P.rim({ width: 0.04, color: '#fbf5e2', dark: P2.shade(C.dirtDeep, -0.2), darkWidth: 0.01 }); }, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const ring = (cx, cz, rx, rz, n = 40, wob = 0.08, ph = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, w = 1 + wob * Math.sin(a * 3 + ph) + wob * 0.6 * Math.sin(a * 5 + 2 * ph); return [cx + Math.cos(a) * rx * w, cz + Math.sin(a) * rz * w]; });
  const grit = (base, deep, k = 4) => (P) => {
    const { box, r, g } = P; P.gradient(P2.shade(base, -0.03), P2.shade(base, 0.03), 0.6);
    P.draw(() => { for (let i = 0; i < box.w * box.h * k; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h, s = 0.02 + r() * 0.04; g.fillStyle = r() < 0.55 ? P2.rgba(deep, 0.5) : P2.rgba('#fffaf0', 0.6); g.beginPath(); g.ellipse(x, y, s * 1.3, s, r() * 3, 0, 7); g.fill(); } });
    P.innerShade('#5a4020', { alpha: 0.14, blurPx: 12 });
  };
  flat(ring(SPOTS.yard[0], SPOTS.yard[1] - 1.2, 10.5, 6.6, 48, 0.07, 0.4), grit(C.dirt, C.dirtDeep, 3), 44, 'yard');
  flat(ring(SPOTS.mud[0], SPOTS.mud[1], 1.9, 1.1, 28, 0.12, 1.3), (P) => { P.gradient(P2.shade(C.mud, -0.06), P2.shade(C.mud, 0.06), 0.3); P.layer((g) => { for (let i = 0; i < 5; i++) D2.ell(g, P.box.x0 + (0.2 + 0.6 * P.r()) * P.box.w, P.box.y0 + (0.2 + 0.6 * P.r()) * P.box.h, 0.25, 0.12); }, P2.shade(C.mud, 0.1), { depth: 0.3 }); }, 60, 'mud', PATCH_Y);
  const fieldPoly = [[FIELD.x0, FIELD.z0], [FIELD.x1, FIELD.z0 + 0.2], [FIELD.x1 + 0.2, FIELD.z1], [FIELD.x0 - 0.2, FIELD.z1 - 0.1]];
  flat(fieldPoly, (P) => {
    const { box, g } = P; P.gradient(P2.shade(C.soil, -0.04), P2.shade(C.soil, 0.04), 0.5);
    P.layer((gg) => { for (const z of FIELD.rows) D2.rect(gg, box.x0 + 0.3, -z - 0.32, box.w - 0.6, 0.64, 0.3); }, C.soilDeep, { depth: 0.5 });   // the furrows (the card's y is -z)
    P.draw(() => { for (let i = 0; i < 900; i++) { g.fillStyle = P.r() < 0.5 ? P2.rgba(C.soilLit, 0.6) : P2.rgba(P2.shade(C.soilDeep, -0.2), 0.5); g.beginPath(); g.ellipse(box.x0 + P.r() * box.w, box.y0 + P.r() * box.h, 0.05, 0.035, P.r() * 3, 0, 7); g.fill(); } });
    P.innerShade('#3a2410', { alpha: 0.2, blurPx: 10 });
  }, 40, 'field');
  const floor = flat([[KIT.x0, KIT.z0], [KIT.x1, KIT.z0], [KIT.x1, KIT.z1], [KIT.x0, KIT.z1]], (P) => {
    const { box } = P; P.fill(C.tile);
    P.layer((g) => { for (let i = 0; i < 20; i++) for (let j = 0; j < 14; j++) if ((i + j) % 2 === 0) D2.rect(g, box.x0 + i * 0.5 + 0.02, box.y0 + j * 0.5 + 0.02, 0.46, 0.46, 0.04); }, C.tileDeep, { depth: 0.25 });
    P.innerShade('#5a4020', { alpha: 0.16, blurPx: 10 });
  }, 48, 'kitchen floor', PATCH_Y - 0.015);
  floor.visible = false;                                                                       // laid with the kitchen (below)

  // ---- where nothing may stand ---------------------------------------------------------------------------------------
  const KEEP = [[0, 1.5, 8.4], [SPOTS.cottage[0], SPOTS.cottage[1], 4.8], [SPOTS.tree[0], SPOTS.tree[1], 2.4], [SPOTS.field[0], SPOTS.field[1], 7.0], [SPOTS.mill[0], SPOTS.mill[1], 4.5], [31, -1, 8.2], [SPOTS.mud[0], SPOTS.mud[1], 2.6]];
  const free = (x, z, m = 0) => KEEP.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m) && PATH.dist(x, z) > 1.6 && PATH2.dist(x, z) > 1.6;
  const LOW = (x, z) => z > 7.5;
  const group = (x, z, kinds, size = 1) => {
    clusterLayout(x, z, { n: kinds.length, size: size * 4.6, seed: Math.round(x * 13 + z * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
      if (!free(c.x, c.z, 0.3)) return; const k = LOW(c.x, c.z) && kinds[i] === 'bush' ? 'flowers' : kinds[i];
      put(K[k](), c.x, c.z, { scale: Math.min(LOW(c.x, c.z) ? 0.8 : 1.4, c.scale * size), sway: k === 'rock' ? 0 : 0.4 });
    });
  };
  // a solid folded house: boxFold (front, gables, roof) closed by a back wall card; paints: { front, gable, roof, back }
  const house = (x, z, { w, d, wallH, roofH, yaw = 0, paints, holes = {}, name, ppu = 40 }) => {
    const node = new THREE.Group(), o = H.cardOpts(x, z, 1, null, 1.2);
    const bf = boxFold({ w, d, wallH, roofH, overhang: 0.25, paper: H.paper, seed: o.seed, thickness: 0.07, edgeWidth: EDGE, paints, holes, print: { pxPerUnit: ppu, effects: 1 } });
    const back = makeCard(P2.shape.rect(w, wallH), { paper: H.paper, thickness: 0.07, edgeWidth: EDGE, pxPerUnit: ppu * 0.6, seed: o.seed + 11, paint: paints.back || paints.front, folds: ['bottom', 'left', 'right'], back: 'kraft' });
    back.rotation.y = Math.PI; back.position.z = -d - 0.07;                                    // the back wall: the box is closed
    const bk = new THREE.Group(); bk.add(back); node.add(bf, bk);
    node.userData.follow = (p) => { bf.userData.follow(p); const k = Math.min(1, Math.max(0, (p - 0.2) / 0.5)); bk.visible = k > 0.02; bk.rotation.x = 0; back.scale.y = 1; };
    node.userData.follow(1); node.name = name;
    return H.popup(null, null, { node, height: wallH + roofH, x, z, yaw, sway: 0 });
  };
  const wallPaint = (col, deep, { planks = false, stones = false } = {}) => (P) => {
    const { box, r } = P; P.gradient(P2.shade(col, -0.04), P2.shade(col, 0.04), 0);
    if (planks) P.layer((g) => { for (let x = box.x0; x < box.x1; x += 0.5) D2.rect(g, x + 0.03, box.y0, 0.44, box.h, 0.04); }, P2.shade(col, 0.05), { depth: 0.35 });
    if (stones) P.layer((g) => { for (let i = 0; i < box.w * 1.2; i++) D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h * 0.35, 0.22, 0.14); }, deep, { depth: 0.4 });
    P.innerShade('#4a3018', { alpha: 0.2, blurPx: 10 });
  };
  const roofPaint = (P) => { const { box } = P; P.fill(C.roof); P.layer((g) => { for (let y = box.y0, k = 0; y < box.y1; y += 0.42, k++) for (let x = box.x0 - (k % 2) * 0.3; x < box.x1; x += 0.6) D2.rect(g, x + 0.03, y, 0.54, 0.36, 0.12); }, C.roofLit, { depth: 0.45 }); P.innerShade('#4a1810', { alpha: 0.25, blurPx: 9 }); };

  // ---- the farm (stands from the opening on) -------------------------------------------------------------------------
  let sails = null, cottage = null;
  stage.build('farm', () => {
    EDGE = 0.04;
    // the hen's cottage: cream walls, a red tiled roof, a blue door and a round window
    const CW = 6.2, CH = 3.5;
    cottage = house(SPOTS.cottage[0], SPOTS.cottage[1], { w: CW, d: 4.4, wallH: CH, roofH: 2.3, yaw: 0.12, name: 'cottage',
      paints: { front: (P) => { wallPaint(C.wall, C.wallDeep, { stones: true })(P); const { box } = P; P.layer((g) => { D2.rect(g, -0.75, box.y0, 1.5, 2.3, 0.6); }, C.door, { depth: 0.6 }); P.layer((g) => { D2.ell(g, 1.75, 2.15, 0.62, 0.62); D2.ell(g, -1.95, 2.15, 0.62, 0.62); }, C.woodDeep, { depth: 0.5 }); P.layer((g) => { D2.ell(g, 1.75, 2.15, 0.48, 0.48); D2.ell(g, -1.95, 2.15, 0.48, 0.48); }, '#f6d98a', { depth: 0.3 }); P.layer((g) => { D2.rect(g, 1.72, 1.67, 0.06, 0.96); D2.rect(g, 1.27, 2.12, 0.96, 0.06); D2.rect(g, -1.98, 1.67, 0.06, 0.96); D2.rect(g, -2.43, 2.12, 0.96, 0.06); }, C.woodDeep, { depth: 0.2 }); P.layer((g) => D2.ell(g, 0.45, 1.15, 0.08, 0.08), C.gold, { depth: 0.3 }); },
        gable: wallPaint(C.wall, C.wallDeep, { stones: true }), roof: roofPaint, back: wallPaint(C.wallDeep, C.wallDeep) } });
    // the big tree: a crossed trunk and three die-cut crown plates (round, with apples)
    {
      const T0 = SPOTS.tree, node = new THREE.Group(), o = { ...H.cardOpts(T0[0], T0[1], 1, null, 1.3), effects: 1 };
      const tp = piece((g, ink) => {
        g.fillStyle = ink(C.wood); ribbon(g, [[0, -0.1], [0.14, 2.4], [-0.1, 4.6], [0.1, 6.2]], 1.3, 0.7);
        ribbon(g, [[-0.1, 4.2], [-1.6, 5.8], [-3.0, 7.0]], 0.7, 0.34); ribbon(g, [[0.1, 4.8], [1.5, 6.2], [2.9, 7.2]], 0.66, 0.32);
        g.fillStyle = ink(C.woodLit); ribbon(g, [[-0.25, 0.3], [-0.1, 2.4], [-0.3, 4.2]], 0.32, 0.18);
        g.fillStyle = ink(C.woodDeep, 'print'); for (const [x, y] of [[-0.05, 1.2], [0.12, 3.1]]) D2.ell(g, x, y, 0.1, 0.18);
      }, 7.4, 7.6, 'tree trunk', { depth: 1.1 });
      node.add(crossCard(tp[0], { ...o, paint: tp[1] }));
      const plates = [[-0.3, 7.4, -1.0, 4.4, 3.6, C.grassDeep], [0.6, 8.3, -1.2, 3.6, 3.0, C.grass], [-0.4, 9.1, -0.5, 2.5, 2.1, C.leaf]].map(([cx, cy, cz, rx, rz, col], i) => {
        const pts = P2.shape.radial(R, { rx, ry: rz, lobes: 10 - i, depth: 0.16, wobble: 0.06 });
        const top = (P) => { const { r } = P; P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.06), 0.8);
          P.layer((g) => { for (let q = 0; q < 14 - i * 2; q++) { const a = q / (14 - i * 2) * 6.28 + r() * 0.5, d = 0.2 + 0.62 * Math.sqrt(r()); P2.fillLeaf(g, Math.cos(a) * rx * d, Math.sin(a) * rz * d, 1.3 - i * 0.15, a + (r() - 0.5), 0.4); } }, P2.shade(col, 0.15), { depth: 0.9 });
          if (i < 2) P.layer((g) => { for (let q = 0; q < 6; q++) { const a = r() * 6.28, d = 0.3 + 0.55 * r(); D2.ell(g, Math.cos(a) * rx * d, Math.sin(a) * rz * d, 0.24, 0.24); } }, C.coral, { depth: 0.6 });
          P.innerShade('#1e2a10', { alpha: 0.3, blurPx: 10 }); };
        const m = makeCard(pts, { ...o, paint: top, folds: [], contact: null, back: (P) => P.fill(P2.shade(col, -0.3)), seed: 700 + i }); m.name = `tree crown ${i}`;
        m.position.set(cx, cy, cz); m.userData.cz = cz; m.userData.fz = 0.12 + 0.1 * i; node.add(m); return m;
      });
      node.userData.follow = (p) => { node.children[0].userData.follow?.(p); const k = Math.min(1, Math.max(0, p)); for (const m of plates) { m.rotation.x = -Math.PI / 2 * k; m.position.z = m.userData.fz + (m.userData.cz - m.userData.fz) * k; } };
      node.userData.follow(1);
      H.popup(null, null, { node, height: 9.5, x: T0[0], z: T0[1], yaw: 0.3, sway: 0.08 });
    }
    // the kennel: a small blue-roofed house; hay bales; the fence behind the yard; the water trough
    house(SPOTS.kennel[0], SPOTS.kennel[1], { w: 2.2, d: 2.0, wallH: 1.5, roofH: 1.0, yaw: -0.5, name: 'kennel', ppu: 50,
      paints: { front: (P) => { wallPaint(C.woodLit, C.wood, { planks: true })(P); P.layer((g) => { D2.rect(g, -0.5, P.box.y0, 1.0, 1.0, 0.5); }, '#3a2a1c', { depth: 0.5 }); }, gable: wallPaint(C.woodLit, C.wood, { planks: true }), roof: (P) => { P.fill(C.blue); P.layer((g) => { for (let y = P.box.y0; y < P.box.y1; y += 0.3) D2.rect(g, P.box.x0, y, P.box.w, 0.2, 0.05); }, P2.shade(C.blue, 0.12), { depth: 0.4 }); } } });
    const bale = (x, z, yaw) => { const node = prismFold([[-1.0, 0.6], [1.0, 0.6], [1.0, -0.6], [-1.0, -0.6]], { h: 0.95, roof: 'flat', paper: H.paper, seed: 300 + Math.round(x * 7), thickness: 0.06, edgeWidth: EDGE, center: true, print: { pxPerUnit: 50, effects: 1 },
      paints: { wall: (P) => { P.fill(C.straw); P.layer((g) => { for (let i = 0; i < 40; i++) D2.rect(g, P.box.x0 + P.r() * P.box.w, P.box.y0 + P.r() * P.box.h, 0.5, 0.05, 0.02); }, C.wheatDeep, { depth: 0.3 }); P.layer((g) => { D2.rect(g, P.box.x0, P.box.y0 + P.box.h * 0.3, P.box.w, 0.07); D2.rect(g, P.box.x0, P.box.y0 + P.box.h * 0.7, P.box.w, 0.07); }, C.wood, { depth: 0.3 }); }, roof: (P) => { P.fill(C.wheat); P.layer((g) => { for (let i = 0; i < 40; i++) D2.rect(g, P.box.x0 + P.r() * P.box.w, P.box.y0 + P.r() * P.box.h, 0.5, 0.05, 0.02); }, C.wheatDeep, { depth: 0.3 }); } } });
      return H.popup(null, null, { node, height: 0.95, x, z, yaw, sway: 0 }); };
    bale(SPOTS.bale[0], SPOTS.bale[1], 0.2); bale(-11.6, -6.4, -0.3); bale(-9.5, -7.6, 0.4);
    for (const [x, z, yaw] of [[-2.5, -9.8, 0], [1.6, -9.6, 0.05], [5.7, -9.4, -0.05], [12.5, -7.8, -0.5], [15.2, -4.6, -1.0], [-12.0, -9.2, 0.2], [-16.0, -8.6, 0.25]]) put(K.fence(4), x, z, { yaw, sway: 0, res: 1.2 });
    // groups round the yard and the field, then the far rows
    group(-3.5, -12.5, ['bush', 'tuft', 'flowers', 'rock', 'bush']); group(4.5, -12.2, ['bush', 'flowers', 'tuft', 'bush']); group(14.5, -10.5, ['bush', 'tuft', 'rock', 'flowers']);
    group(16.5, 0.5, ['bush', 'flowers', 'tuft', 'rock']); group(13.5, 9.5, ['flowers', 'tuft', 'rock']); group(-4.5, 11.5, ['flowers', 'tuft', 'rock', 'flowers']); group(5.5, 11.5, ['flowers', 'tuft', 'flowers']);
    group(-24.5, 6.5, ['bush', 'flowers', 'tuft']); group(-23.5, -1, ['bush', 'tuft', 'rock']); group(-14, -12, ['bush', 'tuft', 'flowers', 'rock']); group(-30, -10, ['bush', 'bush', 'tuft']);
    group(-18, -20, ['bush', 'tuft', 'rock', 'bush']); group(-6, -21, ['bush', 'bush', 'tuft']); group(8, -20, ['bush', 'tuft', 'bush']); group(22, -15, ['bush', 'tuft', 'rock']); group(40, -12, ['bush', 'tuft', 'bush']);
    for (let i = 0; i < 70; i++) { const x = rr(-36, 42), z = rr(-26, 14); if (!free(x, z, 0.5)) continue; const k = R(); put(k < 0.5 ? K.tuft() : k < 0.8 ? K.flowers() : K.rock(), x, z, { scale: rr(0.6, 0.95), sway: 0.4, res: 0.8 }); }
    // the windmill on its rise: an octagonal tower (a prism fold), a cone cap, four sails on a hub
    {
      const M0 = SPOTS.mill, n = 8, r = 2.0, fp = Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + Math.PI / n + i * 2 * Math.PI / n; return [Math.cos(a) * r, -Math.sin(a) * r]; }).reverse();
      const tower = prismFold(fp, { h: 6.4, roof: 'pyramid', roofH: 2.6, paper: H.paper, seed: 500, thickness: 0.07, edgeWidth: EDGE, center: true, print: { pxPerUnit: 34, effects: 1 },
        paints: { wall: (P) => { wallPaint(C.wall, C.wallDeep, { stones: true })(P); }, roof: (P) => { P.fill(C.roof); P.layer((g) => { for (let y = P.box.y0; y < P.box.y1; y += 0.4) D2.rect(g, P.box.x0, y, P.box.w, 0.24, 0.06); }, C.roofLit, { depth: 0.4 }); } },
        holes: { 0: [P2.shape.rect(0.9, 1.6).map(([x, y]) => [x + 0.77, y + 0.05])] } });
      const node = new THREE.Group(); node.add(tower);
      sails = new THREE.Group(); sails.position.set(0, 5.3, r * 0.98 + 0.25); node.add(sails);
      const sailPiece = piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.1, 0, 0.2, 4.4, 0.05); g.fillStyle = ink(C.cream); D2.rect(g, 0.08, 1.0, 0.95, 3.3, 0.06); g.fillStyle = ink(C.wood, 'print'); for (let y = 1.25; y < 4.3; y += 0.55) D2.rect(g, 0.08, y, 0.95, 0.05); }, 2.4, 4.6, 'sail', { depth: 0.6 });
      for (let k = 0; k < 4; k++) { const arm = new THREE.Group(); arm.rotation.z = k * Math.PI / 2; const m = makeCard(sailPiece[0], { paint: sailPiece[1], paper: H.paper, thickness: 0.05, edgeWidth: 0.03, pxPerUnit: 40, seed: 520 + k, folds: [], contact: null, back: 'mirror' }); m.position.z = k * 0.012; arm.add(m); sails.add(arm); }
      const hub = makeCard(P2.shape.radial(R, { rx: 0.42, ry: 0.42, lobes: 6, depth: 0.05 }), { paint: (P) => P.fill(C.woodDeep), paper: H.paper, thickness: 0.06, edgeWidth: 0.02, pxPerUnit: 60, seed: 530, folds: [], contact: null }); hub.position.z = 0.08; sails.add(hub);
      node.userData.follow = (p) => { tower.userData.follow(p); sails.visible = p > 0.6; };
      H.popup(null, null, { node, height: 9, x: M0[0], z: M0[1], yaw: 0.25, sway: 0 });
    }
    // the far hills close the top of the low shots
    H.stack(-6, -36, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 70); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.55 });
    H.stack(34, -33, [1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 50); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 3 }; }), { yaw: -0.15, res: 0.55 });
  });

  // ---- the field: sprouts, the wheat, the sheaves --------------------------------------------------------------------
  const wheatAt = [];                                          // [x, z, row, i] of every clump, front row last
  for (const [ri, z] of FIELD.rows.entries()) for (let x = FIELD.x0 + 0.8; x <= FIELD.x1 - 0.6; x += FIELD.step) wheatAt.push([x + (ri % 2) * 0.4 + rr(-0.12, 0.12), z + rr(-0.1, 0.1), ri]);
  const wheatPrints = [0, 1, 2, 3].map(() => K.wheat()), sproutPrints = [0, 1].map(() => K.sprout());
  const wheatMats = wheatPrints.map(([pts, paint]) => ({ pts, mat: H.printed(pts, paint, { res: 1.3 }) }));
  const sproutMats = sproutPrints.map(([pts, paint]) => ({ pts, mat: H.printed(pts, paint, { res: 1.6 }) }));
  const wheat = [], sprouts = [];
  stage.build('sprouts', () => { EDGE = 0.025; wheatAt.forEach(([x, z], i) => { const s = sproutMats[i % 2]; sprouts.push(H.popup(s.pts, null, { x: x + 0.15, z, materials: s.mat, sway: 0.4, edge: EDGE, scale: rr(0.8, 1.05) })); }); });
  stage.build('wheat', () => { EDGE = 0.025; wheatAt.forEach(([x, z, ri], i) => { const w = wheatMats[i % 4]; const h = H.popup(w.pts, null, { x, z, materials: w.mat, sway: 0.55, edge: EDGE, scale: rr(0.9, 1.08) }); h.row = ri; h.wx = x; wheat.push(h); }); });
  const sheafSpots = [[-12.1, 4.7], [-13.5, 4.9], [-14.9, 4.7], [-16.3, 4.9]];                 // on the cut field, in front of its first row
  const sheafPr = K.sheaf(), sheafMat = H.printed(sheafPr[0], sheafPr[1], { res: 1.4 });
  const sheaves = [];
  stage.build('sheaves', () => { EDGE = 0.025; sheafSpots.forEach(([x, z], i) => sheaves.push(H.popup(sheafPr[0], null, { x, z, materials: sheafMat, sway: 0.2, edge: EDGE, yaw: rr(-0.25, 0.25), scale: 0.9 }))); });

  // ---- the kitchen: a room set (floor, back wall with the window onto the yard, side wall, oven, table) ---------------
  let ovenGlow = null, kitchenSet = null;
  stage.build('kitchen', () => {
    EDGE = 0.03;
    const W = KIT.x1 - KIT.x0, D = KIT.z1 - KIT.z0, WH = KIT.wallH, [wx0, wx1, wy0, wy1] = KIT.win, cx = (KIT.x0 + KIT.x1) / 2;
    const backPaint = (P) => {
      const { box } = P; P.gradient(P2.shade('#f1dcb4', -0.03), P2.shade('#f1dcb4', 0.04), 0);
      P.layer((g) => { D2.rect(g, box.x0, box.y0, box.w, 0.9); }, '#d9b98c', { depth: 0.4 });                                   // the wainscot
      P.layer((g) => { for (let x = box.x0 + 0.3; x < box.x1; x += 0.9) D2.rect(g, x, box.y0 + 3.15, 0.5, 0.12, 0.04); }, C.woodLit, { depth: 0.4 });
      P.layer((g) => { D2.rect(g, box.x0 + 0.4, 3.0, 1.9, 0.14, 0.04); D2.rect(g, box.x1 - 2.6, 3.0, 2.2, 0.14, 0.04); }, C.wood, { depth: 0.5 });   // shelves
      P.layer((g) => { for (const [x, w, h] of [[0.6, 0.4, 0.55], [1.15, 0.36, 0.42], [1.65, 0.44, 0.6]]) D2.rect(g, box.x0 + x, 3.14, w, h, 0.1); for (const x of [-2.3, -1.6, -0.9]) D2.ell(g, box.x1 + x, 3.5, 0.3, 0.3); }, C.blue, { depth: 0.5 });   // jars and plates
      P.layer((g) => { const x0 = wx0 - KIT.x0 + box.x0, x1 = wx1 - KIT.x0 + box.x0; D2.rect(g, x0 - 0.2, wy0 - 0.25, x1 - x0 + 0.4, 0.22, 0.05); }, C.woodLit, { depth: 0.5 });   // the sill
      P.innerShade('#5a3a18', { alpha: 0.2, blurPx: 12 });
    };
    const hole = [[wx0 - cx, wy0], [wx1 - cx, wy0], [wx1 - cx, wy1 - 0.3], [(wx0 + wx1) / 2 - cx + 1.2, wy1 - 0.05], [(wx0 + wx1) / 2 - cx, wy1], [(wx0 + wx1) / 2 - cx - 1.2, wy1 - 0.05], [wx0 - cx, wy1 - 0.3]];
    const back = makeCard(P2.shape.rect(W, WH), { paint: backPaint, paper: H.paper, thickness: 0.07, edgeWidth: EDGE, pxPerUnit: 40, seed: 801, holes: [hole], back: (P) => { wallPaint(C.wall, C.wallDeep, { stones: true })(P); } });
    const backNode = new THREE.Group(); backNode.add(back);
    H.popup(null, null, { node: backNode, height: WH, x: cx, z: KIT.z0, yaw: 0, sway: 0, order: 0 });
    const side = makeCard(P2.shape.rect(D, WH), { paint: (P) => { backPaint(P); }, paper: H.paper, thickness: 0.07, edgeWidth: EDGE, pxPerUnit: 30, seed: 802, back: (P) => wallPaint(C.wall, C.wallDeep, { stones: true })(P) });
    const sideNode = new THREE.Group(); side.position.x = 0; sideNode.add(side);
    H.popup(null, null, { node: sideNode, height: WH, x: KIT.x1, z: (KIT.z0 + KIT.z1) / 2, yaw: -Math.PI / 2, sway: 0, order: 0.2 });
    // the oven: a solid brick box with an arched mouth; a warm card glows inside when it bakes
    const ov = prismFold([[-1.15, 0.8], [1.15, 0.8], [1.15, -0.8], [-1.15, -0.8]], { h: 2.3, roof: 'flat', paper: H.paper, seed: 820, thickness: 0.07, edgeWidth: EDGE, center: true, print: { pxPerUnit: 44, effects: 1 },
      paints: { wall: (P) => { P.fill(C.brick); P.layer((g) => { for (let y = P.box.y0, k = 0; y < P.box.y1; y += 0.3, k++) for (let x = P.box.x0 - (k % 2) * 0.25; x < P.box.x1; x += 0.5) D2.rect(g, x + 0.03, y + 0.03, 0.44, 0.24, 0.05); }, C.brickDeep, { depth: 0.3 }); P.innerShade('#3a1408', { alpha: 0.25, blurPx: 9 }); }, roof: (P) => { P.fill(C.stoneDeep); } },
      holes: { 0: [[[0.55, 0.55], [1.75, 0.55], [1.75, 1.25], [1.15, 1.65], [0.55, 1.25]]] } });
    const ovNode = new THREE.Group(); ovNode.add(ov);
    const glowPts = P2.shape.rect(1.3, 1.2);
    ovenGlow = makeCard(glowPts, { paint: (P) => { P.gradient('#a8401c', '#ffb347', 0.6); P.layer((g) => { for (let i = 0; i < 5; i++) P2.fillLeaf(g, -0.4 + i * 0.2, P.box.y0 + 0.05, 0.5, Math.PI / 2, 0.5); }, '#ffd27a', { depth: 0.3 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: 40, seed: 830, folds: [], contact: null, back: false, glow: 1.6 });
    ovenGlow.position.set(0, 0.5, 0.15); ovNode.add(ovenGlow);
    H.popup(null, null, { node: ovNode, height: 2.3, x: KIT.x1 - 1.6, z: KIT.z0 + 1.15, yaw: 0, sway: 0, order: 0.4 });
    // the table: a solid box with a cloth printed over it
    const tb = prismFold([[-1.7, 0.85], [1.7, 0.85], [1.7, -0.85], [-1.7, -0.85]], { h: 1.0, roof: 'flat', paper: H.paper, seed: 840, thickness: 0.07, edgeWidth: EDGE, center: true, print: { pxPerUnit: 44, effects: 1 },
      paints: { wall: (P) => { P.fill(C.woodLit); P.layer((g) => { D2.rect(g, P.box.x0, P.box.y1 - 0.45, P.box.w, 0.45); }, C.cream, { depth: 0.5 }); P.layer((g) => { for (let x = P.box.x0; x < P.box.x1; x += 0.5) D2.rect(g, x, P.box.y1 - 0.45, 0.25, 0.45); }, C.coral, { depth: 0.3 }); P.innerShade('#4a2a10', { alpha: 0.22, blurPx: 8 }); },
        roof: (P) => { P.fill(C.cream); P.layer((g) => { for (let x = P.box.x0; x < P.box.x1; x += 0.5) D2.rect(g, x, P.box.y0, 0.25, P.box.h); }, C.coral, { depth: 0.25 }); P.layer((g) => { for (let y = P.box.y0; y < P.box.y1; y += 0.5) D2.rect(g, P.box.x0, y, P.box.w, 0.25); }, P2.rgba(C.coral, 0.6), { depth: 0.2 }); } } });
    const tbNode = new THREE.Group(); tbNode.add(tb);
    H.popup(null, null, { node: tbNode, height: 1.0, x: 29.4, z: 0.4, yaw: 0, sway: 0, order: 0.8 });
    kitchenSet = { table: [29.4, 1.0, 0.4], oven: [KIT.x1 - 1.6, 0, KIT.z0 + 1.15] };
  });
  stage.sets.kitchen.floor = floor;

  return { C, K, PATH, PATH2, wheat, sprouts, sheaves, sheafSpots, wheatAt, ovenGlow: () => ovenGlow, sails: () => sails, kitchen: () => kitchenSet, floor, free, put, PATCH_Y };
}
