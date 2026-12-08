// 여우와 두루미 / props and the two guests: paper models built in code, each a function with options (sizes, colours)
// so they can move into a shared library. The two dishes are the story: the FLAT PLATE (a wide disc lying on the
// table, the soup a thin film on it: a beak can only tap it) and the TALL JAR (a cross of two slotted planes, a round
// belly and a neck as narrow as a beak, its mouth a dark hole on top: a snout cannot go in).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
const flatDisc = (K, r, paint, name, { y = 0, n = 40, thick } = {}) => {
  const pts = Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * r, Math.sin(i / n * Math.PI * 2) * r]);
  const m = K.card([pts, paint], { rx: -Math.PI / 2, y, name, back: false, thick });
  return m;
};

export function propKit(H) { return actorKit(H, { T: 0.04, ppu: 120, edge: 0.012, edgeColor: '#f6ead2', depth: 0.4, shade: '#4a2a14' }); }

/** The flat plate: a wide cream disc with a blue rim, the soup a thin golden film on it. .soup can be hidden (eaten). */
export function flatPlate(K, { r = 0.62, rim = '#5f86b0', glaze = '#f7f0e0', soup = '#e7a64a' } = {}) {
  const g = new THREE.Group(); g.name = 'flat plate';
  g.add(flatDisc(K, r, (P) => {
    P.fill(glaze);
    P.layer((c) => { c.beginPath(); c.arc(0, 0, r * 0.98, 0, 7); c.arc(0, 0, r * 0.84, 0, 7, true); c.fill(); }, rim, { depth: 0.5 });
    P.layer((c) => { for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; D2.ell(c, Math.cos(a) * r * 0.91, Math.sin(a) * r * 0.91, 0.03, 0.03); } }, glaze, { depth: 0.3 });
    P.innerShade('#4a3a2a', { alpha: 0.12, blurPx: 6 });
  }, 'plate', { thick: 0.03 }));
  const s = flatDisc(K, r * 0.72, (P) => {
    P.gradient(P2.shade(soup, -0.06), P2.shade(soup, 0.08), 0.5);
    P.layer((c) => { for (const [x, y, rr] of [[-0.12, 0.08, 0.05], [0.14, -0.06, 0.04], [0.02, 0.18, 0.035], [-0.05, -0.16, 0.045]]) D2.ell(c, x * r * 2, y * r * 2, rr, rr * 0.8); }, '#7d9a4a', { depth: 0.3 });   // herbs
    P.draw((c) => { c.strokeStyle = 'rgba(255,240,200,0.5)'; c.lineWidth = 0.02; c.beginPath(); c.arc(-r * 0.12, r * 0.1, r * 0.3, 3.6, 5.2); c.stroke(); });
  }, 'plate soup', { y: 0.022, thick: 0.012 });
  g.add(s); g.userData.soup = s;
  return g;
}

