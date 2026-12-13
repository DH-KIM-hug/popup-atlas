// 완두콩 공주 / the world: three sets on one long printed page, far enough apart that a frame never holds two.
//   'sea'     (x = SEA)    blue water printed and cut, rows of wave sails, islands with small round towers, a stone quay;
//             the ship (props.js) sails along it (R01)
//   'castle'  (x = 0)      the prince's castle: a keep (a prism fold: walls round a box, a lid, crenels) with an arched
//             gate whose two doors swing open, two round towers (ten-sided prism folds with cone roofs), a cobbled yard,
//             rose beds, hedges and round trees (R02-R03 at night in the rain, R09 by day)
//   'room'    (x = ROOM)   the guest room: wallpapered back wall with a window, two side walls, a board floor, a rug,
//             the bed (props.js) at the middle, a nightstand with a candle (R04-R08; R07 at night)
//   (the sets stand 52-56 units apart: a wide never holds two, and the glide between them always keeps an edge of one)
// Every building is a closed volume (walls all round, a lid or a roof); nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';
import { paperBox, card } from './props.js';

export const C = {
  ground: '#e9dfc6', wash: '#dfd2b2', washDeep: '#d2c39e', washPale: '#f2ead6',
  sea: '#7fb6d2', seaDeep: '#5f97bd', seaLit: '#a9d2e4', foam: '#eef7f8',
  grass: '#9bbf6a', grassDeep: '#79a352', leaf: '#6f9a48', leafLit: '#a6c870', hedge: '#5f8a44',
  stone: '#d8cbb0', stoneDeep: '#b9aa8c', stoneLit: '#ece2cc', roof: '#4f7ec0', roofDeep: '#3a64a0', roofRed: '#c4544a',
  cobble: '#cdbf9f', cobbleDeep: '#b3a383', rose: '#e0607a', rosePale: '#f5b8c4', cream: '#fbf3dc', gold: '#f0c24e',
  wall: '#f4e3c8', wallStripe: '#ecd2b2', floor: '#c9925a', floorDeep: '#a87444', rug: '#c85a5a', rugBorder: '#f0c24e', window: '#bcdcec',
  ink: '#3a2418', sand: '#efdcae', palm: '#6f9a48', trunk: '#9a6a44',
};
export const SEA = -52, ROOM = 56;

