// 요술 항아리 / the world: an autumn village on one printed page. Left to right: the farmer's field (furrows, the pit
// where the jar lies), the farmer's thatched house and its yard (stone walls, crocks, a persimmon tree), the village
// lane with five neighbours' thatched houses, the rich man's tiled gate; far back left, the rich man's big room (an
// interior that rises only for its three scenes).
//   sets   'land'  everything outdoors that pops up (trees, walls, flowers, crocks, far hills): rises at the opening
//          'pit'   the dug earth round the pit: rises when the farmer clears the soil (R02)
//          'hall'  the rich man's room: rises for R07, folds for R10
//          'feast' the low table and the dishes in the farmer's yard (R10)
//   houses every house is a tight solid: four walls, a hip roof of four slopes over them with eaves (no flat fronts,
//          no gaps, nothing missing). They stand from the first frame (a rigid volume cannot fold flat on one hinge).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { actorKit, blob, sym, line, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#e6d7b2', wash: '#dccb9c', washDeep: '#cbb684', washPale: '#efe4c6', soil: '#b88a5c', soilDeep: '#956a42', soilLit: '#caa072',
  yard: '#eadcbb', yardDeep: '#d9c89e', lane: '#efe3c3', wall: '#e8d6ae', wallDeep: '#cdb88c', timber: '#8a6242', paper: '#f6efdc',
  thatch: '#d6b06a', thatchDeep: '#b88c48', thatchLit: '#e6c682', rope: '#9a7238', tile: '#6d7480', tileDeep: '#555b66', tileLit: '#8a909a',
  stone: '#b9ad98', stoneDeep: '#978a76', stoneLit: '#d2c7b2', red: '#b8433a', redDeep: '#93332c', green: '#5f8a5a', blue: '#4f6f9a', gold: '#e6bd5a',
  leaf: '#7f9a4a', leafDeep: '#5f7a3c', pine: '#4f6f44', pineDeep: '#3d5636', bark: '#7c583e', persimmon: '#e7783a', autumn: '#d9893e', autumnLit: '#e8a54e',
  cosmos: '#e88aa8', cosmosW: '#f6e8ec', mum: '#f0c04a', peony: '#d9567a', floor: '#c99a62', floorDeep: '#a87a48', floorLit: '#dcb27a',
  hillA: '#cdb98a', hillB: '#b9aa80', hillC: '#a6a08a', hillD: '#979a8e', ink: '#3a2412',
};
export const SPOTS = {
  pit: [-22, 1.6], fieldFarmer: [-23.6, 2.4], fieldGate: [-9.5, 0.6],
  house: [0, -9.2], jar: [0.4, -1.4], yardFarmer: [-2.2, -0.9], yardWife: [2.9, -0.9],
  lane: [[-6, 2.2], [6, 1.6], [12, -4.6], [17, -6.2], [22, -7.0], [27, -6.4], [31, -3.2]],
  doors: [[15, -8.4], [20.5, -11.4], [26, -8.4], [17.5, -16.4], [23.5, -17.4]],
  gate: [34, -6.6], gateFarmer: [32.0, -3.4], gateRich: [35.4, -3.6],
  hall: [-31, -26.5], hallJar: [-29.2, -27.4], hallRich: [-32.6, -26.8],
};

