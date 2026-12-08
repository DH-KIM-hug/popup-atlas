// 요술 항아리 / the props: each a function with options, so it can move into a shared library. Built in code.
//   jar     the magic onggi: a FACETED paper jar (rings of trapezoid panels round its axis, the way a paper lantern is
//           folded), hollow: its mouth reads as a hole (the panels' backs print the amber inside, a floor disc deep in
//           it), so whatever comes out of it rises from inside the walls; a lid as a shallow cone of triangles
//   hoe, coin (a real square hole cut through it), gold ingot, rice sack, tray of bowls, shards, a low feast table
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
export const JAR_PROFILE = [[0, 0.42], [0.24, 0.64], [0.72, 0.8], [1.12, 0.64], [1.3, 0.43], [1.42, 0.47]];   // [y, r]: foot, belly, shoulder, neck, rim
export const JAR_H = 1.42;

export function propKit(H) { return actorKit(H, { T: 0.03, ppu: 150, edge: 0.01, edgeColor: '#d8c6a8', depth: 0.3, shade: '#3a2414' }); }

/** The jar: { group, lid, body, mouthY, r }. N panels per ring; prof: [[y, r], ...]. */
export function buildJar(H, { N = 12, prof = JAR_PROFILE, col = INK.jar, band = INK.jarBand, inside = INK.jarInside } = {}) {
  const K = propKit(H), g = new THREE.Group(); g.name = 'jar';
  const body = new THREE.Group(); body.name = 'jar body'; g.add(body);
  const half = Math.PI / N, c = Math.cos(half), s = Math.sin(half);
  const backPaint = (P) => { P.gradient(INK.jarInsideDeep, inside, 0); };
  for (let i = 0; i < prof.length - 1; i++) {
    const [y0, r0] = prof[i], [y1, r1] = prof[i + 1], b = 2 * r0 * s, t = 2 * r1 * s, L = Math.hypot(y1 - y0, (r1 - r0) * c), a = Math.atan2((r1 - r0) * c, y1 - y0);
    const pts = [[-b / 2, 0], [b / 2, 0], [t / 2, L], [-t / 2, L]];
    const paint = (P) => {
      P.gradient(P2.shade(col, -0.08 + i * 0.02), P2.shade(col, 0.06 + i * 0.02), 0.5);
      if (i === 3) { P.layer([[-b, L * 0.3], [b, L * 0.3], [b, L * 0.75], [-b, L * 0.75]], band, { depth: 0.4 }); }                         // the cream band on the shoulder
      if (i === 2) { for (const yy of [L * 0.62, L * 0.78]) P.layer([[-b, yy], [b, yy], [b, yy + 0.022], [-b, yy + 0.022]], INK.jarDeep, { depth: 0.2 }); }   // two dark lines round the belly
      if (i === 4) P.layer([[-b, L * 0.0], [b, L * 0.0], [b, L * 0.2], [-b, L * 0.2]], INK.jarDeep, { depth: 0.2 });
      P.innerShade('#1e120a', { alpha: 0.12, blurPx: 5 });
    };
    const proto = K.card([pts, paint], { name: `jar ring ${i}`, back: backPaint, rim: 0.006 });
    for (let k = 0; k < N; k++) {
      const turn = new THREE.Group(); turn.rotation.y = k * 2 * half; body.add(turn);
      const tiltG = new THREE.Group(); tiltG.position.set(0, y0, r0 * c); tiltG.rotation.x = a; turn.add(tiltG);
      const m = k ? proto.clone(true) : proto; tiltG.add(m);
    }
  }
  // the floor deep inside (seen only through the mouth: the dark of the hollow)
  const fl = []; for (let k = 0; k < N; k++) { const q = (k + 0.5) * 2 * half; fl.push([Math.sin(q) * prof[0][1] * 0.98, Math.cos(q) * prof[0][1] * 0.98]); }
  const floor = K.card([fl, (P) => P.gradient(INK.jarInsideDeep, P2.shade(INK.jarInsideDeep, -0.2), 0.5)], { name: 'jar floor', back: false, rim: 0 });
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.05; body.add(floor);
  // the lid: a shallow cone of triangles and a knob
  const lid = new THREE.Group(); lid.name = 'jar lid'; lid.position.y = prof[prof.length - 1][0]; g.add(lid);
  const R = prof[prof.length - 1][1] + 0.05, LH = 0.16, sl = Math.hypot(LH, R * c), la = Math.atan2(R * c, LH);
  const tri = K.card([[[-R * s, 0], [R * s, 0], [0, sl]], (P) => { P.gradient(P2.shade(col, -0.04), P2.shade(col, 0.1), 0.5); P.innerShade('#1e120a', { alpha: 0.12, blurPx: 5 }); }], { name: 'jar lid tri', back: backPaint, rim: 0.006 });
  for (let k = 0; k < N; k++) {
    const turn = new THREE.Group(); turn.rotation.y = k * 2 * half; lid.add(turn);
    const tg = new THREE.Group(); tg.position.set(0, 0, R * c); tg.rotation.x = -la; turn.add(tg);   // its apex over the axis, LH up
    tg.add(k ? tri.clone(true) : tri);
  }
  const knob = K.card([sym([[0, 0.12], [0.06, 0.11], [0.08, 0.05], [0.05, 0.0], [0, 0.0]]), (P) => P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.1), 0.5)], { name: 'jar knob', back: 'mirror' });
  knob.position.y = LH - 0.01; lid.add(knob);
  const knob2 = knob.clone(true); knob2.rotation.y = Math.PI / 2; lid.add(knob2);
  return { group: g, body, lid, mouthY: prof[prof.length - 1][0], r: prof[2][1] };
}

