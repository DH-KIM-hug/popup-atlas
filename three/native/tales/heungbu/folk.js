// 흥부와 놀부 / the cast: ONE parameterised paper person in the lion/mouse manner (toy proportions, a big readable
// head, replacement face and mouth cards per expression, the mouth on the clip envelope). Every character of the tale
// is buildFolk(H, options): Heungbu, Nolbu, Nolbu's wife, Heungbu's wife and the dokkaebi differ only in options, so
// the model can move into a shared cast library as it is.
//
// Construction (papercraft mechanisms.md section 12), about 1.9 units tall, facing +z:
//   legs   two trouser-leg cards on hip pivots (baji tied at the ankle, a rubber shoe), or a skirt (chima): a bell
//          card with its profile card behind it (a T) and two shoe tips
//   body   the jacket (jeogori) as a frontal card with its profile card behind it (a T); belly = Nolbu's girth
//   arms   wide sleeves on shoulder pivots, turned a little about their length (never edge-on)
//   head   on a neck pivot: a frontal FACE card (one per expression: eyes, brows, cheeks, hair printed), a MOUTH card
//          a hair in front of it (one per mouth, moustache printed on it), the skull's profile behind (a T), ears;
//          hair: a topknot, a bun with a pin, a gat (brim + crown), or wild hair and a horn
//   extra  overlays shown by pose: rice grains on a cheek, mud splashes; a hand frame to hold props
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the face card + the mouth card at rest + the mouth on a loud syllable. */
export const FOLK_FACES = {
  smile:     { face: 'smile',     mouth: 'smile', talk: 'open' },
  joy:       { face: 'joy',       mouth: 'grin',  talk: 'grin' },
  sad:       { face: 'sad',       mouth: 'frown', talk: 'sadopen' },
  worried:   { face: 'worried',   mouth: 'wavy',  talk: 'sadopen' },
  surprised: { face: 'surprised', mouth: 'o',     talk: 'O' },
  angry:     { face: 'angry',     mouth: 'frown', talk: 'shout' },
  greedy:    { face: 'greedy',    mouth: 'smirk', talk: 'grin' },
  scared:    { face: 'scared',    mouth: 'wavy',  talk: 'O' },
  cry:       { face: 'cry',       mouth: 'wavy',  talk: 'sadopen' },
  grumpy:    { face: 'grumpy',    mouth: 'frown', talk: 'shout' },
  ashamed:   { face: 'ashamed',   mouth: 'frown', talk: 'sadopen' },
  sleepy:    { face: 'ashamed',   mouth: 'smile', talk: 'open' },
};
const MOUTHS = ['smile', 'grin', 'frown', 'wavy', 'o', 'smirk', 'open', 'sadopen', 'O', 'shout'];

/** The tale's people (options for buildFolk). */
export const CAST = {
  heung: { name: 'heung', coat: '#efe6cf', coatDeep: '#d8ccb0', trim: '#fbf7ec', pants: '#e6dcc2', tie: '#9b8a6a', patches: ['#c9a87a', '#a9b98a'], hair: 'topknot', band: '#3a2a20', skin: '#f2cfa8' },
  nol: { name: 'nol', coat: '#5a62b0', coatDeep: '#454c92', trim: '#f4efe0', pants: '#8b5aa0', tie: '#3a2a50', sash: '#e2b440', belly: 0.22, hair: 'gat', beard: 'moustache', brows: 1.4, skin: '#efc69e' },
  nwife: { name: 'nwife', coat: '#f2c84a', coatDeep: '#d9ac2e', trim: '#fbf7ec', ribbon: '#c8365a', skirt: '#c4437a', skirtDeep: '#a3305f', hair: 'bun', pin: '#e2b440', skin: '#f2cca4', brows: 1.2 },
  hwife: { name: 'hwife', coat: '#f6efdc', coatDeep: '#ddd2b6', trim: '#ffffff', ribbon: '#7a6aa8', skirt: '#7d9ccc', skirtDeep: '#6582b2', hair: 'bun', pin: '#b98a5a', skin: '#f3d0aa', patches: ['#c9b88f'] },
  kid1: { name: 'kid1', coat: '#f2e6c8', coatDeep: '#dccfae', trim: '#fffaf0', pants: '#a9c0d8', tie: '#7a8aa0', patches: ['#d8b98a'], hair: 'topknot', skin: '#f4d2ae', scale: 0.6 },
  kid2: { name: 'kid2', coat: '#f6dc9a', coatDeep: '#e2c278', trim: '#fffaf0', ribbon: '#e05a5a', skirt: '#ec8f6e', skirtDeep: '#d4704f', hair: 'bun', pin: '#e05a5a', skin: '#f4d2ae', scale: 0.58 },
  dok: { name: 'dok', coat: null, skin: '#e0674c', skinDeep: '#c24e38', pants: '#f0a83a', stripes: '#3a2414', tie: '#3a2414', hair: 'wild', horn: '#f3dc8a', brows: 1.6, scale: 1.12, club: true },
};

