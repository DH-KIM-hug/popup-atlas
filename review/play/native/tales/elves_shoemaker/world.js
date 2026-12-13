// 구두장이와 요정 / the world: one printed snow page holding two sets.
//   'village'  a little snowy village (left of the page): the shoe shop and its neighbours as solid folded houses,
//              snowy firs, drifts, lamp posts, a trodden street. R01 opens here; R12 ends here (the couple at the window).
//   'shop'     the shoe shop's room (centre of the page), a three-walled set seen from its open front: a wooden floor,
//              plaster walls with a window and a door cut through, the work table, a chair and a long bench, the shoe
//              shelf, the clock, the coat on its peg rail (the couple hide behind it), the bed in the corner.
// Every piece is drawn here; nothing comes from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, boxFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';
import { propKit, W } from './props.js';

export const C = {
  snow: '#e3e8ec', wash: '#d9e0e6', washDeep: '#ccd5dd', washPale: '#eef1f3', street: '#d6d0c6', streetDeep: '#c4bcb0',
  plaster: '#efe2c6', plasterDeep: '#dccaa6', beam: '#8a5a34', floor: '#c08a58', floorDeep: '#a87648',
  fir: '#4f7a5a', firDeep: '#3d6449', firLit: '#6a9470', roofRed: '#b4553f', roofBrown: '#8a5a40', roofBlue: '#5a6e8c',
  wallA: '#efe0c0', wallB: '#e8c9a0', wallC: '#d9dfe6', timber: '#7a5236', ink: '#3a2414', glass: '#3b4a6a', warm: '#ffcf7a',
};
export const VIL = [-52, -6];        // the village's centre (the shop house's front, middle)
export const SHOP_TOP = 1.3;         // the work table's top

