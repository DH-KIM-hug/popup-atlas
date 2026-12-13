// 빨간 모자 / props: the basket (bread, milk and an apple go in one by one), the bouquet (it grows flower by flower),
// granny's quilt, and the tea things on the table. Each is a function with options; cards printed in code.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, ribbon, D2 } from '../../lib/actor.js';
import { paperKit, facet, pivot } from '../../cast/paper.js';
import { garment } from '../../cast/parts.js';

const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.16, blurPx: 6 }); };

/** basket({ wicker, cloth, scale }): { group, items: { bread, milk, apple } } (the group's origin at the handle's top: hang it on a hand).
 *  A small folded model, a basket from every side: an open tub of wicker with a cloth folded over its rim, a strip bent
 *  over it for a handle, and the things in it little rolled sheets of their own. */
export function buildBasket(H, { wicker = '#c99a5a', cloth = '#e86a5a', scale = 1 } = {}) {
  const K = paperKit(H, { T: 0.024, ppu: 240, seed: 7300 }), g = new THREE.Group(), V = (x, y, z) => new THREE.Vector3(x, y, z); g.name = 'basket';
  const y0 = -0.55, y1 = -0.36, weave = P2.shade(wicker, -0.14), deep = P2.shade(wicker, -0.28);
  const tub = K.tube('basket', [[y0, 0.19, 0.125, 0.055], [y0 + 0.045, 0.23, 0.15, 0.07], [y1, 0.3, 0.2, 0.09]], { parent: g, capBottom: true, tint: wicker, inside: deep,
    paint: garment({ color: wicker, cap: weave, stripes: { color: weave, gap: 0.055, w: 0.018 }, yoke: { y: y1 - 0.05, color: cloth, scallop: 0.07 } }) });
  // the handle: one strip bent over the tub (five facets), its feet inside the rim
  const hz = 0.03, arch = [[-0.268, y1 - 0.04], [-0.25, -0.13], [-0.12, 0.014], [0.12, 0.014], [0.25, -0.13], [0.268, y1 - 0.04]];
  const handle = K.sheet('basket handle', arch.slice(1).map((q, i) => { const p = arch[i]; return facet([V(p[0], p[1], hz), V(q[0], q[1], hz), V(q[0], q[1], -hz), V(p[0], p[1], -hz)], { cut: [true, i === arch.length - 2, true, i === 0] }); }),
    { parent: g, tint: wicker, inside: weave, thick: 0.02, paint: (P, S) => { S.fill(P, wicker); S.print(P, (c) => { c.fillStyle = weave; for (let x = 0.02; x < 0.6; x += 0.05) c.fillRect(x, -9, 0.014, 18); }); } });
  K.glue(K.slot(), tub, handle);
  g.scale.setScalar(scale);
  const put = (m) => { m.visible = false; return m; }, ring = (y, r, k = 0.42) => [y, r, r, r * k];
  const items = {
    bread: put(K.tube('bread', [ring(0, 0.03), ring(0.035, 0.056), ring(0.2, 0.056), ring(0.245, 0.03)], { parent: g, x: -0.14, y: y1 - 0.11, z: 0.03, rz: 0.4, capTop: true, capBottom: true, tint: '#d9a050',
      paint: garment({ color: '#d9a050', cap: '#d9a050', stripes: { color: '#b07830', gap: 0.05, w: 0.013 } }) })),
    milk: put(K.tube('milk', [ring(0, 0.046), ring(0.15, 0.046), ring(0.2, 0.024), ring(0.26, 0.024)], { parent: g, x: 0.03, y: y1 - 0.13, z: -0.04, capTop: true, capBottom: true, tint: '#fbf8f0',
      paint: garment({ color: '#fbf8f0', cap: '#6f8fd0', blocks: [[-9, '#fbf8f0'], [0.05, '#6f8fd0'], [0.105, '#fbf8f0'], [0.235, '#6f8fd0']] }) })),
    apple: put(K.tube('apple', [ring(0, 0.03), ring(0.04, 0.072), ring(0.105, 0.076), ring(0.145, 0.04)], { parent: g, x: 0.165, y: y1 - 0.07, z: 0.035, capTop: true, tint: '#d94a3c', paint: (P, S) => S.fill(P, '#d94a3c') })),
  };
  K.card(K.piece((c, ink) => { c.fillStyle = ink('#6f9a4a'); P2.fillLeaf(c, 0, 0.005, 0.075, 0.5, 0.42); }, 0.14, 0.1, 'apple leaf', { layer: { depth: 0.15 }, soft: 0 }), { parent: items.apple, x: 0.01, y: 0.14, ry: 0.6, thick: 0.014, name: 'apple leaf', tint: '#6f9a4a', rim: 0.003 });
  return { group: g, items };
}

