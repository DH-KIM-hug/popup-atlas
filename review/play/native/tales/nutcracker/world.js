// 호두까기 인형 / the world: three sets on one page, printed and cut in this tale's own palette.
//   parlor  (x 0) a cut-away room on Christmas Eve: floorboards and a rug, two thick walls (the back one with a window
//           and a mouse hole, the left one with the door), the tree, the fireplace, the long-case clock, the armchair,
//           the basket, the gift box with its lid, presents. R01-R08 and R11.
//   snow    (x +60) the white forest of the dream at the cast's small size: snowy firs, a frozen stream, an arched
//           bridge with snowflakes resting on its rails. R09.
//   sweets  (x -60) the kingdom of sweets: a striped candy gate, sugar houses (closed folded volumes with roofs),
//           lollipop trees, candy canes, and the ring of big paper flowers that dance and fold. R10.
// Every building is a solid folded volume (walls all round and a roof or lid); every hole has its reveal (the cut
// through the card's thickness) and a dark inside, so it reads as a hole.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  page: '#d8c4a4', floor: '#b98457', floorDeep: '#9c6a44', floorLit: '#cf9b6c', wall: '#e3c99c', wallDeep: '#cdb07e', paper: '#f3e3c2', skirting: '#7c4a32',
  rug: '#b0383c', rugDeep: '#8a2a30', rugGold: '#e9c46a', fir: '#3f7a52', firDeep: '#2c5e40', firLit: '#5c9a63', red: '#d8473a', gold: '#f0c44e', blue: '#5a8fd0',
  brick: '#b5654a', brickDeep: '#93503a', mantel: '#f1e4cc', soot: '#2a1c18', fire: '#ffb347', fireHot: '#ff7a2f', wood: '#8a5a3a', woodLit: '#a87450', woodDeep: '#6a4028',
  chair: '#a8584a', chairLit: '#c06e5c', wicker: '#d2a76a', wickerDeep: '#b08548', cream: '#fbf3dc', ink: '#3a2412',
  night: '#2c3d74', nightLit: '#4d63a4', moon: '#fbf0c8', dawn: '#f6d9a8', dawnSky: '#a9c8e8',
  snow: '#f2f5fa', snowShade: '#d5dfed', snowDeep: '#b8c7dd', ice: '#bcd6ea', iceDeep: '#93b6d6', pine: '#4c7a6c', pineDeep: '#355e54', pineLit: '#6e9c88', bridge: '#a06e4c',
  sugar: '#f6dbe2', sugarDeep: '#ebc2cf', path: '#fff1d4', pink: '#f29ab2', mint: '#9fd8c4', lemon: '#f6dd7a', lilac: '#c3a6e0', choc: '#7a4a32', chocLit: '#9a6446', icing: '#fffaf2', peach: '#f7b98a',
};
export const SITES = { parlor: [0, 0], snow: [60, 0], sweets: [-60, 0] };

