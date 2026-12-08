// 개미와 베짱이 / the grasshopper (베짱이): a paper model built in code (no generated images). The design follows 톡톡
// 동화극장's grasshopper (who he is, not its art): leaf green, a pale lime belly, big eyes high on a long head, two long
// antennae, big folded jumping legs, a little guitar he strums ("띠리링~").
//
// Construction (papercraft mechanisms.md section 12), about 1.75 units to the top of the head:
//   body    a frontal torso card, its profile card right behind it (a T) carrying the long abdomen and the folded wing
//   legs    two walking legs on hip pivots; the big jumping legs as profile cards on either side (a Z: thigh up, shin down)
//   head    on a neck pivot: a frontal face card, the skull's profile behind (a T), a mouth plate, two long antennae
//   arms    on shoulder pivots; the guitar on its own pivot in front of the chest (shown while he plays)
//   wear    a knitted scarf and hat (the ants give them to him in the store)
// Faces and mouths are REPLACEMENT cards, one per expression. The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const HOP_FACES = {
  happy:    { eyes: 'dot',   mouth: 'smile',  talk: 'open' },
  sing:     { eyes: 'arc',   mouth: 'smile',  talk: 'sing' },
  lazy:     { eyes: 'lazy',  mouth: 'smile',  talk: 'sing' },
  sad:      { eyes: 'sad',   mouth: 'frown',  talk: 'wobble' },
  plead:    { eyes: 'shiny', mouth: 'wobble', talk: 'wobble' },
  sheepish: { eyes: 'side',  mouth: 'flat',   talk: 'small' },
  cry:      { eyes: 'cry',   mouth: 'wobble', talk: 'wobble' },
  sneeze:   { eyes: 'shut',  mouth: 'oh',     talk: 'oh' },
  joy:      { eyes: 'arc',   mouth: 'grin',   talk: 'grin' },
  wet:      { eyes: 'sad',   mouth: 'smile',  talk: 'open' },
  surprised:{ eyes: 'wide',  mouth: 'oh',     talk: 'oh' },
};

