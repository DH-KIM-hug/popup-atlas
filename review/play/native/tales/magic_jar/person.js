// 요술 항아리 / the people: ONE parameterised paper model for every person of the tale (the farmer, his wife, the rich
// man, the rich man's father; the father's seven copies are clones of him that share his prints). Built in code, no
// generated images. Who they are follows 톡톡 동화극장's cast (a kind farmer in cream and earth brown with a white
// headband; his wife in peach and indigo with her hair in a bun; the greedy rich man in a red robe with gold clouds and
// a black gat; an old father with white hair and beard), never its art.
//
// Construction (papercraft mechanisms.md section 12), toy proportions, about 2.3 units to the top of the head:
//   body   a frontal card (jacket, robe or skirt) with its profile card right behind it (a T)
//   legs   trouser legs with the shoe on hip pivots (the wife's chima reaches the page: no legs)
//   arms   sleeves with the hand on shoulder pivots beside the body; hand(i) = a frame at the hand for props
//   head   on a neck pivot: a frontal FACE card per expression (replacement faces, eyes + brows + mouth printed), an
//          OPEN-mouth twin of each for the loud syllables, the skull's profile behind (a T), hair / bun / hat cards
// Options (style): colours, hair 'band' | 'bun' | 'gat' | 'old', belly, robe, skirt, height. The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes, brows [lift, tilt (+ = inner end up)], the mouth closed and on a loud syllable. */
export const EXPR = {
  calm:    { eye: 'dot',   brow: [0.0, 0.0],   m: 'smile', o: 'open' },
  smile:   { eye: 'arc',   brow: [0.02, 0.0],  m: 'smile', o: 'grin' },
  joy:     { eye: 'arc',   brow: [0.05, -0.2], m: 'grin',  o: 'grin' },
  wow:     { eye: 'wide',  brow: [0.08, -0.3], m: 'o',     o: 'O' },
  worried: { eye: 'dot',   brow: [0.03, 1.0],  m: 'wavy',  o: 'oval' },
  cross:   { eye: 'dot',   brow: [-0.01, -1.1], m: 'frown', o: 'shout' },
  sly:     { eye: 'half',  brow: [0.02, -0.6], m: 'smirk', o: 'grin' },
  effort:  { eye: 'shut',  brow: [0.0, -0.9],  m: 'teeth', o: 'shout' },
  sad:     { eye: 'droop', brow: [0.02, 1.1],  m: 'frown', o: 'oval' },
  panic:   { eye: 'fear',  brow: [0.07, 1.2],  m: 'wavy',  o: 'O' },
};
export const FACE_NAMES = Object.keys(EXPR);

/** The four people of the tale, as options of one model. */
export const STYLES = {
  farmer: { top: INK.farmerTop, topDeep: INK.farmerTopDeep, pants: INK.farmerPants, pantsDeep: INK.farmerPantsDeep, tie: INK.sash, hair: 'band', legH: 0.58, bodyH: 0.84, w: 0.36, edge: '#e8dcc0' },
  wife:   { top: INK.wifeTop, topDeep: INK.wifeTopDeep, skirt: INK.wifeSkirt, skirtDeep: INK.wifeSkirtDeep, tie: INK.ribbon, hair: 'bun', legH: 0.0, bodyH: 1.36, w: 0.33, edge: '#eec9b0', scale: 0.94 },
  rich:   { top: INK.richRobe, topDeep: INK.richRobeDeep, pants: INK.dadPants, pantsDeep: INK.greyDeep, tie: INK.richSash, robe: true, belly: 0.16, hair: 'gat', legH: 0.36, bodyH: 1.04, w: 0.42, edge: '#d88a7e' },
  father: { top: INK.dadTop, topDeep: INK.dadTopDeep, vest: INK.dadVest, vestDeep: INK.dadVestDeep, pants: INK.dadPants, pantsDeep: INK.greyDeep, tie: INK.dadVestDeep, hair: 'old', legH: 0.52, bodyH: 0.8, w: 0.35, edge: '#e2ddd2', scale: 0.92 },
};

