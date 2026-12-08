// 개미와 베짱이 / the four friends who come to the store (R08-R09): a ladybug, a snail, a pillbug and a firefly. Small
// paper models built in code, one function with a `kind` option (each a body, a head with a happy face, a T behind the
// body so it reads from the side). They do not speak: one face each, and they bob to the music. The models face +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
const KINDS = {
  ladybug: { body: '#d9483c', deep: '#a8322a', head: '#2e2420', spot: '#2e2420', h: 0.62 },
  snail:   { body: '#e2c9a0', deep: '#b89a70', head: '#e2c9a0', shell: '#c27a44', shellDeep: '#8f5430', h: 0.9 },
  pillbug: { body: '#8e939c', deep: '#6c717a', head: '#7a7f88', h: 0.52 },
  firefly: { body: '#4a4038', deep: '#2e2824', head: '#e0703c', glow: '#f6ec7a', h: 0.7 },
};

export function buildGuest(H, kind) {
  const k = KINDS[kind]; if (!k) throw new Error(`guest: no kind "${kind}"`);
  const K = actorKit(H, { T: 0.022, ppu: 260, edge: 0.008, edgeColor: P2.shade(k.body, 0.25), depth: 0.25, shade: '#2a1a10' });
  const T = K.T, g = new THREE.Group(); g.name = kind;
  const bob = pivot(g, 0, 0, 0, `${kind} bob`);
  const fur = (col, s = 0.05) => (P) => { P.gradient(P2.shade(col, -s), P2.shade(col, s), 0); P.innerShade('#2a1a10', { alpha: 0.2, blurPx: 6 }); };
  const happyEyes = (c, ink, y, dx, r = 0.03) => { for (const sx of [-1, 1]) { c.fillStyle = ink(INK.white); D2.ell(c, sx * dx, y, r * 1.5, r * 1.7); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, sx * dx, y - 0.004, r * 0.8, r * 0.95); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, sx * dx - 0.008, y + 0.01, r * 0.3, r * 0.3); } };
  const smile = (c, ink, y, w = 0.04) => line(c, ink, INK.eye, 0.014, [[-w, y + 0.01], [0, y - 0.016], [w, y + 0.01]]);
  let glowCard = null;
  if (kind === 'ladybug' || kind === 'pillbug' || kind === 'firefly') {
    // a dome shell seen from the front (the frontal card), its profile behind (a T), the head in front, low
    const sh = K.piece((c, ink) => {
      if (kind === 'ladybug') {
        c.fillStyle = ink(k.body); blob(c, sym([[0, 0.5], [0.2, 0.47], [0.32, 0.34], [0.35, 0.16], [0.32, 0.04], [0, 0.04]]));
        c.fillStyle = ink(k.spot, 'print'); D2.rect(c, -0.008, 0.06, 0.016, 0.44); for (const [x, y, r] of [[-0.18, 0.34, 0.05], [0.17, 0.3, 0.055], [-0.22, 0.14, 0.045], [0.2, 0.12, 0.05], [-0.07, 0.42, 0.035], [0.08, 0.2, 0.04]]) D2.ell(c, x, y, r, r);
      } else if (kind === 'pillbug') {
        c.fillStyle = ink(k.body); blob(c, sym([[0, 0.42], [0.18, 0.4], [0.3, 0.3], [0.34, 0.15], [0.32, 0.04], [0, 0.04]]));
        c.fillStyle = ink(k.deep, 'print'); for (const y of [0.12, 0.2, 0.28, 0.35]) line(c, ink, k.deep, 0.014, [[-0.3 + y * 0.3, y], [0, y + 0.04], [0.3 - y * 0.3, y]]);
      } else {
        c.fillStyle = ink(k.glow); blob(c, sym([[0, 0.28], [0.12, 0.27], [0.18, 0.18], [0.17, 0.06], [0.1, 0.0], [0, 0.0]]));
        c.fillStyle = ink(k.body); blob(c, sym([[0, 0.6], [0.14, 0.58], [0.22, 0.46], [0.22, 0.3], [0.15, 0.22], [0, 0.2]]));
        c.fillStyle = ink('#f9f6d0', 'print'); D2.ell(c, 0, 0.12, 0.08, 0.06);
      }
    }, 0.76, 0.66, `${kind} shell`, { layer: { depth: 0.7 } });
    const shell = K.card(sh, { parent: bob, y: 0.0, z: -0.02, name: `${kind} shell`, back: fur(k.deep) });
    K.card([[[0, 0.04], [0, 0.48], [-0.2, 0.44], [-0.34, 0.3], [-0.38, 0.14], [-0.3, 0.04]], fur(k.deep)], { parent: bob, z: -0.02 - T / 2 - 0.01, ry: PROFILE, name: `${kind} side` });
    K.card(K.piece((c, ink) => {
      c.fillStyle = ink(k.head); blob(c, sym([[0, 0.24], [0.12, 0.23], [0.17, 0.14], [0.15, 0.04], [0.08, 0.0], [0, 0.0]]));
      if (kind === 'firefly') { c.fillStyle = ink('#2e2824'); D2.ell(c, 0, 0.12, 0.11, 0.09); }
      happyEyes(c, ink, 0.13, 0.065, 0.026); smile(c, ink, 0.06, 0.03);
      c.fillStyle = ink(k.deep); ribbon(c, [[-0.06, 0.2], [-0.12, 0.32], [-0.18, 0.36]], 0.018, 0.014); ribbon(c, [[0.06, 0.2], [0.12, 0.32], [0.18, 0.36]], 0.018, 0.014);
    }, 0.42, 0.42, `${kind} head`, { layer: { depth: 0.6 } }), { parent: bob, y: kind === 'firefly' ? 0.34 : 0.02, z: 0.06, name: `${kind} head`, back: fur(k.deep, 0.02), rim: 0.006 });
    if (kind === 'firefly') glowCard = shell;
  } else {
    // the snail: a long foot (a profile card), a spiral shell on it (a frontal disc + its profile disc), eye stalks
    K.card(K.piece((c, ink) => {
      c.fillStyle = ink(k.body); blob(c, [[-0.42, 0.0], [-0.2, 0.06], [0.1, 0.07], [0.26, 0.16], [0.3, 0.38], [0.36, 0.42], [0.42, 0.34], [0.4, 0.12], [0.36, 0.0]]);
      c.fillStyle = ink(k.deep); ribbon(c, [[0.3, 0.36], [0.28, 0.5], [0.26, 0.6]], 0.024, 0.02); ribbon(c, [[0.38, 0.38], [0.4, 0.52], [0.42, 0.62]], 0.024, 0.02);
      c.fillStyle = ink(INK.eye); D2.ell(c, 0.26, 0.61, 0.028, 0.028); D2.ell(c, 0.42, 0.63, 0.028, 0.028);
      c.fillStyle = ink(INK.white, 'print'); D2.ell(c, 0.255, 0.62, 0.008, 0.008); D2.ell(c, 0.415, 0.64, 0.008, 0.008);
      smile(c, ink, 0.24, 0.025);
    }, 0.9, 0.7, 'snail foot', { layer: { depth: 0.6 } }), { parent: bob, ry: PROFILE + rad(30), name: 'snail foot', back: fur(k.deep, 0.03) });
    K.card(K.piece((c, ink) => {
      c.fillStyle = ink(k.shell); D2.ell(c, 0, 0.27, 0.25, 0.25);
      c.fillStyle = ink(k.shellDeep, 'print'); let r = 0.2; for (let a = 0; a < 10; a += 0.25) { const rr = 0.2 * (1 - a / 11); D2.ell(c, Math.cos(a) * rr * 0.9, 0.27 + Math.sin(a) * rr * 0.9, 0.018, 0.018); r = rr; }
    }, 0.54, 0.54, 'snail shell', { layer: { depth: 0.7 } }), { parent: bob, x: -0.08, y: 0.04, z: -0.12, ry: rad(30), name: 'snail shell', back: fur(k.shellDeep, 0.03) });
  }
  let light = null;
  if (kind === 'firefly') { light = new THREE.PointLight('#fff2a0', 0, 5, 1.6); light.position.set(0, 0.2, 0.25); bob.add(light); }
  const guest = {
    group: g, kind, height: k.h, light, glowCard,
    pose({ y = 0, sway = 0, yaw = 0, glow = 0 } = {}) { bob.position.y = y; bob.rotation.set(0, rad(yaw), rad(sway)); if (light) light.intensity = glow; },
    headPoint(out = new THREE.Vector3()) { g.updateMatrixWorld(true); return bob.localToWorld(out.set(0, k.h * 0.6, 0.1)); },
  };
  return guest;
}
