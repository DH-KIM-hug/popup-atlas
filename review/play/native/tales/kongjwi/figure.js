// 콩쥐팥쥐 / the cast: paper models on the shared cast library (../../cast/). The people are buildPerson specs in hanbok
// (a chima as a bell of one folded sheet, a short jeogori over it, wide sleeves) with a few parts of the tale's own hung
// on them; the ox, the toad and the sparrows are the tale's own body plans (cast_quadruped.js, cast_frog.js,
// cast_bird.js) from the same primitives. The designs follow 톡톡 동화극장's characters (who they are, not its art):
//   kong       콩쥐. Brown hair parted in the middle, ONE long braid down her back tied with a red daenggi (her
//              silhouette); a butter jeogori with a cream collar and cuffs, a pale cream chima, white beoseon.
//              person + braid (tale part).   kongGift: the fairy's gift (a 색동 jeogori with rainbow sleeves, a rose
//              chima with a gold-leaf hem, pink flower shoes).   kongBride: the bride (a red hwarot with gold flowers,
//              striped sleeves with white cuffs, a jokduri, rouge dots; the braid stays: it is still 콩쥐)
//   pat        팥쥐. TWO top buns with pink bows (her silhouette), straight bangs, a rounder head; a pink jeogori, a
//              crimson chima. person + side buns (tale part)
//   step       새엄마. Stout and wide: a top knot with a gold binyeo, a navy jeogori, a wide plum chima, a lilac goreum.
//              person (bun: 'top') + binyeo (tale part)
//   fairy      선녀. Tall and slim: a high knot with a gold flower pin and a blue tassel, smiling arc eyes, a pink
//              jeogori, a sky chima with a cream panel, long pink and blue scarves that float (her silhouette).
//              person + pin + scarves (tale parts)
//   won        원님. A royal-blue robe with a gold crane badge and a belt, a black samo with two wings (his
//              silhouette), a moustache, black boots. person + samo (tale part)
//   ox         a gentle black ox: buildQuadruped (cast_quadruped.js), spec in figure_ox.js
//   toad       a lime toad: buildFrog (cast_frog.js), spec in figure_toad.js
//   sparrows   five: buildBird (cast_bird.js), spec in figure_sparrow.js, sharing their prints
// Sizes are in each model's own units (2 tall); `height` is the height on stage. Everything tale-specific is here.
import * as THREE from 'three';
import { paperKit, pivot, facet, rad, shade, mix, D2, blob, ribbon, line } from '../../cast/paper.js';
import { garment } from '../../cast/parts.js';
import { buildPerson } from '../../cast/person.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CREAM = '#fbf3e2', WHITE = '#fffaf0', GOLD = '#e8b84a', RED = '#d8433a', INKD = '#2b1a12';
const SKIN = '#f8d8bc';
// 콩쥐: butter + cream; the gift: 색동 + rose; the bride: red + gold
const BUTTER = '#f6d873', KCHIMA = '#f7ecd2', KHAIR = '#5c4030', KHAIRD = '#3e2a1e';
const GIFTJ = '#fbf0d8', ROSE = '#e0587c', BRIDE = '#d23c3c';
const STRIPES = ['#e45b5b', '#f2a54a', '#f4d65a', '#7cc07a', '#5fa0d8', '#a87cc8'];
// 팥쥐: pink + crimson; 새엄마: navy + plum
const PINK = '#f4a6b6', CRIMSON = '#d84a64', PBOW = '#f08aa4', PHAIR = '#3c2c28';
const NAVY = '#4c5296', PLUM = '#7a2e52', LILAC = '#b39ad6', SHAIR = '#3a3436';
// 선녀: pink + sky; 원님: royal blue
const FPINK = '#f8bccb', SKY = '#a9d6ee', FHAIR = '#6e5446', BLUE = '#3a5cc0', HAT = '#2a262c';

