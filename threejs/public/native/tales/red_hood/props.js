// 빨간 모자 / props: the basket (bread, milk and an apple go in one by one), the bouquet (it grows flower by flower),
// granny's quilt, and the tea things on the table. Each is a function with options; cards printed in code.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, ribbon, D2 } from '../../lib/actor.js';

const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.16, blurPx: 6 }); };

/** basket({ wicker }): { group, items: { bread, milk, apple } } (the group's origin at the handle's top: hang it on a hand). */
export function buildBasket(H, { wicker = '#c99a5a', cloth = '#e86a5a' } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 260, edge: 0.008, edgeColor: '#e8cfa0', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'basket';
  const body = K.piece((c, ink) => {
    c.fillStyle = ink(wicker); blob(c, [[-0.3, 0.26], [-0.26, 0.06], [-0.16, 0], [0.16, 0], [0.26, 0.06], [0.3, 0.26]], 0.4);
    c.fillStyle = ink(P2.shade(wicker, -0.14), 'print'); for (let y = 0.05; y < 0.25; y += 0.06) D2.rect(c, -0.27, y, 0.54, 0.018);
    c.fillStyle = ink(cloth); blob(c, [[-0.31, 0.27], [-0.2, 0.31], [0, 0.3], [0.2, 0.31], [0.31, 0.27], [0.2, 0.23], [-0.2, 0.23]]);
  }, 0.7, 0.36, 'basket', { layer: { depth: 0.6 } });
  K.card(body, { y: -0.62, z: 0.02, parent: g, name: 'basket', back: flat(P2.shade(wicker, -0.1)) });
  K.card([[[-0.3, 0], [-0.26, 0.26], [-0.12, 0.4], [0.12, 0.4], [0.26, 0.26], [0.3, 0], [0.24, 0], [0.2, 0.22], [0.1, 0.33], [-0.1, 0.33], [-0.2, 0.22], [-0.24, 0]], flat(wicker)], { y: -0.36, z: 0.0, parent: g, name: 'basket handle', rim: 0.004 });
  const item = (draw, w, h, nm, x) => { const m = K.card(K.piece(draw, w, h, nm, { layer: { depth: 0.5 }, soft: 0.1 }), { x, y: -0.4, z: 0.005, parent: g, name: nm, back: flat('#d8c8a8') }); m.visible = false; return m; };
  const items = {
    bread: item((c, ink) => { c.fillStyle = ink('#d9a050'); blob(c, [[-0.13, 0], [-0.14, 0.08], [-0.06, 0.15], [0.08, 0.15], [0.14, 0.08], [0.13, 0]]); c.fillStyle = ink('#b07830', 'print'); for (const x of [-0.06, 0, 0.06]) D2.rect(c, x - 0.01, 0.06, 0.02, 0.07); }, 0.32, 0.2, 'bread', -0.13),
    milk: item((c, ink) => { c.fillStyle = ink('#fbf8f0'); blob(c, [[-0.05, 0], [-0.05, 0.16], [-0.03, 0.22], [-0.03, 0.27], [0.03, 0.27], [0.03, 0.22], [0.05, 0.16], [0.05, 0]], 0.3); c.fillStyle = ink('#6f8fd0', 'print'); D2.rect(c, -0.05, 0.06, 0.1, 0.05); }, 0.14, 0.3, 'milk', 0.03),
    apple: item((c, ink) => { c.fillStyle = ink('#d94a3c'); D2.ell(c, 0, 0.08, 0.08, 0.075); c.fillStyle = ink('#6f9a4a'); P2.fillLeaf(c, 0.02, 0.16, 0.06, 0.6, 0.4); }, 0.2, 0.22, 'apple', 0.16),
  };
  return { group: g, items };
}

/** bouquet({ cols }): { group, show(n) } n flowers (0..5) in a little bunch (origin at the hand). */
export function buildBouquet(H, { cols = ['#d94a3c', '#f0c44e', '#6f8fd0', '#ef9fb0', '#d94a3c'] } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 260, edge: 0.008, edgeColor: '#dfe8b0', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'bouquet';
  const cards = [];
  for (let n = 1; n <= 5; n++) {
    const F = cols.slice(0, n).map((col, i) => ({ col, x: (i - (n - 1) / 2) * 0.08 + (i % 2 ? 0.02 : -0.02), y: 0.28 + (i % 2) * 0.06 }));
    const m = K.card(K.piece((c, ink) => {
      for (const f of F) { c.fillStyle = ink('#5f8a40'); ribbon(c, [[0, 0], [f.x, f.y]], 0.025, 0.02); }
      for (const f of F) { c.fillStyle = ink(f.col); for (let k = 0; k < 5; k++) P2.fillLeaf(c, f.x, f.y, 0.06, k * 1.256, 0.45); c.fillStyle = ink('#f6d860'); D2.ell(c, f.x, f.y, 0.022, 0.022); }
    }, 0.5, 0.42, `bouquet ${n}`, { layer: { depth: 0.5 }, soft: 0.1 }), { y: -0.05, z: 0.03, parent: g, name: `bouquet ${n}`, back: flat('#5f8a40') });
    m.visible = false; cards.push(m);
  }
  return { group: g, show(n) { cards.forEach((m, i) => { m.visible = i === Math.round(n) - 1; }); } };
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
