// 황소와 개구리 / a frog: ONE paper model with options (the mother, the three babies and the uncle are all this model).
// Built in code, no generated images. Who they are follows 톡톡 동화극장's frogs: green, a cream belly, two eye domes on
// top of a wide head, pink cheeks; the mother wears a pink flower, the uncle a red bow tie.
//
// Construction (papercraft mechanisms.md section 12), about S units tall (S = 1: the mother; babies ~0.62):
//   body    a frontal card (the belly) with its profile card right behind it (a T). The mother has REPLACEMENT body
//           cards of growing size (PUFF): when she puffs herself up the card is swapped, nothing scales.
//   head    on a neck pivot: a frontal face card (eyes on two domes) with the skull's profile behind it (a T), and a
//           chin plate on a stand-off that carries the mouth; faces and chins are replacement cards per expression
//   legs    big folded haunches at the sides (profile cards with the webbed foot printed along the ground), small arms
//           on shoulder pivots in front of the belly
// The model faces +z; its origin is between the feet on the ground.
import { frogCups } from '../../cast/critters.js';
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the eyes card + the chin plate (mouth); `talk` = the chin on a loud syllable. */
export const FROG_FACES = {
  sleep:  { eyes: 'shut',    chin: 'smile', talk: 'o' },
  happy:  { eyes: 'open',    chin: 'smile', talk: 'open' },
  wide:   { eyes: 'wide',    chin: 'o',     talk: 'wide' },
  scared: { eyes: 'worry',   chin: 'wavy',  talk: 'wide' },
  huffy:  { eyes: 'half',    chin: 'smirk', talk: 'open' },
  proud:  { eyes: 'firm',    chin: 'grin',  talk: 'wide' },
  puff:   { eyes: 'squeeze', chin: 'puff',  talk: 'puff' },
  strain: { eyes: 'squeeze', chin: 'wavy',  talk: 'wavy' },
  dizzy:  { eyes: 'spiral',  chin: 'wavy',  talk: 'open' },
  laugh:  { eyes: 'arc',     chin: 'grin',  talk: 'wide' },
  sing:   { eyes: 'arc',     chin: 'o',     talk: 'wide' },
};
/** The mother's body cards: belly width x this (0 = herself ... 4 = as big as she gets). */
export const PUFF = [1, 1.3, 1.65, 2.05, 2.5];

/**
 * buildFrog(H, { name, S, col: INK.mom | INK.baby ..., puffs: how many PUFF levels (1 = none), flower, bow, spots })
 * -> { group, setFace(name, open), pose(p), headPoint(x, y, z), clips(), level, height(level) }
 */
