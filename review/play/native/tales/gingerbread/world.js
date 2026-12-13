// 진저브레드맨 / the world: one snowy page on Christmas Eve, printed and cut in this tale's own palette.
//   ground  a snow page; a trodden road runs from the cottage's side door east past the barn, the field, the cow's
//           paddock and the pig sty to the forest edge (the camera tracks along it: the chase)
//   sets    'road': every outdoor piece (stands from the opening on). 'kitchen': the table, the oven and the tray
//           inside the cottage (a solid house: for the kitchen scenes the lens looks in through its front wall and
//           roof, which are lifted away while it is inside, like the wild walls of a film set)
// Houses are solid, tight volumes: four walls, a gable roof of two slopes, a chimney; doors and windows are holes.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, platform } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';
import { C } from './ink.js';

export { C };
export const ROAD = [[-35.6, -1.2], [-32, 2.6], [-26, 4.4], [-18, 4.0], [-9, 4.8], [0, 4.2], [8, 4.9], [16, 4.3], [24, 4.9], [32, 4.2], [40, 4.6], [46, 4.0], [52, 2.6]];
export const COTTAGE = { x: -44, z: -8, w: 15, d: 10, wallH: 6.0, roofH: 3.9 };       // z: its back wall; the front wall at z + d
export const FLOOR_Y = 0.05;