/** The tall jar: a cross (two slotted planes), a round belly, a neck as narrow as a beak, a dark mouth on top. h = to the lip. */
export function tallJar(K, H, { h = 2.3, belly = 0.56, neckW = 0.13, glaze = '#6f9fb4', band = '#f4ead4', deep = '#4f7a8e' } = {}) {
  const g = new THREE.Group(); g.name = 'tall jar';
  const yb = belly * 0.95, yn = belly * 1.9;
  const outline = sym([[0, h + 0.03], [neckW + 0.07, h + 0.03], [neckW + 0.075, h - 0.06], [neckW, h - 0.1], [neckW, yn + 0.15], [neckW + 0.06, yn - 0.05], [belly * 0.78, yb + belly * 0.55], [belly, yb], [belly * 0.86, belly * 0.35], [belly * 0.5, 0.02], [0, 0.0]]);
  const paint = (P) => {
    const { box } = P;
    P.gradient(P2.shade(glaze, -0.12), P2.shade(glaze, 0.06), 0.2);
    P.layer((c) => { c.fillRect(-belly, yb - 0.09, belly * 2, 0.16); }, band, { depth: 0.5 });                                           // a cream band round the belly
    P.layer((c) => { for (let k = -2; k <= 2; k++) { D2.ell(c, k * belly * 0.36, yb - 0.01, 0.05, 0.05); } }, '#d6463a', { depth: 0.4 });  // red dots on it
    P.layer((c) => { for (let k = 0; k < 3; k++) c.fillRect(-neckW - 0.01, yn + 0.25 + k * 0.32, (neckW + 0.01) * 2, 0.05); }, band, { depth: 0.4 });   // rings up the neck
    P.layer((c) => { c.fillRect(-neckW - 0.08, h - 0.07, (neckW + 0.08) * 2, 0.1); }, deep, { depth: 0.4 });                                   // the lip
    P.draw((c) => { c.fillStyle = 'rgba(255,255,255,0.22)'; D2.ell(c, -belly * 0.45, yb + 0.12, belly * 0.12, belly * 0.32, 0.2); c.fillRect(-neckW * 0.6, yn + 0.1, neckW * 0.35, h - yn - 0.3); });
    P.innerShade('#1e3440', { alpha: 0.25, blurPx: 8 });
  };
  const body = new THREE.Group(); g.add(body);
  for (const [ry, nm] of [[0, 'jar front'], [PROFILE, 'jar side']]) { const m = K.card([outline, paint], { ry, name: nm, thick: 0.03 }); m.userData.card.slot = 9601; body.add(m); }
  const mouth = flatDisc(K, neckW + 0.04, (P) => { P.fill('#1a1410'); P.innerShade('#000000', { alpha: 0.4, blurPx: 4 }); }, 'jar mouth', { y: h + 0.035, n: 20, thick: 0.01 });   // the hole: dark, seen from above
  body.add(mouth);
  g.userData = { h, body, mouth, neckW };
  return g;
}

/** A cooking pot (a cross) with the soup's surface on top; steam curls above it (it is hot). .ladle rides in it. */
export function soupPot(K, { r = 0.62, h = 0.8, iron = '#4e4a52', soup = '#e2a04a' } = {}) {
  const g = new THREE.Group(); g.name = 'soup pot';
  const outline = sym([[0, h], [r * 1.02, h], [r * 1.06, h - 0.08], [r + 0.16, h - 0.12], [r + 0.2, h - 0.24], [r + 0.08, h - 0.26], [r, h * 0.45], [r * 0.82, 0.06], [0, 0.0]]);
  const paint = (P) => {
    P.gradient(P2.shade(iron, -0.1), P2.shade(iron, 0.1), 0.2);
    P.layer((c) => c.fillRect(-r * 1.1, h - 0.12, r * 2.2, 0.1), P2.shade(iron, 0.2), { depth: 0.4 });
    P.draw((c) => { c.fillStyle = 'rgba(255,240,220,0.14)'; D2.ell(c, -r * 0.4, h * 0.5, r * 0.14, h * 0.22); });
    P.innerShade('#151218', { alpha: 0.3, blurPx: 8 });
  };
  for (const [ry, nm] of [[0, 'pot front'], [PROFILE, 'pot side']]) { const m = K.card([outline, paint], { ry, name: nm, thick: 0.03 }); m.userData.card.slot = 9602; g.add(m); }
  const s = flatDisc(K, r * 0.98, (P) => { P.gradient(P2.shade(soup, -0.08), P2.shade(soup, 0.08), 0.5); P.layer((c) => { for (let k = 0; k < 7; k++) D2.ell(c, Math.cos(k * 2.1) * r * 0.5, Math.sin(k * 2.1) * r * 0.5, 0.06, 0.05); }, '#f2c06a', { depth: 0.3 }); }, 'pot soup', { y: h - 0.05, thick: 0.01 });
  g.add(s);
  // the ladle: a long handle and a round bowl, on a pivot at the pot's centre (it stirs)
  const lp = pivot(g, 0, h - 0.05, 0, 'ladle pivot');
  const ladle = K.card([[[-0.04, 0.0], [0.04, 0.0], [0.05, 1.1], [0.0, 1.16], [-0.05, 1.1]], (P) => { P.gradient('#9a6a42', '#b8845a', 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 4 }); }], { parent: lp, x: r * 0.42, y: -0.25, rz: rad(-22), name: 'ladle', thick: 0.03 });
  // steam: three soft curls (cut cream paper), each on its own pivot; they rise and sway (pot.update(t))
  const steam = [0, 1, 2].map((i) => {
    const p = pivot(g, (i - 1) * r * 0.45, h + 0.2, 0.05 * i, `steam ${i}`);
    K.card([[...Array.from({ length: 9 }, (_, k) => [0.06 * Math.sin(k * 0.9) - 0.035, k * 0.08]), ...Array.from({ length: 9 }, (_, k) => [0.06 * Math.sin((8 - k) * 0.9) + 0.035, (8 - k) * 0.08])], (P) => { P.fill('#fbf6ec'); P.innerShade('#c8b8a0', { alpha: 0.2, blurPx: 4 }); }], { parent: p, name: `steam ${i}`, thick: 0.01, rim: 0.004, back: 'mirror' });
    return p;
  });
  g.userData = { ladle: lp, steam, soup: s };
  g.userData.update = (t, on = 1) => {
    steam.forEach((p, i) => { const ph = (t * 0.45 + i / 3) % 1; p.visible = on > 0.5; p.position.y = h + 0.15 + ph * 0.9; p.rotation.z = 0.3 * Math.sin(t * 1.3 + i * 2); p.rotation.y = t * 0.4 + i; });
  };
  return g;
}

