// 미운 아기 오리 / the folk: the cat, and one parameterised person (the farmer; grandma is the same model with other
// options). Paper models built in code (papercraft mechanisms.md section 12): frontal cards with their profiles behind
// (T), limbs on pivots, replacement face / mouth cards per expression. Models face +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
let SLOT = 7600;

// ======================================================================================================================
// the cat: sitting, a blue-grey tabby with a white chest; head on a neck pivot, a muzzle plate, a tail on a pivot
export const CAT_FACES = { calm: ['dot', 'w', 'open'], sly: ['lid', 'smile', 'open'], laugh: ['arc', 'wide', 'wide'], happy: ['arc', 'smile', 'open'] };
export function buildCat(H, { scale = 1, name = 'cat' } = {}) {
  const K = actorKit(H, { T: 0.022, ppu: 300 * scale, edge: 0.008, edgeColor: INK.catLit, depth: 0.22, shade: '#2e2a34' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = name;
  const sc = pivot(g, 0, 0, 0, 'scale'); sc.scale.setScalar(scale);
  const hop = pivot(sc, 0, 0, 0, 'cat hop'), tilt = pivot(hop, 0, 0.05, 0, 'cat tilt');
  const fur = (c, k = 0.05) => (P) => { P.gradient(P2.shade(c, -k), P2.shade(c, k), 0); P.innerShade('#2e2a34', { alpha: 0.18, blurPx: 6 }); };
  const ZB = 0.16;
  const front = K.piece((c, ink) => {
    c.fillStyle = ink(INK.cat); blob(c, sym([[0, 0.72], [0.17, 0.7], [0.27, 0.56], [0.33, 0.3], [0.34, 0.1], [0.28, 0.0], [0, 0.0]]));
    c.fillStyle = ink(INK.catWhite); blob(c, sym([[0, 0.66], [0.12, 0.6], [0.16, 0.36], [0.12, 0.12], [0, 0.08]]));
    c.fillStyle = ink(INK.catWhite); D2.ell(c, -0.1, 0.05, 0.075, 0.06); D2.ell(c, 0.1, 0.05, 0.075, 0.06);   // white socks
    c.fillStyle = ink(INK.catStripe, 'print'); for (const y of [0.22, 0.34, 0.46]) { line(c, ink, INK.catStripe, 0.03, [[-0.31, y], [-0.2, y + 0.03]], false); line(c, ink, INK.catStripe, 0.03, [[0.31, y], [0.2, y + 0.03]], false); }
  }, 0.74, 0.76, 'cat body', { layer: { depth: 0.9 } });
  const body = K.card(front, { y: -0.05, z: ZB, parent: tilt, name: 'cat body', back: fur(INK.catDeep) });
  const SIDE = [[0, 0.02], [0, 0.7], [-0.12, 0.72], [-0.3, 0.55], [-0.46, 0.38], [-0.56, 0.18], [-0.54, 0.02]];
  const side = K.card([SIDE, (P) => { fur(P2.shade(INK.cat, -0.03))(P); P.layer((c) => D2.ell(c, -0.36, 0.18, 0.18, 0.16), INK.catLit, { depth: 0.6 }); P.layer((c) => { for (const x of [-0.18, -0.3, -0.42]) ribbon(c, [[x, 0.62 - (x + 0.18) * 0.6], [x - 0.04, 0.42], [x + 0.02, 0.3]], 0.035, 0.02); }, INK.catStripe, { depth: 0.3 }); }],
    { y: -0.05, z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'cat side' });
  const tail = pivot(tilt, 0.06, 0.0, ZB - 0.5, 'cat tail');
  K.card([[[0, 0], [0.05, 0], [0.12, 0.2], [0.1, 0.45], [0.0, 0.62], [-0.08, 0.58], [0.02, 0.44], [0.04, 0.22], [-0.03, 0.04]], (P) => { P.fill(INK.cat); P.layer((c) => { for (const y of [0.15, 0.3, 0.45]) D2.rect(c, -0.1, y, 0.3, 0.04); }, INK.catStripe, { depth: 0.3 }); }],
    { parent: tail, ry: PROFILE + rad(30), name: 'cat tail', rim: 0.006 });
  const neck = pivot(tilt, 0, 0.6, ZB - 0.06, 'cat neck'), head = pivot(neck, 0, 0, 0, 'cat head');
  const ZF = 0.17;
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.13, y = 0.27;
    if (kind === 'arc') { line(c, ink, INK.eye, 0.028, [[x - 0.06, y - 0.01], [x, y + 0.05], [x + 0.06, y - 0.01]]); return; }
    c.fillStyle = ink(INK.catEye); D2.ell(c, x, y, 0.058, kind === 'lid' ? 0.03 : 0.06);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.016, kind === 'lid' ? 0.026 : 0.05);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.02, y + 0.02, 0.012, 0.012);
    if (kind === 'lid') line(c, ink, INK.catDeep, 0.022, [[x - 0.066, y + 0.025], [x + 0.066, y + 0.025]], false);
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.cat); blob(c, sym([[0, 0.46], [0.1, 0.45], [0.2, 0.62], [0.24, 0.4], [0.28, 0.26], [0.24, 0.1], [0.12, 0.02], [0, 0.0]]), 0.9);
    c.fillStyle = ink(INK.catNose); blob(c, [[-0.17, 0.44], [-0.19, 0.55], [-0.13, 0.46]]); blob(c, [[0.17, 0.44], [0.19, 0.55], [0.13, 0.46]]);
    line(c, ink, INK.catStripe, 0.022, [[0, 0.44], [0, 0.36]], false); line(c, ink, INK.catStripe, 0.02, [[-0.05, 0.43], [-0.04, 0.36]], false); line(c, ink, INK.catStripe, 0.02, [[0.05, 0.43], [0.04, 0.36]], false);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
  }, 0.62, 0.66, `cat face ${kind}`, { layer: { depth: 0.6 } });
  const KINDS = ['dot', 'lid', 'arc'];
  const face = K.faces(KINDS, facePiece, { parent: head, z: ZF, name: 'cat face', back: fur(INK.catDeep, 0.03) });
  const skull = K.card([[[0, 0.03], [0, 0.44], [-0.18, 0.47], [-0.32, 0.3], [-0.28, 0.08]], fur(P2.shade(INK.cat, -0.03))], { parent: head, x: T + GAP, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'cat skull' });
  slotted(++SLOT, skull, ...Object.values(face.cards));
  const MZ = { w: 0, smile: 0, open: 0.03, wide: 0.05 };
  const muzzle = K.faces(Object.keys(MZ), (n) => { const d = MZ[n]; return K.piece((c, ink) => {
    c.translate(0, d + 0.01);
    c.fillStyle = ink(INK.catWhite); blob(c, sym([[0, 0.12], [0.08, 0.115], [0.115, 0.06], [0.08, -d * 0.4], [0, -d - 0.02]]));
    if (d > 0) { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, -d * 0.4 + 0.01, 0.035, d * 0.55 + 0.01); }
    else if (n === 'smile') line(c, ink, INK.eye, 0.012, [[-0.05, 0.035], [-0.025, 0.012], [0, 0.03], [0.025, 0.012], [0.05, 0.035]], false);
    else line(c, ink, INK.eye, 0.012, [[-0.04, 0.025], [-0.02, 0.01], [0, 0.025], [0.02, 0.01], [0.04, 0.025]], false);
    c.fillStyle = ink(INK.catNose); blob(c, sym([[0, 0.11], [0.03, 0.105], [0.0, 0.07]]));
    for (const sx of [-1, 1]) for (const k of [0, 1]) line(c, ink, '#e9e4dc', 0.007, [[sx * 0.09, 0.06 + k * 0.02], [sx * 0.2, 0.05 + k * 0.05]], false);
    c.translate(0, -d - 0.01);
  }, 0.44, 0.18 + d, `cat muzzle ${n}`, { layer: { depth: 0.4 }, soft: 0.1 }); }, { parent: head, z: ZF + 0.05, y: 0.06, name: 'cat muzzle', back: fur(INK.catWhite, 0.02) });
  for (const n of Object.keys(MZ)) muzzle.cards[n].position.y = 0.06 - 0.01 - MZ[n];
  K.card([[[0, 0.07], [0.05 - T - GAP * 1.5, 0.08], [0.05 - T - GAP * 1.5, 0.16], [0, 0.17]], fur(INK.catWhite, 0.02)], { parent: head, z: ZF + T / 2 + GAP * 0.5, ry: PROFILE, name: 'cat muzzle fin', rim: 0.004 });
  const cat = {
    group: g, s: scale, hop, tilt, neck, head, tail, face, muzzle, expr: null, height: 1.15 * scale,
    setFace(n, open = false) { const f = CAT_FACES[n] || CAT_FACES.calm; face.show(f[0]); muzzle.show(open ? f[2] : f[1]); cat.expr = n; },
    /** y, lean, headYaw, headPitch, headRoll, tail (deg wag), shake */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0); tilt.rotation.set(rad(p.lean ?? 0), 0, 0);
      neck.rotation.y = rad(p.headYaw ?? 0); head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0)); tail.rotation.set(rad(p.tail ?? 0) * 0.3, rad(p.tail ?? 0), 0);
    },
    headPoint(x = 0, y = 0.25, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  cat.setFace('calm'); cat.pose({});
  return cat;
}

