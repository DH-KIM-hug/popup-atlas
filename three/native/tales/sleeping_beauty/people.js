// 잠자는 숲속의 공주 / the cast: ONE paper person model with options (a king, a queen, eight fairies, a princess, a
// prince, a granny, a grandpa, two cooks are all buildPerson with other colours, hair, crowns, wings, hats), plus a
// swaddled baby, a sleeping dog and a bird. Built in code, no generated images; who they are follows 톡톡 동화극장's
// designs (never its art). Written as functions with options so they can move into a shared cast library.
//
// Construction (papercraft mechanisms.md section 12), an adult about 2.5 units to the crown, a toy's proportions:
//   body   a frontal card (gown or tunic with legs) and its profile card right behind it (a T); a cape on its own
//          plane behind (king, queen, prince); wings behind the back on pivots (fairies)
//   head   on a neck pivot: a face card (skin, fringe, ears, cheeks, a beard), the hair's back card and the skull's
//          profile behind it (a T), REPLACEMENT eye and mouth cards in front (one per expression; the mouth opens on
//          the clip's loud syllables), a crown, a cap or a hat on top
//   limbs  arms on shoulder pivots (a wand or a cane rides the right hand), flat shoe pads on the floor
// The model faces +z; origin on the floor between the feet.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes card + mouth card; `talk` = the mouth on a loud syllable. */
export const FACES = {
  calm:      { eyes: 'dot',  mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'dot',  mouth: 'grin',  talk: 'grin' },
  joy:       { eyes: 'arc',  mouth: 'grin',  talk: 'grin' },
  sad:       { eyes: 'sad',  mouth: 'frown', talk: 'sadopen' },
  worry:     { eyes: 'sad',  mouth: 'flat',  talk: 'sadopen' },
  surprised: { eyes: 'wide', mouth: 'o',     talk: 'o' },
  sulk:      { eyes: 'sulk', mouth: 'pout',  talk: 'sadopen' },
  firm:      { eyes: 'firm', mouth: 'flat',  talk: 'open' },
  sleep:     { eyes: 'shut', mouth: 'flat',  talk: 'flat' },
  drowsy:    { eyes: 'half', mouth: 'flat',  talk: 'yawn' },
  hush:      { eyes: 'dot',  mouth: 'o',     talk: 'o' },
};
const EYE_KINDS = ['dot', 'arc', 'sad', 'wide', 'sulk', 'firm', 'shut', 'half'];
const MOUTH_KINDS = ['smile', 'grin', 'frown', 'o', 'flat', 'pout', 'open', 'sadopen', 'yawn'];

export const INK = { ink: '#3a2313', eye: '#2b1a12', white: '#fffaf0', mouth: '#8c2f28', tongue: '#f0918a', cheek: '#f2a093', gold: '#f2c14e', goldDeep: '#cf9a2e', ermine: '#fbf5e6' };

/**
 * buildPerson(H, o): o = { name, skin, hair, hairStyle 'short'|'long'|'bun'|'curly', dress, dress2 (trim), legs (a
 * tunic with legs, their colour), cape, crown 'king'|'queen'|'tiara'|'circlet', beard (colour), wings (colour), wand,
 * cane, hat 'chef'|'straw'|'cap', apron (colour), shoes, scale, stoop (deg), brow (colour), seed }.
 * Returns { group, setFace(name, open), pose(p), headPoint(x, y, z), clips() }.
 */