/** A soup jug with a bail handle (the crane carries it in her beak and pours): a cross; .stream is the soup pouring. */
export function soupJug(K, { h = 0.5, col = '#d9a35a', soup = '#e7a64a' } = {}) {
  const g = new THREE.Group(); g.name = 'soup jug';
  const body = new THREE.Group(); body.position.y = -h - 0.2; g.add(body);           // the group's origin is the bail's top (in the beak)
  const outline = sym([[0, h], [0.14, h], [0.16, h * 0.86], [0.24, h * 0.55], [0.22, h * 0.2], [0.14, 0.0], [0, 0.0]]);
  const paint = (P) => { P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.08), 0.2); P.layer((c) => c.fillRect(-0.3, h * 0.45, 0.6, 0.06), '#5f86b0', { depth: 0.4 }); P.innerShade('#3a2010', { alpha: 0.22, blurPx: 5 }); };
  for (const [ry, nm] of [[0, 'jug front'], [PROFILE, 'jug side']]) { const m = K.card([outline, paint], { ry, name: nm, thick: 0.02 }); m.userData.card.slot = 9606; body.add(m); }
  const spout = K.card([[[0.12, h * 0.8], [0.34, h * 1.02], [0.36, h * 0.94], [0.16, h * 0.62]], (P) => P.fill(P2.shade(col, -0.05))], { name: 'jug spout', thick: 0.02 }); body.add(spout);
  const bail = K.card([[...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * i / 8; return [Math.cos(a) * 0.17, h + Math.sin(a) * 0.2]; }), ...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (8 - i) / 8; return [Math.cos(a) * 0.14, h + Math.sin(a) * 0.17]; })], (P) => P.fill('#6a5a50')], { name: 'jug bail', thick: 0.015, rim: 0.004 }); body.add(bail);
  // the soup pouring: a golden strip from the spout down (its length set per frame)
  const stream = K.card([[[-0.03, -1], [0.03, -1], [0.035, 0], [-0.035, 0]], (P) => { P.gradient(P2.shade(soup, -0.05), P2.shade(soup, 0.1), 0); }], { name: 'soup stream', thick: 0.01, rim: 0.003, back: 'mirror' });
  g.add(stream); stream.visible = false;
  g.userData = { body, stream, spout: [0.35, h * 0.98 - h - 0.2, 0] };
  return g;
}