export function buildWorld(H, stage) {
  const W = {};
  const R = P2.rng(1224), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const cut = (draw, w, h, name, { depth = 0.8, soft = 0.2, shade = '#3a2414', gap = '#3a2a20' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip: 0.5, lipColor: '#f4ead2' }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const card = (pts, paint, { holes = null, ppu = 60, back = 'kraft', thick = 0.06, edge = 0.025, seed = null } = {}) =>
    makeCard(pts, { paint, paper: H.paper, thickness: thick, edgeWidth: edge, pxPerUnit: ppu, seed: seed ?? Math.floor(R() * 1e5), back, folds: [], contact: null, holes, tone: 0.02 });
  let EDGE = 0.04;
  const put = (pc, x, z, o = {}) => H.popup(pc[0], pc[1], { x, z, sway: 0, edge: EDGE, ...o });
  const node = (g, x, z, h, o = {}) => H.popup(null, null, { node: g, height: h, x, z, ...o });
  const flat = (poly, paint, ppu, name, y = 0.03) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: ppu, seed: 77 + Math.floor(R() * 99), folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const oval = (cx, cz, rx, rz, n = 48, wob = 0.04) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, w = 1 + wob * Math.sin(a * 3 + cx) + wob * 0.6 * Math.sin(a * 7); return [cx + Math.cos(a) * rx * w, cz + Math.sin(a) * rz * w]; });
  /** A closed folded volume on a hinge: prismFold walls round a footprint with a lid or a roof. */
  const vol = (fp, { h, roof = 'flat', roofH = 1, wall, top, holes = {}, x, z, yaw = 0, ppu = 56 }) => {
    const g = prismFold(fp, { h, roof, roofH, paper: H.paper, thickness: 0.05, edgeWidth: 0.02, paints: { wall, roof: top }, holes, print: { pxPerUnit: ppu, effects: 1 }, seed: Math.floor(R() * 1e4) });
    return node(g, x, z, h + (roof === 'pyramid' ? roofH : 0), { yaw });
  };
  const box = (w, d) => [[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]];
  const polyN = (r, n, ph = 0) => Array.from({ length: n }, (_, i) => { const a = ph - i / n * Math.PI * 2; return [Math.sin(a) * r, -r + Math.cos(a) * r]; }).map(([x, z], i, A) => [x, z]);

  // ---- a thick wall: front and back faces, top and end caps, a reveal round every hole -------------------------------------
  /** slab(w, h, t, { front, back, holes: [outline...] }): a group, its front face at z = 0 facing +z, base at y = 0. */
  const slab = (w, h, t, { front, back = null, top = null, holes = [], ppu = 50 }) => {
    const g = new THREE.Group(), R4 = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
    const f = card(R4, front, { holes, ppu, back: false, thick: 0.05 }); g.add(f);
    const b = card(R4, back || ((P) => P.fill(C.wallDeep)), { holes: holes.map((o) => o.map(([x, y]) => [-x, y]).reverse()), ppu: ppu * 0.4, back: false, thick: 0.05 }); b.rotation.y = Math.PI; b.position.z = -t; g.add(b);
    const capP = top || ((P) => { P.fill(C.mantel); P.innerShade('#4a3020', { alpha: 0.2, blurPx: 4 }); });
    const cap = card([[-w / 2, 0], [w / 2, 0], [w / 2, t], [-w / 2, t]], capP, { ppu: 30, back: false, thick: 0.04 }); cap.rotation.x = -Math.PI / 2; cap.position.y = h; g.add(cap);
    for (const sd of [-1, 1]) { const e = card([[0, 0], [t, 0], [t, h], [0, h]], capP, { ppu: 20, back: false, thick: 0.04 }); e.rotation.y = sd > 0 ? Math.PI / 2 : -Math.PI / 2; e.position.set(sd * w / 2, 0, sd > 0 ? 0 : -t); g.add(e); }
    // reveals: one strip per edge of every hole, across the wall's thickness, printed in shade (a hole reads as a hole)
    for (const o of holes) for (let i = 0; i < o.length; i++) {
      const [x0, y0] = o[i], [x1, y1] = o[(i + 1) % o.length], L = Math.hypot(x1 - x0, y1 - y0); if (L < 0.01) continue;
      const s = card([[0, 0], [L, 0], [L, t], [0, t]], (P) => { P.fill(P2.shade(C.wallDeep, -0.25)); P.innerShade('#2a1a10', { alpha: 0.4, blurPx: 4 }); }, { ppu: 16, back: 'mirror', thick: 0.03 });
      const pv = new THREE.Group(); pv.position.set(x0, y0, 0); pv.rotation.z = Math.atan2(y1 - y0, x1 - x0); s.rotation.x = -Math.PI / 2; pv.add(s); g.add(pv);
    }
    return g;
  };
  const arch = (cx, w, h, n = 10) => { const r = w / 2, pts = [[cx - r, 0], [cx + r, 0], [cx + r, h - r]]; for (let i = 1; i < n; i++) { const a = i / n * Math.PI; pts.push([cx + Math.cos(a) * r, h - r + Math.sin(a) * r]); } pts.push([cx - r, h - r]); return pts; };

  // ======================================================================================================================
  // ---- the parlor -------------------------------------------------------------------------------------------------------
  const PX = SITES.parlor[0], PW = 22, PD = 14, WH = 7.6, WT = 0.6;
  const BACKZ = -7, LEFTX = -11;
  const WIN = [[1.6, 2.5], [5.6, 2.5], [5.6, 6.3], [1.6, 6.3]].map(([x, y]) => [x, y]);
  const MOUSE = arch(-4.0, 0.95, 1.05, 8);
  const DOOR = arch(0, 3.0, 5.4, 10);                                                // in the left wall's own frame (centred on z = -1)
  const wallPaint = (W, Hh, { skirting = true } = {}) => (P) => {
    const { g } = P;
    P.gradient(P2.shade(C.wall, -0.04), P2.shade(C.wall, 0.04), 0);
    P.draw(() => { for (let x = -W / 2; x < W / 2; x += 0.9) { g.fillStyle = P2.rgba(C.wallDeep, 0.55); g.fillRect(x, 0, 0.18, Hh); g.fillStyle = P2.rgba('#fff6e2', 0.35); g.fillRect(x + 0.45, 0, 0.06, Hh); } });
    P.layer((gg) => { for (let x = -W / 2 + 0.45; x < W / 2; x += 1.8) for (let y = 1.6; y < Hh - 0.6; y += 1.5) { const yy = y + ((Math.round(x / 1.8) % 2) ? 0.75 : 0); P2.fillLeaf(gg, x, yy, 0.22, Math.PI / 2, 0.5); P2.fillLeaf(gg, x, yy, 0.22, -Math.PI / 2, 0.5); } }, P2.shade(C.wallDeep, -0.08), { depth: 0.3, shadow: 0.4 });
    P.layer((gg) => { gg.fillRect(-W / 2, Hh - 0.42, W, 0.42); }, C.mantel, { depth: 0.5 });                         // the cornice
    if (skirting) P.layer((gg) => { gg.fillRect(-W / 2, 0, W, 0.5); }, C.skirting, { depth: 0.6 });                // the skirting board
    P.innerShade('#4a3020', { alpha: 0.18, blurPx: 14 });
  };
  stage.build('parlor', () => {
    EDGE = 0.035;
    // the floor and the rug: flat sheets laid on the page
    flat(rect(PX - PW / 2, BACKZ - 0.4, PX + PW / 2, 7.4), (P) => {
      const { g, box } = P; P.fill(C.floor);
      P.draw(() => { for (let x = box.x0; x < box.x1; x += 1.1) { g.fillStyle = P2.rgba(R() < 0.5 ? C.floorDeep : C.floorLit, 0.45); g.fillRect(x, box.y0, 1.06, box.h); g.fillStyle = P2.rgba('#5a3420', 0.5); g.fillRect(x + 1.06, box.y0, 0.04, box.h); for (let y = box.y0 + R() * 4; y < box.y1; y += 3 + R() * 3) g.fillRect(x, y, 1.1, 0.035); } });
      P.marks('tick', { color: C.floorDeep, alpha: 0.3, size: 0.03, density: 0.4, angle: 1.57, width: 1.2 });
      P.innerShade('#3a2010', { alpha: 0.25, blurPx: 20 });
    }, 34, 'parlor floor', 0.03);
    flat(oval(PX + 0.6, 1.2, 6.4, 3.7, 56, 0.01), (P) => {
      const { box } = P; P.fill(C.rug);
      P.layer(oval(0.6, -1.2, 5.9, 3.25, 56, 0.01).map(([x, z]) => [x, z]), C.rugGold, { depth: 0.3 });
      P.layer(oval(0.6, -1.2, 5.6, 2.98, 56, 0.01), C.rugDeep, { depth: 0.3 });
      P.layer((gg) => { for (let k = 0; k < 7; k++) { const x = -3 + k * 1.2, y = -1.2; for (let q = 0; q < 4; q++) P2.fillLeaf(gg, x, y, 0.42, q * Math.PI / 2, 0.45); } }, C.rugGold, { depth: 0.3 });
      P.innerShade('#2a1010', { alpha: 0.25, blurPx: 10 });
    }, 40, 'rug', 0.05);
    // the back wall (window, mouse hole) and the left wall (the door): thick slabs that rise on the page's hinge
    const back = slab(PW, WH, WT, { front: (P) => {
      wallPaint(PW, WH)(P);
      P.layer(WIN.map(([x, y]) => [x - 0.25 * Math.sign(x - 3.6), y + (y < 3 ? -0.25 : 0.25)]), C.mantel, { depth: 0.5 });            // the window frame
      P.layer(MOUSE.map(([x, y]) => [x + (x + 4.0) * 0.22, y * 1.18]), C.skirting, { depth: 0.4 });
    }, holes: [WIN, MOUSE] });
    node(back, PX, BACKZ, WH, { yaw: 0 });
    // inside the mouse hole: a small dark box behind the wall (the hole goes somewhere)
    { const g = new THREE.Group(); const fp = box(1.3, 0.9); const pf = prismFold(fp, { h: 1.2, roof: 'flat', paper: H.paper, thickness: 0.04, edgeWidth: 0, paints: { wall: (P) => { P.fill('#1e1410'); }, roof: (P) => P.fill('#1e1410') }, print: { pxPerUnit: 14, effects: 0 } }); g.add(pf); node(g, PX - 4.0, BACKZ - WT - 0.02, 1.2); }
    // outside the window: the night sky (snow falling, the moon); a morning sky in front of it for the last scene
    const skyNight = card([[-3, 0], [3, 0], [3, 7.4], [-3, 7.4]], (P) => {
      const { g, box } = P; P.gradient(C.night, C.nightLit, 0);
      P.draw(() => { for (let i = 0; i < 70; i++) { g.fillStyle = P2.rgba('#ffffff', 0.5 + R() * 0.5); g.beginPath(); g.arc(box.x0 + R() * box.w, box.y0 + R() * box.h, 0.02 + R() * 0.04, 0, 7); g.fill(); } });
      P.layer((gg) => D2.ell(gg, 1.2, 5.6, 0.5, 0.5), C.moon, { depth: 0.5 });
      P.layer((gg) => { gg.beginPath(); gg.moveTo(-3, 0); gg.lineTo(-3, 3.1); gg.bezierCurveTo(-1.5, 3.6, 0, 2.9, 1.2, 3.3); gg.bezierCurveTo(2, 3.6, 2.6, 3.2, 3, 3.4); gg.lineTo(3, 0); gg.closePath(); gg.fill(); }, C.snow, { depth: 0.5 });
      P.layer((gg) => { for (const [x, h] of [[-2.2, 2.0], [-1.2, 1.4], [2.3, 1.8]]) { gg.beginPath(); gg.moveTo(x - 0.5, 3.0); gg.lineTo(x, 3.0 + h); gg.lineTo(x + 0.5, 3.0); gg.closePath(); gg.fill(); } }, C.pineDeep, { depth: 0.4 });
    }, { ppu: 40, back: false });
    const skyMorning = card([[-3, 0], [3, 0], [3, 7.4], [-3, 7.4]], (P) => {
      P.gradient(C.dawn, C.dawnSky, 0);
      P.layer((gg) => D2.ell(gg, -1.2, 4.4, 0.8, 0.8), '#fff3c4', { depth: 0.5 });
      P.layer((gg) => { gg.beginPath(); gg.moveTo(-3, 0); gg.lineTo(-3, 3.1); gg.bezierCurveTo(-1.5, 3.6, 0, 2.9, 1.2, 3.3); gg.bezierCurveTo(2, 3.6, 2.6, 3.2, 3, 3.4); gg.lineTo(3, 0); gg.closePath(); gg.fill(); }, C.snow, { depth: 0.5 });
    }, { ppu: 40, back: false });
    const skyG = new THREE.Group(); skyG.add(skyNight, skyMorning); skyMorning.position.z = 0.04; skyMorning.visible = false;
    node(skyG, PX + 3.6, BACKZ - WT - 1.0, 7.4);
    const left = slab(PD + WT, WH, WT, { front: (P) => { wallPaint(PD + WT, WH)(P); P.layer(DOOR.map(([x, y]) => [x * 1.16 + 0.7, y * 1.04]), C.woodDeep, { depth: 0.4 }); }, holes: [DOOR.map(([x, y]) => [x + 1.0 - 0.3, y])] });
    node(left, LEFTX, BACKZ - WT + (PD + WT) / 2, WH, { yaw: Math.PI / 2 });
    // beyond the door: a dark hall box, so the doorway reads as a way out, and the door leaf on its own pivot
    { const g = new THREE.Group(); const pf = prismFold(box(3.6, 2.4), { h: 5.6, roof: 'flat', paper: H.paper, thickness: 0.04, edgeWidth: 0, paints: { wall: (P) => { P.gradient('#3a2a22', '#5a4434', 0); }, roof: (P) => P.fill('#2a1e18') }, print: { pxPerUnit: 12, effects: 0 } }); g.add(pf); node(g, LEFTX - WT - 0.02, -1.0, 5.6, { yaw: Math.PI / 2 }); }
    const doorLeaf = new THREE.Group();
    { const leaf = card([[0, 0], [2.9, 0], [2.9, 5.2], [0, 5.2]], (P) => { P.gradient(C.wood, C.woodLit, 0.3); P.layer([[0.3, 0.4], [2.6, 0.4], [2.6, 2.4], [0.3, 2.4]], C.woodLit, { depth: 0.5 }); P.layer([[0.3, 2.8], [2.6, 2.8], [2.6, 4.9], [0.3, 4.9]], C.woodLit, { depth: 0.5 }); P.layer((gg) => D2.ell(gg, 2.45, 2.6, 0.12, 0.12), C.gold, { depth: 0.5 }); }, { ppu: 40, back: 'mirror', thick: 0.08 });
      doorLeaf.add(leaf); }
    const doorHinge = new THREE.Group(); doorHinge.position.set(LEFTX + 0.03, 0, 0.47); doorHinge.rotation.y = Math.PI / 2; doorHinge.add(doorLeaf);
    H.scene.add(doorHinge);
    // the fireplace: a brick volume against the back wall, its hearth a cut arch with a sooty firebox inside; a fire
    const FX = PX + 7.6, FZ = BACKZ;
    const brick = (P) => { const { g, box } = P; P.fill(C.brick); P.draw(() => { g.fillStyle = P2.rgba(C.brickDeep, 0.8); for (let y = 0; y < box.y1; y += 0.32) { g.fillRect(box.x0, y, box.w, 0.03); for (let x = box.x0 + ((y / 0.32) % 2 ? 0.25 : 0); x < box.x1; x += 0.5) g.fillRect(x, y, 0.03, 0.32); } }); P.innerShade('#3a1a10', { alpha: 0.3, blurPx: 8 }); };
    const HEARTH = arch(1.8, 1.9, 1.7, 8);
    vol(box(3.6, 1.1), { h: 3.0, roof: 'flat', wall: [(P) => { brick(P); P.layer(HEARTH.map(([x, y]) => [1.8 + (x - 1.8) * 1.2, y * 1.12]), C.brickDeep, { depth: 0.4 }); }, brick, brick, brick], top: (P) => { P.fill(C.mantel); P.innerShade('#4a3020', { alpha: 0.2, blurPx: 5 }); }, holes: { 0: [HEARTH] }, x: FX, z: FZ + 1.1 + 0.02 });
    { const g = new THREE.Group(), soot = (P) => { P.gradient('#140e0c', '#3a2418', 0); P.innerShade('#000000', { alpha: 0.4, blurPx: 6 }); };
      const bk = card([[-1.0, 0], [1.0, 0], [1.0, 1.8], [-1.0, 1.8]], soot, { ppu: 20, back: false }); bk.position.z = -0.95; g.add(bk);
      for (const sd of [-1, 1]) { const sc = card([[0, 0], [0.95, 0], [0.95, 1.8], [0, 1.8]], soot, { ppu: 20, back: false }); sc.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; sc.position.set(sd * 1.0, 0, sd > 0 ? -0.95 : 0); g.add(sc); }
      const tp = card([[-1.0, 0], [1.0, 0], [1.0, 0.95], [-1.0, 0.95]], soot, { ppu: 16, back: false }); tp.rotation.x = Math.PI / 2; tp.position.set(0, 1.8, -0.95); g.add(tp);
      node(g, FX, FZ + 1.08, 1.8); }
    const flames = new THREE.Group(); flames.position.set(FX, 0.06, FZ + 0.62);
    const flameCards = [0, 1, 2].map((i) => {
      const fc = card([[-0.5, 0], [0.5, 0], [0.5, 1.2], [-0.5, 1.2]].map(([x, y]) => [x * (1 - i * 0.25), y * (1 - i * 0.22)]), (P) => {
        P.fill('rgba(0,0,0,0)');
        P.layer((gg) => blob(gg, [[-0.42, 0.02], [-0.3, 0.5], [-0.1, 0.9], [0.0, 1.15], [0.12, 0.8], [0.3, 0.55], [0.42, 0.02]].map(([x, y]) => [x * (1 - i * 0.25), y * (1 - i * 0.22)])), i === 2 ? '#fff0a8' : i ? C.fire : C.fireHot, { depth: 0.3, shadow: 0 });
      }, { ppu: 60, back: 'mirror', thick: 0.02 });
      fc.position.z = i * 0.05; flames.add(fc); return fc;
    });
    // logs under the fire
    { const lg = card([[-0.7, 0], [0.7, 0], [0.7, 0.3], [-0.7, 0.3]], (P) => { P.fill(C.woodDeep); P.layer((gg) => D2.ell(gg, -0.55, 0.15, 0.13, 0.13), C.woodLit, { depth: 0.4 }); }, { ppu: 50 }); lg.position.set(0, 0, -0.08); flames.add(lg); }
    H.scene.add(flames);
    // stockings on the mantel and a garland on the mantel shelf's edge (cards on the volume's front)
    // the long-case clock: a wooden volume with a pyramid cap, a face card with its two hands, a pendulum behind glass
    const CX = PX - 2.3, CZ = BACKZ + 0.95;
    const woodP = (P) => { P.gradient(C.woodDeep, C.wood, 0.4); P.marks('tick', { color: C.woodDeep, alpha: 0.35, size: 0.04, density: 0.5, angle: 0, width: 1 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 8 }); };
    vol(box(1.3, 0.9), { h: 4.6, roof: 'pyramid', roofH: 0.6, wall: [(P) => { woodP(P); P.layer([[0.25, 0.6], [1.05, 0.6], [1.05, 2.9], [0.25, 2.9]], '#3a2a20', { depth: 0.5 }); P.layer([[0.3, 0.65], [1.0, 0.65], [1.0, 2.85], [0.3, 2.85]], P2.rgba('#a8c0c8', 0.35), { depth: 0.2 }); }, woodP, woodP, woodP], top: woodP, x: CX, z: CZ });
    const clockFace = new THREE.Group(); clockFace.position.set(CX, 3.75, CZ + 0.06);
    { const fc = card(Array.from({ length: 28 }, (_, i) => [Math.cos(i / 28 * 6.283) * 0.5, Math.sin(i / 28 * 6.283) * 0.5]), (P) => { const { g } = P; P.fill(C.cream); P.draw(() => { g.fillStyle = C.ink; for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.beginPath(); g.arc(Math.cos(a) * 0.4, Math.sin(a) * 0.4, k % 3 ? 0.02 : 0.04, 0, 7); g.fill(); } }); P.rim({ width: 0.05, color: C.gold }); }, { ppu: 120, back: false }); clockFace.add(fc); }
    const hand = (L, w) => { const p = new THREE.Group(); const h = card([[-w, -0.05], [w, -0.05], [w * 0.4, L], [-w * 0.4, L]], (P) => P.fill(C.ink), { ppu: 120, back: false, thick: 0.015 }); h.position.z = 0.03; p.add(h); p.position.z = 0.02; clockFace.add(p); return p; };
    const hourHand = hand(0.26, 0.03), minHand = hand(0.38, 0.022); minHand.position.z = 0.035;
    H.scene.add(clockFace);
    const pendulum = new THREE.Group(); pendulum.position.set(CX, 2.85, CZ + 0.03);
    { const pc = card([[-0.03, 0], [0.03, 0], [0.03, -1.6], [0.16, -1.75], [0, -1.95], [-0.16, -1.75], [-0.03, -1.6]], (P) => { P.fill(C.gold); P.innerShade('#6a4a10', { alpha: 0.3, blurPx: 4 }); }, { ppu: 80, back: false, thick: 0.02 }); pendulum.add(pc); }
    H.scene.add(pendulum);
    // the tree: four tiers on a pole (they rise apart when the tree grows), baubles, a star
    const TX = PX - 6.6, TZ = -3.9;
    const treeNode = new THREE.Group(), tiers = [];
    const tierPiece = (w, h, i) => cut((g, ink) => {
      g.fillStyle = ink(i % 2 ? C.fir : C.firDeep); const pts = [[0, h]]; const n = 7; for (let k = 0; k <= n; k++) { const x = w / 2 - k * w / n; pts.push([x, k % 2 ? 0.28 : 0]); } g.beginPath(); g.moveTo(0, h); for (const p of pts) g.lineTo(p[0], p[1]); g.lineTo(0, h); g.closePath(); g.fill();
      g.fillStyle = ink(C.firLit); g.beginPath(); g.moveTo(0, h * 0.95); g.lineTo(-w * 0.18, h * 0.35); g.lineTo(-w * 0.05, h * 0.3); g.closePath(); g.fill();
      g.fillStyle = ink(C.gold, 'print'); g.fillRect(-w * 0.36, h * 0.22, w * 0.72, 0.06);
      for (let k = 0; k < 4 + i; k++) { g.fillStyle = ink([C.red, C.gold, C.blue, C.cream][(k + i) % 4]); const u = (k + 0.5) / (4 + i), x = (u - 0.5) * w * 0.7; D2.ell(g, x, 0.42 + (k % 2) * 0.2, 0.15, 0.15); }
    }, w + 0.3, h + 0.2, `tree tier ${i}`, { depth: 0.6, gap: C.firDeep });
    const pole = crossCard([[-0.18, 0], [0.18, 0], [0.18, 1], [-0.18, 1]], { ...H.cardOpts(TX, TZ, 1, null, 1.4), paint: (P) => P.fill(C.woodDeep) });
    treeNode.add(pole);
    const TIERS = [[4.6, 2.2], [3.8, 2.0], [3.0, 1.8], [2.1, 1.6]];
    TIERS.forEach(([w, h], i) => { const [pts, paint] = tierPiece(w, h, i); const c = crossCard(pts, { ...H.cardOpts(TX, TZ, 1, null, 1.4), paint, angle: 90 }); c.name = `tree tier ${i}`; treeNode.add(c); tiers.push(c); });
    const star = (() => { const st = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.2 : 0.46; st.push([Math.cos(a) * r, Math.sin(a) * r + 0.46]); } return crossCard(st, { ...H.cardOpts(TX, TZ, 1, null, 2), paint: (P) => { P.fill(C.gold); P.innerShade('#8a5a10', { alpha: 0.3, blurPx: 5 }); } }); })();
    treeNode.add(star);
    const growTree = (k) => {           // k 0 = the tree on Christmas Eve, 1 = grown to the ceiling
      const gap = 1.35 + 0.55 * k, base = 0.9;
      tiers.forEach((c, i) => { c.position.y = base + i * gap; });
      star.position.y = base + 3 * gap + TIERS[3][1] - 0.1;
      pole.scale.y = base + 3 * gap + 0.5;
    };
    growTree(0);
    treeNode.userData.follow = (p) => { for (const c of [pole, ...tiers, star]) c.userData.follow?.(p); };
    const treeH = node(treeNode, TX, TZ, 7, { yaw: 0.3, sway: 0.05 });
    // the tree's pot: a closed drum
    vol(polyN(0.8, 10), { h: 0.9, roof: 'flat', wall: (P) => { P.gradient(C.red, P2.shade(C.red, 0.1), 0); P.layer((gg) => gg.fillRect(-2, 0.62, 9, 0.12), C.gold, { depth: 0.4 }); }, top: (P) => P.fill('#5a3a24'), x: TX, z: TZ + 0.8, ppu: 40 });
    // presents under the tree: small closed boxes with ribbons
    const giftP = (col, rib) => (P) => { const { box } = P; P.fill(col); P.layer((gg) => { gg.fillRect((box.x0 + box.x1) / 2 - 0.08, box.y0, 0.16, box.h); }, rib, { depth: 0.4 }); };
    for (const [dx, dz, w, h, col, rib] of [[-1.6, 1.4, 0.9, 0.7, C.blue, C.gold], [1.5, 1.3, 1.0, 0.6, C.gold, C.red], [-0.3, 2.0, 0.7, 0.5, C.mint, C.red], [1.9, 0.0, 0.8, 0.8, C.lilac, C.cream]]) {
      vol(box(w, w * 0.9), { h, roof: 'flat', wall: giftP(col, rib), top: giftP(col, rib), x: TX + dx, z: TZ + dz + w * 0.45, ppu: 50 });
    }
    // the armchair: a seat block, a high back and two arms (closed volumes)
    const AX = PX + 5.2, AZ = 1.2, AY = -0.5;
    const chairP = (P) => { P.gradient(C.chair, C.chairLit, 0.2); P.marks('dab', { color: P2.shade(C.chair, -0.2), alpha: 0.25, size: 0.05, density: 0.3 }); P.innerShade('#3a1a10', { alpha: 0.3, blurPx: 8 }); };
    const chairG = new THREE.Group();
    const seat = prismFold(box(2.3, 1.9), { h: 0.95, roof: 'flat', paper: H.paper, thickness: 0.05, edgeWidth: 0.02, paints: { wall: chairP, roof: chairP }, print: { pxPerUnit: 50, effects: 1 } }); chairG.add(seat);
    const backrest = prismFold(box(2.3, 0.55), { h: 2.7, roof: 'flat', paper: H.paper, thickness: 0.05, edgeWidth: 0.02, paints: { wall: chairP, roof: chairP }, print: { pxPerUnit: 50, effects: 1 } }); backrest.position.z = -1.9; chairG.add(backrest);
    for (const sd of [-1, 1]) { const arm = prismFold(box(0.42, 1.9), { h: 1.55, roof: 'flat', paper: H.paper, thickness: 0.05, edgeWidth: 0.02, paints: { wall: chairP, roof: chairP }, print: { pxPerUnit: 50, effects: 1 } }); arm.position.x = sd * (1.15 + 0.21); chairG.add(arm); }
    chairG.userData.follow = (p) => { for (const c of chairG.children) c.userData.follow?.(p); };
    node(chairG, AX, AZ, 2.7, { yaw: AY });
    // the basket: an open wicker box (no lid: the doll lies in it), a cushion inside
    const BX = PX + 2.6, BZ = 2.5;
    const wick = (P) => { const { g, box } = P; P.fill(C.wicker); P.draw(() => { for (let y = 0; y < box.y1; y += 0.12) { g.fillStyle = P2.rgba(C.wickerDeep, 0.8); g.fillRect(box.x0, y, box.w, 0.025); } for (let x = box.x0; x < box.x1; x += 0.2) { g.fillStyle = P2.rgba(C.wickerDeep, 0.5); g.fillRect(x, 0, 0.02, box.h); } }); P.innerShade('#4a2a10', { alpha: 0.3, blurPx: 5 }); };
    { const g = new THREE.Group(); const pf = prismFold(box(1.6, 0.85), { h: 0.5, roof: 'none', paper: H.paper, thickness: 0.04, edgeWidth: 0.02, paints: { wall: wick }, print: { pxPerUnit: 70, effects: 1 } }); g.add(pf);
      const cush = card([[-0.75, 0], [0.75, 0], [0.75, 0.8], [-0.75, 0.8]], (P) => { P.fill('#f3d6dc'); P.marks('dot', { color: '#e8a0b0', alpha: 0.6, size: 0.04, density: 0.4 }); }, { ppu: 50, back: false }); cush.rotation.x = -Math.PI / 2; cush.position.set(0, 0.25, -0.02); g.add(cush);
      g.userData.follow = (p) => pf.userData.follow?.(p); node(g, BX, BZ + 0.42, 0.6, { yaw: -0.2 }); }
    // the gift box with its lid: the box a closed volume; the lid a shallow volume on a pivot at its back edge
    const GX = PX + 0.2, GZ = 2.7;
    const giftBox = new THREE.Group();
    { const pf = prismFold(box(1.25, 1.25), { h: 0.85, roof: 'none', paper: H.paper, thickness: 0.04, edgeWidth: 0.02, paints: { wall: giftP('#d84a5a', C.gold) }, print: { pxPerUnit: 60, effects: 1 } }); giftBox.add(pf);
      const fl = card([[-0.6, 0], [0.6, 0], [0.6, 1.2], [-0.6, 1.2]], (P) => P.fill('#8a2a34'), { ppu: 20, back: false }); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.05, 0.0); giftBox.add(fl);
      giftBox.userData.follow = (p) => pf.userData.follow?.(p); }
    node(giftBox, GX, GZ + 0.62, 0.9, { yaw: 0.15 });
    const lidPivot = new THREE.Group(); lidPivot.rotation.order = 'YXZ'; lidPivot.position.set(GX - 1.25 * Math.sin(0.15) + 0.0, 0.86, GZ + 0.62 - 1.25 * Math.cos(0.15)); lidPivot.rotation.y = 0.15;
    { const lid = prismFold(box(1.33, 1.33), { h: 0.24, roof: 'flat', paper: H.paper, thickness: 0.04, edgeWidth: 0.02, paints: { wall: giftP('#d84a5a', C.gold), roof: (P) => { giftP('#d84a5a', C.gold)(P); P.layer((gg) => gg.fillRect(-0.7, -0.08, 1.4, 0.16), C.gold, { depth: 0.4 }); } }, print: { pxPerUnit: 60, effects: 1 } });
      lid.position.z = 1.29; const bow = card([[-0.3, 0], [0.3, 0], [0.3, 0.32], [-0.3, 0.32]], (P) => { P.fill('rgba(0,0,0,0)'); P.layer((gg) => { blob(gg, [[0, 0.05], [-0.28, 0.28], [-0.3, 0.06]]); blob(gg, [[0, 0.05], [0.28, 0.28], [0.3, 0.06]]); D2.ell(gg, 0, 0.06, 0.06, 0.06); }, C.gold, { depth: 0.4 }); }, { ppu: 80, back: 'mirror', thick: 0.02 });
      bow.position.set(0, 0.25, -0.665); lid.add(bow); lidPivot.add(lid); }
    H.scene.add(lidPivot);
    // small things that make the room lived in: a footstool, a toy drum
    vol(polyN(0.45, 10), { h: 0.55, roof: 'flat', wall: (P) => { P.fill('#e8d8b8'); P.layer((gg) => { for (let x = 0; x < 4; x += 0.5) { gg.beginPath(); gg.moveTo(x, 0.05); gg.lineTo(x + 0.25, 0.5); gg.lineTo(x + 0.5, 0.05); gg.lineTo(x + 0.45, 0.05); gg.lineTo(x + 0.25, 0.4); gg.lineTo(x + 0.05, 0.05); gg.closePath(); gg.fill(); } }, C.red, { depth: 0.3 }); }, top: (P) => P.fill('#f4ead6'), x: TX + 3.2, z: TZ + 2.4, ppu: 60 });
    H.lamp(FX, 1.0, FZ + 2.0, 1.4, 9);
    // remember the parlor's moving parts
    Object.assign(W, { flames, flameCards, hourHand, minHand, pendulum, growTree, treeH, lidPivot, doorHinge, skyNight, skyMorning });
  });

  // ======================================================================================================================
  // ---- the snow forest (the cast at their small size: a fir 3-6 units) --------------------------------------------------
  const SX = SITES.snow[0];
  const STREAM_Z = -0.6;
  stage.build('snow', () => {
    EDGE = 0.025;
    flat(oval(SX, -1, 18, 13, 64, 0.05), (P) => {
      const { g, box } = P; P.fill(C.snow);
      P.draw(() => { for (let i = 0; i < 40; i++) { const x = box.x0 + R() * box.w, y = box.y0 + R() * box.h, r = 0.8 + R() * 2.2, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, P2.rgba(C.snowShade, 0.5)); gr.addColorStop(1, P2.rgba(C.snow, 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } });
      P.marks('dot', { color: '#ffffff', alpha: 0.7, size: 0.02, density: 0.4 });
    }, 22, 'snow ground', 0.03);
    // the stream, frozen: a pale blue band across, the path to the bridge on either side
    flat([...Array.from({ length: 24 }, (_, i) => [SX - 16 + i * 32 / 23, STREAM_Z - 0.9 - 0.25 * Math.sin(i * 0.7)]), ...Array.from({ length: 24 }, (_, i) => [SX + 16 - i * 32 / 23, STREAM_Z + 0.9 + 0.25 * Math.sin(i * 0.9 + 1)])], (P) => {
      const { g, box } = P; P.gradient(C.iceDeep, C.ice, 1.57);
      P.draw(() => { g.strokeStyle = P2.rgba('#ffffff', 0.6); g.lineWidth = 0.04; for (let i = 0; i < 26; i++) { const x = box.x0 + R() * box.w, y = box.y0 + R() * box.h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 0.6 + R(), y + (R() - 0.5) * 0.2); g.stroke(); } });
    }, 30, 'frozen stream', 0.045);
    flat([...Array.from({ length: 16 }, (_, i) => [SX - 0.9 + Math.sin(i * 0.6) * 0.25, 9 - i * 0.55]), ...Array.from({ length: 16 }, (_, i) => [SX + 0.9 + Math.sin((15 - i) * 0.6) * 0.25, 9 - (15 - i) * 0.55])], (P) => { P.fill('#e6ecf5'); P.marks('dot', { color: C.snowDeep, alpha: 0.5, size: 0.03, density: 0.3 }); }, 30, 'path near', 0.04);
    flat([...Array.from({ length: 14 }, (_, i) => [SX - 0.8 + Math.sin(i * 0.6) * 0.2, -1.6 - i * 0.6]), ...Array.from({ length: 14 }, (_, i) => [SX + 0.8 + Math.sin((13 - i) * 0.6) * 0.2, -1.6 - (13 - i) * 0.6])], (P) => { P.fill('#e6ecf5'); }, 26, 'path far', 0.04);
    // the bridge: two arched side rails and a deck of slats over the stream (a construction on one hinge)
    const bridge = new THREE.Group(), BL = 4.0, BH = 0.7, BW = 1.25;
    const archY = (u) => BH * Math.sin(Math.PI * u);
    const railPts = []; for (let i = 0; i <= 16; i++) { const u = i / 16; railPts.push([-BL / 2 + u * BL, archY(u) + 0.55]); } for (let i = 16; i >= 0; i--) { const u = i / 16; railPts.push([-BL / 2 + u * BL, Math.max(0, archY(u) - 0.12)]); }
    const railPaint = (P) => { P.gradient(C.bridge, P2.shade(C.bridge, 0.12), 0); P.layer((gg) => { for (let k = 0; k <= 8; k++) { const x = -BL / 2 + k * BL / 8; gg.fillRect(x - 0.04, 0, 0.08, archY(k / 8) + 0.55); } }, P2.shade(C.bridge, -0.18), { depth: 0.4 }); P.layer((gg) => { for (let i = 0; i < 16; i++) { const u = (i + 0.5) / 16; D2.ell(gg, -BL / 2 + u * BL, archY(u) + 0.58, 0.07, 0.05); } }, C.snow, { depth: 0.5 }); };
    for (const sd of [-1, 1]) { const rc = card(railPts, railPaint, { ppu: 80, back: 'mirror', thick: 0.06 }); rc.position.z = sd * BW / 2; bridge.add(rc); }
    for (let i = 0; i < 12; i++) { const u0 = i / 12, u1 = (i + 0.92) / 12, x0 = -BL / 2 + u0 * BL, x1 = -BL / 2 + u1 * BL, y0 = archY(u0), y1 = archY(u1);
      const sl = card([[0, -BW / 2], [Math.hypot(x1 - x0, y1 - y0), -BW / 2], [Math.hypot(x1 - x0, y1 - y0), BW / 2], [0, BW / 2]], (P) => { P.gradient(P2.shade(C.bridge, 0.1), C.bridge, 0); P.layer((gg) => D2.ell(gg, 0.1, 0, 0.08, 0.4), C.snow, { depth: 0.3 }); }, { ppu: 50, back: 'mirror', thick: 0.05 });
      const pv = new THREE.Group(); pv.position.set(x0, y0, 0); pv.rotation.z = Math.atan2(y1 - y0, x1 - x0); sl.rotation.x = -Math.PI / 2; pv.add(sl); bridge.add(pv); }
    const bridgeG = new THREE.Group(); bridgeG.add(bridge); bridge.rotation.y = Math.PI / 2;     // it runs along z, across the stream
    node(bridgeG, SX, STREAM_Z, 1.3, { yaw: 0 });
    W.bridgeY = (z) => { const u = (z - (STREAM_Z - BL / 2)) / BL; return u <= 0 || u >= 1 ? 0 : archY(1 - u) + 0.05; };
    W.bridge = { x: SX, z: STREAM_Z, L: BL, W: BW };
    // snowy firs: a few kinds, crossed, in groups along the path; big ones framing the way
    const firPiece = (h, w, tiers, col) => cut((g, ink) => {
      g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.12, -0.05, 0.24, h * 0.18);
      for (let k = 0; k < tiers; k++) {
        const y0 = h * 0.12 + k * (h * 0.8 / tiers), ww = w * (1 - k / (tiers + 0.6)), hh = h * 0.42;
        g.fillStyle = ink(k % 2 ? col : P2.shade(col, -0.08)); g.beginPath(); g.moveTo(-ww / 2, y0); g.lineTo(0, y0 + hh); g.lineTo(ww / 2, y0); g.closePath(); g.fill();
        g.fillStyle = ink(C.snow); g.beginPath(); g.moveTo(-ww * 0.32, y0 + hh * 0.36); g.quadraticCurveTo(-ww * 0.1, y0 + hh * 0.48, 0, y0 + hh * 0.98); g.quadraticCurveTo(ww * 0.12, y0 + hh * 0.5, ww * 0.34, y0 + hh * 0.34); g.quadraticCurveTo(0, y0 + hh * 0.5, -ww * 0.32, y0 + hh * 0.36); g.closePath(); g.fill();
        g.fillStyle = ink(C.snow); for (let q = 0; q < 3; q++) D2.ell(g, (q - 1) * ww * 0.3, y0 + 0.06, ww * 0.13, 0.08);
      }
    }, w + 0.4, h + 0.3, 'snowy fir', { depth: 0.6, gap: C.pineDeep, shade: '#1a2a3a' });
    const FIRS = [firPiece(5.2, 3.2, 4, C.pine), firPiece(4.0, 2.6, 3, C.pineLit), firPiece(6.4, 3.6, 5, C.pineDeep), firPiece(3.0, 2.0, 3, C.pine)];
    const fir = (x, z, k, s = 1) => put(FIRS[k], x, z, { cross: true, scale: s, sway: 0.05 });
    for (const [x, z, k, s] of [[-3.2, 4.5, 0, 1.0], [3.4, 5.2, 2, 0.9], [-4.6, 0.6, 2, 1.1], [4.2, 1.4, 0, 1.0], [-2.8, -3.6, 1, 1.0], [3.0, -4.2, 3, 1.1], [-5.8, -6.0, 2, 1.2], [6.2, -6.5, 0, 1.25], [-8.5, 2.5, 1, 1.1], [8.2, 3.0, 3, 1.2], [-9.5, -3.5, 0, 1.3], [9.6, -2.6, 2, 1.25],
      [-1.8, -8.6, 0, 1.3], [2.4, -9.5, 2, 1.35], [-6.8, 7.5, 3, 1.0], [6.6, 8.0, 1, 1.0], [-11.5, -8, 2, 1.4], [11.5, -7.5, 0, 1.4], [0.2, -12, 2, 1.5], [-12.5, 4.8, 0, 1.2], [12.8, 5.2, 2, 1.2]]) fir(SX + x, z, k, s);
    // snow drifts and small rounded stones in the snow
    const drift = (w) => [P2.shape.mound(R, { w, h: w * 0.32, lobes: 3, depth: 0.06 }), (P) => { P.gradient(C.snowShade, C.snow, 0.3); P.innerShade('#5a7090', { alpha: 0.2, blurPx: 8 }); }];
    for (const [x, z, w] of [[-1.8, 2.2, 1.6], [1.9, 2.8, 1.3], [-2.2, -2.4, 1.4], [2.0, -2.0, 1.2], [-6, 4, 2.2], [5.6, 4.6, 2.0], [-7.5, -1.5, 2.4], [7.4, -0.8, 2.2]]) put(drift(w), SX + x, z, { scale: 1 });
    // the snowflakes: paper stars resting on the bridge's rails (the tale lifts them)
    const flakePiece = (r) => cut((g, ink) => { g.translate(0, r * 1.2); g.fillStyle = ink('#ffffff'); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ribbon(g, [[0, 0], [Math.cos(a) * r, Math.sin(a) * r]], r * 0.22, r * 0.12); const bx = Math.cos(a) * r * 0.6, by = Math.sin(a) * r * 0.6; ribbon(g, [[bx, by], [bx + Math.cos(a + 0.7) * r * 0.3, by + Math.sin(a + 0.7) * r * 0.3]], r * 0.12, r * 0.08); ribbon(g, [[bx, by], [bx + Math.cos(a - 0.7) * r * 0.3, by + Math.sin(a - 0.7) * r * 0.3]], r * 0.12, r * 0.08); } D2.ell(g, 0, 0, r * 0.22, r * 0.22); }, r * 2.4, r * 2.4, 'snowflake', { depth: 0.4, gap: '#dfe8f4', shade: '#7a90b0', soft: 0.12 });
    const fp = flakePiece(0.16), flakes = [];
    for (let i = 0; i < 9; i++) { const m = makeCard(fp[0], { paint: fp[1], paper: H.paper, thickness: 0.015, edgeWidth: 0.008, pxPerUnit: 160, seed: 500 + i, back: 'mirror', folds: [], contact: null, tone: 0 }); m.name = `snowflake ${i}`; m.visible = false; H.scene.add(m); flakes.push(m); }
    W.flakes = flakes;
  });

  // ======================================================================================================================
  // ---- the kingdom of sweets ------------------------------------------------------------------------------------------
  const KX = SITES.sweets[0], GATE_Z = 5.4, PLAZA = [KX, -2.2];
  stage.build('sweets', () => {
    EDGE = 0.025;
    flat(oval(KX, -2, 17, 12, 64, 0.05), (P) => {
      const { g, box } = P; P.fill(C.sugar);
      P.draw(() => { for (let i = 0; i < 900; i++) { g.fillStyle = P2.rgba(pick([C.pink, C.mint, C.lemon, C.lilac, '#ffffff']), 0.55); g.save(); g.translate(box.x0 + R() * box.w, box.y0 + R() * box.h); g.rotate(R() * 3); g.fillRect(-0.06, -0.015, 0.12, 0.03); g.restore(); } });
      P.innerShade('#9a5a6a', { alpha: 0.12, blurPx: 20 });
    }, 22, 'sugar ground', 0.03);
    flat([...Array.from({ length: 16 }, (_, i) => [KX - 0.85 + Math.sin(i * 0.5) * 0.2, 10 - i * 0.6]), ...Array.from({ length: 16 }, (_, i) => [KX + 0.85 + Math.sin((15 - i) * 0.5) * 0.2, 10 - (15 - i) * 0.6])], (P) => {
      const { box } = P; P.fill(C.path);
      P.layer((gg) => { for (let i = 0; i < 40; i++) D2.ell(gg, box.x0 + R() * box.w, box.y0 + R() * box.h, 0.12, 0.08, R() * 3); }, '#f7dfb8', { depth: 0.2 });
    }, 26, 'sweets path', 0.045);
    flat(oval(KX, -2.2, 3.2, 2.4, 40, 0.0), (P) => { P.fill('#fff6e4'); P.layer(oval(KX, 2.2, 2.6, 1.9, 40, 0), '#fbe6c6', { depth: 0.2 }); P.layer(oval(KX, 2.2, 1.2, 0.9, 30, 0), C.pink, { depth: 0.3 }); }, 30, 'plaza', 0.05);
    // the gate: two striped candy pillars (closed drums with domed caps) and a lintel box with a scalloped arch card
    const stripes = (a, b) => (P) => { const { g, box } = P; P.fill(a); P.draw(() => { g.fillStyle = b; for (let y = -2; y < box.y1 + 2; y += 0.5) { g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y + box.w * 0.6); g.lineTo(box.x1, y + box.w * 0.6 + 0.22); g.lineTo(box.x0, y + 0.22); g.closePath(); g.fill(); } }); P.innerShade('#6a2030', { alpha: 0.2, blurPx: 6 }); };
    for (const sd of [-1, 1]) {
      vol(polyN(0.38, 10), { h: 3.0, roof: 'pyramid', roofH: 0.5, wall: stripes(C.icing, C.red), top: (P) => P.fill(C.pink), x: KX + sd * 1.7, z: GATE_Z + 0.38, ppu: 60 });
    }
    const lintel = new THREE.Group();
    { const pf = prismFold(box(4.2, 0.6), { h: 0.7, roof: 'flat', paper: H.paper, thickness: 0.04, edgeWidth: 0.02, paints: { wall: (P) => { P.fill(C.choc); P.layer((gg) => { for (let x = 0; x < 5; x += 0.35) D2.ell(gg, x, 0.7, 0.18, 0.16); }, C.icing, { depth: 0.4 }); P.layer((gg) => { for (let x = 0.2; x < 5; x += 0.5) D2.ell(gg, x, 0.3, 0.07, 0.07); }, C.pink, { depth: 0.3 }); }, roof: (P) => P.fill(C.icing) }, print: { pxPerUnit: 60, effects: 1 } });
      pf.position.y = 3.0; lintel.add(pf);
      const crest = card(Array.from({ length: 30 }, (_, i) => { const a = i / 29 * Math.PI; return [Math.cos(a) * 1.0, 0.0 + Math.sin(a) * 0.8]; }).concat([[-1.0, 0]]), (P) => { P.fill(C.lemon); P.layer((gg) => { blob(gg, [[0, 0.1], [-0.36, 0.42], [-0.22, 0.66], [0, 0.5], [0.22, 0.66], [0.36, 0.42]]); }, C.pink, { depth: 0.6 }); P.rim({ width: 0.06, color: C.icing }); }, { ppu: 70, back: 'mirror', thick: 0.05 });
      crest.position.set(0, 3.7, -0.3); lintel.add(crest);
      lintel.userData.follow = (p) => pf.userData.follow?.(p); }
    node(lintel, KX, GATE_Z, 4.6, { yaw: 0 });
    // sugar houses round the plaza: closed volumes with pyramid roofs, icing scallops, printed windows and doors
    const houseWall = (col, door) => (P) => {
      const { box } = P; P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.05), 0);
      P.layer((gg) => { for (let x = box.x0; x < box.x1 + 0.3; x += 0.3) D2.ell(gg, x, box.y1 - 0.05, 0.16, 0.14); }, C.icing, { depth: 0.4 });
      if (door) P.layer((gg) => { const cx = (box.x0 + box.x1) / 2; blob(gg, [[cx - 0.32, 0], [cx - 0.32, 0.65], [cx, 0.9], [cx + 0.32, 0.65], [cx + 0.32, 0]]); }, C.choc, { depth: 0.5 });
      P.layer((gg) => { const n = Math.max(1, Math.floor(box.w / 1.0)); for (let k = 0; k < n; k++) { const x = box.x0 + (k + 0.5) * box.w / n; if (door && Math.abs(x - (box.x0 + box.x1) / 2) < 0.6) continue; D2.ell(gg, x, box.y1 * 0.6, 0.2, 0.24); } }, '#fff3c0', { depth: 0.5 });
      P.innerShade('#7a3a4a', { alpha: 0.2, blurPx: 8 });
    };
    const roofP = (col) => (P) => { const { box } = P; P.fill(col); P.layer((gg) => { for (let y = box.y0; y < box.y1; y += 0.32) for (let x = box.x0 + (Math.round(y / 0.32) % 2) * 0.16; x < box.x1; x += 0.32) D2.ell(gg, x, y, 0.13, 0.11); }, P2.shade(col, 0.14), { depth: 0.3 }); P.innerShade('#4a1a20', { alpha: 0.2, blurPx: 6 }); };
    for (const [x, z, w, d, h, col, rc, yaw] of [[-5.2, -5.8, 2.4, 1.8, 1.9, C.pink, C.choc, 0.35], [5.0, -6.2, 2.6, 2.0, 2.1, C.mint, C.pink, -0.35], [-1.6, -8.6, 2.2, 1.8, 2.4, C.lemon, C.lilac, 0.08], [2.4, -9.2, 2.0, 1.6, 1.8, C.lilac, C.choc, -0.1], [-8.2, -2.4, 2.0, 1.6, 1.7, C.peach, C.mint, 0.7], [8.0, -2.2, 2.0, 1.6, 1.8, C.pink, C.lemon, -0.7]]) {
      vol(box(w, d), { h, roof: 'pyramid', roofH: h * 0.62, wall: [houseWall(col, true), houseWall(col, false), houseWall(col, false), houseWall(col, false)], top: roofP(rc), x: KX + x, z: z + d / 2, yaw, ppu: 54 });
    }
    // lollipop trees and candy canes
    const lolly = (h, col) => cut((g, ink) => { g.fillStyle = ink(C.icing); D2.rect(g, -0.07, 0, 0.14, h); g.fillStyle = ink(col); D2.ell(g, 0, h + 0.5, 0.62, 0.62); g.fillStyle = ink(C.icing, 'print'); g.lineWidth = 0.1; g.strokeStyle = ink(C.icing, 'print'); g.beginPath(); for (let a = 0; a < 12; a += 0.2) { const r = a * 0.045; g.lineTo(Math.cos(a) * r, h + 0.5 + Math.sin(a) * r); } g.stroke(); }, 1.5, h + 1.3, 'lollipop', { depth: 0.6 });
    const cane = (h) => cut((g, ink) => { g.fillStyle = ink(C.icing); ribbon(g, [[0, 0], [0, h], [0.25, h + 0.38], [0.55, h + 0.18]], 0.2, 0.2); g.fillStyle = ink(C.red, 'print'); for (let y = 0.1; y < h; y += 0.3) { g.beginPath(); g.moveTo(-0.1, y); g.lineTo(0.1, y + 0.12); g.lineTo(0.1, y + 0.24); g.lineTo(-0.1, y + 0.12); g.closePath(); g.fill(); } }, 1.0, h + 0.7, 'candy cane', { depth: 0.6 });
    const LOL = [lolly(1.6, C.pink), lolly(2.0, C.mint), lolly(1.3, C.lemon), lolly(1.8, C.lilac)], CANE = [cane(1.4), cane(1.0)];
    for (const [x, z, k] of [[-3.4, 1.6, 0], [5.4, 1.4, 1], [-6.2, -0.4, 2], [6.4, -0.2, 3], [-4.2, -9.6, 1], [5.6, -9.8, 0], [-9.6, -6.4, 3], [9.4, -6.8, 2], [-7.4, 4.6, 1], [7.6, 4.2, 0], [-11, 1.2, 0], [11, 1.6, 1]]) put(LOL[k], KX + x, z, { cross: true, sway: 0.1 });
    for (const [x, z, k] of [[-2.4, 4.4, 0], [2.6, 4.6, 1], [-5.6, 2.6, 1], [5.4, 2.8, 0], [-2.8, -4.6, 1], [3.0, -4.8, 0]]) put(CANE[k], KX + x, z, { sway: 0.05 });
    // gumdrops and macarons on the sugar: small closed domes
    for (const [x, z, col] of [[-1.8, 2.2, C.pink], [1.9, 2.0, C.mint], [-4.6, -2.6, C.lemon], [4.8, -3.0, C.lilac], [-0.6, 5.6, C.peach], [0.9, 6.4, C.pink]]) H.dome(KX + x, z, { r: 0.42, h: 0.42, n: 3, paint: (P) => { P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.1), 0); P.marks('dot', { color: '#ffffff', alpha: 0.7, size: 0.03, density: 0.4 }); } });
    // the dancing flowers: a ring round the plaza; each a stem with leaves and a head of petals on their own hinges
    const flowers = [];
    const petalPiece = (col) => cut((g, ink) => { g.fillStyle = ink(col); blob(g, [[0, 0], [-0.2, 0.18], [-0.24, 0.5], [0, 0.72], [0.24, 0.5], [0.2, 0.18]]); g.fillStyle = ink(P2.shade(col, 0.15), 'print'); blob(g, [[0, 0.08], [-0.08, 0.3], [0, 0.6], [0.08, 0.3]]); }, 0.6, 0.8, 'petal', { depth: 0.4, soft: 0.12 });
    const stemPiece = cut((g, ink) => { g.fillStyle = ink(C.mint); ribbon(g, [[0, 0], [0.03, 0.6], [0, 1.25]], 0.14, 0.11); g.fillStyle = ink(P2.shade(C.mint, -0.12)); P2.fillLeaf(g, 0.0, 0.32, 0.55, 0.6, 0.4); P2.fillLeaf(g, 0.02, 0.62, 0.5, 2.5, 0.4); g.fillStyle = ink(C.mint); D2.ell(g, 0.01, 0.32, 0.09, 0.09); D2.ell(g, 0.02, 0.62, 0.09, 0.09); }, 1.3, 1.4, 'flower stem', { depth: 0.5 });
    const FCOL = [C.pink, C.lemon, C.lilac, C.peach, '#f6b8d0', C.mint];
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2, x = PLAZA[0] + Math.cos(a) * 3.3, z = PLAZA[1] + Math.sin(a) * 2.3;
      const stem = put(stemPiece, x, z, { cross: true, sway: 0.3, scale: 0.72 });
      const headG = new THREE.Group(); headG.position.set(x, 0.94, z); headG.scale.setScalar(0.62);
      const pp = petalPiece(FCOL[i]), petals = [];
      const disc = card(Array.from({ length: 18 }, (_, k) => [Math.cos(k / 18 * 6.283) * 0.16, Math.sin(k / 18 * 6.283) * 0.16]), (P) => { P.fill(C.lemon); P.marks('dot', { color: C.choc, alpha: 0.6, size: 0.05, density: 0.6 }); }, { ppu: 120, back: 'mirror', thick: 0.03 });
      disc.rotation.x = -Math.PI / 2; disc.position.y = 0.02; headG.add(disc);
      for (let k = 0; k < 7; k++) { const pv = new THREE.Group(); pv.rotation.y = k / 7 * Math.PI * 2; const tip = new THREE.Group(); tip.position.z = 0.1; pv.add(tip); const m = makeCard(pp[0], { paint: pp[1], paper: H.paper, thickness: 0.02, edgeWidth: 0.01, pxPerUnit: 110, seed: 900 + i * 10 + k, back: 'mirror', folds: [], contact: null, tone: 0 }); tip.add(m); headG.add(pv); petals.push(tip); }
      headG.visible = false; H.scene.add(headG);
      flowers.push({ head: headG, petals, stem, x, z, a });
    }
    Object.assign(W, { flowers, plaza: PLAZA, gateZ: GATE_Z });
  });

  Object.assign(W, { C, SITES, BACKZ, LEFTX, WIN, mouseHole: [PX - 4.0, BACKZ], door: [LEFTX, -1.0], tree: [PX - 6.6, -3.9], chair: [PX + 5.2, 1.2], chairYaw: -0.5, basket: [PX + 2.6, 2.5], gift: [PX + 0.2, 2.7], fire: [PX + 7.6, BACKZ], clock: [PX - 2.3, BACKZ + 0.95] });
  return W;
}
