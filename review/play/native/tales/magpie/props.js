// 은혜 갚은 까치 / props: the scholar's bow and arrow, the water bowl. Each a function with options, built like the
// cast (actorKit cards; T-pairs so they read from the side and from above). They appear when the story reaches them.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, ribbon, D2, PROFILE, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

/** A Korean recurve bow (각궁), held at its grip: the group's origin is the grip, the bow stands along y, the string on -z. */
export function buildBow(H, { len = 2.0 } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 200, edge: 0.006, edgeColor: '#c8a070', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'bow';
  const half = len / 2;
  const pc = K.piece((c, ink) => {
    c.translate(0, half + 0.1);
    c.fillStyle = ink(INK.bow); ribbon(c, [[-0.1, -half], [0.06, -half * 0.75], [0.24, -half * 0.3], [0.26, 0], [0.24, half * 0.3], [0.06, half * 0.75], [-0.1, half]], (u) => 0.09 - 0.04 * Math.abs(u - 0.5));
    c.fillStyle = ink(INK.bowDeep); D2.rect(c, 0.16, -0.16, 0.16, 0.32, 0.04);
    c.fillStyle = ink(INK.sash, 'print'); D2.rect(c, 0.17, -0.06, 0.14, 0.12);
    c.translate(0, -half - 0.1);
  }, 0.7, len + 0.2, 'bow', { layer: { depth: 0.5 } });
  K.card(pc, { parent: g, y: -half - 0.1, x: -0.26, ry: PROFILE, name: 'bow', back: 'mirror' });
  const str = K.piece((c, ink) => { c.fillStyle = ink(INK.string); ribbon(c, [[0, 0.02], [0, len - 0.02]], 0.03, 0.03); }, 0.1, len, 'bow string', { layer: { depth: 0.2 }, soft: 0 });
  const string = K.card(str, { parent: g, y: -half, z: 0.12, ry: PROFILE, name: 'bow string', rim: 0.002 });
  g.userData.string = string;
  return g;
}

/** An arrow: a shaft with a fletching, a T of two cards; the group's origin at the tip, the shaft along -z. */
export function buildArrow(H, { len = 1.5 } = {}) {
  const K = actorKit(H, { T: 0.016, ppu: 220, edge: 0.005, edgeColor: '#e0c8a0', depth: 0.3 });
  const g = new THREE.Group(); g.name = 'arrow';
  const pc = K.piece((c, ink) => {
    c.fillStyle = ink(INK.arrow); ribbon(c, [[-len / 2 + 0.05, 0.12], [len / 2 - 0.12, 0.12]], 0.05, 0.05);
    c.fillStyle = ink('#5a5a60'); D2.poly(c, [[len / 2 - 0.16, 0.05], [len / 2, 0.12], [len / 2 - 0.16, 0.19]]);
    c.fillStyle = ink(INK.fletch); blob(c, [[-len / 2, 0.12], [-len / 2 + 0.08, 0.22], [-len / 2 + 0.36, 0.18], [-len / 2 + 0.36, 0.12], [-len / 2 + 0.36, 0.06], [-len / 2 + 0.08, 0.02]]);
    c.fillStyle = ink(INK.sash, 'print'); D2.rect(c, -len / 2 + 0.38, 0.09, 0.06, 0.06);
  }, len + 0.04, 0.26, 'arrow', { layer: { depth: 0.4 }, soft: 0.1 });
  const a = K.card(pc, { parent: g, y: -0.12, z: -len / 2, ry: PROFILE, name: 'arrow side' });
  const b = K.card(pc, { parent: g, y: 0, z: -len / 2, ry: PROFILE, rz: Math.PI / 2, name: 'arrow top' });
  b.rotation.set(0, PROFILE, Math.PI / 2, 'ZYX'); b.position.set(0.12, 0, -len / 2);
  slotted(9800, a, b);
  return g;
}

/** A pottery bowl of cool water: a frontal bowl card and the water's surface laid on its rim (a T). */
export function buildBowl(H, { r = 0.36 } = {}) {
  const K = actorKit(H, { T: 0.02, ppu: 220, edge: 0.006, edgeColor: '#d8b890', depth: 0.4 });
  const g = new THREE.Group(); g.name = 'bowl';
  const front = K.piece((c, ink) => { c.fillStyle = ink('#9a6a4a'); blob(c, [[-r, r * 0.62], [r, r * 0.62], [r * 0.8, r * 0.2], [r * 0.4, 0], [-r * 0.4, 0], [-r * 0.8, r * 0.2]]); c.fillStyle = ink('#c48a5a'); D2.rect(c, -r * 0.9, r * 0.42, r * 1.8, r * 0.1); }, r * 2 + 0.04, r * 0.7, 'bowl', { layer: { depth: 0.5 } });
  K.card(front, { parent: g, z: 0.0, name: 'bowl' });
  const water = K.piece((c, ink) => { c.fillStyle = ink('#9ed0e0'); D2.ell(c, 0, r * 0.62, r * 0.98, r * 0.6); c.fillStyle = ink('#e6f6fa', 'print'); D2.ell(c, -r * 0.3, r * 0.75, r * 0.3, r * 0.1); }, r * 2 + 0.04, r * 1.3, 'water', { layer: { depth: 0.3 }, soft: 0.06 });
  K.card(water, { parent: g, y: r * 0.62 + 0.012, z: -0.015, rx: -Math.PI / 2, name: 'water', back: false });
  return g;
}
