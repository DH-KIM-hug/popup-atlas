// 구름 공장 / the cast: paper models built in code (no generated images), each one function with options so it can
// move into a shared cast library later.
//   buildKid(H, o)    one child, parameterised: 다현 (누나, pigtails, a dress), 이현 (오빠, short hair, shorts), 은우
//                     (아기, a curl, a romper, toy-small). A frontal body card with its profile right behind it (a T),
//                     legs and arms on pivots, a head on a neck pivot: a FACE card (replacement, one per expression),
//                     a mouth plate on a stand-off (replacement: closed / open on the clip envelope), the hair behind,
//                     the skull's profile behind the face (a T).
//   buildDog(H, o)    꿀떡이: a honey puppy. A profile body with a cream chest card across it (a T), four legs on pivots,
//                     a wagging tail, a head on a neck pivot with replacement faces and two floppy ears.
//   buildCloud(H, o)  any cloud: white or dark, a puff or a shape (rabbit, whale, puppy, fish, car); a front plate, a
//                     back plate a shade deeper behind it and a profile fin across (it reads from the side too); with
//                     `faces` it carries replacement face cards (the baby dark cloud).
// Every model faces +z; y = 0 is its feet (a cloud's: its belly).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
const fill = (col, k = 0.05, sh = '#4a2a1a') => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade(sh, { alpha: 0.18, blurPx: 7 }); };

// ---- eyes and mouths shared by the children ------------------------------------------------------------------------------
/** Expressions: eyes on the face card + the mouth plate; `talk` = the plate on a loud syllable. */
export const KID_FACES = {
  happy:   { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  joy:     { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
  wow:     { eyes: 'wide',  mouth: 'o',     talk: 'wow' },
  curious: { eyes: 'big',   mouth: 'small', talk: 'open' },
  scared:  { eyes: 'fear',  mouth: 'wavy',  talk: 'cry' },
  sleep:   { eyes: 'shut',  mouth: 'small', talk: 'small' },
};
const EYE_KINDS = ['dot', 'arc', 'wide', 'big', 'fear', 'shut'];
const MOUTHS = { smile: 0, small: 0, wavy: 0, o: 0.01, open: 0.03, grin: 0.035, wow: 0.045, cry: 0.03 };

function drawEye(c, ink, kind, x, y, s, browCol) {
  const hi = (r, dx = -0.02, dy = 0.022) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx * s, y + dy * s, r * s, r * s); };
  const brow = (lift, tilt, sx) => line(c, ink, browCol, 0.026 * s, [[x - sx * 0.06 * s, y + (lift + tilt * 0.03) * s], [x + sx * 0.06 * s, y + (lift - tilt * 0.03) * s]], false);
  const sx = x < 0 ? -1 : 1;
  if (kind === 'arc') { line(c, ink, INK.eye, 0.028 * s, [[x - 0.06 * s, y - 0.015 * s], [x, y + 0.06 * s], [x + 0.06 * s, y - 0.015 * s]]); return; }
  if (kind === 'shut') { line(c, ink, INK.eye, 0.026 * s, [[x - 0.06 * s, y + 0.01 * s], [x, y - 0.035 * s], [x + 0.06 * s, y + 0.01 * s]]); return; }
  if (kind === 'wide' || kind === 'fear') {
    c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.07 * s, 0.078 * s);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y + (kind === 'fear' ? 0.01 : 0) * s, 0.036 * s, 0.04 * s); hi(0.012, -0.012, 0.024);
    brow(kind === 'wide' ? 0.13 : 0.115, kind === 'wide' ? -0.3 : 1.2, sx); return;
  }
  const r = kind === 'big' ? 0.058 : 0.05;
  c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.9 * s, r * 1.08 * s); hi(0.017);
  if (kind === 'big') brow(0.115, -0.25, sx);
}

/**
 * One child. o: { name, scale (1 = 2.0 units tall), skin, hair, style: 'pigtails' | 'short' | 'curl', top, topDeep,
 * collar, bottom (shorts / tights colour), shoe, dress (a skirt instead of shorts), romper (a round baby suit), bobble }.
 */