/** bouquet({ cols }): { group, show(n) } n flowers (0..5) in a little bunch (origin at the hand). Each flower is a cut card
 *  of its own, turned round the bunch and leaning out of it: a bunch from every side, never one flat fan. */
export function buildBouquet(H, { cols = ['#d94a3c', '#f0c44e', '#6f8fd0', '#ef9fb0', '#d94a3c'] } = {}) {
  const K = paperKit(H, { T: 0.02, ppu: 260, seed: 7400 }), g = new THREE.Group(); g.name = 'bouquet';
  const cards = cols.map((col, i) => {
    const h = 0.27 + (i % 2) * 0.05 + (i === 2 ? 0.03 : 0), p = pivot(g, 0, -0.05, 0, `flower ${i}`); p.rotation.y = (180 + i * 35) * Math.PI / 180;      // a fan that opens away from the arm that holds it (the left hand)
    const m = K.card(K.piece((c, ink) => {
      c.fillStyle = ink('#5f8a40'); ribbon(c, [[0, 0], [0.012, h * 0.5], [0, h]], 0.024, 0.018); P2.fillLeaf(c, 0.004, h * 0.42, 0.07, 0.5, 0.4);
      c.fillStyle = ink(col); for (let k = 0; k < 5; k++) D2.ell(c, 0.052 * Math.sin(k * 1.2566), h + 0.052 * Math.cos(k * 1.2566), 0.042, 0.042);      // five round petals: a flower at a glance
      c.fillStyle = ink('#f6d860', 'print'); D2.ell(c, 0, h, 0.03, 0.03);
    }, 0.26, h + 0.11, `bouquet ${i}`, { layer: { depth: 0.25 }, soft: 0.05 }), { parent: p, rz: -(0.2 + 0.05 * (i % 2)), name: `bouquet ${i}`, tint: col });
    m.visible = false; return m;
  });
  return { group: g, show(n) { cards.forEach((m, i) => { m.visible = i < Math.round(n); }); } };
}

/** quilt({ w, h, col }): a quilt card standing across the bed (the tale raises it to the sleeper's nose). */
export function buildQuilt(H, { w = 2.7, h = 0.95, col = '#e88f8a' } = {}) {
  const K = actorKit(H, { T: 0.04, ppu: 120, edge: 0.012, edgeColor: '#f6c0b8', depth: 0.5 });
  const g = new THREE.Group(); g.name = 'quilt';
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, [[-w / 2, 0], [-w / 2, h * 0.9], [-w * 0.3, h], [0, h * 0.96], [w * 0.3, h], [w / 2, h * 0.9], [w / 2, 0]], 0.3);
    c.fillStyle = ink('#fbf3e6'); D2.rect(c, -w / 2, h * 0.8, w, h * 0.14, 0.05);
    c.fillStyle = ink(P2.shade(col, -0.12), 'print'); for (let x = -w / 2 + 0.45; x < w / 2; x += 0.45) for (let y = 0.2; y < h * 0.75; y += 0.45) D2.ell(c, x, y, 0.06, 0.06);
  }, w + 0.2, h + 0.1, 'quilt', { layer: { depth: 0.6 } }), { parent: g, name: 'quilt', back: flat(P2.shade(col, -0.1)) });
  return { group: g };
}