/** The tale's expressions (its staging's names) as looks of the shared face (cast/faces.js). */
export const LOOKS = {
  calm:      { eyes: 'dot',  brow: [1.75, 0.15, 0.2],  mouth: 'smile', talk: 'smileOpen' },
  happy:     { eyes: 'arc',  brow: [1.95, 0.25, 0.3],  mouth: 'grin',  talk: 'grinBig' },
  sad:       { eyes: 'low',  brow: [1.7, 0.95, 0.0],   mouth: 'frown', talk: 'frownOpen', tear: true },
  worried:   { eyes: 'dot',  brow: [1.85, 0.9, 0.0],   mouth: 'flat',  talk: 'flatOpen' },
  surprised: { eyes: 'wide', brow: [2.45, 0.2, 0.5],   mouth: 'oBig',  talk: 'gasp' },
  stern:     { eyes: 'dot',  brow: [1.42, -0.8, 0.0],  mouth: 'frown', talk: 'grin' },
  smug:      { eyes: 'soft', brow: [1.62, -0.3, 0.12], mouth: 'smile', talk: 'smileOpen' },
  shy:       { eyes: 'shut', brow: [1.8, 0.7, 0.05],   mouth: 'smile', talk: 'smileOpen', blush: true },
  sorry:     { eyes: 'low',  brow: [1.75, 1.0, 0.0],   mouth: 'flat',  talk: 'flatOpen' },
  peek:      { eyes: 'big',  brow: [2.15, 0.3, 0.35],  mouth: 'o',     talk: 'oBig' },
  kind:      { eyes: 'soft', brow: [1.8, 0.3, 0.2],    mouth: 'smile', talk: 'smileOpen' },
  eat:       { eyes: 'arc',  brow: [1.9, 0.2, 0.3],    mouth: 'o',     talk: 'oBig', chew: true },
};
/** The tale's own marks on a face card: a tear, a blush, a cheek full of rice cake, the bride's rouge, a moustache. */
const marks = (c, ink, F, look) => {
  const r = F.er;
  if (look.tear) { c.fillStyle = ink('#8fcfee', 'print'); blob(c, [[F.ex + r * 0.5, F.ey - r * 1.0], [F.ex + r * 0.86, F.ey - r * 2.1], [F.ex + r * 0.5, F.ey - r * 2.7], [F.ex + r * 0.14, F.ey - r * 2.1]], 0.9); }
  if (look.blush) { c.fillStyle = ink('#f08a8a', 'print'); for (const sx of [-1, 1]) D2.ell(c, sx * F.w * 0.66, F.ey - r * 1.25, r * 1.25, r * 0.8); }
  if (look.chew) { c.fillStyle = ink(shade(F.skin, -0.05)); D2.ell(c, F.w * 0.56, F.my + r * 0.35, r * 1.15, r * 0.95); line(c, ink, shade(F.skin, -0.3), r * 0.14, [[F.w * 0.56 - r * 0.5, F.my - r * 0.35], [F.w * 0.56 + r * 0.1, F.my - r * 0.6], [F.w * 0.56 + r * 0.7, F.my - r * 0.3]]); }
  if (F.rouge) { c.fillStyle = ink('#d63a3a', 'print'); for (const sx of [-1, 1]) D2.ell(c, sx * F.w * 0.66, F.ey - r * 1.25, r * 0.6, r * 0.6); D2.ell(c, 0, F.ey + r * 2.3, r * 0.42, r * 0.42); }
  if (F.moustache) { c.fillStyle = ink(F.moustache); for (const sx of [-1, 1]) ribbon(c, [[sx * r * 0.1, F.my + r * 1.25], [sx * r * 1.3, F.my + r * 1.0], [sx * r * 2.3, F.my + r * 1.55]], r * 0.62, r * 0.2); }
};

// ---- hanbok: the prints -------------------------------------------------------------------------------------------------
/** Pleats: thin lines from the waist to the hem on every side of a chima (they meet at the rings, so they run on). */
const pleats = (col, n = 2) => (P, S) => S.print(P, (c, f) => {
  if (f.kind === 'cap') return; c.strokeStyle = shade(col, -0.13); c.lineCap = 'round'; c.lineWidth = 0.011; c.globalAlpha = 0.85;
  const w0 = f.h0 ?? f.hw, w1 = f.h1 ?? f.hw;
  for (let k = 0; k < n; k++) { const u = (k + 0.5) / n * 2 - 1; c.beginPath(); c.moveTo(u * w0 * 0.98, -0.02); c.lineTo(u * w1 * 0.98, f.L + 0.02); c.stroke(); }
});
/** The goreum's two tails down the front of the chima, from the knot at the jeogori's hem (yk) to y0 / y1. */
const tails = (col, yk, y0, y1, x = -0.012) => (P, S) => S.layer(P, col, (c, f) => {
  if (f.side !== 'f') return;
  ribbon(c, [[x, f.Y(yk + 0.03)], [x - 0.03, f.Y((yk + y0) / 2)], [x - 0.045, f.Y(y0)]], 0.062, 0.05);
  ribbon(c, [[x + 0.01, f.Y(yk + 0.03)], [x + 0.045, f.Y((yk + y1) / 2)], [x + 0.05, f.Y(y1)]], 0.058, 0.046);
}, { lip: 0.6 });
/** A jeogori's front: the V of the collar (a cream dongjeong on it) and the goreum's knot at its hem. */
const jeogoriFront = (o) => (P, S) => {
  const { y0, yn, git, knot } = o;      // y0 = the hem, yn = the neck ring; git = the collar's colour
  S.layer(P, git, (c, f) => {
    if (f.kind === 'cap') return;
    if (f.side !== 'f') { c.fillRect(-9, f.Y(yn - 0.022), 18, 9); return; }      // the band round the neck
    const top = f.Y(yn + 0.02), mid = f.Y(lerpY(y0, yn, 0.34));
    c.beginPath(); c.moveTo(-0.115, top); c.lineTo(-0.066, top); c.lineTo(0.035, mid); c.lineTo(-0.012, mid - 0.012); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0.115, top); c.lineTo(0.066, top); c.lineTo(-0.02, mid + 0.05); c.lineTo(0.012, mid + 0.02); c.closePath(); c.fill();
  }, { lip: 0.6 });
  if (knot) S.layer(P, knot, (c, f) => { if (f.side === 'f') D2.rect(c, -0.05, f.Y(y0) - 0.012, 0.085, 0.07, 0.022); }, { lip: 0.6 });
};
const lerpY = (a, b, k) => a + (b - a) * k;

/**
 * A hanbok on a person: [the chima (wear: 'chima'), the chima sat on the floor (wear: 'seated': a low dome that takes
 * its place, replacement animation), the jeogori]. o = { hip (the hips' height), hem, w, d (the hem's half width and
 * depth), waist (the chima's top), wj, dj (the chest's half width and depth), neck, chima, jeogori, git, goreum, band
 * (a gold-leaf band above the hem), panel (a front panel's colour), chimaDraw, seat (the seated dome's half width) }
 */
