// 크리스마스 전날 밤 / the world: two sets on one page, far apart (the lens cuts between them at a scene change, the
// way a book turns to the next spread), every piece drawn here.
//   'yard'  a snowy yard at night: the house (a solid folded volume: four walls, two gables, two roof slopes, a chimney
//           box, the child's window cut through with its shutters and a lit room behind), a picket fence, snowy firs,
//           far hills and the night sky with the moon; the team lands here and on the roof ridge.
//   'room'  the room inside, at x = RX: the bed against the back wall, the window (cut through: the night outside
//           behind it, shutters and a sash that opens), the chimney breast (a solid box, its fire-hole cut through,
//           a dark firebox behind) with the mantel and the stockings, the tree, the rug.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, line, D2 } from '../../lib/actor.js';
import { C } from './ink.js';

export const RX = 100;                       // the room's x on the page
export const HOUSE = { x: 0, z: -2.5, w: 11, d: 7, wallH: 7.4, roofH: 3.2, oh: 0.5, chim: [-3.4, -7.4] };
HOUSE.ridgeY = HOUSE.wallH + HOUSE.roofH; HOUSE.ridgeZ = HOUSE.z - HOUSE.d / 2;
export const WIN = { x: 0, y0: 4.5, y1: 6.5, w: 1.7 };      // the child's window, upstairs in the middle (yard)
export const ROOM = { back: -7, fire: [RX + 5.5, -5.6], win: [RX - 1.8, 1.2, 5.2, 3.6], bed: [RX - 9, -6.8], tree: [RX + 11.4, -4.6], mantelY: 5.0 };

