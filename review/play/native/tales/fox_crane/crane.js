// 여우와 두루미 / the crane: a paper model built in code (no generated images). Who she is follows 톡톡 동화극장's crane
// (cream-white, black flight feathers and tail, a red crown, a long beak, long slate legs: 다리가 길쭉길쭉), never its
// art. buildCrane(H, opts) is written with options so it can move into a shared cast library.
//
// Construction (papercraft mechanisms.md section 12), authored ~1.8 units tall and scaled (opts.scale, default 2):
//   legs   two long leg cards on hip pivots (they swing to walk), three-toed foot pads
//   body   an egg-shaped frontal card with its profile right behind it (a T); the profile carries the black tail
//   wings  frontal cards on shoulder pivots beside the body (white with black tips): they fold, lift and spread
//   neck   a profile S with a narrow frontal strip across it (a T) on a pivot at the shoulders: it bows to peck and sip
//   head   a frontal FACE card (one per expression) with the skull's profile behind it, the red crown on top, and the
//          BEAK as a cross (a profile card and a top card slotted along it: never a knife-thin sliver); the beak's
//          profile card is replaced to open it
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const CRANE_FACES = {
  happy:   { face: 'dot',   beak: 'shut', talk: 'open' },
  joy:     { face: 'arc',   beak: 'shut', talk: 'open' },
  hopeful: { face: 'big',   beak: 'shut', talk: 'open' },
  worried: { face: 'worry', beak: 'shut', talk: 'open' },
  sad:     { face: 'sad',   beak: 'shut', talk: 'open' },
  sorry:   { face: 'shiny', beak: 'shut', talk: 'open' },
  sip:     { face: 'shut',  beak: 'shut', talk: 'shut' },
};

