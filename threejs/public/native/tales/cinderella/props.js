// 신데렐라 / the props that move: each a small paper model on its own group, written as a function with options so
// it can move to a shared library. pumpkin and coach (parallel slices + a profile: they read round from any side),
// horse (a profile body + a chest card, a T), a mouse, the trap, the letter, a glass slipper, an orange, the broom.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, ribbon, D2, PROFILE, pivot, slotted } from '../../lib/actor.js';
import { INK, C } from './ink.js';

const kitOf = (H, o = {}) => actorKit(H, { T: 0.04, ppu: 110, edge: 0.015, edgeColor: 'auto', depth: 0.4, shade: '#3a2010', ...o });

/** A round thing as three parallel slices and one profile slotted through them. draw(c, ink, k): k = 1 the middle. */
function roundModel(K, g, { r = 1, h = 1, draw, name }) {
  const out = [];
  for (const [z, k] of [[-0.45 * r, 0.82], [0, 1], [0.45 * r, 0.86]]) {
    const pc = K.piece((c, ink) => draw(c, ink, k, false), 2.4 * r, 2.3 * h, `${name} slice`, { layer: { depth: 0.5 } });
    const m = K.card(pc, { z, parent: g, name: `${name} slice ${k}` }); m.scale.set(k, 1, 1); out.push(m);
  }
  const side = K.card(K.piece((c, ink) => draw(c, ink, 0.9, true), 2.4 * r, 2.3 * h, `${name} side`, { layer: { depth: 0.5 } }), { ry: PROFILE, parent: g, name: `${name} side` });
  slotted(9600 + Math.round(r * 10), side, ...out);
  return out;
}

export function buildPumpkin(H, { r = 0.9, col = C.pumpkin } = {}) {
  const K = kitOf(H), g = new THREE.Group(); g.name = 'pumpkin';
  const spin = pivot(g, 0, r, 0, 'pumpkin spin');
  const draw = (c, ink) => {
    c.translate(0, r);
    c.fillStyle = ink(P2.shade(col, -0.08)); D2.ell(c, 0, 0, r, r * 0.86);
    c.fillStyle = ink(col); for (const dx of [-0.5, 0, 0.5]) D2.ell(c, dx * r, 0, r * 0.42, r * 0.84);
    c.fillStyle = ink(C.pumpkinLit, 'print'); D2.ell(c, -0.2 * r, 0.3 * r, r * 0.12, r * 0.3);
    c.fillStyle = ink(C.stem); ribbon(c, [[0, r * 0.75], [0.08, r * 1.0], [0.22, r * 1.1]], 0.16, 0.1);
    c.translate(0, -r);
  };
  const S = roundModel(K, spin, { r, h: 1, draw, name: 'pumpkin' });
  for (const m of spin.children) m.position.y = -r;
  return { group: g, spin, r };
}

export function buildCoach(H) {
  const K = kitOf(H, { ppu: 90 }), g = new THREE.Group(); g.name = 'coach';
  const body = pivot(g, 0, 0, 0, 'coach body'), R = 1.7, Y = 1.25;
  const draw = (c, ink, k, side) => {
    c.translate(0, Y);
    c.fillStyle = ink(C.coachDeep); D2.ell(c, 0, R * 0.9, R, R * 0.92);
    c.fillStyle = ink(C.coach); for (const dx of [-0.55, 0, 0.55]) D2.ell(c, dx * R, R * 0.9, R * 0.45, R * 0.9);
    c.fillStyle = ink(C.coachLit, 'print'); D2.ell(c, -0.35 * R, R * 1.3, R * 0.14, R * 0.34);
    if (!side && k === 1) {
      c.fillStyle = ink(C.coachDeep); D2.rect(c, -0.55, 0.3, 1.1, 1.9, 0.5);                          // the door
      c.fillStyle = ink('#f8e7b0'); D2.rect(c, -0.4, 1.3, 0.8, 0.75, 0.35);                             // its window, lit
      c.fillStyle = ink(C.curtain, 'print'); D2.rect(c, -0.4, 1.3, 0.22, 0.75, 0.1); D2.rect(c, 0.18, 1.3, 0.22, 0.75, 0.1);
    }
    c.fillStyle = ink(C.coachDeep); D2.rect(c, -R * 0.75, -0.1, R * 1.5, 0.25, 0.08);
    c.fillStyle = ink(C.gold); D2.poly(c, [[-0.5, R * 1.78], [0.5, R * 1.78], [0.62, R * 2.15], [0.25, R * 1.95], [0, R * 2.25], [-0.25, R * 1.95], [-0.62, R * 2.15]]);
    c.translate(0, -Y);
  };
  roundModel(K, body, { r: R * 1.05, h: 2.4, draw, name: 'coach' });
  for (const m of body.children) m.position.y = 0;
  // the wheels: four discs with spokes cut through, on axles (they turn as the coach rolls)
  const wheelPiece = (rw) => K.piece((c, ink) => {
    c.translate(0, rw);
    c.fillStyle = ink(C.goldDeep); D2.ell(c, 0, 0, rw, rw);
    c.fillStyle = ink(C.gold); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ribbon(c, [[0, 0], [Math.cos(a) * rw * 0.84, Math.sin(a) * rw * 0.84]], 0.1, 0.08); }
    c.fillStyle = ink(C.coachLit); D2.ell(c, 0, 0, rw * 0.22, rw * 0.22);
    c.translate(0, -rw);
  }, 2.2 * rw, 2.1 * rw, 'coach wheel', { layer: { depth: 0.5 } });
  const wheels = [];
  for (const [x, rw] of [[-1.35, 0.85], [1.4, 0.7]]) for (const sz of [-1, 1]) {
    const ax = pivot(g, x, rw, sz * 1.25, 'coach axle'), m = K.card(wheelPiece(rw), { y: -rw, parent: ax, name: 'coach wheel', thick: 0.06 });
    wheels.push({ ax, rw });
  }
  return { group: g, body, wheels, roll(dist) { for (const w of wheels) w.ax.rotation.z = -dist / w.rw; } };
}

