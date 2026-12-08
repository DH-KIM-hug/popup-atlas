// 나의 빨간 자동차 / the world: one printed page holding the whole tale, left to right. 이현's room (a wooden floor, a
// corner of wallpapered wall, the bed, the toy shelf, blue blocks and a yellow duck), the garden outside (lawn, picket
// fence, flowers, bushes), the gate of the toy world, the toy road running right through a toy town (block houses, the
// house that catches fire, the toy hospital, lollipop trees, cones, hills) to the playground (slide, swing, sandpit).
// The child's places are at the child's scale; the toy world at the cars' (a block house is twice a car's height).
//   sets    room (R01, R_bed), garage (R_bed), yard (R02-R03), gate (R03 on), town (R04-R09), playground (R10)
//   ground  the printed page; on it, flat layers: the wooden floor and its rug, the lawn, the road
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#e6e0c6', wash: '#dcd6b6', washPale: '#efeada', lawn: '#b9c98a', lawnDeep: '#9fb571', lawnPale: '#cfdaa4',
  road: '#8e98ab', roadDeep: '#7a8498', dash: '#f6eed2', curb: '#d9d2bc',
  wood: '#d6ae7c', woodDeep: '#bf9364', woodPale: '#e4c294', wall: '#f1e4c8', wallDeep: '#e2d0ac', paperBlue: '#a9c4d8',
  red: '#d9433a', blue: '#4f78b8', blueLit: '#6f94cc', yellow: '#f2c84a', green: '#79a85a', greenDeep: '#5d8a46', leaf: '#94b866',
  orange: '#ef8a2c', pink: '#f2a6c8', cream: '#fbf3dc', lilac: '#a99ad0', brown: '#9a6a44', ink: '#3a2412', sky: '#cfe3e8',
};
export const ROAD_Z = 0, ROAD_W = 2.6;
export const PLACES = {
  room: [-36, -1.5], yard: [-20, 0], gate: [-10.5, 0], police: [3, 0], fire: [14, 0], hospital: [26, 0], long: [38, 0], hill: [49, 0], play: [61, 0],
};

