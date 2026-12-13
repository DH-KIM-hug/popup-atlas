// 골디락스와 곰 세 마리 / a bear: ONE paper model in code for all three (papa, mama, baby), built at a height of 1 and
// scaled. Options: fur colours, girth, outfit ('vest' | 'apron' | 'overalls'), a flower. Construction as the lion_mouse
// mouse (papercraft mechanisms.md section 12):
//   body   a frontal card (fur, belly, the outfit printed on it) with its profile right behind it (a T)
//   head   on a neck pivot: a round FACE card (replacement, one per eye kind) with the skull's profile behind it, a muzzle
//          plate on a stand-off (replacement, one per mouth kind: the mouth opens on the clip's envelope), two round ears
//          behind the top corners (each a half cross: a disc and a lobe across it)
//   limbs  arms on shoulder pivots beside the body, legs on hip pivots under it (a walk swings them)
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eye card + muzzle plate; talk = the plate on a loud syllable. */
export const BEAR_FACES = {
  happy:     { eye: 'dot',    mouth: 'smile', talk: 'open' },
  joy:       { eye: 'arc',    mouth: 'grin',  talk: 'grin' },
  jolly:     { eye: 'arc',    mouth: 'smile', talk: 'grin' },
  blow:      { eye: 'shut',   mouth: 'blow',  talk: 'blow' },
  grumpy:    { eye: 'cross',  mouth: 'flat',  talk: 'open' },
  puzzled:   { eye: 'puzzle', mouth: 'o',     talk: 'open' },
  sad:       { eye: 'sad',    mouth: 'frown', talk: 'wail' },
  cry:       { eye: 'tear',   mouth: 'wail',  talk: 'wail' },
  surprised: { eye: 'wide',   mouth: 'o',     talk: 'o' },
  kind:      { eye: 'soft',   mouth: 'smile', talk: 'open' },
  chew:      { eye: 'arc',    mouth: 'chew',  talk: 'open' },
  sleepy:    { eye: 'shut',   mouth: 'smile', talk: 'open' },
};
export const BEARS = {
  dad:  { height: 4.5, fur: INK.dad, lit: INK.dadLit, deep: INK.dadDeep, girth: 1.22, outfit: 'vest' },
  mom:  { height: 3.9, fur: INK.mom, lit: INK.momLit, deep: INK.momDeep, girth: 0.92, outfit: 'apron', flower: true },
  baby: { height: 2.55, fur: INK.baby, lit: INK.babyLit, deep: INK.babyDeep, girth: 1.0, outfit: 'overalls', baby: true },
};

