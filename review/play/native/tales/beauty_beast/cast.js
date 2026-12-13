// 미녀와 야수 / the cast: paper models built in code (no generated images), in the lion_mouse manner (papercraft
// mechanisms.md section 12): a frontal card with its profile card right behind it (a T), limbs on pivots beside the
// body, a head on a neck pivot with REPLACEMENT face cards (one per expression) and a replacement mouth plate (shut /
// open on a loud syllable). One parameterised model makes every person of the tale (belle, the father, the two
// sisters, the prince) and, with kind 'beast', the beast; a second model is the horse. Each takes options (colours,
// sizes, hair, dress) so it can move into a shared cast library. Models face +z; 1 unit ~ 1/2.4 of belle.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the face card (eyes, brows) + the mouth plate; `talk` = the plate on a loud syllable. */
export const FACES = {
  calm:      { eyes: 'open',    mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'happy',   mouth: 'smile', talk: 'grin' },
  sad:       { eyes: 'sad',     mouth: 'frown', talk: 'sadopen' },
  excited:   { eyes: 'wide',    mouth: 'smile', talk: 'grin' },
  surprised: { eyes: 'wide',    mouth: 'o',     talk: 'wow' },
  worried:   { eyes: 'worried', mouth: 'flat',  talk: 'sadopen' },
  sleep:     { eyes: 'closed',  mouth: 'flat',  talk: 'open' },
  pout:      { eyes: 'firm',    mouth: 'pout',  talk: 'open' },
  gentle:    { eyes: 'soft',    mouth: 'smile', talk: 'open' },
};

/**
 * A person (or, kind 'beast', the beast). o: name, height (units), kind 'human' | 'beast', skin, hair, hairDeep,
 * hairStyle 'long' | 'bun' | 'short' | 'grey' | 'curls', dress 'gown' | 'coat', body, bodyDeep, bodice, apron (colour),
 * vest, trim, hat (colour), beard (colour), ribbon (colour), pearls, circlet, cape (colour), bulk (width x).
 * Returns { group, setFace(name, open), pose(p), headPoint(x, y, z), clips(), hat, ... }.
 */