export function buildWorld(H, stage) {
  const R = P2.rng(4243), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const K = actorKit(H, { T: 0.05, ppu: 44, edge: 0.03, edgeColor: '#eadbb8', depth: 0.6, shade: '#4a2a14' });
  const EDGE = 0.05;
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, gap = '#4f4024' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 260 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip: 0.5, lipColor: '#f2e6c4' }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade('#4a2a14', { alpha: soft, blurPx: 8 }); }];
  };
  const put = ([pts, paint], x, z, o = {}) => H.popup(pts, paint, { x, z, edge: EDGE, sway: 0.2, ...o });

  // ---- a planar card through 3D corners (counter-clockwise seen from outside): the faces of the solid houses -------------
  const planar = (P3, paint, { name = 'face', parent = H.scene, back = 'kraft', ppu = null } = {}) => {
    const o = new THREE.Vector3(...P3[0]), ex = new THREE.Vector3(...P3[1]).sub(o).normalize(), v2 = new THREE.Vector3(...P3[2]).sub(o);
    const n = new THREE.Vector3().crossVectors(ex, v2).normalize(), ey = new THREE.Vector3().crossVectors(n, ex);
    const pts = P3.map((p) => { const d = new THREE.Vector3(...p).sub(o); return [d.dot(ex), d.dot(ey)]; });
    const gr = new THREE.Group(); gr.name = name; gr.position.copy(o); gr.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(ex, ey, n));
    gr.add(K.card([pts, paint], { name, back, rim: 0.02, k: ppu ? ppu / 44 : 1 })); parent.add(gr);
    return gr;
  };
  // prints
  const wallPaint = ({ door = 0, win = 0, col = C.wall, posts = 3 } = {}) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.04), 0.3);
    P.draw((g) => {
      g.fillStyle = P2.rgba(C.timber, 0.95);
      for (let i = 0; i <= posts; i++) { const x = box.x0 + 0.06 + (box.w - 0.12) * i / posts; g.fillRect(x - 0.06, box.y0, 0.12, box.h); }
      g.fillRect(box.x0, box.y0 + box.h - 0.14, box.w, 0.1);
      g.fillStyle = P2.rgba(C.stoneDeep, 0.9); g.fillRect(box.x0, box.y0, box.w, 0.16);
      const lattice = (x, y, w, h) => { g.fillStyle = C.timber; g.fillRect(x - 0.04, y - 0.04, w + 0.08, h + 0.08); g.fillStyle = C.paper; g.fillRect(x, y, w, h); g.strokeStyle = P2.rgba(C.timber, 0.8); g.lineWidth = 0.025; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + w * k / 4, y); g.lineTo(x + w * k / 4, y + h); g.stroke(); } for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(x, y + h * k / 5); g.lineTo(x + w, y + h * k / 5); g.stroke(); } };
      for (let i = 0; i < door; i++) { const w = 0.62, x = box.x0 + box.w * (i + 0.5) / door - w / 2; lattice(x, box.y0 + 0.22, w, Math.min(1.2, box.h - 0.5)); }
      for (let i = 0; i < win; i++) { const w = 0.5, x = box.x0 + box.w * (i + 0.5) / win - w / 2; lattice(x, box.y0 + box.h * 0.45, w, 0.42); }
    });
    P.innerShade('#4a2a14', { alpha: 0.18, blurPx: 8 });
  };
  const roofPaint = (thatch) => (P) => {
    const { box, r } = P;
    if (thatch) {
      P.gradient(C.thatchDeep, C.thatchLit, 0.6);
      P.draw((g) => { g.lineCap = 'round'; for (let i = 0; i < box.w * box.h * 26; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.strokeStyle = P2.rgba(r() < 0.5 ? C.thatchDeep : C.thatchLit, 0.55); g.lineWidth = 0.025; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 0.06, y - 0.16); g.stroke(); }
        g.strokeStyle = P2.rgba(C.rope, 0.85); g.lineWidth = 0.05; for (let k = 1; k < 4; k++) { const y = box.y0 + box.h * k / 4; g.beginPath(); g.moveTo(box.x0, y); g.lineTo(box.x1, y); g.stroke(); } });
    } else {
      P.gradient(C.tileDeep, C.tileLit, 0.6);
      P.draw((g) => { g.strokeStyle = P2.rgba(C.tileDeep, 0.9); g.lineWidth = 0.05; for (let x = box.x0; x < box.x1; x += 0.22) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); } g.fillStyle = P2.rgba('#f2ece0', 0.8); g.fillRect(box.x0, box.y0, box.w, 0.07); });
    }
    P.innerShade('#2a1a0a', { alpha: 0.2, blurPx: 8 });
  };
  /** A solid house: walls w x d x h at (x, z) facing +z (yaw rad), a hip roof (rh high, eaves o) of thatch or tile. */
  const house = (x, z, { w = 4, d = 2.6, h = 1.7, rh = 1.2, o = 0.32, thatch = true, yaw = 0, door = 2, win = 1, sideWin = 1, wallCol = C.wall, name = 'house', front = null } = {}) => {
    const g = new THREE.Group(); g.name = name; g.position.set(x, 0.02, z); g.rotation.y = yaw; H.scene.add(g);
    const x0 = -w / 2, x1 = w / 2, zf = d / 2, zb = -d / 2;
    planar([[x0, 0, zf], [x1, 0, zf], [x1, h, zf], [x0, h, zf]], front || wallPaint({ door, win, col: wallCol, posts: Math.max(2, Math.round(w / 1.3)) }), { parent: g, name: `${name} front` });
    planar([[x1, 0, zb], [x0, 0, zb], [x0, h, zb], [x1, h, zb]], wallPaint({ win: 1, col: wallCol, posts: 2 }), { parent: g, name: `${name} back` });
    planar([[x1, 0, zf], [x1, 0, zb], [x1, h, zb], [x1, h, zf]], wallPaint({ win: sideWin, col: wallCol, posts: 2 }), { parent: g, name: `${name} right` });
    planar([[x0, 0, zb], [x0, 0, zf], [x0, h, zf], [x0, h, zb]], wallPaint({ win: sideWin, col: wallCol, posts: 2 }), { parent: g, name: `${name} left` });
    const tan = rh / (d / 2 + o), ye = h - o * tan + 0.01, yr = ye + rh, half = Math.max(0.05, w / 2 - d / 2);
    const E = [[x0 - o, ye, zf + o], [x1 + o, ye, zf + o], [x1 + o, ye, zb - o], [x0 - o, ye, zb - o]], RR = [half, yr, 0], RL = [-half, yr, 0];
    const rp = roofPaint(thatch);
    planar([E[0], E[1], RR, RL], rp, { parent: g, name: `${name} roof front` });
    planar([E[2], E[3], RL, RR], rp, { parent: g, name: `${name} roof back` });
    planar([E[1], E[2], RR], rp, { parent: g, name: `${name} roof right` });
    planar([E[3], E[0], RL], rp, { parent: g, name: `${name} roof left` });
    // the soffit: the eaves' underside closes the box (no gap between the roof and the walls, seen from below)
    planar([[x0 - o, ye, zb - o], [x1 + o, ye, zb - o], [x1 + o, ye, zf + o], [x0 - o, ye, zf + o]].reverse(), (P) => P.gradient(C.thatchDeep, C.thatchDeep, 0), { parent: g, name: `${name} soffit`, back: false });
    return g;
  };
  /** A solid low wall (a stone wall or a plastered wall with a tile cap): a closed box. */
  const wallBox = (x0, z0, x1, z1, { h = 0.8, t = 0.45, stone = true, cap = false, name = 'wall' } = {}) => {
    const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), g = new THREE.Group(); g.name = name;
    g.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); g.rotation.y = a; H.scene.add(g);
    const p = stone ? (P) => { const { box, r } = P; P.gradient(C.stoneDeep, C.stone, 0.4); P.layer((gg) => { for (let y = box.y0 + 0.02; y < box.y1; y += 0.22) for (let xx = box.x0 + (Math.round(y * 9) % 2) * 0.15; xx < box.x1; xx += 0.3) D2.ell(gg, xx + r() * 0.04, y + 0.1, 0.13 + r() * 0.03, 0.09 + r() * 0.02, r() * 0.4); }, C.stoneLit, { depth: 0.5 }); P.innerShade('#2a1a0a', { alpha: 0.2, blurPx: 6 }); }
      : (P) => { P.gradient(P2.shade(C.wall, -0.05), C.wall, 0.4); P.draw((gg) => { gg.fillStyle = P2.rgba(C.red, 0.85); gg.fillRect(P.box.x0, P.box.y0, P.box.w, 0.16); }); P.innerShade('#2a1a0a', { alpha: 0.16, blurPx: 6 }); };
    const X0 = -L / 2, X1 = L / 2, ZF = t / 2, ZB = -t / 2;
    planar([[X0, 0, ZF], [X1, 0, ZF], [X1, h, ZF], [X0, h, ZF]], p, { parent: g, name: `${name} front` });
    planar([[X1, 0, ZB], [X0, 0, ZB], [X0, h, ZB], [X1, h, ZB]], p, { parent: g, name: `${name} back` });
    planar([[X1, 0, ZF], [X1, 0, ZB], [X1, h, ZB], [X1, h, ZF]], p, { parent: g, name: `${name} end r` });
    planar([[X0, 0, ZB], [X0, 0, ZF], [X0, h, ZF], [X0, h, ZB]], p, { parent: g, name: `${name} end l` });
    if (cap) {   // a little tiled ridge cap: two slopes and two gable ends
      const o = 0.12, rh = 0.3, E = [[X0 - o, h, ZF + o], [X1 + o, h, ZF + o], [X1 + o, h, ZB - o], [X0 - o, h, ZB - o]];
      planar([E[0], E[1], [X1 + o, h + rh, 0], [X0 - o, h + rh, 0]], roofPaint(false), { parent: g, name: `${name} cap f` });
      planar([E[2], E[3], [X0 - o, h + rh, 0], [X1 + o, h + rh, 0]], roofPaint(false), { parent: g, name: `${name} cap b` });
      planar([E[1], E[2], [X1 + o, h + rh, 0]], roofPaint(false), { parent: g, name: `${name} cap r` });
      planar([E[3], E[0], [X0 - o, h + rh, 0]], roofPaint(false), { parent: g, name: `${name} cap l` });
    } else planar([[X0, h, ZF], [X1, h, ZF], [X1, h, ZB], [X0, h, ZB]], p, { parent: g, name: `${name} top` });
    return g;
  };

  // ---- the pieces that pop up ------------------------------------------------------------------------------------------
  const P = {
    tree({ h = 6, crown = C.autumn, fruit = C.persimmon, n = 16 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, 0], [0.1, h * 0.35], [-0.05, h * 0.55]], 0.5, 0.3); ribbon(g, [[0.05, h * 0.4], [0.9, h * 0.6]], 0.2, 0.12); ribbon(g, [[0, h * 0.45], [-0.9, h * 0.62]], 0.2, 0.12);
        g.fillStyle = ink(crown); blob(g, [[-h * 0.38, h * 0.55], [-h * 0.3, h * 0.82], [-h * 0.05, h * 0.98], [h * 0.25, h * 0.9], [h * 0.4, h * 0.66], [h * 0.25, h * 0.48], [-h * 0.15, h * 0.46]]);
        g.fillStyle = ink(P2.shade(crown, 0.12)); for (let i = 0; i < 9; i++) D2.ell(g, rr(-h * 0.28, h * 0.28), rr(h * 0.58, h * 0.9), h * 0.07, h * 0.05, rr(0, 3));
        g.fillStyle = ink(fruit); for (let i = 0; i < n; i++) D2.ell(g, rr(-h * 0.3, h * 0.3), rr(h * 0.52, h * 0.88), 0.14, 0.13);
      }, h * 0.85, h * 1.02, 'persimmon tree', { depth: 0.6 });
    },
    pine({ h = 7 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, 0], [0.3, h * 0.4], [-0.1, h * 0.93]], 0.42, 0.22);
        for (const [y, w, x] of [[0.42, 0.42, 0.3], [0.6, 0.36, -0.4], [0.76, 0.3, 0.2], [0.9, 0.2, -0.1]]) { g.fillStyle = ink(C.pine); blob(g, [[x - h * w * 0.5, y * h], [x - h * w * 0.2, y * h + h * 0.08], [x + h * w * 0.25, y * h + h * 0.07], [x + h * w * 0.5, y * h], [x, y * h - h * 0.04]]); g.fillStyle = ink(C.pineDeep, 'print'); D2.rect(g, x - h * w * 0.4, y * h - h * 0.02, h * w * 0.8, h * 0.02, 0.05); }
      }, h * 0.8, h * 1.0, 'pine', { depth: 0.6 });
    },
    flowers({ w = 1.6, h = 0.9, col = C.cosmos } = {}) {
      return piece((g, ink) => {
        for (let i = 0; i < 7; i++) { const x = rr(-w * 0.4, w * 0.4), y = rr(h * 0.5, h); g.fillStyle = ink(C.leaf); ribbon(g, [[x * 0.5, 0], [x, y]], 0.05, 0.04); g.fillStyle = ink(i % 3 ? col : C.cosmosW); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; D2.ell(g, x + Math.cos(a) * 0.09, y + Math.sin(a) * 0.09, 0.07, 0.045, a); } g.fillStyle = ink(C.mum, 'print'); D2.ell(g, x, y, 0.04, 0.04); }
        g.fillStyle = ink(C.leafDeep); D2.ell(g, 0, 0.08, w * 0.4, 0.14);
      }, w + 0.4, h + 0.25, 'flowers', { depth: 0.5, gap: '#3c4a24' });
    },
    crocks() {
      return piece((g, ink) => {
        for (const [x, s] of [[-0.75, 0.75], [0.0, 1.0], [0.7, 0.85], [-0.35, 0.55], [0.4, 0.55]]) { g.fillStyle = ink('#5e3e30'); blob(g, [[x - 0.32 * s, 0.0], [x - 0.42 * s, 0.35 * s], [x - 0.26 * s, 0.68 * s], [x + 0.26 * s, 0.68 * s], [x + 0.42 * s, 0.35 * s], [x + 0.32 * s, 0.0]]); g.fillStyle = ink('#6e4c3c'); D2.ell(g, x, 0.7 * s, 0.24 * s, 0.07 * s); g.fillStyle = ink('#7a5a48', 'print'); D2.rect(g, x - 0.28 * s, 0.3 * s, 0.1 * s, 0.25 * s, 0.03); }
        g.fillStyle = ink(C.stoneDeep); D2.rect(g, -1.3, -0.08, 2.6, 0.12, 0.04);
      }, 2.8, 0.9, 'crocks', { depth: 0.6 });
    },
    sprouts({ w = 3 } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(C.soilDeep); blob(g, [[-w / 2, 0], [w / 2, 0], [w / 2 - 0.1, 0.1], [-w / 2 + 0.1, 0.1]], 0.3); for (let i = 0; i < 6; i++) { const x = -w / 2 + (i + 0.5) * w / 6; g.fillStyle = ink(C.leaf); for (const a of [-0.6, 0, 0.6]) ribbon(g, [[x, 0.04], [x + a * 0.25, 0.36]], 0.12, 0.05); } }, w + 0.3, 0.5, 'sprouts', { depth: 0.4, gap: '#3c4a24' });
    },
    hill(k, w) {
      const cols = [C.hillA, C.hillB, C.hillC, C.hillD], col = cols[k % 4], hh = w * (0.16 + 0.05 * (3 - k));
      return [P2.roughen(P2.shape.mound(R, { w, h: hh, lobes: 3, depth: 0.12 }), R), (Pp) => { Pp.gradient(P2.shade(col, -0.06), P2.shade(col, 0.06), 0.4); Pp.marks('dab', { color: P2.shade(col, -0.12), alpha: 0.5, size: 0.6, density: 0.05 }); Pp.innerShade('#3a2a10', { alpha: 0.2, blurPx: 10 }); }];
    },
    lion() {
      return piece((g, ink) => { g.fillStyle = ink(C.stone); blob(g, [[-0.4, 0], [0.4, 0], [0.42, 0.5], [0.28, 0.95], [0.0, 1.1], [-0.3, 0.95], [-0.42, 0.5]]); g.fillStyle = ink(C.stoneDeep, 'print'); for (const [x, y] of [[-0.15, 0.8], [0.15, 0.8]]) D2.ell(g, x, y, 0.05, 0.05); line(g, ink, C.stoneDeep, 0.03, [[-0.12, 0.62], [0, 0.56], [0.12, 0.62]]); g.fillStyle = ink(C.stoneLit); for (let i = 0; i < 6; i++) D2.ell(g, rr(-0.3, 0.3), rr(0.7, 1.0), 0.08, 0.06); }, 1.0, 1.2, 'stone lion', { depth: 0.6 });
    },
  };

  // ---- the page ------------------------------------------------------------------------------------------------------------
  const LANE = P2.pathLine(SPOTS.lane, { step: 0.4 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line: gl }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale]);
    torn(bandOf(LANE.pts, () => 1.6), P2.rgba(C.lane, 0.95));
    // the field: soil with furrows (rows of darker earth), turned by the hoe
    torn([[-34, -7], [-12.5, -7.5], [-12, 7], [-34, 7.5]], C.soil);
    for (let z = -6.4; z < 6.8; z += 0.9) { g.fillStyle = P2.rgba(C.soilDeep, 0.8); g.fillRect(X(-33.4), Z(z), (X(-12.6) - X(-33.4)), 0.32 * ppu); g.fillStyle = P2.rgba(C.soilLit, 0.6); g.fillRect(X(-33.4), Z(z + 0.36), (X(-12.6) - X(-33.4)), 0.16 * ppu); }
    // the yard (packed earth) and the hall's floor (planks), far back left
    torn([[-6.5, -12.5], [7.5, -12.5], [7.5, 2.8], [-6.5, 2.8]], C.yard);
    torn([[-38.5, -33], [-23.5, -33], [-23.5, -22], [-38.5, -22]], C.floor);
    for (let z = -32.6; z < -22; z += 0.7) { g.fillStyle = P2.rgba(C.floorDeep, 0.6); g.fillRect(X(-38.2), Z(z), X(-23.8) - X(-38.2), 0.05 * ppu); }
    for (let k = 0; k < 2200; k++) { const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.04 + rnd() * 0.07) * ppu; g.fillStyle = rnd() < 0.55 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : P2.rgba('#fff6e0', 0.6); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill(); }
  }, { ppu: 24, seed: 37 });
  // the pit: a hole in the field (dark inside, a rim of turned earth), a flat card on the page
  const pitCard = makeCard((() => { const o = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; o.push([Math.cos(a) * 1.15 * (1 + 0.05 * Math.sin(a * 5)), Math.sin(a) * 0.85]); } return o; })(),
    { paint: (Pp) => { const { box } = Pp; Pp.fill(C.soilDeep); Pp.draw((g) => { const gr = g.createRadialGradient(0, 0, 0.1, 0, 0, 1.0); gr.addColorStop(0, '#2e1c10'); gr.addColorStop(0.7, '#4a2e1a'); gr.addColorStop(1, C.soilDeep); g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, 1.0, 0.72, 0, 0, 7); g.fill(); }); }, paper: H.paper, thickness: 0.02, edgeWidth: 0, pxPerUnit: 70, seed: 501, folds: [], contact: null, back: false, tone: 0 });
  pitCard.rotation.x = -Math.PI / 2; pitCard.position.set(SPOTS.pit[0], 0.035, SPOTS.pit[1]); pitCard.visible = false; H.scene.add(pitCard);

  // ---- houses (solid, standing from the first frame) ------------------------------------------------------------------------
  const houses = [];
  houses.push(house(SPOTS.house[0], SPOTS.house[1], { w: 6.2, d: 3.0, h: 1.9, rh: 1.45, o: 0.42, door: 2, win: 1, name: 'farmer house' }));
  SPOTS.doors.forEach(([x, z], i) => houses.push(house(x, z - 1.6, { w: rr(3.2, 3.8), d: 2.2, h: 1.5, rh: 1.05, o: 0.32, door: 1, win: 1, name: `village house ${i}`, yaw: rr(-0.08, 0.08) })));
  // the rich man's gate: a tiled gatehouse with a red double door, plastered walls with tile caps either side
  const gateFront = (Pp) => { const { box } = Pp; Pp.gradient(P2.shade(C.wall, -0.04), C.wall, 0.3); Pp.draw((g) => {
    g.fillStyle = C.redDeep; g.fillRect(box.x0 + box.w * 0.22, box.y0 + 0.1, box.w * 0.56, box.h * 0.78); g.fillStyle = C.red; g.fillRect(box.x0 + box.w * 0.24, box.y0 + 0.12, box.w * 0.25, box.h * 0.74); g.fillRect(box.x0 + box.w * 0.51, box.y0 + 0.12, box.w * 0.25, box.h * 0.74);
    g.fillStyle = C.gold; for (const x of [0.46, 0.54]) { g.beginPath(); g.arc(box.x0 + box.w * x, box.y0 + box.h * 0.45, 0.07, 0, 7); g.fill(); }
    g.fillStyle = C.green; g.fillRect(box.x0, box.y0 + box.h - 0.32, box.w, 0.2); g.fillStyle = C.blue; for (let x = box.x0 + 0.1; x < box.x1; x += 0.4) g.fillRect(x, box.y0 + box.h - 0.3, 0.16, 0.16); g.fillStyle = C.red; g.fillRect(box.x0, box.y0 + box.h - 0.12, box.w, 0.1); }); Pp.innerShade('#2a1a0a', { alpha: 0.16, blurPx: 8 }); };
  houses.push(house(SPOTS.gate[0], SPOTS.gate[1], { w: 3.4, d: 1.8, h: 2.5, rh: 1.1, o: 0.4, thatch: false, front: gateFront, sideWin: 0, wallCol: '#efe6d2', name: 'rich gate' }));
  houses.push(house(SPOTS.gate[0], SPOTS.gate[1] - 6.5, { w: 8.0, d: 3.4, h: 2.4, rh: 1.6, o: 0.5, thatch: false, door: 3, win: 2, wallCol: '#efe6d2', name: 'rich house' }));
  wallBox(SPOTS.gate[0] - 6.2, SPOTS.gate[1] + 0.3, SPOTS.gate[0] - 1.75, SPOTS.gate[1] + 0.3, { h: 1.5, t: 0.5, stone: false, cap: true, name: 'rich wall l' });
  wallBox(SPOTS.gate[0] + 1.75, SPOTS.gate[1] + 0.3, SPOTS.gate[0] + 6.0, SPOTS.gate[1] + 0.3, { h: 1.5, t: 0.5, stone: false, cap: true, name: 'rich wall r' });
  // the farmer's stone walls round the yard (an opening toward the field and one toward the lane)
  wallBox(-6.6, -12.0, -6.6, -2.2, { name: 'yard wall w' });
  wallBox(7.6, -12.0, 7.6, -3.6, { name: 'yard wall e' });
  wallBox(-6.4, -12.3, 7.4, -12.3, { name: 'yard wall n', h: 0.9 });

  // ---- the land: pieces that pop up at the opening ------------------------------------------------------------------------
  stage.build('land', () => {
    H.stack(-14, -44, [0, 1, 2, 3].map((k) => { const [pts, paint] = P.hill(k, 52); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 6 }; }), { yaw: 0, res: 0.5 });
    H.stack(26, -42, [1, 2, 3].map((k) => { const [pts, paint] = P.hill(k, 46); return { pts, paint, d: k * 2.4, dx: (k % 2 ? -1 : 1) * 4 }; }), { yaw: -0.1, res: 0.5 });
    put(P.tree({ h: 6.2 }), -4.6, -8.2, { cross: true, sway: 0.1, res: 0.8 });
    put(P.tree({ h: 5.0, crown: C.autumnLit }), 10.6, -14.5, { cross: true, sway: 0.1, res: 0.7 });
    put(P.pine({ h: 7.5 }), 29.0, -12.8, { cross: true, sway: 0.06, res: 0.7 });
    put(P.pine({ h: 6.4 }), 40.5, -9.8, { cross: true, sway: 0.06, res: 0.7 });
    put(P.tree({ h: 5.4, crown: C.leaf, fruit: C.autumn, n: 4 }), -30, -10.5, { cross: true, sway: 0.1, res: 0.7 });
    put(P.pine({ h: 6 }), -38, -14, { cross: true, sway: 0.06, res: 0.6 });
    put(P.tree({ h: 4.6, crown: C.autumn }), 13.8, -21.5, { cross: true, sway: 0.1, res: 0.6 });
    put(P.crocks(), 5.2, -7.0, { yaw: -0.2, res: 1.2 });
    for (const [x, z, col] of [[-5.6, 1.6, C.cosmos], [6.6, 1.4, C.cosmos], [-3.6, -5.9, C.mum], [10.0, -1.6, C.cosmos], [-8.8, 3.6, C.cosmos], [13.5, -2.4, C.mum], [29.0, -3.2, C.peony], [39.2, -3.6, C.peony], [18.4, -4.2, C.cosmos], [24.6, -4.4, C.mum]])
      put(P.flowers({ col }), x, z, { sway: 0.4, res: 1.1 });
    put(P.lion(), SPOTS.gate[0] - 2.4, SPOTS.gate[1] + 1.3, { yaw: 0.2, res: 1.2 });
    put(P.lion(), SPOTS.gate[0] + 2.4, SPOTS.gate[1] + 1.3, { yaw: -0.2, res: 1.2 });
    for (let i = 0; i < 6; i++) put(P.sprouts({ w: 3.2 }), -31 + (i % 3) * 5.6, -4.6 + Math.floor(i / 3) * 1.8 - (i % 3 === 1 ? 0.9 : 0), { yaw: 0, sway: 0.3, res: 1 });
    for (let i = 0; i < 4; i++) put(P.sprouts({ w: 2.6 }), -30.5 + i * 4.4, 5.6, { yaw: 0, sway: 0.3, res: 1.2 });
  });
  // ---- the pit: the dug earth piled round the hole --------------------------------------------------------------------------
  stage.build('pit', () => {
    const mound = (w) => piece((g, ink) => { g.fillStyle = ink(C.soilDeep); blob(g, [[-w / 2, 0], [-w * 0.3, 0.3], [0, 0.42], [w * 0.3, 0.28], [w / 2, 0]]); g.fillStyle = ink(C.soilLit, 'print'); for (let i = 0; i < 8; i++) D2.ell(g, rr(-w * 0.35, w * 0.35), rr(0.05, 0.25), 0.06, 0.04); }, w + 0.2, 0.5, 'earth', { depth: 0.5 });
    put(mound(1.4), SPOTS.pit[0] - 1.25, SPOTS.pit[1] - 0.6, { yaw: 0.5, sway: 0, res: 1.6, edge: 0.025 });
    put(mound(1.2), SPOTS.pit[0] + 1.3, SPOTS.pit[1] - 0.5, { yaw: -0.5, sway: 0, res: 1.6, edge: 0.025 });
    put(mound(1.0), SPOTS.pit[0] + 0.1, SPOTS.pit[1] - 1.05, { yaw: 0, sway: 0, res: 1.6, edge: 0.025 });
  });
  // ---- the rich man's room: back wall (a screen, lattice windows, lanterns), side walls, a chest, cushions -------------------
  const [hx, hz] = SPOTS.hall;
  stage.build('hall', () => {
    const backPaint = (Pp) => { const { box } = Pp; Pp.gradient(P2.shade('#efe2c6', -0.05), '#f3e8d0', 0.3); Pp.draw((g) => {
      g.fillStyle = C.timber; for (let i = 0; i <= 5; i++) g.fillRect(box.x0 + box.w * i / 5 - 0.08, box.y0, 0.16, box.h); g.fillRect(box.x0, box.y1 - 0.25, box.w, 0.18); g.fillRect(box.x0, box.y0, box.w, 0.2);
      // the folding screen (병풍): eight panels of mountains and pines
      const sx = box.x0 + box.w * 0.3, sw = box.w * 0.4, sy = box.y0 + 0.25, sh = 2.4;
      for (let k = 0; k < 8; k++) { g.fillStyle = k % 2 ? '#f6ecd4' : '#f1e4c6'; g.fillRect(sx + k * sw / 8, sy, sw / 8 - 0.03, sh); g.fillStyle = '#7a5838'; g.fillRect(sx + k * sw / 8, sy, sw / 8 - 0.03, 0.06); g.fillRect(sx + k * sw / 8, sy + sh - 0.06, sw / 8 - 0.03, 0.06); }
      g.fillStyle = P2.rgba(C.hillC, 0.9); g.beginPath(); g.moveTo(sx + 0.1, sy + 0.9); for (let k = 0; k <= 8; k++) g.lineTo(sx + 0.1 + k * (sw - 0.2) / 8, sy + 0.9 + (k % 2 ? 0.9 : 0.3)); g.lineTo(sx + sw - 0.1, sy + 0.9); g.closePath(); g.fill();
      g.fillStyle = P2.rgba(C.pine, 0.9); for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(sx + 0.5 + k * sw / 4, sy + 1.8, 0.22, 0, 7); g.fill(); }
      g.fillStyle = '#e6493a'; g.beginPath(); g.arc(sx + sw * 0.78, sy + 2.05, 0.18, 0, 7); g.fill();
      // lattice windows either side
      for (const wx of [box.x0 + box.w * 0.08, box.x0 + box.w * 0.78]) { g.fillStyle = C.timber; g.fillRect(wx - 0.05, box.y0 + 1.0, box.w * 0.14 + 0.1, 1.5); g.fillStyle = C.paper; g.fillRect(wx, box.y0 + 1.05, box.w * 0.14, 1.4); g.strokeStyle = P2.rgba(C.timber, 0.9); g.lineWidth = 0.03; for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(wx + box.w * 0.14 * k / 5, box.y0 + 1.05); g.lineTo(wx + box.w * 0.14 * k / 5, box.y0 + 2.45); g.stroke(); } for (let k = 1; k < 7; k++) { g.beginPath(); g.moveTo(wx, box.y0 + 1.05 + 1.4 * k / 7); g.lineTo(wx + box.w * 0.14, box.y0 + 1.05 + 1.4 * k / 7); g.stroke(); } }
    }); Pp.innerShade('#4a2a14', { alpha: 0.2, blurPx: 10 }); };
    const W0 = 14.4, WH = 4.2;
    H.popup([[-W0 / 2, 0], [W0 / 2, 0], [W0 / 2, WH], [-W0 / 2, WH]], backPaint, { x: hx, z: hz - 5.8, yaw: 0, edge: EDGE, res: 1.4, order: 0 });
    const sidePaint = (Pp) => { const { box } = Pp; Pp.gradient(P2.shade('#efe2c6', -0.08), '#efe2c6', 0.3); Pp.draw((g) => { g.fillStyle = C.timber; for (let i = 0; i <= 3; i++) g.fillRect(box.x0 + box.w * i / 3 - 0.08, box.y0, 0.16, box.h); g.fillRect(box.x0, box.y1 - 0.25, box.w, 0.18); g.fillRect(box.x0, box.y0, box.w, 0.2);
      g.fillStyle = '#c84a3a'; for (const x of [0.3, 0.7]) { g.fillRect(box.x0 + box.w * x - 0.2, box.y0 + 2.2, 0.4, 0.6); g.fillStyle = '#e8b44a'; g.fillRect(box.x0 + box.w * x - 0.2, box.y0 + 2.2, 0.4, 0.08); g.fillRect(box.x0 + box.w * x - 0.2, box.y0 + 2.72, 0.4, 0.08); g.fillStyle = '#c84a3a'; } }); Pp.innerShade('#4a2a14', { alpha: 0.22, blurPx: 10 }); };
    const SD = 6.0;
    H.popup([[-SD / 2, 0], [SD / 2, 0], [SD / 2, WH], [-SD / 2, WH]], sidePaint, { x: hx - W0 / 2, z: hz - 5.8 + SD / 2, yaw: Math.PI / 2, edge: EDGE, res: 1.2, order: 1 });
    H.popup([[-SD / 2, 0], [SD / 2, 0], [SD / 2, WH], [-SD / 2, WH]], sidePaint, { x: hx + W0 / 2, z: hz - 5.8 + SD / 2, yaw: -Math.PI / 2, edge: EDGE, res: 1.2, order: 1 });
    // a lacquered chest (반닫이) and a lantern on its stand
    const chest = piece((g, ink) => { g.fillStyle = ink('#6a3e28'); D2.rect(g, -1.0, 0.1, 2.0, 1.0, 0.04); g.fillStyle = ink('#3a2418'); D2.rect(g, -0.95, 0, 0.18, 0.14, 0.02); D2.rect(g, 0.77, 0, 0.18, 0.14, 0.02); g.fillStyle = ink('#d9b04a', 'print'); for (const [x, y] of [[-0.6, 0.85], [0.6, 0.85], [0, 0.55], [-0.6, 0.3], [0.6, 0.3]]) D2.rect(g, x - 0.12, y - 0.06, 0.24, 0.12, 0.02); }, 2.2, 1.2, 'chest', { depth: 0.6 });
    put(chest, hx + 4.4, hz - 5.0, { yaw: 0, sway: 0, res: 1.6, order: 2 });
    const lantern = piece((g, ink) => { g.fillStyle = ink('#5a3a26'); ribbon(g, [[0, 0], [0, 1.6]], 0.06, 0.05); D2.rect(g, -0.3, 0, 0.6, 0.06, 0.02); g.fillStyle = ink('#f3dca0'); D2.rect(g, -0.26, 1.5, 0.52, 0.62, 0.06); g.fillStyle = ink('#c84a3a', 'print'); D2.rect(g, -0.26, 1.5, 0.52, 0.08, 0.02); D2.rect(g, -0.26, 2.04, 0.52, 0.08, 0.02); }, 0.8, 2.2, 'lantern', { depth: 0.6 });
    put(lantern, hx - 5.6, hz - 4.6, { yaw: 0.2, sway: 0, res: 1.6, order: 2 });
    put(lantern, hx + 6.0, hz - 2.2, { yaw: -0.4, sway: 0, res: 1.6, order: 2 });
  });
  return { houses, pitCard, kit: K, piece, put, P };
}