/** The invitation: a small cream card with a red seal. */
export function letterCard(K, { w = 0.44, h = 0.3 } = {}) {
  return K.card([[[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], (P) => {
    P.fill('#fbf3e0');
    P.layer((c) => { c.beginPath(); c.moveTo(-w / 2, h); c.lineTo(0, h * 0.42); c.lineTo(w / 2, h); c.closePath(); c.fill(); }, '#efe2c4', { depth: 0.4 });
    P.layer((c) => D2.ell(c, 0, h * 0.45, 0.05, 0.05), '#d6463a', { depth: 0.4 });
    P.innerShade('#4a3a2a', { alpha: 0.12, blurPx: 4 });
  }], { name: 'letter', thick: 0.02 });
}

/** A wide bowl (the duck's): a low cross, water on top. */
export function wideBowl(K, { r = 0.7, h = 0.34, glaze = '#e8c46a', water = '#8fc0c8' } = {}) {
  const g = new THREE.Group(); g.name = 'wide bowl';
  const outline = sym([[0, h], [r, h], [r * 0.96, h * 0.5], [r * 0.7, 0.04], [0, 0]]);
  const paint = (P) => { P.gradient(P2.shade(glaze, -0.1), P2.shade(glaze, 0.06), 0.3); P.layer((c) => c.fillRect(-r, h * 0.55, r * 2, 0.07), '#c96c26', { depth: 0.4 }); P.innerShade('#4a3010', { alpha: 0.2, blurPx: 6 }); };
  for (const [ry, nm] of [[0, 'bowl front'], [PROFILE, 'bowl side']]) { const m = K.card([outline, paint], { ry, name: nm, thick: 0.03 }); m.userData.card.slot = 9603; g.add(m); }
  g.add(flatDisc(K, r * 0.97, (P) => { P.gradient(P2.shade(water, -0.05), P2.shade(water, 0.08), 0.5); P.draw((c) => { c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 0.025; c.beginPath(); c.arc(0, 0, r * 0.5, 0.3, 1.6); c.stroke(); }); }, 'bowl water', { y: h - 0.03, thick: 0.01 }));
  return g;
}

/** A big flower in a little pot (the butterfly's dish): a cross. */
export function potFlower(K, { h = 1.2, petal = '#f08a7a', eye = '#f6d06a', pot = '#c27a4e' } = {}) {
  const g = new THREE.Group(); g.name = 'flower';
  const [pts, paint] = K.piece((c, ink) => {
    c.fillStyle = ink('#6f8b40'); ribbon(c, [[0, 0.1], [0.04, h * 0.6], [0, h]], 0.08, 0.07);
    c.fillStyle = ink('#80994a'); P2.fillLeaf(c, 0.02, h * 0.45, 0.42, 0.5, 0.3); P2.fillLeaf(c, -0.02, h * 0.55, 0.38, 2.6, 0.3);
    c.fillStyle = ink(petal); for (let k = 0; k < 8; k++) P2.fillLeaf(c, 0, h, 0.3, k * Math.PI / 4, 0.42);
    c.fillStyle = ink(eye); D2.ell(c, 0, h, 0.1, 0.1);
    c.fillStyle = ink(pot); D2.poly(c, [[-0.24, 0.34], [0.24, 0.34], [0.18, 0.0], [-0.18, 0.0]]);
    c.fillStyle = ink(P2.shade(pot, 0.12)); D2.rect(c, -0.27, 0.28, 0.54, 0.08);
  }, 0.9, h + 0.4, 'flower', { layer: { depth: 0.6 } });
  for (const [ry, nm] of [[0, 'flower front'], [PROFILE, 'flower side']]) { const m = K.card([pts, paint], { ry, name: nm, thick: 0.025 }); m.userData.card.slot = 9604; g.add(m); }
  g.userData.top = h;
  return g;
}

/** A paper lantern: a round warm card that glows (its lit pane), on a string. */
export function lantern(K, H, { r = 0.32, col = '#f2a24a', band = '#d6463a' } = {}) {
  const g = new THREE.Group(); g.name = 'lantern';
  const [pts, paint0] = K.piece((c, ink) => {
    c.fillStyle = ink(col); D2.ell(c, 0, r + 0.06, r, r * 0.92);
    c.fillStyle = ink(band); D2.rect(c, -r * 0.5, 0.0, r, 0.14); D2.rect(c, -r * 0.5, r * 1.84 - 0.02, r, 0.14);
  }, r * 2.2, r * 2.1 + 0.1, 'lantern', { layer: { depth: 0.5 }, soft: 0.1 });
  const paint = (P) => { paint0(P); P.glow((c) => { c.fillStyle = '#ffd890'; D2.ell(c, 0, r + 0.06, r * 0.8, r * 0.74); }); P.draw((c) => { c.strokeStyle = 'rgba(160,80,30,0.45)'; c.lineWidth = 0.02; for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(0, r + 0.06, Math.abs(k) * r * 0.22 + 0.01, r * 0.9, 0, 0, 7); c.stroke(); } }); };
  for (const [ry, nm] of [[0, 'lantern front'], [PROFILE, 'lantern side']]) { const m = K.card([pts, paint], { ry, y: -r * 2.1, name: nm, thick: 0.02 }); m.userData.card.slot = 9605; g.add(m); }
  return g;
}