export function buildPerson(H, o = {}) {
  const skin = o.skin || '#f6d2b4', hair = o.hair || '#7a4a2a', dress = o.dress || '#c8505a', dress2 = o.dress2 || P2.shade(dress, 0.25);
  const K = actorKit(H, { T: 0.035, ppu: 250, edge: 0.012, edgeColor: P2.shade(dress, 0.35), depth: 0.35, shade: '#4a2a18' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = o.name || 'person';
  const hop = pivot(g, 0, 0, 0, `${g.name} hop`), tilt = pivot(hop, 0, 0.06, 0, `${g.name} tilt`);
  const cloth = (col, k = 0.06) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.22, blurPx: 7 }); };
  const ZB = 0.06, SH = 1.42;                                   // the front card's plane; the shoulders' height

  // ---- the body: a gown (or a tunic and legs) and its profile behind ------------------------------------------------
  const tunic = !!o.legs;
  const bodyFront = K.piece((c, ink) => {
    if (tunic) {
      c.fillStyle = ink(o.legs); ribbon(c, [[-0.17, 0.56], [-0.18, 0.05]], 0.2, 0.19); ribbon(c, [[0.17, 0.56], [0.18, 0.05]], 0.2, 0.19);
      c.fillStyle = ink(dress); blob(c, sym([[0, SH], [0.2, SH], [0.31, SH - 0.1], [0.36, 1.0], [0.42, 0.62], [0.44, 0.44], [0.2, 0.4], [0, 0.42]]));
      c.fillStyle = ink(dress2); blob(c, sym([[0, 0.62], [0.41, 0.62], [0.44, 0.44], [0.2, 0.4], [0, 0.42]]));
    } else {
      c.fillStyle = ink(dress); blob(c, sym([[0, SH], [0.2, SH], [0.31, SH - 0.1], [0.35, 1.05], [0.45, 0.55], [0.57, 0.14], [0.55, 0.0], [0, -0.0]]));
      c.fillStyle = ink(dress2); blob(c, sym([[0, 0.26], [0.53, 0.24], [0.57, 0.12], [0.55, 0.0], [0, 0.0]]));        // the hem band
      c.fillStyle = ink(P2.shade(dress, 0.12)); blob(c, sym([[0, 1.0], [0.12, 0.98], [0.2, 0.6], [0.27, 0.27], [0, 0.27]]));   // a front panel
    }
    if (o.apron) { c.fillStyle = ink(o.apron); blob(c, sym([[0, 1.05], [0.2, 1.04], [0.27, 0.6], [0.32, 0.2], [0, 0.18]])); }
    c.fillStyle = ink(dress2); D2.rect(c, -0.33, 0.98, 0.66, 0.09, 0.03);                                                   // a belt
    if (o.buttons !== false) { c.fillStyle = ink(INK.gold, 'print'); for (const y of [1.2, 1.32]) D2.ell(c, 0, y, 0.03, 0.03); }
    c.fillStyle = ink(P2.shade(dress2, -0.05), 'print'); for (let k = -2; k <= 2; k++) D2.ell(c, k * 0.2, tunic ? 0.5 : 0.13, 0.04, 0.04);   // dots on the band
  }, 1.24, 1.5, `${g.name} body`, { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: 0, z: ZB, parent: tilt, name: `${g.name} body`, back: cloth(P2.shade(dress, -0.1)) });
  const SIDE = [[0.0, 0.0], [0.0, SH + 0.06], [-0.1, SH + 0.06], [-0.2, SH - 0.1], [-0.26, 0.9], [-0.3, 0.4], [-0.32, 0.0]];
  const side = K.card([SIDE, cloth(P2.shade(dress, -0.06))], { y: 0, z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${g.name} body side` });

  // ---- a cape behind (king, queen, prince) --------------------------------------------------------------------------
  if (o.cape) {
    const cp = K.piece((c, ink) => {
      c.fillStyle = ink(o.cape); blob(c, sym([[0, SH + 0.02], [0.3, SH + 0.02], [0.45, SH - 0.2], [0.55, 0.7], [0.66, 0.06], [0, 0.04]]));
      if (o.ermine) { c.fillStyle = ink(INK.ermine); blob(c, sym([[0, SH + 0.1], [0.4, SH + 0.06], [0.5, SH - 0.14], [0.2, SH - 0.2], [0, SH - 0.18]])); c.fillStyle = ink(INK.ink, 'print'); for (const [x, y] of [[-0.3, SH - 0.06], [0, SH - 0.08], [0.3, SH - 0.06]]) D2.ell(c, x, y, 0.025, 0.04); }
    }, 1.4, 1.6, `${g.name} cape`, { layer: { depth: 0.8 } });
    K.card(cp, { z: ZB - T / 2 - GAP - 0.36, parent: tilt, name: `${g.name} cape`, back: cloth(P2.shade(o.cape, -0.15)) });
  }
  // ---- wings (fairies): two die-cut wings behind the back, on pivots --------------------------------------------------
  const wings = [];
  if (o.wings) {
    const wp = K.piece((c, ink) => {
      c.fillStyle = ink(o.wings); blob(c, [[0, 0], [0.18, 0.2], [0.42, 0.5], [0.56, 0.36], [0.5, 0.12], [0.36, -0.02], [0.44, -0.2], [0.34, -0.34], [0.14, -0.22]].map(([x, y]) => [x - 0.02, y + 0.36]));
      c.fillStyle = ink(P2.shade(o.wings, 0.3)); blob(c, [[0.08, 0.06], [0.24, 0.24], [0.4, 0.4], [0.46, 0.28], [0.34, 0.1]].map(([x, y]) => [x - 0.02, y + 0.36]));
      c.fillStyle = ink(INK.white, 'print'); for (const [x, y] of [[0.3, 0.62], [0.2, 0.2], [0.42, 0.5]]) D2.ell(c, x, y, 0.025, 0.025);
    }, 1.2, 0.95, `${g.name} wing`, { layer: { depth: 0.6 }, soft: 0.1 });
    for (const sd of [-1, 1]) {
      const p = pivot(tilt, sd * 0.06, 1.0, ZB - T / 2 - GAP - 0.2, `${g.name} wing ${sd}`);
      K.card(wp, { parent: p, rz: 0, ry: 0, x: 0, name: `${g.name} wing ${sd}`, back: cloth(P2.shade(o.wings, -0.05), 0.02) }).scale.x = sd;
      wings.push(p);
    }
  }
  // ---- shoes: flat pads on the floor ----------------------------------------------------------------------------------
  const shoe = K.piece((c, ink) => { c.fillStyle = ink(o.shoes || P2.shade(o.legs || dress, -0.3)); D2.ell(c, 0, 0.11, 0.1, 0.11); }, 0.24, 0.24, `${g.name} shoe`, { layer: { depth: 0.5 }, soft: 0.1 });
  for (const sd of [-1, 1]) { const p = pivot(hop, sd * (tunic ? 0.18 : 0.2), 0.02, ZB + 0.1, `${g.name} shoe ${sd}`); K.card(shoe, { parent: p, rx: Math.PI / 2, z: -0.02, name: `${g.name} shoe ${sd}`, back: false, rim: 0.008 }); }

  // ---- arms (a wand or a cane in the right hand) ------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.7);
    c.fillStyle = ink(dress); ribbon(c, [[0, 0], [0.02, -0.3], [0, -0.56]], 0.2, 0.16);
    c.fillStyle = ink(dress2); D2.ell(c, 0, -0.55, 0.1, 0.05);
    c.fillStyle = ink(skin); D2.ell(c, 0, -0.62, 0.075, 0.08);
    c.translate(0, -0.7);
  }, 0.3, 0.74, `${g.name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.36, SH - 0.1, ZB + T + GAP + 0.06, `${g.name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.7, ry: sd * rad(28), name: `${g.name} arm ${sd}`, back: cloth(P2.shade(dress, -0.12), 0.02) }); return p; });
  let star = null, sparkle = null;
  if (o.wand) {
    const wandP = pivot(arms[1], 0, -0.62, 0.05, `${g.name} wand`);
    K.card(K.piece((c, ink) => {
      c.fillStyle = ink('#c9a46a'); ribbon(c, [[0, 0], [0, 0.62]], 0.045, 0.04);
      c.fillStyle = ink(INK.gold); const st = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.07 : 0.16; st.push([Math.cos(a) * r, 0.7 + Math.sin(a) * r]); } c.beginPath(); st.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
    }, 0.4, 0.9, `${g.name} wand`, { layer: { depth: 0.6 } }), { parent: wandP, rx: rad(50), name: `${g.name} wand`, back: 'mirror', rim: 0.008 });
    // the blessing's sparkle: a pale star burst at the tip, shown while the wand waves
    sparkle = K.card(K.piece((c, ink) => { c.fillStyle = ink('#fff4c4'); const st = []; for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, r = k % 2 ? 0.08 : 0.26; st.push([Math.cos(a) * r, 0.3 + Math.sin(a) * r]); } c.beginPath(); st.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); c.fillStyle = ink(INK.gold, 'print'); D2.ell(c, 0, 0.3, 0.06, 0.06); }, 0.6, 0.6, `${g.name} sparkle`, { layer: { depth: 0.4 }, soft: 0 }), { parent: wandP, name: `${g.name} sparkle`, back: false, rim: 0.004 });
    sparkle.position.set(0, 0.7 * Math.cos(rad(50)) - 0.3, 0.7 * Math.sin(rad(50)) + 0.04); sparkle.visible = false;
    star = wandP;
  }
  if (o.cane) {
    const caneP = pivot(arms[1], 0, -0.62, 0.05, `${g.name} cane`);
    K.card(K.piece((c, ink) => { c.translate(0, 1.0); c.fillStyle = ink(o.cane); ribbon(c, [[0.0, -0.95], [0, 0.1], [-0.06, 0.2], [-0.16, 0.14]], 0.06, 0.06); c.translate(0, -1.0); }, 0.4, 1.3, `${g.name} cane`, { layer: { depth: 0.5 } }), { parent: caneP, y: -1.0, z: 0.03, name: `${g.name} cane`, rim: 0.008 });
  }

  // ---- the head ---------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, SH - 0.06, 0.02, `${g.name} neck`), head = pivot(neck, 0, 0, 0, `${g.name} head`);
  const ZF = 0.12, RH = 0.44, CY = 0.5;                         // face plane, head radius, its centre above the neck
  const style = o.hairStyle || 'short';
  // the hair's back card: long hair falls past the shoulders, a bun sits on top, short hair is a cap round the head
  const backPiece = K.piece((c, ink) => {
    c.translate(0, 0.2); c.fillStyle = ink(hair);
    if (style === 'long') blob(c, sym([[0, CY + RH + 0.1], [0.36, CY + RH - 0.02], [0.53, CY + 0.1], [0.56, CY - 0.4], [0.5, CY - 0.62], [0, CY - 0.55]]));
    else if (style === 'bun') { D2.ell(c, 0, CY + 0.02, RH + 0.07, RH + 0.07); D2.ell(c, 0, CY + RH + 0.12, 0.2, 0.17); }
    else if (style === 'curly') { for (let k = 0; k < 9; k++) { const a = Math.PI * (k / 8); D2.ell(c, Math.cos(a) * (RH + 0.02), CY + Math.sin(a) * (RH + 0.02), 0.16, 0.16); } D2.ell(c, 0, CY, RH + 0.04, RH + 0.02); }
    else D2.ell(c, 0, CY + 0.03, RH + 0.06, RH + 0.05);
    c.fillStyle = ink(P2.shade(hair, 0.14), 'print'); D2.ell(c, -0.18, CY + 0.32, 0.12, 0.05, 0.5);
    c.translate(0, -0.2);
  }, 1.2, 1.5, `${g.name} hair`, { layer: { depth: 0.7 } });
  const hairBack = K.card(backPiece, { parent: head, z: -0.02, y: -0.2, name: `${g.name} hair back`, back: cloth(P2.shade(hair, -0.1)) });
  // the face card: skin, ears, the fringe, cheeks, a beard
  const facePiece = K.piece((c, ink) => {
    c.translate(0, 0.2); c.fillStyle = ink(skin); D2.ell(c, -RH + 0.02, CY - 0.02, 0.09, 0.11); D2.ell(c, RH - 0.02, CY - 0.02, 0.09, 0.11); D2.ell(c, 0, CY, RH, RH * 0.97);
    if (o.beard) { c.fillStyle = ink(o.beard); blob(c, sym([[0, CY - RH - 0.2], [0.18, CY - RH - 0.12], [0.34, CY - 0.26], [0.4, CY - 0.05], [0.3, CY - 0.12], [0.12, CY - 0.26], [0, CY - 0.24]])); }
    c.fillStyle = ink(hair);
    if (style === 'curly') { for (let k = 0; k < 6; k++) D2.ell(c, -0.32 + k * 0.13, CY + 0.3 - Math.abs(k - 2.5) * 0.03, 0.11, 0.1); }
    else blob(c, sym([[0, CY + RH + 0.03], [0.26, CY + RH - 0.04], [0.42, CY + 0.2], [0.44, CY + 0.06], [0.3, CY + 0.18], [0.12, CY + 0.22], [0, CY + 0.24]]));
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.26, CY - 0.12, 0.075, 0.05); D2.ell(c, 0.26, CY - 0.12, 0.075, 0.05);
    c.fillStyle = ink(P2.shade(skin, -0.2), 'print'); D2.ell(c, 0, CY - 0.06, 0.04, 0.03);         // the nose, a dot
    c.translate(0, -0.2);
  }, 1.2, 1.4, `${g.name} face`, { layer: { depth: 0.7 } });
  K.card(facePiece, { parent: head, z: ZF, y: -0.2, name: `${g.name} face`, back: cloth(P2.shade(hair, -0.1)) });
  const skull = K.card([[[0, CY - RH * 0.8], [0, CY + RH * 0.9], [-0.2, CY + RH + 0.02], [-0.42, CY + 0.25], [-0.46, CY - 0.1], [-0.3, CY - RH * 0.85]], cloth(hair, 0.05)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${g.name} skull` });
  slotted(7000 + Math.round((o.seed || 1) * 7), side, skull, hairBack);
  // eyes and mouth: replacement cards on the face, a hair in front of it
  const brow = o.brow || P2.shade(hair, -0.15), EY = CY + 0.06, EX = 0.16;
  const E0 = EY - 0.16;
  const eyePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, -E0); c.fillStyle = ink(skin); D2.ell(c, 0, EY, 0.31, 0.16);          // the card itself: a skin oval under the fringe (one cut, no lip: it reads as the face)
    for (const sx of [-1, 1]) {
      const x = sx * EX, y = EY, hi = (r, dx = -0.018, dy = 0.022) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
      const browAt = (lift, tilt2, w = 0.024) => line(c, ink, brow, w, [[x - sx * 0.07, y + lift + tilt2 * 0.03], [x + sx * 0.07, y + lift - tilt2 * 0.03]], false);
      if (kind === 'arc') { line(c, ink, INK.eye, 0.03, [[x - 0.06, y - 0.02], [x, y + 0.05], [x + 0.06, y - 0.02]]); continue; }
      if (kind === 'shut') { line(c, ink, INK.eye, 0.03, [[x - 0.065, y + 0.01], [x, y - 0.04], [x + 0.065, y + 0.01]]); line(c, ink, INK.eye, 0.016, [[x + sx * 0.05, y - 0.01], [x + sx * 0.08, y - 0.04]], false); continue; }
      if (kind === 'half') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.015, 0.05, 0.03); line(c, ink, INK.eye, 0.026, [[x - 0.07, y + 0.012], [x + 0.07, y + 0.012]], false); continue; }
      if (kind === 'wide') { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x, y, 0.075, 0.085); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.042, 0.048); hi(0.014, -0.012, 0.02); browAt(0.105, -0.3); continue; }
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.05, 0.06); hi(0.017);
      if (kind === 'sad') browAt(0.1, 1.1); if (kind === 'firm') browAt(0.09, -0.8, 0.028); if (kind === 'sulk') { browAt(0.085, -0.5); c.fillStyle = ink(skin, 'print'); D2.rect(c, x - 0.07, y + 0.012, 0.14, 0.06); line(c, ink, INK.eye, 0.022, [[x - 0.065, y + 0.014], [x + 0.065, y + 0.014]], false); }
      if (kind === 'dot') browAt(0.11, 0.1, 0.02);
    }
    c.translate(0, E0);
  }, 0.72, 0.36, `${g.name} eyes ${kind}`, { layer: { depth: 0, lip: 0 }, soft: 0 });
  const eyes = K.faces(EYE_KINDS, eyePiece, { parent: head, z: ZF + T / 2 + 0.01, y: E0, name: `${g.name} eyes`, back: false, thick: 0.008, rim: 0 });
  const MY = CY - 0.2;
  const M0 = MY - 0.11;
  const mouthPiece = (kind) => K.piece((c, ink) => {
    c.translate(0, -M0); c.fillStyle = ink(skin); D2.ell(c, 0, MY - 0.01, 0.15, 0.095);
    const w = 0.09;
    if (kind === 'smile') line(c, ink, INK.mouth, 0.026, [[-w, MY + 0.02], [0, MY - 0.04], [w, MY + 0.02]]);
    else if (kind === 'frown') line(c, ink, INK.mouth, 0.026, [[-w * 0.8, MY - 0.03], [0, MY + 0.02], [w * 0.8, MY - 0.03]]);
    else if (kind === 'flat') line(c, ink, INK.mouth, 0.024, [[-w * 0.6, MY], [w * 0.6, MY]], false);
    else if (kind === 'pout') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0.02, MY - 0.005, 0.045, 0.03); }
    else if (kind === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, MY - 0.01, 0.04, 0.05); }
    else {
      const ww = { grin: 0.1, open: 0.075, sadopen: 0.07, yawn: 0.06 }[kind], top = MY + 0.025, bot = MY - (kind === 'yawn' ? 0.09 : 0.065);
      c.fillStyle = ink(INK.mouth, 'print');
      if (kind === 'grin') { c.beginPath(); c.moveTo(-ww, top); c.lineTo(ww, top); c.bezierCurveTo(ww, bot - 0.02, -ww, bot - 0.02, -ww, top); c.closePath(); c.fill(); }
      else if (kind === 'sadopen') blob(c, [[-ww, bot + 0.01], [0, top], [ww, bot + 0.01], [0, bot - 0.005]]);
      else D2.ell(c, 0, (top + bot) / 2, ww, (top - bot) / 2);
      c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.022, ww * 0.5, 0.018);
    }
    c.translate(0, M0);
  }, 0.36, 0.22, `${g.name} mouth ${kind}`, { layer: { depth: 0, lip: 0 }, soft: 0 });
  const mouth = K.faces(MOUTH_KINDS, mouthPiece, { parent: head, z: ZF + T / 2 + 0.01, y: M0, name: `${g.name} mouth`, back: false, thick: 0.008, rim: 0 });
  for (const cd of [...Object.values(eyes.cards), ...Object.values(mouth.cards)]) { cd.castShadow = false; cd.traverse((q) => { q.castShadow = false; }); }
  // the crown or the hat, on top of the head
  if (o.crown) {
    const big = o.crown === 'king' ? 1 : o.crown === 'queen' ? 0.8 : o.crown === 'tiara' ? 0.55 : 0.6;
    const crownPiece = K.piece((c, ink) => {
      const w = 0.42 * big + 0.08, hh = 0.3 * big;
      c.fillStyle = ink(INK.gold); const pts = [[-w, 0], [w, 0], [w, hh * 0.55], [w * 0.62, hh * 0.35], [w * 0.33, hh], [0, hh * 0.45], [-w * 0.33, hh], [-w * 0.62, hh * 0.35], [-w, hh * 0.55]];
      if (o.crown === 'tiara') { pts.length = 0; pts.push([-w, 0], [w, 0], [w * 0.5, hh * 0.6], [0, hh * 1.2], [-w * 0.5, hh * 0.6]); }
      blob(c, pts.map(([x, y]) => [x, y + 0.02]), 0.25);
      c.fillStyle = ink(INK.goldDeep, 'print'); D2.rect(c, -w, 0.02, w * 2, 0.05);
      c.fillStyle = ink('#d8475a', 'print'); D2.ell(c, 0, 0.1 + hh * 0.18, 0.04, 0.04); c.fillStyle = ink('#4f8fd0', 'print'); D2.ell(c, -w * 0.55, 0.08, 0.03, 0.03); D2.ell(c, w * 0.55, 0.08, 0.03, 0.03);
    }, 1.0, 0.5, `${g.name} crown`, { layer: { depth: 0.6 } });
    K.card(crownPiece, { parent: head, y: CY + RH * 0.72, z: ZF - 0.02, rx: rad(-8), name: `${g.name} crown`, rim: 0.01 });
  }
  if (o.hat) {
    const hatPiece = K.piece((c, ink) => {
      if (o.hat === 'chef') { c.fillStyle = ink('#fbf6ea'); D2.rect(c, -0.3, 0, 0.6, 0.22, 0.04); for (const [x, y, r] of [[-0.22, 0.34, 0.18], [0, 0.42, 0.22], [0.22, 0.34, 0.18]]) D2.ell(c, x, y, r, r); c.fillStyle = ink('#e9dfca', 'print'); D2.rect(c, -0.3, 0.02, 0.6, 0.05); }
      else if (o.hat === 'straw') { c.fillStyle = ink('#e3c46e'); D2.ell(c, 0, 0.08, 0.6, 0.1); D2.rect(c, -0.3, 0.06, 0.6, 0.28, 0.1); c.fillStyle = ink('#b8604a'); D2.rect(c, -0.3, 0.1, 0.6, 0.07); }
      else { c.fillStyle = ink(o.hatColor || '#5b6fae'); blob(c, [[-0.38, 0], [0.38, 0], [0.32, 0.18], [0, 0.26], [-0.32, 0.18]]); c.fillStyle = ink('#f3e6c4'); blob(c, [[0.1, 0.18], [0.3, 0.45], [0.42, 0.42], [0.24, 0.16]]); }
    }, 1.3, 0.7, `${g.name} hat`, { layer: { depth: 0.6 } });
    K.card(hatPiece, { parent: head, y: CY + RH * 0.62, z: ZF - 0.02, rx: rad(-6), name: `${g.name} hat`, rim: 0.01 });
  }

  const S = o.scale || 1; g.scale.setScalar(S);
  const P = {
    group: g, hop, tilt, neck, head, arms, wings, sparkle, eyes, mouth, expr: null, scale: S,
    setFace(name, open = false) { const f = FACES[name] || FACES.calm; eyes.show(f.eyes); mouth.show(open ? f.talk : f.mouth); P.expr = name; },
    /** p: y, lean (deg forward), sway, headYaw, headPitch (+ down), headRoll, armL / armR [swing, in], wing (flap 0..1),
     *  lie (0..1: on its back), spark (the wand's sparkle on), shake [dx, dz]. */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      const lie = p.lie ?? 0;
      tilt.rotation.set(rad((o.stoop || 0) * (1 - lie) + (p.lean ?? 0)) - lie * Math.PI / 2, 0, rad(p.sway ?? 0));
      tilt.position.y = 0.06 + lie * 0.3;
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - rad(o.stoop || 0) * 0.6 * (1 - lie), 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-10, a[0])), 0, sd * rad(10) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL ?? (o.cane ? [0, 0] : [0, 0])); arm(1, p.armR ?? (o.cane ? [24, 10] : [0, 0]));
      for (let i = 0; i < wings.length; i++) wings[i].rotation.y = (i ? 1 : -1) * rad(28 + 22 * (p.wing ?? 0));
      if (sparkle) sparkle.visible = !!p.spark;
    },
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  P.setFace('calm'); P.pose({});
  return P;
}