export function buildWorld(H, stage) {
  const R = P2.rng(9191), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const PK = propKit(H);
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#2a2a3a', gap = '#3a4450', lip = 0.6, lipColor = '#f4f6f6' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  let EDGE = 0.05;

  // ---- the page: snow, washes, a trodden street in the village ----------------------------------------------------------
  const STREET = P2.pathLine([[VIL[0] - 30, VIL[1] + 6.5], [VIL[0] - 12, VIL[1] + 5.5], [VIL[0], VIL[1] + 5.0], [VIL[0] + 12, VIL[1] + 5.8], [VIL[0] + 30, VIL[1] + 7.0]], { step: 0.6 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    torn(bandOf(STREET.pts, () => 2.4), P2.rgba(C.street, 0.85));
    line(STREET.pts, 0.5, P2.rgba('#ffffff', 0.35));
    for (let k = 0; k < 2200; k++) {                                     // sparkle and grit in the snow
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba('#b8c4d0', 0.5) : P2.rgba('#ffffff', 0.8);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { g.strokeStyle = P2.rgba('#aebccb', 0.5); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 3, y); g.quadraticCurveTo(x, y - 2, x + 4, y); g.stroke(); }, { n: 5000, inside: 0.5, outside: 0.05 });
  }, { ppu: 24, seed: 41 });
  const flat = (poly, paint, ppu, name, y = 0.04) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };

  // ---- pieces --------------------------------------------------------------------------------------------------------------
  const K = {
    fir({ h = rr(4.5, 6.5) } = {}) {
      const w = h * 0.62;
      return piece((g, ink) => {
        g.fillStyle = ink(C.timber); D2.rect(g, -0.22, -0.1, 0.44, h * 0.2);
        for (let i = 0; i < 4; i++) {
          const y0 = h * (0.12 + i * 0.2), ww = w * (1 - i * 0.2) / 2, top = y0 + h * 0.32;
          g.fillStyle = ink(i % 2 ? C.fir : C.firDeep); blob(g, [[-ww, y0], [ww, y0], [ww * 0.25, top - h * 0.1], [0, top], [-ww * 0.25, top - h * 0.1]], 0.4);
          g.fillStyle = ink('#f6f8f8'); blob(g, [[-ww * 0.95, y0 + 0.05], [-ww * 0.4, y0 + 0.28], [0, y0 + 0.12], [ww * 0.45, y0 + 0.3], [ww * 0.95, y0 + 0.05], [0, y0 - 0.05]], 0.6);   // snow on the tier
        }
      }, w + 0.6, h * 1.05 + 0.3, 'fir', { depth: 0.8, gap: C.firDeep });
    },
    drift({ w = rr(2.4, 4.2) } = {}) { const h = w * rr(0.28, 0.4); return [P2.shape.mound(R, { w, h, lobes: 3, depth: 0.12 }), (P) => { P.gradient('#dfe5ea', '#f8f9f9', 0.6); P.marks('dot', { color: '#ffffff', alpha: 0.7, size: 0.04, density: 0.25 }); P.innerShade('#5a6a80', { alpha: 0.2, blurPx: 9 }); }]; },
    lamp() { return piece((g, ink) => { g.fillStyle = ink('#3a3a44'); D2.rect(g, -0.16, -0.1, 0.32, 4.2); D2.rect(g, -0.45, 4.1, 0.9, 0.18); g.fillStyle = ink('#2e2e36'); blob(g, [[-0.42, 4.25], [0.42, 4.25], [0.3, 5.1], [-0.3, 5.1]]); g.fillStyle = ink(C.warm); blob(g, [[-0.3, 4.35], [0.3, 4.35], [0.22, 4.95], [-0.22, 4.95]]); g.fillStyle = ink('#2e2e36'); blob(g, [[-0.5, 5.05], [0.5, 5.05], [0, 5.55]]); }, 1.4, 5.8, 'lamp post', { depth: 0.7 }); },
    fence({ w = 4 } = {}) { return piece((g, ink) => { g.fillStyle = ink(C.timber); for (let x = -w / 2; x <= w / 2 + 1e-6; x += w / 5) blob(g, [[x - 0.14, -0.1], [x + 0.14, -0.1], [x + 0.14, 1.1], [x, 1.3], [x - 0.14, 1.1]]); D2.rect(g, -w / 2, 0.35, w, 0.18); D2.rect(g, -w / 2, 0.8, w, 0.18); g.fillStyle = ink('#f6f8f8'); for (let x = -w / 2; x <= w / 2 + 1e-6; x += w / 5) D2.ell(g, x, 1.2, 0.2, 0.1); }, w + 0.6, 1.5, 'fence', { depth: 0.6 }); },
    hill(k, w = 60) { const col = ['#c9d2db', '#d3dbe2', '#dde3e8', '#e6eaee'][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 7 - k * 1.4, bumps: 2 + k }), (P) => { const { box, r } = P; P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.05), 0); P.layer((g) => { for (let i = 0; i < 18; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.2 + r() * 0.45) * box.h; blob(g, [[x - 0.7, y], [x + 0.7, y], [x, y + 1.9]]); } }, '#7f9a88', { depth: 0.5 }); P.innerShade('#4a5a70', { alpha: 0.2, blurPx: 10 }); }]; },
  };
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.1, edge: EDGE, ...o }); };

  // a solid folded house: boxFold + a back wall (shown once it stands) + a chimney; windows printed, the shop's display
  // window cut through (lit from inside)
  const houses = [];
  const house = ({ x, z, w = 6, d = 5, wallH = 4.4, roofH = 2.6, wall = C.wallA, roof = C.roofRed, yaw = 0, shop = false, seed = 1 }) => {
    const winHole = shop ? [[0.6, 1.5], [3.4, 1.5], [3.4, 4.2], [0.6, 4.2]] : null;
    const front = (P) => {
      const { box } = P;
      P.gradient(P2.shade(wall, -0.05), P2.shade(wall, 0.04), 0.2);
      P.layer((g) => { g.fillRect(box.x0, box.y0, box.w, 0.25); g.fillRect(box.x0, box.y0 + box.h - 0.25, box.w, 0.25); g.fillRect(box.x0, box.y0, 0.25, box.h); g.fillRect(box.x0 + box.w - 0.25, box.y0, 0.25, box.h); }, C.timber, { depth: 0.4 });
      const doorX = shop ? -2.4 : -0.6;
      P.layer((g) => D2.rect(g, doorX, 0.0, 1.5, 3.0, 0.5), P2.shade(C.timber, 0.1), { depth: 0.6 });
      P.layer((g) => D2.ell(g, doorX + 1.2, 1.5, 0.08, 0.08), W.brass, { depth: 0.2 });
      if (!shop) for (const wx of [-w / 2 + 0.7, w / 2 - 1.9]) if (Math.abs(wx - doorX) > 1.4) { P.layer((g) => D2.rect(g, wx, 1.9, 1.2, 1.3, 0.1), C.timber, { depth: 0.5 }); P.layer((g) => D2.rect(g, wx + 0.12, 2.0, 0.96, 1.08, 0.06), C.glass, { depth: 0.3 }); P.layer((g) => { g.fillRect(wx + 0.55, 2.0, 0.1, 1.08); g.fillRect(wx + 0.12, 2.5, 0.96, 0.1); }, C.timber, { depth: 0.2 }); }
      if (shop) { P.layer((g) => { D2.rect(g, 0.35, 1.25, 3.3, 0.3); D2.rect(g, 0.35, 4.15, 3.3, 0.3); }, C.timber, { depth: 0.5 }); P.layer((g) => D2.rect(g, -1.6, 4.55, 4.2, 0.75, 0.15), '#6a3f28', { depth: 0.6 }); P.layer((g) => { blob(g, [[-0.4, 4.7], [0.3, 4.7], [0.4, 4.85], [0.1, 4.95], [-0.05, 5.2], [-0.35, 5.2]]); }, W.brass, { depth: 0.3 }); }
    };
    const gable = (P) => { P.gradient(P2.shade(wall, -0.1), P2.shade(wall, 0.0), 0.3); P.layer((g) => { const { box } = P; g.fillRect(box.x0, box.y0, box.w, 0.22); }, C.timber, { depth: 0.3 }); };
    const roofP = (P) => { const { box, r } = P; P.gradient(P2.shade(roof, -0.06), P2.shade(roof, 0.05), 0.5); P.layer((g) => { for (let y = box.y0 + 0.3; y < box.y1; y += 0.5) for (let x = box.x0 + (Math.round(y * 2) % 2) * 0.3; x < box.x1; x += 0.6) D2.ell(g, x, y, 0.28, 0.2); }, P2.shade(roof, -0.12), { depth: 0.3 }); P.layer((g) => blob(g, [[box.x0, box.y1 - 0.2], [box.x1, box.y1 - 0.2], [box.x1, box.y0 + box.h * 0.45], [box.x0 + box.w * 0.7, box.y0 + box.h * 0.38], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.5], [box.x0, box.y0 + box.h * 0.4]], 0.4), '#f6f8f8', { depth: 0.8 }); };
    const node = boxFold({ w, d, wallH, roofH, overhang: 0.35, paper: H.paper, seed: seed * 37, thickness: 0.08, edgeWidth: EDGE, paints: { front, gable, roof: roofP }, holes: shop ? { front: [winHole.map(([a, b]) => [a - 0, b])] } : {}, print: H.cardOpts(x, z, 1, null, 1.2) });
    const back = makeCard([[-w / 2, 0], [w / 2, 0], [w / 2, wallH], [-w / 2, wallH]], { paint: gable, paper: H.paper, thickness: 0.08, edgeWidth: 0, pxPerUnit: 20, seed: seed * 41, back: 'kraft', folds: [] });
    back.position.z = -d; back.rotation.y = Math.PI; node.add(back);
    let glow = null;
    if (shop) {   // the room inside the display window: a warm back wall with shelves of shoes, lit at night and on Christmas morning
      glow = makeCard([[-w / 2 + 0.2, 0], [w / 2 - 0.2, 0], [w / 2 - 0.2, wallH - 0.1], [-w / 2 + 0.2, wallH - 0.1]], { paint: (P) => { const { box } = P; P.fill('#e8c48a'); P.layer((g) => { for (const y of [1.6, 2.7, 3.8]) g.fillRect(box.x0, y, box.w, 0.14); }, W.woodDeep, { depth: 0.4 }); P.layer((g) => { for (const y of [1.74, 2.84]) for (let x = box.x0 + 0.4; x < box.x1 - 0.4; x += 0.7) blob(g, [[x - 0.25, y], [x + 0.25, y], [x + 0.25, y + 0.14], [x, y + 0.2], [x - 0.15, y + 0.34], [x - 0.25, y + 0.34]]); }, W.leather, { depth: 0.4 }); P.glow((g) => { g.fillStyle = '#ffd890'; g.fillRect(box.x0, box.y0, box.w, box.h); }); }, paper: H.paper, thickness: 0.06, edgeWidth: 0, pxPerUnit: 26, seed: 999, back: 'kraft', folds: [], glowColor: '#ffb860' });
      glow.position.z = -d + 0.25; node.add(glow);
    }
    const chim = makeCard([[-0.35, 0], [0.35, 0], [0.35, 1.6], [-0.35, 1.6]], { paint: (P) => { P.fill('#9a6a52'); P.layer((g) => { const { box } = P; g.fillRect(box.x0 - 0.1, box.y1 - 0.25, box.w + 0.2, 0.25); }, '#f6f8f8', { depth: 0.5 }); }, paper: H.paper, thickness: 0.08, edgeWidth: 0.03, pxPerUnit: 30, seed: seed * 43, back: 'kraft', folds: ['bottom'] });
    chim.position.set(w * 0.25, 0.0, -0.3); node.userData.ridge.add(chim);
    const f0 = node.userData.follow;
    node.userData.follow = (p) => { f0(p); back.visible = p > 0.97; if (glow) glow.visible = p > 0.97; };
    const h = H.popup(null, null, { node, height: wallH + roofH, x, z, yaw, level: true, sway: 0 });
    houses.push({ h, node, x, z, w, d, wallH, glow });
    return { h, node, glow };
  };

  // ---- the village -----------------------------------------------------------------------------------------------------------
  let shopHouse = null;
  stage.build('village', () => {
    EDGE = 0.05;
    shopHouse = house({ x: VIL[0], z: VIL[1], w: 8, d: 6, wallH: 5.4, roofH: 3.0, wall: C.wallB, roof: C.roofRed, shop: true, seed: 3 });
    house({ x: VIL[0] - 11, z: VIL[1] - 2.5, w: 6.4, d: 5, wallH: 4.6, roofH: 2.8, wall: C.wallA, roof: C.roofBlue, seed: 5 });
    house({ x: VIL[0] + 10.5, z: VIL[1] - 3, w: 6.0, d: 5, wallH: 4.2, roofH: 2.6, wall: C.wallC, roof: C.roofBrown, seed: 7 });
    house({ x: VIL[0] - 6, z: VIL[1] - 14, w: 6.0, d: 5, wallH: 4.0, roofH: 2.6, wall: C.wallC, roof: C.roofRed, seed: 9 });
    house({ x: VIL[0] + 6, z: VIL[1] - 15, w: 6.6, d: 5, wallH: 4.4, roofH: 2.8, wall: C.wallA, roof: C.roofBrown, seed: 11 });
    house({ x: VIL[0] - 20, z: VIL[1] - 9, w: 5.6, d: 4.6, wallH: 4.0, roofH: 2.4, wall: C.wallB, roof: C.roofBrown, seed: 13 });
    house({ x: VIL[0] + 19, z: VIL[1] - 10, w: 5.8, d: 4.6, wallH: 4.2, roofH: 2.5, wall: C.wallA, roof: C.roofBlue, seed: 15 });
    for (const [dx, dz, s] of [[-5.6, -1.0, 1.0], [5.4, 0.6, 0.9], [-15.5, 1.5, 1.1], [15.5, 2.0, 1.0], [-1.5, -8.5, 1.2], [1.8, -9.5, 1.0], [-13, -7, 1.1], [13.5, -7.5, 1.15], [-25, -2, 1.2], [24, -3, 1.2], [-9, 12, 0.8], [9, 13, 0.85], [-19, 11, 1.0], [20, 12, 1.0], [0, -22, 1.3], [-14, -20, 1.2], [14, -21, 1.3], [-27, -14, 1.2], [27, -15, 1.2]])
      put('fir', VIL[0] + dx, VIL[1] + dz, { cross: true, scale: s, sway: 0.08, res: 0.9 });
    for (const [dx, dz] of [[-3, 9.5], [4, 10], [-12, 9], [12, 9.8], [-20, 6], [21, 6.5], [-7, 3.2], [7.8, 3.6], [-26, 9], [26, 9]]) put('drift', VIL[0] + dx, VIL[1] + dz, { sway: 0, res: 0.8 });
    for (const dx of [-8.5, 8.5]) put('lamp', VIL[0] + dx, VIL[1] + 3.4, { cross: true, sway: 0, yaw: 0.3 });
    put('fence', VIL[0] - 15, VIL[1] + 3.0, { sway: 0 }); put('fence', VIL[0] + 15, VIL[1] + 2.6, { sway: 0 });
    H.stack(VIL[0], VIL[1] - 30, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 70); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 5 }; }), { yaw: 0, res: 0.6 });
  });

  // ---- the shop's room ---------------------------------------------------------------------------------------------------------
  const ROOM = { x0: -10, x1: 10, z0: -5, z1: 4.6, h: 7.4 };
  const boards = (P) => { const { box, r } = P; P.gradient(P2.shade(C.floor, -0.04), P2.shade(C.floor, 0.04), 0.4); P.layer((g) => { for (let x = box.x0; x < box.x1; x += 1.1) g.fillRect(x, box.y0, 0.05, box.h); }, C.floorDeep, { depth: 0.2 }); P.layer((g) => { for (let k = 0; k < 40; k++) D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.05, 0.05); }, P2.shade(C.floor, -0.2), { depth: 0.1 }); P.innerShade('#4a2a10', { alpha: 0.16, blurPx: 12 }); };
  const wallPaint = (w, { win = null } = {}) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(C.plaster, -0.04), P2.shade(C.plaster, 0.04), 0.2);
    P.layer((g) => g.fillRect(box.x0, box.y0, box.w, 1.6), P2.shade(W.wood, -0.05), { depth: 0.5 });                    // the wainscot
    P.layer((g) => { for (let x = box.x0 + 0.6; x < box.x1; x += 1.2) g.fillRect(x, box.y0, 0.05, 1.55); }, W.woodDeep, { depth: 0.1 });
    P.layer((g) => g.fillRect(box.x0, box.y0 + box.h - 0.45, box.w, 0.45), C.beam, { depth: 0.6 });                    // the beam
    P.layer((g) => { for (let x = box.x0 + 2; x < box.x1 - 1; x += 4.2) g.fillRect(x, box.y0 + 1.6, 0.35, box.h - 2.05); }, P2.shade(C.beam, 0.1), { depth: 0.5 });   // posts
    if (win) P.layer((g) => { const [x0, y0, x1, y1] = win; D2.rect(g, x0 - 0.25, y0 - 0.3, x1 - x0 + 0.5, y1 - y0 + 0.55, 0.08); }, C.timber, { depth: 0.7 });
    P.innerShade('#4a3018', { alpha: 0.2, blurPx: 14 });
  };
  let props = {};
  stage.build('shop', () => {
    EDGE = 0.025;
    flat([[ROOM.x0, ROOM.z0], [ROOM.x1, ROOM.z0], [ROOM.x1, ROOM.z1], [ROOM.x0, ROOM.z1]], boards, 30, 'floor');
    // the back wall: the window cut through (x 0..3, y 2.6..5.4 in world terms)
    const WIN = [0.0, 2.6, 3.0, 5.4];
    const backPts = [[-10.2, 0], [10.2, 0], [10.2, ROOM.h], [-10.2, ROOM.h]];
    const winHole = [[WIN[0], WIN[1]], [WIN[2], WIN[1]], [WIN[2], WIN[3]], [WIN[0], WIN[3]]];
    H.popup(backPts, wallPaint(20.4, { win: WIN }), { x: 0, z: ROOM.z0, yaw: 0, holes: [winHole], edge: EDGE, level: true, sway: 0, res: 1.1 });
    // the window's cross bars and sill (a card just inside the hole's frame) and the snowy view behind it
    H.popup([[WIN[0] - 0.3, WIN[1] - 0.35], [WIN[2] + 0.3, WIN[1] - 0.35], [WIN[2] + 0.3, WIN[1] - 0.05], [WIN[0] - 0.3, WIN[1] - 0.05]], (P) => { P.fill(C.timber); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 4 }); }, { x: 0, z: ROOM.z0 + 0.12, yaw: 0, level: true, sway: 0, edge: EDGE });
    const viewPts = [[-1.2, 0], [4.2, 0], [4.2, 6.2], [-1.2, 6.2]];
    H.popup(viewPts, (P) => { const { box, r } = P; P.gradient('#7d8fb0', '#c7d2e2', 0.0); P.layer((g) => { blob(g, [[box.x0, 2.0], [box.x0 + 1.5, 3.2], [box.x0 + 3.2, 2.6], [box.x1, 3.6], [box.x1, box.y0], [box.x0, box.y0]]); }, '#eef2f5', { depth: 0.6 }); P.layer((g) => { for (const x of [0.2, 2.6]) blob(g, [[x - 0.8, 2.6], [x + 0.8, 2.6], [x, 4.6]]); }, C.firDeep, { depth: 0.6 }); P.layer((g) => { for (let k = 0; k < 40; k++) D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.06, 0.06); }, '#ffffff', { depth: 0.2 }); }, { x: 0, z: ROOM.z0 - 1.0, yaw: 0, level: true, sway: 0, edge: EDGE });
    // the left wall with the door cut through (the door's opening runs z -1.2 .. 1.2)
    const sideW = ROOM.z1 - ROOM.z0 + 0.3;
    H.popup([[-sideW / 2, 0], [sideW / 2, 0], [sideW / 2, ROOM.h * 0.8], [-sideW / 2, ROOM.h * 0.8]], wallPaint(sideW, { win: [-1.2 + (ROOM.z0 + ROOM.z1) / 2, 0.0, 1.2 + (ROOM.z0 + ROOM.z1) / 2, 4.6] }), { x: ROOM.x0, z: (ROOM.z0 + ROOM.z1) / 2, yaw: Math.PI / 2, holes: [[[-1.2 + (ROOM.z0 + ROOM.z1) / 2, 0.15], [1.2 + (ROOM.z0 + ROOM.z1) / 2, 0.15], [1.2 + (ROOM.z0 + ROOM.z1) / 2, 4.6], [-1.2 + (ROOM.z0 + ROOM.z1) / 2, 4.6]]], edge: EDGE, level: true, sway: 0, res: 1.0 });
    H.popup([[-sideW / 2, 0], [sideW / 2, 0], [sideW / 2, ROOM.h * 0.8], [-sideW / 2, ROOM.h * 0.8]], wallPaint(sideW), { x: ROOM.x1, z: (ROOM.z0 + ROOM.z1) / 2, yaw: -Math.PI / 2, edge: EDGE, level: true, sway: 0, res: 1.0 });
    // furniture, each on its own hinge (it rises with the room)
    const node = (grp, x, z, h, yaw = 0) => H.popup(null, null, { node: grp, height: h, x, z, yaw, level: true, sway: 0 });
    props.table = PK.table({ h: SHOP_TOP }); node(props.table, -0.4, -1.2, SHOP_TOP);
    props.chair = PK.chair({}); node(props.chair, 3.8, 1.5, 2.6, -0.3);
    props.bench = PK.bench({}); node(props.bench, -5.0, 1.6, 1.0);
    props.shelf = PK.shelf({}); node(props.shelf, -6.5, ROOM.z0 + 0.55, 4.2);
    props.clock = PK.clock(); node(props.clock, -2.7, ROOM.z0 + 0.12, 2.3); props.clock.position.y = 3.7;
    props.coat = PK.coat({}); node(props.coat, 4.6, ROOM.z0 + 1.35, 5.6);
    // the bed in the right corner: a headboard, a mattress and a quilt
    const bed = new THREE.Group(), pc = PK.K;
    pc.card([[[-1.1, 0], [1.1, 0], [1.1, 2.0], [0, 2.4], [-1.1, 2.0]], (P) => { P.gradient(W.wood, W.woodLit, 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 6 }); }], { parent: bed, z: -1.75, name: 'bed head' });
    pc.card([[[-1.1, -1.75], [1.1, -1.75], [1.1, 1.75], [-1.1, 1.75]], (P) => { P.fill('#f4ecdc'); P.layer((g) => { const { box } = P; g.fillRect(box.x0, box.y0, box.w, box.h * 0.7); }, '#c8604e', { depth: 0.5 }); P.layer((g) => { const { box } = P; for (let x = box.x0 + 0.3; x < box.x1; x += 0.6) for (let y = box.y0 + 0.3; y < box.y0 + box.h * 0.7; y += 0.6) D2.ell(g, x, y, 0.1, 0.1); }, '#f4ecdc', { depth: 0.2 }); }], { parent: bed, rx: -Math.PI / 2, y: 0.9, name: 'bed quilt' });
    pc.card([[[-1.1, 0], [1.1, 0], [1.1, 0.9], [-1.1, 0.9]], (P) => { P.gradient(W.woodDeep, W.wood, 0); }], { parent: bed, z: 1.75, name: 'bed foot' });
    for (const sd of [-1, 1]) pc.card([[[-1.75, 0], [1.75, 0], [1.75, 0.9], [-1.75, 0.9]], (P) => { P.gradient(W.woodDeep, W.wood, 0); }], { parent: bed, x: sd * 1.1, ry: Math.PI / 2, name: 'bed side' });
    props.bed = bed; node(bed, 8.0, -2.4, 2.4);
  });
  // small props: not on hinges (they appear when the story reaches them); placed by the staging
  props.leather = PK.leather({ s: 0.9 }); props.cut1 = PK.leather({ cut: true, n: 1, s: 0.8 }); props.cut2 = PK.leather({ cut: true, n: 2, s: 0.8 });
  props.pair1 = PK.pair({ size: 0.75 }); props.pair2 = PK.pair({ size: 0.75, col: '#6a4430' }); props.pair3 = PK.pair({ size: 0.75, col: '#3a3a44' });
  props.pairHand = PK.pair({ size: 0.75 });
  props.candle = PK.candle({}); props.coins = PK.coins({});
  props.clothes = PK.clothes({ s: 0.9 }); props.tiny1 = PK.pair({ size: 0.3, col: W.leatherLit }); props.tiny2 = PK.pair({ size: 0.3, col: W.leather });
  props.hammer = PK.hammer({ s: 1 }); props.hammerA = PK.hammer({ s: 0.45 }); props.hammerB = PK.hammer({ s: 0.45 }); props.knit = PK.knitting();
  props.shelfShoes = new THREE.Group();
  { const sh = props.shelf, x0 = -6.5, z0 = ROOM.z0 + 0.55; for (const [i, y] of sh.userData.boards.entries()) for (let k = 0; k < 4; k++) { const p = PK.pair({ size: 0.62, col: pick([W.leather, '#6a4430', '#3a3a44', '#8a3a30', W.leatherLit]) }); p.position.set(x0 - 1.6 + k * 1.05, y + 0.01, z0 + 0.05); p.rotation.y = (k % 2 ? 0.15 : -0.15); p.userData.mixed = (i + k) % 3 === 1; props.shelfShoes.add(p); } }
  for (const k of ['leather', 'cut1', 'cut2', 'pair1', 'pair2', 'pair3', 'pairHand', 'candle', 'coins', 'clothes', 'tiny1', 'tiny2', 'hammer', 'hammerA', 'hammerB', 'knit', 'shelfShoes']) { props[k].visible = false; H.scene.add(props[k]); }
  H.glowing(props.candle);
  return { C, K, props, ROOM, shopHouse, houses, VIL };
}