/** A table: a top (a flat card) on four posts (an open construction). */
export function table(K, { w = 3.2, d = 1.6, h = 1.0, wood = '#a8714a', cloth = null } = {}) {
  const g = new THREE.Group(); g.name = 'table';
  const top = K.card([[[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]], (P) => {
    P.gradient(P2.shade(wood, -0.06), P2.shade(wood, 0.06), 0.4);
    P.draw((c) => { c.strokeStyle = P2.rgba(P2.shade(wood, -0.25), 0.45); c.lineWidth = 0.02; for (let k = 1; k < 5; k++) { c.beginPath(); c.moveTo(-w / 2, -d / 2 + k * d / 5); c.lineTo(w / 2, -d / 2 + k * d / 5); c.stroke(); } });
    if (cloth) { P.layer((c) => c.fillRect(-w * 0.44, -d / 2 - 0.1, w * 0.88, d + 0.2), cloth, { depth: 0.5 }); P.layer((c) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) c.fillRect(-w * 0.44 + i * w * 0.11, -d / 2 - 0.1 + j * (d + 0.2) / 4, w * 0.11, (d + 0.2) / 4); }, P2.shade(cloth, -0.12), { depth: 0.2 }); }
    P.innerShade('#3a2010', { alpha: 0.18, blurPx: 6 });
  }], { rx: -Math.PI / 2, y: h, name: 'table top', back: false, thick: 0.08 });
  g.add(top);
  const leg = [[[-0.07, 0], [0.07, 0], [0.06, h - 0.04], [-0.06, h - 0.04]], (P) => { P.gradient(P2.shade(wood, -0.16), P2.shade(wood, -0.04), 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 4 }); }];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(K.card(leg, { x: sx * (w / 2 - 0.2), z: sz * (d / 2 - 0.16), name: 'table leg', thick: 0.06 }));
  const apron = K.card([[[-w / 2 + 0.1, h - 0.24], [w / 2 - 0.1, h - 0.24], [w / 2 - 0.1, h - 0.04], [-w / 2 + 0.1, h - 0.04]], (P) => { P.gradient(P2.shade(wood, -0.1), P2.shade(wood, 0.02), 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 4 }); }], { z: d / 2 - 0.04, name: 'table apron', thick: 0.04 });
  g.add(apron);
  g.userData.h = h + 0.04;
  // folded on its hinge (the table laid back on the page), the top turns into the legs' plane: it lies flat, never on edge
  g.userData.follow = (p) => { const k = Math.min(1, Math.max(0, p)); top.rotation.x = -Math.PI / 2 * k; top.position.z = 0; };
  g.userData.follow(1);
  return g;
}

