// 개구리 왕자 / the props that move with the story: the golden ball, ripples and a splash on the spring, little fish
// under the water, and the burst of paper stars when the spell breaks. Each a function with options (sizes, colours).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard } from 'papercraft/lib/paperkit-3d.js';
import { D2 } from '../../lib/actor.js';
import { INK } from './ink.js';

const disc = (r, n = 36, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * 6.2832) * r, cy + Math.sin(i / n * 6.2832) * r]);
const card = (H, pts, paint, o = {}) => makeCard(pts, { paint, paper: H.paper, thickness: 0.02, edgeWidth: 0.008, pxPerUnit: 160, seed: 1200 + Math.floor(Math.random() * 1e5), folds: [], contact: null, tone: 0, ...o });

/** The golden ball: three discs slotted at right angles (it reads round from every side), a cream band and a star. */
export function buildBall(H, { r = 0.2, color = INK.ball, lit = INK.ballLit, deep = INK.ballDeep } = {}) {
  const g = new THREE.Group(); g.name = 'golden ball';
  const paint = (P) => {
    P.gradient(deep, lit, 0.6);
    P.layer((c) => D2.rect(c, -r, -r * 0.14, 2 * r, r * 0.28), INK.cream, { depth: 0.2 });
    P.layer((c) => { c.beginPath(); for (let q = 0; q < 10; q++) { const a = Math.PI / 2 + q * Math.PI / 5, rr = q % 2 ? r * 0.16 : r * 0.38; c.lineTo(Math.cos(a) * rr, r * 0.48 + Math.sin(a) * rr); } c.closePath(); c.fill(); }, INK.cream, { depth: 0.2 });
    P.layer((c) => D2.ell(c, -r * 0.35, r * 0.4, r * 0.16, r * 0.1, -0.6), '#fff6d0', { depth: 0.15, shadow: 0 });
    P.innerShade('#6a4010', { alpha: 0.3, blurPx: 6 });
  };
  const pts = disc(r, 40).map(([x, y]) => [x, y + r]);
  const a = crossCard(pts, { paint: (P) => { P.box; paint(P); }, paper: H.paper, thickness: 0.016, edgeWidth: 0.006, pxPerUnit: 300, seed: 1101, angle: 90 });
  a.position.y = -r; g.add(a);
  const h = card(H, disc(r * 0.99, 40), (P) => { P.gradient(deep, color, 0.2); P.innerShade('#6a4010', { alpha: 0.25, blurPx: 6 }); }, { pxPerUnit: 240, back: 'mirror', thickness: 0.016 });
  h.rotation.x = -Math.PI / 2; g.add(h);
  g.userData.r = r;
  return g;
}

/** Ripples: rings laid on the water, one replacement ring per size; show(k) for 0..n-1, -1 = none. */
export function buildRipples(H, { n = 7, r0 = 0.22, r1 = 1.35, color = '#d8eef0' } = {}) {
  const g = new THREE.Group(); g.name = 'ripples';
  const rings = [];
  for (let k = 0; k < n; k++) {
    const r = r0 + (r1 - r0) * k / (n - 1), w = 0.035 + 0.02 * (1 - k / n), outer = disc(r + w, 48), inner = disc(r - w, 48).reverse();
    const m = card(H, outer, (P) => { P.fill(color); }, { holes: [inner], back: false, thickness: 0.01, edgeWidth: 0, pxPerUnit: 70 });
    m.rotation.x = -Math.PI / 2; m.visible = false; g.add(m); rings.push(m);
  }
  g.userData.show = (k, k2 = -1) => rings.forEach((m, i) => { m.visible = i === k || i === k2; });
  return g;
}

/** A splash: a crown of water drops (a cross, hinged at its foot: it pops up and folds away). */
export function buildSplash(H, { r = 0.7, h = 0.9 } = {}) {
  const g = new THREE.Group(); g.name = 'splash';
  const pts = [[-r, 0], [r, 0], [r * 0.95, h * 0.35], [r * 1.1, h * 0.75], [r * 0.7, h * 0.5], [r * 0.5, h * 1.0], [r * 0.25, h * 0.55], [0, h * 1.15], [-r * 0.25, h * 0.55], [-r * 0.5, h * 1.0], [-r * 0.7, h * 0.5], [-r * 1.1, h * 0.75], [-r * 0.95, h * 0.35]];
  const m = crossCard(pts, { paint: (P) => { P.gradient('#9fd0d8', '#eef8f6', 0); P.layer((c) => { for (const [x, y] of [[-r * 0.5, h * 1.05], [0, h * 1.2], [r * 0.5, h * 1.05], [r * 1.1, h * 0.8], [-r * 1.1, h * 0.8]]) D2.ell(c, x, y, 0.07, 0.08); }, '#ffffff', { depth: 0.3 }); P.innerShade('#2a5060', { alpha: 0.2, blurPx: 6 }); }, paper: H.paper, thickness: 0.016, edgeWidth: 0.008, pxPerUnit: 150, seed: 1150, angle: 90 });
  const hinge = new THREE.Group(); hinge.add(m); g.add(hinge);
  g.userData.set = (k) => { g.visible = k > 0.02; hinge.rotation.x = -(Math.PI / 2) * (1 - Math.min(1, k)); };
  g.userData.set(0);
  return g;
}