export function buildWorld(H, stage) {
  const R = P2.rng(5150), rr = (a, b) => a + R() * (b - a);
  let EDGE = 0.04;
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, gap = '#3a3a2a', lip = 0.5, lipColor = '#f6eedc' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(140, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade('#3a2a14', { alpha: soft, blurPx: 8 }); }];
  };
  const put = ([pts, paint], x, z, o = {}) => H.popup(pts, paint, { x, z, sway: 0.3, edge: EDGE, ...o });
  const flat = (poly, paint, ppu, name, y = 0.03) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: ppu, seed: 77 + poly.length, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const rectP = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

  // ---- the page -----------------------------------------------------------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale, C.washPale]);
    for (let k = 0; k < 2200; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.5 ? P2.rgba(P2.shade(C.washDeep, -0.2), 0.4) : P2.rgba('#fff8ea', 0.6);
      g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
  }, { ppu: 16, seed: 41 });

  // ---- shared pieces ----------------------------------------------------------------------------------------------------------
  const K = {
    tree({ h = rr(4.2, 5.4), col = C.leaf } = {}) {
      return piece((c, ink) => {
        c.fillStyle = ink(C.trunk); ribbon(c, [[0, -0.05], [0.05, h * 0.4], [0, h * 0.6]], 0.42, 0.3);
        c.fillStyle = ink(P2.shade(col, -0.1)); D2.ell(c, 0, h * 0.68, h * 0.34, h * 0.3);
        c.fillStyle = ink(col); D2.ell(c, -h * 0.06, h * 0.74, h * 0.26, h * 0.22);
        c.fillStyle = ink(C.leafLit); D2.ell(c, -h * 0.1, h * 0.8, h * 0.12, h * 0.1);
      }, h * 0.8, h + 0.1, 'round tree');
    },
    roses({ w = rr(2.0, 2.8) } = {}) {
      const F = Array.from({ length: 7 }, () => [rr(-0.4, 0.4) * w, rr(0.5, 1.0)]);
      return piece((c, ink) => {
        c.fillStyle = ink(C.hedge); blob(c, [[-w * 0.5, 0], [-w * 0.46, 0.6], [-w * 0.2, 1.0], [w * 0.2, 0.96], [w * 0.46, 0.62], [w * 0.5, 0]]);
        for (const [x, y] of F) { c.fillStyle = ink(R() < 0.5 ? C.rose : C.rosePale); D2.ell(c, x, y, 0.2, 0.18); }
      }, w + 0.6, 1.4, 'roses', { depth: 0.7 });
    },
    hedge({ w = 4 } = {}) {
      return piece((c, ink) => { c.fillStyle = ink(C.hedge); blob(c, [[-w / 2, 0], [-w / 2, 0.9], [-w * 0.3, 1.2], [0, 1.15], [w * 0.3, 1.22], [w / 2, 0.9], [w / 2, 0]]); c.fillStyle = ink(P2.shade(C.hedge, 0.12)); blob(c, [[-w * 0.4, 0.6], [-w * 0.2, 1.0], [w * 0.2, 0.95], [w * 0.4, 0.6]]); }, w + 0.3, 1.4, 'hedge', { depth: 0.7 });
    },
    wave({ w = 9, h = 0.9, col = C.sea } = {}) {
      return piece((c, ink) => {
        const n = Math.round(w / 1.6), pts = [[-w / 2, 0]];
        for (let i = 0; i <= n * 4; i++) { const x = -w / 2 + w * i / (n * 4), u = (i % 4) / 4; pts.push([x, h * (0.55 + 0.45 * Math.sin(u * Math.PI))]); }
        pts.push([w / 2, 0]);
        c.fillStyle = ink(col); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
        c.fillStyle = ink(C.foam, 'print'); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; D2.ell(c, x, h * 0.92, 0.32, 0.07); }
      }, w + 0.2, h + 0.1, 'wave', { depth: 0.6, soft: 0.15 });
    },
    island({ w = rr(6, 8) } = {}) {
      return piece((c, ink) => {
        c.fillStyle = ink(C.sand); blob(c, [[-w / 2, 0], [-w * 0.4, 0.8], [-w * 0.1, 1.5], [w * 0.2, 1.4], [w * 0.42, 0.8], [w / 2, 0]]);
        c.fillStyle = ink(C.grass); blob(c, [[-w * 0.36, 0.7], [-w * 0.12, 1.6], [w * 0.16, 1.55], [w * 0.36, 0.8], [0, 1.0]]);
        c.fillStyle = ink(C.trunk); ribbon(c, [[w * 0.18, 1.2], [w * 0.22, 2.6], [w * 0.14, 3.6]], 0.22, 0.16);
        c.fillStyle = ink(C.palm); for (let k = 0; k < 6; k++) P2.fillLeaf(c, w * 0.14, 3.6, 1.3, Math.PI * (0.05 + k * 0.18), 0.28);
      }, w + 0.4, 4.6, 'island', { depth: 0.8 });
    },
  };
  // a round tower: a ten-sided prism fold with a cone roof, windows printed round it, a pennant
  const towerNode = (x, z, { r = 1.7, h = 8.5, roofH = 3.4, wall = C.stone, roof = C.roof, win = '#f6d27a' } = {}) => {
    const n = 10, fp = Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + (i + 0.5) * 2 * Math.PI / n; return [Math.cos(a) * r, Math.sin(a) * r]; }).reverse();
    const wallPaint = (k) => (P) => { const { box, g } = P; P.gradient(P2.shade(wall, -0.06), P2.shade(wall, 0.05), 0); P.draw(() => { g.fillStyle = P2.shade(wall, -0.12); for (let y = box.y0 + 0.5; y < box.y0 + box.h; y += 0.55) g.fillRect(box.x0, y, box.w, 0.03); if (k % 3 === 0) { g.fillStyle = '#5a4030'; g.beginPath(); g.ellipse(box.x0 + box.w / 2, box.y0 + box.h * 0.66, 0.22, 0.36, 0, 0, 7); g.fill(); g.fillStyle = win; g.beginPath(); g.ellipse(box.x0 + box.w / 2, box.y0 + box.h * 0.66, 0.16, 0.29, 0, 0, 7); g.fill(); } }); P.innerShade('#3a2a14', { alpha: 0.2, blurPx: 6 }); };
    const roofPaint = (P) => { P.gradient(P2.shade(roof, -0.1), P2.shade(roof, 0.06), 1.2); P.marks('tick', { color: P2.shade(roof, -0.25), alpha: 0.4, size: 0.08, density: 0.4, angle: 0, width: 1.2 }); P.innerShade('#1a2a40', { alpha: 0.2, blurPx: 6 }); };
    const node = prismFold(fp, { h, roof: 'pyramid', roofH, paints: { wall: Array.from({ length: n }, (_, k) => wallPaint(k)), roof: roofPaint }, ...H.cardOpts(x, z, 1, null, 1.1), print: { pxPerUnit: 44, effects: 1 }, center: true, seed: 300 + Math.round(x) });
    const pen = card(H, [[0, 0], [0.12, 0], [0.12, 1.6], [1.0, 1.35], [0.12, 1.05]], (P) => { P.fill('#d8485a'); P.layer((g) => D2.rect(g, -0.1, 0, 0.24, 1.7), '#8a5a34', { depth: 0.4 }); }, { ppu: 60, edge: 0.012, name: 'pennant' });
    pen.position.set(0, h + roofH - 0.1, 0); node.add(pen);
    return H.popup(null, null, { node, height: h + roofH, x, z, yaw: 0, sway: 0 });
  };

  // ---- the sea --------------------------------------------------------------------------------------------------------------
  const seaPaint = (P) => {
    const { box, r, g } = P; P.gradient(C.seaDeep, C.sea, 1.57);
    P.draw(() => { g.strokeStyle = P2.rgba(C.seaLit, 0.7); g.lineWidth = 0.06; g.lineCap = 'round'; for (let i = 0; i < box.w * box.h * 0.08; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.beginPath(); g.arc(x, y, 0.35 + r() * 0.3, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } });
    P.innerShade('#1a3a5a', { alpha: 0.18, blurPx: 14 });
  };
  flat(rectP(SEA - 26, -18, SEA + 26, 12), seaPaint, 14, 'sea water');
  let quay = null;
  stage.build('sea', () => {
    EDGE = 0.04;
    for (let row = 0; row < 6; row++) {                                 // wave rows across the water, nearer ones lower and paler (none through the quay)
      const z = -12 + row * 4.0, cols = [C.seaDeep, C.sea, C.seaLit];
      for (let k = -2; k <= 2; k++) {
        const w = rr(8, 10), x = SEA + k * 9.5 + (row % 2) * 4.5, zz = z + rr(-0.3, 0.3);
        if (zz > 0.4 && zz < 5.6 && x - w / 2 < SEA - 12.5 && x + w / 2 > SEA - 19.5) continue;
        put(K.wave({ w, h: 0.7 + (5 - row) * 0.12, col: cols[(row + k + 6) % 3] }), x, zz, { sway: 0.5, yaw: 0, res: 0.9 });
      }
    }
    for (const [dx, dz, s] of [[-14, -16, 1.0], [2, -17, 1.2], [16, -15, 0.95]]) put(K.island({ w: 7 * s }), SEA + dx, dz, { yaw: 0, sway: 0.1, res: 0.8 });
    towerNode(SEA + 3.2, -18.2, { r: 0.8, h: 3.2, roofH: 1.6, roof: C.roofRed });
    towerNode(SEA - 12.5, -17.2, { r: 0.7, h: 2.6, roofH: 1.4 });
    // the stone quay at the left front where the prince boards
    const stoneP = (P) => { const { box, g } = P; P.gradient(P2.shade(C.stone, -0.1), P2.shade(C.stone, 0.04), 0); P.draw(() => { g.fillStyle = P2.shade(C.stone, -0.2); for (let y = box.y0 + 0.4; y < box.y0 + box.h; y += 0.4) g.fillRect(box.x0, y, box.w, 0.03); for (let y = box.y0; y < box.y0 + box.h; y += 0.4) for (let x = box.x0 + ((y * 2.5) % 1) * 0.6; x < box.x0 + box.w; x += 1.2) g.fillRect(x, y, 0.03, 0.4); }); P.innerShade('#3a2a14', { alpha: 0.2, blurPx: 6 }); };
    const qn = paperBox(H, { w: 6, h: 1.2, d: 4, front: stoneP, ppu: 44, name: 'quay' });
    quay = H.popup(null, null, { node: qn, height: 1.2, x: SEA - 16, z: 3, yaw: 0, sway: 0, level: true });
  });

  // ---- the castle -------------------------------------------------------------------------------------------------------------
  const yardPaint = (P) => {
    const { box, r, g } = P; P.fill(C.cobble);
    P.draw(() => { for (let i = 0; i < box.w * box.h * 1.2; i++) { const x = box.x0 + r() * box.w, y = box.y0 + r() * box.h; g.fillStyle = r() < 0.5 ? P2.shade(C.cobble, -0.08) : P2.shade(C.cobble, 0.06); g.beginPath(); g.ellipse(x, y, 0.22, 0.15, r() * 3, 0, 7); g.fill(); } });
    P.innerShade('#4a3a20', { alpha: 0.16, blurPx: 12 });
  };
  const lawnPaint = (P) => { P.gradient(C.grassDeep, C.grass, 1.57); P.marks('tick', { color: P2.shade(C.grass, -0.2), alpha: 0.5, size: 0.06, density: 0.5, angle: 1.4, width: 1.2 }); P.innerShade('#2a4010', { alpha: 0.16, blurPx: 12 }); };
  flat(rectP(-24, -14, 24, 14), lawnPaint, 12, 'castle lawn', 0.02);
  flat(rectP(-9, -4.2, 9, 12), yardPaint, 22, 'castle yard', 0.035);
  let doors = null, keep = null;
  stage.build('castle', () => {
    EDGE = 0.04;
    // the keep: walls round a box, a lid, crenels on the front and back; the arched gate cut through the front wall
    const W = 10, Dp = 6.5, Hk = 7;
    const arch = (() => { const pts = [[W / 2 - 1.3, 0], [W / 2 + 1.3, 0]]; for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; pts.push([W / 2 + Math.cos(a) * 1.3, 2.4 + Math.sin(a) * 1.3]); } return pts; })();
    const wallP = (front) => (P) => {
      const { box, g } = P; P.gradient(P2.shade(C.stone, -0.06), P2.shade(C.stone, 0.05), 0);
      P.draw(() => {
        g.fillStyle = P2.shade(C.stone, -0.12); for (let y = box.y0 + 0.5; y < box.y0 + box.h; y += 0.55) g.fillRect(box.x0, y, box.w, 0.03);
        for (let y = box.y0; y < box.y0 + box.h; y += 0.55) for (let x = box.x0 + ((y * 3.7) % 1) * 0.9; x < box.x0 + box.w; x += 1.4) g.fillRect(x, y, 0.03, 0.55);
        const winAt = front ? [box.x0 + 1.6, box.x0 + box.w - 1.6] : [box.x0 + box.w * 0.3, box.x0 + box.w * 0.7];
        for (const x of winAt) { g.fillStyle = '#5a4030'; g.beginPath(); g.moveTo(x - 0.45, box.y0 + 3.6); g.lineTo(x - 0.45, box.y0 + 4.8); g.arc(x, box.y0 + 4.8, 0.45, Math.PI, 0, false); g.lineTo(x + 0.45, box.y0 + 3.6); g.closePath(); g.fill(); g.fillStyle = '#f6d27a'; g.fillRect(x - 0.34, box.y0 + 3.7, 0.68, 1.1); g.beginPath(); g.arc(x, box.y0 + 4.8, 0.34, Math.PI, 0, false); g.fill(); g.fillStyle = '#5a4030'; g.fillRect(x - 0.03, box.y0 + 3.7, 0.06, 1.45); }
      });
      P.innerShade('#3a2a14', { alpha: 0.2, blurPx: 7 });
    };
    const lidP = (P) => { P.fill(P2.shade(C.stone, -0.04)); P.marks('dot', { color: C.stoneDeep, alpha: 0.5, size: 0.06, density: 0.3 }); P.innerShade('#3a2a14', { alpha: 0.2, blurPx: 7 }); };
    const node = prismFold([[-W / 2, 0], [W / 2, 0], [W / 2, -Dp], [-W / 2, -Dp]], { h: Hk, roof: 'flat', paints: { wall: [wallP(true), wallP(false), wallP(false), wallP(false)], roof: lidP }, holes: { 0: [arch] }, ...H.cardOpts(0, -5, 1, null, 1.1), print: { pxPerUnit: 40, effects: 1 }, seed: 211 });
    const crenel = (w) => { const pts = [[-w / 2, 0], [w / 2, 0]]; const n = Math.round(w / 0.9); for (let i = n; i >= 0; i--) { const x = -w / 2 + w * i / n; pts.push([x, 0.8]); if (i) pts.push([x, 0.8], [x - w / n * 0.5, 0.8], [x - w / n * 0.5, 0.4], [x - w / n, 0.4]); } return pts; };
    for (const zc of [-0.04, -Dp + 0.04]) { const cr = card(H, crenel(W), wallP(false), { ppu: 40, edge: 0.02, name: 'crenels' }); cr.position.set(0, Hk, zc); node.add(cr); }
    // the two doors in the arch, each on its own hinge post (they swing in)
    const doorP = (P) => { const { box, g } = P; P.gradient('#8a5634', '#a46a40', 0); P.draw(() => { g.fillStyle = '#6a3e22'; for (let x = box.x0 + 0.3; x < box.x0 + box.w; x += 0.32) g.fillRect(x, box.y0, 0.03, box.h); g.fillStyle = '#3a2a2a'; g.fillRect(box.x0, box.y0 + 0.8, box.w, 0.09); g.fillRect(box.x0, box.y0 + 2.6, box.w, 0.09); }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 5 }); };
    doors = [-1, 1].map((sd) => {
      const pv = new THREE.Group(); pv.position.set(sd * 1.28, 0, -0.1); node.add(pv);
      const pts = [[0, 0], [-sd * 1.28, 0]]; for (let i = 0; i <= 7; i++) { const a = Math.PI / 2 * i / 7; pts.push([-sd * (1.28 - Math.sin(a) * 1.28) * 1, 2.4 + Math.cos(a) * 1.28]); }
      const ordered = sd > 0 ? pts.slice().reverse() : pts;
      const d = card(H, ordered.map(([x, y]) => [x, Math.min(y, 3.66)]), doorP, { ppu: 50, edge: 0.016, name: 'gate door' }); pv.add(d);
      return pv;
    });
    keep = H.popup(null, null, { node, height: Hk, x: 0, z: -4.5, yaw: 0, sway: 0, level: true });
    towerNode(-6.9, -6.5, { r: 1.8, h: 9.2, roofH: 3.6 });
    towerNode(6.9, -6.5, { r: 1.8, h: 9.2, roofH: 3.6 });
    // the yard: rose beds, hedges, round trees; trees and hills behind the castle close the top of the low shots
    for (const [x, z] of [[-6.5, 2.5], [6.8, 2.2], [-7.5, 7.5], [7.2, 8.0]]) put(K.roses(), x, z, { sway: 0.3, yaw: 0 });
    for (const [x, z] of [[-11.5, 0.5], [11.5, 0.8], [-12.5, 6.0], [12.5, 6.5]]) put(K.hedge({ w: 4.2 }), x, z, { sway: 0.15, yaw: (x < 0 ? 1 : -1) * 0.5 });
    for (const [x, z, s] of [[-13.5, -3.5, 1.1], [13.8, -3.0, 1.15], [-16, 3.5, 1.0], [16, 4.0, 1.0], [-11, -11, 1.3], [10.5, -11.5, 1.35], [0, -13.5, 1.5], [-19, -8, 1.3], [19, -8.5, 1.3]]) put(K.tree({ h: 4.6 * s }), x, z, { cross: true, sway: 0.2 });
  });

  // ---- the guest room -----------------------------------------------------------------------------------------------------------
  const floorPaint = (P) => { const { box, g } = P; P.fill(C.floor); P.draw(() => { g.fillStyle = C.floorDeep; for (let y = box.y0; y < box.y0 + box.h; y += 0.9) g.fillRect(box.x0, y, box.w, 0.05); for (let y = box.y0; y < box.y0 + box.h; y += 0.9) for (let x = box.x0 + ((y * 1.7) % 1) * 3; x < box.x0 + box.w; x += 4.2) g.fillRect(x, y, 0.05, 0.9); }); P.marks('tick', { color: C.floorDeep, alpha: 0.35, size: 0.08, density: 0.3, angle: 0, width: 1 }); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 14 }); };
  flat(rectP(ROOM - 16, -10, ROOM + 16, 8), floorPaint, 18, 'room floor', 0.03);
  const rugPaint = (P) => { const { box } = P, cx = box.x0 + box.w / 2, cy = box.y0 + box.h / 2; P.fill(C.rugBorder); P.layer((g) => D2.ell(g, cx, cy, 4.2, 1.9), C.rug, { depth: 0.4 }); P.layer((g) => D2.ell(g, cx, cy, 2.6, 1.0), '#e8a07a', { depth: 0.3 }); P.marks('dot', { color: '#f6d27a', alpha: 0.7, size: 0.06, density: 0.2 }); };
  flat(Array.from({ length: 36 }, (_, i) => [ROOM - 1 + Math.cos(i / 36 * 6.283) * 4.6, 2.6 + Math.sin(i / 36 * 6.283) * 2.2]), rugPaint, 30, 'rug', 0.05);
  let candle = null;
  stage.build('room', () => {
    EDGE = 0.03;
    const wallPaint = (w, h, { win = false, door = false } = {}) => (P) => {
      const { box, g } = P; P.fill(C.wall);
      P.draw(() => {
        g.fillStyle = C.wallStripe; for (let x = box.x0; x < box.x0 + box.w; x += 1.0) g.fillRect(x, box.y0 + 1.6, 0.42, box.h);
        g.fillStyle = '#d9b48a'; g.fillRect(box.x0, box.y0, box.w, 1.6); g.fillStyle = '#c49a6c'; g.fillRect(box.x0, box.y0 + 1.5, box.w, 0.12);   // the wainscot and its rail
        if (win) { const x = box.x0 + box.w * 0.24, y = box.y0 + 5.5; g.fillStyle = '#8a5a34'; g.fillRect(x - 2.1, y - 0.2, 4.2, 5.4); g.fillStyle = C.window; g.fillRect(x - 1.9, y, 3.8, 5.0); g.fillStyle = '#f6f9fb'; g.beginPath(); g.ellipse(x - 0.6, y + 3.6, 1.0, 0.36, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 0.7, y + 3.9, 0.7, 0.26, 0, 0, 7); g.fill(); g.fillStyle = '#8a5a34'; g.fillRect(x - 0.06, y, 0.12, 5.0); g.fillRect(x - 1.9, y + 2.4, 3.8, 0.12); g.fillStyle = '#d0606a'; g.fillRect(x - 2.7, y - 0.5, 0.9, 6.2); g.fillRect(x + 1.8, y - 0.5, 0.9, 6.2); g.fillStyle = '#b84a56'; g.fillRect(x - 2.9, y + 5.6, 5.8, 0.4); }
        if (!win && !door) { const x = box.x0 + box.w * 0.72, y = box.y0 + 7.2; g.fillStyle = '#c9952e'; g.fillRect(x - 1.6, y - 1.2, 3.2, 2.6); g.fillStyle = '#9cc6a8'; g.fillRect(x - 1.35, y - 0.95, 2.7, 2.1); g.fillStyle = '#6f9a48'; g.beginPath(); g.moveTo(x - 1.35, y - 0.95); g.lineTo(x - 0.3, y + 0.6); g.lineTo(x + 0.5, y - 0.1); g.lineTo(x + 1.35, y + 0.4); g.lineTo(x + 1.35, y - 0.95); g.closePath(); g.fill(); }
        if (door) { const x = box.x0 + box.w * 0.5; g.fillStyle = '#8a5634'; g.fillRect(x - 1.5, box.y0, 3.0, 5.6); g.beginPath(); g.arc(x, box.y0 + 5.6, 1.5, Math.PI, 0, false); g.fill(); g.fillStyle = '#a46a40'; g.fillRect(x - 1.25, box.y0 + 0.2, 1.1, 5.2); g.fillRect(x + 0.15, box.y0 + 0.2, 1.1, 5.2); g.fillStyle = C.gold; g.beginPath(); g.ellipse(x + 0.4, box.y0 + 2.8, 0.12, 0.12, 0, 0, 7); g.fill(); }
      });
      P.innerShade('#4a3018', { alpha: 0.2, blurPx: 14 });
    };
    const WB = 32, HB = 16, WS = 16;
    put([[[-WB / 2, 0], [WB / 2, 0], [WB / 2, HB], [-WB / 2, HB]], wallPaint(WB, HB, { win: true })], ROOM, -10, { yaw: 0, sway: 0, res: 0.9, level: true });
    put([[[-WS / 2, 0], [WS / 2, 0], [WS / 2, HB], [-WS / 2, HB]], wallPaint(WS, HB, { door: true })], ROOM - 16, -2, { yaw: Math.PI / 2, sway: 0, res: 0.8, level: true });
    put([[[-WS / 2, 0], [WS / 2, 0], [WS / 2, HB], [-WS / 2, HB]], wallPaint(WS, HB, {})], ROOM + 16, -2, { yaw: -Math.PI / 2, sway: 0, res: 0.8, level: true });
    // the nightstand and its candle (the night's only lamp)
    const woodP = (P) => { P.gradient('#9a6238', '#b4794a', 0); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 6 }); };
    const ns = paperBox(H, { w: 1.6, h: 1.6, d: 1.4, front: woodP, ppu: 50, name: 'nightstand' });
    const cnd = card(H, [[-0.12, 0], [0.12, 0], [0.12, 0.7], [-0.12, 0.7]], (P) => { P.fill('#fbf3dc'); P.innerShade('#8a6a4a', { alpha: 0.2, blurPx: 3 }); }, { ppu: 120, edge: 0.008, name: 'candle' }); cnd.position.set(0, 1.64, 0.2); ns.add(cnd);
    const flame = card(H, [[0, 0], [0.1, 0.12], [0, 0.36], [-0.1, 0.12]], (P) => { P.fill('#ffb84a'); P.layer((g) => D2.ell(g, 0, 0.12, 0.05, 0.08), '#fff1b0', { depth: 0.3 }); }, { ppu: 200, edge: 0.004, name: 'flame' }); flame.position.set(0, 2.36, 0.2); ns.add(flame);
    candle = { node: H.popup(null, null, { node: ns, height: 2.6, x: ROOM + 7.6, z: -4.4, yaw: 0, sway: 0, level: true }), flame };
    // a little table by the door (the queen's three things wait on it)
    const tb = paperBox(H, { w: 2.0, h: 1.5, d: 1.4, front: woodP, ppu: 50, name: 'table' });
    H.popup(null, null, { node: tb, height: 1.5, x: ROOM - 9.5, z: -1.5, yaw: 0, sway: 0, level: true });
  });

  return { C, K, SEA, ROOM, quay, doors, keep, candle, TABLE: [ROOM - 9.5, 1.5 + 0.06, -1.5] };
}