/** The duck: a small paper model (a T body, a head with a bill as a cross, orange feet); faces 'happy' / 'quack'. */
export function buildDuck(H, { scale = 1.4, col = INK.duck, lit = INK.duckLit, deep = INK.duckDeep, bill = INK.bill } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 200, edge: 0.008, edgeColor: '#fff0b0', depth: 0.3, shade: '#5a4012' });
  const root = new THREE.Group(); root.name = 'duck';
  const g = new THREE.Group(); g.scale.setScalar(scale); root.add(g);
  const hop = pivot(g, 0, 0, 0), tilt = pivot(hop, 0, 0.06, 0);
  const fill = (c, k = 0.05) => (P) => { P.gradient(P2.shade(c, -k), P2.shade(c, k), 0); P.innerShade('#5a4012', { alpha: 0.18, blurPx: 6 }); };
  K.card(K.piece((c, ink) => { c.fillStyle = ink(col); blob(c, sym([[0, 0.5], [0.16, 0.46], [0.24, 0.32], [0.24, 0.14], [0.14, 0.02], [0, 0.0]])); c.fillStyle = ink(lit); blob(c, sym([[0, 0.42], [0.1, 0.36], [0.12, 0.2], [0, 0.12]])); }, 0.56, 0.54, 'duck body', { layer: { depth: 0.8 } }), { parent: tilt, z: 0.06, name: 'duck body', back: fill(deep) });
  K.card([[[0.0, 0.0], [0.04, 0.3], [0.0, 0.46], [-0.16, 0.42], [-0.3, 0.3], [-0.46, 0.34], [-0.4, 0.14], [-0.2, 0.0]], (P) => { fill(col)(P); P.layer((c) => blob(c, [[-0.1, 0.32], [-0.3, 0.26], [-0.34, 0.16], [-0.12, 0.18]]), deep, { depth: 0.7 }); }], { parent: tilt, z: 0.06 - 0.03, ry: PROFILE, name: 'duck side' }).userData.card.slot = 9701;
  const wings = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.22, 0.36, 0.1); K.card(K.piece((c, ink) => { c.translate(0, 0.26); c.fillStyle = ink(deep); blob(c, [[0, 0], [0.06, -0.06], [0.05, -0.2], [0, -0.24], [-0.04, -0.12]]); c.translate(0, -0.26); }, 0.16, 0.28, 'duck wing', { layer: { depth: 0.6 } }), { parent: p, y: -0.26, ry: sd * rad(26), name: 'duck wing' }); return p; });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.09, 0.015, 0.04); K.card(K.piece((c, ink) => { c.fillStyle = ink(bill); blob(c, [[0, 0], [0.09, 0.14], [0.0, 0.18], [-0.09, 0.14]]); }, 0.22, 0.2, 'duck foot', { layer: { depth: 0.4 } }), { parent: p, rx: Math.PI / 2, name: 'duck foot', back: false, rim: 0.005 }); return p; });
  const neck = pivot(tilt, 0, 0.46, 0.04), head = pivot(neck, 0, 0, 0);
  const faces = {}, FN = ['happy', 'quack'];
  const face = K.faces(FN, (n) => K.piece((c, ink) => {
    c.translate(0, 0.02);
    c.fillStyle = ink(col); D2.ell(c, 0, 0.17, 0.17, 0.17);
    c.fillStyle = ink(INK.pink, 'print'); D2.ell(c, -0.11, 0.1, 0.03, 0.02); D2.ell(c, 0.11, 0.1, 0.03, 0.02);
    for (const sx of [-1, 1]) { if (n === 'happy') line(c, ink, INK.eye, 0.016, [[sx * 0.07 - 0.03, 0.18], [sx * 0.07, 0.21], [sx * 0.07 + 0.03, 0.18]]); else { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, sx * 0.07, 0.19, 0.024, 0.028); } }
    c.translate(0, -0.02);
  }, 0.38, 0.38, `duck face ${n}`, { layer: { depth: 0.6 } }), { parent: head, z: 0.08, y: -0.02, name: 'duck face', back: fill(deep) });
  const billF = K.faces(FN, (n) => K.piece((c, ink) => { c.fillStyle = ink(bill); blob(c, sym([[0, 0.1], [0.08, 0.09], [0.1, 0.05], [0.07, 0.02], [0, 0.015]])); if (n === 'quack') { c.fillStyle = ink(INK.billDeep); blob(c, sym([[0, 0.0], [0.07, 0.0], [0.06, -0.05], [0, -0.06]]).map(([x, y]) => [x, y + 0.06])); } }, 0.24, 0.14, `duck bill ${n}`, { layer: { depth: 0.5 } }), { parent: head, z: 0.14, y: 0.04, name: 'duck bill', back: fill(INK.billDeep) });
  const duck = {
    group: root, hop, tilt, head, wings, feet, face, billF,
    setFace(n, open = false) { face.show(n === 'quack' || open ? 'quack' : 'happy'); billF.show(open || n === 'quack' ? 'quack' : 'happy'); },
    pose(p = {}) { hop.position.y = p.y ?? 0; tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0)); neck.rotation.set(rad(p.headPitch ?? 0), rad(p.headYaw ?? 0), 0); wings.forEach((w, i) => { const sd = i ? 1 : -1; w.rotation.z = sd * rad(p.flap ?? 0); }); feet.forEach((f, i) => { f.position.z = 0.04 + (i ? 1 : -1) * 0.05 * (p.step ?? 0); }); },
    headPoint(out = new THREE.Vector3()) { root.updateMatrixWorld(true); return head.localToWorld(out.set(0, 0.17, 0.1)); },
  };
  duck.setFace('happy'); duck.pose({});
  return duck;
}