export function buildPerson(H, o = {}) {
  const name = o.name || 'person', beast = o.kind === 'beast', bulk = o.bulk ?? (beast ? 1.22 : 1), coat = o.dress === 'coat';
  const K = actorKit(H, { T: 0.03, ppu: 230, edge: 0.012, edgeColor: o.edgeColor || '#d9c3a6', depth: 0.3, shade: '#4a3020' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = name;
  const S = (o.height ?? 2.4) / 2.4; g.scale.setScalar(S);
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.62, 0, `${name} tilt`);   // leans about the hips
  const Y = (y) => y - 0.62;
  const skin = o.skin || INK.skin, hair = o.hair || INK.belleHair, hairDeep = o.hairDeep || P2.shade(hair, -0.18);
  const body = o.body || INK.belleDress, bodyDeep = o.bodyDeep || P2.shade(body, -0.12);
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.18, blurPx: 7 }); };
  const W = (x) => x * bulk;

  // ---- the body: a frontal card and its profile behind it (a T) -------------------------------------------------------
  const ZB = 0.06;
  const outline = coat
    ? sym([[0, 1.52], [W(0.2), 1.5], [W(0.31), 1.43], [W(0.33), 1.26], [W(0.28), 1.02], [W(0.31), 0.74], [W(0.34), 0.5], [W(0.2), 0.46], [0, 0.48]])
    : sym([[0, 1.52], [0.19, 1.49], [0.29, 1.41], [0.29, 1.27], [0.21, 1.06], [0.2, 0.95], [0.3, 0.78], [0.44, 0.44], [0.56, 0.1], [0.5, 0.03], [0, 0.0]]);
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(body); blob(c, outline);
    if (coat) {
      if (o.vest) { c.fillStyle = ink(o.vest); blob(c, sym([[0, 1.46], [W(0.12), 1.42], [W(0.14), 0.92], [0, 0.86]])); }
      c.fillStyle = ink(bodyDeep); blob(c, [[W(0.02), 1.46], [W(0.13), 1.44], [W(0.16), 1.1], [W(0.06), 0.95]]); blob(c, [[-W(0.02), 1.46], [-W(0.13), 1.44], [-W(0.16), 1.1], [-W(0.06), 0.95]]);
      if (o.trim) { c.fillStyle = ink(o.trim); for (const sx of [-1, 1]) ribbon(c, [[sx * W(0.05), 1.42], [sx * W(0.16), 0.95], [sx * W(0.22), 0.52]], 0.035, 0.035); }
      c.fillStyle = ink(o.trim || '#e8d9a8', 'print'); for (let i = 0; i < 4; i++) D2.ell(c, 0, 1.32 - i * 0.12, 0.022, 0.022);
      c.fillStyle = ink(P2.shade(body, -0.25), 'print'); D2.rect(c, -W(0.29), 0.92, W(0.58), 0.05, 0.01);      // a belt
    } else {
      if (o.bodice) { c.fillStyle = ink(o.bodice); blob(c, sym([[0, 1.5], [0.18, 1.47], [0.27, 1.38], [0.25, 1.2], [0.2, 1.0], [0, 0.94]])); }
      if (o.apron) { c.fillStyle = ink(o.apron); blob(c, sym([[0, 1.0], [0.18, 0.97], [0.27, 0.6], [0.3, 0.2], [0, 0.15]])); c.fillStyle = ink(P2.shade(o.apron, -0.12), 'print'); D2.rect(c, -0.25, 0.4, 0.5, 0.025); }
      c.fillStyle = ink(bodyDeep); for (const x of [-0.36, -0.12, 0.12, 0.36]) D2.ell(c, x, 0.1, 0.11, 0.07);   // hem scallops
      if (o.ribbon) { c.fillStyle = ink(o.ribbon); D2.rect(c, -0.22, 0.95, 0.44, 0.07, 0.02); D2.ell(c, 0, 0.985, 0.07, 0.05); }
      if (o.pearls) { c.fillStyle = ink(INK.pearl, 'print'); for (let i = -3; i <= 3; i++) D2.ell(c, i * 0.04, 1.43 - Math.abs(i) * 0.012, 0.018, 0.018); }
    }
  }, 1.3 * bulk, 1.6, `${name} body`, { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: Y(0), z: ZB, parent: tilt, name: `${name} body`, back: flat(bodyDeep) });
  const depthB = coat ? 0.34 : 0.42;
  const SIDE = coat ? [[0, 0.48], [0, 1.5], [-0.12, 1.5], [-0.2, 1.36], [-0.2, 1.0], [-depthB, 0.5], [-0.1, 0.46]]
    : [[0, 0.02], [0, 1.5], [-0.1, 1.49], [-0.2, 1.34], [-0.18, 1.0], [-0.26, 0.62], [-depthB, 0.06], [-0.2, 0.0]];
  const bodySide = K.card([SIDE.map(([x, y]) => [x * bulk, y]), flat(P2.shade(body, -0.06))], { y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });
  let cape = null;
  if (o.cape) {
    cape = K.card(K.piece((c, ink) => { c.fillStyle = ink(o.cape); blob(c, sym([[0, 1.5], [W(0.3), 1.48], [W(0.44), 1.2], [W(0.5), 0.6], [W(0.56), 0.1], [0, 0.06]])); c.fillStyle = ink(P2.shade(o.cape, -0.16)); for (const x of [-0.3, 0, 0.3]) ribbon(c, [[W(x * 0.6), 1.3], [W(x), 0.12]], 0.06, 0.12); }, 1.3 * bulk, 1.6, `${name} cape`, { layer: { depth: 0.7 } }),
      { y: Y(0), z: ZB - depthB * bulk - T - 0.02, parent: tilt, name: `${name} cape`, back: flat(P2.shade(o.cape, -0.1)) });
  }

  // ---- the legs (coats) or the feet (gowns) ---------------------------------------------------------------------------
  const legs = [];
  if (coat) {
    const legPiece = K.piece((c, ink) => {
      c.translate(0, 0.62);
      c.fillStyle = ink(o.trousers || INK.trousers); ribbon(c, [[0, 0], [0, -0.3], [0, -0.5]], W(0.17), W(0.15));
      c.fillStyle = ink(o.boot || INK.boot); blob(c, [[-W(0.08), -0.42], [W(0.08), -0.42], [W(0.1), -0.58], [W(0.16), -0.6], [W(0.15), -0.66], [-W(0.08), -0.66]]);
      c.translate(0, -0.62);
    }, 0.5 * bulk, 0.7, `${name} leg`, { layer: { depth: 0.6 } });
    for (const sd of [-1, 1]) { const p = pivot(tilt, sd * W(0.12), 0.0, ZB - 0.06, `${name} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.62, name: `${name} leg ${sd}`, back: flat(P2.shade(o.trousers || INK.trousers, -0.1)) }); legs.push(p); }
  }

  // ---- the arms: on shoulder pivots beside the body -------------------------------------------------------------------
  const sleeve = o.sleeve || (coat ? body : (o.bodice || body)), hand = beast ? INK.fur : skin;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.66);
    c.fillStyle = ink(sleeve); ribbon(c, [[0, 0], [0.01, -0.28], [0, -0.52]], W(0.15), W(0.12));
    if (o.trim && coat) { c.fillStyle = ink(o.trim); D2.rect(c, -W(0.07), -0.54, W(0.14), 0.05, 0.01); }
    c.fillStyle = ink(hand); D2.ell(c, 0, -0.6, W(0.075), 0.075);
    if (beast) { c.fillStyle = ink(INK.horn, 'print'); for (const x of [-0.035, 0, 0.035]) D2.ell(c, x * bulk, -0.665, 0.012, 0.016); }
    c.translate(0, -0.66);
  }, 0.4 * bulk, 0.72, `${name} arm`, { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * W(0.33), Y(1.4), ZB + T + GAP + 0.03, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.66, ry: sd * rad(28), name: `${name} arm ${sd}`, back: flat(P2.shade(sleeve, -0.1)) }); return p; });

  // ---- the head ---------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(1.47), 0.03, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.15, FW = beast ? 0.36 : 0.27, FH = beast ? 0.32 : 0.3, FC = 0.3;      // the face: half width, half height, centre
  const faceCol = beast ? INK.fur : skin;
  const EYE = beast ? [0.14, 0.4] : [0.11, 0.3];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], r = beast ? 0.042 : 0.038;
    const hi = (rr, dx = -0.012, dy = 0.014) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, rr, rr); };
    const brow = (lift, tl, w = 0.022) => line(c, ink, beast ? INK.furDeep : (o.brow || INK.brow), w, [[x - sx * 0.055, y + lift + tl * 0.03], [x + sx * 0.055, y + lift - tl * 0.03]], false);
    if (kind === 'happy') { line(c, ink, INK.lid, 0.024, [[x - 0.05, y - 0.016], [x, y + 0.04], [x + 0.05, y - 0.016]]); return; }
    if (kind === 'closed') { line(c, ink, INK.lid, 0.022, [[x - 0.05, y + 0.012], [x, y - 0.03], [x + 0.05, y + 0.012]]); return; }
    if (kind === 'soft') { line(c, ink, INK.lid, 0.024, [[x - 0.05, y - 0.004], [x, y + 0.026], [x + 0.05, y - 0.004]]); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.012, r * 0.8, r * 0.55); brow(0.075, 0.2); return; }
    if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, r * 1.55, r * 1.7); c.fillStyle = ink(beast ? '#c9902e' : INK.eye, 'print'); D2.ell(c, x, y, r * 0.95, r * 1.05); if (beast) { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.5, r * 0.6); } hi(r * 0.36); brow(0.1, -0.3); return; }
    if (beast) { c.fillStyle = ink('#e0a83a', 'print'); D2.ell(c, x, y, r * 1.15, r * 1.15); }
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * (beast ? 0.62 : 0.9), r * (beast ? 0.75 : 1.08)); hi(r * 0.36);
    if (kind === 'sad') brow(0.07, 1.1); else if (kind === 'worried') brow(0.08, 0.9); else if (kind === 'firm') brow(0.06, -0.8, 0.026); else brow(0.08, beast ? -0.35 : 0);
    if (kind === 'sad' && !beast) { c.fillStyle = ink('#bfe2f0', 'print'); D2.ell(c, x + sx * 0.03, y - 0.06, 0.012, 0.02); }
  };
  const fringe = (c, ink) => {
    if (beast) return;
    const st = o.hairStyle || 'long';
    c.fillStyle = ink(hair);
    if (st === 'grey') { blob(c, [[-0.27, 0.36], [-0.25, 0.5], [-0.12, 0.6], [0.1, 0.61], [0.24, 0.52], [0.27, 0.38], [0.18, 0.5], [0, 0.53], [-0.18, 0.5]]); return; }
    if (st === 'short') { blob(c, [[-0.28, 0.32], [-0.26, 0.5], [-0.12, 0.62], [0.08, 0.63], [0.25, 0.54], [0.28, 0.34], [0.2, 0.46], [0.06, 0.5], [-0.06, 0.44], [-0.18, 0.47]]); return; }
    blob(c, [[-0.29, 0.26], [-0.27, 0.5], [-0.12, 0.62], [0.1, 0.63], [0.26, 0.52], [0.29, 0.28], [0.22, 0.46], [0.08, 0.44], [0.0, 0.5], [-0.1, 0.44], [-0.22, 0.46]]);
  };
  const EYE_KINDS = ['open', 'happy', 'sad', 'wide', 'worried', 'closed', 'firm', 'soft'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(faceCol);
    if (beast) blob(c, [[0, FC - FH - 0.02], [0.2, FC - FH + 0.02], [FW, FC - 0.06], [FW + 0.04, FC + 0.12], [FW - 0.04, FC + FH], [0.14, FC + FH + 0.06], [0, FC + FH + 0.03], [-0.14, FC + FH + 0.06], [-FW + 0.04, FC + FH], [-FW - 0.04, FC + 0.12], [-FW, FC - 0.06], [-0.2, FC - FH + 0.02]]);
    else { D2.ell(c, 0, FC, FW, FH); D2.ell(c, -FW, FC - 0.02, 0.05, 0.07); D2.ell(c, FW, FC - 0.02, 0.05, 0.07); }
    if (beast) { c.fillStyle = ink(INK.furLit); blob(c, sym([[0, FC + FH - 0.02], [0.14, FC + FH - 0.04], [0.22, FC + 0.12], [0.1, FC + 0.04], [0, FC + 0.06]])); }
    else { c.fillStyle = ink(INK.cheek); D2.ell(c, -0.17, 0.2, 0.05, 0.035); D2.ell(c, 0.17, 0.2, 0.05, 0.035); }
    fringe(c, ink);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    if (o.beard) { c.fillStyle = ink(o.beard); blob(c, [[-0.24, 0.24], [-0.2, 0.06], [-0.1, -0.06], [0, -0.09], [0.1, -0.06], [0.2, 0.06], [0.24, 0.24], [0.12, 0.14], [0, 0.16], [-0.12, 0.14]]); }
  }, (FW + 0.12) * 2, 0.8, `${name} face ${kind}`, { layer: { depth: 0.7 } });
  const face = K.faces(EYE_KINDS, facePiece, { parent: head, z: ZF, y: 0, name: `${name} face`, back: flat(beast ? INK.furDeep : hairDeep, 0.03) });
  // behind the face: the hair (or the beast's mane and horns) as one card, and the skull's profile through it (slotted)
  const st = o.hairStyle || 'long';
  const hairBack = K.piece((c, ink) => {
    if (beast) {
      c.fillStyle = ink(INK.furDeep); blob(c, [[0, -0.12], [0.3, -0.06], [0.5, 0.14], [0.52, 0.42], [0.4, 0.62], [0.2, 0.7], [0, 0.72], [-0.2, 0.7], [-0.4, 0.62], [-0.52, 0.42], [-0.5, 0.14], [-0.3, -0.06]]);
      c.fillStyle = ink(INK.fur); for (const [x, y] of [[-0.4, 0.2], [0.4, 0.2], [-0.32, 0.5], [0.32, 0.5], [0, 0.0]]) D2.ell(c, x, y, 0.12, 0.1);
      // curled horns standing out of the mane (drawn last: they lie on top)
      for (const sx of [-1, 1]) { c.fillStyle = ink(INK.horn); ribbon(c, [[sx * 0.2, 0.58], [sx * 0.34, 0.86], [sx * 0.52, 0.96], [sx * 0.62, 0.84]], 0.15, 0.06); c.fillStyle = ink(INK.hornDeep, 'print'); for (const k of [0.3, 0.55]) D2.ell(c, sx * (0.24 + k * 0.3), 0.66 + k * 0.32, 0.05, 0.016, sx * 0.9); }
      return;
    }
    c.fillStyle = ink(hair);
    if (st === 'long') blob(c, [[0, 0.66], [0.22, 0.64], [0.34, 0.5], [0.36, 0.2], [0.38, -0.12], [0.3, -0.32], [0.12, -0.28], [0, -0.1], [-0.12, -0.28], [-0.3, -0.32], [-0.38, -0.12], [-0.36, 0.2], [-0.34, 0.5], [-0.22, 0.64]]);
    else if (st === 'bun') { blob(c, [[0, 0.64], [0.24, 0.6], [0.33, 0.42], [0.32, 0.16], [0.2, 0.06], [0, 0.04], [-0.2, 0.06], [-0.32, 0.16], [-0.33, 0.42], [-0.24, 0.6]]); D2.ell(c, 0, 0.72, 0.15, 0.12); }
    else if (st === 'curls') { blob(c, [[0, 0.66], [0.24, 0.62], [0.36, 0.44], [0.38, 0.12], [0.34, -0.08], [0.2, -0.02], [0, 0.04], [-0.2, -0.02], [-0.34, -0.08], [-0.38, 0.12], [-0.36, 0.44], [-0.24, 0.62]]); for (const sx of [-1, 1]) D2.ell(c, sx * 0.33, -0.08, 0.08, 0.09); }
    else blob(c, [[0, 0.64], [0.24, 0.6], [0.31, 0.42], [0.3, 0.22], [0.2, 0.12], [0, 0.1], [-0.2, 0.12], [-0.3, 0.22], [-0.31, 0.42], [-0.24, 0.6]]);
    if (o.ribbon && st !== 'short') { c.fillStyle = ink(o.ribbon); D2.ell(c, 0.24, 0.6, 0.09, 0.06, 0.5); D2.ell(c, 0.34, 0.66, 0.08, 0.05, -0.4); }
  }, beast ? 1.5 : 1.2, beast ? 1.2 : 1.1, `${name} hair`, { layer: { depth: 0.7 } });
  const hairZ = ZF - 0.1;
  const hairCard = K.card(hairBack, { parent: head, z: hairZ, y: beast ? 0 : 0, name: `${name} hair`, back: flat(beast ? INK.furDeep : hairDeep, 0.03) });
  const skull = K.card([[[0.0, 0.04], [0, 0.58], [-0.12, 0.64], [-0.26, 0.58], [-0.32, 0.36], [-0.26, 0.1], [-0.12, 0.02]], flat(beast ? INK.furDeep : hairDeep, 0.03)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(7100 + Math.round((o.height ?? 2.4) * 100) + (beast ? 1 : 0) + (o.seed || 0), hairCard, skull, bodySide);
  // the mouth plate (a muzzle for the beast) on a stand-off in front of the face
  const MY = beast ? 0.16 : 0.13;
  const mouthPiece = (kind) => K.piece((c, ink) => {
    if (beast) { c.fillStyle = ink(INK.muzzle); blob(c, sym([[0, 0.2], [0.12, 0.19], [0.17, 0.1], [0.14, -0.0], [0.06, -0.05], [0, -0.055]])); c.fillStyle = ink('#3a2418'); D2.ell(c, 0, 0.15, 0.06, 0.04); }
    const my = beast ? 0.04 : 0.06, w = beast ? 0.07 : 0.05;
    if (kind === 'smile') line(c, ink, INK.mouth, 0.02, [[-w, my + 0.012], [0, my - 0.026], [w, my + 0.012]]);
    else if (kind === 'flat') line(c, ink, INK.mouth, 0.018, [[-w * 0.7, my], [w * 0.7, my]], false);
    else if (kind === 'frown') line(c, ink, INK.mouth, 0.02, [[-w * 0.8, my - 0.014], [0, my + 0.012], [w * 0.8, my - 0.014]]);
    else if (kind === 'pout') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my, 0.022, 0.016); }
    else if (kind === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - 0.005, 0.02, 0.024); }
    else {
      const ww = { open: w * 0.8, grin: w * 1.15, sadopen: w * 0.8, wow: w * 0.65 }[kind], top = my + 0.012, bot = my - (kind === 'wow' ? 0.06 : 0.045);
      c.fillStyle = ink(INK.mouth, 'print');
      if (kind === 'grin') { c.beginPath(); c.moveTo(-ww, top); c.lineTo(ww, top); c.bezierCurveTo(ww, bot - 0.012, -ww, bot - 0.012, -ww, top); c.closePath(); c.fill(); }
      else if (kind === 'sadopen') blob(c, [[-ww, bot + 0.01], [0, top], [ww, bot + 0.01], [0, bot]]);
      else D2.ell(c, 0, (top + bot) / 2, ww, (top - bot) / 2);
      if (kind !== 'sadopen') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.012, ww * 0.5, 0.012); }
    }
    if (beast) { c.fillStyle = ink(INK.tooth, 'print'); for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 0.045, my + 0.004); c.lineTo(sx * 0.03, my - 0.035); c.lineTo(sx * 0.018, my + 0.004); c.fill(); } }
    if (!beast) { c.fillStyle = ink(P2.shade(skin, -0.06)); D2.ell(c, 0, 0.13, 0.026, 0.02); }      // the nose: a small layered dot
  }, beast ? 0.4 : 0.2, beast ? 0.28 : 0.18, `${name} mouth ${kind}`, { layer: { depth: 0.6 }, soft: 0.1 });
  const MOUTHS = ['smile', 'flat', 'frown', 'pout', 'o', 'open', 'grin', 'sadopen', 'wow'];
  const mouth = K.faces(MOUTHS, mouthPiece, { parent: head, z: ZF + T + GAP + (beast ? 0.05 : 0.004), y: beast ? MY - 0.12 : MY - 0.11, name: `${name} mouth`, back: false });
  let hat = null, circlet = null;
  if (o.hat) {
    hat = pivot(head, 0, 0.56, hairZ + 0.02, `${name} hat`);
    K.card(K.piece((c, ink) => { c.fillStyle = ink(o.hat); D2.ell(c, 0, 0.05, 0.42, 0.06); blob(c, [[-0.25, 0.04], [-0.24, 0.3], [0, 0.34], [0.24, 0.3], [0.25, 0.04]]); c.fillStyle = ink(INK.fatherCoat); D2.rect(c, -0.25, 0.06, 0.5, 0.06); }, 0.9, 0.4, `${name} hat`, { layer: { depth: 0.7 } }), { parent: hat, name: `${name} hat`, back: flat(P2.shade(o.hat, -0.1)) });
  }
  if (o.circlet) {
    circlet = K.card(K.piece((c, ink) => { c.fillStyle = ink(INK.gold); blob(c, [[-0.24, 0], [-0.24, 0.07], [-0.16, 0.14], [-0.1, 0.08], [0, 0.18], [0.1, 0.08], [0.16, 0.14], [0.24, 0.07], [0.24, 0]]); c.fillStyle = ink(INK.cape, 'print'); D2.ell(c, 0, 0.07, 0.03, 0.03); }, 0.56, 0.22, `${name} circlet`, { layer: { depth: 0.6 } }), { parent: head, y: 0.55, z: ZF + 0.005 + T, name: `${name} circlet`, back: false });
  }

  const P = {
    group: g, hop, tilt, neck, head, arms, legs, face, mouth, hat, cape, S, expr: null, name,
    /** The expression by name (FACES); open = the mouth is on a loud syllable. */
    setFace(n, open = false) { const f = FACES[n]; if (!f) throw new Error(`${name}: no expression "${n}"`); face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); P.expr = n; },
    /**
     * Pose: y (units up), lean (deg forward), sway (deg sideways), roll (deg: lying on the side), headYaw / headPitch
     * (+ down) / headRoll, armL / armR [swing (deg, + forward and up), in (deg toward the middle)], step (-1..1 the
     * legs apart), sit 0..1 (legs forward, the body down), kneel 0..1.
     */
    pose(p = {}) {
      const sit = p.sit ?? 0, kneel = p.kneel ?? 0;
      hop.position.set(p.x ?? 0, (p.y ?? 0) - 0.42 * sit - 0.36 * kneel, p.z ?? 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad((p.sway ?? 0) + (p.roll ?? 0)), 'XZY');
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(6) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      legs.forEach((l, i) => { const sd = i ? 1 : -1; l.rotation.set(-rad(25 * (p.step ?? 0) * sd + 80 * sit + (p.astride ? 30 : 0)), 0, sd * rad(p.astride ? 22 : 0)); });
    },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = 0.3, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** World position of the hand (i 0 = left, 1 = right). */
    handPoint(i = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return arms[i].localToWorld(out.set(0, -0.6, 0.05)); },
    clips: () => clips(g),
  };
  P.setFace('calm'); P.pose({});
  return P;
}

/** A dropped hat (the father's hat on the ground): its own little model. */
export function buildHat(H, { color = INK.fatherHat, band = INK.fatherCoat, size = 1 } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 200, edge: 0.012, edgeColor: '#cdb59a', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'hat (dropped)';
  K.card(K.piece((c, ink) => { c.fillStyle = ink(color); D2.ell(c, 0, 0.05, 0.42, 0.06); blob(c, [[-0.25, 0.04], [-0.24, 0.3], [0, 0.34], [0.24, 0.3], [0.25, 0.04]]); c.fillStyle = ink(band); D2.rect(c, -0.25, 0.06, 0.5, 0.06); }, 0.9, 0.4, 'hat', { layer: { depth: 0.7 } }), { parent: g, name: 'hat', back: 'mirror' });
  g.scale.setScalar(size);
  return g;
}

/** The horse: a long profile card (the body) with a chest T, four legs on pivots, a neck and head, a tail. Faces +z. */
export function buildHorse(H, { coat = INK.horse, deep = INK.horseDeep, mane = INK.mane, saddle = INK.saddle, size = 1 } = {}) {
  const K = actorKit(H, { T: 0.035, ppu: 170, edge: 0.012, edgeColor: '#d8b894', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'horse'; g.scale.setScalar(size);
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.18, blurPx: 7 }); };
  const hop = pivot(g, 0, 0, 0, 'horse hop');
  // the body in profile: drawn with +x forward (it is turned onto the model's +z)
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, [[-1.15, 1.0], [-1.0, 1.42], [-0.3, 1.5], [0.5, 1.46], [1.0, 1.4], [1.18, 1.1], [1.0, 0.86], [0.2, 0.8], [-0.7, 0.84]]);
    c.fillStyle = ink(saddle); blob(c, [[-0.4, 1.36], [-0.32, 1.56], [0.25, 1.56], [0.32, 1.38], [0.2, 1.1], [-0.3, 1.1]]);
    c.fillStyle = ink('#e8bf4a', 'print'); D2.rect(c, -0.32, 1.12, 0.6, 0.04);
    c.fillStyle = ink(deep, 'print'); D2.ell(c, -0.85, 1.08, 0.14, 0.18);
  }, 2.6, 1.7, 'horse body', { layer: { depth: 0.8 } }), { parent: hop, ry: PROFILE, name: 'horse body', back: flat(deep) });
  // the chest seen from the front (a T)
  K.card(K.piece((c, ink) => { c.fillStyle = ink(coat); blob(c, sym([[0, 1.42], [0.2, 1.38], [0.24, 1.1], [0.16, 0.86], [0, 0.82]])); c.fillStyle = ink(deep); D2.ell(c, 0, 0.98, 0.1, 0.1); }, 0.6, 1.5, 'horse chest', { layer: { depth: 0.7 } }), { parent: hop, z: 1.0, name: 'horse chest', back: flat(deep) });
  const legPiece = K.piece((c, ink) => { c.translate(0, 0.9); c.fillStyle = ink(coat); ribbon(c, [[0, 0], [0.02, -0.45], [0, -0.8]], 0.2, 0.12); c.fillStyle = ink('#3a2a20'); D2.rect(c, -0.08, -0.9, 0.16, 0.1, 0.02); c.translate(0, -0.9); }, 0.4, 1.0, 'horse leg', { layer: { depth: 0.6 } });
  const legs = [[0.85, -1], [0.85, 1], [-0.85, -1], [-0.85, 1]].map(([zz, sd], i) => { const p = pivot(hop, sd * 0.1, 0.9, zz, `horse leg ${i}`); K.card(legPiece, { parent: p, ry: PROFILE, y: -0.9, name: `horse leg ${i}`, back: flat(deep) }); return p; });
  const neck = pivot(hop, 0, 1.3, 0.95, 'horse neck');
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, [[-0.15, 0.0], [0.05, 0.6], [0.22, 0.95], [0.6, 0.88], [0.72, 0.7], [0.5, 0.58], [0.3, 0.4], [0.3, 0.0]]);
    c.fillStyle = ink(mane); blob(c, [[-0.2, 0.05], [-0.06, 0.6], [0.14, 0.98], [0.24, 1.06], [0.14, 0.7], [0.02, 0.1]]);
    c.fillStyle = ink(deep); D2.ell(c, 0.66, 0.74, 0.06, 0.05);
    c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, 0.36, 0.82, 0.04, 0.045); c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, 0.35, 0.835, 0.013, 0.013);
    c.fillStyle = ink(coat); c.beginPath(); c.moveTo(0.12, 0.92); c.lineTo(0.18, 1.12); c.lineTo(0.27, 0.94); c.fill();
  }, 1.1, 1.2, 'horse head', { layer: { depth: 0.8 } }), { parent: neck, ry: PROFILE, name: 'horse head', back: flat(deep) });
  const tail = pivot(hop, 0, 1.36, -1.12, 'horse tail');
  K.card(K.piece((c, ink) => { c.fillStyle = ink(mane); ribbon(c, [[0, 0], [-0.18, -0.3], [-0.2, -0.72]], 0.2, 0.12); }, 0.6, 0.85, 'horse tail', { layer: { depth: 0.6 } }), { parent: tail, ry: PROFILE, y: -0.0, name: 'horse tail', back: flat(mane) });
  const saddleAt = pivot(hop, 0, 1.52, -0.05, 'horse saddle');
  return {
    group: g, hop, legs, neck, tail, saddle: saddleAt,
    /** gait: phase in steps (a walk / trot); amp 0..1; nod in deg. */
    pose({ phase = 0, amp = 0, nod = 0, y = 0 } = {}) {
      const s = Math.sin(phase * Math.PI), c2 = Math.cos(phase * Math.PI);
      legs.forEach((l, i) => { const ph = i === 0 || i === 3 ? s : -s; l.rotation.x = rad(26 * amp * ph); });
      hop.position.y = y + 0.05 * amp * Math.abs(c2);
      neck.rotation.x = rad(nod + 4 * amp * s); tail.rotation.x = rad(8 * amp * c2 + 10);
    },
    clips: () => clips(g),
  };
}
