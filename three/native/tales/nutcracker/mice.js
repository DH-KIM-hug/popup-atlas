// 호두까기 인형 / the mice (copied from lion_mouse's mouse with options: colours, a crown and a cape for the mouse king,
// a scale): a paper model built in code (no generated images). The design follows 톡톡 동화극장's mouse
// (who she is, not its art): taupe, big round ears lined pink, pink cheeks, a cream belly, pink hands, feet and a long
// curly tail, a pointed snout with a black nose.
//
// Construction (papercraft mechanisms.md section 12), about 1.3 units tall to the ear tips, a third of the lion's face:
//   body   a frontal card (the belly) with its profile card right behind it (a T)
//   head   on a neck pivot (it turns to the lens while the body faces the way it goes; the neck is a tab of the
//          body's profile card with a small collar across it): a frontal FACE card with the
//          skull's profile right behind it (a T, so it reads from the side too), a snout plate on a stand-off with the
//          nose and the mouth on it, two big ears behind the top corners, turned outward (each a half cross: a disc
//          and a lobe behind it, so it reads from the side too)
//   limbs  arms on shoulder pivots beside the body (they meet in front of the chest to plead), flat foot pads
//   tail   a curl on its own pivot, a plane aside of the centre; a second, flat tail lies on the page while a paw pins it
// Faces and snout plates are REPLACEMENT cards, one per expression. The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
const BASE_INK = {
  mouse: '#a9a3a6', mouseLit: '#bcb6b8', mouseDeep: '#8e878b', mCream: '#f1e8e2', mSnout: '#d6ccc8', mPink: '#f2a69e', mPinkDeep: '#e58f88', mEar: '#f5b1a9', eye: '#2b1a12', white: '#fffaf0',
  mouth: '#8c2f28', tongue: '#f0918a',
};

const rad = (d) => d * Math.PI / 180;

/** Expressions: the face card (eyes, brows) + the snout plate (mouth); `talk` = the plate on a loud syllable. */
export const MOUSE_FACES = {
  happy:    { face: 'dot',   snout: 'smile', talk: 'open' },
  curious:  { face: 'big',   snout: 'o',     talk: 'open' },
  startled: { face: 'wide',  snout: 'wow',   talk: 'wow' },
  scared:   { face: 'fear',  snout: 'wavy',  talk: 'cry' },
  plead:    { face: 'shiny', snout: 'wavy',  talk: 'cry' },
  brave:    { face: 'firm',  snout: 'smile', talk: 'teeth' },
  relieved: { face: 'arc',   snout: 'smile', talk: 'grin' },
  joy:      { face: 'arc',   snout: 'grin',  talk: 'grin' },
  run:      { face: 'dot',   snout: 'grin',  talk: 'grin' },
};
export const TAIL_LEN = 2.0;          // the flat tail a paw pins to the page (units)