const hanbok = (o) => {
  const { hip, hem = 0.09, w, d, waist, wj, dj, neck, chima, jeogori, git = CREAM, goreum = jeogori } = o, c = (v) => v * 0.36, top = waist + 0.07, yj = waist - 0.03;
  const draw = (P, S) => {
    pleats(chima, o.pleats ?? 2)(P, S);
    if (o.band) S.layer(P, o.band, (cx, f) => { if (f.kind !== 'cap') cx.fillRect(-9, f.Y(hem + 0.07), 18, f.Y(hem + 0.17) - f.Y(hem + 0.07)); }, { lip: 0.5 });
    if (o.panel) S.layer(P, o.panel, (cx, f) => { if (f.side === 'f') { const a = f.Y(hem + 0.02), b = f.Y(top); cx.beginPath(); cx.moveTo(-0.1, a); cx.lineTo(0.1, a); cx.lineTo(0.055, b); cx.lineTo(-0.055, b); cx.closePath(); cx.fill(); } }, { lip: 0.6 });
    if (o.chimaDraw) o.chimaDraw(P, S);
    tails(goreum, yj, lerpY(hem, yj, 0.42), lerpY(hem, yj, 0.6))(P, S);
  };
  const sw = o.seat ?? w * 1.32;
  return [
    { name: 'chima', wear: 'chima', tint: chima, rings: [[hem, w, d, c(d)], [lerpY(hem, waist, 0.32), w * 0.92, d * 0.92, c(d) * 0.92], [lerpY(hem, waist, 0.7), lerpY(w, wj, 0.66), lerpY(d, dj, 0.66), c(dj) * 1.5], [waist, wj * 0.9, dj * 0.9, c(dj)], [top, wj * 0.84, dj * 0.84, c(dj)]],
      paint: garment({ color: chima, hem: { y: hem + 0.022, color: shade(chima, -0.1) }, draw }) },
    { name: 'chima seated', wear: 'seated', tint: chima, rings: [[hip - 0.062, sw, sw * 0.94, sw * 0.36, 0, sw * 0.14], [hip + 0.04, sw * 0.94, sw * 0.88, sw * 0.34, 0, sw * 0.12], [hip + 0.19, lerpY(sw, wj, 0.62), lerpY(sw, dj, 0.62), wj * 0.5, 0, sw * 0.03], [waist, wj * 0.9, dj * 0.9, c(dj)], [top, wj * 0.84, dj * 0.84, c(dj)]],
      paint: garment({ color: chima, hem: { y: hip - 0.04, color: shade(chima, -0.1) }, draw: (P, S) => { pleats(chima, 2)(P, S); if (o.band) S.layer(P, o.band, (cx, f) => { if (f.kind !== 'cap') cx.fillRect(-9, f.Y(hip - 0.02), 18, f.Y(hip + 0.03) - f.Y(hip - 0.02)); }, { lip: 0.5 }); } }) },
    { name: 'jeogori', tint: jeogori, rings: [[yj, wj * 1.04, dj * 1.04, c(dj)], [lerpY(yj, neck, 0.62), wj, dj * 0.95, c(dj)], [neck - 0.05, 0.115, 0.1, 0.045]],
      paint: garment({ color: jeogori, hem: { y: yj + 0.014, color: shade(jeogori, -0.08) }, draw: (P, S) => { if (o.jeogoriDraw) o.jeogoriDraw(P, S); jeogoriFront({ y0: yj, yn: neck - 0.05, git, knot: goreum })(P, S); } }) },
  ];
};

// ---- the people ------------------------------------------------------------------------------------------------------------
const GIRL = { skin: SKIN, neck: 1.1, step: 0.85, runAt: 5.2, runStep: 1.5, runLift: 0.12, runLean: 6, armSwing: 0.8, carryYaw: 40, wearing: ['chima'],
  legs: { thigh: 0.24, shin: 0.25, foot: 0.09, hipX: 0.1, w: 0.05, ankle: 0.042, color: WHITE, hidden: true, shoe: { color: WHITE, len: 0.24, w: 0.072, sole: '#e6dcc6' } },
  face: { fringe: 'part', ex: 0.38, ey: 0.36, er: 0.085, my: 0.155, draw: marks } };
const girlArms = (sleeve, cuff = CREAM, more = {}) => ({ x: 0.305, y: 0.875, upper: 0.2, fore: 0.21, w: 0.06, wF: 0.054, sleeve, cuff: { color: cuff, h: 0.036 }, hand: 0.05, out: 15, ...more });
const girlDress = (o) => hanbok({ hip: 0.58, hem: 0.09, w: 0.44, d: 0.39, waist: 0.86, wj: 0.225, dj: 0.19, neck: 1.1, ...o });
const kongHead = { w: 0.41, d: 0.35, h: 0.78, hair: KHAIR, hairDeep: KHAIRD, cut: 'long', plateTop: 0.9 };
// rainbow bands down a sleeve (색동): the upper arm's blocks from the shoulder down
const saekdong = (cols, upper, from = 0) => ({ blocks: [[-9, cols[cols.length - 1]], ...cols.slice(0, -1).map((col, i, a) => [-(upper - 0.02) * (1 - (i + 1) / (a.length + 1)) , col]).reverse()].sort((p, q) => p[0] - q[0]) });
const flowers = (col, r = 0.022, gap = 0.2, y0 = 0.3, y1 = 0.8) => (P, S) => S.layer(P, col, (c, f) => {
  if (f.kind === 'cap') return;
  for (let k = Math.ceil(Math.max(y0, f.y0) / gap * 2); k * gap / 2 <= Math.min(y1, f.y1); k++) { const x = (k & 1 ? 0.42 : -0.42) * f.hw, y = f.Y(k * gap / 2); for (let j = 0; j < 5; j++) D2.ell(c, x + Math.sin(j * 1.2566) * r, y + Math.cos(j * 1.2566) * r, r * 0.72, r * 0.72); }
}, { lip: 0.4, depth: 0.15 });