export function buildKid(H, o = {}) {
  const O = { name: 'kid', scale: 1, skin: INK.skin, hair: INK.nunaHair, style: 'short', top: INK.oppaTop, topDeep: INK.oppaDeep, collar: INK.cream, bottom: INK.oppaPants, shoe: INK.oppaShoe, dress: false, romper: false, bobble: INK.nunaTop, ...o };
  const K = actorKit(H, { T: 0.034, ppu: 240, edge: 0.012, edgeColor: P2.shade(O.top, 0.22), depth: 0.3, shade: '#4a2a1a' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = O.name;
  const root = pivot(g, 0, 0, 0, `${O.name} scale`); root.scale.setScalar(O.scale);
  const hop = pivot(root, 0, 0, 0, `${O.name} hop`), tilt = pivot(hop, 0, 0.5, 0, `${O.name} tilt`);
  const Y = (y) => y - 0.5;
  const ZB = 0.06;
  // ---- legs: on hip pivots, under the body ---------------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 0.56);
    c.fillStyle = ink(O.romper || O.dress ? O.bottom : O.skin); ribbon(c, [[0, 0], [0, -0.22], [0, -0.44]], 0.13, 0.115);
    if (!O.dress && !O.romper) { c.fillStyle = ink(O.bottom); D2.rect(c, -0.085, -0.17, 0.17, 0.2, 0.03); }
    c.fillStyle = ink(O.shoe); D2.ell(c, 0.02, -0.5, 0.1, 0.07);
    c.fillStyle = ink(P2.shade(O.shoe, 0.2), 'print'); D2.ell(c, -0.01, -0.47, 0.04, 0.02);
    c.translate(0, -0.56);
  }, 0.3, 0.62, `${O.name} leg`, { layer: { depth: 0.6 }, soft: 0.12 });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.11, 0.56, ZB - 0.02, `${O.name} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.56, name: `${O.name} leg ${sd}`, back: fill(P2.shade(O.skin, -0.06)) }); return p; });
  // ---- the body: a frontal card and its profile behind (a T) ---------------------------------------------------------
  const bodyFront = K.piece((c, ink) => {
    if (O.dress) { c.fillStyle = ink(O.top); blob(c, sym([[0, 0.78], [0.17, 0.77], [0.25, 0.68], [0.26, 0.5], [0.31, 0.22], [0.38, 0.02], [0.2, -0.02], [0, -0.02]])); }
    else if (O.romper) { c.fillStyle = ink(O.top); blob(c, sym([[0, 0.76], [0.18, 0.74], [0.27, 0.6], [0.31, 0.36], [0.27, 0.12], [0.16, 0.0], [0, -0.01]])); }
    else { c.fillStyle = ink(O.bottom); blob(c, sym([[0, 0.3], [0.27, 0.3], [0.28, 0.05], [0.2, 0.0], [0, 0.02]])); c.fillStyle = ink(O.top); blob(c, sym([[0, 0.78], [0.17, 0.77], [0.26, 0.68], [0.28, 0.45], [0.27, 0.24], [0, 0.22]])); }
    c.fillStyle = ink(O.collar); blob(c, sym([[0, 0.79], [0.13, 0.785], [0.17, 0.72], [0.09, 0.66], [0, 0.69]]));
    c.fillStyle = ink(P2.shade(O.top, -0.14), 'print'); for (const y of [0.56, 0.44]) D2.ell(c, 0, y, 0.025, 0.025);
    if (O.dress) { c.fillStyle = ink(P2.shade(O.top, 0.16)); blob(c, sym([[0, 0.14], [0.3, 0.12], [0.34, 0.03], [0, 0.03]])); }
    if (O.romper) { c.fillStyle = ink(P2.shade(O.top, 0.18)); blob(c, sym([[0, 0.5], [0.12, 0.48], [0.13, 0.3], [0, 0.28]])); }
  }, 0.84, 0.84, `${O.name} body`, { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: Y(0.5), z: ZB, parent: tilt, name: `${O.name} body`, back: fill(O.topDeep) });
  const SIDE = [[0.12, 0.0], [0.13, 0.4], [0.1, 0.72], [0.0, 0.85], [-0.11, 0.78], [-0.16, 0.5], [-0.15, 0.2], [-0.12, 0.0]].map(([x, y]) => [x - 0.125, y * 0.96]);   // behind the front card, never through it
  const bodySide = K.card([SIDE, fill(O.topDeep)], { y: Y(0.5), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${O.name} body side` });
  // ---- arms ----------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.46);
    c.fillStyle = ink(O.skin); ribbon(c, [[0, -0.12], [0.01, -0.28], [0, -0.38]], 0.1, 0.09); D2.ell(c, 0, -0.4, 0.065, 0.065);
    c.fillStyle = ink(O.top); ribbon(c, [[0, 0], [0.01, -0.12], [0, -0.2]], 0.15, 0.13);
    c.translate(0, -0.46);
  }, 0.24, 0.52, `${O.name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.3, Y(1.22), ZB + T + GAP + 0.02, `${O.name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.46, ry: sd * rad(28), name: `${O.name} arm ${sd}`, back: fill(O.topDeep) }); return p; });
  // ---- the head ------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(1.3), 0.03, `${O.name} neck`), head = pivot(neck, 0, 0, 0, `${O.name} head`);
  const ZF = 0.14, FY = 0.06;
  const FACE = sym([[0, 0.66], [0.2, 0.645], [0.33, 0.56], [0.375, 0.4], [0.35, 0.22], [0.25, 0.08], [0.12, 0.01], [0, 0.0]]);
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(O.skin); blob(c, FACE); D2.ell(c, -0.37, 0.33, 0.06, 0.08); D2.ell(c, 0.37, 0.33, 0.06, 0.08);   // the ears
    c.fillStyle = ink(O.hair);                                                                                           // the fringe
    if (O.style === 'curl') { blob(c, [[-0.22, 0.6], [-0.05, 0.69], [0.16, 0.66], [0.26, 0.58], [0.05, 0.6]]); }
    else if (O.style === 'short') blob(c, [[-0.36, 0.42], [-0.3, 0.6], [-0.1, 0.7], [0.15, 0.7], [0.33, 0.6], [0.37, 0.43], [0.24, 0.53], [0.1, 0.5], [-0.05, 0.54], [-0.2, 0.5]]);
    else blob(c, [[-0.37, 0.36], [-0.32, 0.6], [-0.1, 0.71], [0.15, 0.7], [0.33, 0.6], [0.38, 0.38], [0.28, 0.5], [0.0, 0.52], [-0.26, 0.5]]);
    c.fillStyle = ink(INK.cheek); D2.ell(c, -0.22, 0.2, 0.06, 0.045); D2.ell(c, 0.22, 0.2, 0.06, 0.045);
    drawEye(c, ink, kind, -0.14, 0.32, 1, P2.shade(O.hair, 0.1)); drawEye(c, ink, kind, 0.14, 0.32, 1, P2.shade(O.hair, 0.1));
    c.fillStyle = ink(INK.skinDeep, 'print'); D2.ell(c, 0, 0.24, 0.022, 0.016);                                          // the nose
    c.translate(0, -FY);
  }, 0.94, 0.86, `${O.name} face`, { layer: { depth: 0.8 } });
  const face = K.faces(EYE_KINDS, facePiece, { parent: head, z: ZF, y: -FY, name: `${O.name} face`, back: fill(O.hair) });
  // the hair behind the face (and the pigtails / the curl), and the skull's profile across it (a T)
  const hairBack = K.piece((c, ink) => {
    c.fillStyle = ink(O.hair); blob(c, sym([[0, 0.76], [0.24, 0.73], [0.38, 0.6], [0.42, 0.4], [0.38, 0.2], [0.26, 0.12], [0, 0.12]]));
    if (O.style === 'pigtails') { for (const sx of [-1, 1]) { blob(c, [[sx * 0.36, 0.5], [sx * 0.55, 0.52], [sx * 0.62, 0.36], [sx * 0.55, 0.2], [sx * 0.4, 0.28]]); } c.fillStyle = ink(O.bobble); D2.ell(c, -0.42, 0.47, 0.06, 0.06); D2.ell(c, 0.42, 0.47, 0.06, 0.06); }
    if (O.style === 'curl') { c.fillStyle = ink(O.hair); ribbon(c, [[0.0, 0.72], [0.05, 0.84], [-0.06, 0.9], [-0.1, 0.82]], 0.07, 0.04); }
  }, 1.3, 0.95, `${O.name} hair`, { layer: { depth: 0.8 } });
  const hair = K.card(hairBack, { parent: head, z: ZF - 0.13, y: -0.04, name: `${O.name} hair`, back: fill(O.hair) });
  const skull = K.card([[[0.16, 0.05], [0.18, 0.4], [0.1, 0.66], [-0.1, 0.72], [-0.27, 0.6], [-0.3, 0.36], [-0.2, 0.12], [0.0, 0.04]].map(([x, y]) => [x - 0.13, y * 0.95]), fill(O.hair)], { parent: head, z: ZF - 0.075, ry: PROFILE, name: `${O.name} skull` });
  slotted(9400 + Math.round(O.scale * 50), bodySide, skull, hair);
  const mouthPiece = (name) => K.piece((c, ink) => {
    const drop = MOUTHS[name], my = 0.06;
    c.fillStyle = ink(O.skin); D2.ell(c, 0, my - drop * 0.4, 0.085, 0.05 + drop * 0.6);
    if (name === 'smile') line(c, ink, INK.eye, 0.02, [[-0.05, my + 0.012], [0, my - 0.025], [0.05, my + 0.012]]);
    else if (name === 'small') line(c, ink, INK.eye, 0.02, [[-0.025, my], [0, my - 0.01], [0.025, my]]);
    else if (name === 'wavy') line(c, ink, INK.eye, 0.018, [[-0.055, my - 0.006], [-0.027, my + 0.01], [0, my - 0.008], [0.027, my + 0.01], [0.055, my - 0.006]], false);
    else {
      const w = { o: 0.024, open: 0.04, grin: 0.06, wow: 0.034, cry: 0.05 }[name], top = my + 0.014, bot = my - 0.02 - drop;
      c.fillStyle = ink(INK.mouth);
      if (name === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.015, -w, bot - 0.015, -w, top); c.closePath(); c.fill(); }
      else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.004);
      if (name !== 'o' && name !== 'cry') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.012, w * 0.55, 0.012); }
    }
  }, 0.22, 0.16, `${O.name} mouth`, { layer: { depth: 0.5 }, soft: 0.08 });
  const mouth = K.faces(Object.keys(MOUTHS), mouthPiece, { parent: head, z: ZF + 0.035, y: 0.1, name: `${O.name} mouth`, back: fill(O.skin) });
  for (const n of Object.keys(MOUTHS)) mouth.cards[n].position.y = 0.1 - MOUTHS[n] * 0.4;

  const kid = {
    group: g, root, hop, tilt, neck, head, arms, legs, face, mouth, expr: null, scale: O.scale,
    setFace(name, open = false) { const f = KID_FACES[name] || KID_FACES.happy; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); kid.expr = name; },
    /** p: y, lean, sway, headYaw, headPitch (+ down), headRoll, armL / armR: [swing, out] (deg), step (-1..1), hug (0..1: arms round) */
    pose(p = {}) {
      hop.position.set(0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.7, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-40, a[0])), 0, sd * rad(8 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0; legs[0].rotation.x = rad(26 * st); legs[1].rotation.x = -rad(26 * st);
    },
    headPoint(x = 0, y = 0.36, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  kid.setFace('happy'); kid.pose({});
  return kid;
}