export function buildWorld(H, stage) {
  const R = P2.rng(777), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 0.8, soft = 0.22, lip = 0.5, lipColor = '#f6eed6' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { base(P); P.innerShade('#4a2a14', { alpha: soft, blurPx: 8 }); }];
  };
  const plain = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0.3); P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 }); };
  let EDGE = 0.04;
  const put = ([pts, paint], x, z, o = {}) => H.popup(pts, paint, { x, z, edge: EDGE, effects: 1, ...o });
  const node = (grp, x, z, height, o = {}) => H.popup(null, null, { node: grp, x, z, height, yaw: o.yaw ?? 0, effects: 1, ...o });
  const opts = (x, z, res = 1.6) => ({ ...H.cardOpts(x, z, 1, null, res), effects: 1, edgeWidth: EDGE });

  // ---- the page -----------------------------------------------------------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes }) => {
    washes([C.wash, C.washPale, C.wash, C.washPale]);
    for (let k = 0; k < 1800; k++) { const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu; g.fillStyle = rnd() < 0.5 ? P2.rgba('#b8ae8a', 0.4) : P2.rgba('#fffaf0', 0.6); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill(); }
  }, { ppu: 20, seed: 9 });
  const flat = (poly, paint, ppu, name, y = 0.03) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: ppu, seed: 50 + name.length, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const rectXZ = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const roundXZ = (cx, cz, rx, rz, n = 40, wob = 0.05) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, w = 1 + wob * Math.sin(a * 3 + 1); return [cx + Math.cos(a) * rx * w, cz + Math.sin(a) * rz * w]; });
  // the wooden floor of the room
  const [RX, RZ] = PLACES.room;
  flat(rectXZ(RX - 8, RZ - 5.2, RX + 7, RZ + 5.5), (P) => {
    const { box, r } = P; P.fill(C.wood);
    P.draw((c) => { for (let i = 0; i < 24; i++) { const y = box.y0 + i * 0.62; c.fillStyle = i % 2 ? P2.rgba(C.woodPale, 0.6) : P2.rgba(C.woodDeep, 0.35); c.fillRect(box.x0, y, box.w, 0.6); c.fillStyle = P2.rgba('#8a6038', 0.5); c.fillRect(box.x0, y + 0.6, box.w, 0.025); for (let k = 0; k < 4; k++) c.fillRect(box.x0 + ((i * 3.7 + k * 4.3) % box.w), y, 0.025, 0.6); } });
    P.innerShade('#5a3a1a', { alpha: 0.2, blurPx: 14 });
  }, 40, 'floor');
  flat(roundXZ(RX + 2.4, RZ + 1.6, 3.4, 2.4), (P) => { const { box } = P; P.fill('#9cc0d8'); P.layer((c) => { for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse((box.x0 + box.x1) / 2, (box.y0 + box.y1) / 2, box.w / 2 - 0.3 - k * 0.6, box.h / 2 - 0.3 - k * 0.45, 0, 0, 7); c.lineWidth = 0.18; c.strokeStyle = k % 2 ? '#f6eed2' : '#7aa4c4'; c.stroke(); } }, '#f6eed2', { depth: 0.3 }); }, 50, 'rug', 0.05);
  // the lawn (garden and playground) and the road
  const lawnPaint = (P) => { const { box, r } = P; P.gradient(C.lawnDeep, C.lawn, 0.4); P.draw((c) => { for (let i = 0; i < box.w * box.h * 2.2; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; c.strokeStyle = P2.rgba(r() < 0.5 ? C.lawnPale : C.greenDeep, 0.55); c.lineWidth = 0.04; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 0.12, y + 0.16); c.stroke(); } }); P.innerShade('#3a4a20', { alpha: 0.18, blurPx: 12 }); };
  flat(roundXZ(-19.5, -0.5, 8.5, 6.5, 48, 0.06), lawnPaint, 26, 'lawn');
  flat(roundXZ(61, -0.5, 8.5, 6.5, 48, 0.06), lawnPaint, 26, 'play lawn');
  const ROAD = rectXZ(-12, ROAD_Z - ROAD_W / 2, 56, ROAD_Z + ROAD_W / 2);
  flat(ROAD, (P) => {
    const { box } = P; P.fill(C.road);
    P.layer((c) => { c.fillRect(box.x0, box.y0, box.w, 0.14); c.fillRect(box.x0, box.y1 - 0.14, box.w, 0.14); }, C.curb, { depth: 0.4 });
    P.layer((c) => { for (let x = box.x0 + 0.4; x < box.x1; x += 1.3) c.fillRect(x, (box.y0 + box.y1) / 2 - 0.05, 0.7, 0.1); }, C.dash, { depth: 0.3 });
    P.innerShade('#2a3040', { alpha: 0.15, blurPx: 10 });
  }, 40, 'road');

  // ---- pieces ---------------------------------------------------------------------------------------------------------------
  const K = {
    // a lollipop tree (toy town) or a garden tree: a stick and a round crown of leaves
    tree({ h = 2.4, col = pick([C.green, C.leaf, C.greenDeep]), trunk = C.brown, fruit = null } = {}) {
      const rc = h * 0.32;
      return piece((g, ink) => {
        g.fillStyle = ink(trunk); D2.rect(g, -h * 0.04, 0, h * 0.08, h * 0.6, h * 0.03);
        g.fillStyle = ink(P2.shade(col, -0.12)); D2.ell(g, 0, h - rc, rc, rc);
        g.fillStyle = ink(col); D2.ell(g, -rc * 0.12, h - rc * 0.9, rc * 0.82, rc * 0.8);
        g.fillStyle = ink(P2.shade(col, 0.14)); for (let k = 0; k < 7; k++) { const a = k * 0.9, d = rc * 0.5; P2.fillLeaf(g, Math.cos(a) * d, h - rc + Math.sin(a) * d * 0.9, rc * 0.42, a, 0.4); }
        if (fruit) { g.fillStyle = ink(fruit); for (let k = 0; k < 5; k++) { const a = k * 1.3 + 0.4, d = rc * 0.55; D2.ell(g, Math.cos(a) * d, h - rc + Math.sin(a) * d, rc * 0.1, rc * 0.1); } }
      }, rc * 2.2, h + 0.1, 'tree');
    },
    bush({ w = 1.6, col = pick([C.green, C.greenDeep, C.leaf]), flower = pick([C.pink, C.yellow, C.cream, null]) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.1)); blob(g, [[-w / 2, 0], [-w * 0.45, w * 0.3], [-w * 0.2, w * 0.5], [w * 0.1, w * 0.52], [w * 0.4, w * 0.36], [w / 2, 0]]);
        g.fillStyle = ink(col); for (let k = 0; k < 6; k++) P2.fillLeaf(g, (k / 5 - 0.5) * w * 0.7, w * 0.22, w * 0.22, Math.PI / 2 + (k / 5 - 0.5) * 1.6, 0.4);
        if (flower) { g.fillStyle = ink(flower); for (let k = 0; k < 5; k++) D2.ell(g, (k / 4 - 0.5) * w * 0.6, w * (0.3 + 0.12 * Math.sin(k * 2)), w * 0.05, w * 0.05); }
      }, w + 0.3, w * 0.62, 'bush');
    },
    flowers({ w = 1.4, petal = pick([C.pink, C.yellow, C.cream, C.lilac, C.red]) } = {}) {
      const F = Array.from({ length: 5 }, () => ({ x: rr(-0.4, 0.4) * w, y: rr(0.45, 0.9), r: rr(0.12, 0.17) }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.greenDeep); blob(g, [[-w / 2, 0], [-w * 0.3, 0.32], [w * 0.3, 0.34], [w / 2, 0]]);
        for (const f of F) { g.fillStyle = ink(C.green); ribbon(g, [[f.x * 0.8, 0.1], [f.x, f.y]], 0.06, 0.05); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, k * Math.PI / 3, 0.45); g.fillStyle = ink(C.yellow === petal ? C.orange : C.yellow); D2.ell(g, f.x, f.y, f.r * 0.35, f.r * 0.35); }
      }, w + 0.4, 1.2, 'flowers');
    },
    fence({ w = 4, h = 1.3, col = C.cream } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.06)); D2.rect(g, -w / 2, h * 0.3, w, h * 0.12); D2.rect(g, -w / 2, h * 0.68, w, h * 0.12);
        g.fillStyle = ink(col); for (let x = -w / 2 + 0.15; x < w / 2; x += 0.42) D2.poly(g, [[x - 0.13, 0], [x + 0.13, 0], [x + 0.13, h - 0.14], [x, h], [x - 0.13, h - 0.14]]);
      }, w + 0.3, h + 0.1, 'fence');
    },
    cone() { return piece((g, ink) => { g.fillStyle = ink('#ef7a2c'); D2.poly(g, [[-0.22, 0.06], [0.22, 0.06], [0.05, 0.62], [-0.05, 0.62]]); g.fillStyle = ink(C.cream); D2.poly(g, [[-0.15, 0.28], [0.15, 0.28], [0.11, 0.4], [-0.11, 0.4]]); g.fillStyle = ink('#c05a1c'); D2.rect(g, -0.28, 0, 0.56, 0.08, 0.02); }, 0.7, 0.7, 'cone'); },
    hill(k, w) {
      const cols = ['#b8c88a', '#a8bc7c', '#98b06e', '#c6d29a'], h = w * (0.22 + 0.05 * k);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 3, depth: 0.08 }), R), (P) => { P.gradient(P2.shade(cols[k % 4], -0.08), P2.shade(cols[k % 4], 0.06), 0.3); P.marks('dab', { color: P2.shade(cols[k % 4], 0.14), alpha: 0.5, size: 0.3, density: 0.2 }); P.innerShade('#3a4a20', { alpha: 0.2, blurPx: 10 }); }];
    },
  };
  // a solid building: walls all round (prismFold) and a hip or a flat roof
  const wallPrint = (col, { windows = 2, door = false, blocks = false, cross = false, win = C.sky, trim = C.cream, len = 2 } = {}) => (P) => {
    const { box } = P; const L = box.w, Hh = box.h;
    if (blocks) { P.fill(col[0]); P.layer((c) => { let row = 0; for (let y = 0; y < Hh; y += 0.32, row++) for (let x = (row % 2) * -0.25; x < L; x += 0.5) { c.fillStyle = col[(row + Math.round(x * 2)) % col.length]; c.fillRect(box.x0 + x + 0.02, box.y0 + y + 0.02, 0.46, 0.28); } }, col[1], { depth: 0.5 }); }
    else P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.04), 0.4);
    const n = windows, ww = Math.min(0.5, L / (n * 2 + 1));
    for (let i = 0; i < n; i++) { const x = box.x0 + L * (i + 1) / (n + 1); if (door && i === Math.floor(n / 2)) continue; P.layer((c) => D2.rect(c, x - ww / 2 - 0.05, box.y0 + Hh * 0.5 - 0.05, ww + 0.1, ww + 0.1, 0.04), trim, { depth: 0.5 }); P.layer((c) => D2.rect(c, x - ww / 2, box.y0 + Hh * 0.5, ww, ww, 0.03), win, { depth: 0.5 }); }
    if (door) P.layer((c) => D2.rect(c, box.x0 + L / 2 - 0.25, box.y0, 0.5, Math.min(0.9, Hh * 0.6), 0.12), '#7a4a2e', { depth: 0.6 });
    if (cross) P.layer((c) => { const cx = box.x0 + L / 2, cy = box.y0 + Hh * 0.82; D2.rect(c, cx - 0.3, cy - 0.1, 0.6, 0.2, 0.03); D2.rect(c, cx - 0.1, cy - 0.3, 0.2, 0.6, 0.03); }, '#d9443a', { depth: 0.7 });
    P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 });
  };
  const building = (x, z, { w = 2, d = 1.6, h = 1.6, roof = 'pyramid', roofH = 0.9, walls, roofCol = C.red, yaw = 0, extra = null } = {}) => {
    const fp = [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
    const grp = prismFold(fp, { h, roof, roofH, paper: H.paper, thickness: 0.05, edgeWidth: EDGE, paints: { wall: walls, roof: plain(roofCol, 0.07) }, print: opts(x, z), center: true });
    if (extra) extra(grp);
    return node(grp, x, z, h + roofH, { yaw });
  };

  // ---- the room (R01, R_bed) -------------------------------------------------------------------------------------------------
  const refs = {};
  stage.build('room', () => {
    EDGE = 0.04;
    // the corner of the room: a wallpapered back wall with a window and a picture, a side wall
    const wallPaint = (win) => (P) => {
      const { box } = P; P.fill(C.wall);
      P.layer((c) => { for (let x = box.x0 + 0.3; x < box.x1; x += 0.9) c.fillRect(x, box.y0, 0.3, box.h); }, C.wallDeep, { depth: 0.2 });
      P.layer((c) => c.fillRect(box.x0, box.y0, box.w, 0.45), C.woodDeep, { depth: 0.5 });
      if (win) { const cx = box.x0 + box.w * win; P.layer((c) => D2.rect(c, cx - 1.5, box.y0 + 2.2, 3.0, 2.4, 0.08), C.cream, { depth: 0.7 }); P.layer((c) => D2.rect(c, cx - 1.3, box.y0 + 2.35, 2.6, 2.1, 0.05), C.sky, { depth: 0.5 }); P.layer((c) => { c.fillRect(cx - 0.05, box.y0 + 2.35, 0.1, 2.1); c.fillRect(cx - 1.3, box.y0 + 3.35, 2.6, 0.1); }, C.cream, { depth: 0.4 }); P.layer((c) => { D2.ell(c, cx - 0.6, box.y0 + 4.0, 0.35, 0.18); D2.ell(c, cx - 0.3, box.y0 + 4.1, 0.3, 0.16); }, '#ffffff', { depth: 0.3 });
        P.layer((c) => { D2.rect(c, cx + 2.2, box.y0 + 2.6, 1.3, 1.0, 0.04); }, C.yellow, { depth: 0.6 }); P.layer((c) => { D2.rect(c, cx + 2.3, box.y0 + 2.7, 1.1, 0.8, 0.03); }, '#cfe3e8', { depth: 0.4 }); P.layer((c) => { D2.ell(c, cx + 2.85, box.y0 + 2.95, 0.3, 0.12); }, C.red, { depth: 0.4 }); }
      P.innerShade('#4a2a14', { alpha: 0.22, blurPx: 14 });
    };
    put([P2.shape.rect(15, 6.2), wallPaint(0.35)], RX - 0.5, RZ - 5.1, { yaw: 0, sway: 0 });
    put([P2.shape.rect(10.4, 6.2), wallPaint(0)], RX - 8.0, RZ + 0.2, { yaw: Math.PI / 2, sway: 0 });
    // the bed: a solid box (the mattress on a frame), a headboard, a pillow, a blanket
    building(RX - 5.6, RZ - 1.2, { w: 3.2, d: 5.6, h: 1.1, roof: 'flat', roofCol: '#f4ead6', walls: [wallPrint(C.blue, { windows: 0 }), wallPrint(C.blueLit, { windows: 0 }), wallPrint(C.blue, { windows: 0 }), wallPrint(C.blueLit, { windows: 0 })] });
    put(piece((g, ink) => { g.fillStyle = ink(C.wood); blob(g, [[-1.7, 0], [-1.7, 2.0], [-1.2, 2.6], [0, 2.8], [1.2, 2.6], [1.7, 2.0], [1.7, 0]]); g.fillStyle = ink(C.woodPale); D2.ell(g, 0, 2.0, 0.9, 0.4); g.fillStyle = ink(C.yellow); for (let k = 0; k < 5; k++) D2.ell(g, -1.0 + k * 0.5, 2.0, 0.08, 0.08); }, 3.8, 3.0, 'headboard'), RX - 5.6, RZ - 4.15, { yaw: 0, sway: 0 });
    refs.bedTop = [RX - 5.6, 1.18, RZ - 1.2 - 2.8];
    // the toy shelf: a solid box with toys printed on its shelves
    building(RX + 4.2, RZ - 4.1, { w: 3.2, d: 0.9, h: 2.8, roof: 'flat', roofCol: C.woodPale, walls: [(P) => { const { box } = P; P.fill(C.woodPale); for (let k = 0; k < 3; k++) { P.layer((c) => D2.rect(c, box.x0 + 0.1, box.y0 + 0.15 + k * 0.9, box.w - 0.2, 0.7, 0.04), '#8a6038', { depth: 0.6 }); P.layer((c) => { D2.ell(c, box.x0 + 0.6 + k * 0.4, box.y0 + 0.45 + k * 0.9, 0.22, 0.22); D2.rect(c, box.x0 + 1.5, box.y0 + 0.22 + k * 0.9, 0.5, 0.5, 0.05); }, [C.red, C.yellow, C.blue][k], { depth: 0.6 }); P.layer((c) => D2.rect(c, box.x0 + 2.3, box.y0 + 0.22 + k * 0.9, 0.4, 0.55, 0.05), [C.green, C.pink, C.orange][k], { depth: 0.6 }); } P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 }); }, plain(C.woodPale), plain(C.wood), plain(C.woodPale)] });
    // blue blocks, a yellow duck
    for (const [dx, dz, s, col] of [[0.6, 2.8, 0.7, C.blue], [1.45, 3.1, 0.6, C.blueLit], [0.95, 2.95, 0.55, C.blue]]) building(RX + dx + 2.6, RZ + dz - 1.2, { w: s, d: s, h: s, roof: 'flat', roofCol: P2.shade(col, 0.1), walls: plain(col, 0.06) });
    building(RX + 3.8, RZ + 1.5, { w: 0.6, d: 0.6, h: 0.6, roof: 'pyramid', roofH: 0.5, roofCol: C.red, walls: plain(C.blue, 0.06) });
    put(piece((g, ink) => { g.fillStyle = ink(C.yellow); blob(g, [[-0.6, 0.1], [-0.65, 0.4], [-0.3, 0.6], [0.1, 0.55], [0.15, 0.85], [0.35, 1.05], [0.6, 0.95], [0.65, 0.75], [0.5, 0.55], [0.6, 0.3], [0.4, 0.05]]); g.fillStyle = ink(C.orange); blob(g, [[0.6, 0.82], [0.85, 0.8], [0.62, 0.72]]); g.fillStyle = ink('#2b1a12', 'print'); D2.ell(g, 0.44, 0.88, 0.04, 0.05); g.fillStyle = ink('#e8b030'); P2.fillLeaf(g, -0.15, 0.4, 0.35, 0.3, 0.5); }, 1.6, 1.15, 'duck'), RX + 5.6, RZ + 2.4, { cross: 'half', sway: 0 });
  });
  stage.build('garage', () => {
    // a toy garage by the bed: a solid box with four arched doorways (the friends park in front of them)
    const gx = RX - 1.2, gz = RZ - 3.2;
    const door = (i) => { const pts = []; const x0 = 0.25 + i * 1.1, w = 0.85; pts.push([x0, 0]); pts.push([x0 + w, 0]); for (let k = 0; k <= 8; k++) { const a = k / 8 * Math.PI; pts.push([x0 + w / 2 + Math.cos(a) * w / 2, 0.6 + Math.sin(a) * w / 2]); } return pts; };
    building(gx, gz, { w: 4.6, d: 1.4, h: 1.2, roof: 'flat', roofCol: C.yellow, walls: [(P) => { const { box } = P; P.fill('#e8d9b4'); P.layer((c) => { for (let i = 0; i < 4; i++) { const x0 = box.x0 + 0.25 + i * 1.1; D2.rect(c, x0, box.y0, 0.85, 0.75, 0.06); D2.ell(c, x0 + 0.425, box.y0 + 0.62, 0.425, 0.3); } }, '#4a3a36', { depth: 0.8 }); P.layer((c) => c.fillRect(box.x0, box.y1 - 0.18, box.w, 0.18), C.red, { depth: 0.5 }); P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 8 }); }, plain('#e8d9b4'), plain('#dccb9c'), plain('#e8d9b4')] });
    refs.garage = [gx, gz + 0.9];
  });

  // ---- the garden (R02-R03) --------------------------------------------------------------------------------------------------
  const [YX, YZ] = PLACES.yard;
  stage.build('yard', () => {
    EDGE = 0.035;
    for (let i = 0; i < 4; i++) put(K.fence({ w: 4.2 }), YX - 6.3 + i * 4.2, YZ - 5.6, { yaw: 0, sway: 0 });
    put(K.tree({ h: 5.2, col: C.green, fruit: C.red }), YX - 5.5, YZ - 3.8, { cross: true, sway: 0.15 });
    put(K.tree({ h: 4.4, col: C.leaf }), YX + 6.2, YZ - 4.2, { cross: true, sway: 0.15 });
    for (const [dx, dz, s] of [[-3.0, -4.6, 1.2], [2.5, -4.8, 1.0], [6.8, -2.0, 1.1], [-7.2, -1.0, 1.0], [-6.4, 3.4, 0.9], [7.6, 3.0, 0.8]]) put(K.bush({ w: 1.6 * s }), YX + dx, YZ + dz, { sway: 0.3 });
    for (const [dx, dz] of [[-1.2, -4.2], [0.6, -4.4], [4.2, -3.6], [-4.4, -2.6], [5.4, 1.4], [-5.2, 1.6], [-2.6, 4.4], [3.4, 4.6], [0.4, 5.0], [-8.0, 2.0]]) put(K.flowers(), YX + dx, YZ + dz, { sway: 0.5 });
  });
  // ---- the gate of the toy world (rises at R03:4) ----------------------------------------------------------------------------
  const [GX, GZ] = PLACES.gate;
  stage.build('gate', () => {
    EDGE = 0.03;
    const grp = new THREE.Group();
    const o = opts(GX, GZ, 2.0);
    for (const sd of [-1, 1]) {
      const pil = prismFold([[-0.35, 0], [0.35, 0], [0.35, -0.7], [-0.35, -0.7]], { h: 2.6, roof: 'pyramid', roofH: 0.6, paper: H.paper, thickness: 0.04, edgeWidth: EDGE, paints: { wall: wallPrint([C.red, C.yellow, C.blue, C.cream], { windows: 0, blocks: true }), roof: plain(C.yellow) }, print: o, center: true });
      pil.position.set(0, 0, sd * 1.75); pil.rotation.y = Math.PI / 2; grp.add(pil);
    }
    const arch = piece((g, ink) => { g.fillStyle = ink(C.blue); blob(g, [[-2.1, 0], [-2.1, 0.5], [-1.2, 0.95], [0, 1.15], [1.2, 0.95], [2.1, 0.5], [2.1, 0]]); g.fillStyle = ink(C.yellow); for (let k = 0; k < 5; k++) { const x = -1.4 + k * 0.7; g.beginPath(); for (let q = 0; q < 10; q++) { const a = Math.PI / 2 + q * Math.PI / 5, rr2 = q % 2 ? 0.08 : 0.18; g.lineTo(x + Math.cos(a) * rr2, 0.55 + Math.sin(a) * rr2 + (1 - Math.abs(x) / 2) * 0.25); } g.closePath(); g.fill(); } }, 4.6, 1.3, 'gate arch');
    const archCard = makeCard(arch[0], { ...o, paint: arch[1], back: 'mirror', folds: [] }); archCard.position.set(0, 2.55, 0); archCard.rotation.y = Math.PI / 2; grp.add(archCard);
    // two doors on hinges at the pillars: they swing open toward the toy world (+x)
    refs.gateDoors = [-1, 1].map((sd) => {
      const pv = new THREE.Group(); pv.position.set(0, 0.02, sd * 1.4); grp.add(pv);
      const dp = piece((g, ink) => { g.fillStyle = ink(C.yellow); D2.rect(g, -0.7, 0, 1.4, 2.2, 0.1); g.fillStyle = ink(C.orange); for (let k = 0; k < 3; k++) D2.rect(g, -0.55, 0.25 + k * 0.65, 1.1, 0.45, 0.06); g.fillStyle = ink(C.red); D2.ell(g, 0.45, 1.1, 0.08, 0.08); }, 1.6, 2.3, 'gate door');
      const dc = makeCard(dp[0].map(([x, y]) => [x * sd, y]), { ...o, paint: dp[1], back: 'mirror', folds: [] });
      dc.position.set(0, 0, -sd * 0.7); dc.rotation.y = Math.PI / 2; pv.add(dc);
      return pv;
    });
    node(grp, GX, GZ, 3.4, { yaw: 0 });
  });

  // ---- the toy town (R04-R09) ------------------------------------------------------------------------------------------------
  refs.flames = [];
  stage.build('town', () => {
    EDGE = 0.03;
    const pal = [[C.red, C.yellow], [C.blue, C.cream], [C.yellow, C.orange], [C.green, C.cream], [C.pink, C.cream], [C.lilac, C.yellow]];
    const house = (x, z, k, o = {}) => { const [a, b] = pal[k % pal.length]; return building(x, z, { w: o.w ?? rr(1.6, 2.2), d: o.d ?? rr(1.3, 1.7), h: o.h ?? rr(1.3, 1.9), roofH: rr(0.7, 1.0), roofCol: b === C.cream ? C.red : b, walls: [wallPrint(a, { windows: 2, door: true }), wallPrint(P2.shade(a, -0.06), { windows: 1 }), wallPrint(a, { windows: 2 }), wallPrint(P2.shade(a, -0.06), { windows: 1 })], ...o }); };
    // behind the road: houses, block towers, trees; in front: low things only (the lens looks over them)
    const back = [-6, -2.5, 6.5, 9.5, 18.5, 21.5, 30.5, 33.5, 37, 41, 44.5, 53];
    back.forEach((x, i) => house(x, -3.4 - (i % 2) * 0.5, i));
    for (let x = -7; x < 56; x += rr(2.6, 3.6)) { if (Math.abs(x - 14.5) < 2 || Math.abs(x - 26) < 2.2) continue; put(K.tree({ h: rr(1.6, 2.3) }), x + rr(-0.4, 0.4), -2.1 - rr(0, 0.4), { cross: true, sway: 0.15 }); }
    for (let x = -6; x < 56; x += rr(3.5, 5)) put(R() < 0.5 ? K.bush({ w: 0.9 }) : K.flowers({ w: 0.9 }), x, 2.4 + rr(0, 0.8), { sway: 0.3 });
    for (const x of [-1, 8, 31, 43]) put(K.cone(), x, 1.65, { cross: true, sway: 0 });
    // block towers (stacked toy blocks)
    for (const [x, z] of [[1.2, -5.2], [24, -5.8], [35, -5.4]]) { for (let k = 0; k < 3; k++) building(x + (k % 2) * 0.1, z, { w: 0.7 - k * 0.08, d: 0.7 - k * 0.08, h: 0.7 + k * 0.7, roof: k === 2 ? 'pyramid' : 'flat', roofH: 0.5, roofCol: [C.red, C.yellow, C.blue][k], walls: plain([C.blue, C.red, C.yellow][k], 0.06) }); }
    // the house that catches fire (R05): a house of toy blocks; paper flames on hinges at its windows and roof
    const FX = PLACES.fire[0] + 1.2, FZ = -3.0;
    building(FX, FZ, { w: 2.2, d: 1.7, h: 1.7, roofH: 1.0, roofCol: C.red, walls: [wallPrint([C.yellow, C.blue, C.red, C.cream], { windows: 2, door: true, blocks: true }), wallPrint([C.blue, C.yellow, C.cream], { windows: 1, blocks: true }), wallPrint([C.red, C.yellow], { windows: 2, blocks: true }), wallPrint([C.yellow, C.cream, C.blue], { windows: 1, blocks: true })],
      extra: (grp) => {
        const flame = piece((g, ink) => { g.fillStyle = ink('#e8552e'); blob(g, [[-0.32, 0], [-0.36, 0.3], [-0.2, 0.6], [-0.05, 0.95], [0.05, 0.62], [0.2, 0.8], [0.34, 0.35], [0.3, 0]]); g.fillStyle = ink('#f6a63c'); blob(g, [[-0.2, 0], [-0.22, 0.25], [-0.06, 0.55], [0.05, 0.38], [0.16, 0.5], [0.2, 0]]); g.fillStyle = ink('#fbe08a'); blob(g, [[-0.08, 0], [-0.1, 0.18], [0.02, 0.3], [0.1, 0.15], [0.08, 0]]); }, 0.9, 1.05, 'flame', { depth: 0.6 });
        for (const [fx, fy, fz, s] of [[-0.55, 1.75, 0.3, 1.0], [0.5, 1.95, 0.0, 1.2], [0.1, 2.4, -0.7, 0.9], [-0.45, 0.9, 0.9, 0.7]]) {
          const pv = new THREE.Group(); pv.position.set(fx, fy, fz); grp.add(pv);
          const m = makeCard(flame[0], { ...opts(FX, FZ, 2), paint: flame[1], back: 'mirror', folds: [] }); m.scale.setScalar(s); pv.add(m);
          refs.flames.push(pv);
        }
      } });
    refs.fireHouse = [FX, FZ];
    // the toy hospital (R06): a solid block with a flat roof, a red cross, a wide door
    const HX = PLACES.hospital[0] + 1.0, HZ = -3.3;
    building(HX, HZ, { w: 3.4, d: 1.8, h: 2.2, roof: 'flat', roofCol: '#e8e0cc', walls: [wallPrint('#f6f1e6', { windows: 3, door: true, cross: true }), wallPrint('#ece6d8', { windows: 1 }), wallPrint('#f6f1e6', { windows: 3 }), wallPrint('#ece6d8', { windows: 1 })] });
    refs.hospitalDoor = [HX, HZ + 0.95];
    // the hills round the hill road (R08)
    const [HLX] = PLACES.hill;
    H.stack(HLX + 1, -9, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k, 16 - k * 3); return { pts, paint, d: k * 1.6, dx: (k % 2 ? 1 : -1) * 2 }; }), { yaw: 0, res: 0.8, edge: EDGE });
    H.stack(HLX - 12, -10, [0, 1].map((k) => { const [pts, paint] = K.hill(k + 1, 14 - k * 3); return { pts, paint, d: k * 1.6, dx: (k % 2 ? 1 : -1) * 2 }; }), { yaw: 0, res: 0.8, edge: EDGE });
    H.stack(-2, -11, [0, 1].map((k) => { const [pts, paint] = K.hill(k + 2, 16 - k * 3); return { pts, paint, d: k * 1.6, dx: (k % 2 ? 1 : -1) * 2 }; }), { yaw: 0, res: 0.8, edge: EDGE });
    H.stack(22, -11, [0, 1].map((k) => { const [pts, paint] = K.hill(k, 18 - k * 3); return { pts, paint, d: k * 1.6, dx: (k % 2 ? 1 : -1) * 2 }; }), { yaw: 0, res: 0.8, edge: EDGE });
  });

  // ---- the playground (R10) ---------------------------------------------------------------------------------------------------
  const [PX, PZ] = PLACES.play;
  stage.build('playground', () => {
    EDGE = 0.04;
    // the slide: a ladder and a chute, slotted crosswise as one piece; a swing frame; a sandpit (a low box); trees
    put(piece((g, ink) => { g.fillStyle = ink(C.blue); D2.rect(g, -1.6, 0, 0.16, 2.6, 0.05); D2.rect(g, -0.9, 0, 0.16, 2.6, 0.05); g.fillStyle = ink(C.yellow); for (let k = 0; k < 5; k++) D2.rect(g, -1.5, 0.4 + k * 0.45, 0.7, 0.1, 0.03); g.fillStyle = ink(C.red); ribbon(g, [[-0.9, 2.5], [0.2, 1.6], [1.2, 0.5], [1.8, 0.15]], 0.42, 0.4); g.fillStyle = ink('#f08a7a'); ribbon(g, [[-0.85, 2.55], [0.2, 1.68], [1.2, 0.58]], 0.12, 0.1); }, 4.0, 3.0, 'slide'), PX - 4.5, PZ - 3.2, { yaw: 0.15, sway: 0 });
    put(piece((g, ink) => { g.fillStyle = ink(C.green); ribbon(g, [[-1.6, 0], [-1.2, 2.8]], 0.16, 0.14); ribbon(g, [[1.6, 0], [1.2, 2.8]], 0.16, 0.14); D2.rect(g, -1.4, 2.7, 2.8, 0.18, 0.06); g.fillStyle = ink('#7a6a5a'); D2.rect(g, -0.75, 0.75, 0.04, 2.0); D2.rect(g, -0.1, 0.75, 0.04, 2.0); D2.rect(g, 0.25, 0.75, 0.04, 2.0); D2.rect(g, 0.9, 0.75, 0.04, 2.0); g.fillStyle = ink(C.orange); D2.rect(g, -0.85, 0.65, 0.9, 0.14, 0.04); D2.rect(g, 0.15, 0.65, 0.9, 0.14, 0.04); }, 3.6, 3.1, 'swing'), PX + 4.2, PZ - 3.6, { yaw: -0.1, sway: 0.05 });
    building(PX + 0.5, PZ - 4.6, { w: 3.0, d: 1.6, h: 0.45, roof: 'flat', roofCol: '#ecd9a8', walls: plain(C.red, 0.06) });
    put(K.tree({ h: 5.0, col: C.green }), PX - 7.2, PZ - 4.4, { cross: true, sway: 0.15 });
    put(K.tree({ h: 4.4, col: C.leaf, fruit: C.yellow }), PX + 7.5, PZ - 4.0, { cross: true, sway: 0.15 });
    for (const [dx, dz] of [[-6.5, 2.8], [6.8, 2.6], [-2.2, 4.4], [2.6, 4.6]]) put(R() < 0.5 ? K.bush({ w: 1.5 }) : K.flowers(), PX + dx, PZ + dz, { sway: 0.3 });
  });
  return { C, K, refs, PLACES };
}
