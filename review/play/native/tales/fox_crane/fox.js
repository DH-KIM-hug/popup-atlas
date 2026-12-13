// 여우와 두루미 / the fox: a paper model built in code (no generated images). Who he is follows 톡톡 동화극장's fox
// (russet orange, a cream chest and cheeks, dark socks, pointed ears with dark tips, a big bushy tail with a cream tip),
// never its art. buildFox(H, opts) is written with options so it can move into a shared cast library.
//
// Construction (papercraft mechanisms.md section 12), authored ~1.3 units tall and scaled (opts.scale, default 2):
//   body   a frontal card (the cream chest) with its profile card right behind it (a T)
//   head   on a neck pivot: a frontal FACE card (one per expression) with the skull's profile behind it (a T), a
//          pointed SNOUT plate on a stand-off (one per mouth: the nose and the mouth on it), two pointed ears behind
//          the top corners (each a half cross: a triangle and a lobe across it)
//   limbs  arms on shoulder pivots beside the body, flat dark foot pads
//   tail   a big bushy plume on its own pivot, turned off the centre plane so it is never edge-on (it wags)
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the face card (eyes, brows) + the snout plate (mouth); `talk` = the plate on a loud syllable. */
export const FOX_FACES = {
  happy:   { face: 'dot',     snout: 'smile',  talk: 'open' },
  sly:     { face: 'sly',     snout: 'smirk',  talk: 'grin' },
  eager:   { face: 'arc',     snout: 'grin',   talk: 'grin' },
  amazed:  { face: 'wide',    snout: 'o',      talk: 'wow' },
  curious: { face: 'big',     snout: 'o',      talk: 'open' },
  sniff:   { face: 'shut',    snout: 'o',      talk: 'o' },
  stuck:   { face: 'squeeze', snout: 'wavy',   talk: 'cry' },
  sad:     { face: 'sad',     snout: 'wavy',   talk: 'cry' },
  sorry:   { face: 'shiny',   snout: 'wavy',   talk: 'open' },
  lick:    { face: 'arc',     snout: 'tongue', talk: 'tongue' },
};

