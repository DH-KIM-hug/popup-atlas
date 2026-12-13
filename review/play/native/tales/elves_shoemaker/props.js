// 구두장이와 요정 / the props: furniture, shoes, leather, the candle, the coat, the clock, the little clothes. Each is a
// function with options (colours, sizes) returning a group of paper cards, so it can move to a shared library.
// Built in world units on one actorKit stock (thin card, a quiet tooth, a thin cut edge: no sticker rim).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE } from '../../lib/actor.js';

export const W = { wood: '#b07a4a', woodLit: '#c8925c', woodDeep: '#8a5a34', leather: '#9a5a32', leatherLit: '#b87444', brass: '#d9a845', wax: '#f4ead2', flame: '#ffc45a', coat: '#6a4a3a', cloth: '#efe4cc' };
const rect = (w, h, x0 = -w / 2, y0 = 0) => [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
const grain = (col) => (P) => { const { box, r } = P; P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.05), 0.3); P.layer((g) => { for (let i = 0; i < 9; i++) { const y = box.y0 + r() * box.h; g.fillRect(box.x0, y, box.w, Math.min(0.03, box.h * 0.04)); } }, P2.shade(col, -0.12), { depth: 0.2 }); P.innerShade('#3a2010', { alpha: 0.22, blurPx: 7 }); };
const plain = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.18, blurPx: 6 }); };

