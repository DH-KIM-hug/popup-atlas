// 잠자는 숲속의 공주 / the world: a castle in paper, three sets on one printed page (the camera cuts between them while
// one folds and the next rises, the way a pop-up book turns its page).
//   'hall'      x = 0: the great hall (three walls, flagstones, a red runner, the feast table with its plates, two
//               thrones on a dais, the cradle, a red curtain), the kitchen next door through the right wall (hearth,
//               shelf, a table with a dog under it)
//   'upstairs'  x = -60: the tower room (four steps up to a platform, the spinning wheel) and the bedroom (the bed with
//               its headboard, a candle, the window)
//   'outside'   x = +60: the castle as a solid folded volume (a keep and four round towers with cone roofs) on a
//               meadow; the briar in three rings of die-cut thorn layers ('briar1..3') that rise over it; the two front
//               halves of the briar swing open for the prince
// Props that appear when the story reaches them (plates, the cradle, the wheel) are the tale's own pieces on springs.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#e4d6b6', wash: '#d8c8a4', washPale: '#efe4c8',
  stone: '#dccfb4', stoneDeep: '#bba98a', stoneLit: '#eee4cd', mortar: '#a8957a',
  plaster: '#f0e3c6', plasterDeep: '#dcc9a3',
  wood: '#a8744a', woodDeep: '#7f5434', woodLit: '#c8945e',
  carpet: '#b8434e', carpetDeep: '#8f2f3a', gold: '#e9b949', goldDeep: '#c4912e',
  rose: '#ec8fa0', roseDeep: '#c95a72', cream: '#fbf3dc', night: '#3e4f7e', nightDeep: '#2c3a62', sky: '#bcd6e6',
  briar: '#4f7a4a', briarDeep: '#34573a', briarLit: '#73a05e', thorn: '#5a3a28',
  grass: '#a9c07a', grassDeep: '#86a45e', meadow: '#c6d197',
  roof: '#5c7bb8', roofDeep: '#425c95', roofLit: '#7b98cf', ink: '#3a2412',
};
export const HALL = [0, 0], UP = [-60, 0], OUT = [60, 0];

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a);
  const piece = (draw, w, h, name, { depth = 0.8, soft = 0.22, shade = '#4a2a14', lip = 0.5, lipColor = '#f6ecd0', res = null } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: res ?? Math.min(150, Math.max(30, 260 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const EDGE = 0.04;
  const pop = (pts, paint, o = {}) => H.popup(pts, paint, { sway: 0, edge: EDGE, effects: 1, ...o });
  const cardO = (seed, ppu = 44) => ({ paper: H.paper, thickness: 0.06, edgeWidth: EDGE, pxPerUnit: ppu, effects: 1, seed });

  // ---- the page: printed floors for the rooms, a meadow outside --------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes }) => {
    washes([C.wash, C.washPale, C.washPale]);
    const zone = (x0, x1, z0, z1, col) => { g.fillStyle = col; g.fillRect(X(x0), Z(z0), (x1 - x0) * ppu, (z1 - z0) * ppu); };
    zone(OUT[0] - 30, OUT[0] + 30, -30, 24, C.meadow);
    for (let k = 0; k < 2600; k++) { const x = OUT[0] - 30 + rnd() * 60, z = -30 + rnd() * 54; g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : C.grass, 0.8); g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(x), Z(z)); g.lineTo(X(x) + (rnd() - 0.5) * 6, Z(z) - 4 - rnd() * 5); g.stroke(); }
    for (let k = 0; k < 160; k++) { const x = OUT[0] - 28 + rnd() * 56, z = -28 + rnd() * 50; g.fillStyle = rnd() < 0.5 ? C.cream : C.rose; g.beginPath(); g.arc(X(x), Z(z), 0.12 * ppu, 0, 7); g.fill(); }
  }, { ppu: 20, seed: 33 });
  const flat = (x0, x1, z0, z1, paint, ppu, name) => {
    const w = x1 - x0, d = z1 - z0, m = makeCard([[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], { paint, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77 + Math.round(x0), folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const flags = (col, deep, lit, step) => (P) => {
    const { box, r, g } = P; P.fill(col);
    P.draw(() => { for (let y = box.y0; y < box.y1; y += step) for (let x = box.x0 + ((Math.round(y / step) % 2) * step) / 2; x < box.x1; x += step) { g.fillStyle = r() < 0.5 ? P2.rgba(deep, 0.35) : P2.rgba(lit, 0.45); g.fillRect(x + 0.04, y + 0.04, step - 0.08, step * 0.5 - 0.08); g.fillStyle = P2.rgba(deep, 0.5); g.fillRect(x, y, step, 0.03); g.fillRect(x, y, 0.03, step * 0.5); } });
    P.innerShade('#5a4020', { alpha: 0.18, blurPx: 12 });
  };
  const planks = (col, deep) => (P) => {
    const { box, r, g } = P; P.fill(col);
    P.draw(() => { for (let y = box.y0; y < box.y1; y += 0.55) { g.fillStyle = P2.rgba(deep, 0.55); g.fillRect(box.x0, y, box.w, 0.035); for (let x = box.x0 + r() * 2; x < box.x1; x += 1.6 + r() * 1.6) g.fillRect(x, y, 0.03, 0.55); g.fillStyle = P2.rgba(r() < 0.5 ? '#ffffff' : deep, 0.08); g.fillRect(box.x0, y + 0.05, box.w, 0.45); } });
    P.innerShade('#4a2a10', { alpha: 0.2, blurPx: 12 });
  };

  // ---- walls: a printed wall card (stone blocks or plaster), with printed windows, doors, banners ----------------------
  const wallPaint = ({ w, h, base = C.stone, windows = [], doors = [], banners = [], hearth = null, night = false }) => (P) => {
    const { g, r } = P;
    P.gradient(P2.shade(base, -0.06), P2.shade(base, 0.05), 0.9);
    P.draw(() => {
      for (let y = 0; y < h; y += 0.6) for (let x = -w / 2 + ((Math.round(y / 0.6) % 2) * 0.6); x < w / 2; x += 1.2) { g.fillStyle = P2.rgba(r() < 0.5 ? C.stoneDeep : C.stoneLit, 0.4); g.fillRect(x + 0.05, y + 0.05, 1.1, 0.5); }
      g.fillStyle = P2.rgba(C.mortar, 0.25); for (let y = 0; y < h; y += 0.6) g.fillRect(-w / 2, y, w, 0.04);
    });
    P.layer((gg) => D2.rect(gg, -w / 2, 0, w, 0.5), P2.shade(base, -0.16), { depth: 0.5 });           // a skirting band
    for (const [x, y, ww, hh] of windows) {
      P.layer((gg) => { blob(gg, [[x - ww / 2 - 0.18, y - 0.18], [x + ww / 2 + 0.18, y - 0.18], [x + ww / 2 + 0.18, y + hh - ww / 2], [x, y + hh + 0.2], [x - ww / 2 - 0.18, y + hh - ww / 2]], 0.6); }, C.stoneLit, { depth: 0.7 });
      P.layer((gg) => { blob(gg, [[x - ww / 2, y], [x + ww / 2, y], [x + ww / 2, y + hh - ww / 2], [x, y + hh], [x - ww / 2, y + hh - ww / 2]], 0.6); }, night ? C.night : C.sky, { depth: 0.6 });
      P.layer((gg) => { D2.rect(gg, x - 0.05, y, 0.1, hh * 0.95); D2.rect(gg, x - ww / 2, y + hh * 0.42, ww, 0.1); }, C.woodDeep, { depth: 0.4 });
      if (night) P.layer((gg) => { D2.ell(gg, x + ww * 0.22, y + hh * 0.7, 0.16, 0.16); }, C.cream, { depth: 0.3 });
    }
    for (const [x, ww, hh] of doors) {
      P.layer((gg) => blob(gg, [[x - ww / 2 - 0.2, 0], [x + ww / 2 + 0.2, 0], [x + ww / 2 + 0.2, hh - ww / 2], [x, hh + 0.25], [x - ww / 2 - 0.2, hh - ww / 2]], 0.6), C.stoneDeep, { depth: 0.7 });
      P.layer((gg) => blob(gg, [[x - ww / 2, 0], [x + ww / 2, 0], [x + ww / 2, hh - ww / 2], [x, hh], [x - ww / 2, hh - ww / 2]], 0.6), C.wood, { depth: 0.6 });
      P.layer((gg) => { for (let k = -1; k <= 1; k++) D2.rect(gg, x + k * ww / 3 - 0.03, 0.1, 0.06, hh * 0.8); D2.ell(gg, x + ww * 0.3, hh * 0.45, 0.08, 0.08); }, C.woodDeep, { depth: 0.3 });
    }
    for (const [x, y, col] of banners) {
      P.layer((gg) => { blob(gg, [[x - 0.6, y], [x + 0.6, y], [x + 0.6, y - 2.2], [x, y - 2.8], [x - 0.6, y - 2.2]], 0.3); }, col, { depth: 0.7 });
      P.layer((gg) => { D2.rect(gg, x - 0.7, y - 0.1, 1.4, 0.18, 0.05); D2.ell(gg, x, y - 1.3, 0.3, 0.3); }, C.gold, { depth: 0.4 });
    }
    if (hearth) {
      const [x, ww, hh] = hearth;
      P.layer((gg) => D2.rect(gg, x - ww / 2 - 0.4, 0, ww + 0.8, hh + 0.6, 0.1), C.stoneDeep, { depth: 0.8 });
      P.layer((gg) => blob(gg, [[x - ww / 2, 0], [x + ww / 2, 0], [x + ww / 2, hh - 0.6], [x, hh], [x - ww / 2, hh - 0.6]], 0.7), '#3a2a22', { depth: 0.7 });
      P.layer((gg) => { D2.ell(gg, x, 0.9, 0.7, 0.55); D2.rect(gg, x - 0.05, 0.9, 0.1, hh - 1.0); }, '#55504c', { depth: 0.4 });   // a cold pot on its chain
    }
    P.innerShade('#5a3a18', { alpha: 0.2, blurPx: 14 });
  };
  /** A room: back wall + two side walls (tight corners) + a floor card. Returns the hinge handles. */
  const room = (cx, w, d, h, { back = {}, left = {}, right = {}, floor = 'flags', noLeft = false, noRight = false } = {}) => {
    const z0 = -d / 2, zF = d / 2 - 1.2;
    flat(cx - w / 2, cx + w / 2, z0, d / 2 + 1, floor === 'flags' ? flags(C.stone, C.stoneDeep, C.stoneLit, 1.4) : planks(C.woodLit, C.woodDeep), 26, 'floor');
    const out = [];
    out.push(pop(P2.shape.rect(w, h), wallPaint({ w, h, ...back }), { x: cx, z: z0, yaw: 0, res: 0.9 }));
    const sd = zF - z0;
    if (!noLeft) out.push(pop(P2.shape.rect(sd, h * 0.86), wallPaint({ w: sd, h: h * 0.86, ...left }), { x: cx - w / 2, z: z0 + sd / 2, yaw: Math.PI / 2, res: 0.8 }));
    if (!noRight) out.push(pop(P2.shape.rect(sd, h * 0.86), wallPaint({ w: sd, h: h * 0.86, ...right }), { x: cx + w / 2, z: z0 + sd / 2, yaw: -Math.PI / 2, res: 0.8 }));
    return out;
  };
  /** A spring for a prop of the tale's own: rot.x from flat (-90 deg, lying back) to standing, at time t. */
  const springs = [];
  const spring = (obj, flatRot = -Math.PI / 2) => { const s = { obj, t0: 1e9, t1: 1e9, flat: flatRot, up: 0 }; springs.push(s); obj.rotation.x = flatRot; return s; };
  const back = (u) => { const s = 1.7, v = u - 1; return v * v * ((s + 1) * v + s) + 1; };
  const updateSprings = (t) => { for (const s of springs) { const k = t < s.t0 ? 0 : t < s.t0 + 0.7 ? back((t - s.t0) / 0.7) : 1, f = t >= s.t1 ? Math.max(0, 1 - (t - s.t1) / 0.5) : 1; s.up = k * f; s.obj.rotation.x = s.flat * (1 - s.up); s.obj.visible = s.up > 0.01; } };

  // ===== the hall ======================================================================================================
  const hx = HALL[0], props = {};
  stage.build('hall', () => {
    room(hx, 30, 14, 7.5, {
      back: { windows: [[-11, 2.6, 1.6, 3.2], [-4, 2.6, 1.6, 3.2], [3, 2.6, 1.6, 3.2]], banners: [[-7.5, 6.6, C.carpet], [-0.5, 6.6, C.roof], [11.5, 6.6, C.carpet]] },
      left: { doors: [[0.6, 2.0, 3.2]], banners: [[-2.6, 6.0, C.roof]] },
      right: { doors: [[-1.2, 2.0, 3.0]] },
    });
    // the red runner from the front to the thrones
    flat(hx + 5, hx + 13, -5.5, 6.5, (P) => { P.fill(C.carpet); P.layer((g) => { D2.rect(g, -3.6, -6, 0.3, 12); D2.rect(g, 3.3, -6, 0.3, 12); }, C.gold, { depth: 0.3 }); P.marks('dot', { color: C.carpetDeep, alpha: 0.5, size: 0.08, density: 0.3 }); P.innerShade('#3a1010', { alpha: 0.2, blurPx: 10 }); }, 40, 'runner').position.y = 0.035;
    // the feast table: a long folded box draped in a cream cloth to the floor
    {
      const tw = 15.5, td = 1.8, th = 1.15;
      const node = prismFold([[-tw / 2, 0], [tw / 2, 0], [tw / 2, -td], [-tw / 2, -td]], { h: th, roof: 'flat', center: true, ...cardO(301, 40), print: { pxPerUnit: 40, effects: 1 },
        paints: { wall: (P) => { P.fill(C.cream); P.layer((g) => { const { box } = P; for (let x = box.x0; x < box.x1; x += 0.9) D2.ell(g, x + 0.45, box.y1 - 0.18, 0.42, 0.2); }, C.rose, { depth: 0.4 }); P.layer((g) => { const { box } = P; D2.rect(g, box.x0, box.y1 - 0.12, box.w, 0.12); }, C.gold, { depth: 0.3 }); P.innerShade('#6a4a20', { alpha: 0.2, blurPx: 8 }); },
          roof: (P) => { P.fill(C.cream); P.marks('dot', { color: C.roseDeep, alpha: 0.3, size: 0.06, density: 0.2 }); } } });
      pop(null, null, { node, x: hx - 4.2, z: -3.4, yaw: 0, height: th });
      props.table = { x: hx - 4.2, z: -3.4, top: th, w: tw };
    }
    // two thrones on a dais (the dais a low folded box)
    {
      const dais = prismFold([[-3.2, 0], [3.2, 0], [3.2, -2.6], [-3.2, -2.6]], { h: 0.35, roof: 'flat', center: true, ...cardO(311, 36), print: { pxPerUnit: 36, effects: 1 }, paints: { wall: flags(C.stoneDeep, C.mortar, C.stone, 0.8), roof: (P) => { P.fill(C.carpet); P.marks('dot', { color: C.gold, alpha: 0.5, size: 0.06, density: 0.2 }); } } });
      pop(null, null, { node: dais, x: hx + 9, z: -4.6, yaw: 0, height: 0.4 });
      const throne = (col) => piece((g, ink) => {
        g.fillStyle = ink(C.goldDeep); blob(g, [[-0.9, 0], [0.9, 0], [0.9, 2.6], [0.55, 3.4], [0, 3.8], [-0.55, 3.4], [-0.9, 2.6]], 0.5);
        g.fillStyle = ink(col); blob(g, [[-0.65, 1.0], [0.65, 1.0], [0.65, 2.6], [0, 3.3], [-0.65, 2.6]], 0.5);
        g.fillStyle = ink(C.gold); D2.ell(g, 0, 3.5, 0.22, 0.22); D2.rect(g, -0.95, 0.95, 1.9, 0.25, 0.08);
      }, 2.2, 4.0, 'throne', { depth: 0.9 });
      for (const [dx, col] of [[-1.4, C.carpet], [1.4, C.roof]]) { const [pts, paint] = throne(col); pop(pts, paint, { x: hx + 9 + dx, z: -5.6, yaw: 0, cross: 'half', res: 1.2 }); }
    }
    // the curtain the youngest fairy hides behind (left of the hall)
    {
      const [pts, paint] = piece((g, ink) => {
        g.fillStyle = ink(C.carpet); blob(g, [[-1.3, 0], [1.3, 0], [1.2, 4.6], [1.35, 5.4], [-1.35, 5.4], [-1.2, 4.6]], 0.3);
        g.fillStyle = ink(C.carpetDeep, 'print'); for (const x of [-0.8, -0.25, 0.3, 0.85]) ribbon(g, [[x, 0.1], [x + 0.05, 2.5], [x, 5.0]], 0.12, 0.1);
        g.fillStyle = ink(C.gold); D2.rect(g, -1.45, 5.2, 2.9, 0.3, 0.1); D2.ell(g, 1.1, 2.6, 0.16, 0.25);
      }, 3.0, 5.7, 'curtain', { depth: 0.9 });
      pop(pts, paint, { x: hx - 13.2, z: -2.4, yaw: 0.25, res: 1.1, sway: 0.15 });
      props.curtain = { x: hx - 13.2, z: -2.4 };
    }
    // the kitchen next door (through the hall's right wall)
    room(hx + 22, 13, 14, 7, { back: { base: C.plaster, hearth: [-2.0, 2.6, 2.6], windows: [[3.6, 2.8, 1.3, 2.4]] }, left: { base: C.plaster }, right: { base: C.plaster }, floor: 'planks' });
    {
      // the shelf (a board on two brackets, a folded box) with its bird; a few jars printed on it
      const shelf = prismFold([[-1.6, 0], [1.6, 0], [1.6, -0.6], [-1.6, -0.6]], { h: 0.25, roof: 'flat', center: true, ...cardO(331, 44), print: { pxPerUnit: 44, effects: 1 }, paints: { wall: planks(C.wood, C.woodDeep), roof: planks(C.woodLit, C.woodDeep) } });
      const sp = new THREE.Group(); sp.position.set(hx + 24.5, 3.2, -6.4); sp.add(shelf); H.scene.add(sp); props.shelf = { x: hx + 24.5, y: 3.45, z: -6.2, node: sp };
      const jars = piece((g, ink) => { g.fillStyle = ink('#b9794f'); D2.rect(g, -1.4, 0, 0.6, 0.8, 0.12); g.fillStyle = ink('#7fa0b8'); D2.rect(g, -0.7, 0, 0.5, 0.6, 0.1); g.fillStyle = ink('#e0c27a'); D2.rect(g, 0.75, 0, 0.55, 0.7, 0.12); D2.rect(g, -1.45, 0, 2.85, 0.12); }, 3.0, 0.9, 'jars', { depth: 0.6 });
      const jm = makeCard(jars[0], { ...cardO(332, 60), paint: jars[1], folds: [], back: 'kraft', contact: null }); jm.position.set(0, 0.26, -0.35); sp.add(jm);
      // the kitchen table: a top on two leg frames, open underneath (the dog sleeps under it)
      const tg = new THREE.Group(); tg.position.set(hx + 20.5, 0, -1.6); H.scene.add(tg);
      const topPts = P2.shape.rect(4.2, 1.8).map(([x, y]) => [x, y - 0.9]);
      const top = makeCard(topPts, { ...cardO(333, 44), paint: planks(C.woodLit, C.woodDeep), folds: [], back: planks(C.wood, C.woodDeep), contact: null }); top.rotation.x = -Math.PI / 2; top.position.y = 1.45; tg.add(top);
      const legs = piece((g, ink) => { g.fillStyle = ink(C.wood); D2.rect(g, -2.0, 1.15, 4.0, 0.3); D2.rect(g, -1.9, 0, 0.28, 1.4); D2.rect(g, 1.62, 0, 0.28, 1.4); g.fillStyle = ink(C.woodDeep, 'print'); D2.rect(g, -2.0, 1.15, 4.0, 0.05); }, 4.2, 1.5, 'table legs', { depth: 0.6 });
      for (const z of [0.75, -0.75]) { const m = makeCard(legs[0], { ...cardO(334 + z * 10, 44), paint: legs[1], folds: [], back: 'kraft', contact: { amount: 0.12, height: 0.4 } }); m.position.z = z; tg.add(m); }
      props.ktable = { x: hx + 20.5, z: -1.6, node: tg };
      // a bread loaf and a bowl on it
      const loaf = piece((g, ink) => { g.fillStyle = ink('#d79a52'); D2.ell(g, -0.5, 0.25, 0.5, 0.26); g.fillStyle = ink('#f0c584', 'print'); for (const x of [-0.75, -0.5, -0.25]) D2.ell(g, x, 0.32, 0.06, 0.12, 0.4); g.fillStyle = ink('#9ab0c8'); blob(g, [[-0.15, 0.3], [1.0, 0.3], [0.85, 0.02], [-0.05, 0.02]]); }, 2.2, 0.6, 'loaf and bowl', { depth: 0.6 });
      const lm = makeCard(loaf[0], { ...cardO(336, 60), paint: loaf[1], folds: [], back: 'kraft', contact: null }); lm.position.set(0, 1.47, 0); tg.add(lm);
    }
  });
  // the cradle: an open folded box on rockers with a hood, on its own pivot (it rocks); the plates: gold discs that pop
  // up on the table one by one (the tale's springs, not the set's)
  {
    const cg = new THREE.Group(); cg.name = 'cradle'; cg.position.set(hx + 5.6, 0, -0.4); H.scene.add(cg);
    const rock = new THREE.Group(); rock.position.y = 0.25; cg.add(rock);
    const box = prismFold([[-1.0, 0], [1.0, 0], [1.0, -1.0], [-1.0, -1.0]], { h: 0.75, roof: 'none', center: true, ...cardO(341, 60), print: { pxPerUnit: 60, effects: 1 }, paints: { wall: (P) => { P.fill(C.woodLit); P.layer((g) => { const { box: b } = P; D2.rect(g, b.x0, b.y1 - 0.15, b.w, 0.15); for (let x = b.x0 + 0.25; x < b.x1; x += 0.4) D2.ell(g, x, b.y0 + 0.35, 0.1, 0.1); }, C.gold, { depth: 0.3 }); P.innerShade('#4a2a10', { alpha: 0.2, blurPx: 6 }); } } });
    rock.add(box);
    const hood = piece((g, ink) => { g.fillStyle = ink(C.rose); blob(g, [[-1.0, 0], [1.0, 0], [0.9, 0.9], [0, 1.4], [-0.9, 0.9]], 0.6); g.fillStyle = ink(C.cream); blob(g, [[-1.0, 0], [1.0, 0], [0.9, 0.3], [-0.9, 0.3]], 0.3); g.fillStyle = ink(C.gold, 'print'); D2.ell(g, 0, 1.0, 0.12, 0.12); }, 2.2, 1.5, 'cradle hood', { depth: 0.6 });
    const hm = makeCard(hood[0], { ...cardO(342, 60), paint: hood[1], folds: [], back: 'kraft', contact: null }); hm.position.set(0, 0.7, -0.5); rock.add(hm);
    const rockers = piece((g, ink) => { g.fillStyle = ink(C.wood); ribbon(g, [[-1.3, 0.35], [-0.6, 0.06], [0.6, 0.06], [1.3, 0.35]], 0.16, 0.16); D2.rect(g, -0.75, 0.1, 0.14, 0.4); D2.rect(g, 0.61, 0.1, 0.14, 0.4); }, 2.8, 0.6, 'rockers', { depth: 0.5 });
    for (const z of [0.05, -1.05]) { const m = makeCard(rockers[0], { ...cardO(343, 60), paint: rockers[1], folds: [], back: 'kraft', contact: null }); m.position.set(0, -0.25, z + 0.5); rock.add(m); }
    props.cradle = { group: cg, rock, spring: spring(cg), at: [hx + 5.6, 0, -0.4] };
  }
  props.plates = [];
  for (let i = 0; i < 8; i++) {
    const pg = new THREE.Group(), [pts, paint] = piece((g, ink) => { g.fillStyle = ink(C.goldDeep); D2.ell(g, 0, 0.36, 0.36, 0.36); g.fillStyle = ink(C.gold); D2.ell(g, 0, 0.36, 0.27, 0.27); g.fillStyle = ink('#fbe39a', 'print'); D2.ell(g, -0.08, 0.44, 0.08, 0.05, 0.6); }, 0.8, 0.76, 'gold plate', { depth: 0.5 });
    const m = makeCard(pts, { ...cardO(350 + i, 80), paint, folds: [], back: 'kraft', contact: null }); m.rotation.x = -0.35; pg.add(m);
    const x = props.table.x - props.table.w / 2 + 1.1 + i * (props.table.w - 2.2) / 7;
    pg.position.set(x, props.table.top + 0.02, props.table.z + 0.15); H.scene.add(pg);
    props.plates.push({ x, z: props.table.z, spring: spring(pg) });
  }

  // ===== upstairs: the tower room and the bedroom ======================================================================
  const ux = UP[0];
  stage.build('upstairs', () => {
    room(ux - 7, 14, 14, 7, { back: { windows: [[-2.5, 2.8, 1.3, 2.6]], night: false }, noRight: true });
    room(ux + 7, 14, 14, 7, { back: { base: C.plaster, windows: [[3.5, 2.8, 1.6, 3.0]], night: true, banners: [[-3.6, 6.4, C.rose]] }, left: { base: C.plaster }, floor: 'planks' });
    // four steps up to the platform the wheel stands on (folded boxes, tight against each other)
    for (let k = 0; k < 4; k++) {
      const hgt = 0.3 * (k + 1), node = prismFold([[-0.5, 0], [0.5, 0], [0.5, -2.4], [-0.5, -2.4]], { h: hgt, roof: 'flat', center: true, ...cardO(401 + k, 40), print: { pxPerUnit: 40, effects: 1 }, paints: { wall: flags(C.stone, C.stoneDeep, C.stoneLit, 0.7), roof: (P) => P.fill(C.stoneLit) } });
      pop(null, null, { node, x: ux - 12.5 + k * 1.0, z: -1.6, yaw: 0, height: hgt, level: true });
    }
    const plat = prismFold([[-2.9, 0], [2.9, 0], [2.9, -4.2], [-2.9, -4.2]], { h: 1.2, roof: 'flat', center: true, ...cardO(410, 36), print: { pxPerUnit: 36, effects: 1 }, paints: { wall: flags(C.stone, C.stoneDeep, C.stoneLit, 0.9), roof: planks(C.woodLit, C.woodDeep) } });
    pop(null, null, { node: plat, x: ux - 6.6, z: -3.0, yaw: 0, height: 1.2, level: true });
    // the bed: a folded box (mattress and frame), a headboard card, a pillow, a coverlet on top
    {
      const bed = prismFold([[-2.6, 0], [2.6, 0], [2.6, -2.4], [-2.6, -2.4]], { h: 0.95, roof: 'flat', center: true, ...cardO(420, 44), print: { pxPerUnit: 44, effects: 1 },
        paints: { wall: (P) => { P.fill(C.wood); P.layer((g) => { const { box } = P; D2.rect(g, box.x0, box.y1 - 0.45, box.w, 0.45); }, C.cream, { depth: 0.4 }); P.layer((g) => { const { box } = P; for (let x = box.x0 + 0.3; x < box.x1; x += 0.7) D2.ell(g, x, box.y1 - 0.45, 0.25, 0.14); }, C.rose, { depth: 0.3 }); P.innerShade('#4a2a10', { alpha: 0.2, blurPx: 8 }); },
          roof: (P) => { P.fill(C.rose); P.marks('dot', { color: C.cream, alpha: 0.6, size: 0.07, density: 0.3 }); } } });
      pop(null, null, { node: bed, x: ux + 7.2, z: -2.6, yaw: 0, height: 1.0, level: true });
      const head = piece((g, ink) => { g.fillStyle = ink(C.woodDeep); blob(g, [[-1.4, 0], [1.4, 0], [1.4, 2.4], [0.8, 3.0], [0, 3.3], [-0.8, 3.0], [-1.4, 2.4]], 0.5); g.fillStyle = ink(C.rose); blob(g, [[-1.0, 1.1], [1.0, 1.1], [1.0, 2.3], [0, 2.9], [-1.0, 2.3]], 0.5); g.fillStyle = ink(C.gold); D2.ell(g, 0, 2.2, 0.3, 0.3); D2.rect(g, -1.45, 1.0, 2.9, 0.18, 0.06); }, 3.0, 3.4, 'headboard', { depth: 0.9 });
      pop(head[0], head[1], { x: ux + 4.45, z: -2.6, yaw: Math.PI / 2, res: 1.2 });
      props.bed = { x: ux + 7.2, z: -2.6, top: 0.97, headX: ux + 5.2 };
    }
    // the bedroom candle on a stand (it goes out when the castle sleeps) is the tale's: see below
  });
  // the spinning wheel: a die-cut spoked wheel (the gaps are cut through) on a stand, the spindle, the distaff
  {
    const wg = new THREE.Group(); wg.name = 'spinning wheel'; wg.position.set(ux - 5.6, 1.22, -3.4); H.scene.add(wg);
    const stand = piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -1.3, 0, 2.6, 0.22, 0.06); ribbon(g, [[-0.9, 0.1], [-0.2, 1.3]], 0.14, 0.12); ribbon(g, [[0.9, 0.1], [0.2, 1.3]], 0.14, 0.12); ribbon(g, [[1.0, 0.1], [1.3, 1.6], [1.4, 2.0]], 0.12, 0.1); g.fillStyle = ink('#f3ead6'); D2.ell(g, 1.42, 2.1, 0.22, 0.32); }, 3.4, 2.5, 'wheel stand', { depth: 0.6 });
    const sm = makeCard(stand[0], { ...cardO(430, 60), paint: stand[1], folds: [], back: 'kraft', contact: { amount: 0.12, height: 0.4 } }); wg.add(sm);
    const R0 = 0.95, spokes = 8, holes = [];
    for (let k = 0; k < spokes; k++) { const a0 = k * 2 * Math.PI / spokes + 0.12, a1 = (k + 1) * 2 * Math.PI / spokes - 0.12, hp = [[Math.cos((a0 + a1) / 2) * 0.2, Math.sin((a0 + a1) / 2) * 0.2]]; for (let q = 0; q <= 6; q++) { const a = a0 + (a1 - a0) * q / 6; hp.push([Math.cos(a) * (R0 - 0.16), Math.sin(a) * (R0 - 0.16)]); } holes.push(hp); }
    const ring = []; for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; ring.push([Math.cos(a) * R0, Math.sin(a) * R0]); }
    const wheel = makeCard(ring, { ...cardO(431, 90), paint: (P) => { P.fill(C.wood); P.layer((g) => { D2.ell(g, 0, 0, 0.16, 0.16); }, C.gold, { depth: 0.3 }); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 5 }); }, holes, folds: [], back: 'kraft', contact: null });
    const hub = new THREE.Group(); hub.position.set(0, 1.35, 0.06); hub.add(wheel); wg.add(hub);
    const spindle = piece((g, ink) => { g.fillStyle = ink('#d8c49a'); ribbon(g, [[0, 0], [0.75, 0.05]], 0.08, 0.02); g.fillStyle = ink('#f3ead6'); D2.ell(g, 0.2, 0.02, 0.12, 0.09); }, 1.8, 0.3, 'spindle', { depth: 0.4 });
    const spm = makeCard(spindle[0], { ...cardO(432, 90), paint: spindle[1], folds: [], back: 'kraft', contact: null }); spm.position.set(-1.2, 1.15, 0.1); wg.add(spm);
    props.wheel = { group: wg, hub, spring: spring(wg), tip: [ux - 5.6 - 1.2 - 0.85, 1.22 + 1.2, -3.3] };
  }
  // the candle: a cream stick on a stand, its flame a die-cut drop (hidden when it goes out)
  {
    const cg = new THREE.Group(); cg.position.set(ux + 10.6, 0, -3.6); H.scene.add(cg);
    const st = piece((g, ink) => { g.fillStyle = ink(C.goldDeep); D2.ell(g, 0, 0.08, 0.4, 0.1); ribbon(g, [[0, 0.1], [0, 1.6]], 0.12, 0.1); D2.ell(g, 0, 1.62, 0.3, 0.07); g.fillStyle = ink(C.cream); D2.rect(g, -0.1, 1.62, 0.2, 0.7, 0.04); }, 0.9, 2.4, 'candlestick', { depth: 0.6 });
    const m = makeCard(st[0], { ...cardO(440, 80), paint: st[1], folds: [], back: 'kraft', contact: { amount: 0.12, height: 0.4 } }); cg.add(m);
    const fl = piece((g, ink) => { g.fillStyle = ink('#f6a63a'); blob(g, [[0, 0], [0.11, 0.12], [0, 0.42], [-0.11, 0.12]], 0.8); g.fillStyle = ink('#ffe48a'); blob(g, [[0, 0.03], [0.06, 0.1], [0, 0.26], [-0.06, 0.1]], 0.8); }, 0.3, 0.45, 'flame', { depth: 0.3, soft: 0 });
    const fm = makeCard(fl[0], { ...cardO(441, 120), paint: fl[1], folds: [], back: 'mirror', contact: null, glow: 1.4 }); fm.position.set(0, 2.33, 0.02); cg.add(fm);
    props.candle = { group: cg, flame: fm, spring: spring(cg) };
  }

  // ===== outside: the castle and the briar ===============================================================================
  const ox = OUT[0], CZ = -6;
  stage.build('outside', () => {
    const wallP = (w, h, { gate = false, wins = 2 } = {}) => (P) => {
      const { g, r, box } = P;
      P.gradient(P2.shade(C.stone, -0.05), P2.shade(C.stone, 0.06), 0.9);
      P.draw(() => { for (let y = box.y0; y < box.y1; y += 0.5) for (let x = box.x0 + ((Math.round(y / 0.5) % 2) * 0.5); x < box.x1; x += 1.0) { g.fillStyle = P2.rgba(r() < 0.5 ? C.stoneDeep : C.stoneLit, 0.4); g.fillRect(x + 0.04, y + 0.04, 0.92, 0.42); } });
      const cx = (box.x0 + box.x1) / 2;
      for (let k = 0; k < wins; k++) { const x = box.x0 + box.w * (k + 1) / (wins + 1), y = box.y0 + box.h * 0.58; P.layer((gg) => blob(gg, [[x - 0.32, y], [x + 0.32, y], [x + 0.32, y + 0.7], [x, y + 1.0], [x - 0.32, y + 0.7]], 0.6), C.night, { depth: 0.6 }); P.layer((gg) => D2.rect(gg, x - 0.4, y - 0.12, 0.8, 0.14), C.stoneLit, { depth: 0.4 }); }
      if (gate) { P.layer((gg) => blob(gg, [[cx - 1.1, box.y0], [cx + 1.1, box.y0], [cx + 1.1, box.y0 + 1.6], [cx, box.y0 + 2.5], [cx - 1.1, box.y0 + 1.6]], 0.6), C.wood, { depth: 0.7 }); P.layer((gg) => { for (let k = -2; k <= 2; k++) D2.rect(gg, cx + k * 0.4 - 0.03, box.y0, 0.06, 2.0); }, C.woodDeep, { depth: 0.3 }); }
      P.innerShade('#4a3418', { alpha: 0.2, blurPx: 10 });
    };
    const roofP = (P) => { P.gradient(C.roofDeep, C.roofLit, 0.2); P.layer((g) => { const { box } = P; for (let y = box.y0 + 0.3; y < box.y1; y += 0.45) for (let x = box.x0; x < box.x1; x += 0.5) D2.ell(g, x + (Math.round(y / 0.45) % 2) * 0.25, y, 0.24, 0.2); }, C.roof, { depth: 0.4 }); P.innerShade('#1a2440', { alpha: 0.25, blurPx: 8 }); };
    // the keep: a box with a flat lid; crenels on the lid's front edge
    const kw = 8, kd = 5, kh = 6;
    const keep = prismFold([[-kw / 2, 0], [kw / 2, 0], [kw / 2, -kd], [-kw / 2, -kd]], { h: kh, roof: 'flat', center: true, ...cardO(501, 34), print: { pxPerUnit: 34, effects: 1 }, paints: { wall: [wallP(kw, kh, { gate: true, wins: 3 }), wallP(kd, kh), wallP(kw, kh, { wins: 3 }), wallP(kd, kh)], roof: (P) => P.fill(C.stoneDeep) } });
    pop(null, null, { node: keep, x: ox, z: CZ, yaw: 0, height: kh, level: true });
    const cren = piece((g, ink) => { g.fillStyle = ink(C.stone); g.beginPath(); g.moveTo(-kw / 2, 0); for (let k = 0; k < 8; k++) { const x = -kw / 2 + k * kw / 8; g.lineTo(x, 0.8); g.lineTo(x + kw / 16, 0.8); g.lineTo(x + kw / 16, 0.4); g.lineTo(x + kw / 8, 0.4); } g.lineTo(kw / 2, 0.8); g.lineTo(kw / 2, 0); g.closePath(); g.fill(); }, kw + 0.2, 0.9, 'crenels', { depth: 0.6 });
    pop(cren[0], cren[1], { x: ox, z: CZ + kd / 2 - 0.05, yaw: 0, res: 1, height: 0.8 }).group.position.y = kh;
    // four round towers (twelve-sided drums) with cone roofs and pennants
    for (const [dx, dz, h] of [[-kw / 2, kd / 2, 8], [kw / 2, kd / 2, 8], [-kw / 2 + 0.6, -kd / 2, 9.5], [kw / 2 - 0.6, -kd / 2, 9.5]]) {
      const n = 12, r0 = 1.5, fp = []; for (let k = 0; k < n; k++) { const a = -Math.PI / 2 - Math.PI / n + k * 2 * Math.PI / n; fp.push([Math.cos(a) * r0, -Math.sin(a) * r0 - r0]); }
      const tower = prismFold(fp, { h, roof: 'pyramid', roofH: 3.2, center: true, ...cardO(510 + h, 34), print: { pxPerUnit: 34, effects: 1 }, paints: { wall: wallP(0.8, h, { wins: 0 }), roof: roofP } });
      pop(null, null, { node: tower, x: ox + dx, z: CZ + dz, yaw: 0, height: h + 3, level: true });
      const pen = piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.05, 0, 0.1, 1.4); g.fillStyle = ink(C.carpet); blob(g, [[0.05, 1.4], [1.0, 1.15], [0.05, 0.9]], 0.3); }, 2.2, 1.5, 'pennant', { depth: 0.5 });
      const pm = makeCard(pen[0], { ...cardO(520 + h, 60), paint: pen[1], folds: [], back: 'mirror', contact: null }); pm.position.set(0, h + 3.1, 0); tower.add(pm);
    }
    // trees round the meadow (crossed cards)
    const tree = (h) => piece((g, ink) => { g.fillStyle = ink(C.woodDeep); ribbon(g, [[0, -0.05], [0.05, h * 0.5]], 0.5, 0.36); g.fillStyle = ink(C.grassDeep); D2.ell(g, 0, h * 0.62, h * 0.32, h * 0.3); g.fillStyle = ink(C.grass); D2.ell(g, -h * 0.08, h * 0.7, h * 0.22, h * 0.2); g.fillStyle = ink(C.rose, 'print'); for (let k = 0; k < 5; k++) D2.ell(g, Math.cos(k * 1.7) * h * 0.18, h * 0.62 + Math.sin(k * 1.7) * h * 0.16, 0.14, 0.14); }, h * 0.75, h * 1.0, 'tree', { depth: 0.7 });
    for (const [x, z, h] of [[-18, -10, 7], [-14, 4, 5.5], [17, -12, 7.5], [19, 3, 6], [-22, -2, 6.5], [23, -5, 6.8]]) { const [pts, paint] = tree(h); pop(pts, paint, { x: ox + x, z: CZ + z, cross: true, res: 0.8, sway: 0.15 }); }
  });
  // the briar: three rings of die-cut thorn layers round the castle; each ring its own set so it can rise in its turn
  const thorn = (w, h, seed) => {
    const Rb = P2.rng(seed), rb = (a, b) => a + Rb() * (b - a);
    const nb = Math.max(3, Math.round(w / 1.6)), bumps = Array.from({ length: nb }, (_, k) => [(-w / 2) + (k + 0.5) * w / nb + rb(-0.3, 0.3), h * rb(0.7, 1.0)]);
    return piece((g, ink) => {
      g.fillStyle = ink(C.briarDeep); blob(g, [[-w / 2, 0], ...bumps.map(([x, y]) => [x, y]), [w / 2, 0]], 0.7);
      g.fillStyle = ink(C.briar); for (const [x, y] of bumps) D2.ell(g, x, y * 0.72, 0.9, y * 0.35);
      g.fillStyle = ink(C.thorn); for (let k = 0; k < bumps.length * 2; k++) { const x = rb(-w / 2 + 0.4, w / 2 - 0.4); ribbon(g, [[x, 0], [x + rb(-0.6, 0.6), h * rb(0.3, 0.6)], [x + rb(-0.8, 0.8), h * rb(0.5, 0.85)]], 0.12, 0.06); }
      g.fillStyle = ink(C.briarLit); for (let k = 0; k < bumps.length * 3; k++) P2.fillLeaf(g, rb(-w / 2 + 0.3, w / 2 - 0.3), rb(0.3, h * 0.8), 0.32, rb(0, 6.28), 0.4);
      for (let k = 0; k < bumps.length * 1.4; k++) { const x = rb(-w / 2 + 0.4, w / 2 - 0.4), y = rb(h * 0.25, h * 0.8); g.fillStyle = ink(C.rose); for (let q = 0; q < 5; q++) D2.ell(g, x + Math.cos(q * 1.26) * 0.14, y + Math.sin(q * 1.26) * 0.14, 0.13, 0.13); g.fillStyle = ink(C.roseDeep, 'print'); D2.ell(g, x, y, 0.08, 0.08); }
    }, w + 1.2, h + 0.4, 'briar', { depth: 0.9, shade: '#1a2a14' });
  };
  const ring = (name, rx, rz, h, n, seed, skipFront = false) => stage.build(name, () => {
    for (let k = 0; k < n; k++) {
      const a = (k + 0.5) / n * Math.PI * 2, x = ox + Math.sin(a) * rx, z = CZ + Math.cos(a) * rz;
      if (skipFront && Math.cos(a) > 0.93) continue;
      const w = 2 * Math.PI * Math.max(rx, rz) / n * 1.15, [pts, paint] = thorn(w, h * rr(0.85, 1.1), seed + k);
      pop(pts, paint, { x, z, yaw: rr(-0.18, 0.18), res: 0.7, sway: 0.2, height: h });
    }
  });
  ring('briar1', 10.5, 9.0, 3.6, 14, 600, true);
  ring('briar2', 8.6, 7.2, 6.0, 12, 700);
  ring('briar3', 12.5, 11.0, 2.4, 16, 800, true);
  // the two front halves of the outer briar that open for the prince: the tale's own pivots
  const gate = [];
  for (const sd of [-1, 1]) {
    const pv = new THREE.Group(); pv.position.set(ox + sd * 3.4, 0, CZ + 10.5); H.scene.add(pv);
    const [pts, paint] = thorn(3.4, 3.4, 900 + sd);
    const m = makeCard(pts, { ...cardO(910 + sd, 40), paint, folds: [], back: 'kraft', contact: { amount: 0.12, height: 0.4 } }); m.position.x = -sd * 1.7; pv.add(m);
    gate.push({ pv, sd, spring: spring(pv) });
  }
  props.gate = gate;

  return { C, props, updateSprings, CZ, OX: ox, UX: ux, HX: hx };
}