export function buildPerson(H, who, opt = {}) {
  const S = { ...STYLES[who], ...opt };
  const K = actorKit(H, { T: 0.035, ppu: 200, edge: 0.012, edgeColor: S.edge, depth: 0.3, shade: '#4a2a18' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = who;
  const root = pivot(g, 0, 0, 0, `${who} root`); root.scale.setScalar(S.scale || 1);   // a fixed size per person, set once at build
  const hop = pivot(root, 0, 0, 0, `${who} hop`), LH = S.legH, BH = S.bodyH, W = S.w;
  const tilt = pivot(hop, 0, Math.max(0.3, LH), 0, `${who} tilt`);                       // leans about the hips
  const Yt = (y) => y - Math.max(0.3, LH);                                                // model height -> tilt-local
  const cloth = (col, k = 0.04) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a2a18', { alpha: 0.18, blurPx: 7 }); };
  const ZB = 0.09, TOP = LH + BH;                                                         // the front card's plane; the shoulders' height

  // ---- the legs (trousers and shoes) on hip pivots ------------------------------------------------------------------
  const legs = [];
  if (LH > 0.05) {
    const legPiece = K.piece((c, ink) => {
      c.fillStyle = ink(S.pants); blob(c, [[-0.1, LH], [0.1, LH], [0.105, 0.28], [0.095, 0.11], [-0.095, 0.11], [-0.105, 0.28]], 0.6);
      if (who === 'farmer') { c.fillStyle = ink(S.pantsDeep); D2.rect(c, -0.105, 0.14, 0.21, 0.07, 0.02); c.fillStyle = ink(INK.sock); D2.rect(c, -0.075, 0.06, 0.15, 0.1, 0.02); }   // the rolled cuff, the leg wrap
      else { c.fillStyle = ink(INK.sock); D2.rect(c, -0.085, 0.06, 0.17, 0.08, 0.02); }
      c.fillStyle = ink(INK.shoe); blob(c, [[-0.1, 0.07], [0.0, 0.1], [0.12, 0.08], [0.15, 0.03], [0.1, 0.0], [-0.1, 0.0]]);   // the shoe, its toe turned up a little
    }, 0.36, LH + 0.04, `${who} leg`, { layer: { depth: 0.6 } });
    for (const sd of [-1, 1]) {
      const p = pivot(hop, sd * W * 0.36, LH, 0.03, `${who} leg ${sd}`);
      K.card(legPiece, { parent: p, y: -LH, name: `${who} trouser ${sd}`, back: cloth(S.pantsDeep) });
      legs.push(p);
    }
  }

  // ---- the body: a frontal card and its profile behind it (a T) --------------------------------------------------------
  const by0 = LH > 0.05 ? LH - 0.12 : 0.0, bh = TOP - by0, bl = S.belly || 0;
  const bodyFront = K.piece((c, ink) => {
    const y1 = bh, wB = W + bl * 0.6;
    if (S.skirt) {        // the chima: a bell to the page; the short jeogori over its top; the ribbon
      c.fillStyle = ink(S.skirt); blob(c, sym([[0, y1 - 0.3], [0.2, y1 - 0.3], [0.27, y1 * 0.55], [0.36, 0.12], [0.38, 0.0], [0, 0.0]]), 0.9);
      c.fillStyle = ink(S.skirtDeep, 'print'); for (const x of [-0.2, -0.07, 0.07, 0.2]) line(c, ink, S.skirtDeep, 0.012, [[x * 0.6, y1 - 0.32], [x, 0.04]], false);
      c.fillStyle = ink(S.top); blob(c, sym([[0, y1], [0.12, y1], [0.26, y1 - 0.06], [0.3, y1 - 0.2], [0.28, y1 - 0.34], [0, y1 - 0.36]]), 0.8);
    } else if (S.robe) {  // the robe to the shins, a round belly, the sash under it
      c.fillStyle = ink(S.top); blob(c, sym([[0, y1], [0.14, y1], [0.3, y1 - 0.08], [wB, y1 * 0.5], [wB - 0.02, y1 * 0.25], [W * 0.95, 0.02], [0, 0.0]]), 0.9);
      c.fillStyle = ink(INK.richGold, 'print');
      for (const [x, y] of [[-0.22, 0.25], [0.18, 0.4], [-0.12, 0.62], [0.24, 0.78], [-0.26, 0.9], [0.05, 0.18]]) { D2.ell(c, x, y * y1, 0.045, 0.03); D2.ell(c, x + 0.05, y * y1 + 0.012, 0.035, 0.026); D2.ell(c, x - 0.045, y * y1 + 0.008, 0.03, 0.022); }   // gold clouds
      c.fillStyle = ink(S.tie); D2.rect(c, -wB + 0.03, y1 * 0.52, 2 * wB - 0.06, 0.07, 0.03);                        // the sash
    } else {              // the jeogori over the trousers' top (the vest over it for the father)
      c.fillStyle = ink(S.pants); blob(c, sym([[0, 0.3], [W - 0.02, 0.3], [W, 0.06], [0.2, 0.0], [0, 0.0]]), 0.6);
      c.fillStyle = ink(S.top); blob(c, sym([[0, y1], [0.13, y1], [W * 0.86, y1 - 0.08], [W, y1 * 0.55], [W * 0.98, 0.16], [0, 0.13]]), 0.8);
      if (S.vest) { c.fillStyle = ink(S.vest); blob(c, sym([[0, y1 - 0.18], [0.12, y1 - 0.05], [W * 0.78, y1 - 0.1], [W * 0.82, 0.2], [0, 0.17]]), 0.8); }
    }
    // the collar (깃) and the bow (고름)
    const cy = bh;
    c.fillStyle = ink(INK.white, 'print'); c.beginPath(); c.moveTo(-0.13, cy - 0.005); c.lineTo(0.0, cy - 0.2); c.lineTo(0.13, cy - 0.005); c.lineTo(0.08, cy - 0.005); c.lineTo(0.0, cy - 0.12); c.lineTo(-0.08, cy - 0.005); c.closePath(); c.fill();
    c.fillStyle = ink(S.tie, 'print'); D2.ell(c, 0.05, cy - 0.24, 0.05, 0.03, 0.3); ribbon(c, [[0.05, cy - 0.24], [0.08, cy - 0.36], [0.06, cy - 0.46]], 0.035, 0.03); ribbon(c, [[0.05, cy - 0.24], [0.11, cy - 0.33], [0.14, cy - 0.4]], 0.03, 0.025);
  }, 2 * (W + bl) + 0.3, bh + 0.06, `${who} body`, { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: Yt(by0), z: ZB, parent: tilt, name: `${who} body`, back: cloth(S.topDeep) });
  const D = 0.3 + bl;            // the body's depth (its profile)
  const side = (S.skirt ? [[0, 0], [0, bh], [-0.18, bh], [-0.28, bh * 0.6], [-0.36, 0.1], [-0.36, 0]] : [[0, 0], [0, bh], [-0.14, bh], [-D * 0.9, bh * 0.75], [-D, bh * 0.4], [-D * 0.85, 0.05], [-0.1, 0]]).map(([x, y]) => [x + (S.robe ? bl * 0.6 : 0), y]);
  const bodySide = K.card([side, cloth(P2.shade(S.skirt || S.top, -0.04))], { y: Yt(by0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${who} body side` });

  // ---- the arms: sleeves on shoulder pivots, the hand at the end; hand(i) is a frame for a prop -------------------------
  const AL = 0.5;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, AL + 0.08);
    c.fillStyle = ink(S.top); ribbon(c, [[0, 0], [0.01, -0.22], [0, -AL + 0.06]], 0.17, 0.15);
    c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -0.075, -AL + 0.03, 0.15, 0.05, 0.02);        // the cuff
    c.fillStyle = ink(INK.skin); D2.ell(c, 0, -AL - 0.03, 0.065, 0.07);
    c.translate(0, -AL - 0.08);
  }, 0.26, AL + 0.2, `${who} arm`, { layer: { depth: 0.7 } });
  const hands = [];
  const arms = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * (W + bl * 0.5 + 0.02), Yt(TOP - 0.08), ZB + 0.02 + bl * 0.4, `${who} arm ${sd}`);
    K.card(armPiece, { parent: p, y: -AL - 0.08, ry: sd * rad(25), name: `${who} sleeve ${sd}`, back: cloth(S.topDeep, 0.02) });
    hands.push(pivot(p, 0, -AL - 0.02, 0.04, `${who} hand ${sd}`));
    return p;
  });

  // ---- the head on its neck pivot ------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Yt(TOP - 0.02), 0.04, `${who} neck`), head = pivot(neck, 0, 0, 0, `${who} head`);
  const ZF = 0.2, HW = 0.5;
  const OUT = sym([[0, 0.98], [0.3, 0.95], [0.45, 0.8], [0.5, 0.55], [0.47, 0.3], [0.35, 0.1], [0.17, 0.0], [0, -0.01]]);
  const hairCol = S.hair === 'old' ? INK.grey : INK.hair, browCol = S.hair === 'old' ? '#f4f1ea' : INK.brow;
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.17, y = 0.47, hi = (r, dx = -0.018, dy = 0.022) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    if (kind === 'arc') { line(c, ink, INK.eye, 0.026, [[x - 0.06, y - 0.015], [x, y + 0.06], [x + 0.06, y - 0.015]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.026, [[x - sx * 0.06, y + 0.04], [x + sx * 0.04, y], [x - sx * 0.06, y - 0.04]], false); return; }
    if (kind === 'droop') { line(c, ink, INK.eye, 0.026, [[x - 0.06, y + 0.02], [x, y - 0.04], [x + 0.06, y + 0.02]]); return; }
    if (kind === 'half') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + sx * 0.01, y - 0.01, 0.045, 0.03); line(c, ink, INK.eye, 0.024, [[x - 0.065, y + 0.02], [x + 0.065, y + 0.02]], false); return; }
    if (kind === 'wide' || kind === 'fear') {
      c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.07, 0.078);
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y + (kind === 'fear' ? 0.0 : 0.005), kind === 'fear' ? 0.025 : 0.038, kind === 'fear' ? 0.028 : 0.042); hi(0.012, -0.01, 0.022);
      return;
    }
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.045, 0.052); hi(0.016);
  };
  const mouth = (c, ink, m) => {
    const y = 0.22;
    if (m === 'smile') return line(c, ink, INK.mouth, 0.022, [[-0.075, y + 0.02], [0, y - 0.035], [0.075, y + 0.02]]);
    if (m === 'frown') return line(c, ink, INK.mouth, 0.022, [[-0.07, y - 0.02], [0, y + 0.025], [0.07, y - 0.02]]);
    if (m === 'smirk') return line(c, ink, INK.mouth, 0.022, [[-0.07, y], [0.0, y - 0.02], [0.08, y + 0.04]]);
    if (m === 'wavy') return line(c, ink, INK.mouth, 0.02, [[-0.075, y - 0.005], [-0.037, y + 0.015], [0, y - 0.01], [0.037, y + 0.015], [0.075, y - 0.005]], false);
    c.fillStyle = ink(INK.mouth, 'print');
    if (m === 'o') { D2.ell(c, 0, y, 0.03, 0.035); return; }
    if (m === 'O') { D2.ell(c, 0, y - 0.01, 0.055, 0.07); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, y - 0.05, 0.035, 0.022); return; }
    if (m === 'oval') { D2.ell(c, 0, y - 0.005, 0.05, 0.04); return; }
    if (m === 'open') { c.beginPath(); c.moveTo(-0.06, y + 0.015); c.lineTo(0.06, y + 0.015); c.bezierCurveTo(0.06, y - 0.07, -0.06, y - 0.07, -0.06, y + 0.015); c.fill(); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, y - 0.03, 0.032, 0.016); return; }
    if (m === 'grin') { c.beginPath(); c.moveTo(-0.095, y + 0.025); c.lineTo(0.095, y + 0.025); c.bezierCurveTo(0.095, y - 0.1, -0.095, y - 0.1, -0.095, y + 0.025); c.fill(); c.fillStyle = ink(INK.tooth, 'print'); D2.rect(c, -0.07, y + 0.0, 0.14, 0.025, 0.008); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, y - 0.045, 0.045, 0.018); return; }
    if (m === 'shout') { D2.rect(c, -0.075, y - 0.075, 0.15, 0.1, 0.035); c.fillStyle = ink(INK.tooth, 'print'); D2.rect(c, -0.06, y + 0.0, 0.12, 0.02, 0.006); return; }
    if (m === 'teeth') { c.fillStyle = ink(INK.tooth, 'print'); D2.rect(c, -0.08, y - 0.025, 0.16, 0.05, 0.02); line(c, ink, INK.mouth, 0.012, [[-0.08, y], [0.08, y]], false); return; }
  };
  const facePiece = (name) => {
    const [kind, open] = name.split('/'), E = EXPR[kind];
    return K.piece((c, ink) => {
      c.translate(0, 0.3);
      // hair behind / round the face (it is part of the cut)
      if (S.hair === 'bun') { c.fillStyle = ink(INK.hair); blob(c, sym([[0, 1.02], [0.3, 0.99], [0.49, 0.84], [0.54, 0.6], [0.52, 0.42], [0.4, 0.5], [0, 0.6]])); }
      if (S.hair === 'band' || S.hair === 'gat') { c.fillStyle = ink(INK.hair); blob(c, sym([[0, 1.1], [0.07, 1.1], [0.09, 1.0], [0.3, 0.98], [0.47, 0.84], [0.5, 0.62], [0.4, 0.6], [0, 0.7]])); }   // the topknot (상투) over the crown
      c.fillStyle = ink(INK.skin); blob(c, OUT);
      if (S.hair === 'old') {   // white hair at the sides, a black 탕건 cap on the crown, the long white beard
        c.fillStyle = ink(INK.grey); blob(c, [[-0.5, 0.72], [-0.36, 0.86], [-0.3, 0.7], [-0.44, 0.45], [-0.52, 0.5]]); blob(c, [[0.5, 0.72], [0.36, 0.86], [0.3, 0.7], [0.44, 0.45], [0.52, 0.5]]);
        c.fillStyle = ink(INK.gat); blob(c, sym([[0, 1.12], [0.22, 1.1], [0.3, 0.94], [0.36, 0.86], [0, 0.84]]));
        c.fillStyle = ink(INK.grey); blob(c, sym([[0, 0.31], [0.2, 0.3], [0.3, 0.2], [0.24, 0.0], [0.12, -0.22], [0, -0.3]]));
        c.fillStyle = ink(INK.greyDeep, 'print'); for (const x of [-0.12, 0, 0.12]) line(c, ink, INK.greyDeep, 0.01, [[x * 0.9, 0.12], [x * 0.6, -0.16]], false);
        c.fillStyle = ink(INK.grey); blob(c, [[-0.2, 0.27], [-0.02, 0.31], [0.0, 0.26], [-0.12, 0.22]]); blob(c, [[0.2, 0.27], [0.02, 0.31], [0.0, 0.26], [0.12, 0.22]]);   // the moustache
      } else {
        c.fillStyle = ink(INK.hair); blob(c, sym([[0, 0.99], [0.3, 0.96], [0.46, 0.82], [0.5, 0.62], [0.44, 0.64], [0.34, 0.78], [0, 0.8]]));   // the hair, a side parting for none: a smooth cap
        if (S.hair === 'bun') { c.fillStyle = ink(P2.shade(INK.hair, 0.12), 'print'); line(c, ink, P2.shade(INK.hair, 0.18), 0.012, [[0, 0.99], [0, 0.8]], false); }   // the centre parting
        if (S.hair === 'band') { c.fillStyle = ink(INK.band); blob(c, sym([[0, 0.86], [0.3, 0.83], [0.49, 0.7], [0.5, 0.62], [0.3, 0.73], [0, 0.76]])); c.fillStyle = ink(INK.band); blob(c, [[0.44, 0.7], [0.62, 0.78], [0.66, 0.68], [0.52, 0.62]]); }   // the headband and its knot
      }
      // cheeks, nose, eyes, brows, mouth
      c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.3, 0.33, 0.07, 0.05); D2.ell(c, 0.3, 0.33, 0.07, 0.05);
      c.fillStyle = ink(INK.skinDeep, 'print'); D2.ell(c, 0, 0.36, 0.035, 0.03);
      eye(c, ink, E.eye, -1); eye(c, ink, E.eye, 1);
      for (const sx of [-1, 1]) { const x = sx * 0.17, yb = 0.6 + E.brow[0]; line(c, ink, browCol, S.hair === 'old' ? 0.04 : 0.024, [[x - sx * 0.065, yb + E.brow[1] * 0.03], [x + sx * 0.065, yb - E.brow[1] * 0.03]], false); }
      if (S.hair === 'gat') { line(c, ink, INK.hair, 0.016, [[-0.13, 0.27], [-0.05, 0.29], [0, 0.28]], false); line(c, ink, INK.hair, 0.016, [[0.13, 0.27], [0.05, 0.29], [0, 0.28]], false); }   // a thin moustache
      if (S.hair !== 'old') mouth(c, ink, open ? E.o : E.m); else { c.save(); c.translate(0, 0.0); mouth(c, ink, open ? E.o : E.m); c.restore(); }
      c.translate(0, -0.3);
    }, 1.4, 1.5, `${who} face ${name}`, { layer: { depth: 0.7 } });
  };
  const OWN = S.faces || FACE_NAMES, FN = OWN.flatMap((n) => [n, `${n}/o`]);
  const face = K.faces(FN, facePiece, { parent: head, z: ZF, y: -0.3, name: `${who} face`, back: cloth(S.hair === 'old' ? INK.grey : INK.hair, 0.02) });
  // the skull's profile behind the face (a T): hair at the back of the head
  const skull = K.card([[[0, 0.05], [0, 0.92], [-0.2, 0.96], [-0.4, 0.86], [-0.48, 0.6], [-0.42, 0.3], [-0.22, 0.1]], (P) => { cloth(hairCol, 0.03)(P); P.layer((c) => D2.ell(c, -0.08, 0.45, 0.07, 0.1), INK.skinDeep, { depth: 0.5 }); }],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${who} skull` });
  slotted(9400 + who.length, bodySide, skull);
  const extras = [];
  if (S.hair === 'bun') {   // the bun behind, with a gold pin through it
    const bun = K.piece((c, ink) => { c.fillStyle = ink(INK.hair); D2.ell(c, 0, 0.16, 0.17, 0.14); c.fillStyle = ink(INK.pin); D2.rect(c, -0.28, 0.13, 0.56, 0.045, 0.02); c.fillStyle = ink(INK.ribbon, 'print'); D2.ell(c, 0.25, 0.155, 0.03, 0.03); }, 0.62, 0.34, `${who} bun`, { layer: { depth: 0.7 } });
    extras.push(K.card(bun, { parent: head, y: 0.12, z: ZF - 0.5, name: `${who} bun`, back: cloth(INK.hair) }));
  }
  if (S.hair === 'gat') {   // the black gat: a tall crown and a wide brim, a frontal card a hair in front of the face; its brim in profile too
    const gat = K.piece((c, ink) => {
      c.fillStyle = ink(INK.gat); blob(c, sym([[0, 0.5], [0.2, 0.49], [0.22, 0.16], [0.3, 0.1], [0.62, 0.06], [0.64, 0.02], [0, 0.0]]), 0.7);
      c.fillStyle = ink(INK.gatLit, 'print'); D2.rect(c, -0.21, 0.12, 0.42, 0.05, 0.01);
    }, 1.4, 0.56, `${who} gat`, { layer: { depth: 0.6 } });
    extras.push(K.card(gat, { parent: head, y: 0.8, z: ZF + T + GAP * 2, name: `${who} gat`, back: cloth(INK.gat) }));
    extras.push(K.card([[[0.5, 0], [0.5, 0.05], [-0.62, 0.05], [-0.62, 0]], cloth(INK.gat)], { parent: head, y: 0.82, z: ZF - 0.06, ry: PROFILE, name: `${who} gat brim`, rim: 0.004 }));
  }
  for (const e of extras) slotted(9450 + who.length, e, skull);

  // the pose as a function of a rig's parts (the clones share it)
  const poseRig = (R, p) => {
    const w = p.walk;
    R.hop.position.set(p.shake ? p.shake[0] : 0, (p.y ?? 0) + (w != null ? 0.035 * Math.abs(Math.sin(w * Math.PI)) : 0), p.shake ? p.shake[1] : 0);
    R.tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
    R.neck.rotation.y = rad(p.headYaw ?? 0);
    R.head.rotation.set(rad(p.headPitch ?? 0) - R.tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
    const sw = w != null ? Math.sin(w * Math.PI) * 28 : 0;
    const arm = (i, a) => { const sd = i ? 1 : -1, v = a || [w != null ? (i ? -sw : sw) * 0.8 : 0, 0]; R.arms[i].rotation.set(-rad(v[0]), 0, sd * rad(6 + (v[1] ?? 0)), 'ZXY'); };
    arm(0, p.armL); arm(1, p.armR);
    if (R.legs.length) { R.legs[0].rotation.x = -rad(p.legL ?? (w != null ? -sw : 0)); R.legs[1].rotation.x = -rad(p.legR ?? (w != null ? sw : 0)); }
  };
  const P = {
    who, group: g, root, hop, tilt, neck, head, arms, hands, legs, face, expr: null, open: false, top: TOP * (S.scale || 1),
    /** The expression by name (EXPR); open = the mouth on a loud syllable. */
    setFace(name, open = false) { if (!EXPR[name]) throw new Error(`${who}: no expression "${name}"`); if (!OWN.includes(name)) name = OWN[0]; face.show(open ? `${name}/o` : name); P.expr = name; P.open = open; },
    /**
     * Pose. p: y (a hop, units), lean (deg forward), sway (deg), headYaw / headPitch (+ = down) / headRoll (deg),
     * armL / armR: [swing (deg, + = forward and up), out (deg away from the body)], legL / legR (deg, + = forward),
     * walk: a phase (the legs and arms swing on it), shake: [dx, dz].
     */
    pose(p = {}) { poseRig(P, p); },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = 0.45, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g), poseRig,
  };
  P.setFace(OWN[0]); P.pose({});
  return P;
}

/** A copy of a person that shares every print of the original (the father's doubles): setFace / pose work the same. */
export function clonePerson(src, name) {
  const g = src.group.clone(true); g.name = name;
  const find = (n) => { let f = null; g.traverse((o) => { if (!f && o.name === n) f = o; }); return f; };
  const w = src.who, root = find(`${w} root`), hop = find(`${w} hop`), tilt = find(`${w} tilt`), neck = find(`${w} neck`), head = find(`${w} head`);
  const arms = [find(`${w} arm -1`), find(`${w} arm 1`)];
  const legs = src.legs.length ? [find(`${w} leg -1`), find(`${w} leg 1`)] : [];
  const cards = {}; g.traverse((o) => { const m = o.name.match(new RegExp(`^${w} face \\((.+)\\)$`)); if (m) cards[m[1]] = o; });
  let now = null;
  const C = {
    who: w, group: g, root, hop, tilt, neck, head, arms, legs, top: src.top,
    setFace(n, open = false) { const k = open ? `${n}/o` : n; if (k === now) return; for (const [nm, c] of Object.entries(cards)) c.visible = nm === k; now = k; },
    pose(p = {}) { src.poseRig(C, p); },
    headPoint(x = 0, y = 0.45, z = 0.2, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
  };
  C.setFace('calm');
  return C;
}