// ---- the dog ---------------------------------------------------------------------------------------------------------------
export const DOG_FACES = { happy: 'happy', sniff: 'sniff', bark: 'bark', wow: 'wow', sleep: 'sleep', lick: 'lick' };
export function buildDog(H, o = {}) {
  const O = { name: '꿀떡이', scale: 1, coat: INK.dog, lit: INK.dogLit, deep: INK.dogDeep, cream: INK.dogCream, ear: INK.dogEar, ...o };
  const K = actorKit(H, { T: 0.03, ppu: 260, edge: 0.01, edgeColor: P2.shade(O.coat, 0.2), depth: 0.3, shade: '#4a2a14' });
  const T = K.T, g = new THREE.Group(); g.name = O.name;
  const root = pivot(g, 0, 0, 0, 'dog scale'); root.scale.setScalar(O.scale);
  const hop = pivot(root, 0, 0, 0, 'dog hop'), tilt = pivot(hop, 0, 0.45, 0, 'dog tilt');
  const Y = (y) => y - 0.45;
  // the body in profile (+x of the card = forward), a cream chest card across its front (a T)
  const BODY = [[-0.5, 0.42], [-0.42, 0.62], [-0.1, 0.68], [0.3, 0.7], [0.48, 0.62], [0.52, 0.42], [0.36, 0.3], [-0.05, 0.3], [-0.4, 0.32]];
  const body = K.card([BODY, (P) => { fill(O.coat)(P); P.layer((c) => blob(c, [[0.5, 0.42], [0.46, 0.6], [0.3, 0.55], [0.22, 0.4], [0.35, 0.32]]), O.cream, { depth: 0.7 }); P.layer((c) => { D2.ell(c, -0.2, 0.55, 0.12, 0.08); D2.ell(c, 0.05, 0.6, 0.09, 0.06); }, O.lit, { depth: 0.5 }); }], { parent: tilt, y: Y(0), ry: PROFILE, name: 'dog body' });
  const chest = K.card([sym([[0, 0.66], [0.14, 0.62], [0.17, 0.45], [0.12, 0.3], [0, 0.28]]), (P) => { fill(O.cream)(P); P.layer((c) => D2.rect(c, -0.16, 0.6, 0.32, 0.06, 0.02), INK.collar, { depth: 0.6 }); }], { parent: tilt, y: Y(0), z: 0.42, name: 'dog chest' });
  slotted(9501, body, chest);
  const legPiece = K.piece((c, ink) => { c.translate(0, 0.42); c.fillStyle = ink(O.coat); ribbon(c, [[0, 0], [0, -0.2], [0.02, -0.36]], 0.13, 0.11); c.fillStyle = ink(O.cream); D2.ell(c, 0.03, -0.38, 0.075, 0.05); c.translate(0, -0.42); }, 0.24, 0.46, 'dog leg', { layer: { depth: 0.6 }, soft: 0.12 });
  const legs = [[0.13, 0.33], [-0.13, 0.33], [0.13, -0.33], [-0.13, -0.33]].map(([x, z], i) => { const p = pivot(tilt, x, Y(0.42), z, `dog leg ${i}`); K.card(legPiece, { parent: p, y: -0.42, ry: PROFILE, name: `dog leg ${i}`, back: fill(O.deep) }); return p; });
  const tailP = pivot(tilt, 0, Y(0.62), -0.46, 'dog tail');
  K.card([[[0.0, -0.04], [-0.08, 0.1], [-0.16, 0.3], [-0.1, 0.38], [-0.02, 0.24], [0.06, 0.04]], fill(O.coat)], { parent: tailP, ry: PROFILE, name: 'dog tail' });
  // the head: a frontal face (replacement cards), the muzzle printed on it, floppy ears, its profile behind (a T)
  const neck = pivot(tilt, 0, Y(0.66), 0.42, 'dog neck'), head = pivot(neck, 0, 0, 0, 'dog head');
  const ZF = 0.12;
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(O.coat); blob(c, sym([[0, 0.56], [0.2, 0.54], [0.29, 0.42], [0.3, 0.26], [0.22, 0.1], [0.1, 0.04], [0, 0.03]]));
    c.fillStyle = ink(O.cream); blob(c, sym([[0, 0.3], [0.12, 0.28], [0.17, 0.16], [0.12, 0.05], [0, 0.03]]));
    c.fillStyle = ink(O.lit); D2.ell(c, 0, 0.47, 0.1, 0.05);
    const ey = 0.33, ex = 0.12;
    for (const sx of [-1, 1]) {
      const x = sx * ex;
      if (kind === 'sniff' || kind === 'sleep') line(c, ink, INK.eye, 0.024, [[x - 0.05, ey], [x, ey - 0.03], [x + 0.05, ey]]);
      else if (kind === 'happy' || kind === 'lick') line(c, ink, INK.eye, 0.024, [[x - 0.05, ey - 0.01], [x, ey + 0.04], [x + 0.05, ey - 0.01]]);
      else { c.fillStyle = ink(INK.eye, 'print'); const r = kind === 'wow' ? 0.05 : 0.042; D2.ell(c, x, ey, r * 0.9, r); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.015, ey + 0.015, 0.014, 0.014); }
    }
    c.fillStyle = ink(INK.dogNose); D2.ell(c, 0, 0.24, 0.055, 0.04);
    if (kind === 'bark' || kind === 'wow') { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, 0.12, kind === 'bark' ? 0.07 : 0.035, kind === 'bark' ? 0.06 : 0.035); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, 0.09, 0.04, 0.025); }
    else if (kind === 'lick') { line(c, ink, INK.eye, 0.018, [[-0.06, 0.17], [0, 0.14], [0.06, 0.17]]); c.fillStyle = ink(INK.tongue); D2.ell(c, 0.02, 0.1, 0.035, 0.05); }
    else line(c, ink, INK.eye, 0.018, [[-0.06, 0.17], [0, 0.14], [0.06, 0.17]]);
  }, 0.7, 0.62, `dog face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(Object.keys(DOG_FACES), facePiece, { parent: head, z: ZF, y: -0.05, name: 'dog face', back: fill(O.deep) });
  const skull = K.card([[[0.24, 0.12], [0.26, 0.26], [0.1, 0.5], [-0.12, 0.52], [-0.2, 0.3], [-0.1, 0.06]].map(([x, y]) => [x - 0.22, y]), fill(O.deep)], { parent: head, z: ZF - 0.05, y: -0.05, ry: PROFILE, name: 'dog skull' });
  slotted(9502, body, skull);
  const earPiece = K.piece((c, ink) => { c.fillStyle = ink(O.ear); blob(c, [[0, 0.3], [0.08, 0.28], [0.11, 0.12], [0.06, 0.0], [-0.04, 0.02], [-0.06, 0.18]]); }, 0.24, 0.32, 'dog ear', { layer: { depth: 0.6 }, soft: 0.1 });
  const ears = [-1, 1].map((sd) => { const p = pivot(head, sd * 0.27, 0.42, ZF - 0.03, `dog ear ${sd}`); K.card(earPiece, { parent: p, y: -0.3, x: sd * 0.03, rz: sd * rad(12), name: `dog ear ${sd}`, back: fill(P2.shade(O.ear, -0.1)) }); return p; });
  const dog = {
    group: g, root, hop, tilt, neck, head, legs, tail: tailP, ears, face, expr: null,
    setFace(name) { face.show(DOG_FACES[name] || 'happy'); dog.expr = name; },
    /** p: y, lean (deg nose down), headYaw, headPitch (+ down), headRoll, step (-1..1, a trot), tail (deg wag), ear (deg up) */
    pose(p = {}) {
      hop.position.set(0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, 0);
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      const st = p.step ?? 0; legs[0].rotation.x = rad(30 * st); legs[3].rotation.x = rad(30 * st); legs[1].rotation.x = -rad(30 * st); legs[2].rotation.x = -rad(30 * st);
      tailP.rotation.set(-rad(20 + (p.tailUp ?? 0)), rad(p.tail ?? 0), 0);
      for (let i = 0; i < 2; i++) ears[i].rotation.z = (i ? 1 : -1) * rad(p.ear ?? 0);
    },
    headPoint(x = 0, y = 0.28, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  dog.setFace('happy'); dog.pose({});
  return dog;
}

// ---- clouds --------------------------------------------------------------------------------------------------------------
// shapes as ellipses [x, y, rx, ry] in a cloud 1 unit wide, its belly at y = 0
const SHAPES = {
  puff:   [[-0.3, 0.2, 0.22, 0.18], [-0.05, 0.32, 0.27, 0.27], [0.25, 0.25, 0.23, 0.21], [0.05, 0.14, 0.32, 0.14], [0.38, 0.13, 0.12, 0.11], [-0.4, 0.11, 0.1, 0.1]],
  rabbit: [[0, 0.22, 0.3, 0.2], [0.26, 0.42, 0.17, 0.16], [0.22, 0.66, 0.055, 0.18], [0.33, 0.64, 0.055, 0.17], [-0.29, 0.27, 0.1, 0.1], [-0.15, 0.08, 0.09, 0.08], [0.15, 0.08, 0.09, 0.08]],
  whale:  [[0, 0.22, 0.4, 0.21], [-0.36, 0.3, 0.12, 0.07], [-0.44, 0.38, 0.12, 0.06, 0.6], [-0.44, 0.24, 0.11, 0.06, -0.5], [0.2, 0.46, 0.05, 0.12], [0.16, 0.56, 0.07, 0.05], [0.25, 0.56, 0.07, 0.05]],
  puppy:  [[-0.05, 0.22, 0.28, 0.17], [0.26, 0.36, 0.17, 0.15], [0.34, 0.26, 0.11, 0.08], [0.18, 0.46, 0.07, 0.12, 0.4], [-0.3, 0.32, 0.12, 0.06, 0.8], [-0.2, 0.08, 0.08, 0.08], [0.14, 0.08, 0.08, 0.08]],
  fish:   [[0.05, 0.22, 0.32, 0.18], [-0.3, 0.28, 0.13, 0.07, 0.7], [-0.3, 0.16, 0.13, 0.07, -0.7], [0.1, 0.37, 0.12, 0.06]],
  car:    [[0, 0.17, 0.42, 0.11], [0.02, 0.33, 0.24, 0.13], [-0.24, 0.07, 0.1, 0.1], [0.24, 0.07, 0.1, 0.1], [-0.38, 0.18, 0.08, 0.08], [0.38, 0.18, 0.08, 0.08]],
};
export const BABY_FACES = { sad: 'sad', cry: 'cry', curious: 'curious', wow: 'wow', happy: 'happy', joy: 'joy', sorry: 'sorry', sleep: 'sleep' };
/**
 * Any cloud. o: { name, kind (SHAPES), w (units), col, lit, deep, faces (true: the baby's replacement faces), eye (a
 * printed eye dot for the shape clouds), white: { col, lit, deep } (a second body for the baby turned white) }.
 */
export function buildCloud(H, o = {}) {
  const O = { name: 'cloud', kind: 'puff', w: 1.6, col: INK.cloud, lit: INK.cloudLit, deep: INK.cloudDeep, faces: false, eye: false, white: null, ...o };
  const K = actorKit(H, { T: 0.03, ppu: Math.round(200 / Math.max(1, O.w / 1.6)), edge: 0.012, edgeColor: P2.shade(O.col, 0.1), depth: 0.4, shade: '#3a4060' });
  const g = new THREE.Group(); g.name = O.name;
  const root = pivot(g, 0, 0, 0, `${O.name} root`), squash = pivot(root, 0, 0, 0, `${O.name} squash`);
  const E = SHAPES[O.kind] || SHAPES.puff, W = O.w, bodies = {};
  const makeBody = (col, lit, deep, tag) => {
    const b = pivot(squash, 0, 0, 0, `${O.name} body ${tag}`);
    const front = K.piece((c, ink) => {
      c.fillStyle = ink(col); for (const [x, y, rx, ry, a] of E) D2.ell(c, x * W, y * W, rx * W, ry * W, a || 0);
      c.fillStyle = ink(lit); for (const [x, y, rx, ry, a] of E.slice(0, 3)) D2.ell(c, (x - rx * 0.2) * W, (y + ry * 0.25) * W, rx * 0.55 * W, ry * 0.5 * W, a || 0);
      if (O.eye) { c.fillStyle = ink(INK.eye, 'print'); const [x, y, rx] = O.kind === 'rabbit' || O.kind === 'puppy' ? E[1] : [E[0][0] + E[0][2] * 0.55, E[0][1] + 0.03, 0]; D2.ell(c, (x + rx * 0.3) * W, (y + 0.03) * W, 0.025 * W, 0.03 * W); }
    }, W * 1.1, W * 0.95, `${O.name} front ${tag}`, { layer: { depth: 0.8 }, soft: 0.16 });
    K.card(front, { parent: b, z: 0.06 * W, name: `${O.name} front ${tag}`, back: fill(deep, 0.03, '#3a4060') });
    const backP = K.piece((c, ink) => { c.fillStyle = ink(deep); for (const [x, y, rx, ry, a] of E) D2.ell(c, x * W * 0.92, (y + 0.05) * W, rx * W * 0.9, ry * W * 0.9, a || 0); }, W * 1.05, W * 0.95, `${O.name} back ${tag}`, { layer: { depth: 0.6 }, soft: 0.2 });
    K.card(backP, { parent: b, z: -0.08 * W, name: `${O.name} back ${tag}`, back: fill(deep, 0.03, '#3a4060') });
    const fin = [[0.12 * W, 0.04 * W], [0.14 * W, 0.3 * W], [0.04 * W, 0.5 * W], [-0.12 * W, 0.46 * W], [-0.16 * W, 0.22 * W], [-0.08 * W, 0.04 * W]];
    const f = K.card([fin, fill(P2.shade(col, -0.05), 0.03, '#3a4060')], { parent: b, x: 0.0, ry: PROFILE, name: `${O.name} fin ${tag}` });
    slotted(9600 + (O.name.length * 7 + tag.length) % 300, f, ...b.children.filter((m) => m !== f));
    bodies[tag] = b; return b;
  };
  makeBody(O.col, O.lit, O.deep, 'a');
  if (O.white) { makeBody(O.white.col, O.white.lit, O.white.deep, 'b').visible = false; }
  let face = null;
  if (O.faces) {
    const facePiece = (kind, disc = O.col) => K.piece((c, ink) => {
      const s = W / 1.6, ey = 0.36 * W, ex = 0.15 * W;
      c.fillStyle = ink(disc); D2.ell(c, 0, 0.3 * W, 0.34 * W, 0.22 * W);
      for (const sx of [-1, 1]) {
        const x = sx * ex;
        if (kind === 'sleep' || kind === 'joy') line(c, ink, INK.eye, 0.035 * s, kind === 'joy' ? [[x - 0.06 * s, ey - 0.01 * s], [x, ey + 0.05 * s], [x + 0.06 * s, ey - 0.01 * s]] : [[x - 0.06 * s, ey], [x, ey - 0.035 * s], [x + 0.06 * s, ey]]);
        else {
          const big = kind === 'wow' || kind === 'curious';
          c.fillStyle = ink(INK.white); D2.ell(c, x, ey, (big ? 0.075 : 0.064) * s, (big ? 0.085 : 0.07) * s);
          c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, ey - (kind === 'sad' || kind === 'cry' ? 0.012 : 0) * s, 0.04 * s, 0.045 * s);
          c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.014 * s, ey + 0.02 * s, 0.014 * s, 0.014 * s);
          if (kind === 'sad' || kind === 'cry' || kind === 'sorry') line(c, ink, INK.eye, 0.026 * s, [[x - sx * 0.07 * s, ey + 0.13 * s], [x + sx * 0.06 * s, ey + 0.09 * s]], false);
        }
      }
      c.fillStyle = ink(INK.cheek); D2.ell(c, -0.25 * W, 0.26 * W, 0.05 * W, 0.035 * W); D2.ell(c, 0.25 * W, 0.26 * W, 0.05 * W, 0.035 * W);
      const my = 0.22 * W;
      if (kind === 'sad' || kind === 'cry') line(c, ink, INK.eye, 0.028 * s, [[-0.06 * s, my - 0.02 * s], [0, my + 0.02 * s], [0.06 * s, my - 0.02 * s]]);
      else if (kind === 'wow' || kind === 'sorry') { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, my, 0.035 * s, 0.04 * s); }
      else if (kind === 'curious') { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, my, 0.022 * s, 0.024 * s); }
      else if (kind === 'joy') { c.fillStyle = ink(INK.mouth); c.beginPath(); c.moveTo(-0.07 * s, my + 0.02 * s); c.lineTo(0.07 * s, my + 0.02 * s); c.bezierCurveTo(0.07 * s, my - 0.07 * s, -0.07 * s, my - 0.07 * s, -0.07 * s, my + 0.02 * s); c.closePath(); c.fill(); }
      else line(c, ink, INK.eye, 0.028 * s, [[-0.06 * s, my + 0.02 * s], [0, my - 0.03 * s], [0.06 * s, my + 0.02 * s]]);
      if (kind === 'cry') { c.fillStyle = ink(INK.tear); D2.ell(c, -ex - 0.02 * W, ey - 0.12 * W, 0.025 * W, 0.04 * W); D2.ell(c, ex + 0.03 * W, ey - 0.16 * W, 0.022 * W, 0.035 * W); }
    }, W * 0.75, W * 0.58, `${O.name} face ${kind}`, { layer: { depth: 0.6 }, soft: 0.06 });
    face = K.faces(Object.keys(BABY_FACES), facePiece, { parent: squash, z: 0.06 * W + 0.035, y: 0.0, name: `${O.name} face`, back: fill(O.deep, 0.03, '#3a4060') });
    // the white body's face plate sits on the same cards: their ground is the dark cloud's colour, so the white body
    // gets its own set of face cards (built only with `white`)
    if (O.white) {
      const fp2 = (kind) => facePiece(kind, O.white.col);
      const face2 = K.faces(Object.keys(BABY_FACES), fp2, { parent: squash, z: 0.06 * W + 0.035, y: 0.0, name: `${O.name} face white`, back: fill(O.white.deep, 0.03, '#3a4060') });
      for (const c of Object.values(face2.cards)) c.visible = false;
      face.white = face2;
    }
  }
  let isWhite = false;
  const cloud = {
    group: g, root, squash, face, W,
    setFace(name) { if (!face) return; const f = isWhite && face.white ? face.white : face, other = isWhite && face.white ? face : face.white; f.show(BABY_FACES[name] || 'happy'); if (other) for (const c of Object.values(other.cards)) c.visible = false; if (other) other.now = null; },
    setWhite(on) { if (!O.white || on === isWhite) return; isWhite = on; bodies.a.visible = !on; bodies.b.visible = on; },
    /** p: bob (units), sx / sy (the squash: swelling, curling), roll (deg), yaw (deg) */
    pose(p = {}) { squash.scale.set(p.sx ?? 1, p.sy ?? 1, 1); squash.position.y = p.bob ?? 0; squash.rotation.set(rad(p.pitch ?? 0), rad(p.yaw ?? 0), rad(p.roll ?? 0)); },
    headPoint(x = 0, y = 0.3 * W, z = 0.1 * W, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return squash.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  if (face) cloud.setFace('sad');
  return cloud;
}