/** A hoe (괭이): a wooden handle and an iron blade bent forward, as one card. Its origin is the handle's foot. */
export function hoePiece(K, { L = 1.35 } = {}) {
  return K.piece((c, ink) => {
    c.fillStyle = ink(INK.wood); ribbon(c, [[0, 0.02], [0.01, L * 0.5], [0, L]], 0.06, 0.05);
    c.fillStyle = ink(INK.iron); blob(c, [[-0.04, L + 0.03], [0.05, L + 0.05], [0.34, L - 0.02], [0.38, L - 0.18], [0.3, L - 0.2], [0.24, L - 0.08], [-0.02, L - 0.04]], 0.6);
    c.fillStyle = ink(INK.ironLit, 'print'); line(c, ink, INK.ironLit, 0.014, [[0.06, L + 0.02], [0.3, L - 0.04]], false);
  }, 0.9, L + 0.16, 'hoe', { layer: { depth: 0.5 }, soft: 0.12 });
}

/** A coin (엽전): a disc with a square hole cut right through it. r = radius. */
export function coinCard(H, { r = 0.13, ppu = 260 } = {}) {
  const pts = []; for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
  const q = r * 0.3, hole = [[-q, -q], [q, -q], [q, q], [-q, q]];
  const paint = (P) => {
    P.gradient(INK.coinDeep, INK.coinLit, 0.4);
    P.draw((g) => { g.strokeStyle = INK.coinDeep; g.lineWidth = r * 0.08; g.beginPath(); g.arc(0, 0, r * 0.82, 0, 7); g.stroke(); g.strokeRect(-q * 1.5, -q * 1.5, q * 3, q * 3); });
  };
  const m = makeCard(pts, { paint, paper: H.paper, thickness: 0.02, edgeWidth: 0.008, edgeColor: '#e9c77a', pxPerUnit: ppu, seed: 811, back: paint, folds: [], contact: null, holes: [hole], tone: 0.02 });
  m.name = 'coin';
  return m;
}

/** A gold ingot (금덩이): the bar seen a little from above, as one card. */
export function ingotPiece(K, { w = 0.42 } = {}) {
  return K.piece((c, ink) => {
    c.fillStyle = ink(INK.goldDeep); blob(c, [[-w / 2, 0], [w / 2, 0], [w / 2 - 0.05, 0.16], [-w / 2 + 0.05, 0.16]], 0.3);
    c.fillStyle = ink(INK.gold); blob(c, [[-w / 2 + 0.05, 0.16], [w / 2 - 0.05, 0.16], [w / 2 - 0.1, 0.24], [-w / 2 + 0.1, 0.24]], 0.3);
    c.fillStyle = ink(INK.goldLit, 'print'); D2.rect(c, -w / 2 + 0.1, 0.06, w * 0.4, 0.03, 0.01);
  }, w + 0.1, 0.3, 'gold ingot', { layer: { depth: 0.5 }, soft: 0.1 });
}

/** A heap of gold (one card, a mound of ingots): w wide, h tall. */
export function heapPiece(K, { w = 2.4, h = 1.3, seed = 3 } = {}) {
  const R = P2.rng(seed);
  return K.piece((c, ink) => {
    c.fillStyle = ink(INK.goldDeep); blob(c, [[-w / 2, 0], [-w * 0.42, h * 0.4], [-w * 0.2, h * 0.85], [0, h], [w * 0.22, h * 0.82], [w * 0.42, h * 0.38], [w / 2, 0]], 0.8);
    for (let i = 0; i < 26; i++) {
      const u = R() * 2 - 1, top = h * (1 - Math.abs(u) ** 1.6) * 0.92, y = R() * top, x = u * w * 0.45, bw = 0.3;
      c.fillStyle = ink(R() < 0.5 ? INK.gold : INK.goldLit, 'print'); c.beginPath(); c.moveTo(x - bw / 2, y); c.lineTo(x + bw / 2, y); c.lineTo(x + bw / 2 - 0.04, y + 0.12); c.lineTo(x - bw / 2 + 0.04, y + 0.12); c.closePath(); c.fill();
    }
  }, w + 0.2, h + 0.1, 'gold heap', { layer: { depth: 0.6 }, soft: 0.16 });
}

