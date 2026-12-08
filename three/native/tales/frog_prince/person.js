// 개구리 왕자 / a person: ONE parameterised paper model for the princess, the king and the prince (toy proportions,
// about 2.5 heads tall, the same head on all three; the body length, clothes and hair are options). The designs follow
// 톡톡 동화극장's (who they are, never its art). Built like lion_mouse's cast (papercraft mechanisms.md section 12):
//   body   a frontal card (dress, robe or tunic) with its profile card right behind it (a T); the prince's legs on
//          hip pivots and his cape a card behind; shoes as flat pads on the page
//   head   on a neck pivot: a frontal FACE card (one replacement card per expression, closed and open mouth), the back
//          hair behind it and the skull's profile between (a T, slotted through the back hair), a crown on top
//   arms   on shoulder pivots beside the body (sleeve and hand printed), turned a little about their length
// The model faces +z. buildPerson(H, 'princess' | 'king' | 'prince', overrides) -> { group, setFace, pose, ... }.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the eyes, the mouth, and the mouth on a loud syllable (all printed on one replacement face card). */
export const PERSON_FACES = {
  calm:  { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  happy: { eyes: 'arc',   mouth: 'grin',  talk: 'laugh' },
  sad:   { eyes: 'sad',   mouth: 'frown', talk: 'small' },
  cry:   { eyes: 'cry',   mouth: 'wail',  talk: 'wail' },
  wow:   { eyes: 'wide',  mouth: 'o',     talk: 'oh' },
  cross: { eyes: 'cross', mouth: 'pout',  talk: 'small' },
  sorry: { eyes: 'down',  mouth: 'flat',  talk: 'small' },
  kind:  { eyes: 'soft',  mouth: 'smile', talk: 'open' },
};

export const PEOPLE = {
  princess: { bodyH: 1.42, kind: 'dress', hair: 'braid', hairC: INK.hairGold, hairD: INK.hairGoldDeep, cloth: INK.dress, clothD: INK.dressDeep, clothL: INK.dressLit, trim: INK.cream, collar: INK.cream, sleeve: INK.cream, shoe: INK.cream, faces: ['calm', 'happy', 'sad', 'cry', 'wow', 'cross', 'sorry'] },
  king: { bodyH: 1.62, kind: 'robe', hair: 'king', hairC: INK.beard, hairD: INK.beardDeep, beard: true, cloth: INK.robe, clothD: INK.robeDeep, clothL: INK.robeLit, trim: INK.gold, collar: INK.cream, sleeve: INK.robe, shoe: INK.bark, faces: ['calm', 'kind'] },
  prince: { bodyH: 1.56, kind: 'tunic', hair: 'short', hairC: INK.hairBrown, hairD: INK.hairBrownDeep, cloth: INK.indigo, clothD: INK.indigoDeep, clothL: INK.indigoLit, trim: INK.cream, collar: INK.cream, sleeve: INK.indigo, shoe: INK.bark, legs: INK.indigoDeep, cape: INK.cape, capeD: INK.capeDeep, faces: ['calm', 'happy', 'wow'] },
};

export function buildPerson(H, who = 'princess', over = {}) {
  const o = { ...PEOPLE[who], ...over }, BH = o.bodyH;
  const K = actorKit(H, { T: 0.035, ppu: 200, edge: 0.012, edgeColor: 'auto', depth: 0.32, shade: '#4a2a18' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = who;
  const hop = pivot(g, 0, 0, 0, `${who} hop`), tilt = pivot(hop, 0, 0.12, 0, `${who} tilt`);   // leans about the hips
  const Y = (y) => y - 0.12;
  const fill = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 7 }); };

  // ---- the body: a frontal card and its profile right behind it (a T) ------------------------------------------------
  const ZB = 0.07, bot = o.kind === 'tunic' ? 0.5 : 0.04;
  const OUT = o.kind === 'dress' ? sym([[0, BH], [0.13, BH - 0.005], [0.25, BH - 0.07], [0.25, BH - 0.3], [0.2, BH * 0.6], [0.36, 0.42], [0.54, 0.1], [0.5, 0.04], [0, 0.04]])
    : o.kind === 'robe' ? sym([[0, BH], [0.15, BH - 0.005], [0.31, BH - 0.09], [0.31, BH - 0.42], [0.33, 0.6], [0.43, 0.08], [0.4, 0.04], [0, 0.04]])
      : sym([[0, BH], [0.14, BH - 0.005], [0.28, BH - 0.08], [0.27, BH - 0.36], [0.23, 0.84], [0.32, 0.52], [0.3, 0.5], [0, 0.5]]);
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(o.cloth); blob(c, OUT, 0.7);
    if (o.kind === 'dress') {
      c.fillStyle = ink(o.clothL); blob(c, sym([[0, BH - 0.03], [0.17, BH - 0.07], [0.18, BH * 0.62], [0, BH * 0.6]]));
      c.fillStyle = ink(o.trim); D2.rect(c, -0.205, BH * 0.585, 0.41, 0.07, 0.03);
      c.fillStyle = ink(INK.red, 'print'); D2.ell(c, 0, BH * 0.62, 0.05, 0.04);
      c.fillStyle = ink(o.clothD); for (const x of [-0.26, 0, 0.26]) blob(c, [[x - 0.035, BH * 0.56], [x + 0.035, BH * 0.56], [x + 0.07, 0.16], [x - 0.07, 0.16]]);   // pleats
      c.fillStyle = ink(o.trim); for (let x = -0.47; x <= 0.471; x += 0.094) D2.ell(c, x, 0.1, 0.055, 0.05);   // the scalloped hem
    } else if (o.kind === 'robe') {
      c.fillStyle = ink(o.clothD); blob(c, [[-0.08, BH - 0.1], [0.08, BH - 0.1], [0.14, 0.06], [-0.14, 0.06]]);
      c.fillStyle = ink(o.trim); D2.rect(c, -0.045, 0.05, 0.09, BH - 0.15, 0.02); D2.rect(c, -0.42, 0.05, 0.84, 0.08, 0.03);
      c.fillStyle = ink(INK.goldDeep, 'print'); for (let y = 0.25; y < BH - 0.2; y += 0.2) D2.ell(c, 0, y, 0.022, 0.022);
    } else {
      c.fillStyle = ink(o.clothL); blob(c, sym([[0, BH - 0.03], [0.16, BH - 0.07], [0.17, 0.9], [0, 0.88]]));
      c.fillStyle = ink(o.trim); D2.rect(c, -0.245, 0.84, 0.49, 0.08, 0.03); D2.rect(c, -0.31, 0.5, 0.62, 0.06, 0.02);
      c.fillStyle = ink(INK.gold, 'print'); D2.rect(c, -0.045, 0.85, 0.09, 0.06, 0.012);
    }
    c.fillStyle = ink(o.collar); D2.ell(c, 0, BH - 0.015, o.kind === 'robe' ? 0.22 : 0.14, o.kind === 'robe' ? 0.1 : 0.07);
  }, 1.2, BH + 0.15, `${who} body`, { layer: { depth: 0.9 } });
  const bodyCard = K.card(bodyFront, { y: Y(0), z: ZB, parent: tilt, name: `${who} body`, back: fill(o.clothD) });
  const DEP = o.kind === 'dress' ? 0.5 : o.kind === 'robe' ? 0.42 : 0.3;
  const SIDE = [[0, bot], [0, BH + 0.06], [-0.05, BH + 0.1], [-0.15, BH + 0.1], [-0.2, BH - 0.06], [-0.24, BH - 0.3], [-DEP * 0.62, BH * 0.6], [-DEP * 0.85, (BH * 0.6 + bot) / 2], [-DEP, bot + 0.04], [-DEP + 0.04, bot]];
  const bodySide = K.card([SIDE, fill(P2.shade(o.cloth, -0.06))], { y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${who} body side` });

  // ---- shoes (flat pads on the page) and, for the prince, legs on hip pivots ----------------------------------------
  const shoePiece = K.piece((c, ink) => { c.fillStyle = ink(o.shoe); D2.ell(c, 0, 0.1, 0.075, 0.1); }, 0.2, 0.22, `${who} shoe`, { layer: { depth: 0.5 }, soft: 0.1 });
  const legs = [];
  if (o.kind === 'tunic') {
    const legPiece = K.piece((c, ink) => { c.fillStyle = ink(o.legs); D2.rect(c, -0.075, 0.08, 0.15, 0.42, 0.04); c.fillStyle = ink(o.shoe); D2.rect(c, -0.09, 0.0, 0.18, 0.2, 0.06); }, 0.24, 0.54, `${who} leg`, { layer: { depth: 0.6 } });
    for (const sd of [-1, 1]) { const p = pivot(tilt, sd * 0.11, Y(0.52), ZB - 0.03, `${who} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.52, name: `${who} leg ${sd}`, back: fill(o.legs) }); legs.push(p); }
  }
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.14, 0.02, 0.06, `${who} foot ${sd}`); K.card(shoePiece, { parent: p, rx: Math.PI / 2, z: -0.02, name: `${who} shoe ${sd}`, back: false, rim: 0.008 }); p.visible = o.kind !== 'tunic'; return p; });

  // ---- the cape (the prince): a card behind the profile's reach ---------------------------------------------------------
  if (o.cape) {
    const capePiece = K.piece((c, ink) => { c.fillStyle = ink(o.cape); blob(c, sym([[0, BH + 0.02], [0.3, BH - 0.02], [0.42, BH - 0.3], [0.46, 0.5], [0.4, 0.42], [0, 0.4]]), 0.7); c.fillStyle = ink(o.capeD); blob(c, sym([[0, BH - 0.1], [0.18, BH - 0.14], [0.22, 0.48], [0, 0.46]])); }, 1.0, BH + 0.1, `${who} cape`, { layer: { depth: 0.8 } });
    K.card(capePiece, { parent: tilt, y: Y(0), z: ZB - DEP - 0.05, name: `${who} cape`, back: fill(o.capeD) });
  }

  // ---- the arms: on shoulder pivots beside the body -----------------------------------------------------------------------
  const AL = 0.6;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, AL + 0.06);
    c.fillStyle = ink(o.sleeve); ribbon(c, [[0, 0], [0.01, -0.22], [0, -0.44]], 0.17, 0.13);
    if (o.kind === 'dress') { c.fillStyle = ink(o.sleeve); D2.ell(c, 0, -0.06, 0.12, 0.11); }    // a puff sleeve
    c.fillStyle = ink(o.trim); D2.rect(c, -0.075, -0.47, 0.15, 0.05, 0.02);
    c.fillStyle = ink(INK.skin); D2.ell(c, 0, -0.54, 0.075, 0.08);
    c.translate(0, -AL - 0.06);
  }, 0.32, AL + 0.2, `${who} arm`, { layer: { depth: 0.7 } });
  const SX = o.kind === 'robe' ? 0.36 : 0.31;
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * SX, Y(BH - 0.1), ZB + T + GAP + 0.03, `${who} arm ${sd}`); K.card(armPiece, { parent: p, y: -AL - 0.06 + 0.06, ry: sd * rad(30), name: `${who} arm ${sd}`, back: fill(P2.shade(o.sleeve, -0.08)) }); return p; });

  // ---- the princess's braid: over her right shoulder, in front of the body ------------------------------------------------
  if (o.hair === 'braid') {
    const braid = K.piece((c, ink) => {
      c.fillStyle = ink(o.hairC); for (let k = 0; k < 5; k++) D2.ell(c, -0.01 * k, 0.6 - k * 0.11, 0.075 - k * 0.004, 0.07);
      c.fillStyle = ink(o.hairD, 'print'); for (let k = 0; k < 5; k++) line(c, ink, o.hairD, 0.012, [[-0.05 - 0.01 * k, 0.6 - k * 0.11 + 0.02], [0.04 - 0.01 * k, 0.6 - k * 0.11 - 0.03]], false);
      c.fillStyle = ink(INK.red); D2.ell(c, -0.07, 0.12, 0.07, 0.045, 0.4); D2.ell(c, 0.03, 0.12, 0.07, 0.045, -0.4); D2.ell(c, -0.02, 0.12, 0.035, 0.035);
      c.fillStyle = ink(o.hairC); D2.ell(c, -0.04, 0.03, 0.05, 0.06);
    }, 0.32, 0.72, `${who} braid`, { layer: { depth: 0.7 } });
    K.card(braid, { parent: tilt, x: -0.15, y: Y(BH - 0.62), z: ZB + T + GAP * 0.6, name: `${who} braid`, back: fill(o.hairD), rim: 0.008 });
  }

  // ---- the head --------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(BH + 0.03), 0.0, `${who} neck`), head = pivot(neck, 0, 0, 0, `${who} head`);
  const ZF = 0.17, R = 0.46, CY = 0.46;                                     // the face card's plane; the face circle (head frame)
  const EY = CY + 0.02, EX = 0.165, MY = CY - 0.2;
  const eyes = (c, ink, kind) => {
    for (const sx of [-1, 1]) {
      const x = sx * EX, y = EY, hi = (r, dx = -0.018, dy = 0.022) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
      const brow = (lift, tl, w = 0.022) => line(c, ink, o.hair === 'king' ? INK.beardDeep : INK.brow, w, [[x - sx * 0.06, y + lift + tl * 0.03], [x + sx * 0.06, y + lift - tl * 0.03]], false);   // tl > 0: inner end up
      if (kind === 'arc' || kind === 'soft') { line(c, ink, INK.eye, 0.026, [[x - 0.055, y - 0.012], [x, y + (kind === 'arc' ? 0.05 : 0.035)], [x + 0.055, y - 0.012]]); if (kind === 'soft') brow(0.11, 0); continue; }
      if (kind === 'cry') { line(c, ink, INK.eye, 0.026, [[x - 0.055, y + 0.02], [x, y - 0.03], [x + 0.055, y + 0.02]]); brow(0.1, 1.2); c.fillStyle = ink(INK.tear, 'print'); D2.ell(c, x + sx * 0.04, y - 0.1, 0.022, 0.04); D2.ell(c, x + sx * 0.05, y - 0.19, 0.018, 0.03); continue; }
      if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.066, 0.074); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.004, 0.036, 0.042); hi(0.013, -0.012, 0.02); brow(0.13, -0.2); continue; }
      if (kind === 'down') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.012, 0.046, 0.034); line(c, ink, INK.eye, 0.02, [[x - 0.058, y + 0.008], [x + 0.058, y + 0.008]], false); brow(0.09, 0.8); continue; }
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.05, 0.058); hi(0.017);
      if (kind === 'sad') brow(0.1, 1.2); else if (kind === 'cross') brow(0.085, -1.1, 0.026); else if (o.hair === 'king') brow(0.1, 0, 0.03);
    }
  };
  const mouth = (c, ink, kind) => {
    const y = MY;
    if (kind === 'smile') return line(c, ink, INK.mouth, 0.022, [[-0.075, y + 0.015], [0, y - 0.035], [0.075, y + 0.015]]);
    if (kind === 'frown') return line(c, ink, INK.mouth, 0.022, [[-0.065, y - 0.025], [0, y + 0.012], [0.065, y - 0.025]]);
    if (kind === 'flat') return line(c, ink, INK.mouth, 0.022, [[-0.05, y - 0.005], [0.05, y - 0.005]], false);
    if (kind === 'pout') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0.01, y - 0.005, 0.032, 0.022); return; }
    if (kind === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, y - 0.01, 0.026, 0.032); return; }
    if (kind === 'grin') { c.fillStyle = ink(INK.mouth, 'print'); c.beginPath(); c.moveTo(-0.09, y + 0.02); c.quadraticCurveTo(0, y + 0.0, 0.09, y + 0.02); c.quadraticCurveTo(0, y - 0.09, -0.09, y + 0.02); c.closePath(); c.fill(); c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -0.05, y - 0.005, 0.1, 0.018, 0.006); return; }
    const sz = { open: [0.05, 0.045], laugh: [0.085, 0.07], small: [0.035, 0.03], wail: [0.07, 0.06], oh: [0.04, 0.055] }[kind] || [0.05, 0.045];
    c.fillStyle = ink(INK.mouth, 'print');
    if (kind === 'laugh') { c.beginPath(); c.moveTo(-sz[0], y + 0.02); c.lineTo(sz[0], y + 0.02); c.bezierCurveTo(sz[0], y - sz[1] * 1.6, -sz[0], y - sz[1] * 1.6, -sz[0], y + 0.02); c.closePath(); c.fill(); }
    else if (kind === 'wail') blob(c, [[-sz[0], y], [-sz[0] * 0.4, y + 0.022], [0, y + 0.006], [sz[0] * 0.4, y + 0.022], [sz[0], y], [sz[0] * 0.6, y - sz[1] * 1.1], [0, y - sz[1] * 1.2], [-sz[0] * 0.6, y - sz[1] * 1.1]]);
    else D2.ell(c, 0, y - 0.01, sz[0], sz[1]);
    c.fillStyle = ink(INK.tongue, 'print'); if (kind !== 'oh' && kind !== 'small') D2.ell(c, 0, y - sz[1] * (kind === 'laugh' ? 0.95 : 0.6), sz[0] * 0.5, sz[1] * 0.35);
  };
  const facePiece = (name) => {
    const [ex, open] = name.split(':'), F = PERSON_FACES[ex];
    return K.piece((c, ink) => {
      c.fillStyle = ink(INK.skin); D2.ell(c, 0, CY, R, R * 0.97);
      if (o.beard) {                                                         // the king's beard frames the chin; the mouth stays clear
        c.fillStyle = ink(o.hairC); blob(c, [[-R * 0.92, CY - 0.05], [-R * 0.8, CY - 0.3], [-0.3, CY - 0.5], [-0.12, CY - 0.6], [0, CY - 0.63], [0.12, CY - 0.6], [0.3, CY - 0.5], [R * 0.8, CY - 0.3], [R * 0.92, CY - 0.05], [0.3, CY - 0.18], [0.1, CY - 0.33], [-0.1, CY - 0.33], [-0.3, CY - 0.18]]);
        c.fillStyle = ink(INK.skin); D2.ell(c, 0, MY - 0.01, 0.12, 0.075);
        c.fillStyle = ink(o.hairC); blob(c, [[-0.17, MY + 0.06], [-0.05, MY + 0.1], [0, MY + 0.075], [0.05, MY + 0.1], [0.17, MY + 0.06], [0.06, MY + 0.03], [0, MY + 0.05], [-0.06, MY + 0.03]]);   // the moustache
      }
      c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.27, CY - 0.1, 0.07, 0.05); D2.ell(c, 0.27, CY - 0.1, 0.07, 0.05);
      // the fringe: hair over the brow, one cut layer
      c.fillStyle = ink(o.hairC);
      if (o.hair === 'braid') blob(c, [[-R * 0.98, CY + 0.06], [-R * 0.9, CY + 0.3], [-0.2, CY + R], [0.2, CY + R], [R * 0.9, CY + 0.3], [R * 0.98, CY + 0.06], [0.36, CY + 0.17], [0.2, CY + 0.2], [0.06, CY + 0.16], [-0.1, CY + 0.21], [-0.26, CY + 0.17], [-0.4, CY + 0.12]]);
      else if (o.hair === 'short') blob(c, [[-R * 0.98, CY + 0.08], [-R * 0.88, CY + 0.32], [-0.2, CY + R + 0.01], [0.2, CY + R + 0.01], [R * 0.88, CY + 0.32], [R * 0.98, CY + 0.08], [0.32, CY + 0.2], [0.12, CY + 0.24], [-0.06, CY + 0.2], [-0.22, CY + 0.24], [-0.38, CY + 0.16]]);
      else blob(c, [[-R * 0.98, CY + 0.04], [-R * 0.92, CY + 0.2], [-R * 0.75, CY + 0.28], [-0.32, CY + 0.2], [-0.4, CY + 0.06]]), blob(c, [[R * 0.98, CY + 0.04], [R * 0.92, CY + 0.2], [R * 0.75, CY + 0.28], [0.32, CY + 0.2], [0.4, CY + 0.06]]);
      if (o.hair === 'king') { c.fillStyle = ink(INK.skinLit); D2.ell(c, 0, CY + 0.3, 0.22, 0.1); }
      eyes(c, ink, F.eyes);
      mouth(c, ink, open ? F.talk : F.mouth);
    }, 1.05, 1.0, `${who} face ${name}`, { layer: { depth: 0.7 } });
  };
  const FACE_NAMES = o.faces.flatMap((n) => [n, `${n}:o`]);
  const face = K.faces(FACE_NAMES, facePiece, { parent: head, z: ZF, y: 0, name: `${who} face`, back: fill(o.hairD, 0.03) });
  // the back hair: behind the face (long for the princess, short for the prince, the king's grey round the back)
  const backPiece = K.piece((c, ink) => {
    c.fillStyle = ink(o.hairD);
    if (o.hair === 'braid') blob(c, [[-0.5, CY - 0.12], [-0.51, CY + 0.2], [-0.33, CY + 0.47], [0, CY + 0.53], [0.33, CY + 0.47], [0.51, CY + 0.2], [0.5, CY - 0.12], [0.3, CY - 0.26], [0, CY - 0.22], [-0.3, CY - 0.26]]);
    else if (o.hair === 'king') {                                            // the king: a bald crown behind the face, white tufts at the ears
      c.fillStyle = ink(INK.skinDeep || INK.skin); D2.ell(c, 0, CY + 0.06, 0.47, 0.46);
      c.fillStyle = ink(o.hairC); blob(c, [[-0.53, CY - 0.16], [-0.55, CY + 0.06], [-0.47, CY + 0.2], [-0.36, CY + 0.12], [-0.38, CY - 0.1]]); blob(c, [[0.53, CY - 0.16], [0.55, CY + 0.06], [0.47, CY + 0.2], [0.36, CY + 0.12], [0.38, CY - 0.1]]);
    }
    else blob(c, [[-0.48, CY - 0.04], [-0.5, CY + 0.2], [-0.32, CY + 0.47], [0, CY + 0.52], [0.32, CY + 0.47], [0.5, CY + 0.2], [0.48, CY - 0.04], [0, CY - 0.16]]);
  }, 1.2, 1.2, `${who} back hair`, { layer: { depth: 0.6 } });
  const back = K.card(backPiece, { parent: head, z: -0.12, name: `${who} back hair`, back: fill(o.hairD) });
  const skull = K.card([[[0, CY - 0.36], [0, CY + 0.44], [-0.16, CY + 0.52], [-0.34, CY + 0.42], [-0.42, CY + 0.15], [-0.36, CY - 0.18], [-0.17, CY - 0.34]], (P) => {
    fill(P2.shade(o.hairC, -0.02))(P);
    P.layer((c) => D2.ell(c, -0.12, CY - 0.02, 0.07, 0.09), INK.skinDeep, { depth: 0.5 });          // the ear
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${who} skull` });
  slotted(9400 + who.length, skull, back);
  // the crown: three points (the princess), five (the king and the prince); a fin behind it so it reads from the side
  const nP = who === 'princess' ? 3 : 5, CW = who === 'king' ? 0.3 : 0.24;
  const crownPiece = K.piece((c, ink) => {
    const pts = [[-CW, 0], [CW, 0]]; for (let k = nP; k >= 0; k--) { const x = -CW + 2 * CW * k / nP; pts.push([x, 0.13]); if (k) pts.push([x - CW / nP, k % 2 || nP === 3 ? 0.26 : 0.2]); }
    c.fillStyle = ink(INK.gold); D2.poly(c, pts);
    c.fillStyle = ink(INK.goldLit); D2.rect(c, -CW, 0.0, 2 * CW, 0.05, 0.01);
    c.fillStyle = ink(INK.red, 'print'); D2.ell(c, 0, 0.09, 0.03, 0.03); c.fillStyle = ink('#4f7fb8', 'print'); D2.ell(c, -CW * 0.55, 0.08, 0.02, 0.02); D2.ell(c, CW * 0.55, 0.08, 0.02, 0.02);
  }, CW * 2 + 0.1, 0.3, `${who} crown`, { layer: { depth: 0.6 }, soft: 0.12 });
  const crown = K.card(crownPiece, { parent: head, y: CY + R * 0.8, z: 0.02, rx: -rad(10), name: `${who} crown`, back: fill(INK.goldDeep), rim: 0.008 });
  slotted(9400 + who.length, skull, back, crown, bodySide);

  const person = {
    who, group: g, hop, tilt, neck, head, arms, legs, feet, face, expr: null, faces: o.faces,
    /** The expression by name (PERSON_FACES); open = the mouth is on a loud syllable. */
    setFace(name, open = false) { if (!o.faces.includes(name)) name = o.faces[0]; face.show(open ? `${name}:o` : name); person.expr = name; },
    /**
     * Pose: y (hop up), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ = down) / headRoll (deg),
     * armL / armR: [swing (deg, + = forward and up), out (deg away from the body; negative = across the chest)],
     * step (-1..1: the legs swing), sit (0..1: the body sinks onto a seat).
     */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, (p.y ?? 0) - 0.42 * (p.sit ?? 0), p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(6) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      legs.forEach((l, i) => { l.rotation.x = (i ? 1 : -1) * rad(28) * (p.step ?? 0); });
      for (const f of feet) f.visible = o.kind !== 'tunic' && !(p.sit > 0.5);
    },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** World position of a hand (i: 0 = left / -x, 1 = right). */
    hand(i, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return arms[i].localToWorld(out.set(0, -0.48, 0.02)); },
    height: BH + 0.12 + 0.08 + CY + R + 0.2,
    clips: () => clips(g),
  };
  person.setFace(o.faces[0]); person.pose({});
  return person;
}