// ======================================================================================================================
// a person: boots, a coat (or a dress and apron), arms on shoulder pivots, a round face with a mouth plate, a cap / bun
export const PERSON_FACES = { kind: ['soft', 'smile', 'open'], worried: ['worry', 'flat', 'open'], effort: ['firm', 'flat', 'open'], happy: ['arc', 'smile', 'open'], laugh: ['arc', 'open', 'open'] };
export function buildPerson(H, { scale = 1, name = 'person', coat = INK.coat, coatDeep = INK.coatDeep, cap = INK.cap, beard = true, scarf = INK.scarf, bun = false, shawl = null, apron = null, legs = INK.trouser } = {}) {
  const K = actorKit(H, { T: 0.05, ppu: 150 * scale, edge: 0.014, edgeColor: P2.shade(coat, 0.25), depth: 0.35, shade: '#3a2414' });
  const T = K.T, GAP = 0.016, g = new THREE.Group(); g.name = name;
  const sc = pivot(g, 0, 0, 0, 'scale'); sc.scale.setScalar(scale);
  const hop = pivot(sc, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 1.05, 0, `${name} tilt`);
  const fill = (c, k = 0.05) => (P) => { P.gradient(P2.shade(c, -k), P2.shade(c, k), 0); P.innerShade('#3a2414', { alpha: 0.2, blurPx: 7 }); };
  // legs: a boot and a trouser leg each, on hip pivots (they swing when he walks)
  const legPiece = K.piece((c, ink) => { c.translate(0, 1.1); c.fillStyle = ink(legs); D2.rect(c, -0.13, -0.95, 0.26, 0.95, 0.04); c.fillStyle = ink(INK.boot); blob(c, [[-0.15, -0.72], [0.15, -0.72], [0.17, -0.98], [0.26, -1.06], [0.24, -1.1], [-0.16, -1.1]]); c.translate(0, -1.1); }, 0.6, 1.16, `${name} leg`, { layer: { depth: 0.6 } });
  const legP = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.2, 1.1, 0.0, `${name} leg ${sd}`); K.card(legPiece, { parent: p, y: -1.1, name: `${name} leg ${sd}`, back: fill(P2.shade(legs, -0.1)) }); return p; });
  // the coat (or the dress): frontal card, its profile behind
  const ZB = 0.14, yl = -0.12;
  const body = K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, sym([[0, 1.42], [0.3, 1.4], [0.46, 1.28], [0.5, 0.9], [0.56, 0.3], [0.6, 0.0], [0, 0.0]]), 0.6);
    c.fillStyle = ink(coatDeep); D2.rect(c, -0.035, 0.0, 0.07, 1.2);
    if (apron) { c.fillStyle = ink(apron); blob(c, sym([[0, 1.05], [0.26, 1.04], [0.32, 0.5], [0.38, 0.06], [0, 0.06]])); }
    if (shawl) { c.fillStyle = ink(shawl); blob(c, sym([[0, 1.44], [0.36, 1.4], [0.52, 1.18], [0.4, 0.95], [0, 0.72]])); }
    if (scarf) { c.fillStyle = ink(scarf); D2.rect(c, -0.32, 1.26, 0.64, 0.16, 0.06); D2.rect(c, 0.08, 0.86, 0.14, 0.46, 0.05); }
    if (!apron) { c.fillStyle = ink(INK.boot, 'print'); for (const y of [0.85, 0.6, 0.35]) D2.ell(c, -0.1, y, 0.035, 0.035); }
  }, 1.3, 1.5, `${name} body`, { layer: { depth: 0.8 } });
  K.card(body, { y: yl, z: ZB, parent: tilt, name: `${name} body`, back: fill(coatDeep) });
  const bside = K.card([[[0, 0.0], [0, 1.4], [-0.25, 1.42], [-0.48, 1.2], [-0.52, 0.6], [-0.6, 0.0]], fill(P2.shade(coat, -0.04))], { y: yl, z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} side` });
  // arms
  const armPiece = K.piece((c, ink) => { c.translate(0, 1.0); c.fillStyle = ink(shawl || coat); ribbon(c, [[0, 0], [0.02, -0.4], [0, -0.82]], 0.26, 0.2); c.fillStyle = ink(INK.skin); D2.ell(c, 0, -0.9, 0.11, 0.12); c.translate(0, -1.0); }, 0.34, 1.06, `${name} arm`, { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.56, yl + 1.28, ZB + T + GAP + 0.05, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -1.0, ry: sd * rad(24), name: `${name} arm ${sd}`, back: fill(coatDeep, 0.02) }); return p; });
  // the head
  const neck = pivot(tilt, 0, yl + 1.4, ZB - 0.05, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.26, R = 0.4;
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.15, y = 0.5;
    if (kind === 'arc') { line(c, ink, INK.eye, 0.035, [[x - 0.06, y - 0.01], [x, y + 0.05], [x + 0.06, y - 0.01]]); }
    else { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.04, kind === 'soft' ? 0.036 : 0.048); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.012, y + 0.016, 0.013, 0.013); }
    const bl = kind === 'worry' ? 0.6 : kind === 'firm' ? -0.6 : 0;
    line(c, ink, beard ? INK.beardDeep : INK.hair, 0.04, [[x - sx * 0.07, y + 0.11 + bl * 0.03], [x + sx * 0.07, y + 0.11 - bl * 0.03]], false);
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.skin); D2.ell(c, 0, R, R * 0.92, R);
    if (beard) { c.fillStyle = ink(INK.beard); blob(c, sym([[0, 0.34], [0.22, 0.38], [0.36, 0.42], [0.38, 0.24], [0.26, 0.04], [0.1, -0.06], [0, -0.08]])); }
    c.fillStyle = ink(INK.blush, 'print'); D2.ell(c, -0.24, 0.38, 0.07, 0.05); D2.ell(c, 0.24, 0.38, 0.07, 0.05);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.fillStyle = ink(INK.skinDeep); D2.ell(c, 0, 0.4, 0.07, 0.07);                 // the nose
  }, 0.9, 0.9, `${name} face ${kind}`, { layer: { depth: 0.6 } });
  const EK = [...new Set(Object.values(PERSON_FACES).map((f) => f[0]))];
  const faceC = K.faces(EK, (k) => { const pc = facePiece(k); return pc; }, { parent: head, z: ZF, y: 0.08, name: `${name} face`, back: fill(INK.skinDeep, 0.02) });
  const skull = K.card([[[0, 0.1], [0, 0.85], [-0.3, 0.9], [-0.5, 0.6], [-0.42, 0.2]], fill(bun ? INK.hair : INK.skinDeep)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(++SLOT, skull, ...Object.values(faceC.cards));
  // the hair or cap behind the face's top (a bigger card behind: a knit cap with a bobble, or a grey bun)
  K.card(K.piece((c, ink) => {
    if (bun) { c.fillStyle = ink(INK.hair); D2.ell(c, 0, 0.5, 0.46, 0.36); D2.ell(c, 0, 0.86, 0.2, 0.17); }
    else { c.fillStyle = ink(cap); blob(c, sym([[0, 0.92], [0.3, 0.86], [0.44, 0.62], [0.48, 0.42], [0, 0.42]])); c.fillStyle = ink(P2.shade(cap, -0.15)); D2.rect(c, -0.48, 0.38, 0.96, 0.14, 0.05); c.fillStyle = ink(INK.beard); D2.ell(c, 0, 0.98, 0.11, 0.11); }
  }, 1.0, 1.1, `${name} hair`, { layer: { depth: 0.5 } }), { parent: head, z: ZF - T - GAP * 2, y: 0.08, name: `${name} hair`, back: fill(bun ? INK.hair : cap, 0.02) });
  const MO = { smile: 0, flat: 0, open: 0.05 };
  const mouth = K.faces(Object.keys(MO), (n) => { const d = MO[n]; return K.piece((c, ink) => {
    c.translate(0, d + 0.01);
    if (beard) { c.fillStyle = ink(INK.beard); blob(c, sym([[0, 0.05], [0.12, 0.08], [0.2, 0.04], [0.14, -0.02], [0, -0.0]])); }
    else { c.fillStyle = ink(INK.skin); D2.ell(c, 0, 0.0, 0.13, 0.06); }
    if (d > 0) { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, -0.02, 0.05, d * 0.7 + 0.01); }
    else if (n === 'smile') line(c, ink, INK.mouth, 0.02, [[-0.06, -0.0], [0, -0.035], [0.06, -0.0]]);
    else line(c, ink, INK.mouth, 0.02, [[-0.05, -0.02], [0.05, -0.02]], false);
    c.translate(0, -d - 0.01);
  }, 0.44, 0.16 + d * 2, `${name} mouth ${n}`, { layer: { depth: 0.4 }, soft: 0.1 }); }, { parent: head, z: ZF + 0.04, y: 0.08 + 0.22, name: `${name} mouth`, back: fill(beard ? INK.beard : INK.skin, 0.02) });
  const person = {
    group: g, s: scale, hop, tilt, neck, head, arms, legs: legP, face: faceC, mouth, expr: null, height: 3.3 * scale,
    setFace(n, open = false) { const f = PERSON_FACES[n] || PERSON_FACES.kind; faceC.show(f[0]); mouth.show(open ? f[2] : f[1]); person.expr = n; },
    /** y, lean, headYaw, headPitch, headRoll, armL / armR: [swing fwd deg, out deg], step (-1..1 the legs), shake */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0); tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0); head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-20, a[0])), 0, sd * rad(6) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0; legP[0].rotation.x = rad(18 * st); legP[1].rotation.x = -rad(18 * st);
    },
    /** A point in the tilt frame (the chest): where he holds something in his arms. */
    chestPoint(x = 0, y = 0.75, z = 0.62, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return tilt.localToWorld(out.set(x, y, z)); },
    headPoint(x = 0, y = 0.48, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  person.setFace('kind'); person.pose({});
  return person;
}
