// 개미와 베짱이 / an ant: a paper model built in code (no generated images). One model with options makes every ant of
// the tale: the lead ant (who answers at the door), the worker line (`ants`, colours and sizes varied) and the baby ant
// (small, a bigger head). The design follows 톡톡 동화극장's ants (who they are, not its art): chestnut, a round head
// with big eyes and rosy cheeks, two antennae with ball tips, standing upright on two legs, two arms.
//
// Construction (papercraft mechanisms.md section 12), about 1.0 unit to the top of the head (x opts.size):
//   body    a frontal torso card with its profile card right behind it (a T); the profile carries the round gaster
//           (the abdomen) behind, so the ant reads from the side
//   head    on a neck pivot: a frontal face card, the skull's profile behind it (a T), a mouth plate on a stand-off,
//           two antennae behind the face's top corners
//   limbs   legs on hip pivots, arms on shoulder pivots beside the body
//   wear    a knitted scarf, a knitted hat with a pompom (it drops onto the head), a light autumn jacket: options
//   carry   a grain, an acorn or a leaf umbrella held overhead (props on the ant, shown when the story reaches them)
// Faces and mouths are REPLACEMENT cards, one per expression. The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
let SLOT = 0;

/** Expressions: the face card (eyes, brows) + the mouth plate; `talk` = the plate on a loud syllable. */
export const ANT_FACES = {
  happy:   { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  busy:    { eyes: 'firm',  mouth: 'smile', talk: 'open' },
  cold:    { eyes: 'shut',  mouth: 'wavy',  talk: 'chatter' },
  stern:   { eyes: 'stern', mouth: 'flat',  talk: 'flatOpen' },
  kind:    { eyes: 'arc',   mouth: 'smile', talk: 'grin' },
  worried: { eyes: 'shiny', mouth: 'wavy',  talk: 'oh' },
  joy:     { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
  think:   { eyes: 'side',  mouth: 'flat',  talk: 'open' },
};

/**
 * buildAnt(H, opts): opts.size (1 = the lead ant), body (ink), face (ink), baby (true: a bigger head, rounder),
 * scarf / hat / jacket (inks for the wear), name. Returns the actor: { group, setFace, pose, wear, carry, headPoint, clips }.
 */
export function buildAnt(H, { size = 1, body = INK.ant, face: faceInk = INK.antFace, baby = false, scarf = INK.red, hat = INK.mustard, hatBand = INK.cream, jacket = INK.teal, name = 'ant' } = {}) {
  const K = actorKit(H, { T: 0.022, ppu: 300, edge: 0.008, edgeColor: P2.shade(body, 0.25), depth: 0.25, shade: '#3a1a0c' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = name;
  const S = size * (baby ? 0.74 : 1), HK = baby ? 1.18 : 1;                       // the whole model, the head's share
  const root = pivot(g, 0, 0, 0, `${name} root`); root.scale.setScalar(S);
  const hop = pivot(root, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.3, 0, `${name} tilt`);
  const Y = (y) => y - 0.3;
  const lit = P2.shade(body, 0.12), deep = P2.shade(body, -0.14);
  const fur = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a1a0c', { alpha: 0.22, blurPx: 6 }); };

  // ---- the body: the torso card and its profile behind it (with the gaster) ----------------------------------------------
  const ZB = 0.03;
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(body); blob(c, sym([[0, 0.44], [0.11, 0.43], [0.165, 0.34], [0.17, 0.2], [0.13, 0.07], [0.06, 0.0], [0, 0.0]]));
    c.fillStyle = ink(lit); blob(c, sym([[0, 0.38], [0.07, 0.36], [0.1, 0.24], [0.07, 0.12], [0, 0.1]]));
  }, 0.4, 0.46, `${name} torso`, { layer: { depth: 0.8 } }), { y: Y(0.27), z: ZB, parent: tilt, name: `${name} torso`, back: fur(deep) });
  const side = K.card([[[0.0, 0.0], [0.0, 0.44], [-0.05, 0.47], [-0.12, 0.44], [-0.16, 0.36], [-0.27, 0.38], [-0.42, 0.32], [-0.5, 0.18], [-0.47, 0.04], [-0.36, -0.04], [-0.22, -0.02], [-0.12, 0.04]],
    (P) => { fur(P2.shade(body, -0.04))(P); P.layer((c) => { D2.ell(c, -0.33, 0.17, 0.15, 0.17); }, P2.shade(body, 0.06), { depth: 0.7 }); P.layer((c) => { for (const x of [-0.27, -0.36, -0.44]) D2.rect(c, x, 0.04, 0.025, 0.27, 0.01); }, deep, { depth: 0.5 }); }],
  { y: Y(0.27), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });

  // ---- the legs: on hip pivots; boots of a darker shade -------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 0.31);
    c.fillStyle = ink(body); ribbon(c, [[0, 0.02], [0.01, -0.14], [0, -0.27]], 0.07, 0.06);
    c.fillStyle = ink(deep); D2.ell(c, 0.012, -0.285, 0.06, 0.035);
    c.translate(0, -0.31);
  }, 0.16, 0.36, `${name} leg`, { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.075, 0.31, -0.01, `${name} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.31, ry: sd * rad(18), name: `${name} leg ${sd}`, back: fur(deep) }); return p; });

  // ---- the arms: on shoulder pivots beside the body ---------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.27);
    c.fillStyle = ink(body); ribbon(c, [[0, 0], [0.01, -0.12], [0, -0.22]], 0.065, 0.055);
    c.fillStyle = ink(lit); D2.ell(c, 0, -0.245, 0.045, 0.045);
    c.translate(0, -0.27);
  }, 0.14, 0.32, `${name} arm`, { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.185, Y(0.64), ZB + T + GAP + 0.02, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.27, ry: sd * rad(30), name: `${name} arm ${sd}`, back: fur(deep, 0.02) }); return p; });

  // ---- the head --------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(0.68), 0.0, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`); head.scale.setScalar(HK);
  const ZF = 0.12, FY = 0.04, R0 = baby ? 0.27 : 0.26;
  const EYE = [0.11, 0.28];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], hi = (r, dx = -0.014, dy = 0.018) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl, w = 0.02) => line(c, ink, INK.brow, w, [[x - sx * 0.05, y + lift + tl * 0.03], [x + sx * 0.05, y + lift - tl * 0.03]], false);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.024, [[x - 0.05, y - 0.012], [x, y + 0.045], [x + 0.05, y - 0.012]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.022, [[x - 0.05, y + 0.018], [x, y - 0.02], [x + 0.05, y + 0.018]]); brow(0.08, 1.0); return; }
    c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.07, 0.08);
    const px = kind === 'side' ? sx * 0.0 + 0.025 : 0, py = kind === 'stern' ? -0.012 : 0;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + px, y + py, kind === 'shiny' ? 0.045 : 0.04, kind === 'shiny' ? 0.05 : 0.046); hi(kind === 'shiny' ? 0.018 : 0.013);
    if (kind === 'shiny') { hi(0.009, 0.016, -0.02); brow(0.1, 1.1); }
    if (kind === 'firm') brow(0.095, -0.45, 0.022);
    if (kind === 'stern') { c.fillStyle = ink(faceInk, 'print'); c.fillRect(x - 0.08, y + 0.03, 0.16, 0.06); brow(0.07, -0.8, 0.024); }
  };
  const EYES = ['dot', 'firm', 'shut', 'stern', 'arc', 'shiny', 'side'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(body); blob(c, sym([[0, R0 * 2.06], [R0 * 0.62, R0 * 1.94], [R0 * 1.06, R0 * 1.5], [R0 * 1.14, R0 * 0.96], [R0 * 0.98, R0 * 0.42], [R0 * 0.55, R0 * 0.06], [0, 0]]));
    c.fillStyle = ink(faceInk); blob(c, sym([[0, R0 * 1.62], [R0 * 0.55, R0 * 1.55], [R0 * 0.92, R0 * 1.14], [R0 * 0.9, R0 * 0.62], [R0 * 0.55, R0 * 0.2], [0, R0 * 0.1]]));
    c.fillStyle = ink(INK.antCheek, 'print'); D2.ell(c, -0.17, 0.15, 0.045, 0.032); D2.ell(c, 0.17, 0.15, 0.045, 0.032);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -FY);
  }, R0 * 2.4 + 0.04, R0 * 2.1 + 0.08, `${name} face ${kind}`, { layer: { depth: 0.7 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: -FY, name: `${name} face`, back: fur(deep, 0.03) });
  const skull = K.card([[[0, 0.03], [0, R0 * 2.0], [-0.12, R0 * 2.05], [-0.26, R0 * 1.7], [-0.31, R0 * 1.05], [-0.25, R0 * 0.4], [-0.12, 0.05]], fur(P2.shade(body, -0.03))],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(8800 + (++SLOT), side, skull);
  // the mouth plate (a small card on a stand-off)
  const MO = { smile: 0, flat: 0, wavy: 0, open: 0.02, grin: 0.024, oh: 0.02, chatter: 0.014, flatOpen: 0.016 };
  const mouthPiece = (kind) => {
    const dr = MO[kind];
    return K.piece((c, ink) => {
      c.translate(0, 0.07 + dr);
      c.fillStyle = ink(faceInk); D2.ell(c, 0, 0.0, 0.085, 0.05 + dr);
      const my = 0.005;
      if (kind === 'smile') line(c, ink, INK.eye, 0.018, [[-0.045, my + 0.012], [0, my - 0.025], [0.045, my + 0.012]]);
      else if (kind === 'flat') line(c, ink, INK.eye, 0.018, [[-0.035, my - 0.004], [0.035, my - 0.004]], false);
      else if (kind === 'wavy') line(c, ink, INK.eye, 0.016, [[-0.05, my - 0.004], [-0.025, my + 0.01], [0, my - 0.006], [0.025, my + 0.01], [0.05, my - 0.004]], false);
      else {
        const w = { open: 0.034, grin: 0.05, oh: 0.026, chatter: 0.045, flatOpen: 0.036 }[kind], top = my + 0.014, bot = my - 0.02 - dr * 1.2;
        c.fillStyle = ink(INK.mouth);
        if (kind === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.01, -w, bot - 0.01, -w, top); c.closePath(); c.fill(); }
        else if (kind === 'chatter') { D2.rect(c, -w, bot + 0.004, w * 2, top - bot - 0.004, 0.01); c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -w + 0.006, top - 0.014, w * 2 - 0.012, 0.01, 0.003); D2.rect(c, -w + 0.006, bot + 0.006, w * 2 - 0.012, 0.01, 0.003); }
        else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.004);
        if (kind === 'open' || kind === 'grin') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.01, w * 0.5, 0.011); }
      }
      c.translate(0, -0.07 - dr);
    }, 0.2, 0.15 + dr * 2, `${name} mouth ${kind}`, { layer: { depth: 0.5 }, soft: 0.1 });
  };
  const mouth = K.faces(Object.keys(MO), mouthPiece, { parent: head, z: ZF + T + GAP * 1.5, y: 0.035, name: `${name} mouth`, back: fur(P2.shade(faceInk, -0.1), 0.02) });
  for (const n of Object.keys(MO)) mouth.cards[n].position.y = 0.035 - MO[n];
  // the antennae: behind the face's top corners, two-ball tips
  const antPiece = K.piece((c, ink) => { c.fillStyle = ink(deep); ribbon(c, [[0, 0], [0.04, 0.12], [0.12, 0.22], [0.17, 0.26]], 0.03, 0.022); c.fillStyle = ink(body); D2.ell(c, 0.18, 0.27, 0.045, 0.045); }, 0.32, 0.36, `${name} antenna`, { layer: { depth: 0.5 }, soft: 0.1 });
  const antennae = [-1, 1].map((sd) => { const p = pivot(head, sd * 0.09, R0 * 1.72, ZF - 0.05, `${name} antenna ${sd}`); K.card(antPiece, { parent: p, rx: 0, ry: sd < 0 ? Math.PI : 0, name: `${name} antenna ${sd}`, back: fur(deep, 0.02), rim: 0.005 }); return p; });

  // ---- the wear: a scarf, a hat that drops on, a light jacket -------------------------------------------------------------
  const scarfP = pivot(tilt, 0, Y(0.6), ZB + T + GAP * 2 + 0.035, `${name} scarf`);
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(scarf); blob(c, sym([[0, 0.13], [0.11, 0.125], [0.15, 0.08], [0.14, 0.03], [0.1, 0.0], [0, -0.005]]));
    c.fillStyle = ink(scarf); ribbon(c, [[0.06, 0.04], [0.08, -0.08], [0.06, -0.17]], 0.07, 0.065);
    c.fillStyle = ink(P2.shade(scarf, -0.18), 'print'); for (const y of [0.03, 0.08]) D2.rect(c, -0.13, y, 0.26, 0.014, 0.005); for (const y of [-0.06, -0.12]) D2.rect(c, 0.03, y, 0.065, 0.012, 0.004);
  }, 0.34, 0.33, `${name} scarf`, { layer: { depth: 0.6 }, soft: 0.14 }), { parent: scarfP, y: -0.03, name: `${name} scarf`, back: fur(P2.shade(scarf, -0.1), 0.02), rim: 0.006 });
  const hatP = pivot(head, 0, R0 * 1.55, ZF + T + GAP * 3.0, `${name} hat`), hatDrop = pivot(hatP, 0, 0, 0, `${name} hat drop`);
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(hat); blob(c, sym([[0, 0.3], [0.12, 0.28], [0.22, 0.2], [0.27, 0.08], [0.28, 0.0], [0, 0.0]]));
    c.fillStyle = ink(hat); D2.ell(c, 0, 0.34, 0.07, 0.07);
    c.fillStyle = ink(hatBand); D2.rect(c, -0.29, -0.02, 0.58, 0.08, 0.03);
    c.fillStyle = ink(P2.shade(hat, -0.16), 'print'); for (const x of [-0.16, -0.08, 0, 0.08, 0.16]) D2.rect(c, x - 0.008, 0.08, 0.016, 0.15, 0.006);
  }, 0.62, 0.45, `${name} hat`, { layer: { depth: 0.6 }, soft: 0.14 }), { parent: hatDrop, y: -0.02, name: `${name} hat`, back: fur(P2.shade(hat, -0.1), 0.02), rim: 0.006 });
  const jacketP = pivot(tilt, 0, Y(0.27), ZB + T + GAP, `${name} jacket`);
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(jacket); blob(c, sym([[0, 0.35], [0.06, 0.4], [0.13, 0.4], [0.178, 0.32], [0.18, 0.18], [0.15, 0.05], [0.07, 0.02], [0, 0.03]]));
    c.fillStyle = ink(P2.shade(jacket, -0.2), 'print'); line(c, ink, P2.shade(jacket, -0.25), 0.012, [[0, 0.34], [0, 0.04]], false);
    c.fillStyle = ink(INK.cream, 'print'); for (const y of [0.25, 0.16, 0.08]) D2.ell(c, 0.025, y, 0.012, 0.012);
  }, 0.4, 0.44, `${name} jacket`, { layer: { depth: 0.6 }, soft: 0.14 }), { parent: jacketP, name: `${name} jacket`, back: fur(P2.shade(jacket, -0.1), 0.02), rim: 0.006 });

  // ---- what an ant carries: overhead, in both hands ----------------------------------------------------------------------
  const carryP = pivot(tilt, 0, Y(1.36), 0.06, `${name} carry`);
  const props = {
    grain: K.card(K.piece((c, ink) => { c.fillStyle = ink(INK.mustard); D2.ell(c, 0, 0.17, 0.2, 0.16); c.fillStyle = ink('#f3d27a'); D2.ell(c, -0.05, 0.2, 0.1, 0.07); c.fillStyle = ink('#c9952e', 'print'); line(c, ink, '#c9952e', 0.014, [[-0.02, 0.05], [0.0, 0.17], [-0.02, 0.29]]); }, 0.44, 0.36, `${name} grain`, { layer: { depth: 0.6 } }), { parent: carryP, name: `${name} grain`, rim: 0.006 }),
    acorn: K.card(K.piece((c, ink) => { c.fillStyle = ink('#b8763a'); blob(c, sym([[0, 0.0], [0.12, 0.05], [0.18, 0.17], [0.17, 0.26], [0, 0.27]])); c.fillStyle = ink('#7a5230'); blob(c, sym([[0, 0.38], [0.04, 0.37], [0.2, 0.3], [0.21, 0.23], [0, 0.22]])); c.fillStyle = ink('#5e3e22'); D2.rect(c, -0.015, 0.36, 0.03, 0.06, 0.01); c.fillStyle = ink('#d4985a', 'print'); D2.ell(c, -0.06, 0.13, 0.035, 0.06); }, 0.46, 0.46, `${name} acorn`, { layer: { depth: 0.6 } }), { parent: carryP, y: -0.02, name: `${name} acorn`, rim: 0.006 }),
    leaf: K.card(K.piece((c, ink) => { c.fillStyle = ink('#6fa043'); blob(c, [[-0.62, 0.32], [-0.4, 0.46], [0, 0.5], [0.4, 0.46], [0.62, 0.32], [0.3, 0.24], [0, 0.22], [-0.3, 0.24]]); c.fillStyle = ink('#4f7f34'); ribbon(c, [[0, 0.0], [0.0, 0.25], [0, 0.4]], 0.035, 0.03); c.fillStyle = ink('#8cbc58', 'print'); line(c, ink, '#8cbc58', 0.016, [[-0.55, 0.34], [0, 0.38], [0.55, 0.34]]); }, 1.34, 0.56, `${name} leaf umbrella`, { layer: { depth: 0.7 } }), { parent: carryP, y: -0.15, name: `${name} leaf umbrella`, rim: 0.008 }),
  };
  for (const p of Object.values(props)) p.visible = false;

  const ant = {
    group: g, root, hop, tilt, neck, head, arms, legs, face, mouth, antennae, expr: null, size: S, baby, carryP, carryY: Y(1.36),
    /** The expression by name (ANT_FACES); open = the mouth is on a loud syllable. */
    setFace(nm, open = false) { const f = ANT_FACES[nm]; if (!f) throw new Error(`ant: no expression "${nm}"`); face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); ant.expr = nm; },
    /**
     * Pose the rig. p: y (units up), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ = down) / headRoll,
     * armL / armR: [swing (deg, + forward and up), in (deg toward the middle)], step (-1..1: the legs apart), shake [dx, dz],
     * antenna (deg wiggle).
     */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(10) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      for (let i = 0; i < 2; i++) { legs[i].rotation.x = (i ? 1 : -1) * rad(26) * (p.step ?? 0); antennae[i].rotation.z = (i ? -1 : 1) * rad(p.antenna ?? 0); }
    },
    /** Wear: { scarf, hat, jacket } true / false; hat may be 0..1 (0 = still above the head, 1 = on). */
    wear({ scarf: s = false, hat: h = false, jacket: j = false } = {}) {
      scarfP.visible = !!s; jacketP.visible = !!j;
      const k = h === true ? 1 : +h || 0; hatP.visible = k > 0; hatDrop.position.y = (1 - k) * 0.45;
      for (const a of antennae) a.visible = true;
    },
    /** Carry a prop overhead ('grain' | 'acorn' | 'leaf' | null): the arms go up to hold it. */
    carry(kind = null) { for (const [k, p] of Object.entries(props)) p.visible = k === kind; },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = 0.27, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  ant.setFace('happy'); ant.pose({}); ant.wear({}); ant.carry(null);
  return ant;
}
