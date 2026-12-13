// 콩쥐팥쥐 / the world: a Korean village in early autumn, printed and cut in this tale's own palette, one model world.
//   sets   'home'   (x 0) 콩쥐's thatched house, the yard, the well, the onggi jar, the straw mat, a persimmon tree
//          'field'  (x 30) a dry field the ox ploughs (the furrows rise behind it)
//          'stream' (x -24) a stream with stepping stones, reeds and a willow (the shoe floats away down it)
//          'court'  (x -50) the magistrate's tiled house and its court: the feast, the office, the wedding
//   houses are SOLID folded volumes (four walls, a stone base, a hip roof with turned-up eaves, a ridge): they stand
//   from the start; everything else of a set rises on hinges when the tale goes there
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2, line } from '../../lib/actor.js';

export const C = {
  ground: '#e9dcbc', wash: '#dfcfa6', washDeep: '#d0bd8e', washPale: '#f2e8cc', earth: '#dcc39a', earthDeep: '#c8a878', yard: '#efe2c2',
  soil: '#a87a52', soilDeep: '#8a5e3c', water: '#8cc3d6', waterDeep: '#5f9fbc', waterLit: '#c9e6ee',
  straw: '#d9b062', strawDeep: '#b88d44', strawLit: '#ecd08a', tile: '#5d6672', tileLit: '#7a8490', tileDeep: '#454c56',
  plaster: '#f4ecdc', wood: '#9a6a44', woodDeep: '#7a4f30', woodLit: '#b88a5e', paper: '#fbf3e0', stone: '#b7ad9c', stoneDeep: '#938878', stoneLit: '#cfc6b6',
  pine: '#4f7a52', pineDeep: '#3a5e40', leaf: '#7fa058', leafDeep: '#5f8044', autumn: '#e09a3c', persimmon: '#ef7f2c', red: '#d9503e', gold: '#f0c44e',
  cream: '#fbf3dc', pink: '#f2a6b4', onggi: '#7a4a30', onggiLit: '#9a6444', onggiDeep: '#5a3420', reed: '#c8b070', ink: '#3a2412',
  hillA: '#a9c0a4', hillB: '#94ae98', hillC: '#8098a0', hillD: '#7488a0',
};
export const SETS = { home: [0, 0], field: [30, -2], stream: [-24, 2], court: [-50, -1] };

