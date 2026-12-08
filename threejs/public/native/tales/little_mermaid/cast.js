// 인어공주 / the cast: ONE parameterised paper person built in code (no generated images), papercraft mechanisms.md
// section 12, in the lion/mouse manner. Every speaker of the tale is this model with options:
//   mer (the youngest: red-orange hair, a sea-green tail; later legs and a sea-foam dress), the five sisters (the same
//   mermaid with other hair and tails; their long hair can be swapped for short), granny (grey bun, pearl crown, deep
//   tail), the sea witch (violet skirt-tail of curls, wild white hair), the prince (navy coat, gold crown, legs), the
//   lady from the white house (white dress, brown hair). Toy proportions: a head as big as the body, about 3 units tall.
// Construction (faces +z):
//   lower  'tail': a frontal tail card with its profile behind it (a T) on a hip pivot, the fin on its own pivot (the
//          kick); 'legs': a skirt / tunic (T) and two legs on hip pivots; 'gown': a long skirt (T) to the ground
//   body   a frontal bodice card and its profile behind it (a T); arms on shoulder pivots beside it
//   head   on a neck pivot: the back hair (long or short, swappable), the face card (REPLACEMENT per expression: eyes,
//          brows, fringe), the lower-face plate (REPLACEMENT per mouth: cheeks, the mouth) a hair proud of it, the skull
//          profile behind (a T), a crown
// Write a new character as buildPerson(H, { ...options }): the function can move to a shared cast library as it is.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: [eyes, mouth shut, mouth on a loud syllable]. */
export const EXPR = {
  calm:    ['dot',    'smile', 'open'],
  happy:   ['happy',  'smile', 'grin'],
  wow:     ['wide',   'o',     'oh'],
  soft:    ['soft',   'smile', 'open'],
  sad:     ['sad',    'flat',  'open'],
  firm:    ['firm',   'flat',  'open'],
  worry:   ['worry',  'wavy',  'open'],
  sleep:   ['closed', 'smile', 'smile'],
  sly:     ['sly',    'smile', 'grin'],
  kind:    ['dot',    'smile', 'grin'],
};

export const SKIN = { fair: '#f6d6bf', warm: '#f1c7a5', olive: '#e3b892', pale: '#e8dcea' };

/**
 * buildPerson(H, o): o = { name, lower: 'tail' | 'legs' | 'gown', skin, hair, hairDeep, hairStyle: 'long' | 'bob' | 'bun'
 * | 'boy' | 'wild', short: true (also build a short back hair to swap to), top (bodice colour), topLit, tail, tailDeep,
 * fin, skirt (legs / gown), legs, shoes, crown: colour | null, crownKind: 'tiara' | 'crown' | 'pearl', shell: colour
 * (a mermaid's shell top), faces: [names of EXPR], scale, sash }. Returns { group, setFace, pose, headPoint, clips, ... }.
 */