/** A rice sack (쌀자루), tied at the top. */
export function sackPiece(K, { w = 0.62, h = 0.7 } = {}) {
  return K.piece((c, ink) => {
    c.fillStyle = ink(INK.sack); blob(c, [[-w * 0.46, 0], [w * 0.46, 0], [w * 0.52, h * 0.45], [w * 0.3, h * 0.8], [w * 0.12, h * 0.86], [w * 0.2, h], [-w * 0.2, h], [-w * 0.12, h * 0.86], [-w * 0.3, h * 0.8], [-w * 0.52, h * 0.45]], 0.8);
    c.fillStyle = ink(INK.sash, 'print'); D2.rect(c, -w * 0.16, h * 0.8, w * 0.32, 0.05, 0.02);
    c.fillStyle = ink(INK.sackDeep, 'print'); line(c, ink, INK.sackDeep, 0.012, [[-w * 0.3, h * 0.2], [-w * 0.1, h * 0.5]], false); line(c, ink, INK.sackDeep, 0.012, [[w * 0.28, h * 0.15], [w * 0.12, h * 0.42]], false);
  }, w + 0.1, h + 0.06, 'rice sack', { layer: { depth: 0.6 } });
}

/** A tray (쟁반) with bowls of rice and soup, seen from the side. */
export function trayPiece(K) {
  return K.piece((c, ink) => {
    c.fillStyle = ink(INK.woodDeep); D2.rect(c, -0.42, 0.0, 0.84, 0.06, 0.02);
    for (const [x, col] of [[-0.24, INK.white], [0.02, '#e9d8b0'], [0.26, INK.white]]) {
      c.fillStyle = ink(col); blob(c, [[x - 0.11, 0.2], [x + 0.11, 0.2], [x + 0.08, 0.08], [x - 0.08, 0.08]], 0.3); D2.rect(c, x - 0.05, 0.05, 0.1, 0.04, 0.01);
      c.fillStyle = ink(INK.rice); D2.ell(c, x, 0.21, 0.1, 0.06);
    }
  }, 0.95, 0.32, 'tray', { layer: { depth: 0.5 } });
}

/** A shard of the broken jar. */
export function shardPiece(K, i = 0) {
  const R = P2.rng(91 + i), n = 5 + Math.floor(R() * 2), pts = [];
  for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, r = 0.12 + R() * 0.14; pts.push([Math.cos(a) * r * 1.3, Math.sin(a) * r + 0.2]); }
  return K.piece((c, ink) => { c.fillStyle = ink(INK.jar); c.beginPath(); pts.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); if (i % 2) { c.fillStyle = ink(INK.jarBand, 'print'); D2.rect(c, -0.2, 0.16, 0.4, 0.06, 0); } }, 0.8, 0.5, `shard ${i}`, { layer: { depth: 0.4 }, soft: 0.1 });
}

/** Dishes for the feast table: bowls, a plate of rice cakes, a soup pot. */
export function dishPiece(K, kind = 0) {
  return K.piece((c, ink) => {
    if (kind === 0) { c.fillStyle = ink(INK.white); blob(c, [[-0.16, 0.2], [0.16, 0.2], [0.11, 0.04], [-0.11, 0.04]], 0.3); D2.rect(c, -0.07, 0, 0.14, 0.05, 0.01); c.fillStyle = ink(INK.rice); D2.ell(c, 0, 0.22, 0.15, 0.08); }
    if (kind === 1) { c.fillStyle = ink('#c9a26a'); D2.rect(c, -0.26, 0, 0.52, 0.05, 0.02); c.fillStyle = ink('#f2e9dc'); for (const [x, y] of [[-0.14, 0.05], [0.0, 0.05], [0.14, 0.05], [-0.07, 0.13], [0.07, 0.13]]) D2.ell(c, x, y + 0.04, 0.07, 0.045); c.fillStyle = ink('#9fc27a', 'print'); D2.ell(c, 0, 0.2, 0.05, 0.03); }
    if (kind === 2) { c.fillStyle = ink('#4e4642'); blob(c, [[-0.22, 0.24], [0.22, 0.24], [0.2, 0.06], [0.1, 0.0], [-0.1, 0.0], [-0.2, 0.06]], 0.4); D2.rect(c, -0.26, 0.2, 0.52, 0.05, 0.02); c.fillStyle = ink('#e88a4a', 'print'); D2.ell(c, 0, 0.255, 0.18, 0.03); }
    if (kind === 3) { c.fillStyle = ink('#d65a3e'); D2.ell(c, -0.1, 0.1, 0.1, 0.1); c.fillStyle = ink('#e88a3a'); D2.ell(c, 0.1, 0.1, 0.1, 0.1); c.fillStyle = ink('#6f8b40', 'print'); D2.ell(c, -0.1, 0.2, 0.03, 0.02); D2.ell(c, 0.1, 0.2, 0.03, 0.02); }   // persimmons
  }, 0.6, 0.32, `dish ${kind}`, { layer: { depth: 0.5 }, soft: 0.1 });
}
