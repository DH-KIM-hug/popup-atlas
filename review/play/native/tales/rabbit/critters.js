// 토끼와 거북이 / the forest friends (the audience, the owl postman, the raccoon referee): ONE paper model with a kind
// (ink.js KINDS): a frontal body with its profile behind it (a T), a head card per expression (calm, cheering) with the
// kind's ears / beak / horns / comb cut into its outline, wings or arms on shoulder pivots, flat feet. They do not speak
// (the narrator tells what they do), so two faces each are enough. buildCritter(H, kind, { scale }) -> the rig; faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK, KINDS } from './ink.js';

const rad = (d) => d * Math.PI / 180;
let SLOT = 9600;

export function buildCritter(H, kind, { scale = 1 } = {}) {
  const C = KINDS[kind]; if (!C) throw new Error(`critter: no kind "${kind}"`);
  const K = actorKit(H, { T: 0.03, ppu: 200, edge: 0.01, edgeColor: P2.shade(C.body, 0.08), depth: 0.3, shade: '#4a3020' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = kind;
  const inner = pivot(g, 0, 0, 0, `${kind} scale`); inner.scale.setScalar(scale);
  const hop = pivot(inner, 0, 0, 0, `${kind} hop`), tilt = pivot(hop, 0, 0.06, 0, `${kind} tilt`);
  const fill = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.16, blurPx: 6 }); };
  const bird = kind === 'duck' || kind === 'chicken' || C.owl;
  // ---- body ----------------------------------------------------------------------------------------------------------------
  const BW = C.owl ? 0.36 : bird ? 0.32 : 0.34, BH = C.owl ? 0.7 : 0.62;
  const front = K.card(K.piece((c, ink) => {
    c.fillStyle = ink(C.body); blob(c, sym([[0, BH], [BW * 0.5, BH * 0.97], [BW * 0.86, BH * 0.78], [BW, BH * 0.45], [BW * 0.92, BH * 0.15], [BW * 0.55, 0], [0, 0]]));
    if (C.wool) { c.fillStyle = ink(P2.shade(C.body, 0.03)); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; D2.ell(c, Math.cos(a) * BW * 0.7, BH * 0.45 + Math.sin(a) * BH * 0.36, 0.1, 0.1); } }
    else { c.fillStyle = ink(C.owl ? C.face : P2.shade(C.body, 0.08)); blob(c, sym([[0, BH * 0.8], [BW * 0.45, BH * 0.7], [BW * 0.55, BH * 0.35], [BW * 0.35, BH * 0.08], [0, BH * 0.04]])); }
    if (C.spot) { c.fillStyle = ink(C.spot); D2.ell(c, -BW * 0.55, BH * 0.55, 0.09, 0.12); D2.ell(c, BW * 0.6, BH * 0.25, 0.08, 0.07); }
    if (C.stripe) { c.fillStyle = ink(C.stripe, 'print'); for (const y of [0.5, 0.36]) { D2.rect(c, -BW * 0.95, BH * y, 0.12, 0.035, 0.015); D2.rect(c, BW * 0.95 - 0.12, BH * y, 0.12, 0.035, 0.015); } }
    if (C.owl) { c.fillStyle = ink(C.deep, 'print'); for (let r = 0; r < 3; r++) for (let k = -1; k <= 1; k++) D2.ell(c, k * 0.1 + (r % 2) * 0.05, BH * (0.25 + r * 0.14), 0.03, 0.02); }
  }, BW * 2 + 0.2, BH + 0.1, `${kind} body`, { layer: { depth: 0.9 } }), { parent: tilt, z: 0.06, name: `${kind} body`, back: fill(C.deep) });
  const side = K.card([[[0.02, 0], [0.02, BH * 0.95], [-0.1, BH], [-0.26, BH * 0.8], [-0.32, BH * 0.4], [-0.25, 0.04], [-0.1, 0]], fill(P2.shade(C.body, -0.04))], { parent: tilt, z: 0.06 - T / 2 - GAP, ry: PROFILE, name: `${kind} body side` });
  // the raccoon's ringed tail, a duck's / hen's tail feathers: a profile card behind
  if (kind === 'raccoon' || bird) K.card(K.piece((c, ink) => {
    if (kind === 'raccoon') { c.fillStyle = ink(C.body); ribbon(c, [[0, 0.1], [-0.25, 0.2], [-0.42, 0.5]], 0.2, 0.14); c.fillStyle = ink(C.mask, 'print'); for (const [x, y] of [[-0.18, 0.17], [-0.33, 0.3], [-0.42, 0.45]]) D2.ell(c, x, y, 0.07, 0.04, 0.7); }
    else { c.fillStyle = ink(kind === 'chicken' ? '#e04a3c' : C.deep); for (let k = 0; k < 3; k++) P2.fillLeaf(c, -0.02, 0.1, 0.32 - k * 0.04, Math.PI * (0.6 + k * 0.12), 0.32); }
  }, 1.0, 0.8, `${kind} tail`, { layer: { depth: 0.5 } }), { parent: tilt, y: 0.06, z: -0.24, ry: PROFILE, name: `${kind} tail` });
  // ---- arms / wings ----------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.3);
    c.fillStyle = ink(bird ? C.deep : C.body);
    if (bird) P2.fillLeaf(c, 0, 0, 0.3, -Math.PI / 2, 0.42); else { ribbon(c, [[0, 0], [0.01, -0.13], [0, -0.24]], 0.1, 0.085); c.fillStyle = ink(C.feet); D2.ell(c, 0, -0.25, 0.05, 0.05); }
    c.translate(0, -0.3);
  }, 0.24, 0.4, `${kind} arm`, { layer: { depth: 0.6 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * (BW + 0.02), BH * 0.78, 0.06 + T + GAP + 0.02, `${kind} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.3, ry: sd * rad(28), name: `${kind} arm ${sd}`, back: fill(C.deep, 0.02) }); return p; });
  // ---- feet ------------------------------------------------------------------------------------------------------------------
  const footPiece = K.piece((c, ink) => { c.fillStyle = ink(C.feet); D2.ell(c, 0, 0.1, 0.08, 0.1); }, 0.2, 0.22, `${kind} foot`, { layer: { depth: 0.5 }, soft: 0.1 });
  for (const sd of [-1, 1]) { const p = pivot(hop, sd * 0.14, 0.02, 0.05, `${kind} foot ${sd}`); K.card(footPiece, { parent: p, rx: Math.PI / 2, z: -0.04, name: `${kind} foot ${sd}`, back: false, rim: 0.01 }); }
  // ---- head: one card per face, the kind's features cut into it -------------------------------------------------------------------
  const neck = pivot(tilt, 0, BH - 0.02, 0.04, `${kind} neck`), head = pivot(neck, 0, 0, 0, `${kind} head`);
  const HR = C.owl ? 0.36 : 0.32;
  const headPiece = (open) => K.piece((c, ink) => {
    const r = HR, cy = r * 0.95;
    // ears / horns / comb / tufts behind the face
    if (kind === 'cow') { c.fillStyle = ink(C.horn); P2.fillLeaf(c, -r * 0.5, cy + r * 0.7, 0.22, Math.PI * 0.62, 0.4); P2.fillLeaf(c, r * 0.5, cy + r * 0.7, 0.22, Math.PI * 0.38, 0.4); c.fillStyle = ink(C.ear); D2.ell(c, -r * 1.05, cy + r * 0.25, 0.16, 0.08, 0.3); D2.ell(c, r * 1.05, cy + r * 0.25, 0.16, 0.08, -0.3); }
    if (kind === 'pig') { c.fillStyle = ink(C.ear); D2.poly(c, [[-r * 0.85, cy + r * 0.45], [-r * 0.45, cy + r * 0.85], [-r * 0.95, cy + r * 1.1]]); D2.poly(c, [[r * 0.85, cy + r * 0.45], [r * 0.45, cy + r * 0.85], [r * 0.95, cy + r * 1.1]]); }
    if (kind === 'cat' || kind === 'raccoon') { c.fillStyle = ink(C.ear); D2.poly(c, [[-r * 0.9, cy + r * 0.35], [-r * 0.3, cy + r * 0.85], [-r * 0.8, cy + r * 1.25]]); D2.poly(c, [[r * 0.9, cy + r * 0.35], [r * 0.3, cy + r * 0.85], [r * 0.8, cy + r * 1.25]]); }
    if (kind === 'dog') { c.fillStyle = ink(C.ear); D2.ell(c, -r * 0.95, cy - r * 0.05, 0.11, 0.24, -0.3); D2.ell(c, r * 0.95, cy - r * 0.05, 0.11, 0.24, 0.3); }
    if (kind === 'sheep') { c.fillStyle = ink(C.body); for (let k = 0; k < 8; k++) { const a = Math.PI * (0.05 + k / 7 * 0.9); D2.ell(c, Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85, 0.13, 0.13); } c.fillStyle = ink(C.ear); D2.ell(c, -r * 1.05, cy, 0.14, 0.07, 0.2); D2.ell(c, r * 1.05, cy, 0.14, 0.07, -0.2); }
    if (kind === 'chicken') { c.fillStyle = ink(C.comb); for (const x of [-0.08, 0, 0.08]) D2.ell(c, x, cy + r * 0.95, 0.07, 0.09); }
    if (C.owl) { c.fillStyle = ink(C.tuft); D2.poly(c, [[-r * 0.85, cy + r * 0.4], [-r * 0.35, cy + r * 0.75], [-r * 0.95, cy + r * 1.15]]); D2.poly(c, [[r * 0.85, cy + r * 0.4], [r * 0.35, cy + r * 0.75], [r * 0.95, cy + r * 1.15]]); }
    // the face
    c.fillStyle = ink(kind === 'sheep' ? C.face : C.body); D2.ell(c, 0, cy, r * (kind === 'sheep' ? 0.72 : 1), r * (kind === 'sheep' ? 0.82 : 0.92));
    if (C.owl) { c.fillStyle = ink(C.face); D2.ell(c, -r * 0.4, cy + 0.02, r * 0.42, r * 0.44); D2.ell(c, r * 0.4, cy + 0.02, r * 0.42, r * 0.44); }
    if (C.mask) { c.fillStyle = ink(C.mask); blob(c, [[-r * 0.85, cy + 0.06], [-r * 0.3, cy + 0.12], [0, cy + 0.04], [r * 0.3, cy + 0.12], [r * 0.85, cy + 0.06], [r * 0.5, cy - 0.1], [0, cy - 0.06], [-r * 0.5, cy - 0.1]]); }
    if (C.spot && kind === 'cow') { c.fillStyle = ink(C.spot); D2.ell(c, r * 0.45, cy + r * 0.4, 0.1, 0.08); }
    // eyes
    const ey = cy + r * 0.12, ex = C.owl ? r * 0.4 : r * 0.38;
    for (const sx of [-1, 1]) {
      if (open && !C.owl) line(c, ink, INK.eye, 0.026, [[sx * ex - 0.05, ey - 0.015], [sx * ex, ey + 0.045], [sx * ex + 0.05, ey - 0.015]]);
      else { c.fillStyle = ink(C.owl ? '#fffaf0' : INK.eye, 'print'); D2.ell(c, sx * ex, ey, C.owl ? 0.09 : 0.042, C.owl ? 0.09 : 0.048); if (C.owl) { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, sx * ex, ey, 0.05, 0.055); } c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, sx * ex - 0.012, ey + 0.016, 0.013, 0.013); }
    }
    c.fillStyle = ink('#f2a093'); if (!C.owl && kind !== 'sheep') { D2.ell(c, -r * 0.62, cy - r * 0.25, 0.05, 0.035); D2.ell(c, r * 0.62, cy - r * 0.25, 0.05, 0.035); }
    // beak / snout / nose and the mouth
    const my = cy - r * 0.32;
    if (bird) {
      c.fillStyle = ink(C.beak);
      if (kind === 'duck') D2.ell(c, 0, my + 0.02, 0.13, open ? 0.08 : 0.055); else D2.poly(c, [[-0.06, my + 0.06], [0.06, my + 0.06], [0, my - (open ? 0.08 : 0.04)]]);
      if (open) { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my + 0.0, kind === 'duck' ? 0.08 : 0.025, 0.025); }
      if (kind === 'chicken') { c.fillStyle = ink(C.comb); D2.ell(c, 0.02, my - 0.08, 0.04, 0.06); }
    } else {
      if (C.snout) { c.fillStyle = ink(C.snout); D2.ell(c, 0, my + 0.04, kind === 'pig' ? 0.12 : 0.13, kind === 'pig' ? 0.09 : 0.08); }
      if (kind === 'pig') { c.fillStyle = ink(P2.shade(C.snout, -0.3), 'print'); D2.ell(c, -0.04, my + 0.04, 0.02, 0.03); D2.ell(c, 0.04, my + 0.04, 0.02, 0.03); }
      else { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, 0, my + 0.07, 0.04, 0.028); }
      if (kind === 'cat') for (const sx of [-1, 1]) line(c, ink, '#7a5a3a', 0.01, [[sx * 0.1, my + 0.03], [sx * 0.28, my + 0.06]], false);
      if (open) { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, my - 0.03, 0.05, 0.04); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - 0.05, 0.03, 0.015); }
      else line(c, ink, INK.eye, 0.016, [[-0.04, my - 0.0], [0, my - 0.03], [0.04, my - 0.0]]);
    }
  }, HR * 2.6 + 0.3, HR * 2.6 + 0.2, `${kind} head ${open ? 'cheer' : 'calm'}`, { layer: { depth: 0.8 } });
  const face = K.faces(['calm', 'cheer'], (n) => headPiece(n === 'cheer'), { parent: head, z: 0.12, y: -0.02, name: `${kind} head`, back: fill(C.deep, 0.03) });
  const skull = K.card([[[0.0, 0.02], [0.0, HR * 1.8], [-0.16, HR * 1.86], [-0.3, HR * 1.4], [-0.32, HR * 0.6], [-0.2, 0.06]], fill(P2.shade(kind === 'sheep' ? C.body : C.body, -0.05))], { parent: head, z: 0.12 - T / 2 - GAP, ry: PROFILE, name: `${kind} skull` });
  slotted(++SLOT, side, skull);
  const critter = {
    kind, group: g, hop, tilt, head, neck, arms, face,
    /** p: y, lean (deg), headYaw / headPitch / headRoll, arms [swing deg] (both), armL / armR, cheer (bool: the open face), flap (wings) */
    pose(p = {}) {
      hop.position.y = p.y ?? 0; tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0); head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      const aL = p.armL ?? p.arms ?? 0, aR = p.armR ?? p.arms ?? 0;
      arms[0].rotation.set(-rad(aL), 0, -rad(8 + (p.spread ?? 0)), 'ZXY'); arms[1].rotation.set(-rad(aR), 0, rad(8 + (p.spread ?? 0)), 'ZXY');
      face.show(p.cheer ? 'cheer' : 'calm');
    },
    headPoint(out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(0, HR, 0.12)); },
    clips: () => clips(g),
  };
  critter.pose({});
  return critter;
}