export function buildMouse(H, opt = {}) {
  const INK = { ...BASE_INK, ...(opt.ink || {}) }, NAME = opt.name || 'mouse';
  const K = actorKit(H, { T: 0.03, ppu: 330, edge: 0.01, edgeColor: '#cdbba9', depth: 0.28, shade: '#4a3020' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = NAME;
  const root = pivot(g, 0, 0, 0, 'mouse root'); root.scale.setScalar(opt.scale || 1);
  const hop = pivot(root, 0, 0, 0, 'mouse hop'), tilt = pivot(hop, 0, 0.1, 0, 'mouse tilt');    // leans about the hips; the body rides clear of the foot pads
  const Y = (y) => y - 0.05;                                                                 // mouse height -> tilt-local
  const fur = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.2, blurPx: 7 }); };

  // ---- the body: a frontal card and its profile behind it (a T) ----------------------------------------------------------
  const ZB = 0.07;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(INK.mouse); blob(c, sym([[0, 0.62], [0.15, 0.605], [0.245, 0.52], [0.3, 0.36], [0.305, 0.2], [0.24, 0.06], [0.12, 0.0], [0, 0.0]]));
    c.fillStyle = ink(INK.mCream); blob(c, sym([[0, 0.5], [0.13, 0.46], [0.2, 0.3], [0.165, 0.1], [0, 0.045]]));
  }, 0.7, 0.68, 'mouse body', { layer: { depth: 1.0 } });
  K.card(bodyFront, { y: Y(0.04), z: ZB, parent: tilt, name: 'mouse body', back: fur(INK.mouseDeep) });
  // the profile card carries the neck: a tab that goes up into the head (a tab in a slot: the skull turns on it)
  const SIDE = [[0.0, 0.0], [0.0, 0.6], [-0.03, 0.75], [-0.13, 0.75], [-0.16, 0.6], [-0.22, 0.52], [-0.31, 0.37], [-0.335, 0.2], [-0.27, 0.06], [-0.14, 0.0]];
  const bodySide = K.card([SIDE, (P) => { fur(P2.shade(INK.mouse, -0.04))(P); P.layer((c) => D2.ell(c, -0.2, 0.2, 0.13, 0.17), P2.shade(INK.mouse, 0.03), { depth: 0.8 }); P.layer((c) => blob(c, [[0.02, 0.5], [-0.07, 0.42], [-0.1, 0.26], [-0.06, 0.1], [0.02, 0.05]]), INK.mCream, { depth: 0.8 }); }],   // the haunch; the belly's edge
    { y: Y(0.04), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'mouse body side' });

  // ---- the feet: flat pads on the page, under the body ------------------------------------------------------------------
  const footPiece = K.piece((c, ink) => {
    c.fillStyle = ink(INK.mPink); D2.ell(c, 0, 0.13, 0.075, 0.13);
    c.fillStyle = ink(INK.mPinkDeep, 'print'); for (const x of [-0.035, 0, 0.035]) D2.ell(c, x, 0.215 - Math.abs(x) * 0.5, 0.012, 0.02);
  }, 0.2, 0.3, 'mouse foot', { layer: { depth: 0.6 }, soft: 0.12 });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.14, 0.022, 0.0, `mouse foot ${sd}`); p.rotation.y = sd * rad(12); K.card(footPiece, { parent: p, rx: Math.PI / 2, z: -0.03, name: `mouse foot ${sd}`, back: false, rim: 0.012 }); return p; });   // toes forward; the print shows on the upper lid

  // ---- the arms: on shoulder pivots beside the body ---------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.37);
    c.fillStyle = ink(INK.mouse); ribbon(c, [[0, 0], [0.012, -0.15], [0, -0.285]], 0.105, 0.085);
    c.fillStyle = ink(INK.mPink); D2.ell(c, 0, -0.31, 0.052, 0.056);
    c.translate(0, -0.37);
  }, 0.2, 0.46, 'mouse arm', { layer: { depth: 0.7 } });
  // (each arm's card is turned a little about its own length, elbow out: it reads from the side too, never edge-on)
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.262, Y(0.585), ZB + T + GAP + 0.03, `mouse arm ${sd}`); K.card(armPiece, { parent: p, y: -0.37, ry: sd * rad(32), name: `mouse arm ${sd}`, back: fur(INK.mouseDeep, 0.02) }); return p; });

  // ---- the tail: a curl on its own pivot; and the flat tail a paw pins to the page ---------------------------------------
  const tailP = pivot(tilt, 0, Y(0.1), ZB - T / 2 - GAP - 0.345, 'mouse tail');
  const tailPiece = K.piece((c, ink) => {
    c.fillStyle = ink(INK.mPink);
    ribbon(c, [[-0.03, 0.05], [-0.24, 0.03], [-0.5, 0.08], [-0.68, 0.26], [-0.66, 0.5], [-0.5, 0.63], [-0.36, 0.56], [-0.38, 0.42], [-0.48, 0.42]], 0.08, 0.042);
  }, 1.6, 0.8, 'mouse tail', { layer: { depth: 0.6 }, soft: 0.12 });
  K.card(tailPiece, { ry: PROFILE, parent: tailP, name: 'mouse tail' });
  const tailFlat = new THREE.Group(); tailFlat.name = 'mouse tail (pinned)';      // world space: the tale lays it from the paw to the mouse
  const flatPiece = K.piece((c, ink) => {
    c.fillStyle = ink(INK.mPink);
    ribbon(c, [[0, 0.02], [0.05, 0.3], [-0.06, 0.62], [0.05, 0.98], [-0.04, 1.36], [0.03, 1.72], [0.0, TAIL_LEN]], 0.08, 0.05);
  }, 0.4, TAIL_LEN + 0.08, 'mouse tail flat', { layer: { depth: 0.6 }, soft: 0.12 });
  K.card(flatPiece, { parent: tailFlat, rx: -Math.PI / 2, y: 0.02, name: 'mouse tail flat', back: false });   // its base at the group's origin, running along -z
  tailFlat.visible = false;

  // ---- the head ---------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(0.75), 0.03, 'mouse neck'), head = pivot(neck, 0, 0, 0, 'mouse head');
  const ZF = 0.15, FY = 0.08;                                   // the face card's plane (head z); its drawing sits FY above the card's base
  const FACE = sym([[0, 0.53], [0.23, 0.51], [0.39, 0.42], [0.43, 0.3], [0.35, 0.15], [0.21, 0.03], [0.09, -0.04], [0, -0.055]]);   // wide brow, narrow chin: a mouse, not a bear
  const EYE = [0.185, 0.31];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], hi = (r, dx = -0.02, dy = 0.024) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const browAt = (lift, tilt, w = 0.026) => line(c, ink, '#5e4a3c', w, [[x - sx * 0.068, y + lift + tilt * 0.036], [x + sx * 0.068, y + lift - tilt * 0.036]], false);   // tilt > 0: the inner end up
    if (kind === 'arc') { line(c, ink, INK.eye, 0.028, [[x - 0.064, y - 0.022], [x, y + 0.074], [x + 0.064, y - 0.022]]); return; }
    if (kind === 'wide' || kind === 'fear') {
      c.fillStyle = ink(INK.white); D2.ell(c, x, y, kind === 'wide' ? 0.076 : 0.072, kind === 'wide' ? 0.084 : 0.078);
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x - sx * 0.008, y + (kind === 'fear' ? 0.014 : 0.004), 0.037, 0.041); hi(0.013, -0.012, 0.026);
      browAt(kind === 'wide' ? 0.138 : 0.12, kind === 'wide' ? -0.25 : 1.15);
      return;
    }
    const r = kind === 'big' ? 0.062 : kind === 'shiny' ? 0.066 : 0.055;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.92, r * 1.06);
    hi(kind === 'shiny' ? 0.025 : 0.018); if (kind === 'shiny') hi(0.012, 0.022, -0.026);
    if (kind === 'big') browAt(sx > 0 ? 0.128 : 0.108, -0.2);
    if (kind === 'shiny') browAt(0.114, 1.1);
    if (kind === 'firm') browAt(0.1, -0.55, 0.029);
  };
  const FACE_KINDS = ['dot', 'big', 'wide', 'fear', 'shiny', 'firm', 'arc'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(INK.mouse); blob(c, FACE);
    c.fillStyle = ink(INK.mouseLit); blob(c, sym([[0, 0.49], [0.19, 0.46], [0.29, 0.36], [0.24, 0.22], [0, 0.15]]));       // a paler brow patch: the face is not one flat grey
    c.fillStyle = ink(INK.mPink); D2.ell(c, -0.3, 0.19, 0.068, 0.06); D2.ell(c, 0.3, 0.19, 0.068, 0.06);
    for (const sx of [-1, 1]) for (const [y0, y1, x1] of [[0.105, 0.125, 0.33], [0.08, 0.06, 0.29]]) line(c, ink, '#6a5444', 0.013, [[sx * 0.17, y0], [sx * x1, y1]], false);   // whiskers, printed
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -FY);
  }, 0.96, 0.66, `mouse face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(FACE_KINDS, facePiece, { parent: head, z: ZF, y: -FY, name: 'mouse face', back: fur(INK.mouseDeep, 0.03) });
  // the skull's profile behind the face (a T): the head has depth and reads from the side
  const skull = K.card([[[0, 0.1], [0, 0.5], [-0.16, 0.53], [-0.34, 0.45], [-0.43, 0.27], [-0.38, 0.09], [-0.17, 0.02]], (P) => {
    fur(P2.shade(INK.mouse, -0.03))(P);
    P.layer((c) => D2.ell(c, -0.06, 0.3, 0.036, 0.042), INK.eye, { depth: 0.5 });
    P.layer((c) => D2.ell(c, -0.07, 0.15, 0.05, 0.044), INK.mPink, { depth: 0.5 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'mouse skull' });
  // the neck, seen from the front: a small collar behind the reach of the turning face, slotted across the neck tab
  const collar = K.card([sym([[0, 0.25], [0.075, 0.24], [0.085, 0.1], [0.13, 0.0], [0, 0.0]]), fur(P2.shade(INK.mouse, -0.05), 0.03)], { parent: tilt, y: Y(0.57), z: 0.0, name: 'mouse collar', back: fur(INK.mouseDeep, 0.03), rim: 0.006 });
  slotted(9301, bodySide, skull, collar);
  // the snout: a small plate on a stand-off (the mouth and the nose on it), a fin behind it
  const SN = { smile: 0, o: 0, wavy: 0, open: 0.035, cry: 0.03, teeth: 0.045, grin: 0.05, wow: 0.06 }, SNY = 0.012, SNZ = ZF + 0.1;
  const snoutPiece = (name) => {
    const drop = SN[name];
    return K.piece((c, ink) => {
      c.translate(0, drop + SNY);
      c.fillStyle = ink(INK.mSnout); blob(c, sym([[0, 0.225], [0.085, 0.215], [0.15, 0.15], [0.135, 0.05 - drop * 0.6], [0.06, -drop], [0, -drop - 0.004]]));
      const my = 0.066;
      if (name === 'smile') line(c, ink, INK.eye, 0.021, [[-0.062, my + 0.012], [0, my - 0.042], [0.062, my + 0.012]]);
      else if (name === 'wavy') line(c, ink, INK.eye, 0.021, [[-0.072, my - 0.01], [-0.036, my + 0.014], [0, my - 0.012], [0.036, my + 0.014], [0.072, my - 0.01]], false);
      else if (name === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - 0.012, 0.025, 0.029); }
      else {
        const w = { open: 0.046, cry: 0.064, teeth: 0.06, grin: 0.078, wow: 0.05 }[name], top = my + 0.012, bot = my - 0.035 - drop * 0.9;
        c.fillStyle = ink(INK.mouth);
        if (name === 'grin' || name === 'teeth') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); }
        else if (name === 'cry') blob(c, [[-w, top - 0.02], [-w * 0.5, top], [0, top - 0.016], [w * 0.5, top], [w, top - 0.02], [w * 0.6, bot], [0, bot - 0.008], [-w * 0.6, bot]]);
        else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.006);
        if (name === 'teeth') { c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -0.027, top - 0.038, 0.025, 0.038, 0.004); D2.rect(c, 0.002, top - 0.038, 0.025, 0.038, 0.004); }
        else if (name !== 'cry') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.016, w * 0.55, 0.018); }
      }
      c.fillStyle = ink(INK.eye); D2.ell(c, 0, 0.176, 0.062, 0.05);                                     // the nose
      c.fillStyle = ink('#8a7466', 'print'); D2.ell(c, -0.02, 0.192, 0.016, 0.01, 0.4);
      c.translate(0, -drop - SNY);
    }, 0.4, 0.26 + drop, `mouse snout ${name}`, { layer: { depth: 0.7 }, soft: 0.14 });
  };
  const snout = K.faces(Object.keys(SN), snoutPiece, { parent: head, z: SNZ, y: 0.03, name: 'mouse snout', back: fur(INK.mouseDeep, 0.02) });
  for (const n of Object.keys(SN)) snout.cards[n].position.y = 0.03 - SNY - SN[n];
  K.card([[[0, 0.07], [0.1 - T - GAP * 1.6, 0.085], [0.1 - T - GAP * 1.6, 0.21], [0, 0.225]], fur(INK.mouseLit, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, y: 0.0, ry: PROFILE, name: 'mouse snout fin', rim: 0.006 });
  // the ears: big discs lined pink, behind the head's top corners, turned a little outward
  const earPiece = K.piece((c, ink) => { c.fillStyle = ink(INK.mouse); D2.ell(c, 0, 0.245, 0.245, 0.245); c.fillStyle = ink(INK.mEar); D2.ell(c, 0, 0.255, 0.17, 0.175); }, 0.52, 0.51, 'mouse ear', { layer: { depth: 0.8 } });
  const ears = [-1, 1].map((sd) => {
    const p = pivot(head, sd * 0.31, 0.3, ZF - 0.075, `mouse ear ${sd}`); p.rotation.set(-rad(8), sd * rad(14), -sd * rad(30), 'YXZ');
    const disc = K.card(earPiece, { parent: p, name: `mouse ear ${sd}`, back: fur(INK.mouseDeep, 0.03) });
    // a half cross: a lobe behind the disc, in the plane across it, so the ear is never a knife-thin stick from the side
    const lobe = K.card([[[0, 0.05], [-0.07, 0.07], [-0.14, 0.14], [-0.17, 0.245], [-0.14, 0.35], [-0.07, 0.42], [0, 0.44]], fur(P2.shade(INK.mouse, -0.06), 0.03)],
      { parent: p, z: -T / 2 - GAP, ry: PROFILE, name: `mouse ear lobe ${sd}`, rim: 0.006 });
    slotted(9310 + (sd > 0 ? 1 : 0), disc, lobe);
    return p;
  });
  // the mouse king: a gold crown on the head (a T with its side), a red cape behind the body
  if (opt.crown) {
    const cp = K.piece((c, ink) => {
      c.fillStyle = ink('#f0c44e'); c.beginPath(); c.moveTo(-0.2, 0); c.lineTo(-0.22, 0.2); c.lineTo(-0.12, 0.11); c.lineTo(-0.06, 0.26); c.lineTo(0, 0.13); c.lineTo(0.06, 0.26); c.lineTo(0.12, 0.11); c.lineTo(0.22, 0.2); c.lineTo(0.2, 0); c.closePath(); c.fill();
      c.fillStyle = ink('#e0473c', 'print'); D2.ell(c, 0, 0.06, 0.03, 0.03); c.fillStyle = ink('#5aa0d8', 'print'); D2.ell(c, -0.12, 0.05, 0.022, 0.022); D2.ell(c, 0.12, 0.05, 0.022, 0.022);
    }, 0.5, 0.32, 'mouse crown', { layer: { depth: 0.6 } });
    const crown = K.card(cp, { parent: head, y: 0.5, z: ZF - 0.06, rx: -0.12, name: 'mouse crown', back: fur('#c99a34', 0.02) });
    const cs = K.card([[[0, 0], [0, 0.2], [-0.2, 0.2], [-0.2, 0]], fur('#d9a83a', 0.02)], { parent: head, y: 0.5, z: ZF - 0.06 - T / 2 - GAP, ry: PROFILE, name: 'mouse crown side', rim: 0.006 });
    slotted(9320, crown, cs);
  }
  if (opt.cape) {
    const kp = K.piece((c, ink) => { c.fillStyle = ink(opt.cape); blob(c, sym([[0, 0.62], [0.2, 0.6], [0.3, 0.3], [0.36, 0.02], [0, 0.0]])); c.fillStyle = ink('#fbf3dc', 'print'); for (let k = -3; k <= 3; k++) D2.ell(c, k * 0.1, 0.05, 0.03, 0.03); }, 0.8, 0.68, 'mouse cape', { layer: { depth: 0.7 } });
    K.card(kp, { y: Y(0.04), z: ZB - 0.36, parent: tilt, name: 'mouse cape', back: fur(P2.shade(opt.cape, -0.2), 0.03) });
  }
  const ZC = ZF;

  const mouse = {
    group: g, root, hop, tilt, neck, head, arms, feet, tail: tailP, tailFlat, ears, face, snout, expr: null, mouthOpen: false,
    /** The expression by name (MOUSE_FACES); open = the mouth is on a loud syllable. */
    setFace(name, open = false) { const f = MOUSE_FACES[name]; if (!f) throw new Error(`mouse: no expression "${name}"`); face.show(f.face); snout.show(open ? f.talk : f.snout); mouse.expr = name; mouse.mouthOpen = open; },
    /**
     * Pose the rig. p: y (the hop, units up), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ = down) /
     * headRoll (deg), armL / armR: [swing (deg, + = forward and up), in (deg toward the middle)], tail (deg wag),
     * tailUp (deg), ear (deg: + pricked up, - laid back), step (-1..1: the feet apart along the way it goes), tuck 0..1 (feet tucked up in a
     * hop), shake: [dx, dz] (units: trembling).
     */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(-8 + (p.headPitch ?? 0)) - tilt.rotation.x * 0.7, 0, rad(p.headRoll ?? 0));   // the head stays up when the body leans
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-3, a[0])), 0, sd * rad(9) - sd * rad(a[1] ?? 0), 'ZXY'); };   // an arm never swings back through the body
      arm(0, p.armL); arm(1, p.armR);
      tailP.rotation.set(-rad(p.tailUp ?? 0), rad(32 + (p.tail ?? 0)), 0);
      for (let i = 0; i < 2; i++) { ears[i].rotation.x = -rad(8 - Math.max(-34, Math.min(6, p.ear ?? 0))); feet[i].position.z = (i ? 1 : -1) * 0.06 * (p.step ?? 0); feet[i].position.y = 0.022 + (p.tuck ?? 0) * 0.035; }
    },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = 0.28, z = ZC, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  mouse.setFace('happy'); mouse.pose({});
  return mouse;
}
