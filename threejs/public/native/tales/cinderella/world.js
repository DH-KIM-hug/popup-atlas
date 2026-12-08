// 신데렐라 / the world: one printed page with three sets side by side, each rising on the kit's hinges when the tale
// reaches it and folding flat when it leaves (the lens glides along the page between them).
//   house   (x ~ -30) a cut-away house: the kitchen (hearth, cupboard, broom corner) and the parlour (window,
//           curtains, sofa, a mirror) side by side behind one open front; a doorway between them, the front door
//           in the parlour's right wall. R01-R03 and R10-R11. At night (R03) the hearth glows and the window is dark.
//   garden  (x ~ 0) the kitchen garden at night: soil beds, a picket fence (the gaps are cut through), pumpkin
//           vines, cabbages, round trees, a paper moon on its wire. R04-R06.
//   palace  (x ~ 32 and 58) the ballroom (arched windows, pillars, drapes, the great clock on the back wall) and,
//           beside it, the palace front: a solid block with its door, and the grand stairs down from it. R07-R09.
// Every wall and building is a closed volume of card or a wall of a room; nothing is a flat false front.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2, sym } from '../../lib/actor.js';
import { C } from './ink.js';

export const HX = -30, GX = 0, PX = 32, SX = 58;          // the sets' centres on the page (x)
export const WALL_Z = -6, BALL_Z = -7;
export const STEP = { n: 6, rise: 0.42, run: 1.0, z0: 2.2, w: 8.4 };   // the palace stairs: bottom riser at z0, climbing toward -z
export const stairY = (z) => { const k = Math.floor((STEP.z0 - z) / STEP.run) + 1; return Math.max(0, Math.min(STEP.n, k)) * STEP.rise; };