export function buildFrog(H, { name = 'frog', S = 1, col = INK.mom, puffs = 1, flower = false, bow = false, spots = 3, seed = 1 } = {}) {
  const K = actorKit(H, { T: 0.024 * S, ppu: 270 / Math.sqrt(S), edge: 0.008 * S, edgeColor: col.lit, depth: 0.3, shade: '#24401c' });
  const T = K.T, GAP = 0.012 * S, s = (v) => v * S, g = new THREE.Group(); g.name = name;
  const R = P2.rng(seed * 97 + 13);
  /** a piece drawn in model units (S = 1) and cut at this frog's size */
  const piece = (draw, w, h, nm, o) => K.piece((c, ink) => { c.save(); c.scale(S, S); draw(c, ink); c.restore(); }, w * S, h * S, `${name} ${nm}`, o);
  const skin = (cl, k = 0.05) => (P) => { P.gradient(P2.shade(cl, -k), P2.shade(cl, k), 0); P.innerShade('#24401c', { alpha: 0.18, blurPx: 7 }); };
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0, 0, `${name} tilt`);
  const ZB = 0.06, Y0 = 0.025;
  const dims = (b) => ({ bw: 0.34 * b, bh: 0.5 + (b - 1) * 0.62 });
  const SP = Array.from({ length: spots }, () => [R() * 2 - 1, 0.55 + R() * 0.35, 0.025 + R() * 0.02]);   // spots on the shoulders: each frog its own

  // ---- the body: one frontal card + its profile per puff level (replacement cards) -----------------------------------
  const bodies = PUFF.slice(0, Math.max(1, puffs)).map((b, i) => {
    const { bw, bh } = dims(b);
    const front = K.card(piece((c, ink) => {
      c.fillStyle = ink(col.body); blob(c, sym([[0, bh], [bw * 0.55, bh * 0.97], [bw * 0.9, bh * 0.78], [bw, bh * 0.48], [bw * 0.93, bh * 0.2], [bw * 0.62, 0.0], [0, 0]]));
      c.fillStyle = ink(col.belly); blob(c, sym([[0, bh * 0.8], [bw * 0.58, bh * 0.72], [bw * 0.72, bh * 0.42], [bw * 0.56, bh * 0.1], [0, bh * 0.05]]));
      c.fillStyle = ink(col.spot, 'print'); for (const [x, y, r] of SP) D2.ell(c, x * bw * 0.8, y * bh, r * b, r * b * 0.85);
      if (i >= 2) { c.fillStyle = ink(P2.shade(col.belly, 0.04), 'print'); D2.ell(c, -bw * 0.25, bh * 0.58, bw * 0.16, bh * 0.1, 0.5); }   // a shine on the balloon
    }, 2 * bw + 0.1, bh + 0.06, `body ${i}`, { layer: { depth: 0.9 } }), { y: s(Y0), z: s(ZB), parent: tilt, name: `${name} body ${i}`, back: skin(col.deep) });
    const SIDE = [[0, 0.0], [0, bh * 0.9], [-0.06 * b, bh], [-0.22 * b, bh * 0.97], [-0.36 * b, bh * 0.72], [-0.42 * b, bh * 0.4], [-0.36 * b, 0.06], [-0.2 * b, 0]].map(([x, y]) => [s(x), s(y)]);
    const side = K.card([SIDE, (P) => { skin(P2.shade(col.body, -0.03))(P); P.layer((c) => D2.ell(c, s(-0.04 * b), s(bh * 0.4), s(0.05 * b), s(bh * 0.3)), col.belly, { depth: 0.6 }); }],
      { y: s(Y0), z: s(ZB) - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side ${i}` });
    front.visible = side.visible = i === 0;
    return { front, side, bw, bh };
  });

  // ---- the haunches: big folded back legs at the sides, the webbed foot printed along the ground ----------------------
  const haunchPiece = piece((c, ink) => {
    c.fillStyle = ink(col.body); D2.ell(c, -0.07, 0.16, 0.2, 0.155);
    ribbon(c, [[-0.2, 0.035], [0.02, 0.03], [0.22, 0.03]], 0.07, 0.06);
    for (const a of [-0.5, 0, 0.5]) D2.ell(c, 0.22 + Math.cos(a) * 0.03, 0.03 + Math.sin(a) * 0.03, 0.04, 0.026, a);
    c.fillStyle = ink(col.lit); D2.ell(c, -0.09, 0.2, 0.12, 0.09);
    c.fillStyle = ink(col.spot, 'print'); D2.ell(c, -0.16, 0.13, 0.03, 0.025); D2.ell(c, -0.02, 0.24, 0.025, 0.02);
  }, 0.62, 0.36, 'haunch', { layer: { depth: 0.8 } });
  const haunches = [-1, 1].map((sd) => { const p = pivot(tilt, sd * s(0.3), s(Y0), s(ZB - 0.12), `${name} haunch ${sd}`); K.card(haunchPiece, { parent: p, x: sd * (T + GAP), ry: PROFILE - sd * 0.75, name: `${name} haunch ${sd}`, back: skin(col.deep, 0.03) }); return p; });

  // ---- the arms: small, on shoulder pivots in front of the belly --------------------------------------------------------
  const armPiece = piece((c, ink) => {
    c.translate(0, 0.34);
    c.fillStyle = ink(col.body); ribbon(c, [[0, 0], [0.012, -0.13], [0, -0.25]], 0.075, 0.06);
    for (const a of [-0.6, 0, 0.6]) D2.ell(c, Math.sin(a) * 0.035, -0.27 - Math.cos(a) * 0.025, 0.026, 0.034, a);
    c.translate(0, -0.34);
  }, 0.18, 0.4, 'arm', { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, 0, 0, 0, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: s(-0.34), ry: sd * rad(28), name: `${name} arm ${sd}`, back: skin(col.deep, 0.02) }); return p; });

  // ---- the head ----------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, 0, s(ZB), `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.035, EYE = [0.235, 0.35];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], hi = (r, dx = -0.025, dy = 0.03) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl, w = 0.024) => line(c, ink, P2.shade(col.deep, -0.25), w, [[x - sx * 0.07, y + lift + tl * 0.035], [x + sx * 0.07, y + lift - tl * 0.035]], false);
    const white = (r = 0.1) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x, y, r, r * 1.04); };
    const pupil = (r, dx = 0, dy = -0.005) => { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + dx, y + dy, r, r * 1.08); };
    if (kind === 'shut') { line(c, ink, INK.eye, 0.024, [[x - 0.075, y + 0.012], [x, y - 0.04], [x + 0.075, y + 0.012]]); return; }
    if (kind === 'arc') { line(c, ink, INK.eye, 0.026, [[x - 0.07, y - 0.025], [x, y + 0.05], [x + 0.07, y - 0.025]]); return; }
    if (kind === 'squeeze') { line(c, ink, INK.eye, 0.026, [[x - sx * 0.065, y + 0.05], [x + sx * 0.05, y], [x - sx * 0.065, y - 0.05]], false); return; }
    if (kind === 'spiral') {
      white(0.1); c.strokeStyle = ink(INK.eye, 'print'); c.lineWidth = 0.016; c.beginPath();
      for (let k = 0; k <= 40; k++) { const a = k * 0.42 * sx, r = 0.008 + k * 0.0021; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (k) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke(); return;
    }
    if (kind === 'wide') { white(0.112); pupil(0.04, 0, 0.0); hi(0.016, -0.018, 0.024); brow(0.15, -0.3); return; }
    white(0.1);
    if (kind === 'half') { pupil(0.05, sx * 0.025, 0.02); c.fillStyle = ink(col.body, 'print'); D2.ell(c, x, y + 0.05, 0.112, 0.064); line(c, ink, INK.eye, 0.018, [[x - 0.1, y + 0.0], [x + 0.1, y + 0.0]], false); return; }
    pupil(kind === 'worry' ? 0.058 : 0.072); hi(0.022); hi(0.009, 0.023, -0.023);
    if (kind === 'worry') brow(0.13, 1.1);
    if (kind === 'firm') brow(0.11, -0.9, 0.028);
  };
  // Fold the two raised eye cups separately so the notch between them stays open.
  frogCups(H, head, S, EYE[0], EYE[1], ZF, 0.135, col.body);
  const facePiece = (kind) => piece((c, ink) => {
    c.fillStyle = ink(col.body); D2.ell(c, 0, 0.19, 0.44, 0.2); D2.ell(c, -EYE[0], EYE[1], 0.135, 0.135); D2.ell(c, EYE[0], EYE[1], 0.135, 0.135);
    c.fillStyle = ink(col.lit); D2.ell(c, 0, 0.27, 0.2, 0.08); D2.ell(c, -EYE[0], EYE[1] + 0.03, 0.1, 0.08); D2.ell(c, EYE[0], EYE[1] + 0.03, 0.1, 0.08);
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.32, 0.12, 0.065, 0.045); D2.ell(c, 0.32, 0.12, 0.065, 0.045);
    c.fillStyle = ink(P2.shade(col.deep, -0.2), 'print'); D2.ell(c, -0.05, 0.235, 0.014, 0.01); D2.ell(c, 0.05, 0.235, 0.014, 0.01);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
  }, 0.98, 0.52, `face ${kind}`, { layer: { depth: 0.7 } });
  const EYES = ['shut', 'open', 'wide', 'worry', 'half', 'firm', 'squeeze', 'spiral', 'arc'];
  const face = K.faces(EYES, facePiece, { parent: head, z: s(ZF), name: `${name} face`, back: skin(col.deep, 0.03) });
  // the chin plate: the pale throat below the mouth; the mouth is printed along its top edge
  const CH = { smile: 0, flat: 0, o: 0, wavy: 0, smirk: 0, grin: 0.03, open: 0.03, wide: 0.06, puff: 0 };
  const chinPiece = (kind) => piece((c, ink) => {
    const drop = CH[kind], top = 0.15, wide = kind === 'puff' ? 1.25 : 1;
    c.translate(0, drop + 0.02);
    c.fillStyle = ink(col.belly); blob(c, sym([[0, top + 0.012], [0.2 * wide, top + 0.004], [0.33 * wide, top - 0.03], [0.36 * wide, top - 0.08], [0.27 * wide, top - 0.13 - drop], [0.12, top - 0.16 - drop], [0, top - 0.165 - drop]]));
    if (kind === 'puff') { c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.3, top - 0.06, 0.08, 0.06); D2.ell(c, 0.3, top - 0.06, 0.08, 0.06); }
    const m = top - 0.005;
    if (kind === 'smile') line(c, ink, INK.ink, 0.02, [[-0.2, m + 0.012], [0, m - 0.03], [0.2, m + 0.012]]);
    else if (kind === 'flat') line(c, ink, INK.ink, 0.02, [[-0.17, m], [0.17, m]], false);
    else if (kind === 'smirk') line(c, ink, INK.ink, 0.02, [[-0.16, m - 0.012], [0.08, m - 0.012], [0.17, m + 0.02]], false);
    else if (kind === 'wavy') line(c, ink, INK.ink, 0.02, [[-0.17, m - 0.008], [-0.085, m + 0.012], [0, m - 0.01], [0.085, m + 0.012], [0.17, m - 0.008]], false);
    else if (kind === 'o' || kind === 'puff') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, m - 0.04, kind === 'puff' ? 0.028 : 0.04, kind === 'puff' ? 0.026 : 0.045); }
    else {
      const w = { grin: 0.2, open: 0.13, wide: 0.17 }[kind], bot = m - 0.06 - drop * 1.4;
      c.fillStyle = ink(INK.mouth, 'print');
      if (kind === 'grin') { c.beginPath(); c.moveTo(-w, m + 0.01); c.lineTo(w, m + 0.01); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, m + 0.01); c.closePath(); c.fill(); }
      else D2.ell(c, 0, (m + bot) / 2, w, (m - bot) / 2 + 0.008);
      c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.02, w * 0.5, 0.022);
    }
    c.translate(0, -drop - 0.02);
  }, 0.95, 0.32, `chin ${kind}`, { layer: { depth: 0.6 }, soft: 0.12 });
  const chin = K.faces(Object.keys(CH), chinPiece, { parent: head, z: s(ZF + 0.03), y: s(-0.02), name: `${name} chin`, back: skin(col.belly, 0.02) });
  for (const n of Object.keys(CH)) chin.cards[n].position.y = s(-0.04 - CH[n]);
  // the skull's profile behind the face (a T); it starts above the body's top, so the two never meet
  K.card([[[0, 0.1], [0, 0.3], [-0.08, 0.35], [-0.2, 0.36], [-0.3, 0.32], [-0.36, 0.22], [-0.34, 0.1]].map(([x, y]) => [s(x), s(y)]), (P) => {
    skin(P2.shade(col.body, -0.03))(P);
    P.layer((c) => D2.ell(c, s(-0.12), s(0.26), s(0.05), s(0.055)), INK.white, { depth: 0.4 });
    P.layer((c) => D2.ell(c, s(-0.1), s(0.255), s(0.026), s(0.03)), INK.eye, { depth: 0.3 });
  }], { parent: head, z: s(ZF) - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  if (flower) {
    K.card(piece((c, ink) => {
      c.fillStyle = ink(INK.flower); for (let k = 0; k < 6; k++) P2.fillLeaf(c, 0, 0.1, 0.09, k * Math.PI / 3 + 0.3, 0.55);
      c.fillStyle = ink(INK.flowerEye); D2.ell(c, 0, 0.1, 0.035, 0.035);
    }, 0.24, 0.22, 'flower', { layer: { depth: 0.6 } }), { parent: head, x: s(-0.08), y: s(0.38), z: s(ZF) - T - GAP * 2, rz: 0.3, name: `${name} flower` });
  }
  if (bow) {
    K.card(piece((c, ink) => {
      c.fillStyle = ink(INK.bow); blob(c, [[0, 0.06], [-0.13, 0.12], [-0.15, 0.06], [-0.13, 0.0]]); blob(c, [[0, 0.06], [0.13, 0.12], [0.15, 0.06], [0.13, 0.0]]);
      c.fillStyle = ink(INK.bowDeep); D2.ell(c, 0, 0.06, 0.04, 0.045);
      c.fillStyle = ink(INK.bowLit, 'print'); D2.ell(c, -0.09, 0.08, 0.025, 0.012); D2.ell(c, 0.09, 0.08, 0.025, 0.012);
    }, 0.34, 0.14, 'bow tie', { layer: { depth: 0.6 } }), { parent: head, y: s(-0.075), z: s(ZF + 0.05), name: `${name} bow tie` });
  }

  let level = -1;
  const setLevel = (i) => {
    i = Math.max(0, Math.min(bodies.length - 1, i | 0)); if (i === level) return; level = i;
    bodies.forEach((B, k) => { B.front.visible = B.side.visible = k === i; });
    const { bw, bh } = bodies[i];
    neck.position.set(0, s(Y0 + bh - 0.06), s(ZB));
    haunches.forEach((p, k) => { p.position.x = (k ? 1 : -1) * s(bw * 0.86); });
    arms.forEach((p, k) => p.position.set((k ? 1 : -1) * s(Math.min(bw * 0.62, 0.16 + bw * 0.35)), s(Y0 + Math.min(0.28, bh * 0.52)), s(ZB) + T + GAP + s(0.02)));
  };
  setLevel(0);
  const frog = {
    group: g, hop, tilt, neck, head, arms, haunches, face, chin, expr: null, S, get level() { return level; },
    /** standing height to the top of the eye domes at a puff level (units) */
    height: (i = level) => s(Y0 + bodies[Math.min(i, bodies.length - 1)].bh - 0.06 + 0.49),
    setFace(n, open = false) { const f = FROG_FACES[n]; if (!f) throw new Error(`${name}: no expression "${n}"`); face.show(f.eyes); chin.show(open ? f.talk : f.chin); frog.expr = n; },
    /**
     * p: y (units up), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ = down) / headRoll (deg),
     * armL / armR: [swing (deg, + forward and up), out (deg away from the body)], legs 0..1 (stretched back in a hop),
     * puff (0..PUFF level), shake [dx, dz].
     */
    pose(p = {}) {
      setLevel(p.puff ?? 0);
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-5, a[0])), 0, sd * rad(6 + (a[1] ?? 0) + (level > 0 ? 18 * level : 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const L = p.legs ?? 0;
      haunches.forEach((h) => { h.rotation.x = rad(-38 * L); h.position.y = s(Y0 + 0.06 * L); h.position.z = s(ZB - 0.12 - 0.12 * L); });
    },
    headPoint(x = 0, y = 0.25, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(s(x), s(y), s(z))); },
    clips: () => clips(g),
  };
  frog.setFace('happy'); frog.pose({});
  return frog;
}