export const CAST = {
  kong: { kind: 'person', name: 'kong', height: 2.9, seed: 6100, ...GIRL, extra: { braid: { tie: RED } },
    body: girlDress({ chima: KCHIMA, jeogori: BUTTER, goreum: shade(BUTTER, -0.1) }),
    arms: girlArms(BUTTER), head: kongHead,
    faces: ['calm', 'happy', 'worried', 'surprised', 'sad'] },
  kongGift: { kind: 'person', name: 'kong gift', height: 2.9, seed: 6200, ...GIRL, extra: { braid: { tie: ROSE } },
    legs: { ...GIRL.legs, shoe: { color: '#ec6f92', len: 0.25, w: 0.074, sole: '#c94a70', strap: '#fbe9ef' } },
    body: girlDress({ chima: ROSE, jeogori: GIFTJ, goreum: ROSE, band: GOLD, git: WHITE }),
    arms: girlArms(STRIPES[4], WHITE, { upperPaint: saekdong(STRIPES.slice(0, 5), 0.2), foreColor: STRIPES[5] }), head: kongHead,
    faces: ['happy', 'surprised', 'sad', 'shy'] },
  kongBride: { kind: 'person', name: 'kong bride', height: 2.9, seed: 6300, ...GIRL, extra: { braid: { tie: RED }, jokduri: true },
    legs: { ...GIRL.legs, shoe: { color: '#ec6f92', len: 0.25, w: 0.074, sole: '#c94a70' } },
    body: girlDress({ w: 0.46, d: 0.41, chima: BRIDE, jeogori: BRIDE, goreum: '#f2c14e', band: GOLD, git: WHITE, pleats: 1, chimaDraw: flowers(GOLD), jeogoriDraw: (P, S) => S.layer(P, GOLD, (c, f) => { if (f.kind !== 'cap' && f.i === 0) c.fillRect(-9, f.Y(0.845), 18, 0.03); }, { lip: 0.4 }) }),
    arms: girlArms(BRIDE, WHITE, { upperPaint: { blocks: [[-9, '#3f6fb8'], [-0.12, '#f4d65a'], [-0.075, BRIDE]] }, foreColor: WHITE, cuff: { color: '#f4d65a', h: 0.03 }, w: 0.064, wF: 0.06 }), head: kongHead,
    face: { ...GIRL.face, rouge: true },
    faces: ['shy', 'kind', 'happy'] },

  pat: { kind: 'person', name: 'pat', height: 2.75, seed: 6400, ...GIRL, extra: { buns: { bow: PBOW } },
    legs: { ...GIRL.legs, shoe: { color: '#c8405c', len: 0.24, w: 0.072, sole: '#9c2c44' } },
    body: girlDress({ w: 0.46, d: 0.41, wj: 0.235, dj: 0.2, chima: CRIMSON, jeogori: PINK, goreum: '#c63a58' }),
    arms: girlArms(PINK, CREAM, { x: 0.315 }),
    head: { w: 0.44, d: 0.37, h: 0.76, hair: PHAIR, hairDeep: '#241a18', cut: 'long', plateTop: 0.9 },
    face: { ...GIRL.face, fringe: 'bangs', ex: 0.36, er: 0.082 },
    faces: ['eat', 'smug', 'surprised', 'shy', 'peek', 'sorry'] },

  step: { kind: 'person', name: 'step', height: 3.25, seed: 6500, skin: '#f6d2b4', neck: 1.36, step: 0.8, runAt: 5.2, armSwing: 0.7, carryYaw: 36, wearing: ['chima'], extra: { binyeo: { flower: '#f4d65a' } },
    legs: { thigh: 0.34, shin: 0.34, foot: 0.09, hipX: 0.11, w: 0.055, ankle: 0.045, color: WHITE, hidden: true, shoe: { color: WHITE, len: 0.26, w: 0.08, sole: '#e6dcc6' } },
    body: hanbok({ hip: 0.77, hem: 0.09, w: 0.56, d: 0.5, waist: 1.06, wj: 0.3, dj: 0.245, neck: 1.36, chima: PLUM, jeogori: NAVY, goreum: LILAC, pleats: 3 }),
    arms: { x: 0.395, y: 1.19, upper: 0.26, fore: 0.26, w: 0.066, wF: 0.06, sleeve: NAVY, cuff: { color: CREAM, h: 0.04 }, hand: 0.056, out: 13 },
    head: { w: 0.345, d: 0.3, h: 0.6, hair: SHAIR, hairDeep: '#221e20', cut: 'up', plateTop: 0.9, bun: 'top', bunR: 0.125 },
    face: { fringe: 'part', ex: 0.4, ey: 0.4, er: 0.07, my: 0.185, cheek: '#f0a08c', draw: marks },
    faces: ['smug', 'stern', 'shy', 'sorry', 'happy'] },

  fairy: { kind: 'person', name: 'fairy', height: 3.2, seed: 6600, skin: '#fadcc4', neck: 1.42, step: 0.7, runAt: 6, armSwing: 0.6, wearing: ['chima'], extra: { binyeo: { flower: '#f4d65a', tassel: '#7fc0e6' }, scarves: [FPINK, SKY] },
    legs: { thigh: 0.36, shin: 0.36, foot: 0.09, hipX: 0.09, w: 0.05, ankle: 0.04, color: WHITE, hidden: true, shoe: { color: WHITE, len: 0.24, w: 0.07, sole: '#e6dcc6' } },
    body: hanbok({ hip: 0.81, hem: 0.08, w: 0.43, d: 0.38, waist: 1.14, wj: 0.215, dj: 0.18, neck: 1.42, chima: SKY, jeogori: FPINK, goreum: '#7fb8e0', git: WHITE, panel: CREAM, pleats: 2 }),
    arms: { x: 0.295, y: 1.265, upper: 0.29, fore: 0.29, w: 0.06, wF: 0.056, sleeve: FPINK, cuff: { color: WHITE, h: 0.04 }, hand: 0.048, out: 16 },
    head: { w: 0.29, d: 0.26, h: 0.56, hair: FHAIR, hairDeep: '#4a382e', cut: 'up', plateTop: 0.9, bun: 'top', bunR: 0.12 },
    face: { fringe: 'part', ex: 0.4, ey: 0.4, er: 0.075, my: 0.19, draw: marks },
    looks: { kind: { eyes: 'arc', brow: [1.9, 0.3, 0.25], mouth: 'smile', talk: 'smileOpen' } },
    faces: ['kind'] },

  won: { kind: 'person', name: 'won', height: 3.4, seed: 6700, skin: '#f4cfae', neck: 1.5, step: 0.62, stepLift: 0.05, footRoll: 0.4, runAt: 6, armSwing: 0.6, leanAt: 0.17, extra: { samo: true },
    legs: { thigh: 0.38, shin: 0.38, foot: 0.11, hipX: 0.11, w: 0.062, ankle: 0.055, color: '#2a262c', hidden: true, shoe: { color: '#2a262c', len: 0.3, w: 0.09, sole: '#efe8d8' } },
    body: [{ name: 'robe', tint: BLUE, rings: [[0.17, 0.4, 0.33, 0.13], [0.7, 0.36, 0.29, 0.12], [1.05, 0.33, 0.25, 0.1], [1.34, 0.34, 0.235, 0.1], [1.42, 0.3, 0.2, 0.09], [1.455, 0.125, 0.105, 0.045]],
      paint: garment({ color: BLUE, hem: { y: 0.2, color: shade(BLUE, -0.14) }, belt: { y: 1.0, h: 0.06, color: '#2a262c', buckle: GOLD }, collar: { y: 1.425, color: WHITE },
        draw: (P, S) => { S.layer(P, GOLD, (c, f) => { if (f.side === 'f' && f.i === 2) D2.rect(c, -0.105, f.Y(1.1), 0.21, f.Y(1.3) - f.Y(1.1), 0.02); }, { lip: 0.6 });
          S.print(P, (c, f) => { if (f.side !== 'f' || f.i !== 2) return; const y = (f.Y(1.1) + f.Y(1.3)) / 2; c.fillStyle = WHITE; blob(c, [[-0.06, y - 0.03], [-0.02, y + 0.01], [0.0, y + 0.05], [0.03, y + 0.045], [0.02, y + 0.01], [0.065, y - 0.01], [0.02, y - 0.04]], 0.8); c.fillStyle = shade(GOLD, -0.3); D2.ell(c, 0.036, y + 0.05, 0.008, 0.008); c.strokeStyle = shade(GOLD, -0.25); c.lineWidth = 0.008; for (const dx of [-0.07, 0.05]) { c.beginPath(); c.arc(dx + 0.01, y - 0.065, 0.016, 3.3, 6.2); c.stroke(); } }); } }) }],
    arms: { x: 0.43, y: 1.385, upper: 0.32, fore: 0.32, w: 0.076, wF: 0.07, sleeve: BLUE, cuff: { color: CREAM, h: 0.035 }, hand: 0.06, out: 9 },
    head: { w: 0.28, d: 0.26, h: 0.5, hair: '#2c2628', hairDeep: '#1c181a', cut: 'short', plateTop: 0.74 },
    face: { fringe: 'short', ex: 0.42, ey: 0.42, er: 0.078, my: 0.2, moustache: '#2c2628', draw: marks },
    faces: ['calm', 'kind', 'worried', 'happy'] },
};
for (const s of Object.values(CAST)) s.looks = { ...LOOKS, ...(s.looks || {}) };