export function buildWorld(H, stage) {
  const R = P2.rng(1224), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const ink = (c) => c;
  const piece = (draw, w, h, name, { depth = 0.8, soft = 0.22, shade = '#2a2440', gap = '#3a3a52', lip = 0.5, lipColor = '#f2f0f8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(30, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const card = (pts, paint, o = {}) => makeCard(pts, { ...H.cardOpts(0, 0, 1, null, o.res ?? 1), paint, folds: [], contact: null, back: o.back ?? 'kraft', holes: o.holes || null, edgeWidth: o.edge ?? 0.04, tone: 0.02 });
  const rect = (w, h, x0 = -w / 2, y0 = 0) => [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
  const dark = (col) => (P) => { P.fill(col); P.innerShade('#000000', { alpha: 0.3, blurPx: 10 }); };
  const flat = (poly, paint, ppu, y, name) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 70 + name.length, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  let EDGE = 0.05;

  // ---- the page: snow ------------------------------------------------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes, drifts }) => {
    washes([C.wash, C.washPale, C.washDeep, C.washPale, C.wash]);
    // the trodden path from the gate to the door
    g.fillStyle = P2.rgba(C.path, 0.85);
    g.beginPath(); g.moveTo(X(-1.1), Z(15)); g.bezierCurveTo(X(-1.5), Z(7), X(-0.9), Z(1), X(-1.0), Z(-2.4)); g.lineTo(X(1.0), Z(-2.4)); g.bezierCurveTo(X(0.9), Z(1), X(1.5), Z(7), X(1.1), Z(15)); g.closePath(); g.fill();
    for (let k = 0; k < 34; k++) { const z = 14.5 - k * 0.48, x = (k % 2 ? 0.3 : -0.3) + Math.sin(k) * 0.1; g.fillStyle = P2.rgba(C.snowDeep, 0.5); g.beginPath(); g.ellipse(X(x), Z(z), 0.12 * ppu, 0.2 * ppu, 0, 0, 7); g.fill(); }
    for (let k = 0; k < 2200; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(C.snowShade, 0.55) : P2.rgba('#ffffff', 0.8);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { g.strokeStyle = P2.rgba(C.snowDeep, 0.35); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 4, y); g.quadraticCurveTo(x, y - 2.5, x + 4, y); g.stroke(); }, { n: 5000, inside: 0.5, outside: 0.05 });
  }, { ppu: 24, seed: 41 });

  // ---- pieces -------------------------------------------------------------------------------------------------------
  const firPiece = (h, { snowy = true, lights = false } = {}) => {
    const tiers = 5, w = h * 0.62;
    return piece((g2) => {
      g2.fillStyle = C.bark; D2.rect(g2, -0.25, 0, 0.5, h * 0.16);
      for (let i = 0; i < tiers; i++) {
        const y0 = h * (0.1 + i * 0.165), y1 = y0 + h * 0.3, ww = w * (1 - i * 0.17) / 2;
        g2.fillStyle = i % 2 ? C.fir : C.firDeep; blob(g2, [[-ww, y0], [-ww * 0.55, y0 + h * 0.07], [0, y1], [ww * 0.55, y0 + h * 0.07], [ww, y0], [0, y0 + h * 0.04]], 0.6);
        if (snowy) { g2.fillStyle = C.snow; blob(g2, [[-ww * 0.86, y0 + h * 0.02], [-ww * 0.5, y0 + h * 0.08], [0, y1 - h * 0.02], [ww * 0.5, y0 + h * 0.08], [ww * 0.86, y0 + h * 0.02], [ww * 0.4, y0 + h * 0.06], [0, y1 - h * 0.09], [-ww * 0.4, y0 + h * 0.06]], 0.5); }
      }
    }, w + 0.6, h * 1.08, 'fir', { depth: 0.7, gap: C.firDeep });
  };
  const hill = (k, w) => { const col = [C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 7 - k * 1.6, bumps: 2 + k }), (P) => {
    const { box, r } = P;
    P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.06), 0);
    P.layer((g2) => { for (let i = 0; i < 22; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.2 + r() * 0.45) * box.h, s = 0.6 + r() * 0.6; D2.poly(g2, [[x - 0.5 * s, y], [x, y + 1.6 * s], [x + 0.5 * s, y]]); } }, P2.shade(col, -0.22), { depth: 0.5 });
    P.innerShade('#2a2a50', { alpha: 0.2, blurPx: 10 });
  }]; };

  // ---- the yard ------------------------------------------------------------------------------------------------------
  const yard = {};
  stage.build('yard', () => {
    EDGE = 0.05;
    const { w, d, wallH, roofH, oh } = HOUSE, phi = Math.atan2(roofH, d / 2), S = Math.hypot(d / 2, roofH), L = S + oh;
    const node = new THREE.Group(); node.name = 'house';
    const inside = '#3b2f2c';
    const sill = (P2c, x, y, ww) => { P2c.fillStyle = C.snow; D2.rect(P2c, x - ww / 2 - 0.15, y - 0.12, ww + 0.3, 0.2, 0.08); };
    const litWindow = (g2, x, y, ww, hh) => {
      g2.fillStyle = C.trim; D2.rect(g2, x - ww / 2 - 0.14, y - 0.14, ww + 0.28, hh + 0.28, 0.06);
      g2.fillStyle = C.lit; D2.rect(g2, x - ww / 2, y, ww, hh, 0.04);
      g2.fillStyle = C.litDeep; D2.rect(g2, x - ww / 2, y, ww, hh * 0.3, 0.04);
      g2.fillStyle = C.trim; D2.rect(g2, x - 0.05, y, 0.1, hh); D2.rect(g2, x - ww / 2, y + hh * 0.5 - 0.05, ww, 0.1);
      sill(g2, x, y, ww);
    };
    const wallPaint = (draw, glows) => (P) => {
      const { box, r } = P;
      P.gradient(C.wallDeep, C.wallLit, 0.1);
      P.draw((g2) => { g2.fillStyle = P2.rgba(C.wallDeep, 0.45); for (let y = 0.35; y < box.h; y += 0.5) for (let x = box.x0 + ((y * 2) % 1) * 0.6; x < box.x1; x += 1.0) D2.rect(g2, x, y, 0.9, 0.08); });
      P.parts((g2, ik) => draw(g2, ik), { depth: 0.7 });
      if (glows) P.glow((gc) => glows(gc));
      P.innerShade('#2a1a20', { alpha: 0.25, blurPx: 10 });
    };
    // the front wall: door with a wreath, two lit windows below, two lit windows above; the child's window is CUT
    const front = card(rect(w, wallH), wallPaint((g2) => {
      g2.fillStyle = C.trim; D2.rect(g2, -1.05, 0, 2.1, 3.55, 0.1);
      g2.fillStyle = C.door; D2.rect(g2, -0.9, 0, 1.8, 3.4, 0.9);
      g2.fillStyle = C.doorDeep; D2.rect(g2, -0.7, 0.3, 0.6, 1.2, 0.08); D2.rect(g2, 0.1, 0.3, 0.6, 1.2, 0.08);
      g2.fillStyle = C.wreath; D2.ell(g2, 0, 2.5, 0.48, 0.48); g2.fillStyle = C.door; D2.ell(g2, 0, 2.5, 0.22, 0.22);
      g2.fillStyle = C.berry; for (let k = 0; k < 6; k++) D2.ell(g2, Math.cos(k) * 0.36, 2.5 + Math.sin(k) * 0.36, 0.06, 0.06); D2.ell(g2, 0, 2.08, 0.16, 0.1);
      for (const x of [-3.4, 3.4]) litWindow(g2, x, 1.3, 1.5, 1.8);
      for (const x of [-3.4, 3.4]) litWindow(g2, x, WIN.y0, 1.5, 1.8);
      g2.fillStyle = C.trim; D2.rect(g2, -WIN.w / 2 - 0.16, WIN.y0 - 0.16, WIN.w + 0.32, WIN.y1 - WIN.y0 + 0.32, 0.06);
      sill(g2, 0, WIN.y0, WIN.w);
    }, (gc) => { for (const x of [-3.4, 3.4]) for (const y of [1.3, WIN.y0]) { gc.fillRect(x - 0.75, y, 1.5, 1.8); } }),
    { holes: [rect(WIN.w, WIN.y1 - WIN.y0, -WIN.w / 2, WIN.y0)], back: dark(inside) });
    front.name = 'house front'; node.add(front);
    const back = card(rect(w, wallH), wallPaint((g2) => { for (const x of [-3, 3]) litWindow(g2, x, 3.0, 1.4, 1.7); }, (gc) => { for (const x of [-3, 3]) gc.fillRect(x - 0.7, 3.0, 1.4, 1.7); }), { back: dark(inside) });
    back.position.z = -d; back.rotation.y = Math.PI; back.name = 'house back'; node.add(back);
    const gablePts = [[-d / 2, 0], [d / 2, 0], [d / 2, wallH], [0, wallH + roofH], [-d / 2, wallH]];
    for (const sd of [-1, 1]) {
      const gw = card(gablePts, wallPaint((g2) => { litWindow(g2, 0, 4.6, 1.3, 1.6); litWindow(g2, 0, 1.4, 1.3, 1.6); }, (gc) => { gc.fillRect(-0.65, 4.6, 1.3, 1.6); gc.fillRect(-0.65, 1.4, 1.3, 1.6); }), { back: dark(inside) });
      gw.position.set(sd * w / 2, 0, -d / 2); gw.rotation.y = sd * Math.PI / 2; gw.name = `house gable ${sd}`; node.add(gw);
    }
    // the roof: two slopes from the eaves to the ridge, snow on them, slate showing at the eave
    const roofPaint = (P) => {
      const { box, r } = P;
      P.gradient(C.snowShade, C.snow, 0);
      P.layer((g2) => { g2.beginPath(); g2.moveTo(box.x0 - 0.1, box.y0 - 0.1); g2.lineTo(box.x1 + 0.1, box.y0 - 0.1); g2.lineTo(box.x1 + 0.1, box.y0 + 0.5); for (let x = box.x1; x > box.x0; x -= 0.5) g2.quadraticCurveTo(x - 0.25, box.y0 + 0.2 + r() * 0.12, x - 0.5, box.y0 + 0.5 + r() * 0.1); g2.closePath(); g2.fill(); }, C.roof, { depth: 0.6 });
      P.layer((g2) => { for (let x = box.x0 + 0.3; x < box.x1; x += 0.45 + r() * 0.3) { const l = 0.25 + r() * 0.35; D2.poly(g2, [[x - 0.07, box.y0 + 0.12], [x, box.y0 + 0.12 - l * 0.4], [x + 0.07, box.y0 + 0.12]]); } }, '#e8eef8', { depth: 0.4 });
      P.marks('dot', { color: '#ffffff', alpha: 0.6, size: 0.02, density: 0.3 });
      P.innerShade('#2a2a50', { alpha: 0.2, blurPx: 10 });
    };
    for (const sd of [0, 1]) {
      const pv = new THREE.Group(); pv.position.z = -d / 2; pv.rotation.y = sd * Math.PI; node.add(pv);
      const sl = card(rect(w + 2 * oh, L), roofPaint, { back: dark(C.roofDeep), res: 0.9 });
      sl.position.set(0, wallH - oh * Math.sin(phi), d / 2 + oh * Math.cos(phi)); sl.rotation.x = -(Math.PI / 2 - phi); sl.name = `roof ${sd}`; pv.add(sl);
    }
    // the chimney: a box on the back slope, open at the top (its inside sooty dark: a hole)
    {
      const cw = 1.3, top = HOUSE.ridgeY + 1.5, base = HOUSE.ridgeY - 2.6, ch = top - base, cx = HOUSE.chim[0], cz = HOUSE.chim[1] - HOUSE.z;
      const brick = (P) => { P.fill(C.wallDeep); P.draw((g2) => { g2.fillStyle = P2.rgba(C.wallLit, 0.5); for (let y = 0.1; y < ch; y += 0.32) for (let x = -cw / 2 + ((y * 3) % 1) * 0.3; x < cw / 2; x += 0.55) D2.rect(g2, x, y, 0.48, 0.24, 0.03); }); P.layer((g2) => { blob(g2, [[-cw / 2 - 0.08, ch - 0.25], [-cw / 2 - 0.08, ch + 0.02], [0, ch + 0.06], [cw / 2 + 0.08, ch + 0.02], [cw / 2 + 0.08, ch - 0.25], [0, ch - 0.15]]); }, C.snow, { depth: 0.5 }); P.innerShade('#1a1020', { alpha: 0.3, blurPx: 8 }); };
      for (let k = 0; k < 4; k++) {
        const pv = new THREE.Group(); pv.position.set(cx, base, cz); pv.rotation.y = k * Math.PI / 2; node.add(pv);
        const wc = card(rect(cw, ch + 0.06), brick, { back: dark(C.soot) }); wc.position.z = cw / 2; wc.name = `chimney ${k}`; pv.add(wc);
      }
    }
    // behind the child's window: a lit room (a warm card inside the box) and the two shutters on the wall
    const room = card(rect(3.4, 3.0), (P) => { P.fill(C.lit); P.layer((g2) => { D2.rect(g2, -1.7, 0, 3.4, 0.9); }, C.litDeep, { depth: 0.5 }); P.glow((gc) => { gc.fillStyle = '#c8c8c8'; gc.fillRect(-1.7, 0, 3.4, 3.0); }); }, { back: dark(inside) });
    room.position.set(0, WIN.y0 - 0.6, -1.6); room.name = 'lit room'; node.add(room);
    const shutterPaint = (P) => { P.gradient('#5d6a7e', '#6f7d92', 0); P.draw((g2) => { g2.strokeStyle = 'rgba(40,40,60,0.5)'; g2.lineWidth = 0.04; for (let y = 0.2; y < 2; y += 0.22) { g2.beginPath(); g2.moveTo(-0.38, y); g2.lineTo(0.38, y); g2.stroke(); } }); P.innerShade('#1a1a30', { alpha: 0.25, blurPx: 6 }); };
    yard.shutters = [-1, 1].map((sd) => {
      const pv = new THREE.Group(); pv.position.set(sd * (WIN.w / 2 + 0.02), WIN.y0 - 0.02, 0.07); node.add(pv);
      const sh = card(rect(WIN.w / 2 + 0.02, WIN.y1 - WIN.y0 + 0.04, sd > 0 ? -(WIN.w / 2 + 0.02) : 0), shutterPaint, { back: shutterPaint }); sh.name = `shutter ${sd}`; pv.add(sh);
      pv.userData.sd = sd; return pv;
    });
    for (const o of node.children) o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    yard.house = H.popup(null, null, { node, height: HOUSE.ridgeY, x: HOUSE.x, z: HOUSE.z, yaw: 0, sway: 0, level: true });
    yard.houseNode = node;
    H.glowing(node);

    // the fence: one print stamped on every section
    const fencePiece = piece((g2) => {
      g2.fillStyle = C.fenceDeep; D2.rect(g2, -2, 0.5, 4, 0.18); D2.rect(g2, -2, 1.1, 4, 0.18);
      for (let x = -1.8; x <= 1.81; x += 0.6) { g2.fillStyle = C.fence; D2.poly(g2, [[x - 0.2, 0], [x + 0.2, 0], [x + 0.2, 1.45], [x, 1.7], [x - 0.2, 1.45]]); g2.fillStyle = C.snow; blob(g2, [[x - 0.24, 1.42], [x, 1.78], [x + 0.24, 1.42], [x, 1.5]], 0.6); }
    }, 4.3, 1.9, 'fence', { gap: C.fenceDeep });
    const fm = H.printed(fencePiece[0], fencePiece[1]);
    for (let x = -18; x <= 18; x += 4) { if (Math.abs(x) < 2.5) continue; H.popup(fencePiece[0], fencePiece[1], { x: x + (x > 0 ? 0.5 : -0.5), z: 14.5, yaw: 0, materials: fm, sway: 0, edge: EDGE }); }
    // firs: three prints, many trees
    const firs = [firPiece(7), firPiece(9), firPiece(5.5)].map(([pts, paint]) => ({ pts, paint, m: H.printed(pts, paint, { cross: true }) }));
    const fir = (x, z, k, s = 1) => { const f = firs[k]; H.popup(f.pts, f.paint, { x, z, cross: true, scale: s, materials: f.m, sway: 0.08, edge: EDGE }); };
    for (const [x, z, k, s] of [[-10, -6, 1, 1], [-13.5, -1.5, 0, 1], [-8.6, 2.6, 2, 0.9], [-17, -9, 1, 1.1], [-15, 5, 2, 1], [9.6, -5.5, 0, 1.05], [13.4, -1, 1, 1], [8.8, 3.2, 2, 0.85], [17, -8, 0, 1.1], [16, 5.5, 2, 1],
      [-5, -14, 1, 1.2], [4, -15, 0, 1.2], [12, -13, 1, 1.1], [-13, -14, 0, 1.15], [0, -18, 1, 1.3], [-21, -4, 1, 1.2], [21, -3, 0, 1.2], [-22, 7, 2, 1.1], [22, 8, 2, 1.1], [-8, -20, 0, 1.3], [9, -20, 1, 1.3]]) fir(x, z, k, s);
    // snow mounds near the lens
    const mound = piece((g2) => { g2.fillStyle = C.snowShade; blob(g2, [[-1.6, 0], [-1.2, 0.5], [-0.3, 0.8], [0.6, 0.7], [1.3, 0.4], [1.6, 0]]); g2.fillStyle = C.snow; blob(g2, [[-1.4, 0.1], [-1.0, 0.55], [-0.3, 0.76], [0.4, 0.62], [0.2, 0.3], [-0.6, 0.2]]); }, 3.4, 1.0, 'snow mound', { gap: C.snowShade, depth: 0.5 });
    const mm = H.printed(mound[0], mound[1]);
    for (const [x, z] of [[-15, 10], [14, 11], [-8, 17.5], [6, 18], [-20, 13], [19, 14]]) H.popup(mound[0], mound[1], { x, z, materials: mm, sway: 0, edge: EDGE });
    // far hills and the sky with the moon
    H.stack(-2, -24, [0, 1, 2].map((k) => { const [pts, paint] = hill(k, 80); return { pts, paint, d: k * 2.4, dx: (k % 2 ? 1 : -1) * 6 }; }), { yaw: 0, res: 0.5 });
    const skyPaint = (P) => {
      const { box, r } = P;
      P.gradient(C.skyDeep, C.skyLow, 0);
      P.draw((g2) => { for (let i = 0; i < 260; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.25 + r() * 0.75) * box.h, s = 0.05 + r() * 0.12; g2.fillStyle = P2.rgba(C.star, 0.5 + r() * 0.5); g2.beginPath(); g2.arc(x, y, s, 0, 7); g2.fill(); } });
      P.glow((gc) => { const r2 = P2.rng(5); for (let i = 0; i < 40; i++) { const x = box.x0 + r2() * box.w, y = box.y0 + (0.3 + r2() * 0.7) * box.h; gc.fillStyle = '#9a9a9a'; gc.beginPath(); gc.arc(x, y, 0.1, 0, 7); gc.fill(); } });
    };
    yard.sky = H.popup(rect(110, 44), skyPaint, { x: 0, z: -30, yaw: 0, res: 0.25, sway: 0, edge: 0.0 });
    const moon = piece((g2) => { g2.fillStyle = C.moon; D2.ell(g2, 0, 2.6, 2.5, 2.5); g2.fillStyle = C.moonShade; for (const [x, y, rr2] of [[-0.8, 3.2, 0.5], [0.7, 2.0, 0.6], [0.3, 3.7, 0.3], [-0.4, 1.6, 0.35]]) D2.ell(g2, x, y, rr2, rr2); }, 5.4, 5.4, 'moon', { gap: C.moonShade, depth: 0.5 });
    yard.moon = H.popup(moon[0], (P) => { moon[1](P); P.glow((gc) => { gc.fillStyle = '#ffffff'; gc.beginPath(); gc.arc(0, 2.6, 2.5, 0, 7); gc.fill(); }); }, { x: 15, z: -29, yaw: 0, sway: 0, edge: 0.03 });
    yard.moon.group.position.y = 17; yard.moonAt = [15, 19.6, -29];
    H.glowing(yard.sky.group); H.glowing(yard.moon.group);
  });

  // ---- the room ------------------------------------------------------------------------------------------------------
  const room = {};
  stage.build('room', () => {
    EDGE = 0.025;
    const ZB = ROOM.back, W0 = RX - 14, W1 = RX + 14, WH = 12;
    // the floor and the rug: flat sheets on the page
    flat([[W0, ZB], [W1, ZB], [W1, 7], [W0, 7]], (P) => {
      const { box, r } = P; P.fill(C.floor);
      P.draw((g2) => { for (let y = box.y0; y < box.y1; y += 0.9) { g2.fillStyle = r() < 0.5 ? C.floorDeep : C.floorLit; g2.globalAlpha = 0.5; g2.fillRect(box.x0, y, box.w, 0.06); g2.globalAlpha = 1; for (let x = box.x0 + r() * 4; x < box.x1; x += 3 + r() * 4) { g2.fillStyle = P2.rgba(C.floorDeep, 0.6); g2.fillRect(x, y, 0.05, 0.9); } } });
      P.innerShade('#3a2010', { alpha: 0.25, blurPx: 14 });
    }, 22, 0.03, 'floor');
    const rugPts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; rugPts.push([RX + 3.6 + Math.cos(a) * 6.2, -1.2 + Math.sin(a) * 3.0]); }
    flat(rugPts, (P) => { const { box } = P; P.fill(C.rugLight); P.layer((g2) => { D2.ell(g2, box.x0 + box.w / 2, box.y0 + box.h / 2, box.w / 2 - 0.4, box.h / 2 - 0.4); }, C.rug, { depth: 0.4 }); P.layer((g2) => { D2.ell(g2, box.x0 + box.w / 2, box.y0 + box.h / 2, box.w / 2 - 1.3, box.h / 2 - 1.1); }, C.rugDeep, { depth: 0.4 }); P.innerShade('#3a1010', { alpha: 0.2, blurPx: 10 }); }, 30, 0.06, 'rug');
    // the walls: back (with the window cut through) and two sides
    const [wx, wy0, wy1, ww] = ROOM.win;
    const paperPaint = (P) => {
      const { box, r } = P; P.fill(C.paper);
      P.draw((g2) => { for (let x = box.x0; x < box.x1; x += 1.2) { g2.fillStyle = P2.rgba(C.stripe, 0.8); g2.fillRect(x, 2.2, 0.5, box.h); g2.fillStyle = P2.rgba('#c9a98a', 0.5); for (let y = 2.8; y < box.y1; y += 1.4) { g2.beginPath(); g2.arc(x + 0.85, y + (x % 2.4 ? 0.7 : 0), 0.09, 0, 7); g2.fill(); } } });
      P.layer((g2) => { D2.rect(g2, box.x0 - 0.1, box.y0 - 0.1, box.w + 0.2, 2.3); }, C.wainscot, { depth: 0.6 });
      P.layer((g2) => { D2.rect(g2, box.x0 - 0.1, 2.1, box.w + 0.2, 0.22); }, C.wainDeep, { depth: 0.5 });
      P.innerShade('#3a2010', { alpha: 0.3, blurPx: 16 });
    };
    const backWall = card(rect(28, WH), paperPaint, { holes: [rect(ww, wy1 - wy0, wx - RX - ww / 2, wy0)], back: dark('#5a4a40'), res: 0.8 });
    const bw = H.popup(null, null, { node: (() => { const g = new THREE.Group(); backWall.position.x = 0; g.add(backWall); return g; })(), height: WH, x: RX, z: ZB, yaw: 0, sway: 0, level: true });
    for (const sd of [-1, 1]) {
      const sw = card(rect(14, WH), paperPaint, { back: dark('#5a4a40'), res: 0.7 });
      const g = new THREE.Group(); g.add(sw);
      H.popup(null, null, { node: g, height: WH, x: RX + sd * 14, z: 0, yaw: -sd * Math.PI / 2, sway: 0, level: true });
    }
    // the night outside the window: a card behind the hole (sky, snow, a fir, the moon: lit)
    const view = card(rect(ww + 2, wy1 - wy0 + 2), (P) => {
      const { box } = P; P.gradient(C.skyDeep, C.skyLow, 0);
      P.layer((g2) => { blob(g2, [[box.x0 - 0.2, box.y0 - 0.2], [box.x0 - 0.2, box.y0 + 2.0], [box.x0 + 1.5, box.y0 + 2.4], [box.x1 - 1.2, box.y0 + 1.8], [box.x1 + 0.2, box.y0 + 2.2], [box.x1 + 0.2, box.y0 - 0.2]]); }, C.snow, { depth: 0.5 });
      P.layer((g2) => { D2.poly(g2, [[box.x0 + 0.8, box.y0 + 2.0], [box.x0 + 1.6, box.y0 + 4.6], [box.x0 + 2.4, box.y0 + 2.0]]); }, C.fir, { depth: 0.5 });
      P.layer((g2) => { D2.ell(g2, box.x1 - 1.4, box.y1 - 1.6, 0.7, 0.7); }, C.moon, { depth: 0.4 });
      P.glow((gc) => { gc.fillStyle = '#ffffff'; gc.beginPath(); gc.arc(box.x1 - 1.4, box.y1 - 1.6, 0.7, 0, 7); gc.fill(); gc.fillStyle = '#404040'; gc.fillRect(box.x0, box.y0 + 2.2, box.w, box.h); });
    });
    view.position.set(wx - RX, wy0 - 1, -0.9); bw.pivot.children[0].add(view); H.glowing(bw.group);
    // the shutters (inside, on the window's sides) and the sash (it slides up)
    const shutP = (P) => { P.gradient('#8a6a58', '#9e7c68', 0); P.draw((g2) => { g2.strokeStyle = 'rgba(50,30,20,0.45)'; g2.lineWidth = 0.05; for (let y = 0.3; y < 4; y += 0.3) { g2.beginPath(); g2.moveTo(-0.9, y); g2.lineTo(0.9, y); g2.stroke(); } }); P.innerShade('#2a1a10', { alpha: 0.25, blurPx: 8 }); };
    room.shutters = [-1, 1].map((sd) => {
      const pv = new THREE.Group(); pv.position.set(wx - RX + sd * ww / 2, wy0, 0.12); bw.pivot.children[0].add(pv);
      const sh = card(rect(ww / 2, wy1 - wy0, sd > 0 ? -ww / 2 : 0), shutP, { back: shutP }); pv.add(sh); pv.userData.sd = sd; return pv;
    });
    const sash = card(rect(ww, (wy1 - wy0) / 2 + 0.1), (P) => { const { box } = P; P.fill(C.trim); P.layer((g2) => { D2.rect(g2, box.x0 + 0.15, box.y0 + 0.15, box.w / 2 - 0.22, box.h - 0.3); D2.rect(g2, box.x0 + box.w / 2 + 0.07, box.y0 + 0.15, box.w / 2 - 0.22, box.h - 0.3); }, '#5a6290', { depth: 0.4 }); P.marks('dot', { color: '#ffffff', alpha: 0.5, size: 0.03, density: 0.4 }); });
    sash.position.set(wx - RX, wy0, 0.06); bw.pivot.children[0].add(sash); room.sash = sash; room.sashY = wy0;
    // the chimney breast: a solid box out of the wall, the fire-hole cut through its face, a dark firebox behind
    {
      const [fx, fz] = ROOM.fire, BW = 6.5, BD = fz - ZB, hole = [[-1.7, 0.3], [1.7, 0.3], [1.7, 2.6], [1.2, 3.4], [0, 3.75], [-1.2, 3.4], [-1.7, 2.6]];
      const brickP = (P) => {
        const { box, r } = P; P.fill(C.brick);
        P.draw((g2) => { g2.fillStyle = P2.rgba(C.mortar, 0.7); for (let y = 0; y < box.y1; y += 0.42) g2.fillRect(box.x0, y, box.w, 0.06); for (let y = 0; y < box.y1; y += 0.42) for (let x = box.x0 + ((y / 0.42) % 2) * 0.45; x < box.x1; x += 0.9) g2.fillRect(x, y, 0.06, 0.42); g2.fillStyle = P2.rgba(C.brickDeep, 0.4); for (let i = 0; i < 60; i++) g2.fillRect(box.x0 + r() * box.w, r() * box.y1, 0.8, 0.36); });
        P.innerShade('#2a1010', { alpha: 0.3, blurPx: 10 });
      };
      const g = new THREE.Group();
      const face = card(rect(BW, WH), (P) => { brickP(P); P.layer((g2) => { blob(g2, [[-2.1, 0], [-2.1, 2.7], [-1.4, 3.75], [0, 4.15], [1.4, 3.75], [2.1, 2.7], [2.1, 0], [1.75, 0], [1.75, 2.6], [1.2, 3.42], [0, 3.8], [-1.2, 3.42], [-1.75, 2.6], [-1.75, 0]]); }, C.hearth, { depth: 0.6 }); }, { holes: [hole], back: dark(C.soot) });
      g.add(face);
      for (const sd of [-1, 1]) { const s = card(rect(BD, WH), brickP, { back: dark(C.soot) }); s.rotation.y = sd * Math.PI / 2; s.position.set(sd * BW / 2, 0, -BD / 2); g.add(s); }
      // the firebox: back and sides, sooty; a few cold logs
      const fb = card(rect(3.6, 4.2), (P) => { P.fill(C.soot); P.draw((g2) => { g2.fillStyle = 'rgba(80,50,40,0.5)'; for (let y = 0.3; y < 4; y += 0.45) g2.fillRect(-1.8, y, 3.6, 0.05); }); }); fb.position.set(0, 0, -BD + 0.08); g.add(fb);
      for (const sd of [-1, 1]) { const s = card(rect(BD - 0.1, 4.2), dark(C.soot), { back: dark(C.soot) }); s.rotation.y = sd * Math.PI / 2; s.position.set(sd * 1.72, 0, -BD / 2 - 0.02); g.add(s); }
      const logs = card(...piece((g2) => { g2.fillStyle = '#5a3a2c'; D2.rect(g2, -1.0, 0, 2.0, 0.34, 0.16); g2.fillStyle = '#6e4834'; D2.rect(g2, -0.7, 0.24, 1.5, 0.32, 0.15); g2.fillStyle = C.ember; D2.ell(g2, 0.1, 0.18, 0.3, 0.08); }, 2.2, 0.64, 'logs', { gap: '#2a1810' }));
      logs.position.set(0, 0, -BD + 0.6); g.add(logs);
      // the mantel shelf: a board and its front lip, candles on it
      const board = card(rect(7.6, 1.2), (P) => { P.gradient(C.mantel, C.mantelLit, 0); P.innerShade('#1a0a05', { alpha: 0.2, blurPx: 6 }); }, { back: dark(C.mantel) }); board.rotation.x = -Math.PI / 2; board.position.set(0, ROOM.mantelY, 1.22); g.add(board);
      const lip = card(rect(7.6, 0.4), (P) => { P.gradient(C.mantel, C.mantelLit, 0); P.innerShade('#1a0a05', { alpha: 0.2, blurPx: 6 }); }, { back: dark(C.mantel) }); lip.position.set(0, ROOM.mantelY - 0.4, 1.24); g.add(lip);
      const candleP = piece((g2) => { g2.fillStyle = '#b89a50'; D2.ell(g2, 0, 0.06, 0.24, 0.07); g2.fillStyle = C.candle; D2.rect(g2, -0.1, 0.05, 0.2, 0.8, 0.04); g2.fillStyle = C.flame; blob(g2, [[0, 0.82], [-0.08, 0.95], [0, 1.18], [0.08, 0.95]]); }, 0.6, 1.25, 'candle', { gap: '#5a4030' });
      room.candles = [-2.8, 2.8, -1.9].map((x) => { const cc = card(candleP[0], (P) => { candleP[1](P); P.glow((gc) => { gc.fillStyle = '#ffffff'; blob(gc, [[0, 0.82], [-0.08, 0.95], [0, 1.18], [0.08, 0.95]]); }); }); cc.position.set(x, ROOM.mantelY + 0.02, 0.5); g.add(cc); return cc; });
      for (const o of g.children) o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      room.breast = H.popup(null, null, { node: g, height: WH, x: fx, z: fz, yaw: 0, sway: 0, level: true });
      H.glowing(g);
      H.lamp(fx, ROOM.mantelY + 1.2, fz + 1.5, 1.0, 14);
      // the hearth stone on the floor
      flat([[fx - 3.6, fz], [fx + 3.6, fz], [fx + 3.6, fz + 1.4], [fx - 3.6, fz + 1.4]], (P) => { P.fill(C.hearth); P.draw((g2) => { g2.fillStyle = 'rgba(90,80,70,0.4)'; for (let x = P.box.x0 + 1.2; x < P.box.x1; x += 1.2) g2.fillRect(x, P.box.y0, 0.05, P.box.h); }); P.innerShade('#2a2020', { alpha: 0.2, blurPx: 6 }); }, 40, 0.09, 'hearth');
      // the stockings, hanging from the mantel's lip, each with its gifts (shown when they are filled)
      const sock = (col, cuff, k) => piece((g2) => {
        g2.fillStyle = cuff; D2.rect(g2, -0.36, 1.5, 0.72, 0.36, 0.08);
        g2.fillStyle = col; blob(g2, [[-0.3, 1.55], [-0.3, 0.55], [-0.22, 0.2], [0.1, 0.06], [0.5, 0.1], [0.62, 0.3], [0.45, 0.46], [0.3, 0.6], [0.3, 1.55]]);
        g2.fillStyle = cuff; for (let y = 0.7; y < 1.45; y += 0.32) D2.rect(g2, -0.3, y, 0.6, 0.1);
      }, 1.3, 1.95, `stocking ${k}`, { gap: '#3a2020' });
      const gifts = (k) => piece((g2) => {
        if (k % 2) { g2.fillStyle = '#f1ece2'; ribbon(g2, [[-0.12, 0.0], [-0.12, 0.55], [0.0, 0.72], [0.16, 0.6]], 0.12, 0.1); g2.fillStyle = C.orn1; D2.rect(g2, -0.16, 0.0, 0.42, 0.4, 0.04); g2.fillStyle = C.orn2; D2.rect(g2, 0.0, 0.0, 0.08, 0.4); }
        else { g2.fillStyle = C.orn3; D2.rect(g2, -0.3, 0.0, 0.36, 0.42, 0.04); g2.fillStyle = C.orn2; D2.ell(g2, 0.16, 0.3, 0.16, 0.16); g2.fillStyle = '#7aa07a'; ribbon(g2, [[0.05, 0.0], [0.1, 0.5], [0.2, 0.68]], 0.08, 0.06); }
      }, 1.0, 0.85, `gifts ${k}`, { gap: '#3a2020' });
      room.stockings = [[-2.4, C.orn1, '#f1ece2'], [-0.8, '#5f8a68', '#f1ece2'], [0.8, C.orn3, '#f1ece2'], [2.4, '#d08a4a', '#f1ece2']].map(([x, col, cuff], k) => {
        const pv = new THREE.Group(); pv.position.set(fx + x, ROOM.mantelY - 0.25, fz + 1.32); H.scene.add(pv);
        const s = card(...sock(col, cuff, k)); s.position.y = -1.9; pv.add(s);
        const gf = card(...gifts(k)); gf.position.set(0.04, -0.32, -0.03); pv.add(gf); gf.visible = false;
        pv.userData.gifts = gf; pv.visible = false; return pv;
      });
    }
    // the tree in the corner: a slotted cross, ornaments and lights (lit), a star; presents under it
    {
      const [tx, tz] = ROOM.tree, h = 8.2;
      const [pts, paint] = piece((g2, ik) => {
        g2.fillStyle = C.bark; D2.rect(g2, -0.3, 0, 0.6, 1.0);
        for (let i = 0; i < 5; i++) { const y0 = 0.7 + i * 1.3, ww2 = 2.9 * (1 - i * 0.17); g2.fillStyle = i % 2 ? C.tree : C.treeDeep; blob(g2, [[-ww2, y0], [-ww2 * 0.5, y0 + 0.5], [0, y0 + 2.5], [ww2 * 0.5, y0 + 0.5], [ww2, y0], [0, y0 + 0.25]], 0.6); }
        g2.fillStyle = C.orn2; blob(g2, [[0, h + 0.15], [0.18, h - 0.25], [0.6, h - 0.3], [0.26, h - 0.55], [0.38, h - 1.0], [0, h - 0.72], [-0.38, h - 1.0], [-0.26, h - 0.55], [-0.6, h - 0.3], [-0.18, h - 0.25]]);
      }, 6.4, h + 0.4, 'tree', { gap: C.treeDeep, depth: 0.7 });
      const ORN = [], rT = P2.rng(77); for (let i = 0; i < 26; i++) { const y = 1.2 + rT() * 5.8, half = 2.7 * (1 - (y - 0.7) / 7.4) * 0.85; ORN.push([(rT() * 2 - 1) * half, y, [C.orn1, C.orn2, C.orn3, C.orn4][i % 4], 0.12 + rT() * 0.08]); }
      const tpaint = (P) => { paint(P); P.layer((g2) => { for (const [x, y, , r] of ORN) D2.ell(g2, x, y, r, r); }, C.orn1, { depth: 0.4 }); P.draw((g2) => { for (const [x, y, c2, r] of ORN) { g2.fillStyle = c2; g2.beginPath(); g2.arc(x, y, r, 0, 7); g2.fill(); } }); P.glow((gc) => { for (const [x, y, , r] of ORN) { gc.fillStyle = '#707070'; gc.beginPath(); gc.arc(x, y, r * 0.6, 0, 7); gc.fill(); } gc.fillStyle = '#ffffff'; gc.beginPath(); gc.arc(0, h - 0.45, 0.42, 0, 7); gc.fill(); }); };
      room.tree = H.popup(pts, tpaint, { x: tx, z: tz, cross: true, sway: 0.02, edge: EDGE, yaw: 0.3 });
      H.glowing(room.tree.group);
      const box = (col, rib, w2, h2) => piece((g2) => { g2.fillStyle = col; D2.rect(g2, -w2 / 2, 0, w2, h2, 0.04); g2.fillStyle = rib; D2.rect(g2, -0.08, 0, 0.16, h2); D2.ell(g2, -0.16, h2 + 0.08, 0.16, 0.1, 0.4); D2.ell(g2, 0.16, h2 + 0.08, 0.16, 0.1, -0.4); }, w2 + 0.4, h2 + 0.3, 'present', { gap: '#3a2020' });
      for (const [x, z, col, rib, w2, h2] of [[-1.6, 1.6, C.orn3, C.orn2, 1.2, 0.9], [0.4, 2.0, C.orn1, '#f1ece2', 1.0, 0.7], [1.8, 1.2, '#7aa07a', C.orn1, 0.9, 1.0]]) { const [p2, pn] = box(col, rib, w2, h2); H.popup(p2, pn, { x: tx + x, z: tz + z, yaw: -0.2, sway: 0, edge: EDGE }); }
    }
    // the bed against the back wall: headboard, footboard, a mattress box, the quilt, pillows
    {
      const [bx, bz] = ROOM.bed, BWd = 7.4, BL = 5.6, MY = 1.5;
      const wood = (P) => { P.gradient(C.bedDeep, C.bed, 0); P.innerShade('#1a0a05', { alpha: 0.25, blurPx: 8 }); };
      const g0 = new THREE.Group(), g = new THREE.Group(); g.position.z = -(BL + 0.1); g0.add(g);
      const head = card([[-BWd / 2, 0], [BWd / 2, 0], [BWd / 2, 3.0], [BWd * 0.3, 3.5], [0, 3.7], [-BWd * 0.3, 3.5], [-BWd / 2, 3.0]], wood, { back: wood }); head.position.z = 0.05; g.add(head);
      const foot = card([[-BWd / 2, 0], [BWd / 2, 0], [BWd / 2, 1.9], [0, 2.1], [-BWd / 2, 1.9]], wood, { back: wood }); foot.position.z = BL + 0.1; g.add(foot);
      const qp = (P) => { const { box, r } = P; P.fill(C.quilt); P.draw((g2) => { const s = 1.0; for (let x = box.x0; x < box.x1; x += s) for (let y = box.y0; y < box.y1; y += s) { const k = Math.floor(x / s + y / s * 3) % 3; g2.fillStyle = [C.quilt, C.quiltB, C.quiltC][(k + 3) % 3]; g2.fillRect(x + 0.04, y + 0.04, s - 0.08, s - 0.08); } }); P.innerShade('#2a1010', { alpha: 0.25, blurPx: 8 }); };
      for (const sd of [-1, 1]) { const s = card(rect(BL, MY), qp, { back: qp }); s.rotation.y = sd * Math.PI / 2; s.position.set(sd * (BWd / 2 - 0.1), 0, BL / 2 + 0.1); g.add(s); }
      const front = card(rect(BWd - 0.2, MY), qp, { back: qp }); front.position.z = BL; g.add(front);
      const quilt = card(rect(BWd - 0.1, BL - 1.2), qp, { back: qp }); quilt.rotation.x = -Math.PI / 2; quilt.position.set(0, MY + 0.02, BL + 0.02); g.add(quilt); room.quilt = quilt;
      const pil = card(rect(BWd - 0.5, 0.95), (P) => { P.fill(C.pillow); P.innerShade('#5a5040', { alpha: 0.25, blurPx: 10 }); }); pil.rotation.x = -Math.PI / 2 + 0.26; pil.position.set(0, MY + 0.05, 1.08); g.add(pil);
      for (const o of g.children) o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      room.bed = H.popup(null, null, { node: g0, height: 3.7, x: bx, z: bz + BL + 0.1, yaw: 0, sway: 0, level: true });
      room.bedTop = MY; room.pillowZ = bz + 0.9; room.quiltZ = bz + 1.2;
    }
  });
  return { yard, room };
}
