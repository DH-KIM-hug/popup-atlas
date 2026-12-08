// 빨간 모자 / the cast: ONE parameterised paper figure in the lion/mouse manner (papercraft mechanisms.md section 12),
// built in code. Toy proportions (a big head on a small body), a frontal card with its profile card behind it (a T)
// for the body and the head, arms on shoulder pivots, legs on hip pivots, replacement face cards (eyes and brows) and
// mouth plates per expression, the mouth on the clip envelope. Options make the five people of the tale:
//   hood    a small girl, a red hood and cape (shown from R01:4, when mama puts it on her), a cream dress
//   mama    an apron, a bun;   granny  white hair in a bun, glasses, a lavender shawl, a frilled cap
//   hunter  a green coat and hat with a feather, a beard;   wolf  kind: 'wolf' (a snout plate, pointed ears, a tail,
//           paws); granny's nightcap and nightgown are cards on him that the tale shows when he puts them on
// Everything is a function of options so it can move to a shared cast library. The model faces +z, feet at y = 0;
// figure units: about 2 tall at scale 1 (opts.height scales the group).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;
export const INKS = { eye: '#2b1a12', white: '#fffaf0', mouth: '#8c2f28', tongue: '#f0918a', cheek: '#f3a493', skin: '#f6d2b4', skinDeep: '#e8b898', line: '#5a3a28' };

/** Expressions: eyes card + mouth plate (+ the plate on a loud syllable). */
export const HUMAN_FACES = {
  happy: { eyes: 'dot', mouth: 'smile', talk: 'grin' },
  joy: { eyes: 'arc', mouth: 'grin', talk: 'grin' },
  curious: { eyes: 'big', mouth: 'o', talk: 'open' },
  surprised: { eyes: 'wide', mouth: 'wow', talk: 'wow' },
  scared: { eyes: 'fear', mouth: 'wavy', talk: 'cry' },
  sad: { eyes: 'sad', mouth: 'frown', talk: 'open' },
  kind: { eyes: 'arc', mouth: 'smile', talk: 'open' },
  worry: { eyes: 'worry', mouth: 'flat', talk: 'open' },
  sleep: { eyes: 'shut', mouth: 'flat', talk: 'o' },
};
export const WOLF_FACES = {
  normal: { eyes: 'dot', mouth: 'smirk', talk: 'open' },
  sly: { eyes: 'sly', mouth: 'smirk', talk: 'open' },
  lick: { eyes: 'sly', mouth: 'tongue', talk: 'tongue' },
  grin: { eyes: 'arc', mouth: 'grin', talk: 'grin' },
  roar: { eyes: 'wide', mouth: 'roar', talk: 'roar' },
  scared: { eyes: 'fear', mouth: 'wavy', talk: 'cry' },
  sleep: { eyes: 'shut', mouth: 'smirk', talk: 'o' },
  surprised: { eyes: 'wide', mouth: 'wow', talk: 'wow' },
};