// ---- the tale's own parts, hung on a finished figure (README section 9, "Adding to a figure") -------------------------
const joinHead = (fig, m) => { const slot = fig.head.children.find((o) => o.userData.facets).userData.facets[0].userData.card.slot; for (const p of m.userData.facets) p.userData.card.slot = slot; };      // glued to the head
const bunRings = (r) => [[0, r * 0.62, r * 0.62, r * 0.24], [r * 0.55, r, r, r * 0.4], [r * 1.25, r * 0.92, r * 0.92, r * 0.37], [r * 1.7, r * 0.5, r * 0.5, r * 0.2]];
const hairPaint = (hair, deep) => (P, S) => { S.fill(P, hair); S.print(P, (c, f) => { if (f.kind === 'cap') return; c.strokeStyle = deep; c.globalAlpha = 0.5; c.lineWidth = 0.01; c.beginPath(); c.moveTo(-f.hw * 0.4, 0); c.lineTo(f.hw * 0.4, f.L); c.stroke(); }); };

/** One long braid down the back with a daenggi at its end: a rolled sheet on the BODY at the nape (it lies along the
 *  back when she bends, the head turns over it). */
function addBraid(fig, K, o) {
  const S = fig.spec, Hd = S.head, R = fig.rig, r = 0.062, L = 0.6, tie = o.tie || RED, q = (y, k) => [-L * y, r * k, r * k, r * k * 0.42];
  const p = pivot(R.pelvis, 0, S.neck + 0.15 - R.hipY, -(Hd.d * 0.86 + r * 0.25), `${S.name} braid`); p.rotation.x = rad(-3);
  const m = K.tube(`${S.name} braid`, [q(1, 0.36), q(0.94, 0.86), q(0.87, 0.5), q(0.8, 0.52), q(0.7, 0.98), q(0.6, 0.7), q(0.48, 1.04), q(0.36, 0.72), q(0.24, 1.06), q(0.12, 0.76), q(0, 0.86)],
    { parent: p, capBottom: true, capTop: true, tint: Hd.hair, paint: garment({ color: Hd.hair, cap: Hd.hair, blocks: [[-9, Hd.hair], [-L * 0.88, tie], [-L * 0.79, Hd.hair]],
      draw: (P, Sx) => Sx.print(P, (c, f) => { if (f.kind === 'cap' || f.i < 4) return; c.strokeStyle = Hd.hairDeep; c.globalAlpha = 0.55; c.lineWidth = 0.01; c.lineCap = 'round'; c.beginPath(); c.moveTo(-f.hw, f.L * 0.15); c.lineTo(f.hw, f.L * 0.85); c.stroke(); }) }) });
  joinHead(fig, m);
  // the daenggi: a ribbon folded in a V, its two tails hanging from the tie
  const y0 = -L * 0.83, z0 = -r * 0.62, tl = 0.2, tw = 0.05;
  const tailF = (sx) => facet(sx > 0 ? [V(0, y0, z0), V(sx * 0.03, y0 - tl, z0 - 0.045), V(sx * 0.03 + sx * tw, y0 - tl + 0.02, z0 - 0.02), V(sx * tw, y0, z0 + 0.012)] : [V(0, y0, z0), V(sx * tw, y0, z0 + 0.012), V(sx * 0.03 + sx * tw, y0 - tl + 0.02, z0 - 0.02), V(sx * 0.03, y0 - tl, z0 - 0.045)], { cut: [true, true, true, true] });
  K.sheet(`${S.name} daenggi`, [tailF(1), tailF(-1)], { parent: p, tint: tie, inside: shade(tie, -0.12), thick: 0.014, paint: (P, Sx) => Sx.fill(P, tie) });
  return p;
}
/** Two buns on top with a bow each (팥쥐). */
function addBuns(fig, K, o) {
  const S = fig.spec, Hd = S.head, r = o.r ?? 0.125, bow = o.bow || '#f08aa4', mats = { bun: null };
  for (const sx of [-1, 1]) {
    const m = K.tube(`${S.name} bun ${sx}`, bunRings(r), { parent: fig.head, x: sx * Hd.w * 0.62, y: Hd.h * 0.9, z: -Hd.d * 0.1, rz: -sx * rad(32), rx: -0.1, capTop: true, tint: Hd.hair, paint: hairPaint(Hd.hair, Hd.hairDeep), materials: mats.bun }); mats.bun = m.material; joinHead(fig, m);
    // the bow: two wings and two tails folded about the knot, in front of the bun's foot
    const b = pivot(fig.head, sx * Hd.w * 0.7, Hd.h * 0.93, Hd.d * 0.16, `${S.name} bow ${sx}`); b.rotation.set(-0.25, sx * 0.3, -sx * rad(30));
    const wing = (s) => facet(s > 0 ? [V(0, 0, 0), V(0.1, -0.05, -0.03), V(0.11, 0.06, -0.03)] : [V(0, 0, 0), V(-0.11, 0.06, -0.03), V(-0.1, -0.05, -0.03)], { cut: [true, true, true] });
    const tail = (s) => facet(s > 0 ? [V(0, 0, 0), V(0.012, -0.15, 0.03), V(0.07, -0.13, 0.012)] : [V(0, 0, 0), V(-0.07, -0.13, 0.012), V(-0.012, -0.15, 0.03)], { cut: [true, true, true] });
    K.sheet(`${S.name} bow ${sx}`, [wing(1), wing(-1), tail(1), tail(-1)], { parent: b, tint: bow, inside: shade(bow, -0.12), thick: 0.014, paint: (P, Sx) => Sx.fill(P, bow) });
  }
}
/** A binyeo through the top knot: a gold rod, a flower at its end, a tassel if asked. */
function addBinyeo(fig, K, o) {
  const S = fig.spec, Hd = S.head, r = Hd.bunR ?? 0.12, g = pivot(fig.head, 0, Hd.h * 0.985 + r * 0.78, -Hd.d * 0.12, `${S.name} binyeo`), L = r * 2 + 0.2;
  K.tube(`${S.name} binyeo`, [[-L * 0.42, 0.012, 0.012, 0.005], [L * 0.5, 0.016, 0.016, 0.006], [L * 0.58, 0.012, 0.012, 0.005]], { parent: g, rz: -rad(90), capTop: true, capBottom: true, tint: GOLD, paint: (P, Sx) => Sx.fill(P, GOLD) });
  const fl = o.flower || GOLD;
  K.card(K.piece((c, ink) => { c.fillStyle = ink(fl); for (let j = 0; j < 5; j++) D2.ell(c, Math.sin(j * 1.2566) * 0.034, 0.06 + Math.cos(j * 1.2566) * 0.034, 0.028, 0.028); c.fillStyle = ink('#d8433a', 'print'); D2.ell(c, 0, 0.06, 0.018, 0.018); }, 0.16, 0.13, `${S.name} pin flower`, { layer: { depth: 0.15 }, soft: 0.05 }),
    { parent: g, x: L * 0.58, y: -0.06, z: 0.012, ry: rad(28), thick: 0.016, name: `${S.name} pin flower`, tint: fl, rim: 0.003 });
  if (o.tassel) K.tube(`${S.name} tassel`, [[-0.2, 0.022, 0.022, 0.009], [-0.1, 0.018, 0.018, 0.007], [-0.04, 0.008, 0.008, 0.003], [0, 0.008, 0.008, 0.003]], { parent: g, x: L * 0.58, y: -0.035, z: -0.01, capBottom: true, tint: o.tassel, paint: garment({ color: o.tassel, blocks: [[-9, o.tassel], [-0.1, GOLD], [-0.085, '#d8433a'], [-0.045, GOLD]] }) });
}
/** The magistrate's samo: a black cap in two steps, two wings at the back. */
function addSamo(fig, K) {
  const S = fig.spec, { w, d, h } = S.head, y0 = 0.72 * h, c = HAT;
  const cap = K.tube(`${S.name} samo`, [[y0, w + 0.03, d + 0.035, (w + 0.03) * 0.42, 0, 0.012], [y0 + 0.15, w * 1.02, d * 1.02, w * 0.4, 0, 0.0], [y0 + 0.2, w * 0.9, d * 0.9, w * 0.36, 0, -0.01]], { parent: fig.head, capTop: true, tint: c, inside: shade(c, -0.3),
    paint: garment({ color: c, cap: c, belt: { y: y0 + 0.01, h: 0.035, color: shade(c, 0.12) } }) });
  const back = K.tube(`${S.name} samo back`, [[y0 + 0.16, w * 0.8, d * 0.46, 0.06, 0, -d * 0.5], [y0 + 0.36, w * 0.72, d * 0.42, 0.055, 0, -d * 0.52], [y0 + 0.4, w * 0.56, d * 0.32, 0.045, 0, -d * 0.52]], { parent: fig.head, capTop: true, tint: c, paint: garment({ color: c, cap: c }) });
  K.glue(K.slot(), cap, back);
  let mats = null;
  for (const sx of [-1, 1]) {      // a wing: an oval folded along its length, so it has a face from every side
    const p = pivot(fig.head, sx * w * 0.74, y0 + 0.2, -d * 1.0, `${S.name} samo wing ${sx}`); p.rotation.set(0, sx * rad(14), -sx * rad(7));
    const pts = [[0, 0.0], [0.1, 0.05], [0.26, 0.062], [0.38, 0.03], [0.4, 0.0]], up = pts.map(([x, y]) => V(sx * x, y, 0)), dn = pts.slice().reverse().map(([x, y]) => V(sx * x, -y * 0.9, -0.03 * (y / 0.062)));
    const F1 = facet(sx > 0 ? up.slice().reverse() : up, { cut: sx > 0 ? [true, true, true, true, false] : [true, true, true, true, false] }), F2 = facet(sx > 0 ? dn.slice().reverse() : dn, { cut: [true, true, true, true, false] });
    const m = K.sheet(`${S.name} samo wing ${sx}`, [F1, F2], { parent: p, tint: c, inside: shade(c, 0.1), thick: 0.016, paint: (P, Sx) => Sx.fill(P, shade(c, 0.08)) }); void mats; mats = m.material;
  }
}
/** The bride's jokduri: a small black crown with gold dots and a red bead. */
function addJokduri(fig, K) {
  const S = fig.spec, { d, h } = S.head, y0 = 0.955 * h, c = '#2a2230';
  const m = K.tube(`${S.name} jokduri`, [[y0, 0.125, 0.105, 0.045, 0, d * 0.16], [y0 + 0.1, 0.105, 0.09, 0.04, 0, d * 0.16], [y0 + 0.135, 0.07, 0.06, 0.028, 0, d * 0.16]], { parent: fig.head, capTop: true, tint: c,
    paint: garment({ color: c, cap: c, dots: { color: GOLD, r: 0.014, gap: 0.062, top: y0 + 0.09, bottom: y0 + 0.02 }, belt: { y: y0 + 0.004, h: 0.022, color: GOLD } }) });
  joinHead(fig, m);
  const bead = K.tube(`${S.name} jokduri bead`, [[y0 + 0.135, 0.02, 0.02, 0.008, 0, d * 0.16], [y0 + 0.165, 0.032, 0.032, 0.013, 0, d * 0.16], [y0 + 0.195, 0.018, 0.018, 0.007, 0, d * 0.16]], { parent: fig.head, capTop: true, tint: RED, paint: (P, Sx) => Sx.fill(P, RED) });
  joinHead(fig, bead);
}
/** The fairy's scarves: an arch behind her shoulders and two long streamers folded in a zigzag (paper streamers), each on
 *  a pivot of its own so the staging can let them float (pose key `scarf`, deg). */