export function buildPerson(H, o = {}) {
  const O = { name: 'person', lower: 'tail', skin: SKIN.fair, hair: '#d9573a', hairStyle: 'long', top: '#f2a7a0', tail: '#3fa38f', fin: null, skirt: '#f3f0e6', legs: '#f6d6bf', shoes: '#8a5a3a',
    crown: null, crownKind: 'tiara', shell: null, faces: ['calm', 'happy'], scale: 1, short: false, cheek: '#f29a8e', eye: '#2b1a14', ...o };
  O.hairDeep ||= P2.shade(O.hair, -0.18); O.tailDeep ||= P2.shade(O.tail, -0.16); O.fin ||= P2.shade(O.tail, 0.12); O.topLit ||= P2.shade(O.top, 0.1);
  const K = actorKit(H, { T: 0.035, ppu: 150, edge: 0.012, edgeColor: P2.shade(O.skin, 0.06), depth: 0.3, shade: '#3a2420' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = O.name;
  const root = pivot(g, 0, 0, 0, O.name + ' root'); root.scale.setScalar(O.scale);
  const hop = pivot(root, 0, 0, 0, O.name + ' hop'), tilt = pivot(hop, 0, 0.95, 0, O.name + ' tilt');   // leans about the waist
  const Yt = (y) => y - 0.95;
  const fill = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2420', { alpha: 0.2, blurPx: 7 }); };

  // ---- the lower body ------------------------------------------------------------------------------------------------
  const lower = {};
  {
    // the tail: waist (y 1.0) to the fin; drawn hanging from the hip pivot (y 0 at the hip, down to -1.0)
    const tailFront = K.piece((c, ink) => {
      c.translate(0, 1.02);
      c.fillStyle = ink(O.tail); blob(c, sym([[0, 0.05], [0.3, 0.04], [0.31, -0.2], [0.25, -0.5], [0.15, -0.8], [0.09, -0.95], [0, -0.97]]));
      c.fillStyle = ink(O.tailDeep, 'print');
      for (let r = 0; r < 6; r++) for (let q = -2; q <= 2; q++) { const y = -0.12 - r * 0.13, w = 0.27 - r * 0.035, x = q * w * 0.4; if (Math.abs(x) < w) { c.beginPath(); c.arc(x, y, 0.045, Math.PI, 0, true); c.lineWidth = 0.014; c.strokeStyle = ink(O.tailDeep, 'print'); c.stroke(); } }
      c.fillStyle = ink(O.shell ? P2.shade(O.tail, 0.14) : O.tail); D2.rect(c, -0.31, -0.02, 0.62, 0.08, 0.03);
      c.translate(0, -1.02);
    }, 0.7, 1.1, O.name + ' tail', { layer: { depth: 0.8 } });
    const finPiece = K.piece((c, ink) => {
      c.translate(0, 0.42);
      c.fillStyle = ink(O.fin); blob(c, [[0, 0.02], [-0.16, -0.06], [-0.42, -0.3], [-0.46, -0.4], [-0.2, -0.33], [0, -0.22], [0.2, -0.33], [0.46, -0.4], [0.42, -0.3], [0.16, -0.06]]);
      c.fillStyle = ink(P2.shade(O.fin, -0.15), 'print'); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) line(c, ink, P2.shade(O.fin, -0.2), 0.014, [[s * 0.06, -0.08], [s * (0.16 + k * 0.1), -0.3 - k * 0.02]], false);
      c.translate(0, -0.42);
    }, 1.0, 0.48, O.name + ' fin', { layer: { depth: 0.7 } });
    const hip = pivot(root, 0, 1.0, 0, O.name + ' hip');
    const tailCard = K.card(tailFront, { parent: hip, y: -1.02, z: 0.02, name: O.name + ' tail', back: fill(O.tailDeep) });
    const tailSide = K.card([[[0.0, 0.05], [0.14, 0.04], [0.16, -0.3], [0.1, -0.7], [0.04, -0.96], [-0.04, -0.96], [-0.12, -0.6], [-0.18, -0.25], [-0.16, 0.05]].map(([x, y]) => [x, y + 1.02]), fill(P2.shade(O.tail, -0.06))],
      { parent: hip, y: -1.02, z: 0.02 - T / 2 - GAP, ry: PROFILE, name: O.name + ' tail side' });
    slotted(7100 + (O.seed || 0), tailCard, tailSide);
    const finP = pivot(hip, 0, -0.93, 0.02, O.name + ' fin pivot');
    K.card(finPiece, { parent: finP, y: -0.42, rx: 0, name: O.name + ' fin', back: fill(P2.shade(O.fin, -0.1)) });
    lower.tail = { hip, finP, parts: [hip] };
    hip.visible = O.lower === 'tail';
  }
  if (O.lower === 'legs' || O.lower === 'gown' || O.legsToo) {
    const gown = O.lower === 'gown' && !O.legsToo, bottom = gown ? 0.04 : 0.5;
    const skirtPiece = K.piece((c, ink) => {
      c.fillStyle = ink(O.skirt); blob(c, sym([[0, 1.04], [0.26, 1.03], [0.33, 0.8], [gown ? 0.46 : 0.42, bottom + 0.1], [gown ? 0.5 : 0.44, bottom], [0, bottom - 0.01]]));
      c.fillStyle = ink(P2.shade(O.skirt, -0.08), 'print'); for (const x of [-0.22, 0, 0.22]) line(c, ink, P2.shade(O.skirt, -0.1), 0.014, [[x * 0.6, 0.98], [x * 1.05, bottom + 0.05]], false);
      if (O.sash) { c.fillStyle = ink(O.sash); D2.rect(c, -0.3, 0.92, 0.6, 0.1, 0.03); }
    }, 1.1, 1.1, O.name + ' skirt', { layer: { depth: 0.8 } });
    const sk = pivot(root, 0, 0, 0, O.name + ' skirt pivot');
    const skCard = K.card(skirtPiece, { parent: sk, z: 0.04, name: O.name + ' skirt', back: fill(P2.shade(O.skirt, -0.08)) });
    const skSide = K.card([[[0.0, 1.04], [0.17, 1.02], [0.24, 0.6], [gown ? 0.3 : 0.27, bottom], [gown ? -0.3 : -0.27, bottom], [-0.24, 0.6], [-0.17, 1.02]], fill(P2.shade(O.skirt, -0.05))],
      { parent: sk, z: 0.04 - T / 2 - GAP, ry: PROFILE, name: O.name + ' skirt side' });
    slotted(7200 + (O.seed || 0), skCard, skSide);
    const legs = [];
    if (!gown) {
      const legPiece = K.piece((c, ink) => {
        c.translate(0, 0.62);
        c.fillStyle = ink(O.legs); ribbon(c, [[0, 0], [0.01, -0.3], [0, -0.55]], 0.13, 0.1);
        c.fillStyle = ink(O.shoes); blob(c, [[-0.07, -0.5], [0.07, -0.5], [0.09, -0.6], [0.05, -0.64], [-0.08, -0.62]]);
        c.translate(0, -0.62);
      }, 0.3, 0.7, O.name + ' leg', { layer: { depth: 0.6 } });
      for (const sd of [-1, 1]) { const p = pivot(sk, sd * 0.13, 0.62, 0.0, `${O.name} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.62, ry: sd * rad(10), name: `${O.name} leg ${sd}`, back: fill(P2.shade(O.legs, -0.08), 0.02) }); legs.push(p); }
    }
    lower.legs = { sk, legs, parts: [sk] };
    sk.visible = O.lower !== 'tail';
  }

  // ---- the body ---------------------------------------------------------------------------------------------------------
  const ZB = 0.06;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(O.top); blob(c, sym([[0, 0.84], [0.12, 0.84], [0.3, 0.76], [0.33, 0.6], [0.27, 0.3], [0.26, 0.0], [0, -0.01]]));
    if (O.shell) { c.fillStyle = ink(O.skin); blob(c, sym([[0, 0.84], [0.12, 0.84], [0.3, 0.76], [0.33, 0.6], [0.27, 0.32], [0, 0.3]])); c.fillStyle = ink(O.shell); D2.ell(c, -0.12, 0.5, 0.11, 0.09); D2.ell(c, 0.12, 0.5, 0.11, 0.09); c.fillStyle = ink(P2.shade(O.shell, -0.2), 'print'); for (const s of [-1, 1]) for (let k = -1; k <= 1; k++) line(c, ink, P2.shade(O.shell, -0.25), 0.01, [[s * 0.12, 0.43], [s * 0.12 + k * 0.06, 0.57]], false); }
    else { c.fillStyle = ink(O.topLit); blob(c, sym([[0, 0.8], [0.1, 0.8], [0.16, 0.66], [0.08, 0.5], [0, 0.48]])); c.fillStyle = ink(O.skin); blob(c, sym([[0, 0.86], [0.09, 0.86], [0.1, 0.78], [0, 0.72]])); }
    if (O.collar) { c.fillStyle = ink(O.collar); D2.rect(c, -0.3, 0.72, 0.6, 0.08, 0.03); }
    if (O.buttons) { c.fillStyle = ink(O.buttons, 'print'); for (let k = 0; k < 3; k++) D2.ell(c, 0, 0.6 - k * 0.16, 0.025, 0.025); }
  }, 0.8, 0.9, O.name + ' body', { layer: { depth: 0.8 } });
  K.card(bodyFront, { parent: tilt, y: Yt(0.94), z: ZB, name: O.name + ' body', back: fill(P2.shade(O.top, -0.08)) });
  const bodySide = K.card([[[0, 0.0], [0.13, 0.02], [0.16, 0.5], [0.12, 0.8], [0.03, 0.98], [-0.05, 0.98], [-0.13, 0.8], [-0.15, 0.4], [-0.12, 0.02]], fill(P2.shade(O.shell ? O.skin : O.top, -0.05))],
    { parent: tilt, y: Yt(0.94), z: ZB - T / 2 - GAP, ry: PROFILE, name: O.name + ' body side' });

  // ---- the arms --------------------------------------------------------------------------------------------------------
  const sleeve = O.shell ? O.skin : (O.sleeve || O.top);
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.66);
    c.fillStyle = ink(sleeve); ribbon(c, [[0, 0], [0.01, -0.28], [0, -0.52]], 0.15, 0.12);
    c.fillStyle = ink(O.skin); D2.ell(c, 0, -0.57, 0.075, 0.08);
    c.translate(0, -0.66);
  }, 0.3, 0.74, O.name + ' arm', { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.36, Yt(1.68), ZB + 0.02, `${O.name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.66, ry: sd * rad(28), name: `${O.name} arm ${sd}`, back: fill(P2.shade(sleeve, -0.08), 0.02) }); return p; });
  const hand = (sd) => arms[sd > 0 ? 1 : 0];

  // ---- the head -----------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Yt(1.78), 0.02, O.name + ' neck'), head = pivot(neck, 0, 0, 0, O.name + ' head');
  const ZF = 0.13, FY = 0.1;
  const FACE = sym([[0, 0.98], [0.26, 0.96], [0.43, 0.84], [0.5, 0.62], [0.48, 0.38], [0.38, 0.17], [0.2, 0.04], [0, 0.0]]);
  const fringe = (c, ink) => {      // the front hair, printed as a cut layer on the face card
    c.fillStyle = ink(O.hair);
    if (O.hairStyle === 'boy') blob(c, [[-0.5, 0.6], [-0.52, 0.86], [-0.3, 1.04], [0.05, 1.08], [0.34, 1.02], [0.52, 0.84], [0.5, 0.6], [0.36, 0.78], [0.12, 0.74], [-0.12, 0.8], [-0.34, 0.72]]);
    else if (O.hairStyle === 'bun') { blob(c, [[-0.5, 0.55], [-0.5, 0.86], [-0.28, 1.02], [0.28, 1.02], [0.5, 0.86], [0.5, 0.55], [0.36, 0.8], [0, 0.86], [-0.36, 0.8]]); }
    else if (O.hairStyle === 'wild') blob(c, [[-0.56, 0.4], [-0.6, 0.8], [-0.4, 1.06], [0, 1.12], [0.4, 1.06], [0.6, 0.8], [0.56, 0.4], [0.42, 0.7], [0.2, 0.8], [0, 0.7], [-0.2, 0.8], [-0.42, 0.7]]);
    else blob(c, [[-0.52, 0.3], [-0.54, 0.8], [-0.32, 1.04], [0.06, 1.1], [0.38, 1.02], [0.54, 0.8], [0.52, 0.3], [0.42, 0.62], [0.28, 0.78], [0.06, 0.74], [-0.14, 0.82], [-0.36, 0.7], [-0.44, 0.5]]);
    c.fillStyle = ink(P2.shade(O.hair, 0.12), 'print'); line(c, ink, P2.shade(O.hair, 0.14), 0.03, [[-0.3, 0.92], [-0.05, 1.0], [0.2, 0.96]]);
  };
  const EYE = [0.2, 0.5];
  const eyes = (c, ink, kind) => {
    for (const sx of [-1, 1]) {
      const x = sx * EYE[0], y = EYE[1], E = O.eye;
      const brow = (lift, tl, w = 0.024) => line(c, ink, O.brow || P2.shade(O.hair, -0.3), w, [[x - sx * 0.07, y + lift + tl * 0.035], [x + sx * 0.07, y + lift - tl * 0.035]], false);   // tl > 0: the inner end up
      const hi = (r, dx = -0.02, dy = 0.025) => { c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, x + dx, y + dy, r, r); };
      if (kind === 'happy') { line(c, ink, E, 0.03, [[x - 0.07, y - 0.02], [x, y + 0.06], [x + 0.07, y - 0.02]]); brow(0.13, 0); continue; }
      if (kind === 'closed') { line(c, ink, E, 0.026, [[x - 0.07, y + 0.01], [x, y - 0.045], [x + 0.07, y + 0.01]]); continue; }
      if (kind === 'wide') { c.fillStyle = ink('#fffaf0'); D2.ell(c, x, y, 0.085, 0.095); c.fillStyle = ink(E, 'print'); D2.ell(c, x, y - 0.005, 0.05, 0.058); hi(0.02, -0.018, 0.028); hi(0.01, 0.02, -0.02); brow(0.15, -0.3); continue; }
      if (kind === 'soft') { c.fillStyle = ink(E, 'print'); D2.ell(c, x, y - 0.012, 0.05, 0.045); line(c, ink, E, 0.026, [[x - 0.075, y + 0.02], [x, y + 0.04], [x + 0.075, y + 0.02]]); hi(0.012, -0.015, 0.0); brow(0.12, 0.3); continue; }
      if (kind === 'sly') { c.fillStyle = ink(E, 'print'); D2.ell(c, x, y - 0.01, 0.05, 0.045); line(c, ink, E, 0.028, [[x - 0.075, y + 0.015], [x + 0.075, y + 0.015]], false); brow(sx > 0 ? 0.15 : 0.11, sx > 0 ? -0.6 : 0.2); continue; }
      c.fillStyle = ink(E, 'print'); D2.ell(c, x, y, 0.055, 0.064); hi(0.02);
      if (kind === 'sad') brow(0.12, 1.1);
      else if (kind === 'worry') brow(0.135, 0.9);
      else if (kind === 'firm') brow(0.105, -0.7, 0.028);
      else brow(0.13, 0);
    }
  };
  const faceKinds = [...new Set(O.faces.map((f) => EXPR[f][0]))];
  const mouthKinds = [...new Set(O.faces.flatMap((f) => [EXPR[f][1], EXPR[f][2]]))];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    if (O.hairStyle !== 'boy' && O.hairStyle !== 'bun') { c.fillStyle = ink(O.hairDeep); blob(c, sym([[0, 0.9], [0.4, 0.86], [0.56, 0.5], [0.56, 0.12], [0.44, 0.06], [0, 0.2]])); }   // the hair behind the cheeks (one cut with the face)
    c.fillStyle = ink(O.skin); blob(c, FACE);
    if (O.wrinkles) { line(c, ink, P2.shade(O.skin, -0.2), 0.012, [[-0.33, 0.34], [-0.28, 0.28]], false); line(c, ink, P2.shade(O.skin, -0.2), 0.012, [[0.33, 0.34], [0.28, 0.28]], false); }
    fringe(c, ink);
    eyes(c, ink, kind);
    if (O.lashes) for (const sx of [-1, 1]) line(c, ink, O.eye, 0.016, [[sx * (EYE[0] + 0.06), EYE[1] + 0.04], [sx * (EYE[0] + 0.1), EYE[1] + 0.07]], false);
    c.translate(0, -FY);
  }, 1.24, 1.3, `${O.name} face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(faceKinds, facePiece, { parent: head, z: ZF, y: -FY, name: O.name + ' face', back: fill(O.hairDeep, 0.03) });
  // the lower face: a plate a hair proud of the face (the cheeks and the mouth on it): REPLACEMENT per mouth
  const mouthPiece = (kind) => K.piece((c, ink) => {
    c.translate(0, 0.02);
    c.fillStyle = ink(O.skin); blob(c, sym([[0, 0.3], [0.2, 0.29], [0.34, 0.22], [0.33, 0.1], [0.2, 0.02], [0, -0.01]]));
    c.fillStyle = ink(O.cheek, 'print'); D2.ell(c, -0.25, 0.2, 0.065, 0.045); D2.ell(c, 0.25, 0.2, 0.065, 0.045);
    const my = 0.12, M = O.mouth || '#9a3a34';
    if (kind === 'smile') line(c, ink, M, 0.022, [[-0.07, my + 0.02], [0, my - 0.025], [0.07, my + 0.02]]);
    else if (kind === 'flat') line(c, ink, M, 0.02, [[-0.05, my], [0.05, my]], false);
    else if (kind === 'wavy') line(c, ink, M, 0.02, [[-0.07, my - 0.005], [-0.035, my + 0.012], [0, my - 0.008], [0.035, my + 0.012], [0.07, my - 0.005]], false);
    else if (kind === 'o') { c.fillStyle = ink(M, 'print'); D2.ell(c, 0, my, 0.028, 0.032); }
    else {
      const w = { open: 0.05, grin: 0.08, oh: 0.045 }[kind] || 0.05, top = my + 0.025, bot = my - (kind === 'oh' ? 0.07 : 0.045);
      c.fillStyle = ink(M, 'print');
      if (kind === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); }
      else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2);
      c.fillStyle = ink('#e88a84', 'print'); D2.ell(c, 0, bot + 0.016, w * 0.55, 0.014);
    }
    c.translate(0, -0.02);
  }, 0.74, 0.36, `${O.name} mouth ${kind}`, { layer: { depth: 0.5 }, soft: 0.1 });
  const mouth = K.faces(mouthKinds, mouthPiece, { parent: head, z: ZF + 0.025, y: FY - 0.1 + 0.02, name: O.name + ' mouth', back: fill(O.skin, 0.02) });
  // the skull's profile behind the face (a T): hair, an ear
  const skull = K.card([[[0.0, 0.05], [0.0, 0.95], [-0.2, 1.02], [-0.4, 0.92], [-0.5, 0.6], [-0.46, 0.25], [-0.3, 0.06]], (P) => {
    fill(O.hair, 0.04)(P);
    P.layer((c) => D2.ell(c, -0.18, 0.48, 0.06, 0.08), O.skin, { depth: 0.5 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: O.name + ' skull' });
  const neckCard = K.card([sym([[0, 0.2], [0.09, 0.2], [0.09, 0.0], [0, 0.0]]), fill(P2.shade(O.skin, -0.06), 0.03)], { parent: tilt, y: Yt(1.66), z: 0.0, name: O.name + ' neck card', back: fill(P2.shade(O.skin, -0.1), 0.03), rim: 0.006 });
  slotted(7300 + (O.seed || 0), bodySide, skull, neckCard);
  // the back hair: a card behind the head and the shoulders (long, a bob, a bun, wild); `short` builds a bob to swap to
  const hairPiece = (style) => K.piece((c, ink) => {
    c.fillStyle = ink(O.hairDeep);
    if (style === 'long') blob(c, sym([[0, 1.3], [0.34, 1.24], [0.48, 1.02], [0.5, 0.5], [0.48, 0.0], [0.42, -0.45], [0.3, -0.62], [0.14, -0.5], [0, -0.56]]));
    else if (style === 'wild') blob(c, [[0, 1.4], [0.36, 1.34], [0.58, 1.08], [0.64, 0.7], [0.58, 0.3], [0.66, -0.05], [0.46, -0.25], [0.24, -0.1], [0, -0.2], [-0.24, -0.1], [-0.46, -0.25], [-0.66, -0.05], [-0.58, 0.3], [-0.64, 0.7], [-0.58, 1.08], [-0.36, 1.34]]);
    else if (style === 'bun') { blob(c, sym([[0, 1.2], [0.36, 1.12], [0.54, 0.86], [0.54, 0.4], [0.4, 0.22], [0, 0.18]])); D2.ell(c, 0, 1.3, 0.26, 0.2); }
    else if (style === 'boy') blob(c, sym([[0, 1.18], [0.38, 1.12], [0.55, 0.84], [0.54, 0.45], [0.4, 0.3], [0, 0.28]]));
    else blob(c, sym([[0, 1.28], [0.38, 1.2], [0.52, 0.9], [0.54, 0.4], [0.48, 0.12], [0.3, 0.1], [0, 0.14]]));   // a bob
    c.fillStyle = ink(P2.shade(O.hairDeep, 0.1), 'print');
    if (style === 'long') for (const x of [-0.35, -0.12, 0.12, 0.35]) line(c, ink, P2.shade(O.hairDeep, 0.12), 0.02, [[x * 0.8, 0.9], [x * 1.1, 0.2], [x, -0.4]]);
  }, 1.8, 2.2, `${O.name} hair ${style}`, { layer: { depth: 0.7 } });
  const hairStyles = [O.hairStyle === 'boy' ? 'boy' : O.hairStyle, ...(O.short ? ['bob'] : [])];
  const hair = K.faces(hairStyles, hairPiece, { parent: head, z: ZF - 0.22, y: -0.42 + FY - 0.1, name: O.name + ' back hair', back: fill(O.hairDeep, 0.03) });
  for (const n of hairStyles) hair.cards[n].position.y = n === 'long' || n === 'wild' ? -0.62 + 0.0 : -0.2;
  // the crown
  if (O.crown) {
    const crownPiece = K.piece((c, ink) => {
      c.fillStyle = ink(O.crown);
      if (O.crownKind === 'crown') { c.beginPath(); c.moveTo(-0.26, 0); c.lineTo(-0.28, 0.2); c.lineTo(-0.16, 0.1); c.lineTo(-0.08, 0.26); c.lineTo(0, 0.12); c.lineTo(0.08, 0.26); c.lineTo(0.16, 0.1); c.lineTo(0.28, 0.2); c.lineTo(0.26, 0); c.closePath(); c.fill(); c.fillStyle = ink('#d8424a', 'print'); D2.ell(c, 0, 0.06, 0.035, 0.035); }
      else if (O.crownKind === 'pearl') { for (let k = -3; k <= 3; k++) D2.ell(c, k * 0.075, 0.06 + 0.05 * Math.cos(k * 0.5), 0.045, 0.045); D2.ell(c, 0, 0.17, 0.06, 0.06); }
      else { blob(c, [[-0.24, 0], [-0.2, 0.08], [-0.08, 0.1], [0, 0.2], [0.08, 0.1], [0.2, 0.08], [0.24, 0], [0, 0.03]]); c.fillStyle = ink('#f2b6c2', 'print'); D2.ell(c, 0, 0.1, 0.03, 0.03); }
    }, 0.7, 0.34, `${O.name} crown`, { layer: { depth: 0.6 }, soft: 0.1 });
    K.card(crownPiece, { parent: head, y: 0.86 + (O.hairStyle === 'wild' ? 0.1 : 0), z: ZF - 0.08, rx: -rad(10), name: O.name + ' crown', back: fill(P2.shade(O.crown, -0.15), 0.03) });
  }

  // ---- props in the hand (a card on the right hand's pivot, hidden until the tale gives it) ----------------------------
  const props = {};
  const holdProp = (name, piece, { side = 1, y = -0.62, z = 0.06, rx = 0, rz = 0 } = {}) => { const m = K.card(piece, { parent: hand(side), y, z, rx, rz, name: `${O.name} ${name}`, back: 'mirror' }); m.visible = false; props[name] = m; return m; };

  const P = {
    group: g, root, hop, tilt, neck, head, arms, face, mouth, hair, lower, props, holdProp, K, opts: O, expr: null,
    /** The expression by name (EXPR); open = the mouth on a loud syllable. */
    setFace(name, open = false) { const e = EXPR[name] || EXPR.calm; const f = faceKinds.includes(e[0]) ? e[0] : faceKinds[0]; face.show(f); const m = open ? e[2] : e[1]; mouth.show(mouthKinds.includes(m) ? m : mouthKinds[0]); P.expr = name; },
    /** 'tail' | 'legs': which lower body shows. */
    setLower(kind) { if (lower.tail) lower.tail.hip.visible = kind === 'tail'; if (lower.legs) lower.legs.sk.visible = kind !== 'tail'; },
    setHair(style) { if (hair.cards[style]) hair.show(style); },
    /**
     * Pose: y (units up), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ down) / headRoll (deg), armL / armR:
     * [swing (deg forward-up), out (deg away from the body)], kick (deg: the tail's bend), fin (deg), step (-1..1: the legs
     * apart), bob (units).
     */
    pose(p = {}) {
      hop.position.set(p.dx ?? 0, p.y ?? 0, p.dz ?? 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(8 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      if (lower.tail) { lower.tail.hip.rotation.set(rad(p.kick ?? 0) + tilt.rotation.x * 0.4, 0, rad(p.sway ?? 0) * 0.5); lower.tail.finP.rotation.x = rad(p.fin ?? 0); }
      if (lower.legs) { lower.legs.sk.rotation.z = rad(p.sway ?? 0) * 0.5; lower.legs.legs.forEach((l, i) => { l.rotation.x = (i ? 1 : -1) * rad(28) * (p.step ?? 0); }); }
    },
    /** A point in the head's frame (x across, y up from the neck, z out of the face), in world space. */
    headPoint(x = 0, y = 0.5, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    handPoint(side = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return hand(side).localToWorld(out.set(0, -0.6, 0.05)); },
    clips: () => clips(g),
  };
  P.setFace(O.faces[0]); P.pose({});
  return P;
}