export function buildFigure(H, o = {}) {
  const wolf = o.kind === 'wolf';
  const C = { skin: INKS.skin, dress: '#e9dcc0', dressDeep: '#cdbd9c', sleeve: null, legs: '#f2ece0', shoes: '#6a3e2a', hair: '#7a4a2a', hairDeep: '#5e3620', apron: null, ...o.colors };
  C.sleeve ||= C.dress;
  const name = o.name || (wolf ? 'wolf' : 'figure');
  const K = actorKit(H, { T: 0.03, ppu: 240, edge: 0.012, edgeColor: P2.shade(C.dress, 0.12), depth: 0.3, shade: '#4a3020' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.55, 0, `${name} tilt`);
  const Y = (y) => y - 0.55;
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.18, blurPx: 7 }); };
  const HEAD = o.head ?? 1;                        // head size factor (a child's head is bigger)
  const SH = o.shoulder ?? 1.18, HIP = 0.56;       // shoulder height, hip height (figure units)

  // ---- legs: on hip pivots (they swing when the figure walks) ---------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, HIP + 0.02);
    c.fillStyle = ink(wolf ? C.fur : C.legs); ribbon(c, [[0, 0], [0, -0.28], [0, -0.5]], 0.11, 0.09);
    c.fillStyle = ink(wolf ? C.furDeep : C.shoes); D2.ell(c, 0.03, -0.53, 0.09, 0.055);
    c.translate(0, -HIP - 0.02);
  }, 0.24, HIP + 0.1, `${name} leg`, { layer: { depth: 0.6 }, soft: 0.12 });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.1, HIP, -0.01, `${name} leg ${sd}`); K.card(legPiece, { parent: p, y: -HIP - 0.02, ry: sd * rad(18), name: `${name} leg ${sd}`, back: flat(wolf ? C.furDeep : C.shoes, 0.02) }); return p; });

  // ---- the body: a frontal card (dress / coat / fur) and its profile behind it (a T) ---------------------------------------
  const BODY = sym([[0, SH + 0.04], [0.15, SH + 0.03], [0.21, SH - 0.06], [0.25, SH - 0.3], [0.32, 0.62], [0.36, 0.46], [0.3, 0.42], [0, 0.42]]);
  const bodyFront = K.piece((c, ink) => {
    c.translate(0, -0.4);
    c.fillStyle = ink(wolf ? C.fur : C.dress); blob(c, BODY);
    if (wolf) { c.fillStyle = ink(C.belly); blob(c, sym([[0, SH - 0.06], [0.11, SH - 0.12], [0.17, 0.8], [0.14, 0.52], [0, 0.48]])); }
    if (C.apron) { c.fillStyle = ink(C.apron); blob(c, sym([[0, 0.98], [0.13, 0.96], [0.2, 0.62], [0.22, 0.46], [0, 0.44]])); c.fillStyle = ink(P2.shade(C.apron, -0.08), 'print'); D2.rect(c, -0.06, 0.66, 0.12, 0.08, 0.02); }
    if (C.belt) { c.fillStyle = ink(C.belt); D2.rect(c, -0.27, 0.66, 0.54, 0.06, 0.01); c.fillStyle = ink('#d8b45a', 'print'); D2.rect(c, -0.04, 0.66, 0.08, 0.06, 0.01); }
    if (C.buttons) { c.fillStyle = ink(C.buttons, 'print'); for (const y of [0.98, 0.86, 0.76]) D2.ell(c, 0, y, 0.022, 0.022); }
    if (C.collar) { c.fillStyle = ink(C.collar); blob(c, sym([[0, SH - 0.02], [0.1, SH + 0.02], [0.18, SH - 0.06], [0.08, SH - 0.12], [0, SH - 0.1]])); }
    c.translate(0, 0.4);
  }, 0.8, SH + 0.1 - 0.4, `${name} body`, { layer: { depth: 1.0 } });
  K.card(bodyFront, { y: Y(0.4), z: 0.06, parent: tilt, name: `${name} body`, back: flat(wolf ? C.furDeep : C.dressDeep) });
  const SIDE = [[0.12, 0.42], [0.12, SH - 0.02], [0.04, SH + 0.06], [-0.1, SH + 0.04], [-0.16, SH - 0.2], [-0.2, 0.6], [-0.24, 0.42]];
  const bodySide = K.card([SIDE.map(([x, y]) => [x, y - 0.4]), flat(P2.shade(wolf ? C.fur : C.dress, -0.05))], { y: Y(0.4), z: 0.06 - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });
  // optional over-cards the tale shows and hides (the red cape; granny's nightgown on the wolf)
  const extras = {};
  if (o.cape) {
    const cape = K.piece((c, ink) => { c.translate(0, -0.4); c.fillStyle = ink(o.cape); blob(c, sym([[0, SH + 0.06], [0.22, SH + 0.02], [0.33, SH - 0.3], [0.4, 0.5], [0.34, 0.44], [0, 0.46]])); c.translate(0, 0.4); }, 0.9, SH + 0.1 - 0.4, `${name} cape`, { layer: { depth: 0.8 } });
    extras.cape = K.card(cape, { y: Y(0.4), z: 0.06 - 0.22, parent: tilt, name: `${name} cape`, back: flat(P2.shade(o.cape, -0.1)) });
  }
  if (o.gown) {
    const gown = K.piece((c, ink) => {
      c.translate(0, -0.4);
      c.fillStyle = ink(o.gown); blob(c, sym([[0, SH + 0.06], [0.17, SH + 0.04], [0.24, SH - 0.08], [0.3, SH - 0.32], [0.38, 0.6], [0.42, 0.42], [0, 0.4]]));
      c.fillStyle = ink(P2.shade(o.gown, 0.12), 'print'); for (let i = 0; i < 9; i++) D2.ell(c, -0.3 + (i % 3) * 0.3 + (Math.floor(i / 3) % 2) * 0.15, 0.55 + Math.floor(i / 3) * 0.22, 0.03, 0.03);
      c.fillStyle = ink('#fbf3e6'); blob(c, sym([[0, SH - 0.02], [0.12, SH + 0.03], [0.2, SH - 0.06], [0.1, SH - 0.13], [0, SH - 0.1]]));
      c.translate(0, 0.4);
    }, 0.9, SH + 0.12 - 0.4, `${name} gown`, { layer: { depth: 0.9 } });
    extras.gown = K.card(gown, { y: Y(0.4), z: 0.06 + T + GAP * 2, parent: tilt, name: `${name} gown`, back: flat(P2.shade(o.gown, -0.1)) });
  }

  // ---- arms: on shoulder pivots beside the body; a hand frame for props --------------------------------------------------
  const ARM = 0.5;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, ARM + 0.05);
    c.fillStyle = ink(wolf ? C.fur : C.sleeve); ribbon(c, [[0, 0], [0.01, -0.22], [0, -ARM + 0.06]], 0.13, 0.1);
    c.fillStyle = ink(wolf ? C.belly : C.skin); D2.ell(c, 0, -ARM + 0.02, 0.065, 0.07);
    c.translate(0, -ARM - 0.05);
  }, 0.22, ARM + 0.15, `${name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.24, Y(SH - 0.06), 0.06 + T + GAP + 0.02, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -ARM - 0.05, ry: sd * rad(28), name: `${name} arm ${sd}`, back: flat(P2.shade(wolf ? C.fur : C.sleeve, -0.1), 0.02) }); return p; });
  const hands = arms.map((p, i) => pivot(p, 0, -ARM + 0.02, 0.04, `${name} hand ${i}`));

  // ---- the tail (the wolf) ---------------------------------------------------------------------------------------------------
  let tailP = null;
  if (wolf) {
    tailP = pivot(tilt, 0.04, Y(0.62), -0.2, `${name} tail`);
    const tp = K.piece((c, ink) => {
      c.fillStyle = ink(C.fur); blob(c, [[0, 0.05], [-0.25, 0.0], [-0.55, 0.06], [-0.8, 0.22], [-0.86, 0.38], [-0.7, 0.4], [-0.45, 0.3], [-0.2, 0.2], [0, 0.16]]);
      c.fillStyle = ink(C.belly); blob(c, [[-0.62, 0.16], [-0.8, 0.24], [-0.86, 0.38], [-0.72, 0.38], [-0.62, 0.3]]);
    }, 0.95, 0.46, `${name} tail`, { layer: { depth: 0.7 } });
    K.card(tp, { ry: PROFILE, parent: tailP, name: `${name} tail` });
  }

  // ---- the head --------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(SH + 0.02), 0.04, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  head.scale.setScalar(HEAD);
  const R0 = 0.3, CY = 0.31, ZF = 0.12;          // face radius, face centre (head y), the face card's plane
  const FACE = wolf ? sym([[0, 0.62], [0.18, 0.6], [0.3, 0.5], [0.33, 0.32], [0.28, 0.12], [0.16, 0.02], [0, -0.01]]) : sym([[0, 0.61], [0.2, 0.58], [0.3, 0.47], [0.31, 0.3], [0.27, 0.13], [0.15, 0.03], [0, 0.01]]);
  const EY = wolf ? 0.39 : 0.32, EX = wolf ? 0.13 : 0.12;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EY, hi = (r, dx = -0.012, dy = 0.016) => { c.fillStyle = ink(INKS.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl, w = 0.02, col = wolf ? '#3e3a40' : C.hairDeep) => line(c, ink, col, w, [[x - sx * 0.055, y + lift + tl * 0.03], [x + sx * 0.055, y + lift - tl * 0.03]], false);
    if (kind === 'arc') { line(c, ink, INKS.eye, 0.022, [[x - 0.045, y - 0.012], [x, y + 0.04], [x + 0.045, y - 0.012]]); return; }
    if (kind === 'shut') { line(c, ink, INKS.eye, 0.02, [[x - 0.045, y + 0.01], [x, y - 0.025], [x + 0.045, y + 0.01]]); return; }
    if (kind === 'wide' || kind === 'fear') {
      c.fillStyle = ink(INKS.white); D2.ell(c, x, y, 0.056, 0.062);
      c.fillStyle = ink(wolf ? '#e0b030' : INKS.eye, 'print'); D2.ell(c, x, y, 0.03, 0.034); c.fillStyle = ink(INKS.eye, 'print'); D2.ell(c, x, y, 0.016, 0.02); hi(0.01, -0.008, 0.016);
      brow(kind === 'wide' ? 0.1 : 0.088, kind === 'wide' ? -0.3 : 1.1); return;
    }
    if (kind === 'sly') {
      c.fillStyle = ink(wolf ? '#e8b838' : INKS.white); D2.ell(c, x, y, 0.05, 0.04); c.fillStyle = ink(INKS.eye, 'print'); D2.ell(c, x + 0.012, y - 0.004, 0.02, 0.026);
      line(c, ink, wolf ? '#3e3a40' : INKS.eye, 0.024, [[x - 0.06, y + 0.03], [x + 0.06, y + 0.012 - sx * 0.0]], false); brow(0.07, -0.7, 0.024); return;
    }
    const r = kind === 'big' ? 0.046 : 0.04;
    if (wolf) { c.fillStyle = ink('#e8b838'); D2.ell(c, x, y, r * 1.2, r * 1.3); }
    c.fillStyle = ink(INKS.eye, 'print'); D2.ell(c, x, y, r * (wolf ? 0.6 : 0.85), r * (wolf ? 0.8 : 1.05)); hi(kind === 'big' ? 0.016 : 0.013);
    if (kind === 'big') brow(0.085, -0.2);
    if (kind === 'sad' || kind === 'worry') brow(0.075, 1.2);
  };
  const EYES = ['dot', 'big', 'wide', 'fear', 'sad', 'worry', 'arc', 'shut', 'sly'];
  const used = new Set(Object.values(wolf ? WOLF_FACES : HUMAN_FACES).map((f) => f.eyes));
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(wolf ? C.fur : C.skin); blob(c, FACE);
    if (wolf) {
      c.fillStyle = ink(C.belly); blob(c, sym([[0, 0.33], [0.12, 0.3], [0.2, 0.18], [0.14, 0.05], [0, 0.0]]));
      c.fillStyle = ink(C.furDeep); blob(c, sym([[0, 0.62], [0.08, 0.6], [0.06, 0.5], [0, 0.47]]));
    } else {
      c.fillStyle = ink(INKS.cheek); D2.ell(c, -0.19, 0.22, 0.05, 0.035); D2.ell(c, 0.19, 0.22, 0.05, 0.035);
      c.fillStyle = ink(INKS.skinDeep, 'print'); D2.ell(c, 0, 0.25, 0.022, 0.016);
      if (o.fringe !== false) { c.fillStyle = ink(C.hair); blob(c, [[-0.3, 0.42], [-0.26, 0.54], [-0.12, 0.62], [0.06, 0.63], [0.22, 0.57], [0.3, 0.44], [0.2, 0.47], [0.08, 0.5], [-0.06, 0.47], [-0.18, 0.5]]); }
      if (o.glasses) { c.strokeStyle = ink('#7a5a3a', 'print'); c.lineWidth = 0.014; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * EX, EY, 0.07, 0.06, 0, 0, 7); c.stroke(); } line(c, ink, '#7a5a3a', 0.012, [[-0.05, EY + 0.01], [0.05, EY + 0.01]], false); }
      if (o.beard) { c.fillStyle = ink(o.beard); blob(c, [[-0.3, 0.26], [-0.26, 0.1], [-0.14, -0.02], [0, -0.05], [0.14, -0.02], [0.26, 0.1], [0.3, 0.26], [0.2, 0.2], [0.08, 0.17], [-0.08, 0.17], [-0.2, 0.2]]); }
    }
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
  }, 0.72, 0.68, `${name} face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(EYES.filter((e) => used.has(e)), facePiece, { parent: head, z: ZF, y: 0, name: `${name} face`, back: flat(wolf ? C.furDeep : C.hair, 0.03) });
  // the skull's profile behind the face (a T): the head reads from the side too
  const skull = K.card([[[0.0, 0.04], [0.0, 0.6], [-0.14, 0.62], [-0.28, 0.52], [-0.32, 0.32], [-0.26, 0.12], [-0.12, 0.03]], flat(wolf ? P2.shade(C.fur, -0.04) : C.hair, 0.03)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(9500 + name.length, bodySide, skull);
  // the mouth: a small plate in front of the face (a snout on the wolf), one per mouth shape
  const MOUTHS = wolf ? ['smirk', 'open', 'tongue', 'grin', 'roar', 'wavy', 'cry', 'o', 'wow'] : ['smile', 'grin', 'o', 'open', 'wow', 'wavy', 'cry', 'frown', 'flat'];
  const MY = wolf ? 0.11 : 0.16;
  const mouthPiece = (m) => K.piece((c, ink) => {
    const W = wolf ? 0.2 : 0.11;
    if (wolf) { c.fillStyle = ink(C.belly); blob(c, sym([[0, 0.24], [0.11, 0.22], [0.17, 0.12], [0.15, 0.02], [0, -0.02]])); }
    else { c.fillStyle = ink(C.skin); D2.ell(c, 0, MY, W, 0.07); }
    const my = MY, col = INKS.eye;
    if (m === 'smile') line(c, ink, col, 0.018, [[-0.045, my + 0.012], [0, my - 0.025], [0.045, my + 0.012]]);
    else if (m === 'smirk') line(c, ink, col, 0.02, [[-0.08, my + 0.0], [0.0, my - 0.03], [0.09, my + 0.03]]);
    else if (m === 'flat') line(c, ink, col, 0.016, [[-0.035, my], [0.035, my]], false);
    else if (m === 'frown') line(c, ink, col, 0.018, [[-0.04, my - 0.016], [0, my + 0.01], [0.04, my - 0.016]]);
    else if (m === 'wavy') line(c, ink, col, 0.016, [[-0.05, my - 0.006], [-0.025, my + 0.01], [0, my - 0.008], [0.025, my + 0.01], [0.05, my - 0.006]], false);
    else if (m === 'o') { c.fillStyle = ink(INKS.mouth, 'print'); D2.ell(c, 0, my - 0.005, 0.018, 0.022); }
    else {
      const w = { grin: wolf ? 0.1 : 0.055, open: wolf ? 0.07 : 0.04, wow: 0.04, cry: 0.05, tongue: 0.08, roar: 0.11 }[m] || 0.05, top = my + 0.012, bot = my - (m === 'roar' ? 0.1 : m === 'wow' ? 0.06 : 0.045);
      c.fillStyle = ink(INKS.mouth);
      if (m === 'grin' || m === 'roar') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); }
      else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.004);
      if (wolf && (m === 'grin' || m === 'roar')) { c.fillStyle = ink(INKS.white, 'print'); for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * w * 0.75, top); c.lineTo(sx * w * 0.55, top - 0.04); c.lineTo(sx * w * 0.35, top); c.closePath(); c.fill(); } }
      if (m !== 'cry') { c.fillStyle = ink(INKS.tongue, 'print'); D2.ell(c, 0, bot + 0.014, w * 0.5, 0.014); }
      if (m === 'tongue') { c.fillStyle = ink(INKS.tongue); D2.ell(c, w * 0.4, bot - 0.01, 0.035, 0.04); }
    }
    if (wolf) { c.fillStyle = ink('#2a2228'); D2.ell(c, 0, 0.2, 0.05, 0.035); }
  }, wolf ? 0.42 : 0.26, wolf ? 0.3 : 0.26, `${name} mouth ${m}`, { layer: { depth: 0.7 }, soft: 0.1 });
  const mouth = K.faces(MOUTHS, mouthPiece, { parent: head, z: ZF + (wolf ? 0.12 : 0.025), y: wolf ? 0.04 : 0.0, name: `${name} mouth`, back: flat(wolf ? C.belly : C.skin, 0.02) });
  if (wolf) K.card([[[0, 0.06], [0.11, 0.08], [0.11, 0.24], [0, 0.26]], flat(C.fur, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, ry: PROFILE, name: `${name} snout fin`, rim: 0.006 });

  // ---- hair, hood, hats: cards behind or above the head ------------------------------------------------------------------------
  const hairBack = !wolf && K.card([sym([[0, 0.7], [0.24, 0.66], [0.36, 0.5], [0.38, 0.26], [0.34, o.longHair ? -0.04 : 0.1], [0.2, o.longHair ? -0.06 : 0.08], [0, 0.08]]), flat(C.hair, 0.05)], { parent: head, z: ZF - 0.1, name: `${name} hair`, back: flat(C.hairDeep, 0.03) });
  if (o.bun) K.card([sym([[0, 0.92], [0.1, 0.9], [0.14, 0.8], [0.1, 0.7], [0, 0.68]]), flat(C.hair, 0.05)], { parent: head, z: ZF - 0.12, name: `${name} bun`, back: flat(C.hairDeep, 0.03) });
  if (o.hood) {
    const hp = K.piece((c, ink) => { c.fillStyle = ink(o.hood); blob(c, sym([[0, 0.78], [0.26, 0.74], [0.4, 0.56], [0.43, 0.3], [0.4, 0.06], [0.3, -0.04], [0, -0.02]])); c.fillStyle = ink(P2.shade(o.hood, -0.18), 'print'); blob(c, sym([[0, 0.69], [0.22, 0.65], [0.33, 0.5], [0.35, 0.3], [0.31, 0.1], [0, 0.08]])); }, 0.9, 0.84, `${name} hood`, { layer: { depth: 0.8 } });
    extras.hood = K.card(hp, { parent: head, z: ZF - 0.07, name: `${name} hood`, back: flat(P2.shade(o.hood, -0.08)) });
    extras.hoodRim = K.card([[[-0.36, 0.5], [-0.24, 0.7], [0, 0.78], [0.24, 0.7], [0.36, 0.5], [0.3, 0.52], [0.2, 0.64], [0, 0.69], [-0.2, 0.64], [-0.3, 0.52]], flat(o.hood, 0.04)], { parent: head, z: ZF + 0.02, name: `${name} hood rim`, back: flat(P2.shade(o.hood, -0.1)), rim: 0.006 });
    extras.bow = K.card([[[-0.08, 0.02], [0.08, 0.02], [0.05, -0.06], [0, -0.03], [-0.05, -0.06]], flat(o.hood, 0.04)], { parent: head, z: ZF + 0.03, y: 0.0, name: `${name} hood bow`, rim: 0.006 });
  }
  if (o.hat === 'hunter') {
    K.card([[[-0.42, 0.6], [-0.3, 0.66], [-0.22, 0.86], [0, 0.94], [0.22, 0.86], [0.3, 0.66], [0.42, 0.6], [0.3, 0.56], [-0.3, 0.56]], (P) => { flat('#4e6e3a', 0.05)(P); P.layer((c) => D2.rect(c, -0.24, 0.62, 0.48, 0.06, 0.01), '#7a4e2a', { depth: 0.6 }); }], { parent: head, z: ZF + 0.005, name: `${name} hat`, back: flat('#3e5a2e', 0.03) });
    K.card([[[0.18, 0.66], [0.3, 0.9], [0.38, 1.02], [0.33, 0.84], [0.24, 0.66]], flat('#c24a3a', 0.04)], { parent: head, z: ZF - 0.03, name: `${name} feather`, rim: 0.005 });
  }
  if (o.cap) {   // granny's frilled cap (the wolf wears one from R06:6)
    const cp = K.piece((c, ink) => { c.fillStyle = ink('#fbf5ea'); blob(c, sym([[0, 0.84], [0.22, 0.82], [0.36, 0.72], [0.42, 0.56], [0.36, 0.5], [0, 0.6]])); c.fillStyle = ink('#f2c6cc', 'print'); for (let i = -3; i <= 3; i++) D2.ell(c, i * 0.1, 0.56 + 0.03 * Math.cos(i), 0.04, 0.03); }, 0.9, 0.9, `${name} cap`, { layer: { depth: 0.8 } });
    extras.cap = K.card(cp, { parent: head, z: ZF + 0.03, y: wolf ? 0.04 : 0, name: `${name} cap`, back: flat('#efe6d6') });
  }
  let ears = [];
  if (wolf) {
    const ep = K.piece((c, ink) => { c.fillStyle = ink(C.fur); blob(c, [[-0.11, 0], [-0.06, 0.12], [0, 0.26], [0.07, 0.12], [0.11, 0]], 0.6); c.fillStyle = ink(C.inner); blob(c, [[-0.05, 0.02], [0, 0.17], [0.05, 0.02]], 0.6); }, 0.26, 0.3, `${name} ear`, { layer: { depth: 0.7 } });
    ears = [-1, 1].map((sd) => { const p = pivot(head, sd * 0.2, 0.55, ZF - 0.06, `${name} ear ${sd}`); p.rotation.set(0, sd * rad(14), -sd * rad(16)); K.card(ep, { parent: p, name: `${name} ear ${sd}`, back: flat(C.furDeep, 0.03) }); return p; });
  }

  const F = wolf ? WOLF_FACES : HUMAN_FACES;
  const fig = {
    group: g, hop, tilt, neck, head, arms, hands, legs, tail: tailP, ears, face, mouth, extras, expr: null, faces: F,
    /** The expression by name; open = the mouth on a loud syllable. */
    setFace(n, open = false) { const f = F[n] || F[Object.keys(F)[0]]; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); fig.expr = n; },
    /** Show or hide an over-card: cape / hood / gown / cap (hood also hides the hair behind). */
    wear(part, on) {
      if (part === 'hood') { for (const k of ['hood', 'hoodRim', 'bow', 'cape']) if (extras[k]) extras[k].visible = on; if (hairBack) hairBack.visible = !on; return; }
      if (extras[part]) extras[part].visible = on;
    },
    /**
     * Pose. p: y (hop), lean (deg forward), sway, headYaw / headPitch (+ down) / headRoll, armL / armR [swing (deg, +
     * forward and up), out (deg away from the body)], step (-1..1 the legs apart), tail (deg wag), lie (deg: the whole
     * figure tipped back, lying in bed).
     */
    pose(p = {}) {
      hop.position.set(p.dx ?? 0, p.y ?? 0, p.dz ?? 0);
      hop.rotation.set(-rad(p.lie ?? 0), 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(8 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const s = p.step ?? 0; legs[0].rotation.x = rad(28 * s); legs[1].rotation.x = -rad(28 * s);
      if (tailP) tailP.rotation.set(-rad(p.tailUp ?? 10), rad(40 + (p.tail ?? 0)), 0);
    },
    /** World position of a point in the head's frame. */
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  g.scale.setScalar((o.height ?? 2) / 2);
  fig.setFace(Object.keys(F)[0]); fig.pose({});
  if (o.hood) fig.wear('hood', o.hoodOn !== false);
  if (o.gown) fig.wear('gown', false);
  if (o.cap && wolf) fig.wear('cap', false);
  return fig;
}

export const CAST = {
  hood: { name: 'hood', height: 1.7, head: 1.18, shoulder: 1.1, hood: '#d8433a', cape: '#cf3d35', colors: { dress: '#f1e3c4', dressDeep: '#d9c6a0', sleeve: '#f6ecd6', apron: '#fbf6ea', legs: '#fbf3e4', shoes: '#7a3a2a', hair: '#8a5530', hairDeep: '#6a3c20' } },
  mama: { name: 'mama', height: 2.3, bun: true, colors: { dress: '#7f9fc4', dressDeep: '#5f7fa6', apron: '#fbf3e2', legs: '#e9dcc8', shoes: '#5a3a2a', hair: '#7a4a2a', hairDeep: '#5a3420' } },
  granny: { name: 'granny', height: 2.05, bun: true, glasses: true, cap: true, colors: { dress: '#a993c4', dressDeep: '#8c76a8', collar: '#fbf3ea', legs: '#e9dcc8', shoes: '#6a4a3a', hair: '#e8e4e0', hairDeep: '#c4bcb6' } },
  hunter: { name: 'hunter', height: 2.45, hat: 'hunter', beard: '#7a4a2a', colors: { dress: '#6c8a4c', dressDeep: '#4e6c36', belt: '#6a3e22', buttons: '#d8b45a', legs: '#7a5a3a', shoes: '#4a2e1e', hair: '#7a4a2a', hairDeep: '#5a3420' } },
  wolf: { name: 'wolf', kind: 'wolf', height: 2.55, gown: '#c9b4dc', cap: true, colors: { fur: '#8e96a4', furDeep: '#6e7684', belly: '#e6e0d6', inner: '#d8a8a0', dress: '#8e96a4', dressDeep: '#6e7684' } },
};