/** The baby: swaddled in a blanket, a round face with replacement eyes and mouth. Lies propped up in the cradle. */
export function buildBaby(H, { blanket = '#f4c6cf', skin = '#f8d8bf', hair = '#e0b25a' } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 320, edge: 0.008, edgeColor: P2.shade(blanket, 0.3), depth: 0.3, shade: '#4a2a18' });
  const g = new THREE.Group(); g.name = 'baby';
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(blanket); blob(c, sym([[0, 0.72], [0.24, 0.66], [0.3, 0.4], [0.26, 0.1], [0, 0.0]]));
    c.fillStyle = ink(P2.shade(blanket, 0.18)); blob(c, sym([[0, 0.5], [0.27, 0.46], [0.24, 0.36], [0, 0.4]]));
    c.fillStyle = ink(INK.white, 'print'); for (const [x, y] of [[-0.1, 0.22], [0.1, 0.16], [0, 0.3]]) D2.ell(c, x, y, 0.025, 0.025);
  }, 0.66, 0.76, 'baby blanket', { layer: { depth: 0.6 } }), { parent: g, name: 'baby blanket' });
  const head = pivot(g, 0, 0.62, 0.03, 'baby head');
  K.card(K.piece((c, ink) => { c.fillStyle = ink(blanket); D2.ell(c, 0, 0.2, 0.25, 0.24); c.fillStyle = ink(skin); D2.ell(c, 0, 0.18, 0.2, 0.19); c.fillStyle = ink(hair); D2.ell(c, 0.0, 0.34, 0.07, 0.05); c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.11, 0.13, 0.04, 0.03); D2.ell(c, 0.11, 0.13, 0.04, 0.03); }, 0.56, 0.5, 'baby face', { layer: { depth: 0.5 } }), { parent: head, name: 'baby face' });
  const eyes = K.faces(['shut', 'dot', 'arc'], (k) => K.piece((c, ink) => {
    c.fillStyle = ink(skin); D2.rect(c, -0.15, 0.17, 0.3, 0.1, 0.04);
    for (const sx of [-1, 1]) { const x = sx * 0.075, y = 0.21; if (k === 'dot') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.025, 0.03); } else if (k === 'arc') line(c, ink, INK.eye, 0.016, [[x - 0.03, y - 0.01], [x, y + 0.02], [x + 0.03, y - 0.01]]); else line(c, ink, INK.eye, 0.016, [[x - 0.03, y + 0.008], [x, y - 0.014], [x + 0.03, y + 0.008]]); }
  }, 0.34, 0.3, `baby eyes ${k}`, { layer: { depth: 0.2 }, soft: 0 }), { parent: head, z: 0.02, name: 'baby eyes', back: false, thick: 0.006, rim: 0 });
  const mouth = K.faces(['flat', 'grin'], (k) => K.piece((c, ink) => { c.fillStyle = ink(skin); D2.rect(c, -0.07, 0.05, 0.14, 0.08, 0.03); if (k === 'grin') { c.fillStyle = ink(INK.mouth, 'print'); c.beginPath(); c.moveTo(-0.04, 0.1); c.lineTo(0.04, 0.1); c.bezierCurveTo(0.04, 0.06, -0.04, 0.06, -0.04, 0.1); c.fill(); } else line(c, ink, INK.mouth, 0.012, [[-0.025, 0.095], [0, 0.085], [0.025, 0.095]]); }, 0.18, 0.16, `baby mouth ${k}`, { layer: { depth: 0.2 }, soft: 0 }), { parent: head, z: 0.02, name: 'baby mouth', back: false, thick: 0.006, rim: 0 });
  return { group: g, head, setFace(e, m) { eyes.show(e); mouth.show(m); } };
}