/** teaSet(): cups, a teapot and the three treats on the table: { group, cups, treats: { bread, milk, apple } } */
export function buildTea(H) {
  const K = actorKit(H, { T: 0.02, ppu: 200, edge: 0.008, edgeColor: '#f6ecd8', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'tea';
  const cup = (col) => K.piece((c, ink) => { c.fillStyle = ink(col); blob(c, [[-0.12, 0.2], [-0.1, 0.04], [0, 0], [0.1, 0.04], [0.12, 0.2]], 0.5); c.strokeStyle = ink(col); c.lineWidth = 0.03; c.beginPath(); c.arc(0.14, 0.12, 0.05, -1.4, 1.4); c.stroke(); c.fillStyle = ink('#fbf3e6', 'print'); D2.ell(c, -0.02, 0.12, 0.04, 0.03); }, 0.36, 0.24, 'cup', { layer: { depth: 0.5 }, soft: 0.1 });
  const cups = [['#6f8fd0', -0.8, 0.5], ['#ef9fb0', 0.0, 0.9], ['#f0c44e', 0.8, 0.5]].map(([col, x, z]) => K.card(cup(col), { x, z, parent: g, name: 'cup', back: flat(col) }));
  K.card(K.piece((c, ink) => { c.fillStyle = ink('#f4f0e8'); blob(c, [[-0.26, 0.05], [-0.3, 0.25], [-0.18, 0.42], [0.18, 0.42], [0.3, 0.25], [0.26, 0.05]]); c.fillStyle = ink('#f4f0e8'); ribbon(c, [[0.28, 0.25], [0.42, 0.36], [0.5, 0.44]], 0.06, 0.04); c.fillStyle = ink('#d94a3c', 'print'); D2.ell(c, 0, 0.24, 0.08, 0.08); c.fillStyle = ink('#f4f0e8'); D2.ell(c, 0, 0.46, 0.06, 0.05); }, 1.1, 0.56, 'teapot', { layer: { depth: 0.5 } }), { x: 0.9, z: -0.7, parent: g, name: 'teapot', back: flat('#e8e0d4') });
  const treat = (draw, nm, x, z) => { const m = K.card(K.piece(draw, 0.36, 0.3, nm, { layer: { depth: 0.5 }, soft: 0.1 }), { x, z, parent: g, name: nm, back: flat('#d8c8a8') }); m.visible = false; return m; };
  const treats = {
    bread: treat((c, ink) => { c.fillStyle = ink('#d9a050'); blob(c, [[-0.14, 0], [-0.15, 0.09], [-0.07, 0.16], [0.08, 0.16], [0.15, 0.09], [0.14, 0]]); }, 'bread', -1.05, 0.15),
    milk: treat((c, ink) => { c.fillStyle = ink('#fbf8f0'); blob(c, [[-0.06, 0], [-0.06, 0.17], [-0.035, 0.24], [0.035, 0.24], [0.06, 0.17], [0.06, 0]], 0.3); c.fillStyle = ink('#6f8fd0', 'print'); D2.rect(c, -0.06, 0.06, 0.12, 0.05); }, 'milk', -0.25, 0.95),
    apple: treat((c, ink) => { c.fillStyle = ink('#d94a3c'); D2.ell(c, 0, 0.09, 0.09, 0.085); c.fillStyle = ink('#6f9a4a'); P2.fillLeaf(c, 0.02, 0.18, 0.06, 0.6, 0.4); }, 'apple', 1.05, 0.15),
  };
  return { group: g, cups, treats };
}

/** stool({ h, r, top }): a stump stool for the tea table: one rolled sheet (bark outside, the sawn top with its rings). -> { group } */
export function buildStool(H, { h = 0.6, r = 0.26, top = 0.8, bark = '#9a6a42', wood = '#ecd3a0', seed = 7100 } = {}) {
  const K = paperKit(H, { T: 0.03, ppu: 200, seed }), g = new THREE.Group(), rt = r * top; g.name = 'stool';
  K.tube('stool', [[0, r * 1.12, r * 1.12, r * 0.47], [h * 0.14, r, r, r * 0.42], [h * 0.8, rt, rt, rt * 0.42], [h, rt * 0.97, rt * 0.97, rt * 0.41]], { parent: g, capTop: true, tint: bark, paint: (P, S) => {
    S.fill(P, (f) => (f.kind === 'cap' ? wood : bark));
    S.print(P, (c, f) => {
      if (f.kind === 'cap') { c.strokeStyle = P2.shade(wood, -0.22); c.lineWidth = 0.008; for (const k of [0.3, 0.55, 0.8]) { c.beginPath(); c.ellipse(0, 0, rt * k, rt * k, 0, 0, 7); c.stroke(); } return; }
      c.strokeStyle = P2.shade(bark, -0.2); c.lineWidth = 0.012; c.lineCap = 'round'; c.globalAlpha = 0.6;
      for (const x of [-0.5, 0.35]) { c.beginPath(); c.moveTo(x * f.hw, f.L * 0.15); c.lineTo(x * f.hw * 0.9, f.L * 0.8); c.stroke(); }
    });
  } });
  return { group: g };
}
