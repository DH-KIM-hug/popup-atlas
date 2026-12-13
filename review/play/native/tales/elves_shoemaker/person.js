// 구두장이와 요정 / one paper person, built in code with options: the shoemaker, his wife, the three customers and the
// two elves are all this one model (a later shared cast library can take it as it is).
//
// Construction (papercraft mechanisms.md section 12), in model units (feet at 0, the head's top ~1.0; the group is
// scaled to the world height), 2.5 heads tall (톡톡's proportions):
//   legs   two short leg cards on hip pivots (the shoe drawn at the foot), so a walk swings them
//   body   a frontal card (shirt, vest, apron, coat, dress or rags printed in layers) with its profile right behind (a T)
//   arms   on shoulder pivots beside the body, each card turned a little about its length (it reads from the side too)
//   head   on a neck pivot: the hair's back card, a REPLACEMENT face card per eye kind (skin, fringe, eyes, brows, nose,
//          cheeks, beard), the skull's profile behind it (a T), a REPLACEMENT mouth plate per mouth kind, a hat card
//   outfit a second set of body / arm / leg cards an elf changes into (rags -> new clothes): one shows at a time
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes (the face card) + mouth (the plate); talk = the plate on a loud syllable. */
export const FACES = {
  calm:      { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  tired:     { eyes: 'half',  mouth: 'flat',  talk: 'open' },
  surprised: { eyes: 'wide',  mouth: 'o',     talk: 'wow' },
  happy:     { eyes: 'arc',   mouth: 'smile', talk: 'grin' },
  whisper:   { eyes: 'side',  mouth: 'small', talk: 'o' },
  sad:       { eyes: 'sad',   mouth: 'frown', talk: 'cry' },
  sleep:     { eyes: 'shut',  mouth: 'flat',  talk: 'flat' },
  yawn:      { eyes: 'shut',  mouth: 'yawn',  talk: 'yawn' },
  joy:       { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
};
/** The 톡톡 seg emotion -> an expression. */
export const EMO = { null: 'calm', undefined: 'calm', tonedown: 'tired', toneup: 'surprised', happy: 'happy', whisper: 'whisper', sad: 'sad' };

const HIP = 0.2, SHY = 0.5, NECK = 0.55;

/**
 * buildPerson(H, o): o = { name, height (world units), faces: [expression names], skin, hair, hairStyle: 'short' |
 * 'scarf' | 'pigtails' | 'bald', grey (streaks), beard (colour), scarf, ribbon, freckles, hat: null | 'cap' | 'top',
 * hatColor, headScale, outfits: { name: { top, vest, apron, coat, shawl, dress, rag, legs, shoes, socks } }, seed }.
 */
export function buildPerson(H, o = {}) {
  const name = o.name || 'person', skin = o.skin || INK.skin, hair = o.hair || INK.shoeHair;
  const K = actorKit(H, { T: 0.022, ppu: o.ppu || 760, edge: 0.006, edgeColor: P2.shade(skin, 0.08), depth: 0.3, shade: '#4a2a14' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, HIP, 0, `${name} tilt`);       // leans about the hips
  const Y = (y) => y - HIP;
  const tone = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.18, blurPx: 6 }); };
  const outfits = o.outfits || { main: {} }, outfitNames = Object.keys(outfits), parts = {};

  // ---- one outfit: legs, body (T) and arms --------------------------------------------------------------------------
  const legPivots = [-1, 1].map((sd) => pivot(hop, sd * 0.075, HIP, 0.0, `${name} hip ${sd}`));
  const armPivots = [-1, 1].map((sd) => pivot(tilt, sd * 0.178, Y(SHY), 0.03, `${name} shoulder ${sd}`));
  for (const on of outfitNames) {
    const f = { top: INK.shirt, legs: INK.trousers, shoes: INK.boot, ...outfits[on] }, cards = [];
    const dress = f.dress || f.rag, hem = dress ? 0.05 : 0.15;
    // legs: a stub of trouser (or sock) and a shoe at the foot
    const legPiece = K.piece((c, ink) => {
      c.fillStyle = ink(f.socks || f.legs); ribbon(c, [[0, 0.0], [0, -0.14]], 0.085, 0.08);
      if (f.socks && f.stripe) { c.fillStyle = ink(f.stripe, 'print'); for (const y of [-0.04, -0.08, -0.12]) D2.rect(c, -0.042, y - 0.01, 0.084, 0.018); }
      c.fillStyle = ink(f.shoes); blob(c, [[-0.05, -0.13], [0.05, -0.135], [0.07, -0.17], [0.05, -0.2], [-0.05, -0.2], [-0.065, -0.17]]);
    }, 0.16, 0.22, `${name} leg`, { layer: { depth: 0.6 } });
    for (const lp of legPivots) cards.push(K.card(legPiece, { parent: lp, z: -0.01, name: `${name} leg (${on})`, back: tone(P2.shade(f.legs, -0.1)) }));
    // the body: front card
    const W = 0.17;
    const outline = dress ? sym([[0, 0.565], [0.1, 0.56], [0.17, 0.53], [0.18, 0.44], [0.15, 0.32], [0.19, 0.18], [0.24, 0.06], [0.2, 0.035], [0, 0.03]])
      : sym([[0, 0.565], [0.1, 0.56], [0.17, 0.53], [W + 0.01, 0.44], [W - 0.01, 0.3], [W, 0.17], [0.15, 0.14], [0, 0.14]]);
    const bodyPiece = K.piece((c, ink) => {
      c.fillStyle = ink(dress || f.coat || f.top); blob(c, outline);
      if (f.rag) {                                                   // one ragged sheet: a jagged hem, two patches
        c.fillStyle = ink(INK.ragDeep, 'print'); for (const [x, y, s] of [[-0.08, 0.3, 0.05], [0.09, 0.16, 0.045]]) D2.rect(c, x - s / 2, y - s / 2, s, s, 0.005);
        line(c, ink, INK.ragDeep, 0.012, [[-0.2, 0.09], [-0.12, 0.13], [-0.05, 0.08], [0.04, 0.13], [0.12, 0.08], [0.2, 0.12]], false);
      }
      if (f.shirtUnder || (!f.rag && (f.vest || f.coat || f.apron))) { c.fillStyle = ink(f.shirtUnder || f.top); blob(c, sym([[0, 0.565], [0.06, 0.56], [0.07, 0.44], [0.03, 0.36], [0, 0.35]])); }   // the shirt at the neck
      if (f.coat) { c.fillStyle = ink(P2.shade(f.coat, 0.1)); for (const sd of [-1, 1]) blob(c, [[sd * 0.07, 0.56], [sd * 0.02, 0.36], [sd * 0.06, 0.33], [sd * 0.12, 0.5]]); c.fillStyle = ink(INK.cocoa, 'print'); for (const y of [0.3, 0.24, 0.18]) D2.ell(c, 0.035, y, 0.012, 0.012); }
      if (f.vest) { c.fillStyle = ink(f.vest); for (const sd of [-1, 1]) blob(c, [[sd * 0.06, 0.55], [sd * 0.16, 0.53], [sd * 0.165, 0.3], [sd * 0.14, 0.24], [sd * 0.02, 0.27], [sd * 0.03, 0.4]]); c.fillStyle = ink('#e9d48a', 'print'); for (const y of [0.42, 0.36, 0.3]) D2.ell(c, -0.04, y, 0.01, 0.01); }
      if (f.apron) { c.fillStyle = ink(f.apron); blob(c, [[-0.07, 0.42], [0.07, 0.42], [0.1, 0.3], [0.12, dress ? 0.08 : 0.15], [-0.12, dress ? 0.08 : 0.15], [-0.1, 0.3]]); c.fillStyle = ink(P2.shade(f.apron, -0.14), 'print'); D2.rect(c, -0.05, 0.25, 0.1, 0.06, 0.01); }
      if (f.shawl) { c.fillStyle = ink(f.shawl); blob(c, sym([[0, 0.565], [0.12, 0.56], [0.19, 0.5], [0.17, 0.42], [0.08, 0.36], [0, 0.32]])); c.fillStyle = ink(P2.shade(f.shawl, -0.18), 'print'); for (let k = -3; k <= 3; k++) D2.ell(c, k * 0.035, 0.335 + Math.abs(k) * 0.012, 0.008, 0.014); }
      if (f.belt) { c.fillStyle = ink(f.belt); D2.rect(c, -0.165, 0.2, 0.33, 0.035, 0.005); }
    }, 0.56, 0.6, `${name} body`, { layer: { depth: 0.9 } });
    cards.push(K.card(bodyPiece, { parent: tilt, y: Y(0), z: 0.05, name: `${name} body (${on})`, back: tone(P2.shade(dress || f.coat || f.top, -0.1)) }));
    const side = dress ? [[0.0, 0.03], [0.0, 0.56], [-0.06, 0.56], [-0.14, 0.5], [-0.15, 0.3], [-0.2, 0.1], [-0.18, 0.03]] : [[0.0, 0.14], [0.0, 0.56], [-0.06, 0.56], [-0.13, 0.5], [-0.15, 0.32], [-0.14, 0.14]];
    cards.push(K.card([side, tone(P2.shade(dress || f.coat || f.top, -0.06))], { parent: tilt, y: Y(0), z: 0.05 - T / 2 - GAP, ry: PROFILE, name: `${name} body side (${on})` }));
    // arms
    const armPiece = K.piece((c, ink) => {
      c.fillStyle = ink(f.sleeve || f.coat || (f.rag ? skin : f.top)); ribbon(c, [[0, 0], [0.006, -0.1], [0, -0.19]], 0.078, 0.066);
      c.fillStyle = ink(skin); D2.ell(c, 0, -0.215, 0.04, 0.042);
    }, 0.16, 0.3, `${name} arm`, { layer: { depth: 0.6 } });
    armPivots.forEach((ap, i) => cards.push(K.card(armPiece, { parent: ap, ry: (i ? 1 : -1) * rad(30), name: `${name} arm (${on})`, back: tone(P2.shade(f.coat || f.top, -0.12)) })));
    parts[on] = cards;
  }

  // ---- the head ---------------------------------------------------------------------------------------------------------
  const HS = o.headScale || 1;
  const neck = pivot(tilt, 0, Y(NECK), 0.03, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`); head.scale.setScalar(HS);
  const FCY = 0.19, RX = 0.17, RY = 0.165, ZF = 0.07;
  // the hair's back card (and the scarf, the pigtails): the head's silhouette behind the face
  const hairPiece = K.piece((c, ink) => {
    const st = o.hairStyle || 'short';
    if (st === 'scarf') {
      c.fillStyle = ink(o.scarf || INK.scarf); blob(c, sym([[0, 0.42], [0.13, 0.4], [0.21, 0.31], [0.22, 0.17], [0.19, 0.06], [0.12, 0.02], [0, 0.02]]));
      c.fillStyle = ink(P2.shade(o.scarf || INK.scarf, -0.12)); blob(c, [[0.17, 0.08], [0.27, 0.02], [0.3, -0.04], [0.24, -0.03], [0.2, 0.0]]); blob(c, [[0.17, 0.07], [0.22, -0.05], [0.18, -0.08], [0.15, -0.0]]);
      c.fillStyle = ink('#f6e7c8', 'print'); for (const [x, y] of [[-0.12, 0.33], [0.0, 0.38], [0.12, 0.33], [-0.17, 0.2], [0.17, 0.2]]) D2.ell(c, x, y, 0.016, 0.016);   // white dots
    } else if (st !== 'bald') {
      c.fillStyle = ink(hair); blob(c, sym(st === 'pigtails' ? [[0, 0.41], [0.12, 0.395], [0.19, 0.33], [0.205, 0.22], [0.19, 0.1], [0, 0.1]] : [[0, 0.40], [0.12, 0.39], [0.19, 0.32], [0.2, 0.2], [0.18, 0.08], [0, 0.08]]));
      if (st === 'pigtails') for (const sd of [-1, 1]) { c.fillStyle = ink(hair); blob(c, [[sd * 0.18, 0.24], [sd * 0.27, 0.22], [sd * 0.31, 0.12], [sd * 0.28, 0.05], [sd * 0.22, 0.08], [sd * 0.18, 0.16]]); c.fillStyle = ink(o.ribbon || INK.red); D2.ell(c, sd * 0.205, 0.23, 0.035, 0.022, sd * 0.5); }
    }
    for (const sd of [-1, 1]) { c.fillStyle = ink(skin); D2.ell(c, sd * 0.172, 0.17, 0.035, 0.045); c.fillStyle = ink(P2.shade(skin, -0.1), 'print'); D2.ell(c, sd * 0.172, 0.17, 0.015, 0.022); }   // human ears
  }, 0.66, 0.5, `${name} hair`, { layer: { depth: 0.8 } });
  K.card(hairPiece, { parent: head, z: ZF - 0.05, name: `${name} hair`, back: tone(P2.shade(o.hairStyle === 'scarf' ? (o.scarf || INK.scarf) : hair, -0.12)) });
  // the face: one card per eye kind
  const eyes = (c, ink, kind) => {
    for (const sx of [-1, 1]) {
      const x = sx * 0.068, y = FCY + 0.015, brow = (lift, tl, w = 0.014) => line(c, ink, P2.shade(hair, -0.2), w, [[x - sx * 0.032, y + lift + tl * 0.015], [x + sx * 0.032, y + lift - tl * 0.015]], false);
      if (kind === 'arc') { line(c, ink, INK.eye, 0.014, [[x - 0.03, y - 0.008], [x, y + 0.026], [x + 0.03, y - 0.008]]); brow(0.06, -0.3); continue; }
      if (kind === 'shut') { line(c, ink, INK.eye, 0.013, [[x - 0.03, y + 0.008], [x, y - 0.016], [x + 0.03, y + 0.008]]); brow(0.05, -0.4); continue; }
      if (kind === 'half') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.006, 0.022, 0.014); line(c, ink, P2.shade(skin, -0.3), 0.012, [[x - 0.03, y + 0.004], [x + 0.03, y + 0.004]], false); brow(0.045, -0.9); continue; }
      if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.033, 0.038); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.017, 0.02); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.006, y + 0.009, 0.006, 0.006); brow(0.068, -0.2); continue; }
      const dx = kind === 'side' ? 0.012 : 0;
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + dx, y, 0.022, 0.026); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx - 0.007, y + 0.01, 0.0075, 0.0075);
      if (kind === 'sad') brow(0.052, 1.1); else if (kind === 'side') brow(0.055, 0.4); else brow(0.055, 0);
    }
  };
  const faceKinds = [...new Set((o.faces || Object.keys(FACES)).map((n) => FACES[n].eyes))];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(skin); D2.ell(c, 0, FCY, RX, RY);
    const st = o.hairStyle || 'short';
    if (st === 'short' || st === 'pigtails') { c.fillStyle = ink(hair); blob(c, sym([[0, FCY + RY + 0.012], [0.1, FCY + RY - 0.005], [0.165, FCY + 0.09], [0.172, FCY + 0.04], [0.12, FCY + 0.1], [0.04, FCY + 0.085], [0, FCY + 0.1]])); }   // the fringe
    if (st === 'scarf') { c.fillStyle = ink(o.hair || INK.wifeHair); blob(c, sym([[0, FCY + RY - 0.005], [0.09, FCY + RY - 0.02], [0.15, FCY + 0.1], [0.11, FCY + 0.11], [0, FCY + 0.115]])); c.fillStyle = ink(o.scarf || INK.scarf); blob(c, sym([[0, FCY + RY + 0.03], [0.12, FCY + RY + 0.01], [0.175, FCY + 0.1], [0.15, FCY + 0.13], [0.06, FCY + RY - 0.01], [0, FCY + RY - 0.005]])); }
    if (o.grey) { c.fillStyle = ink(o.grey, 'print'); for (const sd of [-1, 1]) D2.ell(c, sd * 0.13, FCY + 0.1, 0.02, 0.035, sd * 0.4); }
    if (o.beard) { c.fillStyle = ink(o.beard); blob(c, sym([[0, FCY - RY - 0.03], [0.07, FCY - RY - 0.01], [0.13, FCY - 0.08], [0.16, FCY - 0.01], [0.1, FCY - 0.04], [0.04, FCY - 0.03], [0, FCY - 0.045]])); }
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.105, FCY - 0.035, 0.03, 0.022); D2.ell(c, 0.105, FCY - 0.035, 0.03, 0.022);
    if (o.freckles) { c.fillStyle = ink('#c0805a', 'print'); for (const [x, y] of [[-0.035, -0.015], [-0.05, -0.03], [-0.025, -0.035], [0.035, -0.015], [0.05, -0.03], [0.025, -0.035]]) D2.ell(c, x, FCY + y, 0.006, 0.006); }
    c.fillStyle = ink(P2.shade(skin, -0.12)); D2.ell(c, 0, FCY - 0.025, 0.026, 0.02);      // the nose, a small cut dot
    eyes(c, ink, kind);
  }, 0.4, 0.42, `${name} face ${kind}`, { layer: { depth: 0.7 } });
  const face = K.faces(faceKinds, facePiece, { parent: head, z: ZF, name: `${name} face`, back: tone(P2.shade(skin, -0.08)) });
  // the skull's profile behind the face (a T)
  K.card([[[0, 0.04], [0, 0.36], [-0.08, 0.385], [-0.17, 0.34], [-0.21, 0.22], [-0.18, 0.08], [-0.09, 0.03]], (P) => { tone(o.hairStyle === 'scarf' ? (o.scarf || INK.scarf) : o.hairStyle === 'bald' ? skin : hair)(P); P.layer((c) => D2.ell(c, -0.07, 0.17, 0.032, 0.042), skin, { depth: 0.5 }); }],
    { parent: head, z: ZF - T / 2 - GAP - 0.015, ry: PROFILE, name: `${name} skull` });
  // the mouth: one plate per kind (a small skin-coloured plate on a stand-off, the mouth printed on it)
  const MK = [...new Set((o.faces || Object.keys(FACES)).flatMap((n) => [FACES[n].mouth, FACES[n].talk]))];
  const mouthPiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(o.beard && kind !== 'yawn' ? o.beard : skin); D2.ell(c, 0, 0.0, 0.06, 0.04);
    const my = 0.0;
    if (kind === 'smile') line(c, ink, INK.mouth, 0.011, [[-0.03, my + 0.008], [0, my - 0.014], [0.03, my + 0.008]]);
    else if (kind === 'flat') line(c, ink, INK.mouth, 0.011, [[-0.025, my], [0.025, my]], false);
    else if (kind === 'small') line(c, ink, INK.mouth, 0.01, [[-0.012, my], [0.012, my]], false);
    else if (kind === 'frown') line(c, ink, INK.mouth, 0.011, [[-0.028, my - 0.01], [0, my + 0.008], [0.028, my - 0.01]]);
    else {
      const [w, h] = { open: [0.024, 0.016], o: [0.013, 0.014], wow: [0.02, 0.024], grin: [0.036, 0.022], cry: [0.03, 0.018], yawn: [0.026, 0.034] }[kind];
      c.fillStyle = ink(INK.mouth);
      if (kind === 'grin') { c.beginPath(); c.moveTo(-w, my + 0.01); c.lineTo(w, my + 0.01); c.bezierCurveTo(w, my - h * 1.6, -w, my - h * 1.6, -w, my + 0.01); c.closePath(); c.fill(); }
      else D2.ell(c, 0, my, w, h);
      if (kind !== 'o') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - h * 0.5, w * 0.55, h * 0.4); }
    }
  }, 0.14, 0.1, `${name} mouth ${kind}`, { layer: { depth: 0.5 }, soft: 0.1 });
  const mouth = K.faces(MK, mouthPiece, { parent: head, y: FCY - 0.085, z: ZF + 0.022, name: `${name} mouth`, back: tone(skin) });
  // a hat
  if (o.hat === 'top') {
    const hp = K.piece((c, ink) => { c.fillStyle = ink(o.hatColor || INK.hatCocoa); D2.rect(c, -0.12, 0.0, 0.24, 0.2, 0.02); D2.ell(c, 0, 0.005, 0.22, 0.03); c.fillStyle = ink(P2.shade(o.hatColor || INK.hatCocoa, -0.25), 'print'); D2.rect(c, -0.12, 0.02, 0.24, 0.035); }, 0.48, 0.26, `${name} hat`, { layer: { depth: 0.8 } });
    K.card(hp, { parent: head, y: FCY + RY - 0.03, z: ZF - 0.02, name: `${name} hat`, back: tone(P2.shade(o.hatColor || INK.hatCocoa, -0.1)) });
  }
  if (o.hat === 'cap') {
    const hp = K.piece((c, ink) => { c.fillStyle = ink(o.hatColor || '#6c6a8a'); blob(c, sym([[0, 0.11], [0.12, 0.1], [0.19, 0.04], [0.2, 0.0], [0, 0.0]])); c.fillStyle = ink(P2.shade(o.hatColor || '#6c6a8a', -0.2), 'print'); D2.rect(c, -0.2, 0.0, 0.4, 0.025); }, 0.44, 0.15, `${name} cap`, { layer: { depth: 0.8 } });
    K.card(hp, { parent: head, y: FCY + RY - 0.035, z: ZF + 0.005, name: `${name} cap`, back: tone(P2.shade(o.hatColor || '#6c6a8a', -0.1)) });
  }

  g.scale.setScalar(o.height || 3.4);
  const person = {
    group: g, hop, tilt, neck, head, arms: armPivots, legs: legPivots, face, mouth, expr: null, outfit: null, height: o.height || 3.4,
    /** The expression by name (FACES); open = the mouth on a loud syllable. */
    setFace(n, open = false) { const f = FACES[n] || FACES.calm; if (!face.cards[f.eyes]) return person.setFace('calm', open); face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); person.expr = n; },
    setOutfit(n) { if (n === person.outfit) return; for (const [k, cs] of Object.entries(parts)) for (const c of cs) c.visible = k === n; person.outfit = n; },
    /**
     * Pose: y (hop, model units), lean (deg fwd), sway (deg sideways), headYaw / headPitch (+ down) / headRoll,
     * armL / armR: [swing (deg, + forward / up), out (deg away from the body)], step (-1..1: the legs swing), sit 0..1.
     */
    pose(p = {}) {
      const sit = p.sit ?? 0;
      hop.position.set(p.shake ? p.shake[0] : 0, (p.y ?? 0) - sit * 0.12, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; armPivots[i].rotation.set(-rad(a[0]), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      for (let i = 0; i < 2; i++) legPivots[i].rotation.x = -rad(80) * sit + (i ? 1 : -1) * rad(28) * (p.step ?? 0);
    },
    /** World position of a point in the head's frame (x across, y up, z out of the face). */
    headPoint(x = 0, y = FCY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** World position of the right hand (to hold a prop). */
    hand(i = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return armPivots[i].localToWorld(out.set(0, -0.22, 0.02)); },
  };
  person.setOutfit(outfitNames[0]); person.setFace((o.faces || ['calm'])[0]); person.pose({});
  return person;
}