export function buildHorse(H, { col = C.horse, mane = C.mane, s = 1 } = {}) {
  const K = kitOf(H, { ppu: 100 }), g = new THREE.Group(); g.name = 'horse';
  const bob = pivot(g, 0, 0, 0, 'horse bob');
  const profile = K.piece((c, ink) => {
    c.fillStyle = ink(col);
    blob(c, [[-1.0, 1.0], [-1.05, 1.5], [-0.6, 1.75], [0.5, 1.75], [0.85, 2.3], [1.0, 2.75], [1.25, 2.9], [1.6, 2.55], [1.45, 2.4], [1.1, 1.75], [1.0, 1.25], [0.7, 1.0]]);
    for (const x of [-0.85, -0.55, 0.45, 0.75]) { ribbon(c, [[x, 1.2], [x, 0.15]], 0.2, 0.16); }
    c.fillStyle = ink(P2.shade(col, -0.25)); for (const x of [-0.85, -0.55, 0.45, 0.75]) D2.rect(c, x - 0.1, 0.0, 0.2, 0.16, 0.04);
    c.fillStyle = ink(mane); blob(c, [[0.55, 1.8], [0.8, 2.6], [1.05, 2.95], [0.95, 2.4], [0.75, 1.85]]); ribbon(c, [[-1.0, 1.5], [-1.3, 1.1], [-1.25, 0.7]], 0.28, 0.14);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, 1.22, 2.62, 0.05, 0.05);
    c.fillStyle = ink(INK.coral, 'print'); D2.rect(c, -0.5, 1.6, 1.0, 0.12);                           // a harness strap
    c.fillStyle = ink(C.gold, 'print'); D2.ell(c, 0.95, 2.95, 0.08, 0.12);                             // a plume
  }, 3.4, 3.2, 'horse', { layer: { depth: 0.5 } });
  K.card(profile, { ry: 0, parent: bob, name: 'horse body' });
  const chest = K.card([sym([[0, 1.0], [0.24, 1.05], [0.3, 1.45], [0.2, 1.72], [0, 1.75]]), (P) => { P.gradient(P2.shade(col, -0.08), col, 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 6 }); }], { x: 0.85, ry: Math.PI / 2, parent: bob, name: 'horse chest' });
  slotted(9700, chest, bob.children[0]);
  g.scale.setScalar(s);
  return { group: g, bob };
}

export function buildMouse(H, { col = '#a9927f' } = {}) {
  const K = kitOf(H, { ppu: 200, T: 0.02 }), g = new THREE.Group(); g.name = 'mouse';
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(col); D2.ell(c, 0, 0.16, 0.24, 0.15); D2.ell(c, 0.22, 0.2, 0.11, 0.09); D2.ell(c, 0.18, 0.31, 0.07, 0.07);
    c.fillStyle = ink('#f2a69e'); ribbon(c, [[-0.22, 0.12], [-0.4, 0.06], [-0.5, 0.16]], 0.04, 0.02); D2.ell(c, 0.33, 0.19, 0.025, 0.025);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, 0.25, 0.23, 0.018, 0.018);
  }, 1.1, 0.45, 'mouse', { layer: { depth: 0.3 } }), { parent: g, name: 'mouse' });
  return { group: g };
}