export function propKit(H) {
  const K = actorKit(H, { T: 0.06, ppu: 120, edge: 0.016, edgeColor: 'auto', depth: 0.5, bump: 0.6 });
  const card = (pts, paint, o = {}) => K.card([pts, paint], o);
  const pc = (draw, w, h, nm, o) => K.piece(draw, w, h, nm, o);

  /** A work table: a solid top slab (top, front, back and end strips), four legs. Top at y = h. */
  function table({ w = 5.4, d = 2.2, h = 2.0, col = W.wood } = {}) {
    const g = new THREE.Group(), th = 0.18;
    const top = card(rect(w, d, -w / 2, -d / 2), grain(P2.shade(col, 0.06)), { parent: g, rx: -Math.PI / 2, y: h, name: 'table top', back: plain(P2.shade(col, -0.2)) });
    for (const sd of [1, -1]) card(rect(w, th), grain(col), { parent: g, y: h - th, z: sd * d / 2, ry: sd > 0 ? 0 : Math.PI, name: 'table edge', back: plain(P2.shade(col, -0.2)) });
    for (const sd of [1, -1]) card(rect(d, th), grain(col), { parent: g, y: h - th, x: sd * w / 2, ry: sd * Math.PI / 2, name: 'table end', back: plain(P2.shade(col, -0.2)) });
    for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      const leg = [[-0.13, 0], [0.13, 0], [0.11, h - th], [-0.11, h - th]];
      card(leg, plain(P2.shade(col, -0.08)), { parent: g, x: x * (w / 2 - 0.3), z: z * (d / 2 - 0.25), name: 'table leg' });
      card(leg, plain(P2.shade(col, -0.14)), { parent: g, x: x * (w / 2 - 0.3), z: z * (d / 2 - 0.25) - 0.04, ry: PROFILE, name: 'table leg side' });
    }
    g.userData.top = h; return g;
  }
  /** A chair: a seat, a back with a cut heart, four legs. */
  function chair({ s = 1, col = W.woodLit } = {}) {
    const g = new THREE.Group(), h = 1.15 * s, w = 1.25 * s, d = 1.1 * s;
    card(rect(w, d, -w / 2, -d / 2), grain(col), { parent: g, rx: -Math.PI / 2, y: h, name: 'chair seat', back: plain(P2.shade(col, -0.2)) });
    const heart = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, x = 16 * Math.sin(a) ** 3, y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a); heart.push([x * 0.012 * s, h + 0.75 * s + y * 0.012 * s]); }
    const back = card([[-w / 2, h], [w / 2, h], [w / 2 - 0.05, h + 1.35 * s], [w * 0.3, h + 1.5 * s], [-w * 0.3, h + 1.5 * s], [-w / 2 + 0.05, h + 1.35 * s]], grain(col), { parent: g, z: -d / 2, name: 'chair back', back: plain(P2.shade(col, -0.15)) });
    back.userData.heart = heart;
    for (const [x, z] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) card([[-0.07, 0], [0.07, 0], [0.06, h], [-0.06, h]], plain(P2.shade(col, -0.1)), { parent: g, x: x * (w / 2 - 0.12), z: z * (d / 2 - 0.12), name: 'chair leg' });
    g.userData.top = h; return g;
  }
  /** A long bench: a seat plank and two end boards (a cut arch in each). */
  function bench({ w = 4.6, h = 1.0, d = 0.95, col = W.wood } = {}) {
    const g = new THREE.Group();
    card(rect(w, d, -w / 2, -d / 2), grain(P2.shade(col, 0.04)), { parent: g, rx: -Math.PI / 2, y: h, name: 'bench seat', back: plain(P2.shade(col, -0.2)) });
    card(rect(w, 0.14), grain(col), { parent: g, y: h - 0.14, z: d / 2, name: 'bench edge' });
    for (const sd of [-1, 1]) card([[-d / 2, 0], [-d * 0.2, 0], [-d * 0.15, h * 0.45], [d * 0.15, h * 0.45], [d * 0.2, 0], [d / 2, 0], [d / 2, h - 0.14], [-d / 2, h - 0.14]], plain(P2.shade(col, -0.08)), { parent: g, x: sd * (w / 2 - 0.35), ry: PROFILE, name: 'bench end' });
    g.userData.top = h; return g;
  }
  /** A shelf against the wall: a back board, three boards, two sides; boards at userData.boards (heights). */
  function shelf({ w = 4.4, h = 4.2, d = 0.9, col = W.wood } = {}) {
    const g = new THREE.Group(), boards = [0.9, 2.1, 3.3];
    card(rect(w, h), grain(P2.shade(col, -0.1)), { parent: g, z: -d / 2, name: 'shelf back' });
    for (const y of boards) { card(rect(w, d, -w / 2, -d / 2), grain(col), { parent: g, rx: -Math.PI / 2, y, name: 'shelf board', back: plain(P2.shade(col, -0.2)) }); card(rect(w, 0.12), plain(P2.shade(col, 0.04)), { parent: g, y: y - 0.12, z: d / 2, name: 'shelf lip' }); }
    for (const sd of [-1, 1]) card([[-d / 2, 0], [d / 2, 0], [d / 2, h - 0.5], [0, h], [-d / 2, h]], grain(col), { parent: g, x: sd * w / 2, ry: PROFILE, name: 'shelf side' });
    g.userData.boards = boards; g.userData.w = w; return g;
  }
  /** One shoe as a side-view card (+ a toe card across it: a T, so it has width). size = its length. */
  const shoePieces = {};
  function shoe({ size = 0.75, col = W.leather, accent = W.brass, kind = 'boot' } = {}) {
    const key = `${size}|${col}|${kind}`, g = new THREE.Group();
    if (!shoePieces[key]) {
      const L = size, sh = kind === 'boot' ? 0.55 : 0.32;
      shoePieces[key] = [pc((c, ink) => {
        c.fillStyle = ink(col); blob(c, [[-L * 0.5, 0], [L * 0.5, 0], [L * 0.52, L * 0.12], [L * 0.3, L * 0.26], [L * 0.0, L * 0.3], [-L * 0.25, L * sh], [-L * 0.48, L * sh], [-L * 0.52, L * 0.15]]);
        c.fillStyle = ink(P2.shade(col, -0.35)); D2.rect(c, -L * 0.52, 0, L * 1.04, L * 0.06, L * 0.02);
        c.fillStyle = ink(P2.shade(col, 0.16)); blob(c, [[-L * 0.1, L * 0.22], [L * 0.28, L * 0.2], [L * 0.1, L * 0.28], [-L * 0.2, L * 0.3]]);
        c.fillStyle = ink(accent, 'print'); D2.ell(c, -L * 0.15, L * 0.27, L * 0.035, L * 0.035);
        line(c, ink, P2.shade(col, 0.3), L * 0.012, [[-L * 0.45, L * 0.1], [L * 0.45, L * 0.1]], false);      // the stitch line
      }, L * 1.1, L * 0.62, 'shoe', { layer: { depth: 0.6 } }), pc((c, ink) => { c.fillStyle = ink(P2.shade(col, -0.05)); blob(c, sym([[0, L * 0.3], [L * 0.12, L * 0.26], [L * 0.15, L * 0.1], [L * 0.14, 0], [0, 0]])); }, L * 0.34, L * 0.34, 'shoe toe', { layer: { depth: 0.5 } })];
    }
    const [side, toe] = shoePieces[key];
    K.card(side, { parent: g, name: 'shoe', thick: Math.max(0.012, size * 0.04), rim: size * 0.012 });
    K.card(toe, { parent: g, x: size * 0.36, ry: PROFILE, name: 'shoe toe', thick: Math.max(0.012, size * 0.04), rim: size * 0.012 });
    return g;
  }
  /** A pair of shoes side by side (the right one a little ahead). */
  function pair(o = {}) { const g = new THREE.Group(), s = o.size || 0.75; for (const [x, z] of [[0, -s * 0.2], [s * 0.12, s * 0.2]]) { const sh = shoe(o); sh.position.set(x, 0, z); g.add(sh); } return g; }
  /** Leather: a whole hide (flat on the table) or the cut pieces of n pairs. */
  function leather({ cut = false, n = 1, s = 1 } = {}) {
    const g = new THREE.Group();
    const hide = [[-0.9, -0.55], [-0.4, -0.7], [0.3, -0.62], [0.95, -0.5], [1.0, 0.1], [0.8, 0.6], [0.1, 0.72], [-0.6, 0.6], [-1.0, 0.1]].map(([x, y]) => [x * s, y * s]);
    if (!cut) { card(hide, (P) => { P.gradient(W.leather, W.leatherLit, 0.3); P.marks('dot', { color: P2.shade(W.leather, -0.3), alpha: 0.3, size: 0.03, density: 0.3 }); P.innerShade('#3a2010', { alpha: 0.25, blurPx: 6 }); }, { parent: g, rx: -Math.PI / 2, y: 0.02, name: 'leather', thick: 0.025 }); return g; }
    const sole = [[-0.36, -0.12], [0.3, -0.13], [0.38, 0], [0.3, 0.12], [-0.36, 0.11], [-0.42, 0]], upper = [[-0.3, -0.2], [0.25, -0.18], [0.36, 0.0], [0.22, 0.2], [-0.32, 0.18]];
    for (let k = 0; k < n * 2; k++) {
      const x = (k % 4 - 1.5) * 0.85 * s, z = (Math.floor(k / 4) - 0.2) * 0.6 * s;
      card(k % 2 ? sole.map(([a, b]) => [a * s, b * s]) : upper.map(([a, b]) => [a * s, b * s]), plain(k % 2 ? P2.shade(W.leather, -0.08) : W.leatherLit), { parent: g, rx: -Math.PI / 2, x, z, y: 0.02 + k * 0.001, rz: (k % 3 - 1) * 0.3, name: 'leather piece', thick: 0.02 });
    }
    return g;
  }
  /** A candle in a brass saucer; the flame (lit panes: it glows at night) shows when lit. */
  function candle({ h = 0.75 } = {}) {
    const g = new THREE.Group();
    card(rect(0.7, 0.7, -0.35, -0.35).map(([x, y]) => [x * Math.cos(0) - 0, y]), plain(W.brass), { parent: g, rx: -Math.PI / 2, y: 0.03, name: 'saucer', thick: 0.03 });
    for (const ry of [0, PROFILE]) card(rect(0.2, h), plain(W.wax, 0.04), { parent: g, ry, y: 0.04, name: 'candle', thick: 0.02 });
    const flamePts = [[0, 0], [0.09, 0.08], [0.06, 0.22], [0, 0.34], [-0.06, 0.22], [-0.09, 0.08]];
    const fl = new THREE.Group(); fl.position.y = h + 0.04; g.add(fl);
    for (const ry of [0, PROFILE]) card(flamePts, (P) => { P.fill(W.flame); P.layer((c) => D2.ell(c, 0, 0.1, 0.04, 0.07), '#fff2c0', { depth: 0.2 }); P.glow((c) => { c.fillStyle = '#fff'; blob(c, flamePts); }); }, { parent: fl, ry, name: 'flame', thick: 0.01, rim: 0.004 });
    g.userData.flame = fl; return g;
  }
  /** A long coat hanging from a peg rail (the couple hide behind it). */
  function coat({ col = W.coat } = {}) {
    const g = new THREE.Group();
    card(rect(3.2, 0.25), grain(W.woodDeep), { parent: g, y: 5.0, z: -0.75, name: 'peg rail' });
    const coatPts = sym([[0, 5.0], [0.35, 5.0], [0.95, 4.7], [1.05, 3.4], [1.15, 1.2], [1.25, 0.55], [0, 0.5]]);
    card(coatPts, (P) => { P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.06), 0); P.layer((c) => { c.fillRect(-0.03, 0.5, 0.06, 4.3); }, P2.shade(col, -0.25), { depth: 0.3 }); P.layer((c) => { for (const y of [4.0, 3.4, 2.8, 2.2]) D2.ell(c, 0.18, y, 0.07, 0.07); }, W.brass, { depth: 0.4 }); P.layer((c) => { blob(c, [[-0.95, 2.3], [-0.45, 2.3], [-0.45, 1.7], [-0.95, 1.75]]); blob(c, [[0.45, 2.3], [0.95, 2.3], [0.95, 1.75], [0.45, 1.7]]); }, P2.shade(col, -0.12), { depth: 0.4 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 8 }); }, { parent: g, name: 'coat', back: plain(P2.shade(col, -0.2)) });
    const hatPts = [[-0.55, 5.0], [0.55, 5.0], [0.4, 5.15], [0.3, 5.6], [-0.3, 5.6], [-0.4, 5.15]];
    card(hatPts, plain('#4a3a4a'), { parent: g, z: 0.02, name: 'coat hat' });
    return g;
  }
  /** A wall clock with a swinging pendulum (userData.pendulum) and hands at midnight. */
  function clock() {
    const g = new THREE.Group();
    card([[-0.75, 0], [0.75, 0], [0.75, 1.6], [0, 2.3], [-0.75, 1.6]], (P) => { grain(W.woodDeep)(P); P.layer((c) => D2.ell(c, 0, 1.15, 0.55, 0.55), '#f6ecd2', { depth: 0.5 }); P.layer((c) => { for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; D2.ell(c, Math.sin(a) * 0.43, 1.15 + Math.cos(a) * 0.43, 0.035, 0.035); } }, '#3a2414', { depth: 0.1 }); P.layer((c) => { c.fillRect(-0.025, 1.15, 0.05, 0.38); c.fillRect(-0.02, 1.15, 0.04, 0.28); }, '#3a2414', { depth: 0.15 }); }, { parent: g, name: 'clock' });
    const pend = new THREE.Group(); pend.position.set(0, 0.3, 0.05); g.add(pend);
    card([[-0.03, 0], [0.03, 0], [0.03, -1.1], [0.16, -1.25], [0, -1.42], [-0.16, -1.25], [-0.03, -1.1]], plain(W.brass), { parent: pend, name: 'pendulum', thick: 0.03 });
    g.userData.pendulum = pend; return g;
  }
  /** Little clothes for the elves: shirt, jacket, vest, trousers, skirt, socks (cards lying on a surface). */
  function clothes({ s = 1 } = {}) {
    const g = new THREE.Group();
    const shirt = (col, x, z, rz) => card(sym([[0, 0.34], [0.12, 0.34], [0.3, 0.24], [0.26, 0.14], [0.16, 0.18], [0.15, 0], [0, 0]]).map(([a, b]) => [a * s, b * s]), (P) => { plain(col)(P); P.layer((c) => { for (const y of [0.24, 0.16, 0.08]) D2.ell(c, 0, y * s, 0.018 * s, 0.018 * s); }, P2.shade(col, -0.3), { depth: 0.2 }); }, { parent: g, rx: -Math.PI / 2, x, z, rz, y: 0.02, name: 'tiny shirt', thick: 0.015 });
    shirt('#f8f2e4', -0.75 * s, 0.05, 0.1); shirt('#d0473c', -0.25 * s, -0.1, -0.15); shirt('#5e9a4e', 0.25 * s, 0.12, 0.2);
    card(sym([[0, 0.3], [0.15, 0.3], [0.18, 0.0], [0.05, 0.0], [0, 0.18]]).map(([a, b]) => [a * s, b * s]), plain('#4a74b8'), { parent: g, rx: -Math.PI / 2, x: 0.75 * s, z: -0.05, rz: -0.1, y: 0.02, name: 'tiny trousers', thick: 0.015 });
    card(sym([[0, 0.24], [0.12, 0.24], [0.2, 0.0], [0, 0.0]]).map(([a, b]) => [a * s, b * s]), plain('#7d93ac'), { parent: g, rx: -Math.PI / 2, x: 1.15 * s, z: 0.15, rz: 0.15, y: 0.02, name: 'tiny skirt', thick: 0.015 });
    for (const [x, col] of [[-0.5, '#5e9a4e'], [0.0, '#efc24a']]) card([[0, 0], [0.07, 0], [0.07, 0.18], [0.16, 0.22], [0.16, 0.28], [0, 0.28]].map(([a, b]) => [a * s, b * s]), (P) => { plain(col)(P); P.layer((c) => { for (const y of [0.06, 0.12, 0.18]) c.fillRect(0, y * s, 0.07 * s, 0.025 * s); }, '#f8f2e4', { depth: 0.2 }); }, { parent: g, rx: -Math.PI / 2, x: x * s, z: 0.42 * s, y: 0.025, rz: 0.3, name: 'tiny sock', thick: 0.012 });
    return g;
  }
  /** A little pile of gold coins. */
  function coins({ n = 6 } = {}) { const g = new THREE.Group(); for (let k = 0; k < n; k++) { const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; pts.push([Math.cos(a) * 0.16, Math.sin(a) * 0.16]); } card(pts, (P) => { plain(W.brass)(P); P.layer((c) => D2.ell(c, 0, 0, 0.1, 0.1), P2.shade(W.brass, 0.12), { depth: 0.3 }); }, { parent: g, rx: -Math.PI / 2, x: (k % 3) * 0.2 - 0.2, z: Math.floor(k / 3) * 0.22, y: 0.02 + k * 0.025, name: 'coin', thick: 0.02 }); } return g; }
  /** A hammer (held in a hand: the handle runs down from the head along -y). */
  function hammer({ s = 1 } = {}) { const g = new THREE.Group(); card([[-0.03, -0.45], [0.03, -0.45], [0.03, 0], [-0.03, 0]].map(([a, b]) => [a * s, b * s]), plain(W.woodLit), { parent: g, name: 'hammer handle', thick: 0.015 * s }); card(rect(0.26, 0.1, -0.13, 0).map(([a, b]) => [a * s, b * s]), plain('#7a7a80'), { parent: g, y: -0.04 * s, z: 0.01, name: 'hammer head', thick: 0.02 * s }); return g; }
  /** A ball of yarn and two knitting needles with a little knitted square. */
  function knitting() { const g = new THREE.Group(); const ball = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; ball.push([Math.cos(a) * 0.22, 0.22 + Math.sin(a) * 0.22]); } card(ball, (P) => { plain('#d9707c')(P); P.layer((c) => { for (let k = -2; k <= 2; k++) line(c, (x) => x, '#b8505c', 0.02, [[-0.2, 0.22 + k * 0.07], [0, 0.26 + k * 0.07], [0.2, 0.22 + k * 0.07]]); }, '#b8505c', { depth: 0.2 }); }, { parent: g, name: 'yarn' }); return g; }
  return { K, table, chair, bench, shelf, shoe, pair, leather, candle, coat, clock, clothes, coins, hammer, knitting };
}