/** A dog curled asleep (side view: a body, a head with a floppy ear, a tail curled round): a card with a T behind. */
export function buildDog(H, { coat = '#d9a066', patch = '#8a5a3a' } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 220, edge: 0.01, edgeColor: P2.shade(coat, 0.3), depth: 0.4, shade: '#4a2a18' });
  const g = new THREE.Group(); g.name = 'dog';
  const pc = K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, [[-0.55, 0.0], [-0.62, 0.22], [-0.45, 0.42], [-0.05, 0.48], [0.3, 0.4], [0.5, 0.2], [0.55, 0.0]]);
    c.fillStyle = ink(coat); D2.ell(c, 0.48, 0.22, 0.24, 0.2);
    c.fillStyle = ink(patch); blob(c, [[0.42, 0.42], [0.6, 0.38], [0.56, 0.08], [0.46, 0.14]]);
    c.fillStyle = ink(P2.shade(coat, 0.2)); D2.ell(c, 0.62, 0.14, 0.11, 0.07);
    c.fillStyle = ink(patch); D2.ell(c, -0.2, 0.32, 0.16, 0.1);
    c.fillStyle = ink(coat); ribbon(c, [[-0.55, 0.12], [-0.7, 0.2], [-0.7, 0.36], [-0.58, 0.42]], 0.1, 0.06);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, 0.71, 0.16, 0.035, 0.03); line(c, ink, INK.eye, 0.018, [[0.44, 0.24], [0.5, 0.2], [0.56, 0.24]]);
  }, 1.6, 0.66, 'dog', { layer: { depth: 0.6 } });
  const body = K.card(pc, { parent: g, name: 'dog' });
  K.card([[[0.25, 0.0], [0.25, 0.3], [0, 0.4], [-0.25, 0.3], [-0.25, 0.0]], (P) => { P.fill(P2.shade(coat, -0.08)); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 6 }); }], { parent: g, z: -0.03, ry: PROFILE, name: 'dog side', rim: 0.006 });
  return { group: g, body };
}

