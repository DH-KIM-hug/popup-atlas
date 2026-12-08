// 유니콘을 찾아서 / 다현: a paper model built in code (no generated images). A small girl: a dark bob with a yellow
// ribbon, a coral dress with a cream collar, red shoes, a woven snack basket on her arm.
//
// Construction (papercraft mechanisms.md section 12), ~2.3 units tall, the model faces +z:
//   legs   two frontal cards on hip pivots (red shoes)
//   dress  a frontal card with its profile card behind (a T)
//   arms   on shoulder pivots, each card turned a little about its length (it reads from the side)
//   head   on a neck pivot: the bob's back card, the FACE card in front (eyes: a replacement card per expression),
//          a mouth plate on it (replacement cards, the talk state on the clip envelope), the skull's profile between
//          them (a T), a ribbon on the hair
//   basket a small folded volume on the right hand (a front and a side card); a red flower that goes in it
// buildKid(H, opts) -> { group, setFace(name, open), pose(p), basket, flower, headPoint(), clips() }.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;
export const KID_INK = { skin: '#f6d2b4', skinLit: '#fbe0c8', skinDeep: '#e8b898', cheek: '#f29a8c', hair: '#4a2e22', hairLit: '#62402e', dress: '#ec7a64', dressLit: '#f4937c', dressDeep: '#cf5f4c',
  collar: '#fbf1dc', shoe: '#c9443a', sock: '#fbf1dc', ribbon: '#f2c24c', eye: '#2a1810', white: '#fffaf0', mouth: '#8c2f28', tongue: '#f0918a', basket: '#c99a5a', basketDeep: '#a87a40', basketLit: '#e0b674', flower: '#e8454a' };

/** Expressions: eyes card + mouth plate; `talk` = the plate on a loud syllable. */
export const KID_FACES = {
  look:   { eyes: 'dot',    mouth: 'smile', talk: 'open' },
  happy:  { eyes: 'arc',    mouth: 'grin',  talk: 'grin' },
  sad:    { eyes: 'sad',    mouth: 'frown', talk: 'sadopen' },
  wonder: { eyes: 'big',    mouth: 'o',     talk: 'wow' },
  tired:  { eyes: 'half',   mouth: 'flat',  talk: 'sadopen' },
  sleepy: { eyes: 'closed', mouth: 'smile', talk: 'open' },
  dream:  { eyes: 'up',     mouth: 'smile', talk: 'open' },
};