export function buildTrap(H) {
  const K = kitOf(H, { ppu: 120 }), g = new THREE.Group(); g.name = 'trap';
  const W = 1.4, Hh = 0.9, D = 0.9;
  const cage = (w) => [K.piece((c, ink) => { c.fillStyle = ink(C.woodDeep); D2.rect(c, -w / 2, 0, w, 0.14, 0.03); D2.rect(c, -w / 2, Hh - 0.1, w, 0.1, 0.03); c.fillStyle = ink('#8a8a8a'); for (let x = -w / 2 + 0.08; x <= w / 2 - 0.06; x += 0.16) D2.rect(c, x - 0.02, 0.1, 0.04, Hh - 0.15); }, w + 0.1, Hh + 0.05, 'trap side', { layer: { depth: 0.3 }, soft: 0.05 })];
  K.card(cage(W)[0], { z: D / 2, parent: g, name: 'trap front', back: 'mirror' }); K.card(cage(W)[0], { z: -D / 2, parent: g, name: 'trap back' });
  for (const sd of [-1, 1]) K.card(cage(D)[0], { x: sd * W / 2, ry: Math.PI / 2, parent: g, name: 'trap end' });
  const lid = K.card([[[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]], (P) => { P.gradient(C.woodDeep, C.wood, 0); }], { y: Hh, rx: -Math.PI / 2, parent: g, name: 'trap lid' });
  slotted(9800, ...g.children);
  return { group: g, lid };
}

export function buildLetter(H) {
  const K = kitOf(H, { ppu: 220, T: 0.02 }), g = new THREE.Group(); g.name = 'letter';
  K.card(K.piece((c, ink) => { c.fillStyle = ink('#fbf3dc'); D2.rect(c, -0.42, 0, 0.84, 0.56, 0.03); c.strokeStyle = ink('#d8c7a4', 'print'); c.lineWidth = 0.025; c.beginPath(); c.moveTo(-0.42, 0.56); c.lineTo(0, 0.24); c.lineTo(0.42, 0.56); c.stroke(); c.fillStyle = ink('#c0392b'); D2.ell(c, 0, 0.26, 0.09, 0.09); c.fillStyle = ink(C.gold, 'print'); D2.ell(c, 0, 0.26, 0.04, 0.04); }, 1.0, 0.62, 'letter', { layer: { depth: 0.3 } }), { y: -0.28, parent: g, name: 'letter' });
  return { group: g };
}

export function buildSlipper(H) {
  const K = kitOf(H, { ppu: 260, T: 0.02 }), g = new THREE.Group(); g.name = 'slipper';
  const pc = K.piece((c, ink) => { c.fillStyle = ink(INK.glassDeep); blob(c, [[-0.3, 0.0], [-0.32, 0.16], [-0.18, 0.2], [0.05, 0.12], [0.25, 0.14], [0.32, 0.06], [0.3, 0.0]]); D2.rect(c, -0.31, -0.12, 0.06, 0.14); c.fillStyle = ink(INK.glass); blob(c, [[-0.27, 0.03], [-0.27, 0.14], [-0.15, 0.16], [0.05, 0.09], [0.22, 0.1], [0.27, 0.04]]); c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, -0.12, 0.12, 0.05, 0.02, 0.3); D2.ell(c, 0.15, 0.08, 0.03, 0.015); }, 0.8, 0.4, 'slipper', { layer: { depth: 0.25 }, soft: 0.05 });
  K.card(pc, { y: 0.12, parent: g, name: 'slipper', lit: '#ffffff' });
  K.card(pc, { y: 0.12, z: -0.12, parent: g, name: 'slipper far' });
  slotted(9900, ...g.children);
  return { group: g };
}

export function buildOrange(H) {
  const K = kitOf(H, { ppu: 240, T: 0.02 }), g = new THREE.Group(); g.name = 'orange';
  const pc = K.piece((c, ink) => { c.fillStyle = ink(C.orange); D2.ell(c, 0, 0.17, 0.17, 0.16); c.fillStyle = ink('#ffc46a', 'print'); D2.ell(c, -0.05, 0.22, 0.04, 0.05); c.fillStyle = ink(C.leaf); D2.ell(c, 0.07, 0.34, 0.08, 0.04, 0.4); }, 0.42, 0.42, 'orange', { layer: { depth: 0.25 } });
  K.card(pc, { y: -0.17, parent: g, name: 'orange' }); K.card(pc, { y: -0.17, ry: Math.PI / 2, parent: g, name: 'orange 2' });
  slotted(9950, ...g.children);
  return { group: g };
}

export function buildBroom(H) {
  const K = kitOf(H, { ppu: 140, T: 0.025 }), g = new THREE.Group(); g.name = 'broom';
  K.card(K.piece((c, ink) => { c.fillStyle = ink(C.woodDeep); ribbon(c, [[0, 0.5], [0, 2.3]], 0.07, 0.06); c.fillStyle = ink('#d9b45e'); blob(c, [[-0.32, 0.0], [-0.22, 0.42], [-0.08, 0.6], [0.08, 0.6], [0.22, 0.42], [0.32, 0.0]]); c.fillStyle = ink('#b98a3e', 'print'); for (const x of [-0.18, -0.06, 0.06, 0.18]) D2.rect(c, x - 0.01, 0.05, 0.02, 0.4); c.fillStyle = ink(C.coral); D2.rect(c, -0.2, 0.5, 0.4, 0.07); }, 0.8, 2.4, 'broom', { layer: { depth: 0.3 } }), { y: -1.6, parent: g, name: 'broom' });
  return { group: g };
}