/** A small round bird asleep on a perch (a card). */
export function buildBird(H, { col = '#6f9fd0', belly = '#f4e1b8' } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 300, edge: 0.008, edgeColor: P2.shade(col, 0.3), depth: 0.4, shade: '#2a2a40' });
  const g = new THREE.Group(); g.name = 'bird';
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(col); D2.ell(c, 0, 0.2, 0.2, 0.18); ribbon(c, [[-0.15, 0.18], [-0.32, 0.28]], 0.1, 0.06);
    c.fillStyle = ink(belly); D2.ell(c, 0.05, 0.14, 0.12, 0.1);
    c.fillStyle = ink('#f0a440'); blob(c, [[0.18, 0.24], [0.27, 0.22], [0.18, 0.19]]);
    c.fillStyle = ink(P2.shade(col, -0.2), 'print'); D2.ell(c, -0.06, 0.22, 0.09, 0.05, 0.3);
  }, 0.7, 0.42, 'bird', { layer: { depth: 0.5 } }), { parent: g, name: 'bird' });
  const eye = K.faces(['shut', 'dot'], (k) => K.piece((c, ink) => { c.fillStyle = ink(col); D2.ell(c, 0.09, 0.27, 0.05, 0.04); if (k === 'dot') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, 0.1, 0.27, 0.018, 0.018); } else line(c, ink, INK.eye, 0.012, [[0.07, 0.275], [0.1, 0.262], [0.125, 0.275]]); }, 0.4, 0.4, `bird eye ${k}`, { layer: { depth: 0.2 }, soft: 0 }), { parent: g, z: 0.015, name: 'bird eye', back: false, thick: 0.005, rim: 0 });
  return { group: g, setEye: (k) => eye.show(k) };
}