/** z of the road at x (its middle line). */
export function roadZ(x) {
  const R = ROAD; if (x <= R[0][0]) return R[0][1]; if (x >= R[R.length - 1][0]) return R[R.length - 1][1];
  let i = 1; while (R[i][0] < x) i++; const a = R[i - 1], b = R[i], k = (x - a[0]) / (b[0] - a[0]), e = k * k * (3 - 2 * k);
  return a[1] + (b[1] - a[1]) * e;
}

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#2a2a4a', gap = '#3a3a5a', lip = 0.6, lipColor = '#f2f4f8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const card = (pts, paint, o = {}) => makeCard(pts, { paint, paper: H.paper, thickness: 0.08, edgeWidth: 0.03, edgeColor: o.edgeColor || '#eef0f4', pxPerUnit: o.ppu || 36, seed: Math.floor(R() * 1e6), back: o.back ?? 'kraft', folds: [], contact: null, holes: o.holes || null, tone: 0.02 });
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  // ---- prints -----------------------------------------------------------------------------------------------------------
  const planks = (col, deep, { dir = 'h', step = 0.5, snow = 0 } = {}) => (P) => {
    const { box, r, g } = P;
    P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.05), 0.5);
    P.draw(() => { g.strokeStyle = P2.rgba(deep, 0.75); g.lineWidth = 0.035; for (let v = (dir === 'h' ? box.y0 : box.x0) + step; v < (dir === 'h' ? box.y1 : box.x1); v += step) { g.beginPath(); if (dir === 'h') { g.moveTo(box.x0, v); g.lineTo(box.x1, v); } else { g.moveTo(v, box.y0); g.lineTo(v, box.y1); } g.stroke(); } for (let i = 0; i < box.w * box.h * 0.5; i++) { g.fillStyle = P2.rgba(deep, 0.35); D2.ell(g, box.x0 + r() * box.w, box.y0 + r() * box.h, 0.05, 0.02); } });
    if (snow) P.layer((gg) => { gg.beginPath(); gg.moveTo(box.x0 - 0.1, box.y1 + 0.1); for (let x = box.x0; x <= box.x1 + 0.3; x += 0.3) gg.lineTo(x, box.y1 - snow - 0.08 * Math.sin(x * 2.3) - 0.06 * Math.sin(x * 5.1)); gg.lineTo(box.x1 + 0.1, box.y1 + 0.1); gg.closePath(); gg.fill(); }, C.roofSnow, { depth: 0.6 });
    P.innerShade('#3a2a2a', { alpha: 0.2, blurPx: 9 });
  };
  const plaster = (col, { timber = C.timber, beams = true, base = C.stone } = {}) => (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.04), 0.4);
    P.marks('dab', { color: P2.shade(col, -0.12), alpha: 0.35, size: 0.12, density: 0.2 });
    if (beams) P.layer((g) => { D2.rect(g, box.x0, box.y0 + box.h * 0.94, box.w, box.h * 0.06, 0.02); for (let x = box.x0 + 0.1; x < box.x1; x += 2.6) D2.rect(g, x, box.y0, 0.22, box.h, 0.03); }, timber, { depth: 0.7 });
    P.layer((g) => { for (let x = box.x0; x < box.x1; x += 0.7) D2.rect(g, x + r() * 0.05, box.y0, 0.62, 0.5 + r() * 0.15, 0.08); }, base, { depth: 0.6 });
    P.innerShade('#3a2a2a', { alpha: 0.22, blurPx: 10 });
  };
  const wallpaper = (col, dots) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.04), 0.5);
    P.draw(() => { const g = P.g; g.fillStyle = P2.rgba(dots, 0.55); for (let y = box.y0 + 0.4; y < box.y1; y += 0.7) for (let x = box.x0 + ((y * 1.43) % 0.7); x < box.x1; x += 0.7) { D2.ell(g, x, y, 0.07, 0.07); } });
    P.layer((g) => D2.rect(g, box.x0, box.y0, box.w, 0.9, 0.0), C.woodDeep, { depth: 0.5 });
    P.innerShade('#3a2a1a', { alpha: 0.26, blurPx: 12 });
  };
  const roofPrint = (col, deep) => (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.05), 0.5);
    P.layer((g) => { for (let y = box.y0; y < box.y1; y += 0.42) for (let x = box.x0 + ((y * 2.1) % 0.8); x < box.x1; x += 0.8) D2.rect(g, x, y, 0.72, 0.36, 0.08); }, P2.shade(col, 0.06), { depth: 0.6 });
    P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 0.1, box.y1 + 0.1); for (let x = box.x0; x <= box.x1 + 0.4; x += 0.4) g.lineTo(x, box.y1 - box.h * 0.55 - 0.18 * Math.sin(x * 1.7) - 0.12 * Math.sin(x * 4.1)); g.lineTo(box.x1 + 0.1, box.y1 + 0.1); g.closePath(); g.fill(); }, C.roofSnow, { depth: 0.8 });
    P.layer((g) => { for (let i = 0; i < 8; i++) D2.ell(g, box.x0 + r() * box.w, box.y0 + box.h * (0.1 + r() * 0.3), 0.3 + r() * 0.4, 0.1); }, C.roofSnow, { depth: 0.5 });
    P.innerShade('#2a2030', { alpha: 0.22, blurPx: 9 });
  };

  // ---- a solid house: four walls, two roof slopes, a chimney; origin at the back wall's foot, the front at z = d --------------
  const house = ({ w, d, wallH, roofH, ov = 0.45, outside, inside = null, roof, chimney = true, doorRight = null, windows = [], backWindows = [], ppu = 30 }) => {
    const g = new THREE.Group(), parts = {};
    const back = inside || 'kraft', S = Math.hypot(d / 2, roofH), A = Math.atan2(d / 2, roofH);
    const winHoles = (list) => list.map(([x, y, ww, hh]) => rect(x - ww / 2, y, x + ww / 2, y + hh));
    parts.front = card(rect(-w / 2, 0, w / 2, wallH), outside, { holes: winHoles(windows), back, ppu }); parts.front.position.z = d;
    parts.back = card(rect(-w / 2, 0, w / 2, wallH), inside || outside, { holes: winHoles(backWindows), back: outside, ppu });
    const gab = (side) => {
      const pts = side < 0 ? [[0, 0], [d, 0], [d, wallH], [d / 2, wallH + roofH], [0, wallH]] : [[-d, 0], [0, 0], [0, wallH], [-d / 2, wallH + roofH], [-d, wallH]];
      const holes = side > 0 && doorRight ? [rect(-doorRight.z - doorRight.w / 2, 0.06, -doorRight.z + doorRight.w / 2, doorRight.h)] : null;
      const m = card(pts, outside, { holes, back, ppu }); m.position.x = side * w / 2; m.rotation.y = side * Math.PI / 2; return m;
    };
    parts.left = gab(-1); parts.right = gab(1);
    const slope = (rot) => { const pv = new THREE.Group(); pv.position.z = d / 2; pv.rotation.y = rot; const m = card(rect(-w / 2 - ov, -(S + ov), w / 2 + ov, 0), roof, { back: planks(C.wood, C.woodDeep), ppu }); m.position.set(0, wallH + roofH + 0.04, 0); m.rotation.x = -A; pv.add(m); return pv; };
    parts.roofF = slope(0); parts.roofB = slope(Math.PI);
    g.add(parts.front, parts.back, parts.left, parts.right, parts.roofF, parts.roofB);
    if (chimney) {
      const cw = 1.1, ch = roofH + 1.6, cx = w * 0.26, cz = d * 0.3, ch0 = wallH + 0.4;
      const cg = new THREE.Group(); cg.position.set(cx, ch0, cz);
      const brick = (P) => { P.fill(C.stone); P.marks('dab', { color: C.stoneDeep, alpha: 0.5, size: 0.1, density: 0.6 }); P.layer((gg) => { const { box } = P; gg.beginPath(); gg.moveTo(box.x0, box.y1 + 0.1); gg.lineTo(box.x1, box.y1 + 0.1); gg.lineTo(box.x1, box.y1 - 0.25); gg.lineTo(box.x0, box.y1 - 0.2); gg.closePath(); gg.fill(); }, C.roofSnow, { depth: 0.5 }); P.innerShade('#2a2030', { alpha: 0.25, blurPx: 6 }); };
      for (let k = 0; k < 4; k++) { const pv = new THREE.Group(); pv.rotation.y = k * Math.PI / 2; const m = card(rect(-cw / 2, 0, cw / 2, ch), brick, { ppu }); m.position.z = cw / 2; pv.add(m); cg.add(pv); }
      const top = card(rect(-cw / 2, -cw / 2, cw / 2, cw / 2), (P) => { P.fill('#2a2626'); }, { ppu: 20 }); top.rotation.x = -Math.PI / 2; top.position.y = ch - 0.1; cg.add(top);
      g.add(cg); parts.chimney = cg;
    }
    g.userData.parts = parts;
    return g;
  };

  // ---- the page ---------------------------------------------------------------------------------------------------------------
  const roadPts = []; for (let x = ROAD[0][0]; x <= ROAD[ROAD.length - 1][0] + 0.01; x += 0.5) roadPts.push([x, roadZ(x)]);
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.snowDeep, C.snowLit, C.snowLit, C.snow, '#e6e9f2']);
    torn(bandOf([[-36.5, -1.5], ...roadPts.slice(2)], () => 2.3), P2.rgba(C.track, 0.95));
    torn(bandOf([[-38, -5], [-36.2, -1.6]], () => 1.4), P2.rgba(C.track, 0.9));
    for (const [x, z] of roadPts) { if (rnd() < 0.6) { g.fillStyle = P2.rgba(C.trackDeep, 0.55); g.beginPath(); g.ellipse(X(x + rnd() * 0.4), Z(z + (rnd() - 0.5) * 1.6), 0.13 * ppu, 0.08 * ppu, 0, 0, 7); g.fill(); } }
    line(roadPts.map(([x, z]) => [x, z - 0.9]), 0.18, P2.rgba(C.trackDeep, 0.45)); line(roadPts.map(([x, z]) => [x, z + 0.9]), 0.18, P2.rgba(C.trackDeep, 0.45));
    for (let r0 = 0; r0 < 7; r0++) line([[-11, -8 + r0 * 1.2], [5, -8.4 + r0 * 1.2]], 0.16, P2.rgba(C.hayDeep, 0.5));      // the mown field's rows under the snow
    for (let k = 0; k < 3200; k++) { const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.08) * ppu; g.fillStyle = rnd() < 0.5 ? P2.rgba(C.snowShade, 0.5) : P2.rgba('#ffffff', 0.8); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill(); }
    drifts((x, y) => { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.snowShade : '#b9b2a2', 0.55); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 7; g.moveTo(x, y); g.lineTo(x + dx, y - 3 - rnd() * 4); g.stroke(); }, { n: 9000, inside: 0.5, outside: 0.01 });
  }, { ppu: 22, seed: 41 });

  const roadSet = [], kitchenSet = [];
  const put = (pts, paint, o) => H.popup(pts, paint, { edge: 0.05, sway: 0, ...o });

  // ---- the road: every outdoor piece -------------------------------------------------------------------------------------------
  let cottage = null, barn = null, sty = null, foxTree = null, doorLeaf = null;
  stage.build('road', () => {
    // the cottage: plaster and timber, a red roof under snow, a side door to the road, two front windows, one at the back
    const CT = COTTAGE;
    cottage = house({ w: CT.w, d: CT.d, wallH: CT.wallH, roofH: CT.roofH, outside: plaster(C.wall), inside: wallpaper('#f4e7c8', '#d98c6a'), roof: roofPrint(C.roof, C.roofDeep),
      doorRight: { z: CT.d * 0.62, w: 2.0, h: 3.5 }, windows: [[-4.2, 2.4, 2.2, 2.0], [3.6, 2.4, 2.2, 2.0]], backWindows: [[-2.6, 2.6, 2.6, 2.0]] });
    // the side door: a plank leaf hinged at the hole's edge, swung open into the yard
    doorLeaf = new THREE.Group(); doorLeaf.position.set(CT.w / 2 + 0.05, 0.06, CT.d * 0.62 - 1.0); cottage.add(doorLeaf);
    const leaf = card(rect(-2.0, 0, 0, 3.44), planks(C.wood, C.woodDeep, { dir: 'v', step: 0.5 }), { back: planks(C.woodDeep, C.timber, { dir: 'v', step: 0.5 }) }); leaf.rotation.y = Math.PI / 2; doorLeaf.add(leaf);
    doorLeaf.rotation.y = 1.9;
    // window frames (cards a hair proud of the wall, cut as frames: the holes stay holes)
    for (const [x, y, ww, hh] of [[-4.2, 2.4, 2.2, 2.0], [3.6, 2.4, 2.2, 2.0]]) {
      const fr = card(rect(x - ww / 2 - 0.22, y - 0.22, x + ww / 2 + 0.22, y + hh + 0.22), (P) => { P.fill(C.timber); P.layer((gg) => { const { box } = P; gg.fillRect(box.x0, box.y1 - 0.18, box.w, 0.25); }, C.roofSnow, { depth: 0.4 }); }, { holes: [rect(x - ww / 2, y, x - 0.06, y + hh * 0.48), rect(x + 0.06, y, x + ww / 2, y + hh * 0.48), rect(x - ww / 2, y + hh * 0.52, x - 0.06, y + hh), rect(x + 0.06, y + hh * 0.52, x + ww / 2, y + hh)] });
      fr.position.z = CT.d + 0.06; cottage.add(fr);
    }
    cottage.userData.h = put(null, null, { node: cottage, height: CT.wallH + CT.roofH, x: CT.x, z: CT.z, yaw: 0 });
    // warm light inside for the evening (the mood's lamps: off by day)
    H.lamp(CT.x + 0.5, 3.4, CT.z + CT.d - 2.0, 1.4);
    // the barn: red boards, a big printed door, sheaves before it
    barn = house({ w: 13, d: 9, wallH: 5.4, roofH: 4.2, outside: (P) => { planks(C.barn, C.barnDeep, { dir: 'v', step: 0.6 })(P); P.layer((gg) => { gg.fillRect(-2.2, 0, 4.4, 4.2); }, C.barnDeep, { depth: 0.8 }); P.layer((gg) => { gg.lineWidth = 0.22; gg.strokeStyle = C.barnTrim; gg.strokeRect(-2.1, 0.1, 4.2, 4.0); gg.beginPath(); gg.moveTo(-2.1, 0.1); gg.lineTo(2.1, 4.1); gg.moveTo(2.1, 0.1); gg.lineTo(-2.1, 4.1); gg.stroke(); }, C.barnTrim, { depth: 0.5 }); }, roof: roofPrint('#7a6a5a', '#5a4a3a'), chimney: false });
    put(null, null, { node: barn, height: 9.6, x: -20, z: -14, yaw: 0 });
    const sheaf = () => piece((gg, ink) => { gg.fillStyle = ink(C.hay); for (let k = -4; k <= 4; k++) ribbon(gg, [[k * 0.05, 0], [k * 0.12, 0.9], [k * 0.2, 1.7]], 0.16, 0.1); gg.fillStyle = ink(C.hayDeep); D2.rect(gg, -0.36, 0.7, 0.72, 0.16, 0.05); }, 2.0, 1.9, 'sheaf', { gap: C.hayDeep });
    for (const [x, z] of [[-26.5, -2.4], [-25.2, -3.0], [-14.6, -2.6], [-13.4, -3.2], [-12.2, -2.2]]) { const [p, pa] = sheaf(); put(p, pa, { x, z, cross: 'half', sway: 0.2 }); }
    const straw = piece((gg, ink) => { gg.fillStyle = ink(C.straw); blob(gg, [[-1.6, 0], [-1.2, 0.35], [-0.4, 0.55], [0.5, 0.5], [1.3, 0.3], [1.6, 0]]); gg.fillStyle = ink(C.hayDeep, 'print'); for (let k = 0; k < 9; k++) D2.rect(gg, -1.3 + k * 0.3, 0.1, 0.04, 0.3, 0.02); }, 3.4, 0.7, 'straw heap', { gap: C.hayDeep });
    put(straw[0], straw[1], { x: -20, z: -1.6, sway: 0 });
    // the field: dry grass standing out of the snow in rows (stamped prints), a few drifts
    const stalkP = [0, 1, 2].map((v) => piece((gg, ink) => { for (let k = 0; k < 7; k++) { gg.fillStyle = ink(k % 2 ? C.straw : C.hayDeep); ribbon(gg, [[(k - 3) * 0.12, 0], [(k - 3) * 0.2 + v * 0.05, 0.6], [(k - 3) * 0.3 + (k % 3 - 1) * 0.1, 1.15 + (k % 2) * 0.25]], 0.1, 0.04); } gg.fillStyle = ink(C.snow); blob(gg, [[-0.8, 0], [-0.5, 0.22], [0, 0.3], [0.5, 0.22], [0.8, 0]]); }, 1.8, 1.6, 'stalks', { gap: C.hayDeep }));
    const stalkM = stalkP.map(([p, pa]) => ({ p, m: H.printed(p, pa) }));
    for (let row = 0; row < 6; row++) for (let i = 0; i < 9; i++) { const x = -10.5 + i * 1.8 + rr(-0.4, 0.4), z = -8 + row * 1.25 + rr(-0.2, 0.2); if (Math.abs(x + 4) < 1.3 && row > 3) continue; const s = pick(stalkM); put(s.p, null, { x, z, materials: s.m, scale: rr(0.8, 1.05), sway: 0.4 }); }
    // the cow's paddock: rails on posts round a ring (cut cards: the gaps are holes), a haystack
    const fenceSeg = (len) => [rect(-len / 2, 0, len / 2, 1.5), (P) => { const { box } = P; P.fill(C.fence); P.layer((gg) => { for (const y of [0.55, 1.15]) gg.fillRect(box.x0, y, box.w, 0.06); }, C.fenceLit, { depth: 0.4 }); P.layer((gg) => { gg.fillRect(box.x0, 1.4, box.w, 0.12); }, C.roofSnow, { depth: 0.4 }); }];
    const fenceHoles = (len) => [rect(-len / 2 + 0.25, 0.3, len / 2 - 0.25, 0.62), rect(-len / 2 + 0.25, 0.92, len / 2 - 0.25, 1.22)];
    const ring = (cx, cz, r, n, gapAt) => { for (let i = 0; i < n; i++) { if (i === gapAt) continue; const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, x0 = cx + Math.cos(a0) * r, z0 = cz + Math.sin(a0) * r, x1 = cx + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r, len = Math.hypot(x1 - x0, z1 - z0); const [p, pa] = fenceSeg(len); put(p, pa, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, yaw: Math.atan2(z1 - z0, x1 - x0) * -1, holes: fenceHoles(len) }); } };
    ring(14.5, -3.4, 4.6, 10, 2);
    H.dome(17.6, -5.6, { r: 1.9, h: 2.2, n: 4, paint: (P) => { P.gradient(C.hayDeep, C.hay, 0.5); P.marks('tick', { color: C.hayDeep, alpha: 0.6, size: 0.05, density: 0.6, angle: 1.4, width: 1.2 }); P.layer((gg) => { const { box } = P; gg.beginPath(); gg.ellipse((box.x0 + box.x1) / 2, box.y1, box.w * 0.4, box.h * 0.25, 0, 0, 7); gg.fill(); }, C.roofSnow, { depth: 0.6 }); } });
    // the pig sty: a low pen and a small shed (a solid house too)
    for (const [x, z, yaw, len] of [[29.0, -0.6, 0, 2.0], [32.4, -0.6, 0, 1.6], [28, -3.1, Math.PI / 2, 5], [33, -3.1, Math.PI / 2, 5]]) { const [p, pa] = fenceSeg(len); put(p, pa, { x, z, yaw, holes: fenceHoles(len), scale: 0.8 }); }
    sty = house({ w: 4.4, d: 3.0, wallH: 2.1, roofH: 1.4, ov: 0.25, outside: planks(C.wood, C.woodDeep, { dir: 'v', step: 0.4 }), roof: roofPrint('#8a7058', '#6a5440'), chimney: false });
    put(null, null, { node: sty, height: 3.5, x: 31.5, z: -9.0, yaw: 0 });
    // the fox's tree at the forest edge: a bare oak with snow on its limbs
    const oak = piece((gg, ink) => {
      gg.fillStyle = ink(C.bark); ribbon(gg, [[0, -0.1], [0.2, 3], [0, 6.2]], 1.3, 0.7);
      for (const [x1, y1, w] of [[-3.6, 8.4, 0.5], [3.4, 8.8, 0.5], [-1.6, 9.6, 0.4], [1.5, 9.8, 0.4], [-4.6, 6.6, 0.36], [4.6, 7.0, 0.36]]) ribbon(gg, [[0, 4.6], [x1 * 0.5, (4.6 + y1) / 2], [x1, y1]], w, 0.14);
      gg.fillStyle = ink(C.roofSnow); for (const [x1, y1] of [[-3.6, 8.4], [3.4, 8.8], [-1.6, 9.6], [1.5, 9.8], [-4.6, 6.6], [4.6, 7.0]]) { D2.ell(gg, x1 * 0.75, 4.6 + (y1 - 4.6) * 0.75 + 0.18, 0.5, 0.14); D2.ell(gg, x1 * 0.98, y1 + 0.12, 0.3, 0.1); }
      gg.fillStyle = ink(C.barkLit, 'print'); ribbon(gg, [[-0.25, 0.3], [-0.05, 3]], 0.3, 0.16);
    }, 10.4, 10.4, 'oak', { gap: C.twig });
    foxTree = put(oak[0], oak[1], { x: 49.5, z: -2.6, cross: true, sway: 0.06 });
    // pines: three prints stamped many times (the forest at the end, the woods behind the cottage and along the back)
    const pineP = [0, 1, 2].map((v) => piece((gg, ink) => {
      const h = 6.5 + v * 0.8; gg.fillStyle = ink(C.bark); D2.rect(gg, -0.22, -0.1, 0.44, 1.2, 0.05);
      for (let k = 0; k < 4; k++) { const y0 = 0.8 + k * (h - 1.2) / 4.2, wd = 2.4 - k * 0.5, top = y0 + 2.0; gg.fillStyle = ink(k % 2 ? C.pine : C.pineDeep); blob(gg, [[-wd, y0], [-wd * 0.5, y0 + 0.25], [0, top], [wd * 0.5, y0 + 0.25], [wd, y0], [0, y0 + 0.2]], 0.4); gg.fillStyle = ink(C.roofSnow); blob(gg, [[-wd * 0.62, y0 + 0.34], [-wd * 0.3, y0 + 0.56], [0, top - 0.25], [wd * 0.3, y0 + 0.56], [wd * 0.62, y0 + 0.34], [0, y0 + 0.75]], 0.6); }
    }, 5.2, 8.8, 'pine', { gap: C.pineDeep }));
    const pineM = pineP.map(([p, pa]) => ({ p, m: H.printed(p, pa, { cross: true }) }));
    const pine = (x, z, s = 1) => { const q = pick(pineM); put(q.p, null, { x, z, materials: q.m, cross: true, scale: s * rr(0.85, 1.15), sway: 0.05 }); };
    for (let i = 0; i < 30; i++) pine(rr(38, 64), rr(-24, -3.5), 1.1);
    for (const [x, z] of [[44.5, -3.6], [58, -4.0], [62, -1.0]]) pine(x, z, 1.0);
    for (let i = 0; i < 22; i++) pine(rr(-64, -26), rr(-26, -11), 1.05);
    for (let i = 0; i < 26; i++) { const x = rr(-30, 38); pine(x, rr(-28, -17), 1.15); }
    for (const [x, z] of [[-56, -2], [-58, 4], [-30, -8], [-6, -13], [24, -11], [8, -12]]) pine(x, z, 0.95);
    // snow drifts: nested sails along the road's far side and in the corners
    const drift = (w, h) => [P2.shape.hill(R, { w, h, bumps: 2 }), (P) => { P.gradient(C.snowShade, C.snowLit, 0.2); P.innerShade('#4a4a7a', { alpha: 0.18, blurPx: 10 }); }];
    for (const [x, z, w] of [[-40, 11, 6], [12, 12, 6], [30, 12.5, 5], [-20, 12, 6]]) { const [p, pa] = drift(w, 0.9); put(p, pa, { x, z, yaw: 0 }); }
  });

  // ---- the kitchen inside the cottage: table, oven, tray (rise with the opening; seen only from inside) ----------------------------
  const CT = COTTAGE, IN = { x: CT.x, z: CT.z };
  let oven = null, ovenDoor = null, table = null, dough = null, cutter = null, tray = null;
  stage.build('kitchen', () => {
    // the floor: planks laid on the page inside the walls (not a set: it is the house's own floor)
    const fl = makeCard(rect(-CT.w / 2 - 0.05, -0.05, CT.w / 2 + 0.05, CT.d + 0.05), { paint: planks(C.floor, C.floorDeep, { dir: 'v', step: 0.7 }), paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: 26, seed: 99, back: false, folds: [], contact: null, tone: 0 });
    fl.rotation.x = -Math.PI / 2; fl.position.set(IN.x, FLOOR_Y, IN.z + CT.d + 0.05); fl.castShadow = false; fl.receiveShadow = true; H.scene.add(fl);
    // the table: an open timber platform (legs cut free), its top level as it rises
    const legs = [[-2.3, 0], [2.3, 0], [2.3, 1.62], [1.95, 1.62], [1.95, 0.25], [-1.95, 0.25], [-1.95, 1.62], [-2.3, 1.62]];
    table = platform({ w: 4.6, d: 2.6, h: 1.62, paper: H.paper, facePts: legs, supportPts: legs.map(([x, y]) => [x * 0.9, y - 1.62]), paints: { face: planks(C.wood, C.woodDeep), deck: planks(C.woodLit, C.wood, { dir: 'v', step: 0.45 }), support: planks(C.woodDeep, C.timber) }, print: { pxPerUnit: 48 } });
    put(null, null, { node: table, height: 1.7, x: IN.x - 1.0, z: IN.z + 4.6, yaw: 0, level: true });
    // the oven: a solid iron box, its door a hole (dark and glowing inside: it is hot), the leaf hinged at the bottom
    oven = new THREE.Group(); const ow = 3.0, od = 2.4, oh = 3.0;
    const iron = (P) => { P.gradient(C.iron, C.ironLit, 0.6); P.layer((gg) => { const { box } = P; gg.fillRect(box.x0, box.y1 - 0.25, box.w, 0.25); gg.fillRect(box.x0, box.y0, box.w, 0.3); }, '#3a3a40', { depth: 0.5 }); P.innerShade('#101018', { alpha: 0.3, blurPx: 8 }); };
    const ofront = card(rect(-ow / 2, 0, ow / 2, oh), iron, { holes: [rect(-0.9, 0.9, 0.9, 2.3)], back: (P) => P.fill('#2a1a14') }); ofront.position.z = od;
    const oside = (sd) => { const m = card(sd < 0 ? rect(0, 0, od, oh) : rect(-od, 0, 0, oh), iron, { back: (P) => P.fill('#2a1a14') }); m.position.x = sd * ow / 2; m.rotation.y = sd * Math.PI / 2; return m; };
    const otop = card(rect(-ow / 2, 0, ow / 2, od), (P) => { P.fill('#3a3a42'); P.layer((gg) => { D2.ell(gg, -0.7, 1.2, 0.45, 0.45); D2.ell(gg, 0.7, 1.2, 0.45, 0.45); }, '#26262c', { depth: 0.4 }); }); otop.rotation.x = -Math.PI / 2; otop.position.y = oh;
    const oback = card(rect(-ow / 2, 0, ow / 2, oh), (P) => { P.gradient(C.fire, '#ffd27a', 0.5); }, { back: iron });        // the hot inside, seen through the door
    const ofloor = card(rect(-ow / 2, 0, ow / 2, od), (P) => P.fill('#3a2418')); ofloor.rotation.x = -Math.PI / 2; ofloor.position.y = 0.9;
    const pipe = new THREE.Group(); pipe.position.set(0.6, oh, 0.7); for (let k = 0; k < 4; k++) { const pv = new THREE.Group(); pv.rotation.y = k * Math.PI / 2; const m = card(rect(-0.25, 0, 0.25, 5), iron); m.position.z = 0.25; pv.add(m); pipe.add(pv); }
    oven.add(ofront, oside(-1), oside(1), otop, oback, ofloor, pipe);
    ovenDoor = new THREE.Group(); ovenDoor.position.set(0, 0.9, od + 0.06); oven.add(ovenDoor);
    const leafO = card(rect(-0.95, 0, 0.95, 1.45), (P) => { P.gradient('#55555e', '#70707a', 0.5); P.layer((gg) => { gg.fillRect(-0.6, 1.05, 1.2, 0.14); }, '#c9a24a', { depth: 0.4 }); }, { back: (P) => P.fill('#2a2a30') });
    ovenDoor.add(leafO);
    put(null, null, { node: oven, height: 3.0, x: IN.x + 4.6, z: IN.z + 1.0, yaw: 0, level: true });
    // a shelf on the left wall with jars and plates; a hanging pan; a chair each side of the table
    const shelf = piece((gg, ink) => { gg.fillStyle = ink(C.woodDeep); D2.rect(gg, -1.6, 0, 3.2, 3.4, 0.06); gg.fillStyle = ink(P2.shade(C.woodDeep, -0.25)); for (const y of [1.3, 2.3]) D2.rect(gg, -1.4, y, 2.8, 0.85, 0.03); gg.fillStyle = ink(C.wood); D2.rect(gg, -1.4, 0.15, 1.3, 0.95, 0.04); D2.rect(gg, 0.1, 0.15, 1.3, 0.95, 0.04); for (const y of [1.3, 2.3]) for (let k = 0; k < 4; k++) { gg.fillStyle = ink([C.red, C.cream, C.gold, C.green][(k + y * 2) % 4 | 0]); D2.rect(gg, -1.25 + k * 0.68, y + 0.02, 0.48, 0.5 + (k % 2) * 0.2, 0.1); } gg.fillStyle = ink(C.woodLit); D2.rect(gg, -1.7, 3.3, 3.4, 0.2, 0.04); }, 3.6, 3.7, 'dresser');
    put(shelf[0], shelf[1], { x: IN.x - 5.8, z: IN.z + 0.6, yaw: 0, sway: 0 });
    const chair = () => piece((gg, ink) => { gg.fillStyle = ink(C.woodDeep); D2.rect(gg, -0.7, 0, 0.2, 2.4, 0.04); D2.rect(gg, 0.5, 0, 0.2, 2.4, 0.04); D2.rect(gg, -0.7, 1.0, 1.4, 0.2, 0.04); D2.rect(gg, -0.7, 2.1, 1.4, 0.3, 0.06); gg.fillStyle = ink(C.red); D2.rect(gg, -0.6, 1.2, 1.2, 0.18, 0.06); }, 1.7, 2.6, 'chair');
    for (const dx of [-4.6, 2.6]) { const [p, pa] = chair(); put(p, pa, { x: IN.x + dx, z: IN.z + 3.2, yaw: 0, sway: 0 }); }
  });
  // on the table (flat cards on the table's top, shown when the story reaches them)
  const TOP = 1.62 + 0.09, TX = IN.x - 1.0, TZ = IN.z + 4.6 - 1.3;
  dough = card([[-1.1, -0.7], [1.0, -0.8], [1.2, 0.6], [-0.9, 0.75]], (P) => { P.gradient('#e8c89a', '#f2dab0', 0.4); P.innerShade('#8a5a2a', { alpha: 0.2, blurPx: 8 }); }, { ppu: 60 });
  dough.rotation.x = -Math.PI / 2; dough.position.set(TX - 0.6, TOP, TZ); H.scene.add(dough);
  tray = card(rect(-0.85, -1.05, 0.85, 1.05), (P) => { P.gradient('#8a8a96', '#a8a8b4', 0.5); P.layer((gg) => { const { box } = P; gg.fillRect(box.x0 + 0.08, box.y0 + 0.08, box.w - 0.16, box.h - 0.16); }, '#9a9aa6', { depth: 0.5 }); }, { ppu: 60 });
  tray.rotation.x = -Math.PI / 2; tray.position.set(TX + 1.0, TOP, TZ + 0.1); H.scene.add(tray);
  cutter = card([[-0.3, 0], [0.3, 0], [0.3, 0.15], [-0.3, 0.15]], (P) => P.fill('#c0c4cc'), { ppu: 60 });
  cutter.position.set(TX - 0.6, TOP, TZ - 0.2); H.scene.add(cutter);
  const pin = card(rect(-0.9, 0, 0.9, 0.22), (P) => { P.gradient(C.woodLit, C.wood, 0.5); }, { ppu: 60 }); pin.position.set(TX - 0.9, TOP, TZ + 0.6); pin.rotation.y = 0.3; H.scene.add(pin);

  return { C, cottage, barn, sty, foxTree, doorLeaf, oven, ovenDoor, table, dough, cutter, tray, pin, tableTop: [TX, TOP, TZ], trayAt: [TX + 1.0, TOP + 0.04, TZ + 0.1], roadZ };
}