export function buildFolk(H, o) {
  const K = actorKit(H, { T: 0.035, ppu: 210, edge: 0.012, edgeColor: P2.shade(o.coat || o.skin, 0.12), depth: 0.3, shade: '#3a2414' });
  const T = K.T, GAP = 0.014, g = new THREE.Group(); g.name = o.name;
  const S = o.scale || 1; g.scale.setScalar(S);
  const hop = pivot(g, 0, 0, 0, `${o.name} hop`), tilt = pivot(hop, 0, 0.6, 0, `${o.name} tilt`);
  const Y = (y) => y - 0.6;                                      // body height -> tilt-local
  const ink0 = '#2a1a10', skin = o.skin, skinDeep = o.skinDeep || P2.shade(skin, -0.12), skirt = !!o.skirt, belly = o.belly || 0, bare = !o.coat;
  const cloth = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2414', { alpha: 0.18, blurPx: 7 }); };
  const part = (draw, w, h, y0, name, opts = {}) => K.piece((c, ink) => { c.translate(0, -y0); draw(c, ink); }, w, h, name, { layer: { depth: 0.8 }, ...opts });

  // ---- legs or skirt ------------------------------------------------------------------------------------------------------
  const legs = [];
  const shoe = (c, ink, x, y) => { c.fillStyle = ink(o.shoe || '#f6f2e8'); blob(c, [[x - 0.11, y], [x - 0.12, y + 0.07], [x, y + 0.1], [x + 0.1, y + 0.08], [x + 0.15, y + 0.11], [x + 0.13, y + 0.02]]); };
  if (!skirt) {
    for (const sd of [-1, 1]) {
      const p = pivot(hop, sd * 0.15, 0.62, 0, `${o.name} leg ${sd}`);
      const lp = part((c, ink) => {
        c.fillStyle = ink(o.pants); blob(c, [[-0.13, -0.02], [-0.15, -0.3], [-0.09, -0.5], [0.09, -0.5], [0.15, -0.3], [0.13, -0.02], [0, 0.03]]);
        if (o.stripes) { c.fillStyle = ink(o.stripes, 'print'); for (const y of [-0.08, -0.2, -0.32, -0.43]) blob(c, [[-0.14, y], [-0.02, y + 0.03], [0.06, y - 0.01], [-0.12, y - 0.04]]); }
        c.fillStyle = ink(o.tie || '#8a7a5a'); D2.rect(c, -0.09, -0.53, 0.18, 0.05);
        c.fillStyle = ink(bare ? skin : '#f8f4ea'); D2.rect(c, -0.06, -0.58, 0.12, 0.06);
        shoe(c, ink, 0, -0.62, sd);
      }, 0.4, 0.72, -0.66, `${o.name} leg`);
      K.card(lp, { parent: p, y: -0.66, z: 0, name: `${o.name} leg ${sd}`, back: cloth(P2.shade(o.pants, -0.08)) });
      legs.push(p);
    }
  } else {
    const SK = sym([[0, 1.0], [0.2, 0.99], [0.27, 0.8], [0.35, 0.4], [0.4, 0.1], [0.38, 0.06], [0, 0.05]]);
    const sp = part((c, ink) => {
      c.fillStyle = ink(o.skirt); blob(c, SK);
      c.fillStyle = ink(P2.shade(o.skirt, 0.08), 'print'); for (const x of [-0.2, -0.07, 0.07, 0.2]) D2.rect(c, x - 0.008, 0.08, 0.016, 0.8);   // pleats
      c.fillStyle = ink(o.skirtDeep || P2.shade(o.skirt, -0.15)); D2.rect(c, -0.4, 0.05, 0.8, 0.07);
    }, 0.9, 1.0, 0.0, `${o.name} skirt`);
    K.card(sp, { parent: tilt, y: Y(0), z: 0.06, name: `${o.name} skirt`, back: cloth(o.skirtDeep || o.skirt) });
    const side = [[0.0, 0.05], [0.0, 1.0], [-0.17, 0.98], [-0.26, 0.6], [-0.3, 0.06]];
    K.card([side.map(([x, y]) => [x + 0.05, y]), cloth(P2.shade(o.skirt, -0.06))], { parent: tilt, y: Y(0), z: 0.06 - T / 2 - GAP, ry: PROFILE, name: `${o.name} skirt side` });
    for (const sd of [-1, 1]) { const p = pivot(hop, sd * 0.13, 0.0, 0.2, `${o.name} foot ${sd}`); K.card(part((c, ink) => shoe(c, ink, 0, 0.0, sd), 0.36, 0.14, 0, `${o.name} shoe`), { parent: p, name: `${o.name} shoe ${sd}` }); legs.push(p); }
  }

  // ---- the jacket: a frontal card and its profile behind (a T) --------------------------------------------------------------
  const top = 1.15, hem = skirt ? 0.86 : 0.5, wB = 0.36 + belly, ZB = 0.07;
  const bodyPts = sym([[0, top], [0.16, top], [0.31, top - 0.06], [0.34, top - 0.2], [0.34 + belly * 0.6, (top + hem) / 2], [wB, hem + 0.06], [wB - 0.02, hem], [0, hem - 0.01]]);
  const bodyFront = part((c, ink) => {
    c.fillStyle = ink(bare ? skin : o.coat); blob(c, bodyPts);
    if (bare) { c.fillStyle = ink(skinDeep, 'print'); D2.ell(c, -0.1, top - 0.25, 0.08, 0.04); D2.ell(c, 0.1, top - 0.25, 0.08, 0.04); c.fillStyle = ink('#f0a83a'); blob(c, sym([[0, top - 0.3], [0.12, top - 0.28], [0.3, top - 0.4], [0.34, hem + 0.05], [0, hem - 0.01]])); c.fillStyle = ink(o.stripes, 'print'); for (const y of [top - 0.42, top - 0.52]) blob(c, [[-0.3, y], [-0.1, y + 0.04], [0.1, y - 0.02], [-0.28, y - 0.05]]); return; }
    if (o.patches) { c.fillStyle = ink(o.patches[0], 'print'); D2.rect(c, 0.08, hem + 0.12, 0.13, 0.11); if (o.patches[1]) { c.fillStyle = ink(o.patches[1], 'print'); D2.rect(c, -0.26, hem + 0.24, 0.1, 0.12); } c.strokeStyle = ink('#8a7a5a', 'print'); }
    // the collar (git) crossing left over right, the white dongjeong on it, the ribbon (goreum)
    c.fillStyle = ink(o.coatDeep || P2.shade(o.coat, -0.1)); blob(c, [[-0.16, top], [-0.08, top], [0.14, hem + (skirt ? 0.05 : 0.18)], [0.06, hem + (skirt ? 0.0 : 0.1)]]);
    c.fillStyle = ink(o.trim); blob(c, [[-0.15, top], [-0.1, top], [0.02, top - 0.17], [-0.03, top - 0.2]]);
    c.fillStyle = ink(o.ribbon || o.coatDeep || P2.shade(o.coat, -0.15)); ribbon(c, [[0.06, top - 0.24], [0.1, top - 0.4], [0.07, top - 0.55]], 0.06, 0.05); ribbon(c, [[0.06, top - 0.24], [0.16, top - 0.36], [0.17, top - 0.47]], 0.05, 0.04);
    if (o.sash) { c.fillStyle = ink(o.sash); D2.rect(c, -wB, hem + 0.12, wB * 2, 0.07); }
  }, 1.0 + belly * 2, 0.75, hem - 0.04, `${o.name} body`);
  K.card(bodyFront, { parent: tilt, y: Y(hem - 0.04), z: ZB, name: `${o.name} body`, back: cloth(bare ? skinDeep : (o.coatDeep || o.coat)) });
  const SIDE = [[0.04, hem], [0.04, top], [-0.12, top], [-0.2, top - 0.15], [-0.22 - belly * 0.3, (top + hem) / 2], [-0.2, hem]].map(([x, y]) => [x + belly * 0.5, y]);
  const bodySide = K.card([SIDE, cloth(bare ? skinDeep : (o.coatDeep || o.coat))], { parent: tilt, y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, name: `${o.name} body side` });

  // ---- arms: wide sleeves on shoulder pivots --------------------------------------------------------------------------------
  const hands = [];
  const arms = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * (0.33 + belly * 0.3), Y(top - 0.06), ZB + 0.04, `${o.name} arm ${sd}`);
    const ap = part((c, ink) => {
      c.fillStyle = ink(bare ? skin : o.coat); ribbon(c, [[0, 0], [0.02, -0.2], [0, -0.4]], 0.16, bare ? 0.13 : 0.24);
      if (!bare) { c.fillStyle = ink(o.trim); D2.rect(c, -0.12, -0.44, 0.24, 0.05); }
      c.fillStyle = ink(skin); D2.ell(c, 0, -0.5, 0.075, 0.08);
    }, 0.36, 0.66, -0.6, `${o.name} arm`);
    K.card(ap, { parent: p, y: -0.6, ry: sd * rad(28), name: `${o.name} arm ${sd}`, back: cloth(bare ? skinDeep : (o.coatDeep || o.coat), 0.02) });
    const hand = pivot(p, 0, -0.5, 0.05, `${o.name} hand ${sd}`); hands.push(hand);
    return p;
  });
  // the dokkaebi's club, in the right hand
  if (o.club) {
    const cl = part((c, ink) => { c.fillStyle = ink('#9a6a3a'); blob(c, [[-0.04, -0.1], [-0.05, 0.3], [-0.13, 0.62], [-0.1, 0.8], [0.1, 0.8], [0.13, 0.62], [0.05, 0.3], [0.04, -0.1]]); c.fillStyle = ink('#e8d29a'); for (const [x, y] of [[-0.06, 0.5], [0.06, 0.6], [-0.04, 0.7], [0.07, 0.42]]) D2.ell(c, x, y, 0.03, 0.03); }, 0.36, 0.96, -0.12, `${o.name} club`);
    K.card(cl, { parent: hands[1], y: 0.1, z: 0.06, rz: Math.PI, name: `${o.name} club` });   // it hangs from the fist: a raised arm holds it up overhead
  }

  // ---- the head ---------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(top - 0.02), 0.03, `${o.name} neck`), head = pivot(neck, 0, 0, 0, `${o.name} head`);
  const ZF = 0.1, FC = [0, 0.38], FR = [0.36, 0.355];
  const hairCol = o.hairCol || '#2a2018', bw = 0.024 * (o.brows || 1);
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.13, y = 0.4;
    const hi = (r) => { c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, x - 0.012, y + 0.016, r, r); };
    if (kind === 'joy' || kind === 'cry') { line(c, ink, ink0, 0.024, [[x - 0.055, y - 0.015], [x, y + 0.045], [x + 0.055, y - 0.015]]); if (kind === 'cry') { c.fillStyle = ink('#9fd0e8', 'print'); D2.ell(c, x + sx * 0.02, y - 0.09, 0.022, 0.035); D2.ell(c, x + sx * 0.035, y - 0.16, 0.016, 0.026); } return; }
    if (kind === 'ashamed') { line(c, ink, ink0, 0.022, [[x - 0.05, y + 0.005], [x, y - 0.03], [x + 0.05, y + 0.005]]); return; }
    if (kind === 'greedy' || kind === 'grumpy') { c.fillStyle = ink(ink0, 'print'); D2.ell(c, x, y - 0.008, 0.042, 0.03); c.fillStyle = ink(skin, 'print'); D2.rect(c, x - 0.06, y + 0.004, 0.12, 0.05); line(c, ink, ink0, 0.018, [[x - 0.055, y + 0.008], [x + 0.055, y + 0.008]], false); hi(0.008); return; }
    if (kind === 'surprised' || kind === 'scared') { c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, x, y, 0.06, 0.068); c.fillStyle = ink(ink0, 'print'); D2.ell(c, x, y, 0.032, 0.036); hi(0.01); return; }
    const r = kind === 'worried' ? 0.044 : 0.04;
    c.fillStyle = ink(ink0, 'print'); D2.ell(c, x, y, r * 0.9, r * 1.08); hi(0.013);
  };
  const brow = (c, ink, kind, sx) => {
    const x = sx * 0.13, y = 0.505;
    const at = (lift, tilt) => line(c, ink, o.hair === 'wild' ? '#1a1008' : '#3a2a20', bw, [[x - sx * 0.06, y + lift + tilt * 0.03], [x + sx * 0.06, y + lift - tilt * 0.03]], false);   // tilt > 0: inner end up
    if (kind === 'sad' || kind === 'worried' || kind === 'cry' || kind === 'ashamed' || kind === 'scared') at(0.0, 1.1);
    else if (kind === 'angry' || kind === 'grumpy' || kind === 'greedy') at(-0.015, -1.0);
    else if (kind === 'surprised') at(0.045, 0);
    else if (kind === 'joy') at(0.02, 0.2);
    else at(0.005, 0.15);
  };
  const FACE_KINDS = [...new Set(Object.values(FOLK_FACES).map((f) => f.face))];
  const faceDraw = (kind) => (c, ink) => {
    // hair behind the face's edge (a wider cut layer), then the face
    c.fillStyle = ink(hairCol);
    if (o.hair === 'bun') { blob(c, [[-0.4, 0.22], [-0.41, 0.5], [-0.3, 0.72], [0, 0.79], [0.3, 0.72], [0.41, 0.5], [0.4, 0.22], [0.3, 0.3], [0, 0.6], [-0.3, 0.3]]); D2.ell(c, 0.36, 0.16, 0.13, 0.11); }
    else if (o.hair === 'wild') blob(c, [[-0.42, 0.3], [-0.5, 0.55], [-0.36, 0.62], [-0.42, 0.8], [-0.2, 0.74], [-0.12, 0.9], [0.04, 0.78], [0.2, 0.9], [0.26, 0.74], [0.46, 0.8], [0.38, 0.6], [0.5, 0.52], [0.42, 0.3], [0, 0.6]], 0.6);
    else blob(c, [[-0.37, 0.4], [-0.33, 0.66], [-0.15, 0.77], [0.15, 0.77], [0.33, 0.66], [0.37, 0.4], [0, 0.62]]);
    c.fillStyle = ink(skin); D2.ell(c, FC[0], FC[1], FR[0], FR[1]);
    c.fillStyle = ink(skin); D2.ell(c, -0.36, 0.36, 0.06, 0.08); D2.ell(c, 0.36, 0.36, 0.06, 0.08);                       // ears
    c.fillStyle = ink(hairCol, 'print');                                                                               // the hairline
    if (o.hair === 'bun') { blob(c, [[-0.36, 0.42], [-0.3, 0.64], [-0.1, 0.73], [0, 0.66], [0.1, 0.73], [0.3, 0.64], [0.36, 0.42], [0.26, 0.56], [0.02, 0.6], [-0.02, 0.6], [-0.26, 0.56]]); }
    else if (o.hair === 'wild') blob(c, [[-0.34, 0.5], [-0.2, 0.7], [0, 0.73], [0.2, 0.7], [0.34, 0.5], [0.2, 0.6], [0, 0.62], [-0.2, 0.6]]);
    else { blob(c, [[-0.34, 0.5], [-0.25, 0.68], [0, 0.735], [0.25, 0.68], [0.34, 0.5], [0.2, 0.6], [0, 0.63], [-0.2, 0.6]]); if (o.band) { c.fillStyle = ink(o.band, 'print'); blob(c, [[-0.35, 0.5], [-0.3, 0.6], [0, 0.645], [0.3, 0.6], [0.35, 0.5], [0.3, 0.54], [0, 0.585], [-0.3, 0.54]]); } }
    c.fillStyle = ink(o.cheek || '#f2a093', 'print'); D2.ell(c, -0.22, 0.28, 0.06, 0.04); D2.ell(c, 0.22, 0.28, 0.06, 0.04);
    if (o.hair === 'gat') { line(c, ink, '#2a2420', 0.012, [[-0.3, 0.55], [-0.27, 0.2], [-0.12, 0.04]]); line(c, ink, '#2a2420', 0.012, [[0.3, 0.55], [0.27, 0.2], [0.12, 0.04]]); }   // the gat's strings
    c.fillStyle = ink(skinDeep, 'print'); D2.ell(c, 0, 0.32, 0.035, 0.028);                                              // the nose
    if (o.beard === 'moustache') { c.fillStyle = ink('#2a2018', 'print'); blob(c, [[-0.13, 0.25], [-0.07, 0.29], [0, 0.272], [0.07, 0.29], [0.13, 0.25], [0.07, 0.268], [0, 0.258], [-0.07, 0.268]]); }
    eye(c, ink, kind, -1); eye(c, ink, kind, 1); brow(c, ink, kind, -1); brow(c, ink, kind, 1);
  };
  const face = K.faces(FACE_KINDS, (kind) => part(faceDraw(kind), 1.06, 0.98, -0.06, `${o.name} face ${kind}`), { parent: head, z: ZF, y: -0.06, name: `${o.name} face`, back: cloth(hairCol, 0.03) });
  // the mouth: a small card in front of the face
  const mouthDraw = (kind) => (c, ink) => {
    const my = 0.2, mo = '#6e2620', tg = '#e88a80';
    const cut = (pts, w = 0.026) => { c.strokeStyle = ink(mo); c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); if (pts.length === 3) c.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); else for (const q of pts.slice(1)) c.lineTo(q[0], q[1]); c.stroke(); };
    if (kind === 'smile') cut([[-0.05, my + 0.012], [0, my - 0.03], [0.05, my + 0.012]]);
    else if (kind === 'frown') cut([[-0.045, my - 0.018], [0, my + 0.012], [0.045, my - 0.018]]);
    else if (kind === 'wavy') cut([[-0.05, my - 0.004], [-0.025, my + 0.01], [0, my - 0.008], [0.025, my + 0.01], [0.05, my - 0.004]], 0.022);
    else if (kind === 'smirk') cut([[-0.05, my - 0.002], [0.01, my - 0.018], [0.055, my + 0.02]]);
    else if (kind === 'o') { c.fillStyle = ink(mo); D2.ell(c, 0, my - 0.01, 0.022, 0.026); }
    else {
      const w = { grin: 0.062, open: 0.042, sadopen: 0.046, O: 0.036, shout: 0.062 }[kind], h = { grin: 0.05, open: 0.04, sadopen: 0.036, O: 0.055, shout: 0.065 }[kind];
      c.fillStyle = ink(mo);
      if (kind === 'grin') { c.beginPath(); c.moveTo(-w, my + 0.012); c.lineTo(w, my + 0.012); c.bezierCurveTo(w, my - h * 1.3, -w, my - h * 1.3, -w, my + 0.012); c.fill(); }
      else if (kind === 'sadopen') { c.beginPath(); c.moveTo(-w, my - 0.025); c.bezierCurveTo(-w, my + 0.03, w, my + 0.03, w, my - 0.025); c.closePath(); c.fill(); }
      else if (kind === 'shout') { c.beginPath(); c.moveTo(-w, my + 0.02); c.lineTo(w, my + 0.02); c.lineTo(w * 0.6, my - h); c.lineTo(-w * 0.6, my - h); c.closePath(); c.fill(); }
      else D2.ell(c, 0, my - 0.01, w, h / 2 + 0.008);
      if (kind !== 'sadopen') { c.fillStyle = ink(tg, 'print'); D2.ell(c, 0, my - h * 0.55, w * 0.5, 0.013); }
      if (o.hair === 'wild' && kind === 'shout') { c.fillStyle = ink('#fffaf0', 'print'); for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 0.04, my + 0.02); c.lineTo(sx * 0.025, my - 0.012); c.lineTo(sx * 0.01, my + 0.02); c.fill(); } }   // fangs
    }
  };
  const mouth = K.faces(MOUTHS, (kind) => part(mouthDraw(kind), 0.3, 0.2, 0.1, `${o.name} mouth ${kind}`, { soft: 0.08 }), { parent: head, z: ZF + 0.03, y: 0.1, name: `${o.name} mouth`, back: (P) => P.fill('#5a201a'), rim: 0.004 });
  // the skull's profile behind the face (a T)
  const skullPts = [[0.02, 0.06], [0.02, 0.7], [-0.14, 0.74], [-0.3, 0.64], [-0.36, 0.42], [-0.3, 0.18], [-0.14, 0.05]];
  const skull = K.card([skullPts, cloth(hairCol, 0.03)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${o.name} skull`, rim: 0.006 });
  const collar = K.card([sym([[0, 0.12], [0.08, 0.12], [0.1, 0.0], [0, 0.0]]), cloth(skin)], { parent: tilt, y: Y(top - 0.06), z: ZB - 0.02, name: `${o.name} neck`, back: cloth(skin), rim: 0.006 });
  slotted(9500 + (o.name.charCodeAt(0) % 97), bodySide, skull, collar);
  // hair pieces
  if (o.hair === 'topknot') K.card(part((c, ink) => { c.fillStyle = ink(hairCol); blob(c, [[-0.07, 0.72], [-0.08, 0.84], [-0.03, 0.9], [0.03, 0.9], [0.08, 0.84], [0.07, 0.72]]); c.fillStyle = ink('#c9a24a', 'print'); D2.rect(c, -0.1, 0.8, 0.2, 0.025); }, 0.3, 0.24, 0.68, `${o.name} topknot`), { parent: head, y: 0.68, z: ZF - 0.05, name: `${o.name} topknot` });
  if (o.hair === 'bun') { const bp = part((c, ink) => { c.fillStyle = ink(hairCol); D2.ell(c, 0, 0.3, 0.17, 0.12); c.fillStyle = ink(o.pin || '#e2b440'); D2.rect(c, -0.32, 0.28, 0.64, 0.035); }, 0.7, 0.3, 0.15, `${o.name} bun`); K.card(bp, { parent: head, y: 0.15, z: ZF - 0.16, name: `${o.name} bun`, back: cloth(hairCol) }); }
  if (o.hair === 'gat') {
    const brim = part((c, ink) => { c.fillStyle = ink('#2b2724'); D2.ell(c, 0, 0.0, 0.56, 0.42); c.fillStyle = ink('#3e3934', 'print'); D2.ell(c, 0, 0.0, 0.4, 0.3); }, 1.16, 0.88, -0.44, `${o.name} gat brim`, { soft: 0.1 });
    K.card(brim, { parent: head, y: 0.66, z: ZF - 0.12, rx: -Math.PI / 2 + rad(8), name: `${o.name} gat brim` });
    const crown = part((c, ink) => { c.fillStyle = ink('#2b2724'); blob(c, [[-0.2, 0.66], [-0.17, 0.98], [0.17, 0.98], [0.2, 0.66]], 0.3); c.fillStyle = ink('#4a443e', 'print'); D2.rect(c, -0.19, 0.7, 0.38, 0.04); }, 0.5, 0.4, 0.62, `${o.name} gat crown`);
    const cr = K.card(crown, { parent: head, y: 0.62, z: ZF - 0.12, name: `${o.name} gat crown` });
    const crs = K.card([[[0.2, 0.0], [0.17, 0.36], [-0.17, 0.36], [-0.2, 0.0]], cloth('#2b2724', 0.03)], { parent: head, y: 0.66, z: ZF - 0.12 - T / 2 - GAP, ry: PROFILE, name: `${o.name} gat crown side` });
    slotted(9600, cr, crs);
  }
  if (o.horn) { const hp = part((c, ink) => { c.fillStyle = ink(o.horn); blob(c, [[-0.08, 0.7], [-0.05, 0.86], [0.0, 1.0], [0.05, 0.86], [0.08, 0.7]], 0.4); c.fillStyle = ink(P2.shade(o.horn, -0.15), 'print'); D2.rect(c, -0.07, 0.76, 0.14, 0.02); }, 0.24, 0.36, 0.66, `${o.name} horn`); K.card(hp, { parent: head, y: 0.66, z: ZF - 0.04, name: `${o.name} horn` }); }
  // overlays: rice grains on the cheek, mud splashes
  const rice = K.card(part((c, ink) => { c.fillStyle = ink('#fffdf6'); for (const [x, y, a] of [[0.2, 0.25, 0.4], [0.232, 0.27, -0.3], [0.21, 0.288, 1.2], [0.248, 0.244, 0.9]]) D2.ell(c, x, y, 0.024, 0.015, a); }, 0.7, 0.2, 0.15, `${o.name} rice`, { soft: 0 }), { parent: head, y: 0.15, z: ZF + 0.03, name: `${o.name} rice`, back: false, rim: 0.003 });
  rice.visible = false;
  const mudCol = '#7a5a36';
  const mudFace = K.card(part((c, ink) => { c.fillStyle = ink(mudCol); blob(c, [[-0.33, 0.1], [-0.34, 0.24], [-0.27, 0.27], [-0.2, 0.2], [-0.12, 0.12], [-0.02, 0.07], [0.08, 0.05], [0.0, 0.02], [-0.18, 0.04]]); c.fillStyle = ink('#5e4428', 'print'); D2.ell(c, -0.26, 0.17, 0.03, 0.025); D2.ell(c, -0.1, 0.08, 0.02, 0.016); }, 0.8, 0.7, 0.05, `${o.name} mud face`, { soft: 0 }), { parent: head, y: 0.05, z: ZF + 0.026, name: `${o.name} mud face`, back: false, rim: 0.004 });
  const mudBody = K.card(part((c, ink) => { const k = 1 + belly * 1.6; c.fillStyle = ink(mudCol); blob(c, [[-0.3 * k, 0.56], [-0.29 * k, 0.76], [-0.2 * k, 0.84], [-0.1 * k, 0.78], [0.0, 0.9], [0.12 * k, 0.83], [0.24 * k, 0.88], [0.31 * k, 0.72], [0.3 * k, 0.56], [0.2 * k, 0.6], [0.1 * k, 0.53], [0.0, 0.6], [-0.12 * k, 0.53], [-0.21 * k, 0.6]]); c.fillStyle = ink('#5e4428', 'print'); for (const [x, y, r] of [[-0.15, 0.7, 0.04], [0.12, 0.66, 0.05], [0.0, 0.8, 0.03], [0.22, 0.74, 0.03]]) D2.ell(c, x * k, y, r, r * 0.8); }, 0.8 + belly * 1.2, 0.5, 0.5, `${o.name} mud body`, { soft: 0 }), { parent: tilt, y: Y(0.5), z: ZB + 0.03 + belly * 0.0, name: `${o.name} mud body`, back: false, rim: 0.004 });
  mudFace.visible = mudBody.visible = false;

  const ZC = ZF;
  const P = {
    group: g, hop, tilt, neck, head, arms, legs, hands, face, mouth, expr: null, height: 1.9 * S,
    /** The expression by name (FOLK_FACES); open = the mouth on a loud syllable. */
    setFace(name, open = false) { const f = FOLK_FACES[name]; if (!f) throw new Error(`${o.name}: no expression "${name}"`); face.show(f.face); mouth.show(open ? f.talk : f.mouth); P.expr = name; },
    /**
     * Pose: y (hop), lean / sway (deg), headYaw / headPitch (+ down) / headRoll (deg), armL / armR: [swing (+ forward,
     * up), out (deg sideways up)], step (-1..1: the legs apart), legL / legR (deg), shake [dx, dz], rice, mud (bool).
     */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(6) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0;
      if (!skirt) { legs[0].rotation.x = rad(p.legL ?? -26 * st); legs[1].rotation.x = rad(p.legR ?? 26 * st); }
      else { legs[0].position.z = 0.2 + 0.07 * st; legs[1].position.z = 0.2 - 0.07 * st; }
      rice.visible = !!p.rice; mudFace.visible = mudBody.visible = !!p.mud;
    },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = 0.38, z = ZC, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    handPoint(i = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return hands[i].localToWorld(out.set(0, 0, 0)); },
    clips: () => clips(g),
  };
  P.setFace('smile'); P.pose({});
  return P;
}
