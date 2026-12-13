// 나의 빨간 자동차 / the people and small things: paper models built in code (no generated images).
//   buildKid     이현, the child: a toy-proportioned paper model (big head), legs and arms on pivots, a face card
//                per expression (and per open mouth), a hair cap and a skull profile behind it (a T)
//   buildFigure  a small toy figure (the toy thieves, the poorly dolls): one function with options
//   buildButterfly  two wing cards on hinges
// Each model faces +z, its origin on the ground between its feet.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

export const KID_FACES = ['look', 'wow', 'sad', 'happy', 'sleep'];

export function buildKid(H, { skin = '#f6d2b4', hair = '#3a2a24', shirt = '#f2c84a', shirtDeep = '#d9a832', pants = '#4f78b8', shoe = '#d9433a' } = {}) {
  const K = actorKit(H, { T: 0.05, ppu: 150, edge: 0.014, edgeColor: '#f3e2c8', depth: 0.45, shade: '#4a2a14', bump: 0.5 });
  const T = K.T, g = new THREE.Group(); g.name = 'kid';
  const hop = pivot(g, 0, 0, 0, 'kid hop'), tilt = pivot(hop, 0, 0.95, 0, 'kid tilt');
  const flat = (col, k = 0.04) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a2a14', { alpha: 0.2, blurPx: 7 }); };
  // legs
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 1.0);
    c.fillStyle = ink(pants); D2.rect(c, -0.13, -0.62, 0.26, 0.64, 0.08);
    c.fillStyle = ink(skin); D2.rect(c, -0.09, -0.86, 0.18, 0.28, 0.05);
    c.fillStyle = ink(shoe); blob(c, [[-0.13, -0.98], [-0.14, -0.86], [0.0, -0.8], [0.14, -0.86], [0.15, -0.98]]);
    c.translate(0, -1.0);
  }, 0.42, 1.04, 'kid leg', { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.17, 1.0, 0, `kid leg ${sd}`); K.card(legPiece, { parent: p, y: -1.0, name: `kid leg ${sd}`, back: flat(P2.shade(pants, -0.1)) }); return p; });
  // body: the shirt (front) and its profile behind
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(shirt); blob(c, sym([[0, 1.0], [0.3, 0.98], [0.42, 0.86], [0.44, 0.5], [0.4, 0.1], [0.3, 0.0], [0, 0.0]]));
    c.fillStyle = ink(shirtDeep); for (let k = 0; k < 3; k++) D2.rect(c, -0.4, 0.22 + k * 0.24, 0.8, 0.08, 0.03);
    c.fillStyle = ink(pants); D2.rect(c, -0.4, -0.02, 0.8, 0.16, 0.05);
  }, 0.96, 1.04, 'kid body', { layer: { depth: 0.7 } });
  K.card(bodyFront, { parent: tilt, y: 0.0, z: 0.06, name: 'kid body', back: flat(shirtDeep) });
  K.card([[[0.2, 0], [0.24, 0.6], [0.16, 0.98], [-0.14, 0.98], [-0.22, 0.6], [-0.2, 0]].map(([x, y]) => [x - 0.26, y]), flat(P2.shade(shirt, -0.05))], { parent: tilt, z: 0.06 - T / 2 - 0.012, ry: PROFILE, name: 'kid body side' });
  // arms
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.86);
    c.fillStyle = ink(shirt); ribbon(c, [[0, 0], [0.01, -0.32]], 0.24, 0.2);
    c.fillStyle = ink(skin); ribbon(c, [[0.01, -0.3], [0.0, -0.68]], 0.15, 0.13);
    c.fillStyle = ink(skin); D2.ell(c, 0, -0.74, 0.1, 0.1);
    c.translate(0, -0.86);
  }, 0.36, 0.92, 'kid arm', { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.5, 0.88, 0.1, `kid arm ${sd}`); K.card(armPiece, { parent: p, y: -0.86, ry: sd * rad(20), name: `kid arm ${sd}`, back: flat(P2.shade(skin, -0.08)) }); return p; });
  // head
  const neck = pivot(tilt, 0, 0.98, 0.04, 'kid neck'), head = pivot(neck, 0, 0, 0, 'kid head');
  const FACE = sym([[0, 1.02], [0.34, 0.98], [0.52, 0.8], [0.56, 0.52], [0.5, 0.26], [0.34, 0.08], [0, 0.0]]);
  const facePiece = (name) => {
    const [ex, open] = name.split(':');
    return K.piece((c, ink) => {
      c.fillStyle = ink(skin); blob(c, FACE);
      c.fillStyle = ink(hair); blob(c, [[-0.56, 0.62], [-0.5, 0.86], [-0.3, 1.02], [0, 1.07], [0.3, 1.02], [0.5, 0.86], [0.56, 0.62], [0.36, 0.76], [0.14, 0.7], [-0.12, 0.76], [-0.34, 0.72]]);   // the fringe
      c.fillStyle = ink('#f2a093', 'print'); D2.ell(c, -0.33, 0.36, 0.09, 0.06); D2.ell(c, 0.33, 0.36, 0.09, 0.06);
      const ey = 0.5;
      for (const sx of [-1, 1]) {
        const x = sx * 0.2;
        if (ex === 'happy' || ex === 'sleep') { line(c, ink, '#2b1a12', 0.035, ex === 'happy' ? [[x - 0.08, ey - 0.02], [x, ey + 0.07], [x + 0.08, ey - 0.02]] : [[x - 0.08, ey + 0.02], [x, ey - 0.05], [x + 0.08, ey + 0.02]]); continue; }
        const big = ex === 'wow' ? 1.25 : 1;
        c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, x, ey, 0.06 * big, 0.075 * big);
        c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, x - 0.02, ey + 0.03, 0.022, 0.022);
        if (ex === 'sad') { line(c, ink, '#2b1a12', 0.03, [[x - sx * 0.1, ey + 0.16], [x + sx * 0.08, ey + 0.11]], false); c.fillStyle = ink('#9fd0e6', 'print'); D2.ell(c, x + sx * 0.02, ey - 0.13, 0.03, 0.05); }
        if (ex === 'wow') line(c, ink, '#2b1a12', 0.028, [[x - 0.08, ey + 0.17], [x, ey + 0.2], [x + 0.08, ey + 0.17]]);
      }
      const my = 0.24;
      if (open) {
        c.fillStyle = ink('#8c2f28', 'print');
        if (ex === 'wow') D2.ell(c, 0, my, 0.07, 0.085); else if (ex === 'sad') blob(c, [[-0.11, my + 0.02], [0, my + 0.05], [0.11, my + 0.02], [0.06, my - 0.07], [-0.06, my - 0.07]]); else blob(c, [[-0.13, my + 0.05], [0.13, my + 0.05], [0.08, my - 0.06], [0, my - 0.08], [-0.08, my - 0.06]]);
        c.fillStyle = ink('#f0918a', 'print'); D2.ell(c, 0, my - 0.04, 0.05, 0.022);
      } else if (ex === 'sad') line(c, ink, '#5a2a20', 0.03, [[-0.09, my - 0.02], [0, my + 0.03], [0.09, my - 0.02]]);
      else if (ex === 'wow') { c.fillStyle = ink('#8c2f28', 'print'); D2.ell(c, 0, my, 0.045, 0.05); }
      else line(c, ink, '#5a2a20', 0.03, [[-0.1, my + 0.03], [0, my - 0.04], [0.1, my + 0.03]]);
    }, 1.2, 1.1, `kid face ${name}`, { layer: { depth: 0.6 } });
  };
  const names = KID_FACES.flatMap((n) => [n, `${n}:o`]);
  const face = K.faces(names, facePiece, { parent: head, z: 0.12, name: 'kid face', back: flat(hair) });
  K.card([sym([[0, 1.1], [0.36, 1.04], [0.58, 0.8], [0.6, 0.45], [0.5, 0.25], [0, 0.2]]), flat(hair, 0.06)], { parent: head, z: 0.02, name: 'kid hair back', back: flat(hair) });
  K.card([[[0.12, 0.05], [0.14, 0.6], [0.04, 1.02], [-0.3, 1.06], [-0.52, 0.8], [-0.56, 0.45], [-0.4, 0.15], [-0.1, 0.02]].map(([x, y]) => [x - 0.2, y]), (P) => { flat(skin)(P); P.layer([[0.1, 1.0], [0.12, 0.72], [-0.1, 0.62], [-0.5, 0.64], [-0.52, 0.86], [-0.3, 1.06], [0.04, 1.04]].map(([x, y]) => [x - 0.2, y]), hair, { depth: 0.7 }); P.layer((c) => D2.ell(c, -0.42, 0.5, 0.08, 0.1), P2.shade(skin, -0.08), { depth: 0.5 }); }],
    { parent: head, z: 0.07, ry: PROFILE, name: 'kid skull' });
  const kid = {
    group: g, hop, tilt, neck, head, arms, legs, face, expr: null,
    setFace(name, open = false) { face.show(open ? `${name}:o` : name); kid.expr = name; },
    /** p: y, lean, headYaw, headPitch (+ down), headRoll, armL / armR: [swing fwd/up, out] (deg), step (-1..1), lie (deg: lying back). */
    pose(p = {}) {
      hop.position.y = p.y ?? 0;
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(a[0]), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const s = p.step ?? 0; legs[0].rotation.x = rad(28 * s); legs[1].rotation.x = -rad(28 * s);
      g.rotation.x = -rad(p.lie ?? 0);
    },
    /** World point of the right hand (where the red car is held). */
    hand(i = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return arms[i].localToWorld(out.set(0, -0.78, 0.08)); },
    headPoint(x = 0, y = 0.5, z = 0.15, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  kid.setFace('look'); kid.pose({});
  return kid;
}

/** A small toy figure: a body card with its profile, a head with a printed face, two arms on pivots. */
export function buildFigure(H, { h = 0.8, skin = '#f6d2b4', top = '#3a3640', stripe = '#f4efe3', bottom = '#3a3640', hat = '#3a3640', mask = true, bear = false, bandage = false, name = 'figure' } = {}) {
  const K = actorKit(H, { T: 0.018, ppu: 260, edge: 0.008, edgeColor: '#efe0c8', depth: 0.3, shade: '#3a2010', bump: 0.5 });
  const s = h / 0.8, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`);
  const body = K.piece((c, ink) => {
    c.fillStyle = ink(bottom); D2.rect(c, -0.13 * s, 0, 0.26 * s, 0.22 * s, 0.04 * s);
    c.fillStyle = ink(top); blob(c, sym([[0, 0.5 * s], [0.13 * s, 0.49 * s], [0.17 * s, 0.4 * s], [0.17 * s, 0.2 * s], [0, 0.18 * s]]));
    if (stripe) { c.fillStyle = ink(stripe); for (let k = 0; k < 3; k++) D2.rect(c, -0.16 * s, (0.23 + k * 0.08) * s, 0.32 * s, 0.035 * s); }
  }, 0.42 * s, 0.52 * s, `${name} body`, { layer: { depth: 0.6 } });
  K.card(body, { parent: hop, z: 0.03, name: `${name} body` });
  K.card([[[0.08 * s, 0], [0.1 * s, 0.48 * s], [-0.1 * s, 0.48 * s], [-0.08 * s, 0]], (P) => { P.fill(P2.shade(top, -0.06)); }], { parent: hop, z: 0.0, ry: PROFILE, name: `${name} side` });
  const headP = pivot(hop, 0, 0.47 * s, 0.03, `${name} head`);
  const headPiece = K.piece((c, ink) => {
    const col = bear ? '#b98a5c' : skin;
    if (bear) { c.fillStyle = ink(col); D2.ell(c, -0.12 * s, 0.27 * s, 0.06 * s, 0.06 * s); D2.ell(c, 0.12 * s, 0.27 * s, 0.06 * s, 0.06 * s); }
    c.fillStyle = ink(col); D2.ell(c, 0, 0.15 * s, 0.15 * s, 0.14 * s);
    if (hat && !bear) { c.fillStyle = ink(hat); blob(c, [[-0.16 * s, 0.17 * s], [-0.12 * s, 0.27 * s], [0, 0.31 * s], [0.12 * s, 0.27 * s], [0.16 * s, 0.17 * s], [0.19 * s, 0.15 * s], [-0.19 * s, 0.15 * s]]); }
    if (bear) { c.fillStyle = ink('#e8cfae'); D2.ell(c, 0, 0.1 * s, 0.07 * s, 0.05 * s); }
    if (mask) { c.fillStyle = ink('#2a2228'); D2.rect(c, -0.15 * s, 0.13 * s, 0.3 * s, 0.06 * s, 0.03 * s); c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, -0.06 * s, 0.16 * s, 0.022 * s, 0.022 * s); D2.ell(c, 0.06 * s, 0.16 * s, 0.022 * s, 0.022 * s); }
    else { c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, -0.055 * s, 0.16 * s, 0.018 * s, 0.022 * s); D2.ell(c, 0.055 * s, 0.16 * s, 0.018 * s, 0.022 * s); }
    c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, 0, bear ? 0.115 * s : 0.08 * s, 0.025 * s, 0.015 * s);
    if (bandage) { c.fillStyle = ink('#fbf3dc'); D2.rect(c, -0.15 * s, 0.2 * s, 0.3 * s, 0.045 * s, 0.01 * s); c.fillStyle = ink('#e0483e', 'print'); D2.rect(c, 0.04 * s, 0.205 * s, 0.03 * s, 0.035 * s); }
  }, 0.44 * s, 0.34 * s, `${name} head`, { layer: { depth: 0.6 } });
  K.card(headPiece, { parent: headP, name: `${name} head` });
  const armPiece = K.piece((c, ink) => { c.translate(0, 0.24 * s); c.fillStyle = ink(top); ribbon(c, [[0, 0], [0, -0.16 * s]], 0.08 * s, 0.07 * s); c.fillStyle = ink(bear ? '#b98a5c' : skin); D2.ell(c, 0, -0.19 * s, 0.04 * s, 0.04 * s); c.translate(0, -0.24 * s); }, 0.12 * s, 0.26 * s, `${name} arm`, { layer: { depth: 0.5 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.2 * s, 0.45 * s, 0.05, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.24 * s, name: `${name} arm ${sd}` }); return p; });
  return {
    group: g, hop, arms,
    /** p: y, up (0..1: hands up), step (-1..1), lean. */
    pose(p = {}) {
      hop.position.y = p.y ?? 0; hop.rotation.x = rad(p.lean ?? 0);
      const up = p.up ?? 0;
      arms.forEach((a, i) => { const sd = i ? 1 : -1; a.rotation.set(0, 0, sd * rad(8 + 150 * up) + (p.step ?? 0) * 0.3 * sd); });
      hop.rotation.z = rad(6 * (p.step ?? 0));
    },
  };
}

/** A butterfly: two wings on hinges either side of a body. */
export function buildButterfly(H, { wing = '#f2a6c8', spot = '#f6d26a', size = 0.55 } = {}) {
  const K = actorKit(H, { T: 0.012, ppu: 220, edge: 0.006, edgeColor: '#f8e6ee', depth: 0.3, bump: 0.4 });
  const g = new THREE.Group(); g.name = 'butterfly';
  const s = size;
  const wingPiece = K.piece((c, ink) => {
    c.fillStyle = ink(wing); blob(c, [[0, 0.05 * s], [0.25 * s, 0.4 * s], [0.48 * s, 0.38 * s], [0.5 * s, 0.18 * s], [0.38 * s, 0.05 * s], [0.45 * s, -0.1 * s], [0.3 * s, -0.3 * s], [0.1 * s, -0.22 * s], [0, -0.05 * s]].map(([x, y]) => [x, y + 0.35 * s]));
    c.fillStyle = ink(spot); D2.ell(c, 0.3 * s, 0.6 * s, 0.08 * s, 0.07 * s); D2.ell(c, 0.24 * s, 0.17 * s, 0.06 * s, 0.05 * s);
  }, 1.1 * s, 0.8 * s, 'butterfly wing', { layer: { depth: 0.4 }, soft: 0.08 });
  const wings = [-1, 1].map((sd) => { const p = pivot(g, 0, 0, 0, 'butterfly wing'); K.card(wingPiece, { parent: p, x: 0, y: -0.35 * s, rx: -Math.PI / 2, ry: 0, name: 'butterfly wing', back: 'mirror' }); p.scale.x = sd; return p; });
  K.card([[[0.02 * s, -0.25 * s], [0.03 * s, 0.25 * s], [-0.03 * s, 0.25 * s], [-0.02 * s, -0.25 * s]], (P) => P.fill('#4a3438')], { parent: g, rx: -Math.PI / 2, name: 'butterfly body' });
  return { group: g, flap(a) { wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * rad(a); }); } };
}