/** The butterfly: a body and two wings on hinges (they flap). */
export function buildButterfly(H, { size = 0.5, col = INK.fly, deep = INK.flyDeep, spot = INK.flySpot } = {}) {
  const K = actorKit(H, { T: 0.012, ppu: 220, edge: 0.006, edgeColor: '#e6dcf4', depth: 0.3, shade: '#3a2a4a' });
  const g = new THREE.Group(); g.name = 'butterfly';
  const body = pivot(g, 0, 0, 0);
  K.card([[[-0.03, -0.18], [0.03, -0.18], [0.035, 0.16], [0, 0.2], [-0.035, 0.16]].map(([x, y]) => [x * size * 2, y * size * 2]), (P) => P.fill('#3a2a3a')], { parent: body, rx: -Math.PI / 2, name: 'butterfly body', back: false, rim: 0.004 });
  const wing = K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, [[0, 0.02], [0.22, 0.26], [0.42, 0.3], [0.46, 0.12], [0.3, -0.02], [0.4, -0.16], [0.3, -0.3], [0.12, -0.22], [0, -0.06]].map(([x, y]) => [x * size * 2, y * size * 2 + size * 0.7]));
    c.fillStyle = ink(deep); D2.ell(c, 0.3 * size * 2, 0.16 * size * 2 + size * 0.7, 0.06 * size * 2, 0.05 * size * 2);
    c.fillStyle = ink(spot); D2.ell(c, 0.24 * size * 2, -0.16 * size * 2 + size * 0.7, 0.05 * size * 2, 0.05 * size * 2);
  }, size * 1.0, size * 1.45, 'butterfly wing', { layer: { depth: 0.5 } });
  const wings = [-1, 1].map((sd) => { const p = pivot(body, 0, 0, 0); const m = K.card(wing, { parent: p, rx: -Math.PI / 2, x: sd * size * 0.5, z: size * 0.0, name: 'butterfly wing', back: 'mirror', rim: 0.004 }); if (sd < 0) m.scale.x = -1; m.position.x = sd * size * 0.5 - sd * 0.0; return p; });
  // each wing card's own origin is its middle: shift so it hinges at the body
  wings.forEach((p, i) => { const sd = i ? 1 : -1; p.children[0].position.x = sd * size * 0.5; });
  const fly = { group: g, body, wings, flap(a) { wings[0].rotation.z = -rad(a); wings[1].rotation.z = rad(a); } };
  fly.flap(20);
  return fly;
}