export function buildBear(H, name, o = BEARS[name]) {
  const { height, fur, lit, deep, girth = 1, outfit = 'vest', flower = false, baby = false } = o;
  const K = actorKit(H, { T: 0.02, ppu: 780, edge: 0.005, edgeColor: P2.shade(fur, 0.25), depth: 0.2, shade: '#3a2010', bump: 0.5 });
  const T = K.T, GAP = 0.008, g = new THREE.Group(); g.name = `bear ${name}`;
  const root = pivot(g, 0, 0, 0, `${name} root`); root.scale.setScalar(height);
  const hop = pivot(root, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.24, 0, `${name} tilt`);
  const Y = (y) => y - 0.24;
  const furP = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 7 }); };
  const G = girth, BW = 0.25 * G;                                  // half the body's width at the hips

  // ---- body -------------------------------------------------------------------------------------------------------------------
  const bodyHalf = [[0, 0.64], [0.13 * G, 0.63], [0.21 * G, 0.56], [BW, 0.42], [BW * 1.02, 0.28], [0.22 * G, 0.16], [0.12 * G, 0.11], [0, 0.1]];
  const ZB = 0.06;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(fur); blob(c, sym(bodyHalf));
    if (outfit === 'apron') {
      c.fillStyle = ink(INK.dress); blob(c, sym([[0, 0.6], [0.15 * G, 0.58], [0.23 * G, 0.44], [BW * 1.06, 0.26], [0.24 * G, 0.12], [0, 0.1]]));
      c.fillStyle = ink(INK.apron); blob(c, sym([[0, 0.5], [0.1 * G, 0.49], [0.12 * G, 0.4], [0.17 * G, 0.24], [0.15 * G, 0.13], [0, 0.12]]));
      c.fillStyle = ink(INK.dressDeep, 'print'); for (const [x, y] of [[-0.05, 0.3], [0.06, 0.22], [0.0, 0.4], [-0.08, 0.18], [0.08, 0.36]]) D2.ell(c, x * G, y, 0.014, 0.014);
    } else {
      c.fillStyle = ink(INK.belly); blob(c, sym([[0, 0.5], [0.12 * G, 0.46], [0.17 * G, 0.32], [0.14 * G, 0.17], [0, 0.13]]));
    }
    if (outfit === 'vest') {
      for (const sd of [-1, 1]) { c.fillStyle = ink(INK.vest); blob(c, [[sd * 0.04, 0.6], [sd * 0.15 * G, 0.6], [sd * 0.22 * G, 0.5], [sd * BW * 1.02, 0.32], [sd * 0.2 * G, 0.18], [sd * 0.07, 0.2], [sd * 0.06, 0.4]].map(([x, y]) => [x, y])); }
      c.fillStyle = ink(INK.button, 'print'); for (const y of [0.42, 0.33, 0.24]) { D2.ell(c, 0.085, y, 0.014, 0.014); }
      c.fillStyle = ink(INK.tie); blob(c, [[0, 0.585], [-0.07, 0.62], [-0.075, 0.56], [0, 0.585], [0.075, 0.56], [0.07, 0.62]]); D2.ell(c, 0, 0.585, 0.022, 0.02);
    }
    if (outfit === 'overalls') {
      c.fillStyle = ink(INK.bib); blob(c, sym([[0, 0.46], [0.11 * G, 0.46], [0.13 * G, 0.32], [BW * 1.04, 0.24], [0.23 * G, 0.12], [0, 0.1]]));
      c.fillStyle = ink(INK.bibDeep); ribbon(c, [[-0.1, 0.45], [-0.13, 0.55], [-0.16, 0.62]], 0.035, 0.035); ribbon(c, [[0.1, 0.45], [0.13, 0.55], [0.16, 0.62]], 0.035, 0.035);
      c.fillStyle = ink(INK.button, 'print'); D2.ell(c, -0.085, 0.43, 0.016, 0.016); D2.ell(c, 0.085, 0.43, 0.016, 0.016);
      c.fillStyle = ink(INK.button); blob(c, [[-0.05, 0.36], [0.05, 0.36], [0.05, 0.28], [-0.05, 0.28]]);
    }
  }, 0.62 * G + 0.1, 0.62, `${name} body`, { layer: { depth: 0.8 } });
  K.card(bodyFront, { y: Y(0), z: ZB, parent: tilt, name: `${name} body`, back: furP(deep) });
  const SIDE = [[0.0, 0.12], [0.0, 0.62], [-0.05, 0.7], [-0.15, 0.7], [-0.2, 0.6], [-0.27 * G, 0.44], [-0.29 * G, 0.28], [-0.24 * G, 0.15], [-0.12, 0.1]];
  const bodySide = K.card([SIDE, (P) => { furP(P2.shade(fur, -0.04))(P); P.layer((c) => D2.ell(c, -0.16 * G, 0.22, 0.1, 0.12), P2.shade(fur, 0.04), { depth: 0.8 }); }],
    { y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });
  // a little round tail
  K.card([[[0, 0], [0.04, 0.03], [0.05, 0.07], [0.02, 0.1], [-0.02, 0.1], [-0.05, 0.07], [-0.04, 0.03]], furP(lit)], { parent: tilt, y: Y(0.18), z: ZB - 0.3 * G, name: `${name} tail`, back: furP(lit) });

  // ---- legs: on hip pivots ----------------------------------------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 0.24);
    c.fillStyle = ink(outfit === 'overalls' ? INK.bib : outfit === 'apron' ? fur : fur); ribbon(c, [[0, 0], [0.005, -0.12], [0, -0.2]], 0.13 * Math.min(1.15, G), 0.12);
    c.fillStyle = ink(deep); D2.ell(c, 0.0, -0.215, 0.075 * Math.min(1.15, G), 0.035);
    c.fillStyle = ink(INK.muzzleDeep, 'print'); D2.ell(c, 0.0, -0.212, 0.04, 0.018);
    c.translate(0, -0.24);
  }, 0.24, 0.3, `${name} leg`, { layer: { depth: 0.7 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.1 * G, 0.24, ZB + 0.02, `${name} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.24, name: `${name} leg ${sd}`, back: furP(deep) }); return p; });

  // ---- arms ---------------------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.3);
    c.fillStyle = ink(outfit === 'apron' ? INK.dress : fur); ribbon(c, [[0, 0], [0.01, -0.12], [0, -0.22]], 0.1, 0.085);
    c.fillStyle = ink(fur); ribbon(c, [[0, -0.1], [0.005, -0.18], [0, -0.24]], 0.088, 0.08);
    c.fillStyle = ink(deep); D2.ell(c, 0, -0.255, 0.05, 0.045);
    c.translate(0, -0.3);
  }, 0.16, 0.36, `${name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.235 * G, Y(0.56), ZB + T + GAP + 0.03, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.3, ry: sd * rad(28), name: `${name} arm ${sd}`, back: furP(deep, 0.02) }); return p; });

  // ---- head ---------------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(0.6), 0.03, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const R = baby ? 0.215 : 0.195, CY = R * 0.98, ZF = 0.12;
  const FACE = sym([[0, CY + R], [R * 0.6, CY + R * 0.88], [R * 0.95, CY + R * 0.38], [R * 1.02, CY - R * 0.12], [R * 0.85, CY - R * 0.62], [R * 0.48, CY - R * 0.95], [0, CY - R * 1.02]]);
  const EX = R * 0.42, EYY = CY + R * 0.18;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EYY, hi = (r, dx = -0.008, dy = 0.01) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tilt, w = 0.012) => line(c, ink, INK.brow, w, [[x - sx * 0.034, y + lift + tilt * 0.016], [x + sx * 0.034, y + lift - tilt * 0.016]], false);
    const r = 0.026 * (baby ? 1.15 : 1);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.013, [[x - 0.03, y - 0.008], [x, y + 0.026], [x + 0.03, y - 0.008]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.012, [[x - 0.03, y + 0.008], [x, y - 0.014], [x + 0.03, y + 0.008]]); return; }
    if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.036, 0.04); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.019, 0.021); hi(0.007, -0.006, 0.01); brow(0.064, -0.3); return; }
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.9, r);
    hi(kind === 'soft' ? 0.009 : 0.008);
    if (kind === 'cross') brow(0.045, -0.9, 0.014);
    if (kind === 'puzzle') brow(sx > 0 ? 0.06 : 0.04, sx > 0 ? -0.5 : 0.4);
    if (kind === 'sad' || kind === 'tear') brow(0.048, 1.0);
    if (kind === 'tear') { c.fillStyle = ink(INK.tear); blob(c, [[x + sx * 0.012, y - 0.03], [x + sx * 0.026, y - 0.06], [x + sx * 0.02, y - 0.085], [x + sx * 0.004, y - 0.085], [x - sx * 0.002, y - 0.06]]); }
    if (kind === 'soft') { c.strokeStyle = ink(fur, 'print'); }
  };
  const EYES = [...new Set(Object.values(BEAR_FACES).map((f) => f.eye))];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(fur); blob(c, FACE);
    c.fillStyle = ink(lit); D2.ell(c, -R * 0.12, CY + R * 0.7, R * 0.42, R * 0.2, 0.12);          // a soft crown of lighter fur, clear of the eyes
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -R * 0.66, CY - R * 0.25, R * 0.17, R * 0.12); D2.ell(c, R * 0.66, CY - R * 0.25, R * 0.17, R * 0.12);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
  }, 2.2 * R, 2.2 * R, `${name} face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, name: `${name} face`, back: furP(deep, 0.03) });
  const skull = K.card([[[0, CY - R], [0, CY + R], [-R * 0.6, CY + R * 0.9], [-R * 1.0, CY + R * 0.3], [-R * 0.95, CY - R * 0.4], [-R * 0.5, CY - R * 0.92]], furP(P2.shade(fur, -0.03))],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  const collar = K.card([sym([[0, 0.1], [0.06, 0.1], [0.08, 0.02], [0.11, -0.04], [0, -0.04]]), furP(P2.shade(fur, -0.05), 0.03)], { parent: tilt, y: Y(0.6), z: 0.0, name: `${name} collar`, back: furP(deep, 0.03), rim: 0.003 });
  slotted(9400 + name.length, bodySide, skull, collar);
  // the muzzle: a plate on a stand-off with the nose and the mouth (replacement plates)
  const MW = R * 0.5, MY = CY - R * 0.42, MZ = ZF + 0.05;
  const MOUTHS = [...new Set(Object.values(BEAR_FACES).flatMap((f) => [f.mouth, f.talk]))];
  const DROP = { smile: 0, flat: 0, frown: 0, o: 0.012, blow: 0.006, chew: 0.006, open: 0.018, grin: 0.02, wail: 0.024 };
  const muzzlePiece = (kind) => {
    const dr = DROP[kind] ?? 0;
    return K.piece((c, ink) => {
      c.translate(0, dr);
      c.fillStyle = ink(INK.muzzle); blob(c, sym([[0, MW * 0.78], [MW * 0.62, MW * 0.66], [MW, MW * 0.12], [MW * 0.8, -MW * 0.5 - dr * 0.7], [MW * 0.32, -MW * 0.74 - dr], [0, -MW * 0.76 - dr]]));
      const my = -MW * 0.3;
      if (kind === 'smile') line(c, ink, INK.eye, 0.011, [[-0.034, my + 0.006], [0, my - 0.022], [0.034, my + 0.006]]);
      else if (kind === 'flat') line(c, ink, INK.eye, 0.011, [[-0.03, my - 0.006], [0.0, my - 0.002], [0.03, my - 0.01]], false);
      else if (kind === 'frown') line(c, ink, INK.eye, 0.011, [[-0.032, my - 0.018], [0, my + 0.004], [0.032, my - 0.018]]);
      else if (kind === 'blow') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - 0.012, 0.011, 0.012); }
      else if (kind === 'chew') { line(c, ink, INK.eye, 0.011, [[-0.03, my - 0.004], [-0.012, my - 0.016], [0.006, my - 0.004], [0.026, my - 0.016]], false); }
      else {
        const w = { o: 0.018, open: 0.026, grin: 0.04, wail: 0.034 }[kind] || 0.024, top = my + 0.006, bot = my - 0.022 - dr * 0.9;
        c.fillStyle = ink(INK.mouth);
        if (kind === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.01, -w, bot - 0.01, -w, top); c.closePath(); c.fill(); }
        else if (kind === 'wail') blob(c, [[-w, top - 0.012], [0, top], [w, top - 0.012], [w * 0.6, bot], [0, bot - 0.004], [-w * 0.6, bot]]);
        else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.003);
        if (kind !== 'o') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.008, w * 0.5, 0.008); }
      }
      c.fillStyle = ink(INK.nose); blob(c, sym([[0, MW * 0.72], [MW * 0.34, MW * 0.66], [MW * 0.3, MW * 0.42], [0, MW * 0.22]]));
      c.fillStyle = ink('#7a5a48', 'print'); D2.ell(c, -0.012, MW * 0.6, 0.012, 0.007, 0.3);
      line(c, ink, INK.nose, 0.008, [[0, MW * 0.24], [0, my + 0.006]], false);
      c.translate(0, -dr);
    }, MW * 2.2, MW * 1.8 + dr, `${name} muzzle ${kind}`, { layer: { depth: 0.7 }, soft: 0.14 });
  };
  const muzzle = K.faces(MOUTHS, muzzlePiece, { parent: head, z: MZ, y: MY, name: `${name} muzzle`, back: furP(INK.muzzleDeep, 0.02) });
  for (const n of MOUTHS) muzzle.cards[n].position.y = MY - (DROP[n] ?? 0);
  K.card([[[0, -MW * 0.4], [MZ - ZF - T - GAP, -MW * 0.3], [MZ - ZF - T - GAP, MW * 0.4], [0, MW * 0.5]], furP(INK.muzzleDeep, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, y: MY, ry: PROFILE, name: `${name} muzzle fin`, rim: 0.003 });
  // ears
  const ER = R * 0.36;
  const earPiece = K.piece((c, ink) => { c.fillStyle = ink(fur); D2.ell(c, 0, ER, ER, ER); c.fillStyle = ink(INK.muzzleDeep); D2.ell(c, 0, ER * 1.02, ER * 0.58, ER * 0.58); }, ER * 2.2, ER * 2.1, `${name} ear`, { layer: { depth: 0.8 } });
  const ears = [-1, 1].map((sd) => {
    const p = pivot(head, sd * R * 0.7, CY + R * 0.62, ZF - 0.03, `${name} ear ${sd}`); p.rotation.set(0, sd * rad(10), -sd * rad(24), 'YXZ');
    const disc = K.card(earPiece, { parent: p, name: `${name} ear ${sd}`, back: furP(deep, 0.03) });
    const lobe = K.card([[[0, ER * 0.1], [-ER * 0.6, ER * 0.3], [-ER * 0.8, ER], [-ER * 0.6, ER * 1.7], [0, ER * 1.9]], furP(P2.shade(fur, -0.06), 0.03)], { parent: p, z: -T / 2 - GAP, ry: PROFILE, name: `${name} ear lobe ${sd}`, rim: 0.003 });
    slotted(9420 + (sd > 0 ? 1 : 0) + name.length * 2, disc, lobe);
    return p;
  });
  if (flower) {
    const fl = K.piece((c, ink) => { c.fillStyle = ink(INK.flower); for (let k = 0; k < 6; k++) P2.fillLeaf(c, 0, 0, 0.045, k * Math.PI / 3, 0.5); c.fillStyle = ink(INK.tie); D2.ell(c, 0, 0, 0.018, 0.018); }, 0.12, 0.12, `${name} flower`, { layer: { depth: 0.6 } });
    K.card(fl, { parent: ears[1], x: -ER * 0.5, y: ER * 0.2, z: T + GAP * 2, name: `${name} flower` });
  }

  const bear = {
    name, group: g, root, hop, tilt, neck, head, arms, legs, ears, face, muzzle, height, expr: null,
    setFace(n, open = false) { const f = BEAR_FACES[n]; if (!f) throw new Error(`bear: no expression "${n}"`); face.show(f.eye); muzzle.show(open ? f.talk : f.mouth); bear.expr = n; },
    /** pose: y (hop, world units), lean / sway (deg), headYaw / headPitch (+ down) / headRoll, armL / armR [swing, in],
     *  step (-1..1: the legs swing), sit (0..1: the legs forward), ear (deg). */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] / height : 0, (p.y ?? 0) / height, p.shake ? p.shake[1] / height : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(-4 + (p.headPitch ?? 0)) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(10) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0, sit = p.sit ?? 0;
      legs[0].rotation.x = -rad(26) * st - rad(80) * sit; legs[1].rotation.x = rad(26) * st - rad(80) * sit;
      for (let i = 0; i < 2; i++) ears[i].rotation.x = -rad(p.ear ?? 0);
    },
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    headR: R, clips: () => clips(g),
  };
  bear.setFace('happy'); bear.pose({});
  return bear;
}
