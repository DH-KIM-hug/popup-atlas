// 토끼와 거북이 / the rabbit: a paper model built in code (no generated images), in the lion_mouse manner (the mouse's
// construction, papercraft mechanisms.md section 12): a snow-white rabbit with long pink-lined ears, a cream belly, big
// flat feet, a cotton tail and a red neckerchief (a quick, cocky racer).
//   body   a frontal card (the belly) with its profile card behind it (a T); the haunch printed on the profile
//   head   on a neck pivot: a frontal FACE card (replacement, one per expression) with the skull's profile behind it,
//          a muzzle plate on a stand-off (replacement mouths), two long ears on their own pivots (each a disc and a
//          lobe across it: a half cross); "귀를 쭉~" swaps in longer ear cards (paper does not stretch)
//   limbs  arms on shoulder pivots; big flat foot pads; the tail a cotton puff (a half cross) at the hips
// buildRabbit(H, { scale, coat, scarf }) -> the rig; the model faces +z, its feet at the group origin.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the face card (eyes, brows) + the muzzle card (mouth); `talk` = the muzzle on a loud syllable. */
export const RABBIT_FACES = {
  happy:    { face: 'dot',   mouth: 'smile', talk: 'open' },
  smug:     { face: 'smug',  mouth: 'smirk', talk: 'grin' },
  laugh:    { face: 'arc',   mouth: 'grin',  talk: 'grin' },
  drowsy:   { face: 'half',  mouth: 'smile', talk: 'yawn' },
  yawn:     { face: 'shut',  mouth: 'yawn',  talk: 'yawn' },
  sleep:    { face: 'sleep', mouth: 'smile', talk: 'o' },
  dream:    { face: 'arc',   mouth: 'grin',  talk: 'chomp' },
  startled: { face: 'wide',  mouth: 'o',     talk: 'wow' },
  run:      { face: 'firm',  mouth: 'grin',  talk: 'grin' },
  sheepish: { face: 'shy',   mouth: 'smile', talk: 'open' },
};

