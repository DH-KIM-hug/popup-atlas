// 콩쥐팥쥐 / the cast: paper models built in code (no generated images), papercraft mechanisms.md section 12. Who they
// are follows 톡톡 동화극장's designs (never its art). Every kind is ONE function with options, so it can move into a
// shared cast library: buildPerson (콩쥐, 팥쥐, 새엄마, 선녀, 원님 and anyone in hanbok), buildOx, buildToad, buildSparrow.
//
// person  toy proportions (a big head, about 3 units tall): a chima (or a robe) as a frontal card with its profile card
//         behind (a T), a short jeogori over it, sleeves on shoulder pivots (a hand at the end, a prop socket in it),
//         two shoes that peek out under the hem, the head on a neck pivot: hair card behind a round FACE card (one
//         replacement card per eye kind) and a small MOUTH card on a stand-off (one per mouth kind), the skull's profile
//         behind (a T); hair: braid | bun | fairy | none; hats: samo (the magistrate's) | jokduri (the bride's crown)
// ox      two flank cards and one strip creased over the back (a folded volume), four legs on hip pivots, a head on a
//         neck pivot with a face card per expression, horns and ears behind it, a tail
// toad    a squat frontal body with its profile behind, haunch cards on both sides, a face card per expression
// sparrow a profile body with a frontal breast card across it (a T), a wing on a pivot each side, a beak card per state
// Every model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Person expressions: eye card + mouth card (+ the mouth on a loud syllable). */
export const PERSON_FACES = {
  calm:      { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
  sad:       { eyes: 'sad',   mouth: 'frown', talk: 'wail' },
  worried:   { eyes: 'sad',   mouth: 'flat',  talk: 'o' },
  surprised: { eyes: 'wide',  mouth: 'o',     talk: 'o' },
  stern:     { eyes: 'stern', mouth: 'flat',  talk: 'shout' },
  smug:      { eyes: 'half',  mouth: 'smirk', talk: 'open' },
  shy:       { eyes: 'shut',  mouth: 'smile', talk: 'open' },
  sorry:     { eyes: 'down',  mouth: 'flat',  talk: 'o' },
  peek:      { eyes: 'side',  mouth: 'pout',  talk: 'o' },
  kind:      { eyes: 'kind',  mouth: 'smile', talk: 'open' },
  eat:       { eyes: 'shut',  mouth: 'chew',  talk: 'open' },
};

/**
 * buildPerson(H, o): o = { name, height (units, default 3), skin, hair ('braid' | 'bun' | 'fairy' | 'none'), hairColor,
 * jacket, jacketTrim, sleeves (colour or [stripes] for 색동), skirt, skirtBand, ribbon, robe (true: a long robe and a
 * belt instead of jeogori + chima), hat ('samo' | 'jokduri' | null), shoes, shoeFlower, scarf ([c1, c2]: the fairy's),
 * cheeks (true: the bride's red dots), seed }.
 */
export function buildPerson(H, o = {}) {
  const O = { name: 'person', height: 3, skin: INK.skin, hair: 'braid', hairColor: INK.hair, jacket: INK.kongJacket, jacketTrim: INK.collar,
    sleeves: null, skirt: INK.kongSkirt, skirtBand: null, ribbon: INK.kongRibbon, robe: false, hat: null, shoes: '#f3e6d0', shoeFlower: null,
    scarf: null, cheeks: false, ...o };
  const S = O.height / 3;
  const K = actorKit(H, { T: 0.04, ppu: 190, edge: 0.012, edgeColor: P2.shade(O.skirt, 0.25), depth: 0.4, shade: '#3a2418' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = O.name;
  const root = pivot(g, 0, 0, 0, `${O.name} root`); root.scale.setScalar(S);
  const hop = pivot(root, 0, 0, 0, `${O.name} hop`), tilt = pivot(hop, 0, 0.1, 0, `${O.name} tilt`);
  const Y = (y) => y - 0.1;
  const cloth = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2418', { alpha: 0.2, blurPx: 8 }); };

  // ---- the chima (or the robe): a frontal card, its profile behind ------------------------------------------------------
  const top = O.robe ? 2.0 : 1.72, hemW = O.robe ? 0.62 : 0.78, topW = O.robe ? 0.5 : 0.42;
  const skirtPiece = K.piece((c, ink) => {
    c.fillStyle = ink(O.skirt); blob(c, sym([[0, top], [topW, top], [topW + 0.08, top - 0.5], [hemW - 0.04, 0.35], [hemW, 0.1], [hemW - 0.12, 0.04], [0, 0.06]]), 0.6);
    c.fillStyle = ink(P2.shade(O.skirt, -0.1), 'print'); for (const x of [-0.42, -0.14, 0.16, 0.44]) { c.beginPath(); c.moveTo(x * 0.62, top - 0.15); c.lineTo(x, 0.12); c.lineWidth = 0.028; c.strokeStyle = ink(P2.shade(O.skirt, -0.12), 'print'); c.stroke(); }   // the pleats
    if (O.skirtBand) { c.fillStyle = ink(O.skirtBand); blob(c, sym([[0, 0.34], [hemW - 0.05, 0.36], [hemW - 0.01, 0.16], [0, 0.15]]), 0.4); }
    if (O.robe) { c.fillStyle = ink(P2.shade(O.skirt, -0.14)); blob(c, [[0.02, top - 0.05], [0.16, top - 0.1], [0.12, 0.08], [0.02, 0.08]], 0.5); c.fillStyle = ink(O.jacketTrim, 'print'); D2.rect(c, -0.5, 1.28, 1.0, 0.12, 0.04); }
  }, 1.8, top + 0.2, `${O.name} skirt`, { layer: { depth: 0.8 } });
  K.card(skirtPiece, { y: Y(0.06), z: 0.1, parent: tilt, name: `${O.name} skirt`, back: cloth(P2.shade(O.skirt, -0.08)) });
  const SIDE = [[0.32, 0.06], [0.42, 0.4], [0.3, top - 0.4], [0.22, top], [-0.24, top], [-0.34, top - 0.4], [-0.46, 0.4], [-0.38, 0.06]];
  const side = K.card([SIDE, cloth(P2.shade(O.skirt, -0.05))], { y: Y(0.06), z: 0.1 - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${O.name} skirt side` });

  // ---- the jeogori: a short jacket over the top of the chima ---------------------------------------------------------------
  const J0 = top - (O.robe ? 0.75 : 0.22), J1 = top + 0.38;
  const jacketPiece = K.piece((c, ink) => {
    c.fillStyle = ink(O.jacket); blob(c, sym([[0, J1], [0.24, J1], [0.46, J1 - 0.1], [0.5, J1 - 0.36], [0.44, J0], [0, J0 - 0.04]]), 0.5);
    c.fillStyle = ink(O.jacketTrim); c.beginPath(); c.moveTo(-0.2, J1); c.lineTo(0.16, J0 + 0.06); c.lineTo(0.28, J0 + 0.12); c.lineTo(-0.06, J1); c.closePath(); c.fill();   // the white collar
    if (!O.robe && O.ribbon) { c.fillStyle = ink(O.ribbon); ribbon(c, [[0.08, J0 + 0.16], [0.14, J0 - 0.3], [0.1, J0 - 0.62]], 0.1, 0.08); ribbon(c, [[0.08, J0 + 0.16], [0.24, J0 - 0.2], [0.26, J0 - 0.44]], 0.09, 0.07); D2.ell(c, 0.08, J0 + 0.16, 0.09, 0.07); }
    if (O.robe) { c.fillStyle = ink(INK.wonBelt); D2.rect(c, -0.5, J0 + 0.05, 1.0, 0.12, 0.05); }
  }, 1.3, J1 + 0.1, `${O.name} jacket`, { layer: { depth: 0.7 } });
  K.card(jacketPiece, { y: Y(0.06), z: 0.1 + T + GAP, parent: tilt, name: `${O.name} jacket`, back: cloth(P2.shade(O.jacket, -0.1)) });

  // ---- shoes: flat boat shapes peeking out under the hem ---------------------------------------------------------------------
  const shoePiece = K.piece((c, ink) => {
    c.fillStyle = ink(O.shoes); blob(c, [[-0.11, 0], [0.11, 0], [0.12, 0.2], [0.05, 0.34], [0, 0.38], [-0.05, 0.34], [-0.12, 0.2]], 0.7);
    if (O.shoeFlower) { c.fillStyle = ink(O.shoeFlower, 'print'); for (let k = 0; k < 5; k++) D2.ell(c, Math.cos(k * 1.26) * 0.04, 0.2 + Math.sin(k * 1.26) * 0.04, 0.03, 0.03); }
  }, 0.3, 0.42, `${O.name} shoe`, { layer: { depth: 0.5 }, soft: 0.1 });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.2, 0.02, 0.22, `${O.name} foot ${sd}`); K.card(shoePiece, { parent: p, rx: -Math.PI / 2, z: 0.0, y: 0.0, name: `${O.name} shoe ${sd}`, back: false, rim: 0.01 }); return p; });

  // ---- the sleeves: on shoulder pivots, a hand at the end and a socket for a prop ---------------------------------------------
  const SL = 0.78;
  const sleeveCol = Array.isArray(O.sleeves) ? O.jacket : (O.sleeves || O.jacket);
  const armPiece = K.piece((c, ink) => {
    c.translate(0, SL + 0.1);
    c.fillStyle = ink(sleeveCol); ribbon(c, [[0, 0], [0.02, -SL * 0.5], [0, -SL + 0.08]], 0.3, 0.26);
    if (Array.isArray(O.sleeves)) O.sleeves.forEach((col, i) => { c.fillStyle = ink(col); D2.rect(c, -0.15, -0.16 - i * 0.085, 0.3, 0.08, 0); });   // 색동: rainbow bands
    c.fillStyle = ink(O.jacketTrim); D2.rect(c, -0.14, -SL + 0.02, 0.28, 0.07, 0.02);
    c.fillStyle = ink(O.skin); D2.ell(c, 0, -SL - 0.06, 0.1, 0.1);
    c.translate(0, -SL - 0.1);
  }, 0.5, SL + 0.32, `${O.name} sleeve`, { layer: { depth: 0.6 } });
  const hands = [];
  const arms = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * 0.47, Y(J1 - 0.08), 0.1 + T * 2 + GAP * 2, `${O.name} arm ${sd}`);
    K.card(armPiece, { parent: p, y: -SL - 0.1, ry: sd * rad(28), name: `${O.name} sleeve ${sd}`, back: cloth(P2.shade(sleeveCol, -0.1)) });
    const hand = pivot(p, 0, -SL - 0.06, 0.04, `${O.name} hand ${sd}`); hands.push(hand);
    return p;
  });

  // ---- the head --------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(J1 + 0.02), 0.08, `${O.name} neck`), head = pivot(neck, 0, 0.42, 0, `${O.name} head`);
  K.card([[[-0.09, -0.46], [0.09, -0.46], [0.08, -0.25], [-0.08, -0.25]], cloth(INK.skinDeep, 0.02)], { parent: head, z: -0.02, name: `${O.name} neck card`, rim: 0.006 });
  const R0 = 0.44;
  // hair: the card behind the face (the crown, the part, side hair), and its style behind that
  const hairPiece = K.piece((c, ink) => {
    c.translate(0, 0.62);
    c.fillStyle = ink(O.hairColor);
    if (O.hair !== 'none') blob(c, sym([[0, R0 + 0.07], [0.3, R0 - 0.02], [0.48, 0.16], [0.5, -0.1], [0.42, -0.3], [0.3, -0.26], [0.0, -0.1]]), 0.8);
    if (O.hair === 'bun' || O.hair === 'fairy') { D2.ell(c, 0, R0 + 0.12, 0.2, 0.15); }
    if (O.hair === 'fairy') { c.fillStyle = ink('#f0c44e'); D2.ell(c, 0, R0 + 0.3, 0.07, 0.07); c.fillStyle = ink(O.hairColor); blob(c, [[-0.08, R0 + 0.12], [-0.18, R0 + 0.4], [-0.05, R0 + 0.52], [0.05, R0 + 0.52], [0.18, R0 + 0.4], [0.08, R0 + 0.12]], 0.7); }
    c.translate(0, -0.62);
  }, 1.2, 1.5, `${O.name} hair`, { layer: { depth: 0.6 } });
  if (O.hair !== 'none') K.card(hairPiece, { parent: head, y: -0.62, z: -0.01, name: `${O.name} hair`, back: cloth(P2.shade(O.hairColor, 0.04), 0.03) });
  // the skull's profile (a T): the back of the head and the braid / bun seen from the side
  const skullPts = [[0.12, 0.42], [-0.12, 0.47], [-0.38, 0.32], [-0.48, 0.02], [-0.4, -0.26], [-0.16, -0.36], [0.12, -0.3]];
  const skull = K.card([skullPts, (P) => {
    P.fill(O.hair === 'none' ? O.skin : O.hairColor); P.innerShade('#000000', { alpha: 0.18, blurPx: 6 });
    if (O.hair !== 'none') P.layer((c) => D2.ell(c, 0.02, -0.02, 0.07, 0.09), O.skin, { depth: 0.4 });   // the ear
  }], { parent: head, z: -0.04 - T / 2 - GAP, ry: PROFILE, name: `${O.name} skull` });
  if (O.hair === 'braid') {
    const braid = pivot(head, 0, -0.12, -0.16, `${O.name} braid`);
    K.card(K.piece((c, ink) => { c.fillStyle = ink(O.hairColor); for (let k = 0; k < 5; k++) D2.ell(c, (k % 2 ? 0.02 : -0.02), 1.0 - k * 0.17, 0.075, 0.1); c.fillStyle = ink(O.ribbon || '#c8423e'); blob(c, [[0, 0.24], [-0.1, 0.06], [-0.07, -0.06], [0, 0.08], [0.07, -0.06], [0.1, 0.06]], 0.8); }, 0.3, 1.14, `${O.name} braid`, { layer: { depth: 0.5 } }),
      { parent: braid, y: -1.02, ry: Math.PI, name: `${O.name} braid` });
  }
  // the face: one card per eye kind (brows, eyes, cheeks); the mouth on its own small card in front
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.16, y = 0.0;
    const brow = (lift, tl) => line(c, ink, INK.brow, 0.035, [[x - sx * 0.08, y + 0.16 + lift + tl * 0.04], [x + sx * 0.08, y + 0.16 + lift - tl * 0.04]], false);
    const dot = (r = 0.055, dx = 0, dy = 0) => { c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x + dx, y + dy, r * 0.9, r); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx - 0.018, y + dy + 0.022, r * 0.32, r * 0.32); };
    if (kind === 'arc') { line(c, ink, INK.ink, 0.035, [[x - 0.07, y - 0.02], [x, y + 0.06], [x + 0.07, y - 0.02]]); brow(0.02, 0.2); return; }
    if (kind === 'shut') { line(c, ink, INK.ink, 0.032, [[x - 0.07, y + 0.02], [x, y - 0.04], [x + 0.07, y + 0.02]]); brow(0.0, 0.3); return; }
    if (kind === 'down') { line(c, ink, INK.ink, 0.032, [[x - 0.07, y - 0.0], [x, y - 0.05], [x + 0.07, y - 0.0]]); brow(0.0, 0.9); return; }
    if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.075, 0.085); dot(0.045); brow(0.06, -0.1); return; }
    if (kind === 'sad') { dot(0.05, 0, -0.01); brow(0.0, 1.1); c.fillStyle = ink('#a9d6ec', 'print'); if (sx > 0) D2.ell(c, x + 0.05, y - 0.11, 0.022, 0.034); return; }
    if (kind === 'stern') { dot(0.05); c.fillStyle = ink(P2.shade(O.skin, -0.1)); D2.rect(c, x - 0.07, y + 0.01, 0.14, 0.06, 0.02); brow(-0.03, -1.2); return; }
    if (kind === 'half') { dot(0.05); c.fillStyle = ink(P2.shade(O.skin, -0.06)); D2.rect(c, x - 0.07, y + 0.0, 0.14, 0.07, 0.02); brow(0.0, -0.3); return; }
    if (kind === 'side') { dot(0.05, -0.03, 0); brow(0.02, 0.2); return; }
    if (kind === 'kind') { dot(0.048); brow(0.02, 0.6); return; }
    dot(); brow(0.01, 0.1);
  };
  const EYES = ['dot', 'arc', 'sad', 'wide', 'stern', 'half', 'shut', 'down', 'side', 'kind'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, 0.5);
    c.fillStyle = ink(O.skin); blob(c, sym([[0, 0.4], [0.27, 0.36], [0.4, 0.16], [0.41, -0.06], [0.33, -0.27], [0.17, -0.38], [0, -0.41]]), 0.9);
    if (O.hair !== 'none') { c.fillStyle = ink(O.hairColor); blob(c, [[-0.36, 0.2], [-0.2, 0.36], [0, 0.42], [0.22, 0.36], [0.38, 0.2], [0.2, 0.26], [0.02, 0.2], [-0.16, 0.28]], 0.8); }   // the fringe and the centre part
    c.fillStyle = ink(INK.cheek); D2.ell(c, -0.25, -0.15, 0.07, 0.05); D2.ell(c, 0.25, -0.15, 0.07, 0.05);
    if (O.cheeks) { c.fillStyle = ink('#d63a3a', 'print'); D2.ell(c, -0.25, -0.15, 0.04, 0.04); D2.ell(c, 0.25, -0.15, 0.04, 0.04); D2.ell(c, 0, 0.2, 0.03, 0.03); }   // 연지곤지
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.fillStyle = ink(P2.shade(O.skin, -0.12), 'print'); D2.ell(c, 0, -0.12, 0.03, 0.022);   // the nose
    c.translate(0, -0.5);
  }, 0.9, 1.0, `${O.name} face ${kind}`, { layer: { depth: 0.5 }, res: 240 });
  const face = K.faces(EYES, facePiece, { parent: head, z: 0.06, y: -0.5, name: `${O.name} face`, back: cloth(O.skin, 0.02) });
  const MOUTHS = { smile: 0, flat: 0, frown: 0, smirk: 0, pout: 0, chew: 0, o: 0.03, open: 0.035, grin: 0.04, wail: 0.04, shout: 0.05 };
  const mouthPiece = (name) => { const d = MOUTHS[name]; return K.piece((c, ink) => {
    c.translate(0, 0.1);
    const w = 0.075;
    c.fillStyle = ink(O.skin); D2.ell(c, 0, -0.005, 0.11, 0.065);   // a skin plate under the mouth: the cut has area
    if (name === 'smile') line(c, ink, INK.mouth, 0.026, [[-w, 0.012], [0, -0.03], [w, 0.012]]);
    else if (name === 'flat') line(c, ink, INK.mouth, 0.026, [[-w * 0.8, 0], [w * 0.8, -0.004]], false);
    else if (name === 'frown') line(c, ink, INK.mouth, 0.026, [[-w * 0.8, -0.02], [0, 0.018], [w * 0.8, -0.02]]);
    else if (name === 'smirk') line(c, ink, INK.mouth, 0.026, [[-w * 0.8, 0.0], [w * 0.3, -0.012], [w, 0.02]]);
    else if (name === 'pout') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, 0, 0.03, 0.022); }
    else if (name === 'chew') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0.01, -0.004, 0.05, 0.022); c.fillStyle = ink(INK.skin, 'print'); D2.ell(c, 0.07, 0.02, 0.04, 0.03); }
    else { const ww = name === 'grin' || name === 'shout' ? 0.085 : name === 'wail' ? 0.07 : 0.05, hh = 0.025 + d;
      c.fillStyle = ink(INK.mouth); if (name === 'grin') { c.beginPath(); c.moveTo(-ww, 0.02); c.lineTo(ww, 0.02); c.bezierCurveTo(ww, -hh * 1.6, -ww, -hh * 1.6, -ww, 0.02); c.closePath(); c.fill(); }
      else D2.ell(c, 0, -hh * 0.4, ww, hh);
      c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, -hh * 0.9, ww * 0.5, hh * 0.35); }
    c.translate(0, -0.1);
  }, 0.24, 0.2 + d, `${O.name} mouth ${name}`, { layer: { depth: 0.3 }, soft: 0, res: 400 }); };
  const mouth = K.faces(Object.keys(MOUTHS), mouthPiece, { parent: head, z: 0.06 + T + GAP, y: -0.27 - 0.1, name: `${O.name} mouth`, back: false, rim: 0.004 });
  // hats
  if (O.hat === 'samo') {
    K.card(K.piece((c, ink) => { c.fillStyle = ink(O.hatColor || INK.hat); D2.rect(c, -0.36, 0, 0.72, 0.3, 0.06); D2.ell(c, 0, 0.34, 0.26, 0.2); c.fillStyle = ink(P2.shade(INK.hat, 0.16)); D2.ell(c, -0.62, 0.3, 0.26, 0.09); D2.ell(c, 0.62, 0.3, 0.26, 0.09); c.fillStyle = ink(INK.hat); D2.rect(c, -0.62, 0.27, 1.24, 0.05, 0.02); }, 1.5, 0.62, `${O.name} hat`, { layer: { depth: 0.5 } }),
      { parent: head, y: 0.22, z: 0.0, name: `${O.name} hat`, back: cloth(INK.hat, 0.03) });
  }
  if (O.hat === 'jokduri') {
    K.card(K.piece((c, ink) => { c.fillStyle = ink('#2a2230'); blob(c, [[-0.2, 0], [0.2, 0], [0.16, 0.2], [0.06, 0.26], [-0.06, 0.26], [-0.16, 0.2]], 0.6); c.fillStyle = ink('#f0c44e', 'print'); for (const x of [-0.1, 0, 0.1]) D2.ell(c, x, 0.12, 0.03, 0.03); c.fillStyle = ink('#e45b5b', 'print'); D2.ell(c, 0, 0.3, 0.04, 0.04); }, 0.5, 0.38, `${O.name} crown`, { layer: { depth: 0.5 } }),
      { parent: head, y: 0.36, z: 0.04, name: `${O.name} crown`, back: cloth('#2a2230', 0.03) });
  }
  // the fairy's scarf: a long ribbon arcing over her shoulders, on its own pivot (it flutters)
  let scarf = null;
  if (O.scarf) {
    scarf = pivot(tilt, 0, Y(J1 - 0.1), -0.12, `${O.name} scarf`);
    K.card(K.piece((c, ink) => { c.fillStyle = ink(O.scarf[0]); ribbon(c, [[-1.0, -0.9], [-0.95, -0.2], [-0.62, 0.32], [0, 0.42], [0.62, 0.32], [0.95, -0.2], [1.05, -1.0]], 0.16, 0.1); c.fillStyle = ink(O.scarf[1], 'print'); ribbon(c, [[-0.9, -0.3], [-0.6, 0.24], [0, 0.34], [0.6, 0.24], [0.9, -0.3]], 0.05, 0.04); }, 2.4, 1.5, `${O.name} scarf`, { layer: { depth: 0.5 } }),
      { parent: scarf, y: -1.0, name: `${O.name} scarf`, back: cloth(O.scarf[0], 0.03) });
  }

  const P = {
    group: g, root, hop, tilt, neck, head, arms, hands, feet, face, mouth, scarf, expr: null, mouthOpen: false, height: O.height, S,
    /** The expression by name (PERSON_FACES); open = the mouth on a loud syllable. */
    setFace(name, open = false) { const f = PERSON_FACES[name] || PERSON_FACES.calm; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); P.expr = name; P.mouthOpen = open; },
    /** Pose: y (hop), lean (deg fwd), sway (deg), headYaw / headPitch (+ = down) / headRoll, armL / armR: [swing up, in] deg,
     *  step (-1..1: the shoes apart), shake [dx, dz], scarf (deg flutter). */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-20, a[0])), 0, sd * rad(10) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      for (let i = 0; i < 2; i++) feet[i].position.z = 0.22 + (i ? 1 : -1) * 0.08 * (p.step ?? 0);
      if (scarf) scarf.rotation.set(rad(p.scarf ?? 0), 0, rad((p.scarf ?? 0) * 0.3));
    },
    /** World point in the head's frame (x across, y up from the head centre, z out of the face). */
    headPoint(x = 0, y = 0, z = 0.1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  slotted(9401, side, skull);
  P.setFace('calm'); P.pose({});
  return P;
}

/** Ox expressions. */
export const OX_FACES = { kind: { eyes: 'dot', mouth: 'smile', talk: 'moo' }, happy: { eyes: 'arc', mouth: 'smile', talk: 'moo' }, moo: { eyes: 'arc', mouth: 'moo', talk: 'moo' } };
/** buildOx(H, o): a black ox about 3.4 units high at the shoulder top; o = { coat, lit, name }. */
export function buildOx(H, o = {}) {
  const O = { name: 'ox', coat: INK.ox, lit: INK.oxLit, ...o };
  const K = actorKit(H, { T: 0.06, ppu: 110, edge: 0.02, edgeColor: '#6a5c58', depth: 0.6, shade: '#120c0a' });
  const T = K.T, g = new THREE.Group(); g.name = O.name;
  const body = pivot(g, 0, 0, 0, 'ox body');
  const coat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#000000', { alpha: 0.22, blurPx: 9 }); };
  const HW = 0.95, CH = [[2.3, 1.2], [2.4, 2.3], [2.0, 3.0], [0.6, 3.2], [-1.0, 3.1], [-2.1, 3.2], [-2.5, 2.6], [-2.5, 1.4], [-2.2, 1.1]];   // (z, y)
  const flank = [CH, (P) => { coat(O.coat)(P); P.layer((c) => D2.ell(c, -1.6, 2.2, 0.8, 0.7), O.lit, { depth: 0.6 }); P.layer((c) => D2.ell(c, 1.5, 2.3, 0.7, 0.6), O.lit, { depth: 0.6 }); }];
  const fn = K.card(flank, { x: -HW, ry: PROFILE, parent: body, name: 'ox flank near' }), ff = K.card(flank, { x: HW, ry: PROFILE, parent: body, name: 'ox flank far' });
  CH.slice(0, -1).forEach(([z0, y0], i) => {
    const [z1, y1] = CH[i + 1], L = Math.hypot(z1 - z0, y1 - y0), uz = (z1 - z0) / L, uy = (y1 - y0) / L, h = L / 2 - 0.01, off = T / 2 + 0.01;
    const m = K.card([[[-HW - T / 2, -h], [HW + T / 2, -h], [HW + T / 2, h], [-HW - T / 2, h]], coat(P2.shade(O.coat, 0.03 - 0.02 * (i % 2)))], { parent: body, back: false, rim: 0, name: `ox back ${i}`, y: (y0 + y1) / 2 - uz * off, z: (z0 + z1) / 2 + uy * off, rx: Math.atan2(uz, uy) });
    m.userData.card.slot = 9500;
  });
  fn.userData.card.slot = 9500; ff.userData.card.slot = 9500;
  const legPiece = K.piece((c, ink) => { c.fillStyle = ink(O.coat); D2.rect(c, -0.26, 0.18, 0.52, 1.25, 0.16); c.fillStyle = ink(INK.oxDeep); D2.rect(c, -0.26, 0, 0.52, 0.26, 0.06); }, 0.7, 1.5, 'ox leg', { layer: { depth: 0.5 } });
  const legs = [[-1, 1.7], [1, 1.7], [-1, -1.8], [1, -1.8]].map(([sd, z], i) => { const p = pivot(g, sd * (HW + T + 0.02), 1.4, z, `ox leg ${i}`); K.card(legPiece, { parent: p, y: -1.4, ry: PROFILE, name: `ox leg ${i}`, back: coat(INK.oxDeep) }); return p; });
  const tail = pivot(body, 0, 2.9, -2.5, 'ox tail');
  K.card(K.piece((c, ink) => { c.fillStyle = ink(O.coat); ribbon(c, [[0, 0], [-0.25, -0.6], [-0.3, -1.4]], 0.14, 0.1); c.fillStyle = ink(INK.oxDeep); D2.ell(c, -0.3, -1.5, 0.14, 0.22); }, 0.9, 1.9, 'ox tail', { layer: { depth: 0.5 } }), { parent: tail, y: -1.8, ry: PROFILE, name: 'ox tail' });
  // the head on a neck pivot at the chest top
  const neck = pivot(body, 0, 2.7, 2.3, 'ox neck'), head = pivot(neck, 0, 0, 0.4, 'ox head');
  K.card(K.piece((c, ink) => { c.fillStyle = ink(O.coat); D2.rect(c, -0.95, -0.12, 1.9, 0.26, 0.1); c.fillStyle = ink(INK.horn); ribbon(c, [[-0.3, 0.1], [-0.8, 0.3], [-1.0, 0.7]], 0.2, 0.1); ribbon(c, [[0.3, 0.1], [0.8, 0.3], [1.0, 0.7]], 0.2, 0.1); c.fillStyle = ink(O.coat); D2.ell(c, -0.85, -0.05, 0.32, 0.16, -0.3); D2.ell(c, 0.85, -0.05, 0.32, 0.16, 0.3); c.fillStyle = ink('#8a6058', 'print'); D2.ell(c, -0.85, -0.05, 0.18, 0.07, -0.3); D2.ell(c, 0.85, -0.05, 0.18, 0.07, 0.3); }, 2.4, 1.0, 'ox horns', { layer: { depth: 0.5 } }),
    { parent: head, y: 0.25, z: -0.1, name: 'ox horns', back: coat(INK.horn, 0.02) });
  const headSide = K.card([[[0.4, 0.6], [-0.6, 0.55], [-0.8, 0.0], [-0.4, -0.75], [0.4, -0.9], [0.5, -0.4]], coat(O.coat)], { parent: head, z: -0.05, ry: PROFILE, name: 'ox head side' });
  const EY = ['dot', 'arc'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, 1.0);
    c.fillStyle = ink(O.coat); blob(c, sym([[0, 0.62], [0.42, 0.55], [0.58, 0.2], [0.5, -0.3], [0.44, -0.6], [0, -0.66]]), 0.8);
    c.fillStyle = ink(INK.muzzle); blob(c, sym([[0, -0.3], [0.36, -0.36], [0.42, -0.62], [0.3, -0.86], [0, -0.9]]), 0.8);
    c.fillStyle = ink(INK.nose, 'print'); D2.ell(c, -0.15, -0.62, 0.07, 0.05); D2.ell(c, 0.15, -0.62, 0.07, 0.05);
    c.fillStyle = ink('#f3ead6', 'print'); D2.ell(c, 0, 0.42, 0.12, 0.08);   // a pale star on the brow
    for (const sx of [-1, 1]) { if (kind === 'arc') line(c, ink, '#f3ead6', 0.05, [[sx * 0.24 - 0.08, 0.08], [sx * 0.24, 0.16], [sx * 0.24 + 0.08, 0.08]]); else { c.fillStyle = ink('#f3ead6', 'print'); D2.ell(c, sx * 0.26, 0.1, 0.1, 0.11); c.fillStyle = ink('#1a1210', 'print'); D2.ell(c, sx * 0.26, 0.09, 0.07, 0.08); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, sx * 0.26 - 0.02, 0.13, 0.025, 0.025); } }
    c.translate(0, -1.0);
  }, 1.4, 1.8, `ox face ${kind}`, { layer: { depth: 0.5 }, res: 160 });
  const face = K.faces(EY, facePiece, { parent: head, z: 0.12, y: -1.0, name: 'ox face', back: coat(O.coat) });
  const MO = { smile: 0, moo: 0.1 };
  const mouth = K.faces(Object.keys(MO), (n) => K.piece((c, ink) => { c.translate(0, 0.12); c.fillStyle = ink(INK.muzzle); D2.ell(c, 0, -0.01, 0.2, 0.12); if (n === 'smile') line(c, ink, '#3a2420', 0.04, [[-0.16, 0.02], [0, -0.04], [0.16, 0.02]]); else { c.fillStyle = ink('#5a2a2a'); D2.ell(c, 0, -0.02, 0.14, 0.09); } c.translate(0, -0.12); }, 0.5, 0.3, `ox mouth ${n}`, { layer: { depth: 0.3 }, soft: 0 }),
    { parent: head, z: 0.12 + T + 0.012, y: -0.92, name: 'ox mouth', back: false, rim: 0.004 });
  slotted(9501, headSide);
  const ox = {
    group: g, body, legs, neck, head, tail, face, mouth, expr: null,
    setFace(name, open = false) { const f = OX_FACES[name] || OX_FACES.kind; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); ox.expr = name; },
    /** walk: phase (cycles), headPitch / headYaw (deg), tail (deg), lift (units) */
    pose(p = {}) {
      const w = p.walk ?? 0, a = (p.walking ?? 0) * 18;
      legs.forEach((l, i) => { l.rotation.x = rad(a * Math.sin(2 * Math.PI * w + (i === 0 || i === 3 ? 0 : Math.PI))); });
      body.position.y = (p.lift ?? 0) + (p.walking ?? 0) * 0.05 * Math.abs(Math.sin(2 * Math.PI * w));
      neck.rotation.set(rad(p.headPitch ?? 0), rad(p.headYaw ?? 0), 0);
      tail.rotation.z = rad(p.tail ?? 0);
    },
    headPoint(x = 0, y = 0, z = 0.2, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  ox.setFace('kind'); ox.pose({});
  return ox;
}

/** Toad expressions. */
export const TOAD_FACES = { happy: { eyes: 'dot', mouth: 'smile', talk: 'open' }, joy: { eyes: 'arc', mouth: 'smile', talk: 'open' } };
/** buildToad(H, o): a squat toad about 0.9 units high; o = { skin, name }. */
export function buildToad(H, o = {}) {
  const O = { name: 'toad', skin: INK.toad, ...o };
  const K = actorKit(H, { T: 0.03, ppu: 300, edge: 0.01, edgeColor: '#b8c98a', depth: 0.35, shade: '#1e2a10' });
  const T = K.T, g = new THREE.Group(); g.name = O.name;
  const hop = pivot(g, 0, 0, 0, 'toad hop');
  const skin = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#1e2a10', { alpha: 0.22, blurPx: 7 }); };
  const side = K.card([[[0.5, 0.0], [0.55, 0.35], [0.35, 0.62], [-0.1, 0.66], [-0.5, 0.45], [-0.58, 0.1], [-0.45, 0.0]], (P) => { skin(O.skin)(P); P.layer((c) => { for (const [x, y] of [[-0.2, 0.4], [0.05, 0.5], [-0.35, 0.25]]) D2.ell(c, x, y, 0.06, 0.05); }, INK.toadSpot, { depth: 0.4 }); }], { ry: PROFILE, parent: hop, name: 'toad side', z: -0.02 });
  const haunch = K.piece((c, ink) => { c.fillStyle = ink(INK.toadDeep); D2.ell(c, 0, 0.22, 0.34, 0.22); c.fillStyle = ink(O.skin); D2.ell(c, -0.04, 0.26, 0.24, 0.15); c.fillStyle = ink(INK.toadLit, 'print'); for (const x of [0.18, 0.28]) D2.ell(c, x, 0.02, 0.05, 0.03); }, 0.8, 0.5, 'toad haunch', { layer: { depth: 0.4 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.36, 0, -0.1, `toad leg ${sd}`); K.card(haunch, { parent: p, ry: PROFILE, name: `toad leg ${sd}` }); return p; });
  const EY = ['dot', 'arc'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(O.skin); blob(c, sym([[0, 0.66], [0.22, 0.66], [0.36, 0.78], [0.48, 0.7], [0.5, 0.4], [0.44, 0.1], [0, 0.02]]), 0.8);
    c.fillStyle = ink(INK.toadBelly); blob(c, sym([[0, 0.36], [0.26, 0.3], [0.3, 0.12], [0, 0.04]]), 0.8);
    for (const sx of [-1, 1]) { c.fillStyle = ink(INK.toadLit); D2.ell(c, sx * 0.3, 0.68, 0.13, 0.12); if (kind === 'arc') line(c, ink, INK.ink, 0.03, [[sx * 0.3 - 0.07, 0.66], [sx * 0.3, 0.72], [sx * 0.3 + 0.07, 0.66]]); else { c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, sx * 0.3, 0.68, 0.06, 0.065); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, sx * 0.3 - 0.02, 0.7, 0.02, 0.02); } }
    c.fillStyle = ink(INK.toadSpot, 'print'); for (const [x, y] of [[-0.2, 0.5], [0.16, 0.54], [0.0, 0.6]]) D2.ell(c, x, y, 0.035, 0.03);
  }, 1.1, 0.86, `toad face ${kind}`, { layer: { depth: 0.4 }, res: 330 });
  const face = K.faces(EY, facePiece, { parent: hop, z: 0.3, name: 'toad face', back: skin(INK.toadDeep) });
  const MO = { smile: 0, open: 0.06 };
  const mouth = K.faces(Object.keys(MO), (n) => K.piece((c, ink) => { c.translate(0, 0.1); c.fillStyle = ink(O.skin); D2.ell(c, 0, -0.01, 0.33, 0.08); if (n === 'smile') line(c, ink, '#3a3018', 0.03, [[-0.3, 0.03], [0, -0.03], [0.3, 0.03]]); else { c.fillStyle = ink('#8a3a30'); D2.ell(c, 0, -0.02, 0.24, 0.08); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, -0.05, 0.1, 0.04); } c.translate(0, -0.1); }, 0.7, 0.24, `toad mouth ${n}`, { layer: { depth: 0.3 }, soft: 0 }),
    { parent: hop, z: 0.3 + T + 0.012, y: 0.36, name: 'toad mouth', back: false, rim: 0.004 });
  slotted(9601, side);
  const toad = {
    group: g, hop, legs, face, mouth, expr: null,
    setFace(name, open = false) { const f = TOAD_FACES[name] || TOAD_FACES.happy; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); toad.expr = name; },
    pose(p = {}) { hop.position.y = p.y ?? 0; hop.rotation.x = rad(p.lean ?? 0); for (const l of legs) l.rotation.x = rad(p.kick ?? 0); },
    headPoint(x = 0, y = 0.6, z = 0.3, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return hop.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  toad.setFace('happy'); toad.pose({});
  return toad;
}

/** buildSparrow(H, o): a sparrow about 0.6 units high; o = { name, seed }. */
export function buildSparrow(H, o = {}) {
  const O = { name: 'sparrow', ...o };
  const K = actorKit(H, { T: 0.02, ppu: 360, edge: 0.008, edgeColor: '#d9b48a', depth: 0.3, shade: '#2a1a0e' });
  const T = K.T, g = new THREE.Group(); g.name = O.name;
  const hop = pivot(g, 0, 0, 0, 'sparrow hop'), tilt = pivot(hop, 0, 0.12, 0, 'sparrow tilt');
  const body = K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.sparrow); blob(c, [[0.34, 0.42], [0.2, 0.52], [0.0, 0.46], [-0.2, 0.34], [-0.5, 0.3], [-0.62, 0.36], [-0.5, 0.2], [-0.16, 0.06], [0.16, 0.06], [0.3, 0.2]], 0.8);
    c.fillStyle = ink('#5a3a26'); D2.ell(c, 0.2, 0.5, 0.12, 0.07);
    c.fillStyle = ink(INK.sparrowCheek); D2.ell(c, 0.18, 0.36, 0.08, 0.06);
    c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, 0.24, 0.42, 0.025, 0.028);
    c.fillStyle = ink(INK.sparrowCheek, 'print'); blob(c, [[0.2, 0.18], [0.0, 0.1], [-0.1, 0.18], [0.1, 0.28]], 0.8);
  }, 1.4, 0.7, 'sparrow body', { layer: { depth: 0.4 } }), { parent: tilt, ry: PROFILE, y: -0.06, name: 'sparrow body' });
  const BEAK = { shut: 0, open: 1 };
  const beak = K.faces(Object.keys(BEAK), (n) => K.piece((c, ink) => { c.fillStyle = ink(INK.beak); if (n === 'shut') D2.poly(c, [[0, 0.03], [0.12, 0.0], [0, -0.03]]); else { D2.poly(c, [[0, 0.04], [0.12, 0.04], [0, 0.0]]); D2.poly(c, [[0, -0.01], [0.1, -0.05], [0, -0.04]]); } }, 0.3, 0.16, `sparrow beak ${n}`, { layer: { depth: 0.2 }, soft: 0 }),
    { parent: tilt, ry: PROFILE, z: 0.34, y: 0.34, name: 'sparrow beak', back: 'mirror', rim: 0.003 });
  const wingPiece = K.piece((c, ink) => { c.fillStyle = ink(INK.sparrowDeep); blob(c, [[0.05, 0], [-0.25, 0.06], [-0.5, 0.0], [-0.3, -0.1], [0.0, -0.08]], 0.8); c.fillStyle = ink(INK.sparrowLit, 'print'); for (const x of [-0.1, -0.22, -0.34]) D2.ell(c, x, -0.02, 0.05, 0.03); }, 0.7, 0.3, 'sparrow wing', { layer: { depth: 0.3 } });
  const wings = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.05, 0.3, 0.05, `sparrow wing ${sd}`); K.card(wingPiece, { parent: p, ry: PROFILE, x: sd * 0.01, name: `sparrow wing ${sd}` }); return p; });
  const sp = {
    group: g, hop, tilt, wings, beak,
    setFace(name, open = false) { beak.show(open ? 'open' : 'shut'); },
    /** y (units up), flap (0..1 phase-driven wing angle), peck (0..1), lean (deg) */
    pose(p = {}) { hop.position.y = p.y ?? 0; tilt.rotation.x = rad((p.lean ?? 0) + 40 * (p.peck ?? 0)); wings.forEach((w, i) => { w.rotation.z = (i ? -1 : 1) * rad(70 * (p.flap ?? 0)); }); },
    headPoint(x = 0, y = 0.42, z = 0.22, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return tilt.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  sp.setFace('shut'); sp.pose({});
  return sp;
}