export function buildWorld(H, stage) {
  const R = P2.rng(5150), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#4a2a14', gap = '#4f4a24', lip = 0.6, lipColor = '#f4ecd0' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  let EDGE = 0.05;
  const card = (pts, paint, o = {}) => makeCard(pts, { paint, paper: H.paper, thickness: o.thick ?? 0.08, edgeWidth: o.edge ?? EDGE, edgeColor: o.lit ?? 'auto', pxPerUnit: o.ppu ?? 44, seed: Math.floor(R() * 1e6), back: o.back ?? 'kraft', folds: [], contact: null, holes: o.holes ?? null, tone: 0.02 });
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

  // ---- a hanok: a solid folded volume -------------------------------------------------------------------------------------
  /** hanok(o): o = { x, z, yaw, w, d, wallH, base, roof 'thatch' | 'tile', overhang, roofH, bays, door (index of the bay
   *  whose doors stand open: a real opening into a lit room), lit } -> { group, doorAt (world point in the open door) }. */
  function hanok(o) {
    const { x = 0, z = 0, yaw = 0, w = 9, d = 4.6, wallH = 2.9, base = 0.55, roof = 'thatch', overhang = 1.0, roofH = 2.2, bays = 4, door = -1, ppu = 40 } = o;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = yaw; g.name = `hanok ${roof}`;
    const T = 0.1, yb = base;
    // the stone base: four faces and a lid
    const stonePaint = (P) => { P.fill(C.stone); P.layer((c) => { const { box } = P; for (let i = 0; i < 40; i++) { const sx = box.x0 + R() * box.w, sy = box.y0 + R() * box.h; D2.ell(c, sx, sy, 0.22 + R() * 0.16, 0.14 + R() * 0.06); } }, C.stoneLit, { depth: 0.5 }); P.innerShade('#3a3020', { alpha: 0.25, blurPx: 6 }); };
    const bw = w + 0.9, bd = d + 0.9;
    const addBox = (W, D, Hh, y0, paint, top, name) => {
      const f = card(rect(-W / 2, 0, W / 2, Hh), paint, { ppu }); f.position.set(0, y0, D / 2); g.add(f);
      const b = card(rect(-W / 2, 0, W / 2, Hh), paint, { ppu }); b.position.set(0, y0, -D / 2); b.rotation.y = Math.PI; g.add(b);
      for (const sd of [-1, 1]) { const s = card(rect(-D / 2 + T, 0, D / 2 - T, Hh), paint, { ppu }); s.position.set(sd * (W / 2 - T / 2), y0, 0); s.rotation.y = sd * Math.PI / 2; g.add(s); }
      if (top) { const l = card(rect(-W / 2, -D / 2, W / 2, D / 2), top, { ppu, back: false }); l.rotation.x = -Math.PI / 2; l.position.y = y0 + Hh - 0.02; g.add(l); }
      f.name = b.name = name;
    };
    addBox(bw, bd, yb, 0, stonePaint, (P) => { P.fill(C.stoneLit); P.marks('dab', { color: C.stoneDeep, alpha: 0.3, size: 0.05, density: 0.2 }); }, 'base');
    // the walls: posts, plaster, paper doors with lattice
    const bayW = w / bays;
    const latt = (c, ink, x0, y0, ww, hh) => { c.fillStyle = ink(C.paper); D2.rect(c, x0, y0, ww, hh, 0); c.strokeStyle = ink(C.woodDeep, 'print'); c.lineWidth = 0.05; c.strokeRect(x0, y0, ww, hh); c.lineWidth = 0.03; for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x0 + ww * k / 4, y0); c.lineTo(x0 + ww * k / 4, y0 + hh); c.stroke(); } for (let k = 1; k < 6; k++) { c.beginPath(); c.moveTo(x0, y0 + hh * k / 6); c.lineTo(x0 + ww, y0 + hh * k / 6); c.stroke(); } };
    const frontPaint = (P) => { const c = P.g; P.fill(C.plaster); P.draw(() => {
      const ink = (col) => col;
      for (let i = 0; i < bays; i++) { const bx = -w / 2 + i * bayW; if (i !== door) { if (i % 2 === 0 || bays < 3) { latt(c, ink, bx + 0.25, 0.25, bayW / 2 - 0.3, wallH * 0.72); latt(c, ink, bx + bayW / 2 + 0.05, 0.25, bayW / 2 - 0.3, wallH * 0.72); } else latt(c, ink, bx + bayW * 0.22, wallH * 0.38, bayW * 0.56, wallH * 0.4); } }
      c.fillStyle = C.wood; for (let i = 0; i <= bays; i++) D2.rect(c, -w / 2 + i * bayW - 0.12, 0, 0.24, wallH, 0);   // posts
      D2.rect(c, -w / 2, wallH - 0.28, w, 0.28, 0); D2.rect(c, -w / 2, 0, w, 0.16, 0);   // lintel and sill
      c.fillStyle = C.woodLit; for (let i = 0; i <= bays; i++) D2.rect(c, -w / 2 + i * bayW - 0.12, 0, 0.07, wallH, 0);
    }); P.innerShade('#4a3018', { alpha: 0.2, blurPx: 10 }); };
    const sidePaint = (P) => { const c = P.g; P.fill(C.plaster); P.draw(() => { c.fillStyle = C.wood; D2.rect(c, -d / 2, 0, 0.24, wallH, 0); D2.rect(c, d / 2 - 0.24, 0, 0.24, wallH, 0); D2.rect(c, -0.12, 0, 0.24, wallH, 0); D2.rect(c, -d / 2, wallH - 0.28, d, 0.28, 0); latt(c, (q) => q, -d / 4 - 0.5, wallH * 0.4, 1.0, wallH * 0.36); }); P.innerShade('#4a3018', { alpha: 0.2, blurPx: 10 }); };
    const inner = (P) => { P.fill('#f3dfb8'); P.innerShade('#6a4a20', { alpha: 0.3, blurPx: 14 }); };
    const holes = door >= 0 ? [rect(-w / 2 + door * bayW + 0.16, 0.18, -w / 2 + (door + 1) * bayW - 0.16, wallH * 0.8)] : null;
    const fw = card(rect(-w / 2, 0, w / 2, wallH), frontPaint, { ppu, holes, back: door >= 0 ? inner : 'kraft' }); fw.position.set(0, yb, d / 2); g.add(fw);
    const bwl = card(rect(-w / 2, 0, w / 2, wallH), sidePaint, { ppu, back: inner }); bwl.position.set(0, yb, -d / 2); bwl.rotation.y = Math.PI; g.add(bwl);
    for (const sd of [-1, 1]) { const s = card(rect(-d / 2 + T, 0, d / 2 - T, wallH), sidePaint, { ppu, back: inner }); s.position.set(sd * (w / 2 - T / 2), yb, 0); s.rotation.y = sd * Math.PI / 2; g.add(s); }
    if (door >= 0) {   // the room behind the open door: a yellow oiled-paper floor
      const fl = card(rect(-w / 2 + 0.1, -d / 2 + 0.1, w / 2 - 0.1, d / 2 - 0.1), (P) => { P.fill('#e8c27a'); P.draw(() => { const c = P.g; c.strokeStyle = 'rgba(150,100,40,0.35)'; c.lineWidth = 0.03; for (let k = -6; k <= 6; k++) { c.beginPath(); c.moveTo(k * 0.8, -d); c.lineTo(k * 0.8, d); c.stroke(); } }); P.innerShade('#6a4a20', { alpha: 0.25, blurPx: 12 }); }, { ppu: 30, back: false });
      fl.rotation.x = -Math.PI / 2; fl.position.y = yb + 0.03; g.add(fl);
      const ceil = card(rect(-w / 2, -d / 2, w / 2, d / 2), (P) => { P.fill('#d9c49c'); }, { ppu: 16, back: (P) => P.fill('#d9c49c') }); ceil.rotation.x = Math.PI / 2; ceil.position.y = yb + wallH; g.add(ceil);   // the ceiling closes the volume
    }
    // the hip roof: two trapezoids and two triangles meeting at the ridge, the eave corners turned up
    const Ex = w / 2 + overhang, Ez = d / 2 + overhang, yTop = yb + wallH, slope = roofH / (d / 2), yE = yTop - overhang * slope, yR = yTop + roofH, rise = yR - yE;
    const s = Math.hypot(Ez, rise), th = Math.atan2(Ez, rise), Rr = Math.max(0.6, Ex - Ez), lift = roof === 'tile' ? 0.5 : 0.12;
    const roofPaint = (half, len) => (P) => {
      const c = P.g;
      if (roof === 'tile') {
        P.fill(C.tile); P.draw(() => { for (let k = 0; k < 40; k++) { const yy = k * 0.28; c.fillStyle = k % 2 ? C.tileLit : C.tileDeep; D2.rect(c, -half - 1, yy, 2 * half + 2, 0.1, 0); } for (let xx = -half; xx <= half; xx += 0.32) { c.fillStyle = 'rgba(40,44,52,0.35)'; D2.rect(c, xx, 0, 0.05, len, 0); } });
        P.layer((cc) => { for (let xx = -half + 0.2; xx <= half - 0.2; xx += 0.32) D2.ell(cc, xx, 0.14 + lift * Math.pow(Math.abs(xx) / half, 4), 0.13, 0.13); }, C.tileLit, { depth: 0.4 });
      } else {
        P.fill(C.straw); P.draw(() => { for (let k = 0; k < 900; k++) { const xx = (R() - 0.5) * 2 * half, yy = R() * len; c.strokeStyle = R() < 0.5 ? C.strawDeep : C.strawLit; c.lineWidth = 0.035; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + (R() - 0.5) * 0.08, yy + 0.32); c.stroke(); } c.strokeStyle = 'rgba(120,80,30,0.55)'; c.lineWidth = 0.05; for (let xx = -half; xx <= half; xx += 0.9) { c.beginPath(); c.moveTo(xx, 0); c.lineTo(xx * 0.6, len); c.stroke(); } for (let yy = 0.6; yy < len; yy += 0.9) { c.beginPath(); c.moveTo(-half, yy); c.lineTo(half, yy); c.stroke(); } });
        P.layer((cc) => { D2.rect(cc, -half, 0, 2 * half, 0.22, 0.1); }, C.strawDeep, { depth: 0.5 });
      }
      P.innerShade('#2a2010', { alpha: 0.28, blurPx: 10 });
    };
    const eaveLine = (half, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const xx = -half + 2 * half * i / n; return [xx, lift * Math.pow(Math.abs(xx) / half, 4)]; });
    const slab = (yawR, px, pz, pts, half) => {
      const yg = new THREE.Group(); yg.position.set(px, yE, pz); yg.rotation.y = yawR;
      const tg = new THREE.Group(); tg.rotation.x = -th; yg.add(tg);
      const m = card(pts, roofPaint(half, s), { ppu: ppu * 0.8, thick: 0.12, back: (P) => { P.fill(C.woodDeep); P.innerShade('#000', { alpha: 0.3, blurPx: 10 }); } });
      tg.add(m); g.add(yg); return m;
    };
    const trap = [...eaveLine(Ex), [Rr, s], [-Rr, s]];
    slab(0, 0, Ez, trap, Ex); slab(Math.PI, 0, -Ez, trap, Ex);
    const tri = [...eaveLine(Ez, 8), [0, s]];
    slab(Math.PI / 2, Ex, 0, tri, Ez); slab(-Math.PI / 2, -Ex, 0, tri, Ez);
    // hip caps and the ridge
    const capCol = roof === 'tile' ? C.tileDeep : C.strawDeep;
    const ridge = card(roof === 'tile' ? [[-Rr - 0.5, -0.1], [Rr + 0.5, -0.1], [Rr + 0.8, 0.55], [Rr + 0.3, 0.35], [-Rr - 0.3, 0.35], [-Rr - 0.8, 0.55]] : [[-Rr - 0.3, -0.1], [Rr + 0.3, -0.1], [Rr + 0.2, 0.3], [-Rr - 0.2, 0.3]],
      (P) => { P.fill(capCol); P.draw(() => { const c = P.g; c.strokeStyle = roof === 'tile' ? C.tileLit : C.strawLit; c.lineWidth = 0.05; for (let xx = -Rr; xx < Rr; xx += 0.3) { c.beginPath(); c.moveTo(xx, 0); c.lineTo(xx + 0.15, 0.3); c.stroke(); } }); P.innerShade('#000', { alpha: 0.25, blurPx: 6 }); }, { ppu, thick: 0.5 });
    ridge.position.set(0, yR - 0.12, 0); g.add(ridge);
    for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {   // a cap along each hip: hides the seam between two slabs
      const ax = sx * Ex, az = sz * Ez, bx = sx * Rr, L = Math.hypot(ax - bx, az, rise), cap = card(rect(-0.16, 0, 0.16, L + 0.1), (P) => { P.fill(capCol); P.innerShade('#000', { alpha: 0.2, blurPx: 5 }); }, { ppu: 30, thick: 0.22 });
      const hg = new THREE.Group(); hg.position.set(ax, yE + 0.06 + lift * 0.9, az); g.add(hg);
      hg.lookAt(new THREE.Vector3(bx, yR + 0.06, 0).add(g.position)); hg.rotateX(Math.PI / 2); cap.rotation.x = 0; hg.add(cap);
      hg.position.set(ax, yE + 0.06 + lift * 0.9, az);
      const dir = new THREE.Vector3(bx - ax, yR - yE - lift * 0.9, -az).normalize(); hg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    }
    return { group: g, base: yb, front: d / 2, doorAt: door >= 0 ? new THREE.Vector3(-w / 2 + (door + 0.5) * bayW, yb, d / 2).applyMatrix4(new THREE.Matrix4().makeRotationY(yaw)).add(g.position) : null, w, d };
  }

  // ---- pieces (each returns [outline, print]) ----------------------------------------------------------------------------
  const K = {
    tuft({ w = 1.6, h = 1.2, cols = [C.leaf, C.leafDeep, C.straw] } = {}) {
      const B = Array.from({ length: 7 }, (_, i) => ({ x: (i / 6 - 0.5) * w * 0.5, L: h * rr(0.7, 1.05), b: (i / 6 - 0.5) * w * 0.7 + rr(-0.1, 0.1), col: cols[i % cols.length] }));
      return piece((c, ink) => { for (const b of B) { c.fillStyle = ink(b.col); ribbon(c, [[b.x, -0.05], [b.x + b.b * 0.3, b.L * 0.5], [b.x + b.b, b.L]], (u) => 0.26 * (1 - 0.8 * Math.pow(u, 1.4))); } c.fillStyle = ink(P2.shade(cols[1], -0.08)); D2.ell(c, 0, 0.06, w * 0.32, 0.18); }, w * 1.4 + 0.8, h * 1.1 + 0.3, 'tuft', { depth: 0.5, gap: P2.shade(cols[1], -0.45) });
    },
    cosmos({ w = 1.8 } = {}) {
      const F = Array.from({ length: 6 }, () => ({ x: rr(-0.4, 0.4) * w, y: rr(0.8, 1.6), col: pick(['#f2a6c4', '#fbe9ef', '#e0608a']) }));
      return piece((c, ink) => { c.fillStyle = ink(C.leafDeep); blob(c, [[-w * 0.45, 0], [-w * 0.3, 0.4], [0, 0.55], [w * 0.3, 0.4], [w * 0.45, 0]]); for (const f of F) { c.fillStyle = ink(C.leaf); ribbon(c, [[f.x * 0.6, 0.2], [f.x, f.y]], 0.1, 0.08); } for (const f of F) { c.fillStyle = ink(f.col); for (let k = 0; k < 8; k++) P2.fillLeaf(c, f.x, f.y, 0.24, k * Math.PI / 4, 0.42); c.fillStyle = ink(C.gold); D2.ell(c, f.x, f.y, 0.07, 0.07); } }, w + 1, 2.1, 'cosmos', { depth: 0.7 });
    },
    reed({ h = 2.6 } = {}) {
      const B = Array.from({ length: 6 }, (_, i) => ({ x: (i - 2.5) * 0.18, L: h * rr(0.75, 1.0), b: rr(-0.3, 0.3) }));
      return piece((c, ink) => { for (const b of B) { c.fillStyle = ink(pick([C.leaf, C.leafDeep, C.reed])); ribbon(c, [[b.x, -0.05], [b.x + b.b * 0.3, b.L * 0.5], [b.x + b.b, b.L]], 0.16, 0.06); } for (const b of B.slice(0, 3)) { c.fillStyle = ink(C.reed); D2.ell(c, b.x + b.b, b.L + 0.18, 0.1, 0.3); } c.fillStyle = ink(C.leafDeep); D2.ell(c, 0, 0.1, 0.62, 0.3); }, 2.0, h + 0.8, 'reed', { depth: 0.5 });
    },
    rock({ w = rr(1.0, 1.8), col = pick([C.stone, C.stoneDeep]) } = {}) {
      const h = w * rr(0.5, 0.62);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => { const { box } = P; P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.08), 0.4); P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.15), { depth: 0.6 }); P.innerShade('#3a2410', { alpha: 0.3, blurPx: 8 }); }];
    },
    shrub({ w = rr(2.2, 3.0), col = pick([C.leaf, C.leafDeep, C.pine]) } = {}) {
      const h = w * rr(0.58, 0.7);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.17 }), R), (P) => { const { box, r } = P; P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0); P.layer((g) => { for (let i = 0; i < 22; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.12, r() * 6.28, 0.34); }, P2.shade(col, 0.16), { depth: 0.8 }); P.innerShade('#2a2a10', { alpha: 0.3, blurPx: 9 }); }];
    },
    // a tree with a round crown (persimmon: orange fruit; pine: a layered flat crown; willow: hanging strands)
    tree({ kind = 'persimmon', h = rr(6.5, 8) } = {}) {
      return piece((c, ink) => {
        c.fillStyle = ink(C.woodDeep); ribbon(c, [[0, -0.1], [0.15, h * 0.35], [-0.1, h * 0.6]], 0.6, 0.35);
        ribbon(c, [[-0.05, h * 0.5], [-h * 0.18, h * 0.66]], 0.3, 0.18); ribbon(c, [[0.05, h * 0.45], [h * 0.16, h * 0.62]], 0.3, 0.18);
        if (kind === 'pine') { c.fillStyle = ink(C.woodDeep); ribbon(c, [[-0.1, h * 0.55], [0.0, h * 0.95]], 0.3, 0.2); for (const [yy, ww, col] of [[0.62, 0.5, C.pineDeep], [0.78, 0.42, C.pine], [0.92, 0.3, C.pineDeep]]) { c.fillStyle = ink(col); blob(c, [[-h * ww, h * yy], [-h * ww * 0.6, h * (yy + 0.07)], [0, h * (yy + 0.1)], [h * ww * 0.6, h * (yy + 0.07)], [h * ww, h * yy], [0, h * (yy - 0.04)]]); } return; }
        if (kind === 'willow') { c.fillStyle = ink(C.leafDeep); D2.ell(c, 0, h * 0.78, h * 0.34, h * 0.2); c.fillStyle = ink(C.leaf); for (let k = -5; k <= 5; k++) ribbon(c, [[k * h * 0.06, h * 0.82], [k * h * 0.07, h * 0.55], [k * h * 0.075, h * 0.32]], 0.22, 0.12); return; }
        c.fillStyle = ink(C.leafDeep); blob(c, [[-h * 0.36, h * 0.64], [-h * 0.3, h * 0.86], [0, h * 0.98], [h * 0.3, h * 0.88], [h * 0.38, h * 0.66], [0, h * 0.58]]);
        c.fillStyle = ink(kind === 'persimmon' ? C.autumn : C.leaf); blob(c, [[-h * 0.26, h * 0.72], [-h * 0.18, h * 0.88], [h * 0.06, h * 0.93], [h * 0.26, h * 0.8], [0, h * 0.7]]);
        if (kind === 'persimmon') { c.fillStyle = ink(C.persimmon); for (let k = 0; k < 14; k++) { const a = k * 2.4, rr2 = 0.2 + (k % 4) * 0.06; D2.ell(c, Math.cos(a) * h * rr2, h * 0.78 + Math.sin(a) * h * 0.12, 0.22, 0.2); } }
      }, h * 0.9, h * 1.05, kind, { depth: 1.0 });
    },
    hill(k, w = 60) { const col = [C.hillD, C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 6, h: 12 - k * 2.2, bumps: 2 + k }), (P) => { P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0); P.layer((g) => { const { box, r } = P; for (let i = 0; i < 18; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.12 + r() * 0.5) * box.h; D2.ell(g, x, y + 0.6, 0.9, 0.7); } }, P2.shade(col, -0.14), { depth: 0.5 }); P.innerShade('#2a3440', { alpha: 0.2, blurPx: 10 }); }]; },
    stoneWall({ w = 8, h = 1.5 } = {}) {
      return [[[-w / 2, 0], [w / 2, 0], [w / 2, h * 0.9], [w * 0.3, h], [-w * 0.2, h * 0.95], [-w / 2, h]], (P) => { P.fill(C.stoneDeep); P.layer((c) => { for (let yy = 0.15; yy < h; yy += 0.36) for (let xx = -w / 2 + (yy * 7 % 0.5); xx < w / 2; xx += 0.5 + R() * 0.2) D2.ell(c, xx, yy, 0.24, 0.16); }, C.stone, { depth: 0.5 }); P.layer((c) => { D2.rect(c, -w / 2, h - 0.25, w, 0.3, 0.1); }, C.strawDeep, { depth: 0.4 }); P.innerShade('#2a2010', { alpha: 0.3, blurPx: 8 }); }];
    },
    lantern() { return piece((c, ink) => { c.fillStyle = ink(C.woodDeep); D2.rect(c, -0.03, 1.0, 0.06, 0.4, 0); c.fillStyle = ink('#3a6ab0'); D2.rect(c, -0.26, 0.2, 0.52, 0.3, 0.06); c.fillStyle = ink(C.red); D2.rect(c, -0.26, 0.48, 0.52, 0.52, 0.06); c.fillStyle = ink(C.gold); D2.rect(c, -0.3, 0.98, 0.6, 0.06, 0.02); D2.rect(c, -0.3, 0.16, 0.6, 0.06, 0.02); }, 0.8, 1.5, 'lantern', { depth: 0.5 }); },
  };

  // ---- the page ---------------------------------------------------------------------------------------------------------
  const STREAM = P2.pathLine([[-26, -34], [-23, -20], [-25, -8], [-22.5, 2], [-24, 12], [-21, 24], [-23, 40]], { step: 0.6 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line: ln, drifts }) => {
    washes([C.wash, C.wash, C.washDeep, C.washPale]);
    torn([[-6.5, -4], [8, -4], [9, 6.5], [-8, 6.5]], P2.rgba(C.yard, 0.95));                            // 콩쥐's yard
    torn([[-58, -5], [-41, -5], [-40, 8], [-59, 8]], P2.rgba(C.yard, 0.95));                             // the court
    torn([[22, -9], [38, -9], [38.5, 3], [21.5, 3]], P2.rgba(C.earth, 0.95));                            // the field
    for (let r = -8; r <= 2; r += 1.0) ln([[22.5, r], [38, r]], 0.12, P2.rgba(C.earthDeep, 0.5));
    torn(bandOf(STREAM.pts, () => 2.6), P2.rgba(C.waterDeep, 0.9));
    torn(bandOf(STREAM.pts, () => 1.9), P2.rgba(C.water, 0.95));
    for (let k = 0; k < 30; k++) { const i = Math.floor(rnd() * STREAM.pts.length), [x, z] = STREAM.pts[i]; ln([[x - 0.6, z], [x + 0.6, z + 0.2]], 0.08, P2.rgba(C.waterLit, 0.8)); }
    ln([[8, 2], [14, 3], [21, 2]], 1.2, P2.rgba(C.yard, 0.6)); ln([[-8, 2], [-14, 2.5], [-20, 2.2]], 1.2, P2.rgba(C.yard, 0.6)); ln([[-27, 2.4], [-34, 2], [-40, 2.5]], 1.2, P2.rgba(C.yard, 0.6));   // paths
    for (let k = 0; k < 2400; k++) { const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu; g.fillStyle = rnd() < 0.55 ? P2.rgba(P2.shade(C.washDeep, -0.25), 0.45) : P2.rgba('#fff6e0', 0.6); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill(); }
    drifts((x, y) => { for (let q = 0; q < 3; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.leafDeep : C.strawDeep, 0.6); g.lineWidth = 1.4; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 4 - rnd() * 5); g.stroke(); } }, { n: 9000, inside: 0.5, outside: 0.03 });
  }, { ppu: 16, seed: 41 });
  const streamAt = (z) => { const p = STREAM.pts; let best = p[0]; for (const q of p) if (Math.abs(q[1] - z) < Math.abs(best[1] - z)) best = q; return best[0]; };

  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.4, edge: EDGE, ...o }); };
  const ring = (cx, cz, n, r0, r1, kinds, o = {}) => { for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, r = rr(r0, r1), x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r * 0.8; if (o.avoid && o.avoid(x, z)) continue; put(pick(kinds), x, z, { scale: rr(0.7, 1.05), sway: 0.45 }); } };
  const far = (cx, cz) => { H.stack(cx, cz, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 70); return { pts, paint, d: k * 3, dx: (k % 2 ? 1 : -1) * 6 }; }), { yaw: 0, res: 0.5 }); };

  // ---- the houses: solid volumes, standing from the start --------------------------------------------------------------------
  const home = hanok({ x: 0, z: -9, w: 10, d: 4.8, wallH: 2.9, base: 0.55, roof: 'thatch', roofH: 2.3, bays: 4, door: 1 });
  H.scene.add(home.group);
  const court = hanok({ x: -50, z: -10, w: 14, d: 5.6, wallH: 3.3, base: 0.8, roof: 'tile', roofH: 2.6, overhang: 1.3, bays: 5 });
  H.scene.add(court.group);
  const shed = hanok({ x: 30, z: -15, w: 5, d: 3.6, wallH: 2.4, base: 0.4, roof: 'thatch', roofH: 1.7, bays: 2 });   // a farm hut at the field's head
  H.scene.add(shed.group);
  const STAGE = { home, court };

  const build = (name, fn) => stage.build(name, fn);
  // ---- home ---------------------------------------------------------------------------------------------------------------
  build('home', () => {
    EDGE = 0.05;
    for (const [x, z, w] of [[-9.5, -12.5, 9], [9.5, -12.5, 9], [-13.5, -6, 8], [13.5, -6, 8]]) put(K.stoneWall({ w, h: 1.4 }), x, z, { yaw: Math.abs(x) > 12 ? Math.sign(x) * -0.5 : 0, sway: 0, res: 0.7 });
    put('tree', 9.5, -5.5, { make: { kind: 'persimmon', h: 8 }, cross: true, sway: 0.1 });
    put('tree', -12, -10, { make: { kind: 'pine', h: 7.5 }, cross: true, sway: 0.08 });
    ring(-11, 2, 6, 1, 3.5, ['tuft', 'cosmos', 'rock']); ring(11.5, 3, 6, 1, 3.5, ['tuft', 'cosmos', 'shrub']);
    ring(0, 9.5, 6, 2, 6, ['tuft', 'rock', 'tuft'], { avoid: (x) => Math.abs(x) < 2 });
    far(4, -40);
  });
  // ---- field ---------------------------------------------------------------------------------------------------------------
  const FIELD = { x0: 23, x1: 37, z0: -8, z1: 2 };
  const furrows = [];
  build('field', () => {
    EDGE = 0.05;
    put('tree', 40, -10, { make: { kind: 'persimmon', h: 7 }, cross: true, sway: 0.1 });
    ring(30, 6, 8, 2, 8, ['tuft', 'cosmos', 'rock', 'shrub'], { avoid: (x, z) => z < 3.5 });
    ring(43, -3, 5, 1, 4, ['shrub', 'tuft']); ring(18, -3, 5, 1, 3, ['shrub', 'tuft']);
    far(34, -42);
  });
  // the furrows the ox turns up: low ridges, flat until the ox passes over them (their own set)
  build('furrows', () => {
    EDGE = 0.04;
    for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) {
      const x = FIELD.x0 + 1 + k * 2, z = FIELD.z0 + 1.2 + r * 1.9;
      const h = put([[[-1.05, 0], [1.05, 0], [0.9, 0.32], [0.3, 0.42], [-0.4, 0.38], [-0.95, 0.3]], (P) => { P.fill(C.soil); P.layer((c) => { for (let i = 0; i < 8; i++) D2.ell(c, -0.8 + i * 0.23, 0.18, 0.12, 0.08); }, C.soilDeep, { depth: 0.4 }); P.innerShade('#2a1a0a', { alpha: 0.3, blurPx: 6 }); }], x, z, { yaw: 0, sway: 0, res: 0.8 });
      furrows.push({ h, x, z, r });
    }
  });
  // ---- stream ----------------------------------------------------------------------------------------------------------------
  const STONES = [];
  build('stream', () => {
    EDGE = 0.05;
    const sx = streamAt(2);
    for (let i = 0; i < 4; i++) { const x = sx - 2.1 + i * 1.4, z = 2 + (i % 2 ? 0.25 : -0.2); STONES.push([x, z]); put([[[-0.6, 0], [0.6, 0], [0.5, 0.22], [0, 0.3], [-0.5, 0.22]], (P) => { P.gradient(C.stoneDeep, C.stoneLit, 0.4); P.innerShade('#2a2a2a', { alpha: 0.3, blurPx: 5 }); }], x, z, { yaw: 0, sway: 0, res: 1.4 }); }
    for (let z = -14; z <= 22; z += 1.6) { const x = streamAt(z); for (const sd of [-1, 1]) if (R() < 0.7 && Math.abs(z - 2) > 2 && !(sd > 0 && z > 9 && z < 19)) put(R() < 0.6 ? 'reed' : 'tuft', x + sd * rr(2.8, 4), z + rr(-0.5, 0.5), { scale: rr(0.7, 1.0), sway: 0.6 }); }
    put('tree', streamAt(-6) + 5.5, -6, { make: { kind: 'willow', h: 8 }, cross: true, sway: 0.2 });
    put('tree', streamAt(12) - 5.5, 12, { make: { kind: 'willow', h: 7.5 }, cross: true, sway: 0.2 });
    ring(streamAt(2) - 7, 6, 5, 1, 3, ['cosmos', 'tuft', 'rock']); ring(streamAt(2) + 7, -2, 5, 1, 3, ['cosmos', 'tuft', 'rock']);
    far(-24, -42);
  });
  // ---- court -----------------------------------------------------------------------------------------------------------------
  build('court', () => {
    EDGE = 0.05;
    put('tree', -60, -6, { make: { kind: 'pine', h: 8.5 }, cross: true, sway: 0.08 });
    put('tree', -39.5, -6, { make: { kind: 'pine', h: 8 }, cross: true, sway: 0.08 });
    for (const [x, z, w] of [[-59, -14, 10], [-41, -14, 10]]) put(K.stoneWall({ w, h: 1.6 }), x, z, { yaw: 0, sway: 0, res: 0.7 });
    for (const x of [-56, -52, -48, -44]) put('lantern', x, -4.8, { sway: 0.3, scale: 1.2 });
    ring(-50, 10, 7, 2, 7, ['tuft', 'cosmos', 'rock'], { avoid: (x) => Math.abs(x + 50) < 3 });
    far(-50, -42);
  });
  return { C, K, hanok, home, court, STAGE, FIELD, furrows, STONES, STREAM, streamAt, put, card, piece };
}