/** Little orange fish in the water: flat cards laid just on the water sheet, swimming slow circles. */
export function buildFish(H, { color = '#e8894a', n = 2 } = {}) {
  const fish = [];
  for (let i = 0; i < n; i++) {
    const pts = [[-0.3, 0], [-0.15, 0.1], [0.12, 0.09], [0.28, 0.0], [0.12, -0.09], [-0.15, -0.1], [-0.3, 0], [-0.45, 0.12], [-0.42, 0], [-0.45, -0.12]];
    const m = card(H, pts, (P) => { P.gradient(P2.shade(color, -0.1), P2.shade(color, 0.12), 1.2); P.layer((c) => D2.ell(c, 0.16, 0.02, 0.025, 0.025), '#2b1a12', { depth: 0.2 }); }, { back: false, thickness: 0.01, edgeWidth: 0.006, pxPerUnit: 200 });
    m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.add(m); g.name = 'fish'; fish.push(g);
  }
  return fish;
}

/** The spell breaking: a sunburst card behind, a ring of paper stars that fly out and fall. set(k): 0..1 burst, then falling. */
export function buildBurst(H, { n = 12, colors = [INK.goldLit, '#fff3c4', '#f6c6d0', '#cfe3f6'] } = {}) {
  const g = new THREE.Group(); g.name = 'burst';
  const star = (r) => { const p = []; for (let q = 0; q < 10; q++) { const a = Math.PI / 2 + q * Math.PI / 5, rr = q % 2 ? r * 0.42 : r; p.push([Math.cos(a) * rr, Math.sin(a) * rr + r]); } return p; };
  const sun = []; for (let q = 0; q < 32; q++) { const a = q * Math.PI / 16, rr = q % 2 ? 0.9 : 2.0; sun.push([Math.cos(a) * rr, Math.sin(a) * rr + 2.0]); }
  const burst = crossCard(sun, { paint: (P) => { P.gradient('#fff1b8', '#ffd76a', 0); P.layer((c) => { D2.ell(c, 0, 2.0, 0.85, 0.85); }, '#fffbe6', { depth: 0.4 }); P.glow((c) => { c.beginPath(); sun.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }); }, paper: H.paper, thickness: 0.02, edgeWidth: 0.01, pxPerUnit: 70, seed: 1170, angle: 90 });
  burst.position.y = -2.0; const bh = new THREE.Group(); bh.add(burst); g.add(bh);
  burst.traverse((o) => o.userData.setGlow?.(1));
  const stars = Array.from({ length: n }, (_, i) => {
    const m = crossCard(star(0.16), { paint: (P) => { P.fill(colors[i % colors.length]); P.glow((c) => { c.fillRect(-1, -1, 3, 3); }); }, paper: H.paper, thickness: 0.012, edgeWidth: 0.006, pxPerUnit: 200, seed: 1180 + i, angle: 90 });
    m.traverse((o) => o.userData.setGlow?.(0.6));
    const a = i / n * Math.PI * 2, s = new THREE.Group(); s.add(m); g.add(s);
    return { s, a, up: 1.4 + (i % 3) * 0.5, out: 1.6 + (i % 4) * 0.35 };
  });
  /** k = seconds since the burst (negative: hidden). */
  g.userData.at = (k) => {
    g.visible = k >= 0 && k < 3.2;
    if (!g.visible) return;
    const pop = Math.min(1, k / 0.25), fade = k < 1.0 ? 1 : Math.max(0, 1 - (k - 1.0) / 0.4);
    bh.visible = fade > 0.02; bh.rotation.set(0, k * 0.8, 0); bh.position.y = 0; bh.scale.setScalar(Math.max(0.03, 0.55 * pop * fade));
    for (const st of stars) {
      const d = Math.min(1, k / 0.9), e = 1 - (1 - d) * (1 - d);
      st.s.position.set(Math.cos(st.a) * st.out * e, 0.6 + st.up * e - 0.9 * Math.max(0, k - 0.9) * Math.max(0, k - 0.9), Math.sin(st.a) * st.out * e * 0.6);
      st.s.rotation.set(0, k * 4 + st.a, k * 2);
      st.s.visible = st.s.position.y > -0.2;
    }
  };
  g.userData.at(-1);
  return g;
}