export function buildCrane(H, { scale = 2, col = INK.crane, lit = INK.craneLit, deep = INK.craneDeep, black = INK.cBlack, red = INK.cRed, beakCol = INK.beak, legCol = INK.leg } = {}) {
  const K = actorKit(H, { T: 0.028, ppu: 190, edge: 0.008, edgeColor: '#ffffff', depth: 0.28, shade: '#5a4632' });
  const T = K.T, GAP = 0.012, root = new THREE.Group(); root.name = 'crane';
  const g = new THREE.Group(); g.scale.setScalar(scale); root.add(g);
  const HIP = 0.8;
  const hop = pivot(g, 0, 0, 0, 'crane hop');
  const tilt = pivot(hop, 0, HIP, 0, 'crane tilt');
  const plume = (c, k = 0.04) => (P) => { P.gradient(P2.shade(c, -k), P2.shade(c, k), 0); P.innerShade('#5a4632', { alpha: 0.16, blurPx: 7 }); };

  // ---- legs: long slate strips on hip pivots, the knee a little bump, three-toed feet ----------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, HIP);
    c.fillStyle = ink(legCol); ribbon(c, [[0, 0.02], [0.004, -0.36], [-0.004, -0.42], [0, -0.79]], 0.05, 0.042);
    c.fillStyle = ink(P2.shade(legCol, 0.12)); D2.ell(c, 0, -0.4, 0.034, 0.04);
    c.fillStyle = ink(col); D2.ell(c, 0, -0.02, 0.06, 0.1);        // white thigh feathers at the top
    c.translate(0, -HIP);
  }, 0.2, HIP + 0.1, 'crane leg', { layer: { depth: 0.6 }, soft: 0.12 });
  const footPiece = K.piece((c, ink) => { c.fillStyle = ink(legCol); for (const a of [-0.5, 0, 0.5]) ribbon(c, [[0, 0.02], [Math.sin(a) * 0.14, 0.02 + Math.cos(a) * 0.14]], 0.03, 0.022); D2.ell(c, 0, 0.03, 0.03, 0.03); }, 0.36, 0.2, 'crane foot', { layer: { depth: 0.5 }, soft: 0.1 });
  const legs = [-1, 1].map((sd) => {
    const p = pivot(hop, sd * 0.075, HIP, 0, `crane leg ${sd}`);
    K.card(legPiece, { parent: p, y: -HIP, ry: sd * rad(18), name: `crane leg ${sd}`, back: plume(P2.shade(legCol, -0.06)) });
    const f = pivot(p, 0, -HIP + 0.012, 0, `crane foot ${sd}`);
    K.card(footPiece, { parent: f, rx: Math.PI / 2, z: -0.03, name: `crane foot ${sd}`, back: false, rim: 0.006 });
    return { p, f };
  });

  // ---- the body (tilt-local: y from the hip) --------------------------------------------------------------------------
  const ZB = 0.05;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, sym([[0, 0.44], [0.13, 0.42], [0.21, 0.32], [0.23, 0.18], [0.19, 0.06], [0.1, -0.01], [0, -0.02]]).map(([x, y]) => [x, y + 0.03]));
    c.fillStyle = ink(lit); blob(c, sym([[0, 0.42], [0.08, 0.38], [0.11, 0.26], [0.06, 0.16], [0, 0.14]]).map(([x, y]) => [x, y + 0.03]));
  }, 0.52, 0.5, 'crane body', { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: -0.02, z: ZB, parent: tilt, name: 'crane body', back: plume(deep) });
  const SIDE = [[0.0, 0.0], [0.04, 0.2], [0.02, 0.4], [-0.08, 0.46], [-0.22, 0.42], [-0.36, 0.34], [-0.5, 0.24], [-0.6, 0.12], [-0.56, 0.04], [-0.4, 0.02], [-0.2, -0.02]];
  const bodySide = K.card([SIDE, (P) => {
    plume(P2.shade(col, -0.02))(P);
    P.layer((c) => blob(c, [[-0.28, 0.36], [-0.46, 0.27], [-0.62, 0.12], [-0.58, 0.02], [-0.44, 0.08], [-0.3, 0.2]]), black, { depth: 0.8 });   // the black tail
    P.layer((c) => blob(c, [[-0.06, 0.36], [-0.3, 0.32], [-0.44, 0.2], [-0.34, 0.12], [-0.1, 0.18]]), P2.shade(col, -0.06), { depth: 0.8 });     // the folded wing
  }], { y: -0.02, z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'crane body side' });

  // ---- wings: frontal cards on shoulder pivots ---------------------------------------------------------------------------
  const wingPiece = K.piece((c, ink) => {
    c.translate(0, 0.4);
    c.fillStyle = ink(col); blob(c, [[0, 0.0], [0.07, -0.04], [0.1, -0.16], [0.08, -0.3], [0.03, -0.36], [-0.03, -0.3], [-0.05, -0.14], [-0.04, -0.02]]);
    c.fillStyle = ink(black); blob(c, [[0.09, -0.22], [0.08, -0.32], [0.03, -0.38], [-0.03, -0.32], [-0.04, -0.24], [0.02, -0.27]]);
    c.fillStyle = ink(deep, 'print'); for (const y of [-0.1, -0.16]) D2.ell(c, 0.03, y, 0.05, 0.008, 0.3);
    c.translate(0, -0.4);
  }, 0.26, 0.44, 'crane wing', { layer: { depth: 0.7 } });
  const wings = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.215, 0.34, ZB + T + GAP + 0.02, `crane wing ${sd}`); K.card(wingPiece, { parent: p, y: -0.4, x: sd * 0.02, ry: sd * rad(24), rz: 0, name: `crane wing ${sd}`, back: plume(deep, 0.02) }); return p; });

  // ---- the neck and the head ------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, 0.36, 0.06, 'crane neck');
  const NECK = [[0.04, 0.0], [0.07, 0.12], [0.05, 0.26], [0.06, 0.42], [-0.02, 0.44], [-0.04, 0.3], [-0.03, 0.16], [-0.07, 0.02]];
  const neckSide = K.card([NECK, (P) => { plume(col)(P); P.layer((c) => blob(c, [[0.06, 0.2], [0.05, 0.42], [-0.02, 0.44], [-0.03, 0.24]]), black, { depth: 0.6 }); }], { parent: neck, ry: PROFILE, name: 'crane neck side' });
  const neckFront = K.card([sym([[0, 0.43], [0.035, 0.42], [0.04, 0.2], [0.05, 0.02], [0, 0.0]]), (P) => { plume(col)(P); P.layer((c) => D2.rect(c, -0.05, 0.2, 0.1, 0.24), black, { depth: 0.6 }); }], { parent: neck, z: 0.012, name: 'crane neck front', rim: 0.006 });
  slotted(9501, neckSide, neckFront, bodySide);
  const headYaw = pivot(neck, 0, 0.42, 0.02, 'crane head yaw'), head = pivot(headYaw, 0, 0, 0, 'crane head');
  const ZF = 0.07, FY = 0.07;
  const FACE = sym([[0, 0.24], [0.08, 0.235], [0.13, 0.19], [0.145, 0.11], [0.12, 0.04], [0.06, -0.01], [0, -0.02]]);
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.068, y = 0.115, hi = (r) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.008, y + 0.01, r, r); };
    const brow = (lift, tl) => line(c, ink, '#5a5046', 0.012, [[x - sx * 0.03, y + lift + tl * 0.016], [x + sx * 0.03, y + lift - tl * 0.016]], false);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.016, [[x - 0.034, y - 0.01], [x, y + 0.03], [x + 0.034, y - 0.01]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.016, [[x - 0.034, y + 0.008], [x, y - 0.02], [x + 0.034, y + 0.008]]); return; }
    const r = kind === 'big' ? 0.034 : kind === 'shiny' ? 0.036 : 0.03;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.92, r * 1.06); hi(kind === 'shiny' ? 0.01 : 0.008);
    if (kind === 'worry' || kind === 'sad' || kind === 'shiny') brow(0.05, 1.1);
    if (kind === 'big') brow(0.055, -0.2);
    if (kind === 'sad') line(c, ink, INK.eye, 0.01, [[x - 0.026, y - 0.034], [x + 0.026, y - 0.034]], false);
  };
  const FACE_KINDS = ['dot', 'arc', 'big', 'worry', 'sad', 'shiny', 'shut'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(col); blob(c, FACE);
    c.fillStyle = ink(red); blob(c, sym([[0, 0.25], [0.06, 0.245], [0.09, 0.2], [0.05, 0.175], [0, 0.17]]));   // the red crown
    c.fillStyle = ink(black); blob(c, sym([[0, 0.04], [0.07, 0.05], [0.12, 0.03], [0.07, -0.005], [0, -0.02]]));   // a dark throat
    c.fillStyle = ink(INK.pink, 'print'); D2.ell(c, -0.1, 0.07, 0.022, 0.016); D2.ell(c, 0.1, 0.07, 0.022, 0.016);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -FY);
  }, 0.34, 0.34, `crane face ${kind}`, { layer: { depth: 0.6 } });
  const face = K.faces(FACE_KINDS, facePiece, { parent: head, z: ZF, y: -FY, name: 'crane face', back: plume(deep, 0.03) });
  const skull = K.card([[[0, 0.0], [0.0, 0.22], [-0.08, 0.25], [-0.15, 0.2], [-0.16, 0.1], [-0.1, 0.01]], (P) => {
    plume(P2.shade(col, -0.02))(P);
    P.layer((c) => blob(c, [[0.0, 0.2], [-0.04, 0.25], [-0.1, 0.24], [-0.07, 0.18]]), red, { depth: 0.5 });
    P.layer((c) => D2.ell(c, -0.03, 0.12, 0.016, 0.018), INK.eye, { depth: 0.4 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'crane skull' });
  slotted(9502, skull, neckSide);
  // the beak: a cross. Profile cards (shut / open) + one top card slotted along them.
  const BL = 0.4, BZ = ZF + 0.005, BY = 0.075;
  const beakSide = (open) => K.piece((c, ink) => {
    c.translate(-BL / 2, 0.06);
    c.fillStyle = ink(beakCol); blob(c, [[0, 0.03], [BL * 0.5, 0.02], [BL, 0.0], [BL * 0.5, -0.004], [0, -0.004]], 0.5);
    if (open) { c.fillStyle = ink(INK.beakDeep); blob(c, [[0, 0.01], [BL * 0.45, -0.03], [BL * 0.92, -0.06], [BL * 0.45, -0.046], [0, -0.04]], 0.5); c.fillStyle = ink(INK.mouth); D2.ell(c, 0.02, -0.006, 0.03, 0.02); }
    else { c.fillStyle = ink(INK.beakDeep); blob(c, [[0, -0.006], [BL * 0.5, -0.008], [BL, 0.0], [BL * 0.5, -0.022], [0, -0.03]], 0.5); }
    c.translate(BL / 2, -0.06);
  }, BL + 0.08, 0.12, `crane beak ${open ? 'open' : 'shut'}`, { layer: { depth: 0.5 }, soft: 0.1 });
  const beakP = pivot(head, 0, BY, BZ, 'crane beak');
  const beak = K.faces(['shut', 'open'], (n) => beakSide(n === 'open'), { parent: beakP, ry: PROFILE, x: 0, y: -0.06, z: -0.02, name: 'crane beak', back: 'mirror', rim: 0.004 });
  for (const n of ['shut', 'open']) { beak.cards[n].position.set(0, -0.06, BL / 2); }
  const beakTop = K.card([[[-0.02, -BL * 0.5], [0, -BL], [0.02, -BL * 0.5], [0.032, 0.0], [-0.032, 0.0]], (P) => { P.gradient(P2.shade(beakCol, -0.06), P2.shade(beakCol, 0.06), 0); P.innerShade('#5a4632', { alpha: 0.12, blurPx: 5 }); }],
    { parent: beakP, rx: -Math.PI / 2, y: 0.0, z: 0.0, name: 'crane beak top', rim: 0.004 });   // lying along +z, print up
  slotted(9503, beakTop, beak.cards.shut, beak.cards.open, face.cards.dot);
  for (const n of FACE_KINDS) slotted(9503, face.cards[n]);
  // a wing-hand prop: what she carries rides the near wing's tip
  const hand = pivot(wings[1], 0.02, -0.34, 0.03, 'crane hand');

  const crane = {
    group: root, model: g, hop, tilt, neck, headYaw, head, legs, wings, face, beak, hand, scale, expr: null, mouthOpen: false,
    setFace(name, open = false) { const f = CRANE_FACES[name]; if (!f) throw new Error(`crane: no expression "${name}"`); face.show(f.face); beak.show(open ? f.talk : f.beak); crane.expr = name; crane.mouthOpen = open; },
    /** p: y, lean (deg forward, about the hips), sway, neck (deg forward bow), headYaw / headPitch (+ = down) / headRoll,
     *  wingL / wingR [lift (deg out from the body), swing (deg forward)], step (-1..1 legs apart), tuck 0..1 (knees up in
     *  a hop), shake [dx, dz]. */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.set(rad(p.neck ?? 0), 0, 0);
      headYaw.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - neck.rotation.x * 0.55, 0, rad(p.headRoll ?? 0));
      const wing = (i, a = [0, 0]) => { const sd = i ? 1 : -1; wings[i].rotation.set(-rad(a[1] ?? 0), 0, sd * rad(4 + (a[0] ?? 0)), 'XYZ'); };
      wing(0, p.wingL); wing(1, p.wingR);
      const st = p.step ?? 0, tk = p.tuck ?? 0;
      legs.forEach((L, i) => { const sd = i ? 1 : -1; L.p.rotation.x = rad(sd * 22 * st + 30 * tk); L.f.rotation.x = -rad(sd * 22 * st + 30 * tk); });
    },
    headPoint(x = 0, y = 0.12, z = ZF, out = new THREE.Vector3()) { root.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    beakTip(out = new THREE.Vector3()) { root.updateMatrixWorld(true); return beakP.localToWorld(out.set(0, 0.0, BL + 0.02)); },
    beakRoot(out = new THREE.Vector3()) { root.updateMatrixWorld(true); return beakP.localToWorld(out.set(0, 0.0, 0.04)); },
    clips: () => clips(g),
  };
  crane.setFace('happy'); crane.pose({});
  return crane;
}
