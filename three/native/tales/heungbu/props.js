// 흥부와 놀부 / the props: the swallows and their nest, the gourds, the saw, what comes out of the gourds (rice,
// treasure, mud), the rice paddle, a dinner table. Each is a function with options (a small paper model: cards, T
// pairs, pivots), so it can move into a shared library. The staging places and shows them by time.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

export function buildProps(H, world) {
  const K = actorKit(H, { T: 0.03, ppu: 180, edge: 0.01, edgeColor: '#e8dcc0', depth: 0.4, shade: '#3a2414' });
  const part = (draw, w, h, y0, name, opts = {}) => K.piece((c, ink) => { c.translate(0, -y0); draw(c, ink); }, w, h, name, { layer: { depth: 0.8 }, ...opts });
  const cloth = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2414', { alpha: 0.18, blurPx: 6 }); };
  const add = (g) => { H.scene.add(g); g.visible = false; return g; };

  /** A swallow, flying toward +z: a top card (body, forked tail) lying flat, a head card upright on it, wings on pivots. */
  const swallow = ({ s = 1, back = '#2c3a5c', belly = '#f6f0e2', throat = '#c84a3a' } = {}) => {
    const g = new THREE.Group(), body = pivot(g, 0, 0, 0, 'swallow body'); g.scale.setScalar(s);
    const top = part((c, ink) => { c.fillStyle = ink(back); blob(c, [[0, 0.32], [0.07, 0.2], [0.07, -0.05], [0.03, -0.2], [0.14, -0.5], [0.02, -0.3], [-0.02, -0.3], [-0.14, -0.5], [-0.03, -0.2], [-0.07, -0.05], [-0.07, 0.2]]); c.fillStyle = ink(throat, 'print'); D2.ell(c, 0, 0.25, 0.04, 0.03); }, 0.34, 0.86, -0.52, 'swallow top');
    K.card(top, { parent: body, y: 0, rx: -Math.PI / 2, name: 'swallow top', back: (P) => { P.fill(belly); } });
    const headP = part((c, ink) => { c.fillStyle = ink(back); D2.ell(c, 0, 0.07, 0.07, 0.065); c.fillStyle = ink(throat); D2.ell(c, 0, 0.03, 0.05, 0.035); c.fillStyle = ink(belly); D2.ell(c, 0, -0.0, 0.05, 0.02); c.fillStyle = ink('#111', 'print'); D2.ell(c, -0.03, 0.09, 0.012, 0.012); D2.ell(c, 0.03, 0.09, 0.012, 0.012); }, 0.18, 0.18, -0.03, 'swallow head');
    K.card(headP, { parent: body, y: -0.03, z: 0.26, name: 'swallow head', back: cloth(back) });
    const wing = (sd) => { const p = pivot(body, sd * 0.06, 0.005, 0.05, 'swallow wing'); const wp = part((c, ink) => { c.fillStyle = ink(back); blob(c, [[0, 0.06], [0.2, 0.1], [0.45, 0.02], [0.6, -0.14], [0.32, -0.06], [0, -0.06]]); c.fillStyle = ink('#4a5a80', 'print'); D2.rect(c, 0.05, -0.02, 0.3, 0.02); }, 1.3, 0.3, -0.16, 'swallow wing'); const m = K.card(wp, { parent: p, y: 0, rx: -Math.PI / 2, name: 'swallow wing', back: (P) => P.fill('#3a4868') }); if (sd < 0) m.scale.x = -1; return p; };
    const wings = [wing(-1), wing(1)];
    return { group: g, flap(a) { wings[0].rotation.z = -rad(a); wings[1].rotation.z = rad(a); } };
  };
  /** A chick: a round body card, a big beak (open / shut). */
  const chick = ({ s = 1 } = {}) => {
    const g = new THREE.Group(); g.scale.setScalar(s);
    const bp = part((c, ink) => { c.fillStyle = ink('#5b6788'); D2.ell(c, 0, 0.16, 0.13, 0.15); c.fillStyle = ink('#efe6d4'); D2.ell(c, 0, 0.1, 0.08, 0.08); c.fillStyle = ink('#111', 'print'); D2.ell(c, -0.05, 0.22, 0.016, 0.018); D2.ell(c, 0.05, 0.22, 0.016, 0.018); }, 0.3, 0.34, 0.0, 'chick');
    K.card(bp, { parent: g, name: 'chick', back: cloth('#5b6788') });
    const beak = K.faces(['shut', 'open'], (k) => part((c, ink) => { c.fillStyle = ink('#f2c440'); if (k === 'open') { blob(c, [[-0.07, 0.17], [0, 0.26], [0.07, 0.17], [0.06, 0.15], [0, 0.07], [-0.06, 0.15]]); c.fillStyle = ink('#d8504a', 'print'); D2.ell(c, 0, 0.16, 0.035, 0.02); } else blob(c, [[-0.05, 0.17], [0, 0.12], [0.05, 0.17], [0, 0.19]]); }, 0.2, 0.22, 0.05, 'chick beak'), { parent: g, z: 0.03, y: 0.05, name: 'chick beak', back: false });
    const band = K.card(part((c, ink) => { c.fillStyle = ink('#fbf8f0'); D2.rect(c, -0.08, 0.02, 0.07, 0.05); }, 0.2, 0.1, 0.0, 'bandage'), { parent: g, z: 0.03, name: 'bandage', back: false }); band.visible = false;
    return { group: g, beak, band };
  };
  /** The nest: a mud cup under the eaves (front card + its profile), chicks in it. */
  const nest = () => {
    const g = new THREE.Group();
    const np = part((c, ink) => { c.fillStyle = ink('#8a6a48'); blob(c, [[-0.42, 0.18], [-0.36, -0.08], [-0.18, -0.2], [0.18, -0.2], [0.36, -0.08], [0.42, 0.18]]); c.fillStyle = ink('#6e5236', 'print'); for (let i = 0; i < 9; i++) D2.ell(c, -0.32 + i * 0.08, -0.05 + (i % 2) * 0.06, 0.05, 0.025); }, 0.92, 0.46, -0.24, 'nest');
    K.card(np, { parent: g, z: 0.12, name: 'nest', back: cloth('#6e5236') });
    K.card([[[0.0, -0.2], [0.0, 0.18], [-0.24, 0.18], [-0.2, -0.02]], cloth('#7a5a3c')], { parent: g, ry: PROFILE, z: 0.05, name: 'nest side' });
    return g;
  };
  /** A gourd (bak): two crossed round cards (it reads round), a stem; or two halves that part. */
  const gourd = ({ r = 0.75 } = {}) => {
    const g = new THREE.Group(), body = pivot(g, 0, 0, 0, 'gourd');
    const gp = (half = 0) => part((c, ink) => {
      c.fillStyle = ink('#e3ebc4'); if (half) blob(c, half < 0 ? [[0, 0], [-r * 0.7, 0.05], [-r, r * 0.6], [-r * 0.85, r * 1.4], [0, r * 1.8]] : [[0, 0], [r * 0.7, 0.05], [r, r * 0.6], [r * 0.85, r * 1.4], [0, r * 1.8]]); else blob(c, [[0, 0], [r * 0.75, 0.06], [r, r * 0.6], [r * 0.82, r * 1.4], [0.06, r * 1.82], [-r * 0.82, r * 1.4], [-r, r * 0.6], [-r * 0.75, 0.06]]);
      c.fillStyle = ink('#cfdca4', 'print'); for (const x of [-0.55, -0.2, 0.2, 0.55]) if (!half || x * half > 0) D2.ell(c, x * r, r * 0.9, r * 0.06, r * 0.75);
      if (!half) { c.fillStyle = ink('#6f8a40'); ribbon(c, [[0.04, r * 1.7], [0.12, r * 2.0]], 0.08, 0.06); c.fillStyle = ink('#7da84e'); P2.fillLeaf(c, r * 0.1, r * 1.92, r * 0.6, 0.4, 0.42); }
      if (half) { c.fillStyle = ink('#f8f4e4', 'print'); D2.rect(c, half < 0 ? -0.06 : 0, 0.05, 0.06, r * 1.7); }
    }, r * 2.4, r * 2.3, -0.02, 'gourd');
    const whole = new THREE.Group(); body.add(whole);
    K.card(gp(0), { parent: whole, y: -0.02, name: 'gourd', back: cloth('#d6e0b0') });
    K.card(gp(0), { parent: whole, y: -0.02, ry: PROFILE, name: 'gourd x', back: cloth('#d6e0b0') }).position.x = 0.0;
    const halves = [-1, 1].map((sd) => { const p = pivot(body, 0, 0, 0, 'gourd half'); K.card(gp(sd), { parent: p, y: -0.02, name: 'gourd half', back: (P) => P.fill('#f6f1dc') }); p.visible = false; return p; });
    whole.children[1].userData.card && (whole.children[1].userData.card.slot = 9700);
    whole.children[0].userData.card && (whole.children[0].userData.card.slot = 9700);
    return { group: g, body, whole, halves, open(k) { const on = k > 0; whole.visible = !on; for (let i = 0; i < 2; i++) { const sd = i ? 1 : -1; halves[i].visible = on; halves[i].rotation.z = -sd * rad(34) * k; halves[i].position.x = sd * 0.32 * k; } } };
  };
  /** A two-man saw: a long blade with teeth, a handle at each end. */
  const saw = ({ L = 2.4 } = {}) => {
    const g = new THREE.Group();
    const sp = part((c, ink) => { c.fillStyle = ink('#b8bcc0'); blob(c, [[-L / 2, 0.0], [L / 2, 0.0], [L / 2, 0.16], [-L / 2, 0.16]], 0.2); c.fillStyle = ink('#8a8e92', 'print'); for (let x = -L / 2 + 0.05; x < L / 2; x += 0.08) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 0.04, 0.05); c.lineTo(x + 0.08, 0); c.fill(); } c.fillStyle = ink('#8a5a34'); D2.rect(c, -L / 2 - 0.08, -0.1, 0.1, 0.38); D2.rect(c, L / 2 - 0.02, -0.1, 0.1, 0.38); }, L + 0.4, 0.5, -0.12, 'saw');
    K.card(sp, { parent: g, y: -0.12, name: 'saw', back: cloth('#a8acb0') });
    return g;
  };
  /** A heap (rice, treasure, mud): one card of a mound with what it is printed on it, on a pivot so it can rise. */
  const heap = ({ w = 1.6, h = 0.9, kind = 'rice' } = {}) => {
    const g = new THREE.Group(), p = pivot(g, 0, 0, 0, `${kind} heap`);
    const col = { rice: '#fbf8ee', gold: '#e8b83a', mud: '#7a5a36' }[kind];
    const hp = part((c, ink) => {
      c.fillStyle = ink(col); blob(c, [[-w / 2, 0], [-w * 0.38, h * 0.5], [-w * 0.12, h * 0.95], [w * 0.15, h], [w * 0.4, h * 0.55], [w / 2, 0]]);
      if (kind === 'rice') { c.fillStyle = ink('#e6dcc4', 'print'); for (let i = 0; i < 60; i++) D2.ell(c, (Math.sin(i * 7.3) * 0.45) * w * 0.8, Math.abs(Math.cos(i * 3.1)) * h * 0.85, 0.025, 0.012, i); }
      if (kind === 'gold') { c.fillStyle = ink('#f6dc7a', 'print'); for (let i = 0; i < 16; i++) D2.ell(c, Math.sin(i * 5.1) * w * 0.38, 0.12 + Math.abs(Math.cos(i * 2.3)) * h * 0.7, 0.09, 0.06); c.fillStyle = ink('#cfd6dc'); for (const [x, y] of [[-w * 0.25, h * 0.35], [w * 0.2, h * 0.5]]) blob(c, [[x - 0.16, y], [x - 0.1, y + 0.12], [x + 0.1, y + 0.12], [x + 0.16, y], [x + 0.1, y - 0.06], [x - 0.1, y - 0.06]]); c.fillStyle = ink('#d8504a'); D2.ell(c, w * 0.02, h * 0.82, 0.08, 0.08); c.fillStyle = ink('#4a8ad0'); D2.ell(c, -w * 0.08, h * 0.6, 0.06, 0.06); }
      if (kind === 'mud') { c.fillStyle = ink('#5e4428', 'print'); for (let i = 0; i < 10; i++) D2.ell(c, Math.sin(i * 4.1) * w * 0.35, 0.1 + Math.abs(Math.cos(i * 1.7)) * h * 0.6, 0.08, 0.05); }
    }, w + 0.2, h + 0.2, -0.05, `${kind} heap`);
    K.card(hp, { parent: p, y: -0.05, name: `${kind} heap`, back: cloth(P2.shade(col, -0.1)) });
    return { group: g, pivot: p };
  };
  /** A splash of muddy water: a burst of drops on a pivot (rises, falls). */
  const splash = ({ w = 2.2, h = 1.8 } = {}) => {
    const g = new THREE.Group(), p = pivot(g, 0, 0, 0, 'splash');
    const sp = part((c, ink) => { c.fillStyle = ink('#8a6a42'); for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + 0.7 * i / 6), L = h * (0.6 + 0.4 * Math.sin(i * 2.1) ** 2); ribbon(c, [[0, 0.05], [Math.cos(a) * L * 0.5, Math.sin(a) * L * 0.55], [Math.cos(a) * L * 0.88, Math.sin(a) * L * 0.9]], 0.22, 0.1); D2.ell(c, Math.cos(a) * L * 0.9, Math.sin(a) * L * 0.92, 0.1, 0.1); } c.fillStyle = ink('#a8885a', 'print'); D2.ell(c, 0, 0.2, 0.25, 0.12); }, w + 0.4, h + 0.3, -0.05, 'mud splash');
    K.card(sp, { parent: p, y: -0.05, name: 'mud splash', back: cloth('#6a4a2a') });
    return { group: g, pivot: p };
  };
  /** A rice paddle (jugeok): held in a hand. */
  const paddle = () => { const g = new THREE.Group(); K.card(part((c, ink) => { c.fillStyle = ink('#d8b882'); ribbon(c, [[0, -0.05], [0, 0.3]], 0.06, 0.06); D2.ell(c, 0, 0.42, 0.12, 0.15); c.fillStyle = ink('#fffdf6', 'print'); for (const [x, y] of [[-0.03, 0.45], [0.04, 0.4], [0.0, 0.5]]) D2.ell(c, x, y, 0.02, 0.012); }, 0.3, 0.66, -0.08, 'paddle'), { parent: g, y: -0.08, name: 'paddle', back: cloth('#c8a872') }); return g; };
  /** A straw rice sack (gamani). */
  const sack = ({ s = 1 } = {}) => { const g = new THREE.Group(); g.scale.setScalar(s); K.card(part((c, ink) => { c.fillStyle = ink('#d9b766'); blob(c, [[-0.35, 0], [-0.4, 0.4], [-0.3, 0.75], [-0.1, 0.85], [0.1, 0.85], [0.3, 0.75], [0.4, 0.4], [0.35, 0]]); c.fillStyle = ink('#b8964a', 'print'); for (let y = 0.12; y < 0.8; y += 0.12) D2.rect(c, -0.36, y, 0.72, 0.02); c.fillStyle = ink('#8a6a30'); D2.rect(c, -0.32, 0.62, 0.64, 0.05); }, 0.9, 0.95, -0.02, 'rice sack'), { parent: g, y: -0.02, name: 'rice sack', back: cloth('#c8a656') }); return g; };
  /** A little gourd fairy: a round gourd-white sprite with a leaf cap. */
  const fairy = () => { const g = new THREE.Group(); K.card(part((c, ink) => { c.fillStyle = ink('#f2f4dc'); D2.ell(c, 0, 0.2, 0.16, 0.2); c.fillStyle = ink('#7da84e'); P2.fillLeaf(c, 0.02, 0.4, 0.18, 0.5, 0.4); c.fillStyle = ink('#111', 'print'); D2.ell(c, -0.05, 0.24, 0.014, 0.016); D2.ell(c, 0.05, 0.24, 0.014, 0.016); line(c, ink, '#7a2a24', 0.014, [[-0.04, 0.16], [0, 0.13], [0.04, 0.16]]); c.fillStyle = ink('#f2a093', 'print'); D2.ell(c, -0.1, 0.18, 0.03, 0.02); D2.ell(c, 0.1, 0.18, 0.03, 0.02); }, 0.44, 0.56, -0.02, 'fairy'), { parent: g, y: -0.02, name: 'gourd fairy', back: cloth('#e2e6c8') }); return g; };
  /** A low round dinner table (soban) with bowls of rice. */
  const table = () => {
    const g = new THREE.Group();
    K.card(part((c, ink) => { c.fillStyle = ink('#8a5a34'); D2.ell(c, 0, 0, 0.9, 0.6); c.fillStyle = ink('#a06a3e', 'print'); D2.ell(c, 0, 0, 0.8, 0.52); for (const [x, y] of [[-0.4, 0.15], [0.35, 0.2], [0, -0.25], [-0.25, -0.2], [0.42, -0.18]]) { c.fillStyle = ink('#f4efe4'); D2.ell(c, x, y, 0.13, 0.1); c.fillStyle = ink('#fffdf6', 'print'); D2.ell(c, x, y + 0.02, 0.1, 0.07); } }, 1.9, 1.3, -0.65, 'table top'), { parent: g, y: 0.42, z: 0, rx: -Math.PI / 2, name: 'table top', back: cloth('#6a4424') }).position.y = 0.42;
    K.card(part((c, ink) => { c.fillStyle = ink('#7a4e2c'); D2.rect(c, -0.7, 0, 0.12, 0.4); D2.rect(c, 0.58, 0, 0.12, 0.4); D2.rect(c, -0.7, 0.3, 1.4, 0.1); }, 1.5, 0.44, 0, 'table legs'), { parent: g, z: 0.3, name: 'table legs', back: cloth('#6a4424') });
    return g;
  };

  /** The gourd vine: a run on the ground from the seedling, a climb up the wall, a spread over the thatch (three cards,
   *  each on its own pivot so it can grow: the climb rises off the ground, the spread rises out of the roof). */
  const vine = ({ ground = [-0.5, 2.4], climb = 2.7, roof = 3.2, leaf = '#6f9a48', leafLit = '#8ab35a', stem = '#5e7d3a' } = {}) => {
    const g = new THREE.Group();
    const leaves = (c, ink, pts, n, sz) => { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, k = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1))), f = u * (pts.length - 1) - k, x = pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, y = pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f, sd = i % 2 ? 1 : -1; c.fillStyle = ink(i % 3 ? leaf : leafLit); P2.fillLeaf(c, x, y, sz, sd > 0 ? 0.4 : 2.7, 0.62); } };
    const flowers = (c, ink, pts) => { for (const [x, y] of pts) { c.fillStyle = ink('#fbf8ee'); for (let k = 0; k < 5; k++) P2.fillLeaf(c, x, y, 0.11, k * 1.2566, 0.6); c.fillStyle = ink('#f0d070', 'print'); D2.ell(c, x, y, 0.03, 0.03); } };
    const run = (pts, w) => (c, ink) => { c.fillStyle = ink(stem); ribbon(c, pts, w, w * 0.7); };
    const gp = [[0, 0.05], [ground[0] * 0.3, ground[1] * 0.35], [ground[0] * 0.8, ground[1] * 0.7], [ground[0], ground[1]]];
    const gPiece = part((c, ink) => { run(gp, 0.07)(c, ink); leaves(c, ink, gp, 5, 0.32); }, 1.8, ground[1] + 0.5, -0.2, 'vine run');
    const gr = pivot(g, 0, 0, 0, 'vine run'); K.card(gPiece, { parent: gr, y: -0.2, rx: -Math.PI / 2, name: 'vine run', back: false });
    const cp = [[0, 0.0], [0.15, climb * 0.3], [-0.12, climb * 0.65], [0.08, climb]];
    const cPiece = part((c, ink) => { run(cp, 0.07)(c, ink); leaves(c, ink, cp, 6, 0.3); flowers(c, ink, [[0.2, climb * 0.55]]); }, 1.6, climb + 0.4, -0.1, 'vine climb');
    const cl = pivot(g, 0, 0, 0, 'vine climb'); K.card(cPiece, { parent: cl, y: -0.1, name: 'vine climb', back: cloth(leaf) });
    const rp = [[0, 0.0], [-0.6, roof * 0.3], [-1.6, roof * 0.55], [-2.6, roof * 0.7], [-3.4, roof * 0.82]];
    const rp2 = [[-0.6, roof * 0.3], [0.2, roof * 0.6], [0.6, roof * 0.9]];
    const rPiece = part((c, ink) => { c.translate(1.4, 0); run(rp, 0.08)(c, ink); run(rp2, 0.06)(c, ink); leaves(c, ink, rp, 9, 0.36); leaves(c, ink, rp2, 4, 0.32); flowers(c, ink, [[-1.0, roof * 0.52], [-2.2, roof * 0.74], [0.35, roof * 0.78]]); }, 4.8, roof + 0.5, -0.2, 'vine spread');
    const rf = pivot(g, 0, 0, 0, 'vine spread'); K.card(rPiece, { parent: rf, y: -0.2, x: -1.4, name: 'vine spread', back: (P) => P.fill(stem) });
    return { group: g, run: gr, climb: cl, spread: rf };
  };

  const P = {
    vine: (() => { const v = vine(); add(v.group); return v; })(),
    swallows: [swallow(), swallow({ s: 0.95 }), swallow({ s: 0.9 }), swallow({ s: 0.92 })].map((s) => { add(s.group); return s; }),
    nest: add(nest()), nolNest: add(nest()),
    chicks: [chick(), chick({ s: 0.95 }), chick({ s: 0.9 })].map((c) => { add(c.group); return c; }),
    nolChick: (() => { const c = chick(); add(c.group); return c; })(),
    gourds: [gourd(), gourd({ r: 0.7 }), gourd({ r: 0.65 })].map((x) => { add(x.group); return x; }),
    nolGourds: [gourd(), gourd({ r: 0.7 }), gourd({ r: 0.68 })].map((x) => { add(x.group); return x; }),
    saw: add(saw()),
    rice: (() => { const h = heap({ kind: 'rice', w: 1.8, h: 0.9 }); add(h.group); return h; })(),
    gold: (() => { const h = heap({ kind: 'gold', w: 1.7, h: 0.8 }); add(h.group); return h; })(),
    mud: (() => { const h = heap({ kind: 'mud', w: 2.4, h: 0.4 }); add(h.group); return h; })(),
    splash: (() => { const s = splash(); add(s.group); return s; })(),
    paddle: add(paddle()),
    sacks: [sack(), sack({ s: 0.9 }), sack({ s: 0.95 })].map((s) => add(s)),
    carrySack: add(sack({ s: 0.8 })),
    fairies: [fairy(), fairy(), fairy()].map((f) => add(f)),
    table: add(table()),
    seed: add((() => { const g = new THREE.Group(); K.card(part((c, ink) => { c.fillStyle = ink('#4a3020'); D2.ell(c, 0, 0.06, 0.05, 0.07); }, 0.14, 0.16, 0, 'seed'), { parent: g, name: 'gourd seed', back: cloth('#3a2418') }); return g; })()),
    sprout: add((() => { const g = new THREE.Group(); K.card(part((c, ink) => { c.fillStyle = ink('#6e8a48'); D2.ell(c, 0, 0.03, 0.3, 0.06); c.fillStyle = ink('#7da84e'); ribbon(c, [[0, 0.02], [0.02, 0.3]], 0.04, 0.03); P2.fillLeaf(c, 0.02, 0.3, 0.2, 0.5, 0.45); P2.fillLeaf(c, 0.02, 0.3, 0.2, 2.6, 0.45); }, 0.7, 0.44, 0, 'sprout'), { parent: g, name: 'sprout', back: cloth('#6e8a48') }); return g; })()),
  };
  return P;
}