function addScarves(fig, K, [c1, c2]) {
  const S = fig.spec, R = fig.rig, y = (v) => v - R.hipY, parts = [];
  // the arch: a strip over the back of the shoulders from elbow to elbow, leaning back
  const arch = pivot(R.pelvis, 0, y(S.arms.y - 0.2), -0.1, `${S.name} scarf arch`); arch.rotation.x = rad(-24);
  const A = [[-0.5, -0.06], [-0.47, 0.22], [-0.3, 0.46], [0, 0.56], [0.3, 0.46], [0.47, 0.22], [0.5, -0.06]], wd = 0.075;
  const nrm = A.map((p, i) => { const a = A[Math.max(0, i - 1)], b = A[Math.min(A.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; });
  K.sheet(`${S.name} scarf arch`, A.slice(1).map((q, i) => { const p = A[i], n0 = nrm[i], n1 = nrm[i + 1]; return facet([V(p[0] - n0[0] * wd, p[1] - n0[1] * wd, 0), V(q[0] - n1[0] * wd, q[1] - n1[1] * wd, 0), V(q[0] + n1[0] * wd, q[1] + n1[1] * wd, 0), V(p[0] + n0[0] * wd, p[1] + n0[1] * wd, 0)], { cut: [true, i === A.length - 2, true, i === 0] }); }),
    { parent: arch, tint: c2, inside: shade(c2, -0.08), thick: 0.014, paint: (P, Sx) => Sx.fill(P, c2) });
  parts.push({ p: arch, k: 0.35, rest: -24 });
  // the streamers: from each elbow down, four facets folded in a zigzag
  for (const sx of [-1, 1]) for (const [col, len, off, wdt] of [[c1, 0.95, 0, 0.085], [c2, 0.7, -0.07, 0.07]]) {
    const p = pivot(R.pelvis, sx * (0.5 + off * 0.4), y(S.arms.y - 0.25), -0.12 + off, `${S.name} streamer ${sx} ${col}`), n = 4, seg = len / n, fs = [];
    for (let i = 0; i < n; i++) { const z0 = (i % 2 ? 0.07 : -0.07) , z1 = -z0, x0 = sx * 0.03 * i, x1 = sx * 0.03 * (i + 1), a = [V(x0 - wdt, -i * seg, z0), V(x0 + wdt, -i * seg, z0), V(x1 + wdt, -(i + 1) * seg, z1), V(x1 - wdt, -(i + 1) * seg, z1)]; fs.push(facet(i % 2 ? a : a.slice().reverse(), { cut: [i % 2 ? i === 0 : i === n - 1, true, i % 2 ? i === n - 1 : i === 0, true] })); }
    K.sheet(`${S.name} streamer ${sx} ${col}`, fs, { parent: p, tint: col, inside: shade(col, -0.06), thick: 0.014, paint: (P, Sx) => Sx.fill(P, col) });
    parts.push({ p, k: 1, rest: 0, sx });
  }
  return parts;
}

/** One figure from its spec: { group, hands, pose(p), setFace(name, open, level), wear(part, on), speakerPoints(), clips() ... }.
 *  Pose keys of the tale's own, over the rig's: `floor` 0..1 (sitting down on the floor: the chima is swapped for its
 *  seated dome half way), `scarf` (deg: the fairy's scarves float). */
export function buildFigure(H, spec) {
  const fig = buildPerson(H, spec), X = spec.extra || {}, K = paperKit(H, { T: 0.028, ppu: spec.ppu ?? 240, seed: (spec.seed ?? 6000) + 50 });
  const braid = X.braid ? addBraid(fig, K, X.braid) : null;
  if (X.buns) addBuns(fig, K, X.buns);
  if (X.binyeo) addBinyeo(fig, K, X.binyeo);
  if (X.samo) addSamo(fig, K);
  if (X.jokduri) addJokduri(fig, K);
  const scarves = X.scarves ? addScarves(fig, K, X.scarves) : null;
  const pose0 = fig.pose, seated = fig.wearables.includes('seated');
  fig.pose = (p = {}) => {
    let q = p;
    if (seated) { const k = p.floor ?? 0; fig.wear('chima', k < 0.5); fig.wear('seated', k >= 0.5); if (k > 0) q = { ...p, sit: k, seat: p.seat ?? 0, tucked: k >= 0.5 ? true : p.tucked }; }
    const st = pose0(q);
    if (braid) braid.rotation.set(rad(-3 - 5 * st.env - Math.max(0, -st.lean) * 0.9), 0, rad(3.5 * st.q * st.env));
    if (scarves) for (const s of scarves) s.p.rotation.set(rad(s.rest + (p.scarf ?? 0) * s.k - 6 * st.env), 0, rad((s.sx ?? 0) * (4 + Math.abs(p.scarf ?? 0) * 0.5)));
    return st;
  };
  fig.pose({});
  return fig;
}