export function buildFox(H, { scale = 2, col = INK.fox, lit = INK.foxLit, deep = INK.foxDeep, cream = INK.fCream, dark = INK.fDark } = {}) {
  const K = actorKit(H, { T: 0.028, ppu: 200, edge: 0.008, edgeColor: '#f2b27c', depth: 0.28, shade: '#4a2412' });
  const T = K.T, GAP = 0.012, root = new THREE.Group(); root.name = 'fox';
  const g = new THREE.Group(); g.scale.setScalar(scale); root.add(g);
  const hop = pivot(g, 0, 0, 0, 'fox hop'), tilt = pivot(hop, 0, 0.1, 0, 'fox tilt');
  const Y = (y) => y - 0.05;
  const fur = (c, k = 0.05) => (P) => { P.gradient(P2.shade(c, -k), P2.shade(c, k), 0); P.innerShade('#4a2412', { alpha: 0.2, blurPx: 7 }); };

  // ---- the body ------------------------------------------------------------------------------------------------------
  const ZB = 0.07;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, sym([[0, 0.6], [0.14, 0.59], [0.23, 0.5], [0.28, 0.34], [0.285, 0.18], [0.23, 0.05], [0.12, 0.0], [0, 0.0]]));
    c.fillStyle = ink(cream); blob(c, sym([[0, 0.56], [0.1, 0.52], [0.16, 0.36], [0.14, 0.14], [0.07, 0.04], [0, 0.03]]));
  }, 0.66, 0.66, 'fox body', { layer: { depth: 1.0 } });
  K.card(bodyFront, { y: Y(0.04), z: ZB, parent: tilt, name: 'fox body', back: fur(deep) });
  const SIDE = [[0.0, 0.0], [0.0, 0.58], [-0.03, 0.74], [-0.13, 0.74], [-0.16, 0.6], [-0.22, 0.5], [-0.3, 0.35], [-0.32, 0.18], [-0.26, 0.05], [-0.14, 0.0]];
  const bodySide = K.card([SIDE, (P) => { fur(P2.shade(col, -0.04))(P); P.layer((c) => D2.ell(c, -0.19, 0.19, 0.12, 0.16), P2.shade(col, 0.04), { depth: 0.8 }); P.layer((c) => blob(c, [[0.02, 0.5], [-0.06, 0.42], [-0.09, 0.26], [-0.05, 0.1], [0.02, 0.05]]), cream, { depth: 0.8 }); }],
    { y: Y(0.04), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'fox body side' });

  // ---- feet and arms ---------------------------------------------------------------------------------------------------
  const footPiece = K.piece((c, ink) => { c.fillStyle = ink(dark); D2.ell(c, 0, 0.13, 0.08, 0.13); c.fillStyle = ink(P2.shade(dark, 0.2), 'print'); for (const x of [-0.035, 0, 0.035]) D2.ell(c, x, 0.215 - Math.abs(x) * 0.5, 0.012, 0.02); }, 0.2, 0.3, 'fox foot', { layer: { depth: 0.6 }, soft: 0.12 });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.13, 0.022, 0.0, `fox foot ${sd}`); p.rotation.y = sd * rad(12); K.card(footPiece, { parent: p, rx: Math.PI / 2, z: -0.03, name: `fox foot ${sd}`, back: false, rim: 0.01 }); return p; });
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.37);
    c.fillStyle = ink(col); ribbon(c, [[0, 0], [0.012, -0.15], [0, -0.27]], 0.11, 0.09);
    c.fillStyle = ink(dark); D2.ell(c, 0, -0.3, 0.056, 0.06);
    c.translate(0, -0.37);
  }, 0.2, 0.46, 'fox arm', { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.25, Y(0.57), ZB + T + GAP + 0.03, `fox arm ${sd}`); K.card(armPiece, { parent: p, y: -0.37, ry: sd * rad(32), name: `fox arm ${sd}`, back: fur(deep, 0.02) }); return p; });

  // ---- the tail: a big bushy plume (복슬복슬) --------------------------------------------------------------------------
  const tailP = pivot(tilt, 0, Y(0.12), ZB - T / 2 - GAP - 0.33, 'fox tail');
  const tailPiece = K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, [[0.0, 0.02], [-0.2, -0.02], [-0.45, 0.06], [-0.62, 0.26], [-0.7, 0.5], [-0.62, 0.72], [-0.46, 0.8], [-0.32, 0.7], [-0.26, 0.5], [-0.18, 0.3], [-0.04, 0.16]]);
    c.fillStyle = ink(lit); blob(c, [[-0.24, 0.08], [-0.45, 0.16], [-0.56, 0.36], [-0.46, 0.4], [-0.3, 0.26]]);
    c.fillStyle = ink(cream); blob(c, [[-0.66, 0.56], [-0.7, 0.66], [-0.62, 0.76], [-0.48, 0.81], [-0.36, 0.74], [-0.42, 0.66], [-0.55, 0.62]]);
    c.fillStyle = ink(deep, 'print'); for (const [x, y, a] of [[-0.38, 0.22, 0.8], [-0.5, 0.42, 1.2], [-0.58, 0.56, 1.5]]) D2.ell(c, x, y, 0.07, 0.014, a);
  }, 1.6, 0.86, 'fox tail', { layer: { depth: 0.7 }, soft: 0.16 });
  K.card(tailPiece, { ry: PROFILE, parent: tailP, name: 'fox tail' });

  // ---- the head ----------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(0.74), 0.03, 'fox neck'), head = pivot(neck, 0, 0, 0, 'fox head');
  const ZF = 0.15, FY = 0.1;
  const FACE = sym([[0, 0.5], [0.2, 0.48], [0.34, 0.4], [0.4, 0.26], [0.46, 0.08], [0.3, 0.04], [0.16, -0.04], [0, -0.06]]);   // wide cheek ruffs, a narrow chin
  const EYE = [0.16, 0.27];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], hi = (r, dx = -0.02, dy = 0.022) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const browAt = (lift, tl, w = 0.024) => line(c, ink, dark, w, [[x - sx * 0.064, y + lift + tl * 0.034], [x + sx * 0.064, y + lift - tl * 0.034]], false);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.026, [[x - 0.06, y - 0.02], [x, y + 0.064], [x + 0.06, y - 0.02]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.026, [[x - 0.06, y + 0.01], [x, y - 0.04], [x + 0.06, y + 0.01]]); browAt(0.1, 0.3); return; }
    if (kind === 'squeeze') { line(c, ink, INK.eye, 0.026, [[x + sx * 0.06, y + 0.05], [x - sx * 0.045, y], [x + sx * 0.06, y - 0.05]], false); browAt(0.11, 0.9); return; }
    if (kind === 'sly') {
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.006, 0.05, 0.05); hi(0.015);
      c.fillStyle = ink(deep); c.beginPath(); c.moveTo(x - 0.075, y + 0.008 - sx * 0.01); c.lineTo(x + 0.075, y + 0.008 + sx * 0.01); c.lineTo(x + 0.075, y + 0.09); c.lineTo(x - 0.075, y + 0.09); c.closePath(); c.fill();   // a heavy lid
      browAt(0.1, -0.5); return;
    }
    if (kind === 'wide') {
      c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.072, 0.08);
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.038, 0.042); hi(0.013, -0.012, 0.024); browAt(0.135, -0.2); return;
    }
    const r = kind === 'big' ? 0.06 : kind === 'shiny' ? 0.064 : 0.052;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.92, r * 1.06);
    hi(kind === 'shiny' ? 0.024 : 0.017); if (kind === 'shiny') hi(0.011, 0.02, -0.024);
    if (kind === 'big') browAt(sx > 0 ? 0.12 : 0.1, -0.2);
    if (kind === 'shiny' || kind === 'sad') browAt(0.105, 1.1);
  };
  const FACE_KINDS = ['dot', 'sly', 'arc', 'wide', 'big', 'shut', 'squeeze', 'sad', 'shiny'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(col); blob(c, FACE);
    c.fillStyle = ink(lit); blob(c, sym([[0, 0.46], [0.16, 0.43], [0.24, 0.34], [0.2, 0.22], [0, 0.17]]));
    c.fillStyle = ink(cream); blob(c, sym([[0, 0.17], [0.16, 0.16], [0.3, 0.12], [0.44, 0.08], [0.3, 0.02], [0.15, -0.045], [0, -0.06]]));   // the cream cheeks and chin
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -FY);
  }, 1.0, 0.66, `fox face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(FACE_KINDS, facePiece, { parent: head, z: ZF, y: -FY, name: 'fox face', back: fur(deep, 0.03) });
  const skull = K.card([[[0, 0.06], [0, 0.48], [-0.16, 0.52], [-0.34, 0.44], [-0.42, 0.26], [-0.36, 0.08], [-0.16, 0.0]], (P) => {
    fur(P2.shade(col, -0.03))(P);
    P.layer((c) => blob(c, [[0, 0.06], [-0.05, 0.2], [-0.2, 0.12], [-0.16, 0.02]]), cream, { depth: 0.5 });
    P.layer((c) => D2.ell(c, -0.06, 0.28, 0.034, 0.04), INK.eye, { depth: 0.5 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'fox skull' });
  const collar = K.card([sym([[0, 0.25], [0.075, 0.24], [0.085, 0.1], [0.13, 0.0], [0, 0.0]]), fur(cream, 0.03)], { parent: tilt, y: Y(0.56), z: 0.0, name: 'fox collar', back: fur(deep, 0.03), rim: 0.006 });
  slotted(9401, bodySide, skull, collar);
  // the snout: a pointed cream plate on a stand-off; the nose at its tip, the mouth below
  const SN = { smile: 0, smirk: 0, o: 0, wavy: 0, open: 0.035, cry: 0.03, grin: 0.05, wow: 0.06, tongue: 0.05 }, SNY = 0.0, SNZ = ZF + 0.12;
  const snoutPiece = (name) => {
    const drop = SN[name], ex = name === 'tongue' ? 0.09 : 0;
    return K.piece((c, ink) => {
      c.translate(0, drop + 0.02 + ex);
      c.fillStyle = ink(cream); blob(c, sym([[0, 0.2], [0.07, 0.19], [0.12, 0.13], [0.11, 0.05 - drop * 0.6], [0.05, -drop], [0, -drop - 0.004]]));
      const my = 0.06;
      if (name === 'smile') line(c, ink, INK.eye, 0.019, [[-0.055, my + 0.01], [0, my - 0.036], [0.055, my + 0.01]]);
      else if (name === 'smirk') line(c, ink, INK.eye, 0.019, [[-0.05, my - 0.012], [0.01, my - 0.026], [0.06, my + 0.02]]);
      else if (name === 'wavy') line(c, ink, INK.eye, 0.019, [[-0.062, my - 0.01], [-0.031, my + 0.012], [0, my - 0.01], [0.031, my + 0.012], [0.062, my - 0.01]], false);
      else if (name === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - 0.012, 0.022, 0.026); }
      else {
        const w = { open: 0.042, cry: 0.056, grin: 0.068, wow: 0.046, tongue: 0.05 }[name], top = my + 0.01, bot = my - 0.032 - drop * 0.9;
        c.fillStyle = ink(INK.mouth);
        if (name === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); }
        else if (name === 'cry') blob(c, [[-w, top - 0.02], [-w * 0.5, top], [0, top - 0.014], [w * 0.5, top], [w, top - 0.02], [w * 0.6, bot], [0, bot - 0.008], [-w * 0.6, bot]]);
        else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.006);
        if (name === 'tongue') { c.fillStyle = ink(INK.tongue); blob(c, [[-0.034, bot + 0.012], [0.034, bot + 0.012], [0.04, bot - 0.05], [0, bot - 0.08], [-0.04, bot - 0.05]]); }   // the tongue out: 핥핥
        else if (name !== 'cry') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.014, w * 0.55, 0.016); }
      }
      c.fillStyle = ink(INK.fNose); D2.ell(c, 0, 0.175, 0.05, 0.04);
      c.fillStyle = ink('#7a6458', 'print'); D2.ell(c, -0.016, 0.188, 0.014, 0.008, 0.4);
      c.translate(0, -drop - 0.02 - ex);
    }, 0.34, 0.3 + drop + ex, `fox snout ${name}`, { layer: { depth: 0.7 }, soft: 0.14 });
  };
  const snout = K.faces(Object.keys(SN), snoutPiece, { parent: head, z: SNZ, y: 0.02, name: 'fox snout', back: fur(deep, 0.02) });
  for (const n of Object.keys(SN)) snout.cards[n].position.y = -SN[n] - (n === 'tongue' ? 0.09 : 0);
  K.card([[[0, 0.06], [0.12 - T - GAP * 1.6, 0.08], [0.12 - T - GAP * 1.6, 0.2], [0, 0.22]], fur(cream, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, y: 0.0, ry: PROFILE, name: 'fox snout fin', rim: 0.006 });
  // the ears: tall pointed triangles, dark tips, a pale inner
  const earPiece = K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, [[-0.16, 0.0], [-0.12, 0.2], [-0.03, 0.42], [0.0, 0.46], [0.03, 0.42], [0.12, 0.2], [0.16, 0.0]], 0.6);
    c.fillStyle = ink(INK.fInner); blob(c, [[-0.09, 0.03], [-0.05, 0.2], [0, 0.33], [0.05, 0.2], [0.09, 0.03]], 0.6);
    c.fillStyle = ink(dark); blob(c, [[-0.06, 0.33], [0, 0.47], [0.06, 0.33], [0, 0.36]], 0.6);
  }, 0.4, 0.5, 'fox ear', { layer: { depth: 0.8 } });
  const ears = [-1, 1].map((sd) => {
    const p = pivot(head, sd * 0.22, 0.38, ZF - 0.06, `fox ear ${sd}`); p.rotation.set(-rad(6), sd * rad(12), -sd * rad(16), 'YXZ');
    const tri = K.card(earPiece, { parent: p, name: `fox ear ${sd}`, back: fur(deep, 0.03) });
    const lobe = K.card([[[0, 0.02], [-0.1, 0.04], [-0.1, 0.18], [-0.03, 0.4], [0, 0.42]], fur(P2.shade(col, -0.06), 0.03)], { parent: p, z: -T / 2 - GAP, ry: PROFILE, name: `fox ear lobe ${sd}`, rim: 0.006 });
    slotted(9410 + (sd > 0 ? 1 : 0), tri, lobe);
    return p;
  });
  // a hand prop: what he carries (the letter, a plate) rides the near paw
  const hand = pivot(arms[1], 0, -0.32, 0.04, 'fox hand');

  const fox = {
    group: root, model: g, hop, tilt, neck, head, arms, feet, tail: tailP, ears, face, snout, hand, scale, expr: null, mouthOpen: false,
    setFace(name, open = false) { const f = FOX_FACES[name]; if (!f) throw new Error(`fox: no expression "${name}"`); face.show(f.face); snout.show(open ? f.talk : f.snout); fox.expr = name; fox.mouthOpen = open; },
    /** p: y, lean, sway, headYaw / headPitch (+ = down) / headRoll, armL / armR [swing, in], tail (deg wag), tailUp,
     *  ear, step (-1..1), tuck 0..1, shake [dx, dz], sit 0..1 (on his bottom: the body lowers and leans back). */
    pose(p = {}) {
      const sit = p.sit ?? 0;
      hop.position.set(p.shake ? p.shake[0] : 0, (p.y ?? 0) - 0.08 * sit, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad((p.lean ?? 0) - 26 * sit), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(-6 + (p.headPitch ?? 0)) - tilt.rotation.x * 0.7, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-3, a[0])), 0, sd * rad(9) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      tailP.rotation.set(-rad(p.tailUp ?? 0), rad(34 + (p.tail ?? 0)), 0);
      for (let i = 0; i < 2; i++) { ears[i].rotation.x = -rad(6 - Math.max(-30, Math.min(8, p.ear ?? 0))); feet[i].position.z = (i ? 1 : -1) * 0.06 * (p.step ?? 0) + 0.12 * sit; feet[i].position.y = 0.022 + (p.tuck ?? 0) * 0.035 + 0.05 * sit; }
    },
    headPoint(x = 0, y = 0.26, z = ZF, out = new THREE.Vector3()) { root.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** the tip of the nose, world */
    nose(out = new THREE.Vector3()) { root.updateMatrixWorld(true); return head.localToWorld(out.set(0, 0.215, SNZ + 0.02)); },
    clips: () => clips(g),
  };
  fox.setFace('happy'); fox.pose({});
  return fox;
}
