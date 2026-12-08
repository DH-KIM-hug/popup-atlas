// 은혜 갚은 까치 / the serpent (구렁이): a paper model built in code. A chain of body sections that follows a path (on
// the page, up a trunk, into the grass): each section a T of two cards (a profile card standing along the path and a
// top card resting on its upper edge), so the body reads from the side and from above; the head is a T too, with a
// forked tongue on its own pivot. Olive and moss with dark diamonds and a cream belly; amber eyes.
//   buildSnake(H, { n, spacing, r, name }) -> { group, setPath(points), place(d, { lift, tongue }), length, headPoint() }
//   points: [[x, y, z], ...] or [[x, y, z, ux, uy, uz], ...] (the up of the body there: radial on a trunk); d = how far
//   along the path the head is (from the path's start); the body trails behind it along the path.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, ribbon, D2, PROFILE, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

export function buildSnake(H, { n = 18, spacing = 0.3, r = 0.16, name = 'serpent' } = {}) {
  const K = actorKit(H, { T: 0.025, ppu: 200, edge: 0.008, edgeColor: '#9aa86a', depth: 0.35, shade: '#26301a' });
  const g = new THREE.Group(); g.name = name;
  const flat = (col) => (P) => { P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.05), 0); P.innerShade('#1e2412', { alpha: 0.2, blurPx: 6 }); };
  const segs = [];
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), rr = r * (i < 2 ? 0.92 : 1 - 0.62 * Math.pow(k, 1.6)), L = spacing * 1.4;
    const side = K.piece((c, ink) => {
      c.fillStyle = ink(INK.snake); blob(c, [[-L / 2, rr], [-L / 2 + rr * 0.6, rr * 2], [L / 2 - rr * 0.6, rr * 2], [L / 2, rr], [L / 2 - rr * 0.6, 0], [-L / 2 + rr * 0.6, 0]]);
      c.fillStyle = ink(INK.snakeBelly); blob(c, [[-L / 2 + 0.02, rr * 0.5], [L / 2 - 0.02, rr * 0.5], [L / 2 - rr * 0.6, 0.02], [-L / 2 + rr * 0.6, 0.02]]);
      c.fillStyle = ink(INK.snakeMark, 'print'); D2.poly(c, [[-rr * 0.5, rr * 1.4], [0, rr * 1.9], [rr * 0.5, rr * 1.4], [0, rr * 0.9]]);
      c.fillStyle = ink(INK.snakeLit, 'print'); D2.ell(c, -L * 0.3, rr * 1.6, rr * 0.25, rr * 0.12);
    }, L + 0.04, rr * 2 + 0.04, `${name} side ${i}`, { layer: { depth: 0.6 }, soft: 0.14 });
    const top = K.piece((c, ink) => {
      c.fillStyle = ink(INK.snake); blob(c, [[0, 0], [rr * 0.95, rr * 0.5], [rr, L * 0.5], [rr * 0.95, L - rr * 0.5], [0, L], [-rr * 0.95, L - rr * 0.5], [-rr, L * 0.5], [-rr * 0.95, rr * 0.5]]);
      c.fillStyle = ink(INK.snakeDeep); D2.poly(c, [[0, L * 0.18], [rr * 0.6, L * 0.5], [0, L * 0.82], [-rr * 0.6, L * 0.5]]);
      c.fillStyle = ink(INK.snakeMark, 'print'); D2.poly(c, [[0, L * 0.3], [rr * 0.32, L * 0.5], [0, L * 0.7], [-rr * 0.32, L * 0.5]]);
    }, rr * 2 + 0.04, L + 0.04, `${name} top ${i}`, { layer: { depth: 0.6 }, soft: 0.14 });
    const s = new THREE.Group(); s.name = `${name} section ${i}`; g.add(s);
    const a = K.card(side, { parent: s, y: -rr, x: (i % 2 ? 1 : -1) * 0.006, ry: PROFILE, name: `${name} side ${i}`, back: flat(INK.snakeDeep) });
    const b = K.card(top, { parent: s, y: rr + 0.014 + 0.004 * (n - i), z: L / 2, rx: -Math.PI / 2, name: `${name} top ${i}`, back: flat(INK.snakeDeep) });
    slotted(9700, a, b); segs.push({ g: s, r: rr });
  }
  // the head: a profile card and a top card, and the tongue
  const HL = 0.5, HR = r * 1.25;
  const head = new THREE.Group(); head.name = `${name} head`; g.add(head);
  const hs = K.piece((c, ink) => {
    c.fillStyle = ink(INK.snake); blob(c, [[-0.06, HR * 0.4], [-0.02, HR * 1.7], [HL * 0.45, HR * 1.9], [HL * 0.86, HR * 1.4], [HL, HR * 0.8], [HL * 0.8, HR * 0.2], [HL * 0.3, 0.0]]);
    c.fillStyle = ink(INK.snakeBelly); blob(c, [[0.0, HR * 0.3], [HL * 0.9, HR * 0.6], [HL * 0.7, HR * 0.08], [HL * 0.2, 0.04]]);
    c.fillStyle = ink(INK.snakeEye); D2.ell(c, HL * 0.58, HR * 1.35, 0.06, 0.055);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, HL * 0.6, HR * 1.35, 0.016, 0.045);
    c.fillStyle = ink(INK.snakeMark, 'print'); D2.ell(c, HL * 0.92, HR * 1.1, 0.014, 0.012); ribbon(c, [[HL * 0.5, HR * 0.62], [HL * 0.95, HR * 0.75]], 0.012, 0.01);
  }, HL + 0.14, HR * 2 + 0.08, `${name} head side`, { layer: { depth: 0.7 } });
  const ht = K.piece((c, ink) => {
    c.fillStyle = ink(INK.snake); blob(c, [[0, 0], [HR, HL * 0.2], [HR * 1.05, HL * 0.55], [HR * 0.6, HL * 0.95], [0, HL], [-HR * 0.6, HL * 0.95], [-HR * 1.05, HL * 0.55], [-HR, HL * 0.2]]);
    c.fillStyle = ink(INK.snakeEye); D2.ell(c, -HR * 0.7, HL * 0.6, 0.055, 0.06); D2.ell(c, HR * 0.7, HL * 0.6, 0.055, 0.06);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, -HR * 0.7, HL * 0.6, 0.014, 0.045); D2.ell(c, HR * 0.7, HL * 0.6, 0.014, 0.045);
    c.fillStyle = ink(INK.snakeDeep, 'print'); D2.poly(c, [[0, HL * 0.2], [HR * 0.4, HL * 0.45], [0, HL * 0.7], [-HR * 0.4, HL * 0.45]]);
  }, HR * 2.2 + 0.05, HL + 0.04, `${name} head top`, { layer: { depth: 0.7 } });
  const ha = K.card(hs, { parent: head, y: -HR, z: -0.04, ry: PROFILE, name: `${name} head side`, back: flat(INK.snakeDeep) });
  const hb = K.card(ht, { parent: head, y: HR + 0.02 + 0.004 * (n + 1), z: -0.04, rx: -Math.PI / 2, name: `${name} head top`, back: flat(INK.snakeDeep) });
  ha.position.x = 0; hb.position.z = -0.04 + HL;     // the top card runs from the neck (z -0.04) to the snout (z HL - 0.04)
  hb.position.z = HL - 0.04;
  slotted(9700, ha, hb);
  const tongue = new THREE.Group(); tongue.position.set(0, -HR * 0.2, HL - 0.02); head.add(tongue);
  const tp = K.piece((c, ink) => { c.fillStyle = ink('#c4473a'); ribbon(c, [[0, 0.02], [0.18, 0.02]], 0.03, 0.025); ribbon(c, [[0.16, 0.02], [0.26, 0.07]], 0.022, 0.016); ribbon(c, [[0.16, 0.02], [0.26, -0.03]], 0.022, 0.016); }, 0.3, 0.14, `${name} tongue`, { layer: { depth: 0.3 }, soft: 0 });
  K.card(tp, { parent: tongue, y: -0.06, ry: PROFILE, name: `${name} tongue`, rim: 0.003 });
  tongue.visible = false;

  // ---- the path ---------------------------------------------------------------------------------------------------------------
  let P = [], cum = [0];
  const _f = new THREE.Vector3(), _u = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _a = new THREE.Vector3(), _b = new THREE.Vector3();
  const sample = (d, out, up) => {
    const L = cum[cum.length - 1]; d = Math.max(-5, Math.min(L, d));
    if (d <= 0) { const a = P[0], b = P[1]; _f.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); out.set(a[0] + _f.x * d, a[1] + _f.y * d, a[2] + _f.z * d); up.set(a[3] ?? 0, a[4] ?? 1, a[5] ?? 0); return; }
    let i = 1; while (i < cum.length - 1 && cum[i] < d) i++;
    const a = P[i - 1], b = P[i], k = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]);
    out.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);
    up.set((a[3] ?? 0) + ((b[3] ?? 0) - (a[3] ?? 0)) * k, (a[4] ?? 1) + ((b[4] ?? 1) - (a[4] ?? 1)) * k, (a[5] ?? 0) + ((b[5] ?? 0) - (a[5] ?? 0)) * k).normalize();
  };
  const orient = (obj, d, lift, raise) => {
    sample(d, _a, _u); sample(d + 0.12, _b, _s);              // forward = toward the head (the path runs tail -> head)
    _f.copy(_b).sub(_a); if (_f.lengthSq() < 1e-8) _f.set(0, 0, 1); _f.normalize();
    _s.crossVectors(_u, _f).normalize(); _u.crossVectors(_f, _s).normalize();
    _m.makeBasis(_s, _u, _f); obj.quaternion.setFromRotationMatrix(_m);
    obj.position.copy(_a).addScaledVector(_u, raise + lift);
  };
  const S = {
    group: g, head, tongue, segs, length: spacing * (n - 1) + HL,
    /** points run from the TAIL end to where the head goes. */
    setPath(points) { P = points; cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); S.pathLength = cum[cum.length - 1]; },
    /** The head d along the path; lift raises the head and neck (rearing); tongue: the fork out. */
    place(d, { lift = 0, tongue: tg = false, wave = 0, t = 0 } = {}) {
      orient(head, d, lift, HR);
      for (let i = 0; i < n; i++) { const dd = d - spacing * (i + 0.9), lk = lift * Math.max(0, 1 - i / 4); orient(segs[i].g, dd, lk + wave * 0.04 * Math.sin(t * 6 - i * 0.8), segs[i].r); }
      tongue.visible = !!tg;
    },
    headPoint(out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(0, 0.1, 0.3)); },
    clips: () => clips(g),
  };
  return S;
}
