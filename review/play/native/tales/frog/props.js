// 황소와 개구리 / props: the pop's burst and the splash, cut paper shown for a moment (replacement cards of growing
// size, swapped in turn: nothing scales or fades). Each is a function with options, ready for a shared library.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { actorKit, blob, D2 } from '../../lib/actor.js';

/** a jagged burst: n points, radius r (units) */
export function burstPiece(K, { r = 0.8, n = 11, col = '#fbe7a2', core = '#fff6da', seed = 3 } = {}) {
  const R = P2.rng(seed);
  return K.piece((c, ink) => {
    c.translate(0, r * 1.15);
    const pts = []; for (let k = 0; k < n * 2; k++) { const a = k * Math.PI / n, q = k % 2 ? r * (0.45 + R() * 0.12) : r * (0.9 + R() * 0.2); pts.push([Math.cos(a) * q, Math.sin(a) * q]); }
    c.fillStyle = ink(col); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
    c.fillStyle = ink(core); D2.ell(c, 0, 0, r * 0.38, r * 0.38);
    c.translate(0, -r * 1.15);
  }, r * 2.4, r * 2.4, 'burst', { layer: { depth: 0.7 }, soft: 0.1 });
}
/** a splash crown: drops thrown up in a fan, w wide, h high */
export function splashPiece(K, { w = 1.6, h = 1.0, col = '#cfe9ee', deep = '#8ec0cc', seed = 5 } = {}) {
  const R = P2.rng(seed);
  return K.piece((c, ink) => {
    c.fillStyle = ink(deep); blob(c, [[-w * 0.5, 0], [-w * 0.35, h * 0.35], [-w * 0.12, h * 0.25], [0, h * 0.42], [w * 0.12, h * 0.25], [w * 0.35, h * 0.35], [w * 0.5, 0]]);
    c.fillStyle = ink(col); for (let k = 0; k < 7; k++) { const u = k / 6 - 0.5, x = u * w * 0.9, y = h * (0.45 + 0.5 * (1 - Math.abs(u) * 1.6)) * (0.85 + R() * 0.3); D2.ell(c, x, y, 0.07 + R() * 0.04, 0.1 + R() * 0.05); P2.fillLeaf(c, x * 0.6, h * 0.12, Math.hypot(x * 0.4, y - h * 0.12), Math.atan2(y - h * 0.12, x * 0.4), 0.14); }
  }, w + 0.4, h * 1.2 + 0.2, 'splash', { layer: { depth: 0.6 }, soft: 0.1 });
}

export function buildProps(H) {
  const K = actorKit(H, { T: 0.02, ppu: 120, edge: 0.008, edgeColor: '#ffffff', depth: 0.4, shade: '#2a4a5a' });
  const g = new THREE.Group(); g.name = 'props'; H.scene.add(g);
  const bursts = [0.45, 0.9, 1.25].map((r, i) => { const m = K.card(burstPiece(K, { r, seed: 3 + i }), { parent: g, name: `burst ${i}`, back: 'mirror' }); m.visible = false; return m; });
  const crowns = [[0.9, 0.5], [1.6, 1.1], [1.9, 0.7]].map(([w, h], i) => { const m = K.card(splashPiece(K, { w, h, seed: 5 + i }), { parent: g, name: `splash ${i}`, back: 'mirror' }); m.visible = false; return m; });
  const ring = (r, i) => {
    const pts = [], hole = []; for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); hole.push([Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82]); }
    const m = makeCard(pts, { paint: (P) => { P.fill('#d8eef0'); }, holes: [hole.reverse()], paper: H.paper, thickness: 0.01, edgeWidth: 0, pxPerUnit: 60, seed: 700 + i, folds: [] });
    m.rotation.x = -Math.PI / 2; m.name = `ripple ${i}`; m.visible = false; g.add(m); return m;
  };
  const rings = [0.5, 0.9, 1.4].map(ring);
  const face = (m, x, z) => { const c = H.camera.position; m.rotation.y = Math.atan2(c.x - x, c.z - z); };
  return {
    update(t, { tPop, tSplash, splashAt, popAt }) {
      const dp = t - tPop, ib = dp < 0 ? -1 : dp < 0.1 ? 0 : dp < 0.22 ? 1 : dp < 0.42 ? 2 : -1;
      bursts.forEach((m, i) => { m.visible = i === ib; });
      if (ib >= 0) { const p = popAt(); bursts[ib].position.set(p.x, p.y - 0.4, p.z + 0.2); face(bursts[ib], p.x, p.z); }
      const ds = t - tSplash, ic = ds < 0 ? -1 : ds < 0.18 ? 0 : ds < 0.55 ? 1 : ds < 0.9 ? 2 : -1;
      crowns.forEach((m, i) => { m.visible = i === ic; if (i === ic) { m.position.set(splashAt[0], splashAt[1], splashAt[2]); face(m, splashAt[0], splashAt[2]); } });
      const ir = ds < 0.1 ? -1 : ds < 0.6 ? 0 : ds < 1.2 ? 1 : ds < 1.9 ? 2 : -1;
      rings.forEach((m, i) => { m.visible = i === ir; if (i === ir) m.position.set(splashAt[0], 0.045, splashAt[2]); });
    },
  };
}