export function buildKid(H, opts = {}) {
  const I = { ...KID_INK, ...opts };
  const K = actorKit(H, { T: 0.035, ppu: 260, edge: 0.012, edgeColor: '#e9c2a4', depth: 0.4, shade: '#4a2a1c' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = 'kid';
  const hop = pivot(g, 0, 0, 0, 'kid hop'), tilt = pivot(hop, 0, 0.7, 0, 'kid tilt');
  const Y = (y) => y - 0.7;
  const flat = (col, k = 0.04) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a2a1c', { alpha: 0.18, blurPx: 7 }); };

  // ---- legs ----------------------------------------------------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.fillStyle = ink(I.skin); ribbon(c, [[0, 0.78], [0, 0.4], [0, 0.14]], 0.15, 0.13);
    c.fillStyle = ink(I.sock); ribbon(c, [[0, 0.24], [0, 0.12]], 0.15, 0.15);
    c.fillStyle = ink(I.shoe); blob(c, [[-0.09, 0.0], [-0.1, 0.1], [-0.02, 0.15], [0.09, 0.13], [0.14, 0.05], [0.12, 0.0]]);
  }, 0.36, 0.82, 'kid leg', { layer: { depth: 0.6 }, soft: 0.12 });
  const legs = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.11, 0, 0.0, `kid leg ${sd}`); K.card(legPiece, { parent: p, y: -0.7, name: `kid leg ${sd}`, back: flat(I.skinDeep) }); return p; });

  // ---- the dress: a frontal card and its profile behind (a T) ---------------------------------------------------------------
  const ZD = 0.08;
  const dress = K.piece((c, ink) => {
    c.fillStyle = ink(I.dress); blob(c, sym([[0, 0.86], [0.17, 0.85], [0.25, 0.76], [0.29, 0.5], [0.4, 0.12], [0.44, 0.0], [0, -0.02]]));
    c.fillStyle = ink(I.dressLit); blob(c, sym([[0, 0.7], [0.12, 0.66], [0.2, 0.4], [0.16, 0.12], [0, 0.1]]));
    c.fillStyle = ink(I.dressDeep); for (let k = -3; k <= 3; k++) D2.ell(c, k * 0.12, 0.05, 0.06, 0.05);
    c.fillStyle = ink(I.collar); blob(c, [[-0.2, 0.84], [-0.16, 0.72], [-0.04, 0.68], [0, 0.74], [0.04, 0.68], [0.16, 0.72], [0.2, 0.84], [0, 0.8]]);
    c.fillStyle = ink(I.collar, 'print'); for (const y of [0.56, 0.44]) D2.ell(c, 0, y, 0.022, 0.022);
  }, 1.0, 0.92, 'kid dress', { layer: { depth: 0.9 } });
  const dressF = K.card(dress, { y: Y(0.55), z: ZD, parent: tilt, name: 'kid dress', back: flat(I.dressDeep) });
  const dressS = K.card([[[0, 0], [0, 0.86], [-0.1, 0.86], [-0.2, 0.72], [-0.24, 0.4], [-0.32, 0.08], [-0.3, 0]], flat(P2.shade(I.dress, -0.05))], { y: Y(0.55), z: ZD - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'kid dress side' });

  // ---- arms ----------------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.52);
    c.fillStyle = ink(I.skin); ribbon(c, [[0, -0.12], [0.01, -0.3], [0, -0.44]], 0.11, 0.1);
    c.fillStyle = ink(I.dress); ribbon(c, [[0, 0], [0, -0.17]], 0.17, 0.16);
    c.fillStyle = ink(I.skin); D2.ell(c, 0, -0.46, 0.065, 0.07);
    c.translate(0, -0.52);
  }, 0.26, 0.6, 'kid arm', { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.26, Y(1.36), ZD + T + GAP + 0.02, `kid arm ${sd}`); K.card(armPiece, { parent: p, y: -0.52, ry: sd * rad(28), name: `kid arm ${sd}`, back: flat(I.dressDeep, 0.02) }); return p; });

  // ---- the basket on the right hand: a small folded volume; the red flower ----------------------------------------------------
  const hand = pivot(arms[1], 0, -0.46, 0.04, 'kid hand');
  const basket = pivot(hand, 0.02, -0.04, 0.02, 'kid basket');
  const bFront = K.piece((c, ink) => {
    c.fillStyle = ink(I.basket); c.beginPath(); c.moveTo(-0.2, 0.26); c.lineTo(0.2, 0.26); c.lineTo(0.16, 0); c.lineTo(-0.16, 0); c.closePath(); c.fill();
    c.fillStyle = ink(I.basketDeep); ribbon(c, [[-0.17, 0.26], [-0.12, 0.44], [0, 0.5], [0.12, 0.44], [0.17, 0.26]], 0.035, 0.035);
    c.fillStyle = ink(I.basketLit, 'print'); for (let k = 0; k < 3; k++) D2.rect(c, -0.18 + k * 0.01, 0.05 + k * 0.07, 0.36 - k * 0.02, 0.025, 0.01);
    c.fillStyle = ink(I.basketDeep, 'print'); for (let x = -0.14; x <= 0.15; x += 0.07) D2.rect(c, x, 0.02, 0.018, 0.22, 0.008);
  }, 0.5, 0.54, 'kid basket', { layer: { depth: 0.6 }, soft: 0.12 });
  const bF = K.card(bFront, { parent: basket, y: -0.5, z: 0.07, name: 'kid basket front', back: flat(I.basketDeep) });
  const bS = K.card([[[0.07, 0], [0.09, 0.26], [-0.09, 0.26], [-0.07, 0]], flat(I.basketDeep)], { parent: basket, y: -0.5, z: 0, ry: PROFILE, name: 'kid basket side' });
  slotted(7401, bF, bS);
  const flowerPiece = K.piece((c, ink) => { c.fillStyle = ink('#5f8f4a'); ribbon(c, [[0, 0], [0.02, 0.16]], 0.035, 0.03); c.fillStyle = ink(I.flower); for (let k = 0; k < 6; k++) P2.fillLeaf(c, 0.02, 0.2, 0.08, k * Math.PI / 3, 0.5); c.fillStyle = ink(I.ribbon); D2.ell(c, 0.02, 0.2, 0.03, 0.03); }, 0.24, 0.3, 'red flower', { layer: { depth: 0.5 }, soft: 0.1 });
  const flower = pivot(basket, -0.08, -0.3, 0.075, 'kid flower'); K.card(flowerPiece, { parent: flower, name: 'red flower', rz: rad(12) }); flower.visible = false;

  // ---- the head ------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(1.42), 0.04, 'kid neck'), head = pivot(neck, 0, 0, 0, 'kid head');
  const ZF = 0.14, FW = 0.64, FH = 0.62;
  const hairBack = K.piece((c, ink) => {
    c.fillStyle = ink(I.hair); blob(c, sym([[0, 0.8], [0.26, 0.77], [0.4, 0.62], [0.44, 0.38], [0.43, 0.12], [0.36, 0.0], [0, 0.04]]));
    c.fillStyle = ink(I.hairLit); blob(c, sym([[0, 0.76], [0.2, 0.72], [0.3, 0.6], [0.2, 0.55], [0, 0.6]]));
    c.fillStyle = ink(I.ribbon); blob(c, [[0.18, 0.72], [0.3, 0.86], [0.38, 0.8], [0.34, 0.7], [0.4, 0.62], [0.32, 0.58], [0.24, 0.66]]);
  }, 0.98, 0.9, 'kid hair', { layer: { depth: 0.8 } });
  K.card(hairBack, { parent: head, z: ZF - 0.16, y: -0.1, name: 'kid hair', back: flat(I.hair) });
  const EY = 0.27, EX = 0.14, ER = 0.045;
  const eye = (c, ink, k, sx) => {
    const x = sx * EX, y = EY, hi = (r, dx = -0.012, dy = 0.014) => { c.fillStyle = ink(I.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl) => line(c, ink, I.hair, 0.02, [[x - sx * 0.05, y + lift + tl * 0.025], [x + sx * 0.05, y + lift - tl * 0.025]], false);
    if (k === 'arc') { line(c, ink, I.eye, 0.022, [[x - 0.05, y - 0.012], [x, y + 0.04], [x + 0.05, y - 0.012]]); return; }
    if (k === 'closed') { line(c, ink, I.eye, 0.02, [[x - 0.05, y + 0.01], [x, y - 0.03], [x + 0.05, y + 0.01]]); return; }
    if (k === 'half') { c.fillStyle = ink(I.eye, 'print'); D2.ell(c, x, y - 0.012, ER * 0.95, ER * 0.6); line(c, ink, I.eye, 0.02, [[x - 0.055, y + 0.012], [x + 0.055, y + 0.006]], false); brow(0.075, 0.6); return; }
    if (k === 'big') { c.fillStyle = ink(I.white); D2.ell(c, x, y, ER * 1.4, ER * 1.55); }
    const r = k === 'big' ? ER * 1.05 : ER;
    c.fillStyle = ink(I.eye, 'print'); D2.ell(c, x, y + (k === 'up' ? 0.012 : 0), r, r * 1.15); hi(r * 0.38); if (k === 'big' || k === 'up') hi(r * 0.2, 0.014, -0.016);
    if (k === 'sad') brow(0.085, 1.4);
    if (k === 'big') brow(0.1, -0.2);
  };
  const facePiece = (k) => K.piece((c, ink) => {
    c.fillStyle = ink(I.skin); blob(c, sym([[0, 0.6], [0.2, 0.58], [0.3, 0.46], [0.32, 0.28], [0.27, 0.1], [0.14, 0.0], [0, -0.02]]));
    c.fillStyle = ink(I.skinLit); blob(c, sym([[0, 0.5], [0.14, 0.46], [0.18, 0.3], [0, 0.24]]));
    c.fillStyle = ink(I.hair); blob(c, sym([[0, 0.64], [0.22, 0.62], [0.33, 0.5], [0.3, 0.42], [0.18, 0.46], [0.06, 0.44], [0, 0.47]]));   // the fringe
    c.fillStyle = ink(I.cheek, 'print'); D2.ell(c, -0.2, 0.16, 0.055, 0.04); D2.ell(c, 0.2, 0.16, 0.055, 0.04);
    eye(c, ink, k, -1); eye(c, ink, k, 1);
  }, FW + 0.1, FH + 0.12, `kid face ${k}`, { layer: { depth: 0.7 } });
  const EYES = ['dot', 'arc', 'sad', 'big', 'half', 'closed', 'up'];
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: 0, name: 'kid face', back: flat(I.skinDeep) });
  const skull = K.card([[[0, 0.02], [0, 0.6], [-0.08, 0.66], [-0.18, 0.6], [-0.2, 0.3], [-0.14, 0.04]], (P) => { flat(I.hair)(P); P.layer((c) => D2.ell(c, -0.06, 0.26, 0.045, 0.06), I.skin, { depth: 0.5 }); }],
    { parent: head, z: ZF - T / 2 - GAP, y: 0, ry: PROFILE, name: 'kid skull' });
  slotted(7402, skull, dressS);
  const MOUTHS = ['smile', 'open', 'grin', 'frown', 'sadopen', 'o', 'wow', 'flat'];
  const mouthPiece = (m) => K.piece((c, ink) => {
    c.fillStyle = ink(I.skin); D2.ell(c, 0, 0.06, 0.1, 0.06);
    const y = 0.06;
    if (m === 'smile') line(c, ink, I.mouth, 0.018, [[-0.045, y + 0.012], [0, y - 0.022], [0.045, y + 0.012]]);
    else if (m === 'frown') line(c, ink, I.mouth, 0.018, [[-0.04, y - 0.018], [0, y + 0.008], [0.04, y - 0.018]]);
    else if (m === 'flat') line(c, ink, I.mouth, 0.016, [[-0.035, y], [0.035, y - 0.004]], false);
    else if (m === 'o') { c.fillStyle = ink(I.mouth, 'print'); D2.ell(c, 0, y, 0.018, 0.022); }
    else { const w = { open: 0.035, grin: 0.05, sadopen: 0.032, wow: 0.03 }[m], hh = { open: 0.03, grin: 0.035, sadopen: 0.024, wow: 0.04 }[m]; c.fillStyle = ink(I.mouth, 'print');
      if (m === 'grin') { c.beginPath(); c.moveTo(-w, y + 0.01); c.lineTo(w, y + 0.01); c.bezierCurveTo(w, y - hh * 1.6, -w, y - hh * 1.6, -w, y + 0.01); c.fill(); } else D2.ell(c, 0, y - 0.004, w, hh);
      c.fillStyle = ink(I.tongue, 'print'); D2.ell(c, 0, y - hh * 0.55, w * 0.5, 0.01); }
  }, 0.24, 0.14, `kid mouth ${m}`, { layer: { depth: 0.4 }, soft: 0.06 });
  const mouth = K.faces(MOUTHS, mouthPiece, { parent: head, z: ZF + T + GAP, y: 0.04, name: 'kid mouth', back: flat(I.skinDeep), rim: 0.004, lit: I.skinLit });

  const kid = {
    group: g, hop, tilt, neck, head, arms, legs, basket, flower, face, mouth, expr: null,
    setFace(name, open = false) { const f = KID_FACES[name] || KID_FACES.look; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); kid.expr = name; },
    /**
     * p: y (hop), lean (deg), headYaw / headPitch (+ = down) / headRoll (deg), armL / armR: [swing (deg, + forward
     * and up), out (deg, + away from the body)], step (-1..1: legs swing), basket (bool).
     */
    pose(p = {}) {
      hop.position.y = p.y ?? 0;
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0), 'YXZ');
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const s = p.step ?? 0; legs[0].rotation.x = rad(24 * s); legs[1].rotation.x = -rad(24 * s);
      basket.visible = p.basket !== false;
      basket.rotation.x = rad(Math.max(-30, (p.armR ? p.armR[0] : 0)));       // the basket hangs plumb from the hand
    },
    headPoint(x = 0, y = 0.3, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  kid.setFace('look'); kid.pose({});
  return kid;
}
