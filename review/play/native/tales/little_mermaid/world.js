// 인어공주 / the world: one printed page in three places, each a set that rises when the tale goes there and folds
// flat when it leaves (built in code, no generated images):
//   sea     (x -66..-22) the sea floor: the mer-king's palace (coral towers, solid folded volumes), the youngest's garden
//           of things fallen from ships, seaweed and coral; in its far left corner the witch's lair (dark rocks, a
//           whirlpool printed on the page, a cauldron)
//   ocean   (x -22..22) the sea's face: rows of paper waves, the prince's ship (a folded hull, a cabin, a mast, sails),
//           with small sets on their own hinges: night (moon and stars), fireworks, storm (tall waves, clouds,
//           lightning), sun (dawn), clouds (morning)
//   shore   (x 22..66) the beach (sand, the rock she hides behind, low waves at the water's edge), the people's palace
//           on the hill (a solid body, towers, the steps), the palace garden (flower beds, a fountain, trees)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#2f6f78',
  // the sea floor
  seabed: '#7fb3a6', seabedDeep: '#5f9a90', seabedPale: '#a9cbbd', kelp: '#4f8f5a', kelpDeep: '#2f6b4a', kelpLit: '#7bb36a', coral: '#f0866e', coralPink: '#f4a3b1', coralGold: '#f2c35a',
  rock: '#5d7f86', rockDeep: '#41616b', shell: '#f6e2cf', shellPink: '#f2b8b0', palace: '#f3c9b9', palaceDeep: '#d99f92', roof: '#3f9d97', roofDeep: '#2d7b78', gold: '#f2c45a', pearl: '#f7f1e6',
  lair: '#3a3f5c', lairDeep: '#262a44', lairRock: '#4b4766', witchGlow: '#9be0b8',
  // the sea's face
  water: '#3d7fa6', waterDeep: '#2b5f86', waterPale: '#7fb0cc', foam: '#e9f3f2', wave: '#4f93b8', waveDeep: '#33709a', waveLit: '#8cc3d8',
  hull: '#a8673f', hullDeep: '#7d4a2c', hullLit: '#c78656', deck: '#d9b07a', sail: '#f6efe0', sailDeep: '#e2d6bf', flag: '#d8505a', lantern: '#ffd27a',
  moon: '#fbf0c8', star: '#fff2b8', cloud: '#eef0f2', cloudStorm: '#5b6178', bolt: '#fff1a0', sun: '#ffb24a', sunLit: '#ffd27a',
  // the shore
  sand: '#ecd6a6', sandDeep: '#d9bd86', grass: '#8fb764', grassDeep: '#6f9a4c', path: '#e8dcc4', stone: '#e9e1d2', stoneDeep: '#c9bda8', castle: '#f4ece0', castleDeep: '#dccfbd', castleRoof: '#5b7fb8', castleRoofDeep: '#456aa0',
  rose: '#e8607a', roseDeep: '#c94462', tulip: '#f2a23c', blossom: '#f6c6d6', leaf: '#6f9f52', trunk: '#8a6244', ink: '#2a2030',
};
export const SEA = [-44, -4], OCEAN = [0, -4], SHORE = [44, -4];

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#1f2a30', gap = '#1d3a40', lip = 0.6, lipColor = '#dfeee8' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const blade = (g, x, h, bend, w, taper = 0.8) => ribbon(g, [[x, -0.06], [x + bend * 0.3, h * 0.5], [x + bend, h]], (u) => w * (1 - taper * Math.pow(u, 1.4)));

  // ---- pieces ------------------------------------------------------------------------------------------------------------
  const K = {
    seaweed({ h = rr(3, 5.5), n = 3, cols = [C.kelp, C.kelpDeep, C.kelpLit] } = {}) {
      const B = Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 0.45 + rr(-0.1, 0.1), L: h * rr(0.7, 1), ph: R() * 6, col: cols[i % cols.length] }));
      return piece((g, ink) => {
        for (const b of B) { g.fillStyle = ink(b.col); const pts = []; for (let k = 0; k <= 6; k++) pts.push([b.x + Math.sin(k * 1.1 + b.ph) * 0.35, b.L * k / 6]); ribbon(g, pts, (u) => 0.42 * (1 - 0.7 * u)); }
        g.fillStyle = ink(P2.shade(cols[1], -0.08)); D2.ell(g, 0, 0.06, n * 0.3, 0.2);
      }, n * 0.6 + 1.6, h + 0.6, 'seaweed', { depth: 0.6 });
    },
    coral({ h = rr(1.6, 2.8), col = pick([C.coral, C.coralPink, C.coralGold]) } = {}) {
      const Bs = Array.from({ length: 5 }, (_, i) => ({ a: -0.9 + i * 0.45 + rr(-0.1, 0.1), L: h * rr(0.6, 1) }));
      return piece((g, ink) => {
        g.fillStyle = ink(col);
        for (const b of Bs) { const tx = Math.sin(b.a) * b.L * 0.7, ty = Math.cos(b.a) * b.L; ribbon(g, [[0, 0], [tx * 0.4, ty * 0.5], [tx, ty]], 0.26, 0.16); D2.ell(g, tx, ty, 0.17, 0.17); ribbon(g, [[tx * 0.5, ty * 0.55], [tx * 0.5 + Math.sign(b.a || 1) * 0.35, ty * 0.75]], 0.14, 0.1); }
        g.fillStyle = ink(P2.shade(col, 0.15), 'print'); for (const b of Bs) D2.ell(g, Math.sin(b.a) * b.L * 0.7 - 0.04, Math.cos(b.a) * b.L + 0.04, 0.06, 0.06);
        g.fillStyle = ink(P2.shade(col, -0.15)); D2.ell(g, 0, 0.05, 0.5, 0.18);
      }, h * 1.6 + 1, h + 0.6, 'coral', { depth: 0.7 });
    },
    rock({ w = rr(1.6, 3), col = pick([C.rock, C.rockDeep]) } = {}) {
      const h = w * rr(0.5, 0.65);
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.1), 0.4);
        P.layer([[box.x0 + box.w * 0.08, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.3, box.y0 + box.h * 0.86], [box.x0 + box.w * 0.56, box.y0 + box.h * 0.96], [box.x0 + box.w * 0.44, box.y0 + box.h * 0.3]], P2.shade(col, 0.16), { depth: 0.7 });
        P.marks('dab', { color: P2.shade(col, 0.25), alpha: 0.5, size: 0.07, density: 0.25 });
        P.innerShade('#16262c', { alpha: 0.32, blurPx: 8 });
      }];
    },
    anemone({ w = rr(1.0, 1.6), col = pick([C.coralPink, C.coralGold, '#b98ad8']) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.2)); D2.ell(g, 0, 0.3, w * 0.4, 0.32);
        g.fillStyle = ink(col); for (let k = 0; k < 9; k++) { const a = Math.PI * (0.1 + 0.8 * k / 8); ribbon(g, [[Math.cos(a) * w * 0.25, 0.4], [Math.cos(a) * w * 0.55, 0.4 + Math.sin(a) * 0.7]], 0.14, 0.08); }
      }, w * 1.4 + 0.4, 1.4, 'anemone', { depth: 0.6 });
    },
    shells() {
      return piece((g, ink) => {
        g.fillStyle = ink(C.sandDeep); D2.ell(g, 0, 0.1, 0.8, 0.14);
        g.fillStyle = ink(C.shell); blob(g, [[-0.6, 0.05], [-0.62, 0.3], [-0.45, 0.5], [-0.28, 0.32], [-0.3, 0.05]]);
        g.fillStyle = ink(C.shellPink); blob(g, [[0.1, 0.05], [0.0, 0.25], [0.22, 0.42], [0.46, 0.26], [0.42, 0.05]]);
        g.fillStyle = ink(C.pearl); D2.ell(g, -0.12, 0.14, 0.1, 0.1);
      }, 1.6, 0.7, 'shells', { depth: 0.5 });
    },
    bottle() {      // a glass bottle from a ship: green glass, a cork, a paper slip inside
      return piece((g, ink) => {
        g.fillStyle = ink('#6fb59a'); D2.rect(g, -0.22, 0.0, 0.44, 0.7, 0.12); D2.rect(g, -0.08, 0.6, 0.16, 0.3, 0.04);
        g.fillStyle = ink('#b88a5a'); D2.rect(g, -0.07, 0.86, 0.14, 0.1, 0.02);
        g.fillStyle = ink('#a8dcc4', 'print'); D2.rect(g, -0.15, 0.12, 0.06, 0.45, 0.03);
        g.fillStyle = ink('#f3ead2', 'print'); D2.rect(g, -0.02, 0.15, 0.14, 0.3, 0.02);
      }, 0.7, 1.1, 'bottle', { depth: 0.5 });
    },
    stones() {      // round stones in a little stack
      return piece((g, ink) => {
        g.fillStyle = ink('#c9c2d8'); D2.ell(g, -0.3, 0.2, 0.32, 0.22); g.fillStyle = ink('#e8d6c0'); D2.ell(g, 0.28, 0.2, 0.3, 0.22);
        g.fillStyle = ink('#a8c8d8'); D2.ell(g, 0, 0.52, 0.26, 0.2); g.fillStyle = ink('#f2e4b8'); D2.ell(g, 0.02, 0.8, 0.16, 0.13);
        g.fillStyle = ink('#ffffff', 'print'); for (const [x, y] of [[-0.38, 0.28], [0.2, 0.28], [-0.06, 0.6], [-0.02, 0.85]]) D2.ell(g, x, y, 0.04, 0.03);
      }, 1.4, 1.1, 'round stones', { depth: 0.5 });
    },
    lairRock({ h = rr(3, 6) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.lairRock); blob(g, [[-1.6, 0], [-1.5, h * 0.5], [-0.9, h * 0.85], [-0.2, h], [0.5, h * 0.8], [1.1, h * 0.6], [1.6, 0]]);
        g.fillStyle = ink(P2.shade(C.lairRock, 0.12)); blob(g, [[-1.2, 0], [-1.0, h * 0.5], [-0.5, h * 0.7], [-0.2, h * 0.4], [-0.3, 0]]);
        g.fillStyle = ink(C.lairDeep, 'print'); for (let k = 0; k < 4; k++) D2.ell(g, rr(-0.8, 0.8), rr(0.5, h * 0.7), 0.12, 0.16);
      }, 3.6, h + 0.4, 'lair rock', { depth: 0.8, gap: C.lairDeep });
    },
    wave({ w = rr(5, 8), h = rr(1.0, 1.6), col = C.wave, n = 4 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.12)); const pts = [[-w / 2, 0]]; for (let k = 0; k <= n * 4; k++) { const u = k / (n * 4), x = -w / 2 + u * w; pts.push([x, h * (0.62 + 0.38 * Math.pow(Math.abs(Math.sin(u * n * Math.PI)), 0.7))]); } pts.push([w / 2, 0]); blob(g, pts, 0.5);
        g.fillStyle = ink(col); const p2 = [[-w / 2, 0]]; for (let k = 0; k <= n * 4; k++) { const u = k / (n * 4), x = -w / 2 + u * w; p2.push([x, h * (0.45 + 0.3 * Math.pow(Math.abs(Math.sin(u * n * Math.PI + 0.6)), 0.7))]); } p2.push([w / 2, 0]); blob(g, p2, 0.5);
        g.fillStyle = ink(C.foam); for (let k = 0; k < n; k++) { const x = -w / 2 + (k + 0.5) * w / n; ribbon(g, [[x - w / n * 0.3, h * 0.82], [x, h * 0.98], [x + w / n * 0.2, h * 0.86]], 0.12, 0.06); }
      }, w + 0.6, h + 0.4, 'wave', { depth: 0.6, gap: P2.shade(col, -0.4), lipColor: '#e4f2f4' });
    },
    tree({ h = rr(4, 5.5), col = pick([C.leaf, C.grassDeep, '#8cb85c']), bloom = R() < 0.4 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.trunk); ribbon(g, [[0, -0.1], [0.08, h * 0.4], [-0.05, h * 0.62]], 0.5, 0.3);
        g.fillStyle = ink(P2.shade(col, -0.12)); blob(g, [[-h * 0.36, h * 0.55], [-h * 0.3, h * 0.85], [0, h], [h * 0.32, h * 0.86], [h * 0.38, h * 0.56], [0, h * 0.46]]);
        g.fillStyle = ink(col); blob(g, [[-h * 0.26, h * 0.62], [-h * 0.2, h * 0.84], [0.05, h * 0.93], [h * 0.24, h * 0.8], [h * 0.2, h * 0.6], [0, h * 0.56]]);
        if (bloom) { g.fillStyle = ink(C.blossom, 'print'); for (let k = 0; k < 10; k++) D2.ell(g, rr(-h * 0.26, h * 0.26), rr(h * 0.58, h * 0.9), 0.12, 0.12); }
      }, h * 0.9, h + 0.3, 'tree', { depth: 0.8, gap: P2.shade(col, -0.45) });
    },
    flowers({ w = rr(1.6, 2.6), col = pick([C.rose, C.tulip, C.blossom, '#f6e07a']) } = {}) {
      const F = Array.from({ length: 6 }, () => { const x = rr(-0.38, 0.38) * w; return { x, y: 0.62 * (1 - Math.pow(x / (0.5 * w), 2)) * rr(0.8, 1.05) + 0.06, r: rr(0.15, 0.2) }; });
      return piece((g, ink) => {
        g.fillStyle = ink(C.leaf); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.45], [0, 0.62], [w * 0.4, 0.45], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(col); for (let k = 0; k < 5; k++) D2.ell(g, f.x + Math.cos(k * 1.256) * f.r * 0.7, f.y + Math.sin(k * 1.256) * f.r * 0.7, f.r * 0.6, f.r * 0.6); g.fillStyle = ink('#fff2b0', 'print'); D2.ell(g, f.x, f.y, f.r * 0.35, f.r * 0.35); }
      }, w + 0.8, 1.4, 'flowers', { depth: 0.7, gap: P2.shade(C.leaf, -0.4) });
    },
    bush({ w = rr(1.8, 2.8), col = pick([C.leaf, C.grassDeep]), dot = pick([C.rose, C.blossom, null]) } = {}) {
      const h = w * 0.62;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.06), 0);
        P.layer((g) => { for (let i = 0; i < 18; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.1, r() * 6.28, 0.36); }, P2.shade(col, 0.15), { depth: 0.8 });
        if (dot) P.layer((g) => { for (let i = 0; i < 10; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.25 + r() * 0.6) * box.h, w * 0.045, w * 0.045); }, dot, { depth: 0.6 });
        P.innerShade('#1e3010', { alpha: 0.3, blurPx: 9 });
      }];
    },
    beachRock({ w = 3.2, h = 2.4 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink('#9a8f86'); blob(g, [[-w / 2, 0], [-w * 0.46, h * 0.5], [-w * 0.22, h * 0.95], [w * 0.1, h], [w * 0.4, h * 0.7], [w / 2, 0]]);
        g.fillStyle = ink('#b3a99e'); blob(g, [[-w * 0.4, 0], [-w * 0.36, h * 0.5], [-w * 0.16, h * 0.82], [0, h * 0.5], [-0.1, 0]]);
        g.fillStyle = ink('#7d736c', 'print'); for (let k = 0; k < 5; k++) D2.ell(g, rr(-w * 0.3, w * 0.3), rr(0.3, h * 0.7), 0.08, 0.05);
      }, w + 0.4, h + 0.3, 'beach rock', { depth: 0.8, gap: '#4a423c' });
    },
    burst({ r = 2.2, col = '#ffd27a', col2 = '#ff8a8a', stick = 7 } = {}) {   // a firework: a starburst on a stick
      return piece((g, ink) => {
        g.fillStyle = ink('#3a3050'); D2.rect(g, -0.06, 0, 0.12, stick, 0.04);
        g.fillStyle = ink(col); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; ribbon(g, [[0, stick], [Math.cos(a) * r, stick + Math.sin(a) * r]], 0.22, 0.08); D2.ell(g, Math.cos(a) * r, stick + Math.sin(a) * r, 0.16, 0.16); }
        g.fillStyle = ink(col2); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; D2.ell(g, Math.cos(a) * r * 0.62, stick + Math.sin(a) * r * 0.62, 0.17, 0.17); }
        g.fillStyle = ink('#fff6d8'); D2.ell(g, 0, stick, 0.32, 0.32);
      }, r * 2 + 0.8, stick + r + 0.6, 'firework', { depth: 0.6, gap: '#2a2440', lipColor: '#fff2c8' });
    },
    moon() {
      return piece((g, ink) => {
        g.fillStyle = ink('#3a3a5a'); D2.rect(g, -0.07, 0, 0.14, 9, 0.04);
        g.fillStyle = ink(C.moon); D2.ell(g, 0, 10, 1.5, 1.5);
        g.fillStyle = ink(P2.shade(C.moon, -0.08), 'print'); D2.ell(g, -0.4, 10.3, 0.3, 0.3); D2.ell(g, 0.5, 9.6, 0.22, 0.22); D2.ell(g, 0.2, 10.6, 0.15, 0.15);
      }, 3.6, 11.8, 'moon', { depth: 0.6, gap: '#2a2a44' });
    },
    star({ s = rr(0.5, 0.8), stick = rr(6, 9) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink('#3a3a5a'); D2.rect(g, -0.05, 0, 0.1, stick, 0.03);
        g.fillStyle = ink(C.star); g.beginPath(); for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, rad = k % 2 ? s * 0.42 : s; g.lineTo(Math.cos(a) * rad, stick + Math.sin(a) * rad); } g.closePath(); g.fill();
      }, s * 2 + 0.4, stick + s + 0.4, 'star', { depth: 0.5, gap: '#2a2a44' });
    },
    sun() {
      return piece((g, ink) => {
        g.fillStyle = ink('#c96a3a'); D2.rect(g, -0.08, 0, 0.16, 6.5, 0.04);
        g.fillStyle = ink(C.sun); for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7; ribbon(g, [[0, 8], [Math.cos(a) * 2.6, 8 + Math.sin(a) * 2.6]], 0.42, 0.1); }
        g.fillStyle = ink(C.sunLit); D2.ell(g, 0, 8, 1.8, 1.8);
        g.fillStyle = ink('#fff0c0', 'print'); D2.ell(g, -0.5, 8.5, 0.5, 0.4);
      }, 6, 11, 'sun', { depth: 0.6, gap: '#a84a2a' });
    },
    cloud({ w = rr(5, 8), col = C.cloud, stick = rr(5, 7) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(P2.shade(col, -0.2)); D2.rect(g, -0.06, 0, 0.12, stick, 0.03);
        g.fillStyle = ink(P2.shade(col, -0.08)); blob(g, [[-w / 2, stick], [-w * 0.4, stick + 1.0], [-w * 0.15, stick + 1.7], [w * 0.15, stick + 1.9], [w * 0.4, stick + 1.3], [w / 2, stick + 0.3], [0, stick - 0.2]]);
        g.fillStyle = ink(col); blob(g, [[-w * 0.38, stick + 0.2], [-w * 0.3, stick + 0.9], [-w * 0.1, stick + 1.4], [w * 0.15, stick + 1.5], [w * 0.32, stick + 1.0], [w * 0.36, stick + 0.4], [0, stick + 0.1]]);
      }, w + 0.6, stick + 2.4, 'cloud', { depth: 0.7, gap: P2.shade(col, -0.45) });
    },
    bolt() {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bolt); g.beginPath(); for (const [x, y] of [[0.2, 12], [-0.9, 8.2], [0.1, 8.0], [-0.8, 4.4], [0.2, 4.6], [-0.4, 0.4], [1.2, 5.6], [0.3, 5.4], [1.3, 8.8], [0.4, 8.6], [1.4, 12]]) g.lineTo(x, y); g.closePath(); g.fill();
      }, 3.2, 12.6, 'lightning', { depth: 0.5, gap: '#8a7a30', lipColor: '#fffbe0' });
    },
  };

  // ---- the page ----------------------------------------------------------------------------------------------------------
  const B = H.bounds;
  H.printGround(({ g, ppu, X, Z, rnd, washes, drifts }) => {
    const W = (x0, x1, c0, c1) => { const gr = g.createLinearGradient(X(x0), 0, X(x1), 0); gr.addColorStop(0, c0); gr.addColorStop(1, c1); return gr; };
    washes([C.seabedDeep, C.seabed, C.seabedPale]);
    // the three places, blended at their borders
    g.fillStyle = C.seabed; g.fillRect(X(B.x0), Z(B.z0), X(-24) - X(B.x0), Z(B.z1) - Z(B.z0));
    g.fillStyle = W(-24, -20, C.seabed, C.water); g.fillRect(X(-24), Z(B.z0), X(-20) - X(-24), Z(B.z1) - Z(B.z0));
    g.fillStyle = C.water; g.fillRect(X(-20), Z(B.z0), X(23) - X(-20), Z(B.z1) - Z(B.z0));
    g.fillStyle = W(23, 26, C.water, C.waterPale); g.fillRect(X(23), Z(B.z0), X(26) - X(23), Z(B.z1) - Z(B.z0));
    g.fillStyle = W(26, 27.5, C.waterPale, C.sand); g.fillRect(X(26), Z(B.z0), X(27.5) - X(26), Z(B.z1) - Z(B.z0));
    g.fillStyle = C.sand; g.fillRect(X(27.5), Z(B.z0), X(36) - X(27.5), Z(B.z1) - Z(B.z0));
    g.fillStyle = W(36, 39, C.sand, C.grass); g.fillRect(X(36), Z(B.z0), X(39) - X(36), Z(B.z1) - Z(B.z0));
    g.fillStyle = C.grass; g.fillRect(X(39), Z(B.z0), X(B.x1) - X(39), Z(B.z1) - Z(B.z0));
    // the sea floor: pale sand ripples, starfish, pebbles
    g.lineCap = 'round';
    for (let k = 0; k < 900; k++) { const x = B.x0 + rnd() * 44, z = B.z0 + rnd() * (B.z1 - B.z0); g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.seabedPale : C.seabedDeep, 0.55); g.lineWidth = 0.08 * ppu; g.beginPath(); g.moveTo(X(x), Z(z)); g.quadraticCurveTo(X(x + 0.5), Z(z - 0.25), X(x + 1.1), Z(z)); g.stroke(); }
    for (let k = 0; k < 40; k++) { const x = B.x0 + 2 + rnd() * 40, z = B.z0 + 2 + rnd() * (B.z1 - B.z0 - 4), r = (0.25 + rnd() * 0.2) * ppu; g.fillStyle = rnd() < 0.5 ? '#f08a64' : '#f2b25a'; g.beginPath(); for (let q = 0; q < 10; q++) { const a = q * Math.PI / 5 + rnd() * 0.1, rad = q % 2 ? r * 0.4 : r; g.lineTo(X(x) + Math.cos(a) * rad, Z(z) + Math.sin(a) * rad); } g.closePath(); g.fill(); }
    // the witch's corner: a dark patch and a whirlpool
    { const cx = X(-58), cz = Z(4), gr = g.createRadialGradient(cx, cz, 0, cx, cz, 12 * ppu); gr.addColorStop(0, P2.rgba(C.lairDeep, 0.95)); gr.addColorStop(0.6, P2.rgba(C.lair, 0.8)); gr.addColorStop(1, P2.rgba(C.lair, 0)); g.fillStyle = gr; g.fillRect(cx - 12 * ppu, cz - 12 * ppu, 24 * ppu, 24 * ppu);
      g.strokeStyle = P2.rgba('#8f86c0', 0.6); g.lineWidth = 0.12 * ppu; g.beginPath(); for (let a = 0; a < 26; a += 0.1) { const rad = 0.3 + a * 0.22; g.lineTo(X(-55 + Math.cos(a) * rad), Z(-1 + Math.sin(a) * rad * 0.8)); } g.stroke(); }
    // the sea's face: wave marks and foam
    for (let k = 0; k < 2600; k++) { const x = -21 + rnd() * 47, z = B.z0 + rnd() * (B.z1 - B.z0); g.strokeStyle = P2.rgba(rnd() < 0.6 ? C.waterPale : C.waterDeep, 0.5); g.lineWidth = 0.07 * ppu; g.beginPath(); g.moveTo(X(x), Z(z)); g.quadraticCurveTo(X(x + 0.4), Z(z - 0.18), X(x + 0.8), Z(z)); g.stroke(); }
    g.strokeStyle = P2.rgba(C.foam, 0.8); g.lineWidth = 0.16 * ppu; g.setLineDash([0.9 * ppu, 0.5 * ppu]); g.beginPath(); for (let z = B.z0; z <= B.z1; z += 0.5) g.lineTo(X(26.6 + 0.4 * Math.sin(z * 0.7)), Z(z)); g.stroke(); g.setLineDash([]);
    // the shore: sand grit, grass ticks, the stone path to the palace
    for (let k = 0; k < 2400; k++) { const x = 27 + rnd() * 10, z = B.z0 + rnd() * (B.z1 - B.z0), r = (0.04 + rnd() * 0.06) * ppu; g.fillStyle = rnd() < 0.5 ? P2.rgba(C.sandDeep, 0.6) : P2.rgba('#fff6e0', 0.7); g.beginPath(); g.ellipse(X(x), Z(z), r, r, 0, 0, 7); g.fill(); }
    drifts((x, y) => { if (x < X(38)) return; g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.grassDeep : '#a6c97a', 0.7); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 6, y - 4 - rnd() * 5); g.stroke(); }, { n: 9000, inside: 0.6, outside: 0.03 });
    for (let k = 0; k < 60; k++) { const u = k / 59, x = 47 + Math.sin(u * 3) * 1.2, z = -6 + u * 16; g.fillStyle = P2.rgba(C.path, 0.95); g.beginPath(); g.ellipse(X(x + (rnd() - 0.5) * 1.2), Z(z), 0.55 * ppu, 0.4 * ppu, rnd(), 0, 7); g.fill(); }
  }, { ppu: 20, seed: 23 });

  let EDGE = 0.05;
  const put = (kind, x, z, o = {}) => { const [pts, paint] = typeof kind === 'string' ? K[kind](o.make) : kind; return H.popup(pts, paint, { x, z, sway: 0.3, edge: EDGE, ...o }); };
  const opts = (x, z, res = 1) => ({ ...H.cardOpts(x, z, 1, null, res), effects: 1 });
  const wallPaint = (col, deep, { windows = 0, door = false, trim = null, bricks = false, win = '#2a4a5a', arch = true } = {}) => (P) => {
    const { box } = P;
    P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.05), 0.3);
    if (bricks) P.marks('dab', { color: deep, alpha: 0.35, size: 0.09, density: 0.4 });
    if (trim) P.layer([[box.x0, box.y0 + box.h - 0.32], [box.x0 + box.w, box.y0 + box.h - 0.32], [box.x0 + box.w, box.y0 + box.h], [box.x0, box.y0 + box.h]], trim, { depth: 0.6 });
    for (let i = 0; i < windows; i++) {
      const cx = box.x0 + box.w * (i + 0.5) / windows, wy = box.y0 + box.h * 0.5, ww = Math.min(0.55, box.w / windows * 0.42), wh = Math.min(1.1, box.h * 0.28);
      P.layer((g) => { if (arch) { g.beginPath(); g.moveTo(cx - ww / 2, wy); g.lineTo(cx - ww / 2, wy + wh * 0.6); g.arc(cx, wy + wh * 0.6, ww / 2, Math.PI, 0, true); g.lineTo(cx + ww / 2, wy); g.closePath(); g.fill(); } else D2.rect(g, cx - ww / 2, wy, ww, wh, 0.04); }, win, { depth: 0.5 });
    }
    if (door) P.layer((g) => { const cx = box.x0 + box.w / 2, dw = Math.min(1.1, box.w * 0.3), dh = Math.min(1.8, box.h * 0.42); g.beginPath(); g.moveTo(cx - dw / 2, box.y0); g.lineTo(cx - dw / 2, box.y0 + dh - dw / 2); g.arc(cx, box.y0 + dh - dw / 2, dw / 2, Math.PI, 0, true); g.lineTo(cx + dw / 2, box.y0); g.closePath(); g.fill(); }, P2.shade(deep, -0.35), { depth: 0.6 });
    P.innerShade('#2a2030', { alpha: 0.22, blurPx: 10 });
  };
  const roofPaint = (col) => (P) => { P.gradient(P2.shade(col, -0.1), P2.shade(col, 0.08), 0.5); P.marks('tick', { color: P2.shade(col, -0.22), alpha: 0.45, size: 0.06, density: 0.6, angle: 0, width: 1.4 }); P.innerShade('#1a2030', { alpha: 0.25, blurPx: 8 }); };
  const poly = (n, r, rot = 0) => Array.from({ length: n }, (_, i) => { const a = rot + i * 2 * Math.PI / n; return [Math.cos(a) * r, Math.sin(a) * r]; });
  /** A tower: a closed polygon of walls, a pointed roof (a solid folded volume). */
  const tower = (x, z, { r = 1.6, h = 6, roofH = 3, sides = 8, wall = C.palace, deep = C.palaceDeep, roof = C.roof, windows = 1, door = false, yaw = 0, res = 1 } = {}) => {
    const node = prismFold(poly(sides, r, Math.PI / sides), { h, roof: 'pyramid', roofH, center: true, paints: { wall: wallPaint(wall, deep, { windows, trim: P2.shade(wall, -0.12) }), roof: roofPaint(roof) }, holes: {}, print: { pxPerUnit: 40 * res, effects: 1 }, paper: H.paper, seed: Math.floor(R() * 1000), edgeWidth: EDGE });
    if (door) { /* the door is printed on the front wall of the body, not cut */ }
    return H.popup(null, null, { node, height: h + roofH, x, z, yaw, sway: 0 });
  };
  /** A box: four walls and a flat lid (a solid folded volume): bodies, step blocks, the cabin, a basin. */
  const box = (x, z, { w = 4, d = 3, h = 3, wall = C.castle, deep = C.castleDeep, lid = null, windows = 0, door = false, yaw = 0, res = 1, trim = null, arch = true, win } = {}) => {
    const fp = [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]];
    const node = prismFold(fp, { h, roof: 'flat', center: true, paints: { wall: [wallPaint(wall, deep, { windows, door, trim, arch, win }), wallPaint(wall, deep, { windows: Math.max(0, windows - 1), trim, arch, win }), wallPaint(wall, deep, { windows, trim, arch, win }), wallPaint(wall, deep, { windows: Math.max(0, windows - 1), trim, arch, win })], roof: (P) => { P.gradient(P2.shade(lid || wall, -0.04), P2.shade(lid || wall, 0.04), 0); P.innerShade('#2a2030', { alpha: 0.2, blurPx: 8 }); } }, print: { pxPerUnit: 40 * res, effects: 1 }, paper: H.paper, seed: Math.floor(R() * 1000), edgeWidth: EDGE });
    return { h: H.popup(null, null, { node, height: h, x, z, yaw, sway: 0, level: true }), node, top: h };
  };

  const out = { C, K, put, spots: {} };

  // ---- the sea floor ----------------------------------------------------------------------------------------------------
  stage.build('sea', () => {
    EDGE = 0.04;
    // the mer-king's palace: a big coral tower between two smaller ones, a gate wall
    tower(-44, -13, { r: 2.2, h: 7.5, roofH: 3.6, sides: 8, windows: 2, roof: C.roof });
    tower(-49.6, -11.2, { r: 1.4, h: 5.2, roofH: 2.6, sides: 6, windows: 1, roof: C.roofDeep, wall: '#f6d6c4' });
    tower(-38.4, -11.2, { r: 1.4, h: 5.6, roofH: 2.8, sides: 6, windows: 1, roof: C.roofDeep, wall: '#f6d6c4' });
    box(-44, -9.4, { w: 7.2, d: 1.4, h: 2.6, wall: C.palace, deep: C.palaceDeep, windows: 3, door: true, trim: C.gold, lid: C.palaceDeep });
    // her garden: things fallen from ships, round stones, a red flower bed
    put('bottle', -50.2, 1.6, { sway: 0, scale: 1.2 }); put('stones', -48.6, 2.4, { sway: 0 }); put('shells', -47.2, 1.4, { sway: 0 });
    put('anemone', -51.6, 0.6, { make: { col: '#e8607a' }, sway: 0.2 }); put('anemone', -46.2, 0.4, { make: { col: '#e8607a' }, sway: 0.2 });
    // seaweed and coral round the palace, rocks, anemones; tall kelp at the back
    const kinds = ['seaweed', 'coral', 'rock', 'anemone', 'seaweed', 'coral'];
    for (const [cx, cz, n] of [[-54, -4, 5], [-34, -4, 5], [-56, -14, 4], [-31, -13, 4], [-40, 6, 3], [-30, 4, 4], [-50, 9, 3], [-26, -8, 4], [-36, -20, 4], [-48, -21, 4], [-58, -24, 3], [-28, -22, 3]]) {
      clusterLayout(cx, cz, { n, size: 4.6, seed: Math.round(cx * 13 + cz * 7) & 1023, spread: 0.6 }).forEach((c, i) => {
        const k = kinds[(i + Math.abs(cx | 0)) % kinds.length];
        put(k, c.x, c.z, { sway: k === 'seaweed' ? 0.7 : k === 'anemone' ? 0.3 : 0, scale: k === 'seaweed' ? rr(0.8, 1.15) : rr(0.8, 1.05), cross: k === 'coral' ? 'half' : false, res: 0.8 });
      });
    }
    for (let i = 0; i < 14; i++) put('seaweed', rr(-64, -24), rr(-30, -24), { sway: 0.6, scale: rr(1.2, 1.7), res: 0.6 });
    // the witch's lair: dark rocks closing a corner, the cauldron
    for (const [x, z, h] of [[-63, -4, 6.5], [-61, -9, 5.5], [-56, -10, 4.5], [-64, 3, 5.5], [-65, 9, 4.5], [-52, -8, 3.2]]) put(K.lairRock({ h }), x, z, { sway: 0, res: 0.8 });
    out.spots.lair = [-57, 1];
  });
  // the cauldron: a squat solid pot (a closed prism) on the lair's floor, its own small set so it rises with R06
  stage.build('cauldron', () => {
    EDGE = 0.04;
    const node = prismFold(poly(8, 0.9, Math.PI / 8), { h: 1.3, roof: 'flat', center: true, paints: { wall: wallPaint('#3c3a48', '#22202c', {}), roof: (P) => { P.fill('#7fd6a6'); P.marks('dot', { color: '#c8f5d8', alpha: 0.7, size: 0.12, density: 0.6 }); P.innerShade('#1e4a3a', { alpha: 0.4, blurPx: 10 }); } }, print: { pxPerUnit: 60, effects: 1 }, paper: H.paper, seed: 77, edgeWidth: 0.03 });
    out.cauldron = H.popup(null, null, { node, height: 1.3, x: -55.6, z: 2.4, yaw: 0, sway: 0 });
  });

  // ---- the sea's face ------------------------------------------------------------------------------------------------------
  let ship = null;
  stage.build('ocean', () => {
    EDGE = 0.05;
    // the ship: a folded hull (a closed prism, its deck the lid), a cabin at the stern, a mast and two sails, a flag
    const node = new THREE.Group();
    const hullFp = [[-6.4, 1.9], [4.8, 1.9], [7.2, 0], [4.8, -1.9], [-6.4, -1.9], [-7, 0]];
    const hull = prismFold(hullFp, { h: 1.7, roof: 'flat', center: true, paints: {
      wall: (P) => { const { box } = P; P.gradient(C.hullDeep, C.hullLit, 0.4); P.layer([[box.x0, box.y0 + box.h - 0.34], [box.x0 + box.w, box.y0 + box.h - 0.34], [box.x0 + box.w, box.y0 + box.h], [box.x0, box.y0 + box.h]], C.gold, { depth: 0.6 }); P.marks('tick', { color: P2.shade(C.hull, -0.25), alpha: 0.5, size: 0.08, density: 0.5, angle: 0, width: 1.2 }); P.layer((g) => { for (let x = box.x0 + 0.8; x < box.x0 + box.w - 0.5; x += 1.4) D2.ell(g, x, box.y0 + box.h * 0.5, 0.18, 0.18); }, '#3a2a20', { depth: 0.5 }); P.innerShade('#2a1a10', { alpha: 0.25, blurPx: 9 }); },
      roof: (P) => { P.fill(C.deck); P.marks('tick', { color: P2.shade(C.deck, -0.2), alpha: 0.5, size: 0.1, density: 0.7, angle: 0, width: 1 }); P.innerShade('#4a3018', { alpha: 0.2, blurPx: 9 }); } },
      print: { pxPerUnit: 44, effects: 1 }, paper: H.paper, seed: 301, edgeWidth: 0.04 });
    node.add(hull);
    const cabin = prismFold([[-1.4, 1.2], [1.4, 1.2], [1.4, -1.2], [-1.4, -1.2]], { h: 1.6, roof: 'flat', center: true, paints: { wall: wallPaint('#f0e2c8', '#c9b48e', { windows: 1, arch: false, win: '#ffd27a' }), roof: (P) => { P.fill('#b5523a'); P.innerShade('#2a1a10', { alpha: 0.2, blurPx: 8 }); } }, print: { pxPerUnit: 44, effects: 1 }, paper: H.paper, seed: 302, edgeWidth: 0.04 });
    cabin.position.set(-4.6, 1.7, 0); node.add(cabin);
    const mastPts = [[-0.14, 0], [0.14, 0], [0.12, 9.6], [-0.12, 9.6]];
    const mast = crossCard(mastPts, { ...opts(0, -6), paint: (P) => { P.gradient(C.hullDeep, C.hullLit, 0); } }); mast.position.set(0.6, 1.7, 0); node.add(mast);
    const sailCard = (w, h, y, x, name) => { const pts = [[-w / 2, 0], [w / 2, 0], [w / 2 - 0.3, h], [-w / 2 + 0.3, h]]; const m = makeCard(pts, { ...opts(0, -6), paint: (P) => { P.gradient(C.sailDeep, C.sail, 0.2); P.marks('tick', { color: C.sailDeep, alpha: 0.4, size: 0.1, density: 0.3, angle: 1.57, width: 1 }); P.innerShade('#6a5a40', { alpha: 0.18, blurPx: 10 }); }, folds: [], back: 'mirror', contact: null }); m.position.set(x, y, 0.3); m.name = name; node.add(m); return m; };
    const sailLo = sailCard(5.4, 3.0, 3.0, 0.6, 'sail low'), sailHi = sailCard(4.0, 2.4, 6.4, 0.6, 'sail high');
    const flag = makeCard([[0, 0], [1.4, 0.3], [0, 0.7]], { ...opts(0, -6), paint: (P) => P.fill(C.flag), folds: [], back: 'mirror', contact: null }); flag.position.set(0.7, 10.6, 0); flag.name = 'flag'; node.add(flag);
    // lanterns strung from the mast to the bow and the stern
    const lanterns = [];
    for (let i = 0; i < 9; i++) { const u = i / 8, x = -6 + u * 12.6, y = 1.7 + 6.2 - Math.abs(x - 0.6) * 0.62 + 0.25; const m = makeCard(P2.shape.rect(0.32, 0.42).map(([a, b]) => [a, b - 0.2]), { ...opts(0, -6, 1.5), paint: (P) => { P.fill(i % 2 ? C.lantern : '#ff9a6a'); P.innerShade('#8a4a10', { alpha: 0.3, blurPx: 4 }); }, folds: [], back: 'mirror', contact: null }); m.position.set(x, y, 0.4); m.name = 'lantern'; node.add(m); lanterns.push(m); }
    const deckAnchor = new THREE.Object3D(); deckAnchor.position.set(0, 1.72, 0); node.add(deckAnchor);
    // garlands for the wedding (R09): flowers hung along the rail, hidden until then
    const garlands = [];
    for (let i = 0; i < 12; i++) { const x = -6 + i * 1.1; const m = makeCard(P2.shape.radial(R, { rx: 0.28, ry: 0.28, lobes: 5, depth: 0.3 }), { ...opts(0, -6, 1.5), paint: (P) => { P.fill(i % 3 === 0 ? C.rose : i % 3 === 1 ? C.blossom : '#fff2b0'); P.innerShade('#6a2a3a', { alpha: 0.3, blurPx: 4 }); }, folds: [], back: 'mirror', contact: null }); m.position.set(x, 1.62, 1.95); m.name = 'garland'; m.visible = false; node.add(m); garlands.push(m); }
    node.userData.follow = (p) => { hull.userData.follow?.(p); cabin.userData.follow?.(Math.min(1, Math.max(0, p * 1.3 - 0.3))); };
    ship = H.popup(null, null, { node, height: 11, x: 2, z: -6, yaw: 0, sway: 0 });
    ship.node = node; ship.anchor = deckAnchor; ship.sails = [sailLo, sailHi]; ship.flag = flag; ship.lanterns = lanterns; ship.garlands = garlands; ship.mast = mast;
    // rows of waves: low ones in front of the ship (she hides her tail behind them), taller behind
    for (const [z, h, cnt, col] of [[7.2, 0.85, 5, C.wave], [1.4, 1.0, 4, C.waveLit], [-11, 1.6, 5, C.waveDeep], [-15, 2.0, 5, C.wave], [-19, 2.4, 5, C.waveDeep]]) {
      for (let i = 0; i < cnt; i++) put(K.wave({ w: rr(6, 8.5), h: h * rr(0.85, 1.1), col }), -19 + (i + 0.5) * 38 / cnt + rr(-1.2, 1.2), z + rr(-0.6, 0.6), { sway: 0.25, yaw: rr(-0.12, 0.12), res: 0.7 });
    }
    // the water's edge at the beach
    for (let i = 0; i < 6; i++) put(K.wave({ w: rr(4, 6), h: 0.8, col: C.waveLit, n: 3 }), 23.6 + rr(-0.6, 0.6), -26 + i * 8 + rr(-1, 1), { sway: 0.2, yaw: Math.PI / 2 * 0.15, res: 0.7 });
  });
  out.ship = ship;
  // the night sky (R02-R03): a moon and stars on tall sticks behind the far waves
  stage.build('night', () => { EDGE = 0.04; put('moon', 10, -23, { sway: 0.05, yaw: 0, res: 0.8 }); for (let i = 0; i < 9; i++) put(K.star({}), -18 + i * 4.4 + rr(-1, 1), -22 - rr(0, 3), { sway: 0.1, yaw: rr(-0.15, 0.15), res: 0.8 }); });
  // fireworks (R02 "펑! 펑!"): bursts on sticks; each its own set so they pop one after another
  out.fireworks = ['fw1', 'fw2', 'fw3', 'fw4'].map((name, i) => { stage.build(name, () => { EDGE = 0.04; put(K.burst({ col: ['#ffd27a', '#ff9ab0', '#a8e8ff', '#c8ff9a'][i], col2: ['#ff7a6a', '#ffe07a', '#ff9ab0', '#7ad8ff'][i], stick: 7 + (i % 2) * 2 }), -8 + i * 5.2, -17 - (i % 2) * 2, { sway: 0.1, yaw: rr(-0.1, 0.1), res: 0.8 }); }); return name; });
  // the storm (R03): tall waves round the ship, dark clouds, lightning
  stage.build('storm', () => {
    EDGE = 0.05;
    for (let i = 0; i < 5; i++) put(K.wave({ w: rr(6, 8), h: rr(3.2, 4.4), col: C.waveDeep, n: 3 }), -16 + i * 8 + rr(-1, 1), -10.5 + rr(-0.8, 0.8), { sway: 0.5, yaw: rr(-0.15, 0.15), res: 0.7 });
    for (const x of [-18, -12.5, 14, 19.5]) put(K.wave({ w: rr(5, 6.5), h: rr(1.7, 2.2), col: C.wave, n: 3 }), x + rr(-0.6, 0.6), 3.2 + rr(-0.5, 0.5), { sway: 0.5, yaw: rr(-0.15, 0.15), res: 0.7 });
    for (let i = 0; i < 5; i++) put(K.cloud({ col: C.cloudStorm, w: rr(7, 10), stick: rr(8, 10) }), -18 + i * 9 + rr(-1, 1), -21.5 + rr(-1, 1), { sway: 0.15, yaw: rr(-0.1, 0.1), res: 0.6 });
  });
  stage.build('bolt', () => { EDGE = 0.04; put('bolt', -5, -18, { sway: 0, yaw: 0.1, res: 0.8 }); });
  // the dawn (R10): the sun rises behind the far waves; the morning (R11): white clouds
  stage.build('sun', () => { EDGE = 0.04; out.sunHinge = put('sun', -8, -23.5, { sway: 0, yaw: 0, res: 0.8 }); });
  stage.build('clouds', () => { EDGE = 0.04; for (let i = 0; i < 4; i++) put(K.cloud({ w: rr(5, 8) }), -16 + i * 10 + rr(-1, 1), -22 + rr(-1, 1), { sway: 0.1, yaw: rr(-0.1, 0.1), res: 0.6 }); });

  // ---- the shore ------------------------------------------------------------------------------------------------------------
  stage.build('shore', () => {
    EDGE = 0.05;
    // the beach: the rock she hides behind, small rocks, shells, a few tufts where the sand meets the grass
    out.rockHinge = put(K.beachRock({ w: 3.4, h: 2.4 }), 27.6, 1.0, { sway: 0, yaw: 0.2, cross: 'half' });
    put('rock', 25.4, -4, { make: { col: '#9a8f86' }, sway: 0 }); put('rock', 33, -10, { make: { col: '#a49a90' }, sway: 0 }); put('shells', 31.8, 6.2, { sway: 0 });
    for (let i = 0; i < 8; i++) put('bush', 37 + rr(-1, 1), -22 + i * 5 + rr(-1, 1), { sway: 0.2, res: 0.7 });
    // the people's palace: a solid body, two towers with blue cones, the steps down to the path
    box(48, -15, { w: 9, d: 5, h: 5.2, wall: C.castle, deep: C.castleDeep, windows: 4, door: true, trim: C.stoneDeep, lid: C.castleDeep });
    tower(42.6, -14.4, { r: 1.5, h: 7.4, roofH: 3.4, sides: 8, wall: C.castle, deep: C.castleDeep, roof: C.castleRoof, windows: 2 });
    tower(53.4, -14.4, { r: 1.5, h: 7.4, roofH: 3.4, sides: 8, wall: C.castle, deep: C.castleDeep, roof: C.castleRoof, windows: 2 });
    tower(48, -17.6, { r: 1.8, h: 9.2, roofH: 4.0, sides: 8, wall: C.castle, deep: C.castleDeep, roof: C.castleRoofDeep, windows: 2 });
    out.steps = [0, 1, 2].map((k) => box(48, -11.75 + k * 1.1 + 0.55, { w: 5.6 - k * 0.0, d: 1.1, h: 1.05 - k * 0.35, wall: C.stone, deep: C.stoneDeep, lid: P2.shade(C.stone, 0.03), res: 1.2 }));
    // the garden: flower beds, rose bushes, trees, a fountain (a low solid basin)
    for (const [x, z] of [[54, -2], [58, 2], [52, 4], [60, -5], [56, 7], [62, 3]]) put('flowers', x, z, { sway: 0.35, res: 0.8 });
    for (const [x, z] of [[60, -9], [64, -2], [63, 8], [40, -8], [41, 6], [58, -12]]) put('tree', x, z, { sway: 0.15, cross: true, res: 0.8 });
    for (const [x, z] of [[55, -7], [62, -6], [50, 8], [57, 11], [44, 9], [45, -6]]) put('bush', x, z, { sway: 0.2, res: 0.8 });
    box(57, -1.5, { w: 2.4, d: 2.4, h: 0.7, wall: C.stone, deep: C.stoneDeep, lid: '#8ec5d8', res: 1 });
  });

  return out;
}