export function buildWorld(H, stage) {
  const R = P2.rng(808), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const EDGE = 0.05;
  const piece = (draw, w, h, name, { depth = 0.8, soft = 0.22, gap = '#3a2a1a', res = null } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: res ?? Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip: 0.5, lipColor: '#f6ead0' }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade('#3a2010', { alpha: soft, blurPx: 8 }); }];
  };
  /** A card for a construction (a node): printed like popup's own, the thin cut edge of this world. */
  const card = (pts, paint, { res = 1, back = 'kraft', holes = null, thick = 0.1, edge = EDGE } = {}) => makeCard(pts, { ...H.cardOpts(0, 0, 1, null, res), thickness: thick, edgeWidth: edge, paint, folds: [], contact: null, back, holes, effects: 1 });
  const put = (m, x, y, z, ry = 0, parent) => { m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; };
  const rect = (w, h) => P2.shape.rect(w, h);

  // ---- the page: floors printed on the ground -------------------------------------------------------------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes }) => {
    washes([C.wash, C.washDeep, C.ground]);
    const box = (x0, z0, x1, z1, col) => { g.fillStyle = col; g.fillRect(X(x0), Z(z0), (x1 - x0) * ppu, (z1 - z0) * ppu); };
    // the kitchen: planks; the parlour: planks and a rug
    box(HX - 12.4, WALL_Z - 0.4, HX + 12.4, 5.4, C.plankDeep);
    for (let z = WALL_Z - 0.4, i = 0; z < 5.4; z += 0.9, i++) for (let x = HX - 12.4 + (i % 2) * 1.7; x < HX + 12.4; x += 3.4) {
      g.fillStyle = P2.shade(i % 3 ? C.plank : C.plankLit, (rnd() - 0.5) * 0.06); g.fillRect(X(x) + 1, Z(z) + 1, 3.4 * ppu - 2, 0.9 * ppu - 2);
    }
    g.fillStyle = C.stone; g.fillRect(X(HX - 10.5), Z(WALL_Z), 4.6 * ppu, 2.0 * ppu);                         // the hearth's stone apron
    g.fillStyle = C.rugDeep; g.beginPath(); g.ellipse(X(HX + 6), Z(-0.6), 4.6 * ppu, 3.0 * ppu, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = C.rug; g.beginPath(); g.ellipse(X(HX + 6), Z(-0.6), 4.2 * ppu, 2.65 * ppu, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = C.rugGold; g.lineWidth = 0.12 * ppu; g.beginPath(); g.ellipse(X(HX + 6), Z(-0.6), 3.5 * ppu, 2.1 * ppu, 0, 0, Math.PI * 2); g.stroke();
    // the garden: grass, soil beds in rows
    box(GX - 13, -9, GX + 13, 7, C.grassDeep);
    for (let i = 0; i < 900; i++) { g.fillStyle = pick([C.grass, C.grassLit, C.grassDeep]); const x = GX - 13 + rnd() * 26, z = -9 + rnd() * 16; g.fillRect(X(x), Z(z), 0.12 * ppu, 0.3 * ppu); }
    for (const [x0, x1, z0, z1] of [[-10, -3, -5.6, -3.4], [3.5, 10.5, -5.6, -3.4], [-10, -4.5, 3.0, 5.0], [6.5, 11, 3.0, 5.0]]) {
      g.fillStyle = C.soilDeep; g.fillRect(X(GX + x0), Z(z0), (x1 - x0) * ppu, (z1 - z0) * ppu);
      for (let z = z0 + 0.3; z < z1; z += 0.55) { g.fillStyle = C.soil; g.fillRect(X(GX + x0) + 2, Z(z), (x1 - x0) * ppu - 4, 0.28 * ppu); }
    }
    g.fillStyle = C.soilLit; g.beginPath(); g.ellipse(X(GX), Z(0.2), 9.5 * ppu, 2.6 * ppu, 0, 0, Math.PI * 2); g.fill();   // the trodden path
    // the ballroom: a marble checkerboard
    box(PX - 12.4, BALL_Z - 0.4, PX + 12.4, 5.4, C.marbleDark);
    for (let z = BALL_Z - 0.4, i = 0; z < 5.4; z += 1.6, i++) for (let x = PX - 12.4, j = 0; x < PX + 12.4; x += 1.6, j++) { g.fillStyle = (i + j) % 2 ? C.marble : C.marbleDeep; g.fillRect(X(x) + 1, Z(z) + 1, 1.6 * ppu - 2, 1.6 * ppu - 2); }
    // the palace forecourt: pale flagstones
    box(SX - 11, -8, SX + 11, 8, C.stoneDeep);
    for (let z = -8, i = 0; z < 8; z += 1.3, i++) for (let x = SX - 11 + (i % 2) * 0.9; x < SX + 11; x += 1.8) { g.fillStyle = P2.shade(C.stone, (rnd() - 0.5) * 0.08); g.fillRect(X(x) + 1.5, Z(z) + 1.5, 1.8 * ppu - 3, 1.3 * ppu - 3); }
  }, { ppu: 20 });

  const sets = {};
  const node = (name, x, z, height, build, o = {}) => { const n = new THREE.Group(); n.name = name; build(n); return H.popup(null, null, { node: n, height, x, z, yaw: o.yaw ?? 0, sway: 0, level: true, order: o.order, ...o }); };
  const window_ = (P, cx, cy, w, h, { arch = true, night = C.night, moon = false, curtains = null, frame = C.beam, stars = true } = {}) => {
    P.layer((g) => { if (arch) { g.beginPath(); g.moveTo(cx - w / 2 - 0.12, cy); g.lineTo(cx - w / 2 - 0.12, cy + h - w / 2); g.arc(cx, cy + h - w / 2, w / 2 + 0.12, Math.PI, 0, true); g.lineTo(cx + w / 2 + 0.12, cy); g.closePath(); g.fill(); } else D2.rect(g, cx - w / 2 - 0.12, cy - 0.12, w + 0.24, h + 0.24); }, frame, { depth: 0.6 });
    P.layer((g) => { if (arch) { g.beginPath(); g.moveTo(cx - w / 2, cy + 0.02); g.lineTo(cx - w / 2, cy + h - w / 2); g.arc(cx, cy + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(cx + w / 2, cy + 0.02); g.closePath(); g.fill(); } else D2.rect(g, cx - w / 2, cy, w, h); }, night, { depth: 0.4, lip: 0 });
    if (stars) P.draw((g) => { g.fillStyle = C.star; for (let i = 0; i < 6; i++) D2.ell(g, cx + (P.r() - 0.5) * w * 0.8, cy + 0.3 + P.r() * (h - 0.6), 0.04, 0.04); if (moon) { g.fillStyle = C.moon; D2.ell(g, cx + w * 0.18, cy + h * 0.66, w * 0.16, w * 0.16); g.fillStyle = night; D2.ell(g, cx + w * 0.25, cy + h * 0.7, w * 0.13, w * 0.13); } });
    P.layer((g) => { D2.rect(g, cx - 0.05, cy, 0.1, h - 0.1); D2.rect(g, cx - w / 2, cy + h * 0.45, w, 0.1); }, frame, { depth: 0.4 });
    if (curtains) P.layer((g) => { for (const sx of [-1, 1]) blob(g, [[cx + sx * (w / 2 + 0.35), cy + h + 0.3], [cx + sx * (w / 2 - 0.2), cy + h + 0.3], [cx + sx * (w / 2 - 0.05), cy + h * 0.5], [cx + sx * (w / 2 + 0.05), cy - 0.2], [cx + sx * (w / 2 + 0.55), cy - 0.25], [cx + sx * (w / 2 + 0.5), cy + h * 0.5]]); }, curtains, { depth: 0.8 });
  };

  // ======================================================================================================================
  // HOUSE: kitchen (left) and parlour (right)
  // ======================================================================================================================
  const H7 = 7.0;
  const house = stage.build('house', () => {
    // the kitchen's back wall: warm plaster, a timber rail, a small window, a plate shelf
    node('kitchen wall', HX - 6, WALL_Z, H7, (n) => {
      put(card(rect(12.2, H7), (P) => {
        P.gradient(C.wallKDeep, C.wallK, 0.3);
        P.layer((g) => D2.rect(g, -6.1, 0, 12.2, 1.7), C.plankDeep, { depth: 0.6 });
        P.layer((g) => { D2.rect(g, -6.1, 1.6, 12.2, 0.22); D2.rect(g, -6.1, H7 - 0.4, 12.2, 0.4); for (const x of [-5.9, 5.6]) D2.rect(g, x, 0, 0.3, H7); }, C.beam, { depth: 0.7 });
        window_(P, 0.6, 3.2, 2.0, 2.4, { arch: false, night: '#a9cce6', stars: false });
        P.layer((g) => { D2.rect(g, 2.4, 4.5, 2.8, 0.16); }, C.wood, { depth: 0.6 });
        P.layer((g) => { for (const x of [2.8, 3.6, 4.4]) D2.ell(g, x, 4.95, 0.34, 0.34); }, C.cream, { depth: 0.5 });
        P.layer((g) => { for (const x of [-1.6, -2.4]) { D2.rect(g, x - 0.02, 5.1, 0.04, 0.5); D2.ell(g, x, 4.85, 0.36, 0.3); } }, C.copper, { depth: 0.6 });
        P.innerShade('#4a2a14', { alpha: 0.25, blurPx: 18 });
      }, { res: 0.9 }), 0, 0, 0, 0, n);
    });
    // the parlour's back wall: striped paper, a tall window with curtains, a portrait
    node('parlour wall', HX + 6, WALL_Z, H7, (n) => {
      put(card(rect(12.2, H7), (P) => {
        P.gradient(C.wallPDeep, C.wallP, 0.3);
        P.draw((g) => { g.fillStyle = C.wallStripe; for (let x = -6; x < 6.1; x += 0.8) g.fillRect(x, 1.7, 0.3, H7); });
        P.layer((g) => D2.rect(g, -6.1, 0, 12.2, 1.5), C.wood, { depth: 0.6 });
        P.layer((g) => { D2.rect(g, -6.1, 1.45, 12.2, 0.18); D2.rect(g, -6.1, H7 - 0.35, 12.2, 0.35); }, C.woodDeep, { depth: 0.6 });
        window_(P, -1.2, 2.2, 2.2, 3.6, { arch: true, curtains: C.curtain, moon: false, night: '#9cc4e4', stars: false });
        P.layer((g) => { D2.rect(g, 2.6, 3.4, 1.8, 2.2, 0.1); }, C.clock, { depth: 0.7 });
        P.layer((g) => { D2.rect(g, 2.8, 3.6, 1.4, 1.8, 0.06); }, '#e9d6b8', { depth: 0.4 });
        P.draw((g) => { g.fillStyle = C.step; D2.ell(g, 3.5, 4.6, 0.35, 0.45); g.fillStyle = '#8a5a8e'; D2.ell(g, 3.5, 3.95, 0.5, 0.4); g.fillStyle = '#8f8a92'; D2.ell(g, 3.5, 5.0, 0.32, 0.25); });
        P.innerShade('#4a2a14', { alpha: 0.22, blurPx: 18 });
      }, { res: 0.9 }), 0, 0, 0, 0, n);
    });
    // the side walls and the wall between the rooms (a doorway cut through it)
    const sideWall = (name, x, yaw, paint) => node(name, x, WALL_Z + 3.3, H7, (n) => put(card(rect(6.6, H7), paint, { res: 0.7 }), 0, 0, 0, 0, n), { yaw });
    sideWall('kitchen side', HX - 12.1, Math.PI / 2, (P) => { P.gradient(C.wallKDeep, C.wallK, 0.2); P.layer((g) => D2.rect(g, -3.3, 0, 6.6, 1.7), C.plankDeep, { depth: 0.6 }); P.layer((g) => { D2.rect(g, -3.3, H7 - 0.4, 6.6, 0.4); }, C.beam); P.innerShade('#4a2a14', { alpha: 0.3, blurPx: 16 }); });
    sideWall('parlour side', HX + 12.1, -Math.PI / 2, (P) => {
      P.gradient(C.wallPDeep, C.wallP, 0.2); P.draw((g) => { g.fillStyle = C.wallStripe; for (let x = -3.3; x < 3.3; x += 0.8) g.fillRect(x, 1.6, 0.3, H7); });
      P.layer((g) => D2.rect(g, -3.3, 0, 6.6, 1.5), C.wood, { depth: 0.6 });
      P.layer((g) => { D2.rect(g, -1.4, 0, 2.6, 4.6, 0.3); }, C.woodDeep, { depth: 0.8 });          // the front door
      P.layer((g) => { D2.rect(g, -1.2, 0.1, 2.2, 4.3, 0.25); }, C.wood, { depth: 0.6 });
      P.draw((g) => { g.fillStyle = C.gold; D2.ell(g, -0.9, 2.2, 0.12, 0.12); g.fillStyle = C.woodDeep; D2.rect(g, -0.95, 2.8, 1.5, 1.2, 0.08); D2.rect(g, -0.95, 0.5, 1.5, 1.6, 0.08); });
      P.innerShade('#4a2a14', { alpha: 0.28, blurPx: 16 });
    });
    node('the wall between', HX, WALL_Z + 2.4, H7, (n) => {
      const door = [[-0.5, 0.0], [-0.5, 3.6], [-0.2, 4.2], [0.6, 4.4], [1.4, 4.2], [1.7, 3.6], [1.7, 0.0]].map(([x, y]) => [x - 0.6, y]);
      const pts = [[-2.4, 0], [door[0][0], 0], ...door, [door[door.length - 1][0], 0], [2.4, 0], [2.4, H7], [-2.4, H7]];
      put(card(pts, (P) => { P.gradient(C.wallKDeep, C.wallP, 0); P.layer((g) => D2.rect(g, -2.4, H7 - 0.4, 4.8, 0.4), C.beam); P.innerShade('#4a2a14', { alpha: 0.3, blurPx: 12 }); }, { res: 0.7 }), 0, 0, 0, 0, n);
    }, { yaw: -Math.PI / 2 });
    // the hearth: a solid block of brick against the kitchen wall, an arched fire-hole with the fire in it
    node('hearth', HX - 8.1, WALL_Z + 0.9, 4.2, (n) => {
      const W = 3.4, Hh = 3.0, D = 1.6, arch = [[-0.9, 0], [-0.9, 1.0], [-0.6, 1.5], [0, 1.65], [0.6, 1.5], [0.9, 1.0], [0.9, 0]];
      const brick = (P, col = C.brick) => { P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.05), 0.3); P.draw((g) => { g.strokeStyle = P2.shade(col, -0.22); g.lineWidth = 0.035; for (let y = 0.35; y < 4.4; y += 0.35) { g.beginPath(); g.moveTo(-3, y); g.lineTo(3, y); g.stroke(); } }); P.innerShade('#3a1a0a', { alpha: 0.3, blurPx: 10 }); };
      const front = [[-W / 2, 0], [arch[0][0], 0], ...arch, [arch[arch.length - 1][0], 0], [W / 2, 0], [W / 2, Hh], [-W / 2, Hh]];
      put(card(front, (P) => { brick(P); P.layer((g) => D2.rect(g, -W / 2 - 0.1, Hh - 0.3, W + 0.2, 0.3), C.stoneDeep, { depth: 0.7 }); }), 0, 0, D / 2, 0, n);
      for (const sd of [-1, 1]) put(card(rect(D, Hh), (P) => brick(P, C.brickDeep)), sd * W / 2, 0, 0, sd * Math.PI / 2, n);
      const top = put(card(rect(W + 0.2, D + 0.2), (P) => { P.gradient(C.stoneDeep, C.stone, 0); P.innerShade('#3a1a0a', { alpha: 0.2, blurPx: 8 }); }), 0, Hh, -D / 2 - 0.1, 0, n); top.rotation.x = -Math.PI / 2;
      // the fire-hole's back, dark, and the fire standing in it (it glows at night)
      put(card(rect(1.8, 1.7), (P) => { P.fill('#2a160c'); P.innerShade('#000', { alpha: 0.4, blurPx: 10 }); }, { back: false }), 0, 0, -0.1, 0, n);
      const fire = put(card(...piece((g, ink) => {
        g.fillStyle = ink(C.ember); blob(g, [[-0.7, 0], [-0.6, 0.5], [-0.3, 0.95], [-0.1, 0.6], [0.1, 1.15], [0.35, 0.65], [0.55, 0.85], [0.7, 0]]);
        g.fillStyle = ink(C.fire); blob(g, [[-0.5, 0], [-0.35, 0.45], [-0.12, 0.7], [0.08, 0.4], [0.22, 0.75], [0.45, 0.35], [0.5, 0]]);
        g.fillStyle = ink(C.fireLit); blob(g, [[-0.25, 0], [-0.1, 0.35], [0.08, 0.22], [0.2, 0.4], [0.28, 0]]);
        g.fillStyle = ink(C.woodDeep); D2.rect(g, -0.75, 0, 1.5, 0.14, 0.05);
      }, 1.7, 1.4, 'fire', { soft: 0.1 }), { back: false }), 0, 0, 0.35, 0, n);
      fire.name = 'hearth fire'; sets.fire = fire;
      put(card(rect(0.9, 3.9), (P) => brick(P, C.brickDeep)), 0, Hh, -D / 2 + 0.3, 0, n);      // the chimney breast up the wall
    }, { order: 1 });
    // a cupboard with plates (a closed box) and a bucket and broom corner
    node('cupboard', HX - 3.4, WALL_Z + 0.75, 3.6, (n) => {
      const W = 2.4, Hh = 3.4, D = 1.2;
      put(card(rect(W, Hh), (P) => { P.gradient(C.woodDeep, C.wood, 0.2); P.layer((g) => { D2.rect(g, -1.05, 1.9, 2.1, 1.3, 0.06); D2.rect(g, -1.05, 0.15, 1.0, 1.5, 0.06); D2.rect(g, 0.05, 0.15, 1.0, 1.5, 0.06); }, C.woodDeep, { depth: 0.6 }); P.layer((g) => { for (const x of [-0.6, 0, 0.6]) D2.ell(g, x, 2.6, 0.27, 0.27); }, C.cream, { depth: 0.5 }); P.draw((g) => { g.fillStyle = '#6a8ab8'; for (const x of [-0.6, 0, 0.6]) D2.ell(g, x, 2.6, 0.13, 0.13); g.fillStyle = C.gold; D2.ell(g, -0.15, 0.9, 0.06, 0.06); D2.ell(g, 0.15, 0.9, 0.06, 0.06); }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 10 }); }), 0, 0, D / 2, 0, n);
      for (const sd of [-1, 1]) put(card(rect(D, Hh), (P) => { P.gradient(C.woodDeep, P2.shade(C.wood, -0.06), 0); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 8 }); }), sd * W / 2, 0, 0, sd * Math.PI / 2, n);
      const top = put(card(rect(W + 0.16, D + 0.16), (P) => { P.gradient(C.woodDeep, C.wood, 0); }), 0, Hh, -D / 2 - 0.08, 0, n); top.rotation.x = -Math.PI / 2;
    });
    H.popup(...piece((g, ink) => { g.fillStyle = ink(C.wood); D2.poly(g, [[-0.5, 0], [0.5, 0], [0.62, 0.9], [-0.62, 0.9]]); g.fillStyle = ink(C.copper); D2.rect(g, -0.66, 0.78, 1.32, 0.16, 0.04); }, 1.5, 1.1, 'bucket'), { x: HX - 1.2, z: WALL_Z + 1.6, edge: EDGE, cross: 'half' });
    // the parlour: a sofa (a T: the back and the seat's side), a dressing table with its mirror, a stool, a round table
    H.popup(...piece((g, ink) => {
      g.fillStyle = ink(C.sofaDeep); blob(g, [[-2.2, 0.3], [-2.25, 1.9], [-1.6, 2.3], [0, 2.4], [1.6, 2.3], [2.25, 1.9], [2.2, 0.3]]);
      g.fillStyle = ink(C.sofa); D2.rect(g, -2.0, 0.4, 4.0, 0.75, 0.25); g.fillStyle = ink(C.sofaDeep); D2.ell(g, -2.2, 1.1, 0.4, 0.55); D2.ell(g, 2.2, 1.1, 0.4, 0.55);
      g.fillStyle = ink(C.woodDeep); for (const x of [-1.8, 1.8]) D2.rect(g, x - 0.1, 0, 0.2, 0.42);
    }, 5.4, 2.6, 'sofa'), { x: HX + 8.2, z: WALL_Z + 1.3, edge: EDGE, cross: 'half', yaw: -0.12 });
    H.popup(...piece((g, ink) => {
      g.fillStyle = ink(C.clock); D2.ell(g, 0, 2.6, 0.8, 1.0); g.fillStyle = ink('#cfe3ee'); D2.ell(g, 0, 2.6, 0.62, 0.82); g.fillStyle = ink('#eaf4fa', 'print'); D2.ell(g, -0.2, 2.9, 0.15, 0.3, 0.3);
      g.fillStyle = ink(C.wood); D2.rect(g, -1.1, 1.0, 2.2, 0.7, 0.08); g.fillStyle = ink(C.woodDeep); D2.rect(g, -1.0, 0, 0.16, 1.05); D2.rect(g, 0.84, 0, 0.16, 1.05); D2.rect(g, -0.25, 1.62, 0.5, 0.2);
      g.fillStyle = ink(C.coral, 'print'); D2.ell(g, -0.6, 1.8, 0.12, 0.12); g.fillStyle = ink(C.lavender, 'print'); D2.rect(g, 0.4, 1.7, 0.18, 0.3, 0.04);
    }, 2.6, 3.8, 'dressing table'), { x: HX + 2.4, z: WALL_Z + 1.0, edge: EDGE, cross: 'half', yaw: 0.25 });
    H.popup(...piece((g, ink) => { g.fillStyle = ink(C.curtain); D2.rect(g, -0.55, 0.8, 1.1, 0.3, 0.12); g.fillStyle = ink(C.woodDeep); for (const x of [-0.4, 0.4]) ribbon(g, [[x, 0.85], [x * 1.15, 0]], 0.13, 0.11); }, 1.4, 1.2, 'stool'), { x: HX + 4.9, z: -3.9, edge: EDGE, cross: true });
    H.popup(...piece((g, ink) => { g.fillStyle = ink(C.wood); D2.rect(g, -0.9, 1.25, 1.8, 0.2, 0.06); g.fillStyle = ink(C.woodDeep); ribbon(g, [[0, 1.3], [0, 0.2]], 0.24, 0.2); D2.ell(g, 0, 0.1, 0.55, 0.1); g.fillStyle = ink('#f3c7d6'); D2.ell(g, 0.35, 1.62, 0.2, 0.22); g.fillStyle = ink(C.leaf); ribbon(g, [[0.35, 1.45], [0.35, 1.9]], 0.05, 0.04); }, 2.0, 2.0, 'side table'), { x: HX + 9.6, z: 1.2, edge: EDGE, cross: true });
  });
  sets.house = house;

  // ======================================================================================================================
  // GARDEN: the kitchen garden behind the house, at night
  // ======================================================================================================================
  stage.build('garden', () => {
    // the fence: three panels of pickets with the gaps cut through (holes read as holes)
    for (const [cx, w] of [[-7.5, 7], [0, 7.6], [7.5, 7]]) {
      const n = Math.round(w / 0.7), holes = [];
      for (let i = 0; i < n - 1; i++) { const x0 = -w / 2 + (i + 1) * (w / n) - 0.17, x1 = x0 + 0.34; holes.push([[x0, 0.25], [x1, 0.25], [x1, 0.75], [x0, 0.75]], [[x0, 1.0], [x1, 1.0], [x1, 1.75], [x0, 1.75]]); }
      const pts = [[-w / 2, 0]]; for (let i = 0; i < n; i++) { const xl = -w / 2 + i * (w / n), xr = xl + w / n; pts.push([xl, 2.0], [(xl + xr) / 2, 2.35], [xr, 2.0]); } pts.push([w / 2, 0]);
      H.popup(pts, (P) => { P.gradient(C.fenceDeep, C.fence, 0.2); P.draw((g) => { g.fillStyle = C.fenceDeep; g.fillRect(-w / 2, 0.8, w, 0.16); g.fillRect(-w / 2, 1.8, w, 0.12); }); P.innerShade('#3a2a1a', { alpha: 0.25, blurPx: 8 }); }, { x: GX + cx, z: -7.2, yaw: 0, edge: EDGE, holes, res: 0.9 });
    }
    // round trees behind the fence, a paper moon on its wire
    for (const [x, z, s] of [[-10, -10, 1.1], [-4.5, -11.2, 0.9], [4.0, -10.6, 1.0], [10.5, -9.6, 1.15]]) {
      H.popup(...piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, 0], [0.05, 2.0], [0, 3.0]], 0.5, 0.35);
        g.fillStyle = ink(C.treeDeep); blob(g, [[-2.2, 3.0], [-2.4, 4.4], [-1.4, 5.6], [0, 6.0], [1.4, 5.6], [2.4, 4.4], [2.2, 3.0], [0, 2.4]]);
        g.fillStyle = ink(C.tree); blob(g, [[-1.6, 3.6], [-1.5, 4.8], [-0.4, 5.5], [0.8, 5.2], [1.4, 4.3], [0.5, 3.4]]);
        g.fillStyle = ink(P2.shade(C.tree, 0.15)); D2.ell(g, -0.5, 4.8, 0.6, 0.4);
      }, 5.4, 6.4, 'tree'), { x: GX + x, z, scale: s, cross: true, sway: 0.3, edge: EDGE, res: 0.8 });
    }
    H.popup(...piece((g, ink) => { g.fillStyle = ink('#9a9a9a'); ribbon(g, [[0, 0], [0, 8.5]], 0.06, 0.06); g.fillStyle = ink(C.moon); D2.ell(g, 0, 9.4, 1.0, 1.0); g.fillStyle = ink('#f3e2a6', 'print'); D2.ell(g, 0.3, 9.6, 0.18, 0.18); D2.ell(g, -0.3, 9.1, 0.12, 0.12); }, 2.4, 10.6, 'moon'), { x: GX + 7.5, z: -13, yaw: 0, sway: 0.15, edge: EDGE });
    // cabbages and pumpkin leaves in the beds
    const cab = (x, z, s = 1) => H.popup(...piece((g, ink) => { g.fillStyle = ink(C.cabbageDeep); blob(g, [[-0.8, 0], [-0.9, 0.5], [-0.4, 0.95], [0.4, 0.95], [0.9, 0.5], [0.8, 0]]); g.fillStyle = ink(C.cabbage); blob(g, [[-0.45, 0.1], [-0.5, 0.55], [0, 0.8], [0.5, 0.55], [0.45, 0.1]]); g.strokeStyle = ink(C.cabbageDeep, 'print'); g.lineWidth = 0.04; g.beginPath(); g.moveTo(0, 0.1); g.lineTo(0, 0.7); g.stroke(); }, 2.0, 1.1, 'cabbage'), { x: GX + x, z, scale: s, cross: 'half', edge: 0.03 });
    for (const [x, z] of [[-9, -4.6], [-7.2, -4.4], [-5.4, -4.7], [-3.8, -4.4], [4.4, -4.6], [6.2, -4.4], [8.0, -4.7], [9.8, -4.5], [-9.2, 4.0], [-7.4, 4.2], [-5.6, 3.9], [7.4, 4.0], [9.2, 4.2]]) cab(x, z, rr(0.75, 1.0));
    const leafy = (x, z, s = 1) => H.popup(...piece((g, ink) => { for (const [lx, ly, r, a] of [[-0.7, 0.45, 0.55, 0.4], [0.6, 0.5, 0.6, -0.3], [0, 0.75, 0.6, 0]]) { g.fillStyle = ink(C.leaf); D2.ell(g, lx, ly, r, r * 0.8, a); } g.fillStyle = ink(C.leafDeep); ribbon(g, [[-1.3, 0.1], [0, 0.25], [1.3, 0.1]], 0.08, 0.06); g.fillStyle = ink('#f3d35a'); D2.ell(g, 0.9, 0.95, 0.18, 0.18); }, 3.0, 1.6, 'pumpkin leaves'), { x: GX + x, z, scale: s, cross: 'half', edge: 0.03, sway: 0.2 });
    for (const [x, z] of [[-2.2, -3.0], [2.8, -3.2], [-9.0, -1.4], [6.4, -2.9], [-11, 0.5], [11.2, 0.8]]) leafy(x, z, rr(0.8, 1.05));
    for (const [x, z] of [[-12, -7.5], [12.4, -7.2], [-12.5, 6.2], [12, 6.0]]) H.popup(...piece((g, ink) => { for (let i = 0; i < 7; i++) { g.fillStyle = ink(i % 2 ? C.grass : C.grassLit); ribbon(g, [[(i - 3) * 0.12, 0], [(i - 3) * 0.32, 1.1 + (i % 3) * 0.3]], 0.2, 0.05); } g.fillStyle = ink(C.grassDeep); D2.ell(g, 0, 0.06, 0.55, 0.2); }, 2.6, 2.0, 'grass tuft'), { x: GX + x, z, cross: 'half', edge: 0.025, sway: 0.5 });
  });

  // ======================================================================================================================
  // PALACE: the ballroom, and the palace front with its stairs
  // ======================================================================================================================
  const B9 = 9.0;
  let clockNode = null;
  stage.build('palace', () => {
    node('ballroom wall', PX, BALL_Z, B9, (n) => {
      put(card(rect(24.4, B9), (P) => {
        P.gradient(C.hallDeep, C.hall, 0.3);
        P.layer((g) => D2.rect(g, -12.2, 0, 24.4, 1.2), C.hallDeep, { depth: 0.6 });
        P.layer((g) => { for (const x of [-11.4, -6.6, -2.2, 2.2, 6.6, 11.4]) D2.rect(g, x - 0.35, 0, 0.7, B9); D2.rect(g, -12.2, B9 - 0.6, 24.4, 0.6); }, C.pillar, { depth: 0.7 });
        for (const x of [-9.0, -4.4, 4.4, 9.0]) window_(P, x, 2.0, 2.6, 5.2, { arch: true, frame: C.goldDeep, night: C.night, moon: x === 9.0 });
        P.layer((g) => { blob(g, [[-1.8, 2.4], [-1.9, 7.8], [0, 8.4], [1.9, 7.8], [1.8, 2.4]]); }, C.drape, { depth: 0.8 });
        P.innerShade('#3a2010', { alpha: 0.22, blurPx: 22 });
      }, { res: 0.8 }), 0, 0, 0, 0, n);
      // the great clock: a case on the wall, its face; the hands are their own cards on a pin (the tale turns them)
      const clock = new THREE.Group(); clock.position.set(0, 5.6, 0.12); n.add(clock); clockNode = clock;
      put(card(...piece((g, ink) => { g.translate(0, 1.4); g.fillStyle = ink(C.clock); blob(g, [[-1.2, -1.2], [-1.25, 0.6], [-0.9, 1.3], [0, 1.6], [0.9, 1.3], [1.25, 0.6], [1.2, -1.2]]); g.fillStyle = ink(C.coachDeep); D2.rect(g, -1.3, -1.35, 2.6, 0.3, 0.06); }, 2.8, 3.2, 'clock case'), { back: 'kraft' }), 0, -1.4, 0, 0, clock);
      put(card(...piece((g, ink) => { g.fillStyle = ink(C.clockFace); D2.ell(g, 0, 1.0, 0.95, 0.95); g.fillStyle = ink(C.ink, 'print'); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; D2.ell(g, Math.sin(a) * 0.78, 1.0 + Math.cos(a) * 0.78, k % 3 ? 0.04 : 0.07, k % 3 ? 0.04 : 0.07); } }, 2.1, 2.1, 'clock face', { soft: 0.12 }), { back: false, thick: 0.05 }), 0, -1.0, 0.1, 0, clock);
      const hand = (L, w, name) => { const p = new THREE.Group(); p.position.set(0, 0, 0.22); clock.add(p); put(card(...piece((g, ink) => { g.translate(0, 0.2); g.fillStyle = ink(C.ink); ribbon(g, [[0, -0.12], [0, L]], w, w * 0.5); D2.ell(g, 0, 0, w * 0.9, w * 0.9); }, w * 3, L + 0.45, name, { soft: 0 }), { back: false, thick: 0.03, edge: 0.02 }), 0, -0.2, 0, 0, p).position.y = -0.2; return p; };
      clock.userData.hour = hand(0.5, 0.13, 'hour hand'); clock.userData.minute = hand(0.75, 0.09, 'minute hand');
      clock.userData.minute.position.z = 0.26;
    });
    const hallSide = (name, x, yaw) => node(name, x, BALL_Z + 3.4, B9, (n) => put(card(rect(6.8, B9), (P) => { P.gradient(C.hallDeep, C.hall, 0.2); P.layer((g) => { blob(g, [[-2.6, 0.2], [-2.8, 8.4], [-1.0, 8.6], [-0.4, 4.5], [-1.2, 0.2]]); blob(g, [[2.6, 0.2], [2.8, 8.4], [1.0, 8.6], [0.4, 4.5], [1.2, 0.2]]); }, C.drape, { depth: 0.8 }); P.layer((g) => D2.rect(g, -3.4, B9 - 0.6, 6.8, 0.6), C.pillar); P.innerShade('#3a2010', { alpha: 0.3, blurPx: 16 }); }, { res: 0.6 }), 0, 0, 0, 0, n), { yaw });
    hallSide('ballroom left', PX - 12.2, Math.PI / 2); hallSide('ballroom right', PX + 12.2, -Math.PI / 2);
    for (const x of [PX - 9.8, PX + 9.8]) H.popup(...piece((g, ink) => { g.fillStyle = ink(C.pillarDeep); D2.rect(g, -0.8, 0, 1.6, 0.5, 0.05); D2.rect(g, -0.75, 7.1, 1.5, 0.5, 0.05); g.fillStyle = ink(C.pillar); D2.rect(g, -0.55, 0.45, 1.1, 6.7); g.fillStyle = ink(C.pillarDeep, 'print'); for (const dx of [-0.3, 0, 0.3]) D2.rect(g, dx - 0.03, 0.6, 0.06, 6.4); g.fillStyle = ink(C.gold); D2.rect(g, -0.6, 7.0, 1.2, 0.14); }, 1.8, 7.8, 'pillar'), { x, z: BALL_Z + 1.6, cross: true, edge: EDGE, res: 0.8 });
    for (const x of [PX - 6.5, PX + 6.5]) H.popup(...piece((g, ink) => { g.fillStyle = ink(C.goldDeep); ribbon(g, [[0, 0], [0, 2.6]], 0.16, 0.12); D2.ell(g, 0, 0.08, 0.5, 0.1); g.fillStyle = ink(C.goldDeep); ribbon(g, [[-0.45, 2.55], [0, 2.3], [0.45, 2.55]], 0.12, 0.12); g.fillStyle = ink(C.cream); for (const dx of [-0.45, 0, 0.45]) D2.rect(g, dx - 0.07, 2.42, 0.14, 0.66, 0.03); g.fillStyle = ink(C.fireLit); for (const dx of [-0.45, 0, 0.45]) D2.ell(g, dx, 3.16, 0.08, 0.15); }, 1.4, 3.6, 'candelabra'), { x, z: BALL_Z + 1.2, cross: true, edge: 0.03 });

    // the palace front: a solid block (front, sides, top) with its arched door; the stairs come down from it
    const top = STEP.n * STEP.rise, zTop = STEP.z0 - STEP.n * STEP.run;           // the landing's height and its near edge
    node('palace front', SX, zTop - 2.4, 9.5, (n) => {
      const W = 17, Hh = 8.6, D = 2.4;
      const facade = (P) => {
        P.gradient(C.hallDeep, C.hallLit, 0.3);
        P.layer((g) => { for (const x of [-7.6, -4.4, 4.4, 7.6]) D2.rect(g, x - 0.4, 0, 0.8, Hh); D2.rect(g, -8.5, Hh - 0.7, 17, 0.7); }, C.pillar, { depth: 0.7 });
        P.layer((g) => { g.beginPath(); g.moveTo(-1.7, top); g.lineTo(-1.7, top + 3.2); g.arc(0, top + 3.2, 1.7, Math.PI, 0, true); g.lineTo(1.7, top); g.closePath(); g.fill(); }, C.goldDeep, { depth: 0.8 });
        P.layer((g) => { g.beginPath(); g.moveTo(-1.45, top); g.lineTo(-1.45, top + 3.2); g.arc(0, top + 3.2, 1.45, Math.PI, 0, true); g.lineTo(1.45, top); g.closePath(); g.fill(); }, '#f7d78a', { depth: 0.5 });
        for (const x of [-6.0, 6.0]) window_(P, x, top + 1.0, 1.6, 3.2, { arch: true, frame: C.goldDeep, night: '#f4cf7a', stars: false });
        P.glow((g) => { g.globalAlpha = 0.85; g.beginPath(); g.moveTo(-1.45, top); g.lineTo(-1.45, top + 3.2); g.arc(0, top + 3.2, 1.45, Math.PI, 0, true); g.lineTo(1.45, top); g.closePath(); g.fill(); for (const x of [-6.0, 6.0]) g.fillRect(x - 0.8, top + 1.0, 1.6, 3.0); });
        P.innerShade('#3a2010', { alpha: 0.2, blurPx: 18 });
      };
      put(card(rect(W, Hh), facade, { res: 0.8 }), 0, 0, D / 2, 0, n);
      for (const sd of [-1, 1]) put(card(rect(D, Hh), (P) => { P.gradient(C.hallDeep, P2.shade(C.hall, -0.04), 0); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 10 }); }, { res: 0.5 }), sd * W / 2, 0, 0, sd * Math.PI / 2, n);
      const roof = put(card(rect(W + 0.3, D + 0.3), (P) => { P.gradient(C.pillarDeep, C.pillar, 0); }, { res: 0.4 }), 0, Hh, -D / 2 - 0.15, 0, n); roof.rotation.x = -Math.PI / 2;
      // three domed towers on the roof: closed half-cross volumes
      for (const [x, s] of [[-6.2, 0.8], [0, 1.0], [6.2, 0.8]]) {
        const tw = piece((g, ink) => { g.fillStyle = ink(C.hallLit); D2.rect(g, -1.0, 0, 2.0, 2.4); g.fillStyle = ink(C.drape); blob(g, [[-1.15, 2.3], [-1.0, 3.2], [-0.4, 3.9], [0, 4.6], [0.4, 3.9], [1.0, 3.2], [1.15, 2.3]]); g.fillStyle = ink(C.gold); D2.ell(g, 0, 4.7, 0.16, 0.16); g.fillStyle = ink('#f4cf7a', 'print'); D2.rect(g, -0.25, 0.6, 0.5, 1.0, 0.2); }, 2.6, 5.0, 'tower');
        const m = put(card(...tw, { res: 0.6 }), x, Hh, 0, 0, n); m.scale.setScalar(s);
        const m2 = put(card(...tw, { res: 0.6 }), x, Hh, 0, Math.PI / 2, n); m2.scale.setScalar(s);
      }
    }, { order: 0 });
    // the stairs: one zigzag strip of treads and risers creased between two stepped side cards (a closed volume)
    node('palace stairs', SX, STEP.z0, top + 0.2, (n) => {
      const W = STEP.w, stone = (k) => (P) => { P.gradient(P2.shade(C.step, -0.06 + k), P2.shade(C.step, 0.04 + k), 0); P.innerShade('#3a2a1a', { alpha: 0.18, blurPx: 6 }); };
      for (let i = 0; i < STEP.n; i++) {
        const riser = put(card(rect(W, STEP.rise), stone(-0.04), { res: 0.6, back: false }), 0, i * STEP.rise, -i * STEP.run, 0, n);
        const tread = put(card(rect(W, STEP.run), stone(0.03), { res: 0.6, back: false }), 0, (i + 1) * STEP.rise, -i * STEP.run, 0, n); tread.rotation.x = -Math.PI / 2;
        if (i === STEP.n - 1) tread.scale.y = 3.0;   // the landing up to the door
      }
      const side = []; side.push([0, 0]); for (let i = 0; i < STEP.n; i++) side.push([i * STEP.run, (i + 1) * STEP.rise], [(i + 1) * STEP.run, (i + 1) * STEP.rise]); side.push([STEP.n * STEP.run + 2.0, top], [STEP.n * STEP.run + 2.0, 0]);
      for (const sd of [-1, 1]) { const m = put(card(side, (P) => { P.gradient(C.stepDeep, C.step, 0); P.innerShade('#3a2a1a', { alpha: 0.25, blurPx: 8 }); }, { res: 0.6 }), sd * W / 2, 0, 0, Math.PI / 2, n); }
      // lamp posts at the foot of the stairs
    }, { order: 0.5 });
    for (const sx of [-1, 1]) H.popup(...piece((g, ink) => { g.fillStyle = ink('#3e3a44'); ribbon(g, [[0, 0], [0, 3.6]], 0.18, 0.12); D2.ell(g, 0, 0.1, 0.45, 0.12); g.fillStyle = ink('#3e3a44'); D2.poly(g, [[-0.42, 3.6], [0.42, 3.6], [0.3, 4.4], [-0.3, 4.4]]); g.fillStyle = ink('#ffe08a'); D2.poly(g, [[-0.3, 3.7], [0.3, 3.7], [0.22, 4.3], [-0.22, 4.3]]); g.fillStyle = ink('#3e3a44'); D2.poly(g, [[-0.5, 4.32], [0.5, 4.32], [0, 4.9]]); }, 1.2, 5.1, 'lamp post'), { x: SX + sx * (STEP.w / 2 + 1.0), z: STEP.z0 + 0.8, cross: true, edge: 0.03 });
  });
  sets.clock = clockNode;
  H.lamp(HX - 8.1, 1.2, WALL_Z + 2.4, 1.3, 11);          // the hearth's glow
  H.lamp(PX - 6.5, 3.6, BALL_Z + 2.4, 0.9, 12); H.lamp(PX + 6.5, 3.6, BALL_Z + 2.4, 0.9, 12);   // candelabra
  H.lamp(SX, STEP.n * STEP.rise + 2.5, STEP.z0 - STEP.n * STEP.run - 0.5, 1.0, 12);           // the palace door
  return sets;
}