export function buildHopper(H, { name = 'hop', scarf = INK.sky, hat = INK.red, hatBand = INK.cream } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 240, edge: 0.01, edgeColor: '#b7d68a', depth: 0.3, shade: '#20300c' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, 'hop hop'), tilt = pivot(hop, 0, 0.42, 0, 'hop tilt');
  const Y = (y) => y - 0.42;
  const fur = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#20300c', { alpha: 0.2, blurPx: 7 }); };

  // ---- the body ------------------------------------------------------------------------------------------------------------
  const ZB = 0.04;
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.hop); blob(c, sym([[0, 0.72], [0.13, 0.71], [0.19, 0.6], [0.2, 0.38], [0.17, 0.16], [0.1, 0.02], [0, 0.0]]));
    c.fillStyle = ink(INK.hopBelly); blob(c, sym([[0, 0.6], [0.08, 0.58], [0.11, 0.4], [0.1, 0.18], [0.05, 0.07], [0, 0.06]]));
    c.fillStyle = ink(P2.shade(INK.hopBelly, -0.12), 'print'); for (const y of [0.2, 0.3, 0.4]) line(c, ink, P2.shade(INK.hopBelly, -0.15), 0.012, [[-0.08, y], [0, y - 0.02], [0.08, y]]);
  }, 0.44, 0.74, 'hop torso', { layer: { depth: 0.8 } }), { y: Y(0.42), z: ZB, parent: tilt, name: 'hop torso', back: fur(INK.hopDeep) });
  const side = K.card([[[0, 0.0], [0, 0.72], [-0.06, 0.76], [-0.15, 0.7], [-0.2, 0.55], [-0.4, 0.42], [-0.62, 0.26], [-0.72, 0.12], [-0.66, 0.02], [-0.45, 0.02], [-0.25, 0.06], [-0.12, 0.0]],
    (P) => { fur(P2.shade(INK.hop, -0.03))(P); P.layer((c) => blob(c, [[-0.1, 0.66], [-0.3, 0.52], [-0.58, 0.32], [-0.7, 0.2], [-0.5, 0.26], [-0.25, 0.42], [-0.12, 0.5]]), INK.hopWing, { depth: 0.8 }); P.layer((c) => { for (const x of [-0.3, -0.42, -0.54]) D2.rect(c, x, 0.04, 0.02, 0.14, 0.008); }, INK.hopDeep, { depth: 0.4 }); }],
  { y: Y(0.42), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'hop body side' });

  // ---- the legs: walking legs on hips; the big jumping legs as profile cards on either side ------------------------------
  const legPiece = K.piece((c, ink) => { c.translate(0, 0.44); c.fillStyle = ink(INK.hop); ribbon(c, [[0, 0.02], [0.012, -0.2], [0, -0.4]], 0.075, 0.06); c.fillStyle = ink(INK.hopDeep); D2.ell(c, 0.015, -0.415, 0.065, 0.035); c.translate(0, -0.44); }, 0.18, 0.5, 'hop leg', { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.085, 0.44, -0.01, `hop leg ${sd}`); K.card(legPiece, { parent: p, y: -0.44, ry: sd * rad(16), name: `hop leg ${sd}`, back: fur(INK.hopDeep) }); return p; });
  const jumpPiece = K.piece((c, ink) => {
    c.fillStyle = ink(INK.hop); ribbon(c, [[0.06, 0.5], [-0.12, 0.72], [-0.3, 0.86]], 0.17, 0.09);
    c.fillStyle = ink(INK.hopDeep); ribbon(c, [[-0.3, 0.86], [-0.34, 0.5], [-0.36, 0.06]], 0.06, 0.045);
    c.fillStyle = ink(INK.hopDeep); D2.ell(c, -0.36, 0.06, 0.08, 0.04);
    c.fillStyle = ink(INK.hopLit, 'print'); for (const k of [0.25, 0.5, 0.75]) D2.ell(c, 0.06 - 0.36 * k, 0.5 + 0.36 * k, 0.025, 0.012, -0.6);
  }, 0.62, 1.0, 'hop jumping leg', { layer: { depth: 0.6 } });
  const jumps = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.215, 0, -0.06, `hop jump ${sd}`); K.card(jumpPiece, { parent: p, ry: PROFILE, name: `hop jumping leg ${sd}`, back: fur(INK.hopDeep, 0.02) }); return p; });

  // ---- the arms ---------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => { c.translate(0, 0.34); c.fillStyle = ink(INK.hop); ribbon(c, [[0, 0], [0.012, -0.15], [0, -0.28]], 0.065, 0.05); c.fillStyle = ink(INK.hopLit); D2.ell(c, 0, -0.3, 0.045, 0.045); c.translate(0, -0.34); }, 0.14, 0.4, 'hop arm', { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.215, Y(1.06), ZB + T + GAP + 0.02, `hop arm ${sd}`); K.card(armPiece, { parent: p, y: -0.34, ry: sd * rad(30), name: `hop arm ${sd}`, back: fur(INK.hopDeep, 0.02) }); return p; });

  // ---- the head --------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(1.12), 0.02, 'hop neck'), head = pivot(neck, 0, 0, 0, 'hop head');
  const ZF = 0.13, FY = 0.04;
  const EYE = [0.135, 0.36];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1], hi = (r, dx = -0.016, dy = 0.02) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl, w = 0.022) => line(c, ink, '#2f4a18', w, [[x - sx * 0.06, y + lift + tl * 0.035], [x + sx * 0.06, y + lift - tl * 0.035]], false);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.026, [[x - 0.06, y - 0.014], [x, y + 0.05], [x + 0.06, y - 0.014]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.026, [[x - sx * 0.06, y + 0.03], [x + sx * 0.04, y], [x - sx * 0.06, y - 0.03]], false); return; }
    if (kind === 'cry') { line(c, ink, INK.eye, 0.024, [[x - 0.06, y + 0.018], [x, y - 0.022], [x + 0.06, y + 0.018]]); brow(0.085, 1.2); c.fillStyle = ink('#8fd0f0', 'print'); D2.ell(c, x + sx * 0.02, y - 0.07, 0.02, 0.032); return; }
    c.fillStyle = ink(INK.white); D2.ell(c, x, y, kind === 'wide' ? 0.088 : 0.08, kind === 'wide' ? 0.098 : 0.09);
    const px = kind === 'side' ? 0.03 : 0, py = kind === 'lazy' ? -0.02 : kind === 'sad' ? -0.012 : 0;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + px, y + py, kind === 'shiny' ? 0.05 : kind === 'wide' ? 0.036 : 0.044, kind === 'shiny' ? 0.056 : kind === 'wide' ? 0.042 : 0.05); hi(kind === 'shiny' ? 0.02 : 0.015);
    if (kind === 'shiny') { hi(0.01, 0.018, -0.024); brow(0.11, 1.1); }
    if (kind === 'lazy') { c.fillStyle = ink(INK.hopLit, 'print'); D2.rect(c, x - 0.09, y + 0.005, 0.18, 0.1); line(c, ink, INK.eye, 0.02, [[x - 0.078, y + 0.01], [x + 0.078, y + 0.01]], false); }
    if (kind === 'sad') brow(0.1, 1.15);
    if (kind === 'wide') brow(0.13, -0.3);
  };
  const EYES = ['dot', 'arc', 'lazy', 'sad', 'shiny', 'side', 'cry', 'shut', 'wide'];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(INK.hop); blob(c, sym([[0, 0.56], [0.16, 0.55], [0.25, 0.47], [0.27, 0.32], [0.22, 0.16], [0.13, 0.03], [0, 0.0]]));
    c.fillStyle = ink(INK.hopLit); blob(c, sym([[0, 0.3], [0.1, 0.28], [0.15, 0.17], [0.1, 0.06], [0, 0.04]]));
    c.fillStyle = ink(INK.hopCheek, 'print'); D2.ell(c, -0.17, 0.2, 0.045, 0.03); D2.ell(c, 0.17, 0.2, 0.045, 0.03);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -FY);
  }, 0.62, 0.64, `hop face ${kind}`, { layer: { depth: 0.7 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: -FY, name: 'hop face', back: fur(INK.hopDeep, 0.03) });
  const skull = K.card([[[0, 0.03], [0, 0.54], [-0.12, 0.57], [-0.26, 0.47], [-0.3, 0.3], [-0.24, 0.12], [-0.1, 0.03]], fur(P2.shade(INK.hop, -0.04))], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'hop skull' });
  slotted(7701, side, skull);
  const MO = { smile: 0, flat: 0, frown: 0, wobble: 0, open: 0.022, sing: 0.026, grin: 0.026, oh: 0.024, small: 0.012 };
  const mouthPiece = (kind) => {
    const dr = MO[kind];
    return K.piece((c, ink) => {
      c.translate(0, 0.07 + dr);
      c.fillStyle = ink(INK.hopLit); D2.ell(c, 0, 0.0, 0.1, 0.055 + dr);
      const my = 0.006;
      if (kind === 'smile') line(c, ink, INK.eye, 0.02, [[-0.055, my + 0.014], [0, my - 0.028], [0.055, my + 0.014]]);
      else if (kind === 'flat') line(c, ink, INK.eye, 0.02, [[-0.04, my - 0.006], [0.03, my]], false);
      else if (kind === 'frown') line(c, ink, INK.eye, 0.02, [[-0.05, my - 0.018], [0, my + 0.012], [0.05, my - 0.018]]);
      else if (kind === 'wobble') line(c, ink, INK.eye, 0.018, [[-0.055, my - 0.01], [-0.028, my + 0.008], [0, my - 0.008], [0.028, my + 0.008], [0.055, my - 0.01]], false);
      else {
        const w = { open: 0.04, sing: 0.034, grin: 0.06, oh: 0.03, small: 0.026 }[kind], top = my + 0.016, bot = my - 0.022 - dr * 1.2;
        c.fillStyle = ink(INK.mouth);
        if (kind === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.012, -w, bot - 0.012, -w, top); c.closePath(); c.fill(); }
        else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2 + 0.005);
        if (kind !== 'oh' && kind !== 'small') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.012, w * 0.5, 0.012); }
      }
      c.translate(0, -0.07 - dr);
    }, 0.24, 0.16 + dr * 2, `hop mouth ${kind}`, { layer: { depth: 0.5 }, soft: 0.1 });
  };
  const mouth = K.faces(Object.keys(MO), mouthPiece, { parent: head, z: ZF + T + GAP * 1.5, y: 0.04, name: 'hop mouth', back: fur(INK.hopDeep, 0.02) });
  for (const n of Object.keys(MO)) mouth.cards[n].position.y = 0.04 - MO[n];
  const antPiece = K.piece((c, ink) => { c.fillStyle = ink(INK.hopDeep); ribbon(c, [[0, 0], [0.06, 0.25], [0.22, 0.55], [0.46, 0.72], [0.62, 0.74]], 0.032, 0.016); }, 0.72, 0.8, 'hop antenna', { layer: { depth: 0.4 }, soft: 0.08 });
  const antennae = [-1, 1].map((sd) => { const p = pivot(head, sd * 0.07, 0.5, ZF - 0.06, `hop antenna ${sd}`); K.card(antPiece, { parent: p, ry: sd < 0 ? Math.PI : 0, name: `hop antenna ${sd}`, back: fur(INK.hopDeep, 0.02), rim: 0.005 }); return p; });

  // ---- the guitar: a round body and a neck, in front of his chest; strummed by the right hand ----------------------------
  const guitarP = pivot(tilt, 0.02, Y(0.7), ZB + T + GAP + 0.14, 'hop guitar');
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.woodDeep); ribbon(c, [[0, 0.2], [0, 0.6], [0, 0.72]], 0.06, 0.055);
    c.fillStyle = ink(INK.wood); blob(c, sym([[0, 0.32], [0.1, 0.3], [0.13, 0.22], [0.11, 0.17], [0.17, 0.1], [0.16, 0.0], [0.08, -0.06], [0, -0.07]]));
    c.fillStyle = ink(INK.woodLit, 'print'); D2.ell(c, -0.05, 0.05, 0.06, 0.08);
    c.fillStyle = ink('#3a2412', 'print'); D2.ell(c, 0, 0.14, 0.045, 0.045);
    c.fillStyle = ink(INK.woodDeep); D2.rect(c, -0.05, 0.7, 0.1, 0.07, 0.02);
    line(c, ink, INK.cream, 0.006, [[-0.012, 0.0], [-0.012, 0.72]], false); line(c, ink, INK.cream, 0.006, [[0.012, 0.0], [0.012, 0.72]], false);
  }, 0.4, 0.88, 'hop guitar', { layer: { depth: 0.7 } }), { parent: guitarP, rz: rad(52), name: 'hop guitar', back: fur(INK.woodDeep, 0.03), rim: 0.008 });

  // ---- the wear: a scarf and a hat (the ants give them to him) --------------------------------------------------------------
  const scarfP = pivot(tilt, 0, Y(1.02), ZB + T + GAP * 2 + 0.035, 'hop scarf');
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(scarf); blob(c, sym([[0, 0.14], [0.13, 0.135], [0.17, 0.08], [0.16, 0.03], [0.1, 0.0], [0, -0.005]]));
    c.fillStyle = ink(scarf); ribbon(c, [[0.07, 0.04], [0.09, -0.1], [0.07, -0.22]], 0.08, 0.075);
    c.fillStyle = ink(P2.shade(scarf, -0.18), 'print'); for (const y of [0.03, 0.08]) D2.rect(c, -0.15, y, 0.3, 0.015, 0.005);
  }, 0.38, 0.4, 'hop scarf', { layer: { depth: 0.6 }, soft: 0.14 }), { parent: scarfP, y: -0.03, name: 'hop scarf', back: fur(P2.shade(scarf, -0.1), 0.02), rim: 0.006 });
  const hatP = pivot(head, 0, 0.42, ZF + T + GAP * 3, 'hop hat'), hatDrop = pivot(hatP, 0, 0, 0, 'hop hat drop');
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(hat); blob(c, sym([[0, 0.28], [0.12, 0.27], [0.21, 0.19], [0.26, 0.07], [0.27, 0.0], [0, 0.0]]));
    c.fillStyle = ink(hat); D2.ell(c, 0, 0.32, 0.065, 0.065);
    c.fillStyle = ink(hatBand); D2.rect(c, -0.28, -0.02, 0.56, 0.08, 0.03);
  }, 0.6, 0.42, 'hop hat', { layer: { depth: 0.6 }, soft: 0.14 }), { parent: hatDrop, y: -0.02, name: 'hop hat', back: fur(P2.shade(hat, -0.1), 0.02), rim: 0.006 });

  const hopper = {
    group: g, hop, tilt, neck, head, arms, legs, jumps, face, mouth, antennae, guitar: guitarP, expr: null,
    setFace(nm, open = false) { const f = HOP_FACES[nm]; if (!f) throw new Error(`hop: no expression "${nm}"`); face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); hopper.expr = nm; },
    /** p: y, lean, sway, headYaw / headPitch / headRoll, armL / armR [swing, in], step, shake, antenna, strum (0..1 the right hand), guitar (true: held) */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      guitarP.visible = !!p.guitar;
      let aL = p.armL, aR = p.armR;
      if (p.guitar) { aL = aL || [62, 46]; aR = [38 + 14 * (p.strum ?? 0), 34]; }
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(10) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, aL); arm(1, aR);
      for (let i = 0; i < 2; i++) { legs[i].rotation.x = (i ? 1 : -1) * rad(24) * (p.step ?? 0); jumps[i].rotation.x = (i ? -1 : 1) * rad(10) * (p.step ?? 0); antennae[i].rotation.z = (i ? -1 : 1) * rad(p.antenna ?? 0); }
    },
    wear({ scarf: s = false, hat: h = false } = {}) { scarfP.visible = !!s; const k = h === true ? 1 : +h || 0; hatP.visible = k > 0; hatDrop.position.y = (1 - k) * 0.5; },
    headPoint(x = 0, y = 0.3, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  hopper.setFace('happy'); hopper.pose({}); hopper.wear({});
  return hopper;
}