export function buildRabbit(H, { scale = 1.3, coat = INK.coat, scarf = INK.scarf } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 300, edge: 0.01, edgeColor: '#e6ddcf', depth: 0.28, shade: '#5a4632' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = 'rabbit';
  const inner = pivot(g, 0, 0, 0, 'rabbit scale'); inner.scale.setScalar(scale);
  const hop = pivot(inner, 0, 0, 0, 'rabbit hop'), tilt = pivot(hop, 0, 0.1, 0, 'rabbit tilt');
  const Y = (y) => y - 0.05;
  const deep = P2.shade(coat, -0.1), lit = P2.shade(coat, 0.04);
  const fur = (col, k = 0.04) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#5a4632', { alpha: 0.16, blurPx: 7 }); };

  // ---- the body (a T) ---------------------------------------------------------------------------------------------------
  const ZB = 0.07;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, sym([[0, 0.64], [0.16, 0.62], [0.27, 0.52], [0.33, 0.34], [0.33, 0.18], [0.26, 0.05], [0.13, 0.0], [0, 0.0]]));
    c.fillStyle = ink(INK.cream); blob(c, sym([[0, 0.5], [0.14, 0.46], [0.21, 0.3], [0.17, 0.1], [0, 0.04]]));
  }, 0.75, 0.7, 'rabbit body', { layer: { depth: 1.0 } });
  K.card(bodyFront, { y: Y(0.04), z: ZB, parent: tilt, name: 'rabbit body', back: fur(deep) });
  const SIDE = [[0.0, 0.0], [0.0, 0.62], [-0.03, 0.77], [-0.14, 0.77], [-0.17, 0.62], [-0.25, 0.52], [-0.36, 0.36], [-0.39, 0.18], [-0.31, 0.04], [-0.16, 0.0]];
  const bodySide = K.card([SIDE, (P) => { fur(P2.shade(coat, -0.03))(P); P.layer((c) => D2.ell(c, -0.22, 0.2, 0.15, 0.19), lit, { depth: 0.8 }); P.layer((c) => blob(c, [[0.02, 0.5], [-0.07, 0.42], [-0.1, 0.26], [-0.06, 0.1], [0.02, 0.05]]), INK.cream, { depth: 0.8 }); }],
    { y: Y(0.04), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'rabbit body side' });
  // the neckerchief: a red triangle on the chest, knotted
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(scarf); blob(c, [[-0.2, 0.2], [0.2, 0.2], [0.03, -0.05], [0, -0.08], [-0.03, -0.05]]);
    c.fillStyle = ink(INK.scarfDeep); D2.ell(c, 0, 0.17, 0.06, 0.05);
    c.fillStyle = ink(P2.shade(scarf, 0.18), 'print'); for (const [x, y] of [[-0.1, 0.13], [0.08, 0.1], [0, 0.03]]) D2.ell(c, x, y, 0.018, 0.018);
  }, 0.5, 0.36, 'rabbit scarf', { layer: { depth: 0.7 } }), { parent: tilt, y: Y(0.46), z: ZB + T + GAP, name: 'rabbit scarf', back: fur(INK.scarfDeep), rim: 0.006 });

  // ---- the feet: long flat pads ------------------------------------------------------------------------------------------
  const footPiece = K.piece((c, ink) => {
    c.fillStyle = ink(coat); D2.ell(c, 0, 0.17, 0.085, 0.17);
    c.fillStyle = ink(INK.pink, 'print'); for (const x of [-0.035, 0, 0.035]) D2.ell(c, x, 0.29 - Math.abs(x) * 0.5, 0.014, 0.022);
  }, 0.22, 0.38, 'rabbit foot', { layer: { depth: 0.6 }, soft: 0.12 });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.15, 0.022, 0.0, `rabbit foot ${sd}`); p.rotation.y = sd * rad(10); K.card(footPiece, { parent: p, rx: Math.PI / 2, z: -0.06, name: `rabbit foot ${sd}`, back: false, rim: 0.012 }); return p; });

  // ---- the arms ----------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.37);
    c.fillStyle = ink(coat); ribbon(c, [[0, 0], [0.012, -0.15], [0, -0.29]], 0.11, 0.09);
    c.fillStyle = ink(lit); D2.ell(c, 0, -0.31, 0.056, 0.058);
    c.translate(0, -0.37);
  }, 0.2, 0.46, 'rabbit arm', { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.29, Y(0.6), ZB + T + GAP + 0.03, `rabbit arm ${sd}`); K.card(armPiece, { parent: p, y: -0.37, ry: sd * rad(32), name: `rabbit arm ${sd}`, back: fur(deep, 0.02) }); return p; });

  // ---- the tail: a cotton puff, a half cross at the hips --------------------------------------------------------------------
  const tailP = pivot(tilt, 0, Y(0.16), ZB - T / 2 - GAP - 0.39, 'rabbit tail');
  const puff = (c, ink) => { c.fillStyle = ink(INK.white); for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; D2.ell(c, Math.cos(a) * 0.06, 0.12 + Math.sin(a) * 0.06, 0.07, 0.07); } D2.ell(c, 0, 0.12, 0.08, 0.08); };
  const tailA = K.card(K.piece(puff, 0.34, 0.3, 'rabbit tail', { layer: { depth: 0.5 } }), { parent: tailP, name: 'rabbit tail', rim: 0.006 });
  const tailB = K.card(K.piece(puff, 0.34, 0.3, 'rabbit tail side', { layer: { depth: 0.5 } }), { parent: tailP, ry: PROFILE, name: 'rabbit tail side', rim: 0.006 });
  slotted(9401, tailA, tailB);

  // ---- the head ----------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(0.77), 0.03, 'rabbit neck'), head = pivot(neck, 0, 0, 0, 'rabbit head');
  const ZF = 0.15, FY = 0.08;
  const FACE = sym([[0, 0.55], [0.22, 0.53], [0.37, 0.45], [0.43, 0.3], [0.4, 0.15], [0.3, 0.03], [0.15, -0.04], [0, -0.06]]);
  const EYE = [0.175, 0.3];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], hi = (r, dx = -0.02, dy = 0.024) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const browAt = (lift, tl, w = 0.024) => line(c, ink, INK.brow, w, [[x - sx * 0.066, y + lift + tl * 0.036], [x + sx * 0.066, y + lift - tl * 0.036]], false);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.028, [[x - 0.064, y - 0.022], [x, y + 0.074], [x + 0.064, y - 0.022]]); return; }
    if (kind === 'sleep') { line(c, ink, INK.eye, 0.026, [[x - 0.064, y + 0.02], [x, y - 0.045], [x + 0.064, y + 0.02]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.026, [[x + sx * 0.06, y + 0.05], [x - sx * 0.05, y], [x + sx * 0.06, y - 0.045]], false); browAt(0.11, 0.6); return; }
    if (kind === 'wide') {
      c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.078, 0.086);
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x - sx * 0.008, y + 0.004, 0.038, 0.042); hi(0.013, -0.012, 0.026);
      browAt(0.14, -0.2); return;
    }
    if (kind === 'half') {
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.01, 0.05, 0.04);
      c.fillStyle = ink(coat); c.beginPath(); c.rect(x - 0.08, y - 0.005, 0.16, 0.08); c.fill();
      line(c, ink, INK.eye, 0.022, [[x - 0.07, y - 0.002], [x + 0.07, y - 0.002]], false); return;
    }
    const r = kind === 'shy' ? 0.05 : 0.056;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.92, r * 1.06); hi(0.018);
    if (kind === 'smug') { c.fillStyle = ink(coat); c.beginPath(); c.rect(x - 0.08, y + 0.012, 0.16, 0.07); c.fill(); line(c, ink, INK.eye, 0.022, [[x - 0.07, y + 0.014], [x + 0.07, y + 0.014]], false); browAt(0.1, -0.35); }
    if (kind === 'firm') browAt(0.1, -0.55, 0.027);
    if (kind === 'shy') browAt(0.11, 1.0);
  };
  const FACE_KINDS = ['dot', 'smug', 'arc', 'half', 'shut', 'sleep', 'wide', 'firm', 'shy'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(coat); blob(c, FACE);
    c.fillStyle = ink(lit); blob(c, sym([[0, 0.5], [0.18, 0.47], [0.28, 0.37], [0.24, 0.23], [0, 0.16]]));
    c.fillStyle = ink(INK.pink); D2.ell(c, -0.29, 0.17, 0.07, 0.055); D2.ell(c, 0.29, 0.17, 0.07, 0.055);
    for (const sx of [-1, 1]) for (const [y0, y1, x1] of [[0.105, 0.125, 0.36], [0.08, 0.06, 0.32]]) line(c, ink, '#b9aa98', 0.012, [[sx * 0.17, y0], [sx * x1, y1]], false);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    if (kind === 'shy') { c.fillStyle = ink(INK.pinkDeep, 'print'); for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) D2.rect(c, sx * 0.29 - 0.04 + k * 0.03, 0.15, 0.012, 0.04, 0.006); }
    c.translate(0, -FY);
  }, 0.96, 0.68, `rabbit face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(FACE_KINDS, facePiece, { parent: head, z: ZF, y: -FY, name: 'rabbit face', back: fur(deep, 0.03) });
  const skull = K.card([[[0, 0.1], [0, 0.52], [-0.16, 0.55], [-0.34, 0.46], [-0.42, 0.28], [-0.37, 0.09], [-0.17, 0.02]], (P) => {
    fur(P2.shade(coat, -0.03))(P);
    P.layer((c) => D2.ell(c, -0.06, 0.3, 0.034, 0.04), INK.eye, { depth: 0.5 });
    P.layer((c) => D2.ell(c, -0.08, 0.15, 0.05, 0.042), INK.pink, { depth: 0.5 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'rabbit skull' });
  const collar = K.card([sym([[0, 0.25], [0.08, 0.24], [0.09, 0.1], [0.14, 0.0], [0, 0.0]]), fur(P2.shade(coat, -0.05), 0.03)], { parent: tilt, y: Y(0.58), z: 0.0, name: 'rabbit collar', back: fur(deep, 0.03), rim: 0.006 });
  slotted(9402, bodySide, skull, collar);
  // the muzzle: replacement plates (the mouth, the nose, the two front teeth)
  const MZ = { smile: 0, smirk: 0, o: 0, open: 0.035, grin: 0.05, wow: 0.06, yawn: 0.1, chomp: 0.045 }, SNY = 0.012, SNZ = ZF + 0.1;
  const mouthPiece = (name) => {
    const drop = MZ[name];
    return K.piece((c, ink) => {
      c.translate(0, drop + SNY);
      c.fillStyle = ink(INK.white); blob(c, sym([[0, 0.2], [0.09, 0.2], [0.155, 0.13], [0.14, 0.04 - drop * 0.6], [0.06, -drop], [0, -drop - 0.004]]));
      const my = 0.07;
      if (name === 'smile' || name === 'smirk') {
        const up = name === 'smirk';
        line(c, ink, INK.eye, 0.019, [[-0.07, my + (up ? -0.005 : 0.012)], [0, my - 0.03], [0.07, my + (up ? 0.03 : 0.012)]]);
        c.fillStyle = ink(INK.tooth); D2.rect(c, -0.026, my - 0.072, 0.024, 0.044, 0.005); D2.rect(c, 0.002, my - 0.072, 0.024, 0.044, 0.005);
      } else if (name === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - 0.012, 0.026, 0.03); }
      else {
        const w = { open: 0.048, grin: 0.08, wow: 0.05, yawn: 0.07, chomp: 0.06 }[name], top = my + 0.012, bot = my - 0.035 - drop * 0.9;
        c.fillStyle = ink(INK.mouth);
        if (name === 'grin' || name === 'chomp') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); }
        else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.006);
        c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.016, w * 0.55, 0.018);
        c.fillStyle = ink(INK.tooth, 'print'); D2.rect(c, -0.026, top - 0.04, 0.024, 0.04, 0.005); D2.rect(c, 0.002, top - 0.04, 0.024, 0.04, 0.005);
      }
      c.fillStyle = ink(INK.nose); blob(c, [[-0.05, 0.19], [0.05, 0.19], [0.0, 0.14]]);
      c.translate(0, -drop - SNY);
    }, 0.42, 0.26 + drop, `rabbit mouth ${name}`, { layer: { depth: 0.7 }, soft: 0.14 });
  };
  const mouth = K.faces(Object.keys(MZ), mouthPiece, { parent: head, z: SNZ, y: 0.03, name: 'rabbit mouth', back: fur(deep, 0.02) });
  for (const n of Object.keys(MZ)) mouth.cards[n].position.y = 0.03 - SNY - MZ[n];
  K.card([[[0, 0.07], [0.1 - T - GAP * 1.6, 0.085], [0.1 - T - GAP * 1.6, 0.2], [0, 0.215]], fur(lit, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, y: 0.0, ry: PROFILE, name: 'rabbit muzzle fin', rim: 0.006 });
  // the ears: long discs lined pink, on pivots at the top of the head; a longer pair for "쭉~"
  const earPiece = (L) => K.piece((c, ink) => { c.fillStyle = ink(coat); D2.ell(c, 0, L / 2, 0.13, L / 2); c.fillStyle = ink(INK.earIn); D2.ell(c, 0, L / 2 + 0.02, 0.07, L / 2 - 0.08); }, 0.3, L + 0.04, 'rabbit ear', { layer: { depth: 0.8 } });
  const EARS = { short: earPiece(0.66), long: earPiece(0.94) };
  const ears = [-1, 1].map((sd) => {
    const p = pivot(head, sd * 0.15, 0.5, ZF - 0.07, `rabbit ear ${sd}`); p.rotation.set(-rad(6), sd * rad(10), -sd * rad(10), 'YXZ');
    const cards = {};
    for (const [k, pc] of Object.entries(EARS)) {
      const L = k === 'long' ? 0.94 : 0.66;
      const disc = K.card(pc, { parent: p, name: `rabbit ear ${k} ${sd}`, back: fur(deep, 0.03) });
      const lobe = K.card([[[0, 0.06], [-0.06, 0.12], [-0.08, L * 0.5], [-0.06, L - 0.1], [0, L - 0.04]], fur(P2.shade(coat, -0.06), 0.03)], { parent: p, z: -T / 2 - GAP, ry: PROFILE, name: `rabbit ear lobe ${k} ${sd}`, rim: 0.006 });
      slotted(9410 + (sd > 0 ? 1 : 0) + (k === 'long' ? 2 : 0), disc, lobe);
      cards[k] = [disc, lobe];
    }
    return { p, cards };
  });

  const rabbit = {
    group: g, inner, hop, tilt, neck, head, arms, feet, tail: tailP, ears, face, mouth, expr: null, mouthOpen: false, scale,
    setFace(name, open = false) { const f = RABBIT_FACES[name]; if (!f) throw new Error(`rabbit: no expression "${name}"`); face.show(f.face); mouth.show(open ? f.talk : f.mouth); rabbit.expr = name; rabbit.mouthOpen = open; },
    /** p: y, lean, sway, headYaw, headPitch (+ down), headRoll, armL / armR [swing, in], tail, ear (deg: + up, - swept back),
     *  earSplay (deg), long (true: the stretched ears), step (-1..1), tuck 0..1, shake [dx, dz] */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(-6 + (p.headPitch ?? 0)) - tilt.rotation.x * 0.7, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-3, a[0])), 0, sd * rad(9) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      tailP.rotation.set(0, rad(p.tail ?? 0), 0);
      const long = !!p.long;
      ears.forEach((e, i) => {
        const sd = i ? 1 : -1;
        e.p.rotation.set(-rad(6 - (p.ear ?? 0)), sd * rad(10), -sd * rad(10 + (p.earSplay ?? 0)), 'YXZ');
        for (const [k, cs] of Object.entries(e.cards)) for (const c of cs) c.visible = (k === 'long') === long;
      });
      for (let i = 0; i < 2; i++) { feet[i].position.z = (i ? 1 : -1) * 0.07 * (p.step ?? 0); feet[i].position.y = 0.022 + (p.tuck ?? 0) * 0.04; }
    },
    headPoint(x = 0, y = 0.28, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  rabbit.setFace('happy'); rabbit.pose({});
  return rabbit;
}
