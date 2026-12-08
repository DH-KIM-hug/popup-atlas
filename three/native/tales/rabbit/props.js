// 토끼와 거북이 / small props the story brings in when it reaches them: the owl's letters, the leaf blanket, the fish in
// the stream, the photo of the finish, the camera flash, confetti. Each a function with options (a later shared library).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';

export function buildProps(H) {
  const K = actorKit(H, { T: 0.025, ppu: 160, edge: 0.01, edgeColor: '#f4ecd8', depth: 0.3, shade: '#3a2a14' });
  const card = (draw, w, h, name, o = {}) => { const m = K.card(K.piece(draw, w, h, name, { layer: { depth: 0.6 } }), { name, ...o }); const g = new THREE.Group(); g.name = name; g.add(m); g.visible = false; H.scene.add(g); return g; };
  /** a letter: a cream envelope with a red heart seal */
  const letter = () => card((c, ink) => { c.fillStyle = ink('#fbf3dc'); D2.rect(c, -0.22, 0, 0.44, 0.3, 0.02); c.fillStyle = ink('#e6d6b0', 'print'); D2.poly(c, [[-0.22, 0.3], [0.22, 0.3], [0, 0.12]]); c.fillStyle = ink('#d9534a'); D2.ell(c, 0, 0.14, 0.05, 0.05); }, 0.56, 0.4, 'letter');
  /** the blanket: a big quilted leaf, laid over the sleeper */
  const blanket = () => card((c, ink) => { c.fillStyle = ink('#e39a4a'); blob(c, [[-1.1, 0.05], [-0.9, 0.55], [-0.2, 0.75], [0.6, 0.62], [1.15, 0.2], [1.0, 0.0], [0.0, -0.05]]); c.fillStyle = ink('#f2c14e', 'print'); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) D2.ell(c, -0.7 + i * 0.45, 0.2 + j * 0.25, 0.06, 0.06); c.strokeStyle = ink('#c47a30', 'print'); c.lineWidth = 0.03; c.beginPath(); c.moveTo(-1.0, 0.25); c.quadraticCurveTo(0, 0.5, 1.05, 0.2); c.stroke(); }, 2.4, 0.9, 'blanket');
  /** a fish: a small orange or blue fish that jumps */
  const fish = (col = '#f09a5b') => card((c, ink) => { c.fillStyle = ink(col); blob(c, [[-0.3, 0.12], [0, 0.24], [0.26, 0.14], [0.3, 0.12], [0.26, 0.06], [0, 0.0]]); D2.poly(c, [[-0.26, 0.12], [-0.46, 0.24], [-0.46, 0.0]]); c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, 0.17, 0.15, 0.025, 0.025); }, 1.0, 0.36, 'fish', { back: 'mirror' });
  /** the photo of the finish: a white-framed print; in it, the turtle's nose a hair ahead of the rabbit's foot on the line */
  const photo = () => card((c, ink) => {
    c.fillStyle = ink('#fbf8f0'); D2.rect(c, -1.1, -0.15, 2.2, 1.85, 0.03);
    c.fillStyle = ink('#c9d69a'); D2.rect(c, -0.95, 0.15, 1.9, 1.4);
    c.fillStyle = ink('#ead7a6', 'print'); D2.rect(c, -0.95, 0.15, 1.9, 0.5);
    for (let k = 0; k < 7; k++) { c.fillStyle = ink(k % 2 ? '#3a3532' : '#fbf6ea', 'print'); D2.rect(c, 0.25, 0.15 + k * 0.2, 0.1, 0.2); }
    c.fillStyle = ink('#f4efe6'); D2.ell(c, 0.05, 0.42, 0.28, 0.14); D2.ell(c, -0.3, 0.75, 0.25, 0.3);           // the rabbit's foot and leg, just behind the line
    c.fillStyle = ink('#6b8b3a'); D2.ell(c, -0.2, 0.32, 0.38, 0.22);                                               // the turtle's shell
    c.fillStyle = ink('#8fbf5a'); D2.ell(c, 0.28, 0.38, 0.16, 0.12);                                               // the turtle's head, its nose over the line
    c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, 0.33, 0.42, 0.025, 0.025);
  }, 2.4, 2.0, 'photo');
  /** the camera flash: a pale starburst */
  const flash = () => card((c, ink) => { c.fillStyle = ink('#fffbe8'); const st = []; for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, r = k % 2 ? 0.25 : 0.7; st.push([Math.cos(a) * r, 0.7 + Math.sin(a) * r]); } D2.poly(c, st); c.fillStyle = ink('#fff2a8'); D2.ell(c, 0, 0.7, 0.2, 0.2); }, 1.6, 1.5, 'flash', { lit: '#ffffff' });
  /** confetti: small paper squares and strips, falling and turning as a pure function of time */
  const confetti = (n = 60) => {
    const cols = ['#e36b5c', '#f2c84e', '#b9a3d6', '#8fbf5a', '#f2a6b8', '#7cc4d8'];
    const geo = new THREE.PlaneGeometry(0.16, 0.11), mats = cols.map((c) => new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: 0.9 }));
    const g = new THREE.Group(); g.name = 'confetti'; const R = P2.rng(77);
    const bits = Array.from({ length: n }, (_, i) => { const m = new THREE.Mesh(geo, mats[i % cols.length]); m.castShadow = false; g.add(m); return { m, x: (R() - 0.5) * 12, z: (R() - 0.5) * 6, s: 0.6 + R() * 0.7, ph: R() * 6.28, sp: 1.5 + R() * 2 }; });
    g.visible = false; H.scene.add(g);
    return { group: g, at(t, t0, cx, cy, cz) {
      const d = t - t0; g.visible = d > 0 && d < 7;
      if (!g.visible) return;
      for (const b of bits) { const y = cy + 6 - d * b.s * 1.4; b.m.visible = y > 0.05; b.m.position.set(cx + b.x + Math.sin(d * 1.3 + b.ph) * 0.4, Math.max(0.05, y), cz + b.z); b.m.rotation.set(d * b.sp + b.ph, d * b.sp * 0.7, b.ph); }
    } };
  };
  /** the sun: a smiling paper sun on a long dowel (paper theatre: the story raises it and sets it) */
  const sun = (stick = 12) => card((c, ink) => {
    c.translate(0, stick);                                            // the dowel from the origin up; the sun at its top
    c.fillStyle = ink('#7c583e'); D2.rect(c, -0.05, -stick, 0.1, stick + 0.2);
    c.fillStyle = ink('#f2c84e'); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; P2.fillLeaf(c, Math.cos(a) * 0.8, Math.sin(a) * 0.8, 0.55, a, 0.42); }
    c.fillStyle = ink('#f6b84b'); D2.ell(c, 0, 0, 0.9, 0.9);
    c.fillStyle = ink('#f2a093'); D2.ell(c, -0.45, -0.18, 0.15, 0.1); D2.ell(c, 0.45, -0.18, 0.15, 0.1);
    c.strokeStyle = ink('#8a4a1e', 'print'); c.lineWidth = 0.07; c.lineCap = 'round';
    for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 0.42, 0.12); c.quadraticCurveTo(sx * 0.3, 0.3, sx * 0.18, 0.12); c.stroke(); }
    c.beginPath(); c.moveTo(-0.22, -0.3); c.quadraticCurveTo(0, -0.5, 0.22, -0.3); c.stroke();
    c.translate(0, -stick);
  }, 3.4, stick + 1.8, 'sun', { k: 0.5 });
  /** a cloud on a dowel that slides across the sky */
  const cloud = (stick = 12) => card((c, ink) => {
    c.translate(0, stick);
    c.fillStyle = ink('#7c583e'); D2.rect(c, -0.05, -stick, 0.1, stick + 0.2);
    c.fillStyle = ink('#f7f3ea'); for (const [x, y, r] of [[-1.2, 0.2, 0.9], [0, 0.6, 1.2], [1.2, 0.2, 0.85], [0.4, -0.2, 0.9], [-0.6, -0.2, 0.85]]) D2.ell(c, x, y, r, r * 0.75);
    c.fillStyle = ink('#e6e2ee', 'print'); D2.ell(c, 0, -0.45, 1.6, 0.18);
    c.translate(0, -stick);
  }, 4.8, stick + 1.8, 'cloud', { k: 0.5 });
  return { letter, blanket, fish, photo, flash, confetti, sun, cloud };
}
