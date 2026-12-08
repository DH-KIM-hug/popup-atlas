// 백설공주 / the world: one printed page holding the tale's three places side by side, built in code.
//   'castle'  (x ~ -50) the queen's room: a stone back wall with the magic mirror, banners, a tall window, side walls,
//             a tiled floor laid on the page (R01, R09 first half)
//   'forest'  (x -24..26) the deep dark woods (left), the dwarfs' cottage in its clearing (middle: a solid folded house,
//             hip roof, chimney stack, a door that swings, real window holes with a dark room behind them), and the
//             hill where the glass coffin is set (right) (R02, R03, R09 second half, R10, R11)
//   'room'    (x ~ +50) inside the cottage: plank floor, timber wall, the table of seven (a cloth-covered folded box,
//             plates and cups, seven little chairs) and the seven little beds (folded boxes with quilts) (R04-R08, R10)
//   'bigbed'  the big bed the dwarfs build (rises on "짠!")   'coffin' the glass coffin on the hill (rises in R10)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, prismFold, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#9fae74', moss: '#7f9a5a', mossDeep: '#5f7a44', leaf: '#8fb060', pine: '#3f6a4a', pineDeep: '#2c5040', pineLit: '#5f8a5a',
  bark: '#6a4a36', barkDeep: '#4a3426', path: '#d9c79a', pathDeep: '#c4b07e', berry: '#c8463a', cream: '#fbf3dc', gold: '#e2b03a',
  stone: '#c9bfcf', stoneDeep: '#a99cb4', stoneLit: '#ddd4e2', plum: '#6a3a6e', plumDeep: '#4a2450', rose: '#e8b4b8', tile: '#efe2d6',
  plaster: '#f1e4c8', timber: '#8a5a3a', plank: '#c8925a', plankDeep: '#a87444', roof: '#b4553a', roofDeep: '#8e3e2a', wallC: '#f3e6c6',
  quilt: ['#d8564a', '#e8a03a', '#5f9a4a', '#4a7ac0', '#9a6ab8', '#3a9a94', '#e0c04a'], ink: '#3a2412', night: '#26365a',
};
export const AREA = { castle: [-50, 0], woods: [-14, 0], house: [2, -2], hill: [18, -2], room: [50, 0] };

export function buildWorld(H, stage) {
  const R = P2.rng(5150), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  const piece = (draw, w, h, name, { depth = 1, soft = 0.22, shade = '#2a1a10', gap = '#2a2a1a', lip = 0.6, lipColor = '#eef0d0' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(170, Math.max(34, 300 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  let EDGE = 0.05;
  const put = (pc, x, z, o = {}) => H.popup(pc[0], pc[1], { x, z, sway: 0, edge: EDGE, ...o });
  const rect = (w, h) => P2.shape.rect(w, h);
  const flat = (poly, paint, ppu, name, y = 0.02) => {
    const m = makeCard(poly.map(([x, z]) => [x, -z]), { paint, paper: H.paper, thickness: 0.04, edgeWidth: 0, pxPerUnit: ppu, seed: 77, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.position.y = y; m.name = name; m.castShadow = false; H.scene.add(m); return m;
  };
  const box = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

  // ---- the page -----------------------------------------------------------------------------------------------------
  const TRAIL = P2.pathLine([[-24, 6], [-17, 4.5], [-11, 5.5], [-5, 3.5], [0, 1.5], [2, -0.5]], { step: 0.4 });
  const HILLPATH = P2.pathLine([[3, 1], [8, 2.5], [13, 1.5], [17, 0.5]], { step: 0.4 });
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, bandOf, line, drifts }) => {
    washes([C.moss, C.moss, C.mossDeep, C.leaf, '#b5c088']);
    torn(bandOf(TRAIL.pts, () => 1.3), P2.rgba(C.path, 0.92)); line(TRAIL.pts, 0.5, P2.rgba('#efe2bc', 0.5));
    torn(bandOf(HILLPATH.pts, () => 0.9), P2.rgba(C.path, 0.85));
    for (let k = 0; k < 2400; k++) {
      const x = H.bounds.x0 + rnd() * (H.bounds.x1 - H.bounds.x0), z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0), r = (0.05 + rnd() * 0.08) * ppu;
      g.fillStyle = rnd() < 0.6 ? P2.rgba(C.mossDeep, 0.45) : P2.rgba('#d8e0b0', 0.5); g.beginPath(); g.ellipse(X(x), Z(z), r * 1.3, r, rnd() * 3, 0, 7); g.fill();
    }
    drifts((x, y) => { for (let q = 0; q < 3; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.mossDeep : C.leaf, 0.7); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 7; g.moveTo(x, y); g.lineTo(x + dx, y - 4 - rnd() * 4); g.stroke(); } }, { n: 9000, inside: 0.5, outside: 0.05 });
  }, { ppu: 16, seed: 41 });

  // ---- shared pieces --------------------------------------------------------------------------------------------------
  const K = {
    // a dark pine: a trunk and three tiers of a die-cut crown
    pine({ h = rr(6.5, 9), col = pick([C.pine, C.pineDeep, '#466e52']) } = {}) {
      const w = h * 0.5;
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.22, -0.1, 0.44, h * 0.3, 0.05);
        for (let k = 0; k < 4; k++) { const y0 = h * (0.18 + k * 0.2), ww = w * (1 - k * 0.22); g.fillStyle = ink(k % 2 ? P2.shade(col, 0.06) : col); D2.poly(g, [[-ww / 2, y0], [ww / 2, y0], [ww * 0.08, y0 + h * 0.34], [-ww * 0.08, y0 + h * 0.34]]); }
        g.fillStyle = ink(P2.shade(col, 0.16), 'print'); for (let k = 0; k < 4; k++) { const y0 = h * (0.2 + k * 0.2), ww = w * (1 - k * 0.22); D2.poly(g, [[-ww * 0.4, y0], [-ww * 0.05, y0 + h * 0.26], [-ww * 0.2, y0]]); }
      }, w + 0.6, h * 1.02 + 0.3, 'pine', { gap: P2.shade(col, -0.5) });
    },
    // a gnarled dark tree: bare spiky branches ("삐죽삐죽"), a few leaves
    gnarl({ h = rr(5.5, 7.5) } = {}) {
      const br = Array.from({ length: 7 }, (_, i) => ({ y: h * (0.42 + i * 0.075), s: i % 2 ? 1 : -1, L: rr(1.4, 2.6) * (1 - i * 0.07) }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.barkDeep); ribbon(g, [[0, -0.1], [0.2, h * 0.4], [-0.15, h * 0.75], [0.1, h]], 0.7, 0.18);
        for (const b of br) { ribbon(g, [[0, b.y], [b.s * b.L * 0.5, b.y + 0.4], [b.s * b.L, b.y + 0.2 + rr(0.2, 0.9)]], 0.2, 0.05); ribbon(g, [[b.s * b.L * 0.55, b.y + 0.42], [b.s * b.L * 0.7, b.y + 1.0]], 0.09, 0.03); }
        g.fillStyle = ink(C.pineDeep); for (let k = 0; k < 6; k++) P2.fillLeaf(g, rr(-1.8, 1.8), h * rr(0.6, 0.95), 0.5, rr(0, 6.3), 0.4);
        g.fillStyle = ink('#2a1a10', 'print'); D2.ell(g, 0.08, h * 0.3, 0.13, 0.2);
      }, 6, h + 1.2, 'gnarled tree', { gap: '#1a140e' });
    },
    // a round broadleaf tree for the cottage clearing
    oak({ h = rr(5.5, 7), col = pick([C.leaf, C.moss, '#97b866']) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.45], [0, h * 0.6]], 0.6, 0.4);
        g.fillStyle = ink(P2.shade(col, -0.12)); blob(g, [[-2.3, h * 0.55], [-2.5, h * 0.78], [-1.4, h * 0.98], [0.2, h * 1.02], [1.8, h * 0.92], [2.5, h * 0.7], [1.8, h * 0.5], [0, h * 0.48]]);
        g.fillStyle = ink(col); blob(g, [[-1.8, h * 0.66], [-1.6, h * 0.86], [-0.4, h * 0.95], [1.2, h * 0.88], [1.7, h * 0.7], [0.4, h * 0.6]]);
        g.fillStyle = ink(C.berry, 'print'); for (let k = 0; k < 6; k++) D2.ell(g, rr(-1.5, 1.5), h * rr(0.6, 0.9), 0.1, 0.1);
      }, 5.6, h * 1.05 + 0.3, 'oak', { gap: P2.shade(col, -0.5) });
    },
    bush({ w = rr(1.8, 2.8), col = pick([C.moss, C.leaf, C.mossDeep]), berries = R() < 0.5 } = {}) {
      const h = w * 0.6;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.18 }), R), (P) => {
        const { box, r } = P; P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 18; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.7) * box.h, w * 0.12, r() * 6.28, 0.36); }, P2.shade(col, 0.16), { depth: 0.8 });
        if (berries) P.layer((g) => { for (let i = 0; i < 8; i++) D2.ell(g, box.x0 + (0.1 + r() * 0.8) * box.w, box.y0 + (0.3 + r() * 0.5) * box.h, 0.07, 0.07); }, C.berry, { depth: 0.6 });
        P.innerShade('#1a2a10', { alpha: 0.3, blurPx: 9 });
      }];
    },
    // bramble: a thorny tangle ("가시덤불")
    bramble({ w = rr(2.2, 3.2) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink('#5a4a34'); for (let k = 0; k < 6; k++) { const x0 = rr(-w / 2, w / 2); ribbon(g, [[x0, 0], [x0 + rr(-0.6, 0.6), rr(0.5, 1.1)], [x0 + rr(-1, 1), rr(0.8, 1.5)]], 0.09, 0.04); }
        g.fillStyle = ink('#4a3a2a'); for (let k = 0; k < 30; k++) { const x = rr(-w / 2, w / 2), y = rr(0.2, 1.3); D2.poly(g, [[x, y], [x + 0.06, y + 0.02], [x + 0.16, y + 0.12]]); }
        g.fillStyle = ink(C.mossDeep); for (let k = 0; k < 8; k++) P2.fillLeaf(g, rr(-w / 2, w / 2), rr(0.3, 1.2), 0.22, rr(0, 6.3), 0.4);
        g.fillStyle = ink(C.berry); for (let k = 0; k < 5; k++) D2.ell(g, rr(-w / 2, w / 2), rr(0.5, 1.2), 0.06, 0.06);
      }, w + 1.2, 1.8, 'bramble', { depth: 0.6, gap: '#2a2014' });
    },
    mushroom({ s = rr(0.5, 0.8) } = {}) {
      return piece((g, ink) => { g.fillStyle = ink(C.cream); D2.rect(g, -0.08 * s, 0, 0.16 * s, 0.4 * s, 0.03); g.fillStyle = ink(C.berry); blob(g, [[-0.34 * s, 0.36 * s], [-0.2 * s, 0.62 * s], [0.2 * s, 0.62 * s], [0.34 * s, 0.36 * s]]); g.fillStyle = ink(C.cream, 'print'); for (const [x, y] of [[-0.14, 0.48], [0.1, 0.52], [0.2, 0.42]]) D2.ell(g, x * s, y * s, 0.04 * s, 0.035 * s); }, 0.9 * s, 0.75 * s, 'mushroom', { depth: 0.5 });
    },
    flowers({ w = rr(1.2, 1.8), petal = pick(['#f4e2a8', '#f2b8c6', '#fbf3dc', '#c8b4e8']) } = {}) {
      const F = Array.from({ length: 6 }, () => ({ x: rr(-0.45, 0.45) * w, y: rr(0.35, 0.8), r: rr(0.12, 0.17) }));
      return piece((g, ink) => { g.fillStyle = ink(C.mossDeep); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.3], [0, 0.42], [w * 0.4, 0.3], [w * 0.5, 0]]); for (const f of F) { g.fillStyle = ink(C.moss); ribbon(g, [[f.x * 0.8, 0.1], [f.x, f.y]], 0.07, 0.06); } for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 6; k++) P2.fillLeaf(g, f.x, f.y, f.r, k * Math.PI / 3, 0.4); g.fillStyle = ink(C.gold); D2.ell(g, f.x, f.y, f.r * 0.35, f.r * 0.35); } }, w + 0.8, 1.1, 'flowers', { depth: 0.6 });
    },
    rock({ w = rr(1.0, 1.8), col = pick(['#a8a090', '#9a9484', '#b4ab98']) } = {}) {
      return [P2.roughen(P2.shape.mound(R, { w, h: w * 0.55, lobes: 4, depth: 0.1 }), R), (P) => { P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.08), 0.4); P.marks('dab', { color: C.moss, alpha: 0.6, size: 0.07, density: 0.3 }); P.innerShade('#2a2418', { alpha: 0.3, blurPx: 8 }); }];
    },
    hill(k, w = 40) { const col = ['#5f7a54', '#6f8a5a', '#7f9a60', '#8faa68'][k]; return [P2.shape.hill(R, { w: w - k * 4, h: 7 - k * 1.3, bumps: 2 + k }), (P) => { const { box, r } = P; P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0); P.layer((g) => { for (let i = 0; i < 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.2 + r() * 0.5) * box.h; D2.poly(g, [[x - 0.6, y], [x + 0.6, y], [x, y + 1.6]]); } }, P2.shade(col, -0.22), { depth: 0.5 }); P.innerShade('#1a2a18', { alpha: 0.2, blurPx: 10 }); }]; },
  };

  // ======================================================================================================================
  // the castle: the queen's room
  // ======================================================================================================================
  const [CX] = AREA.castle, CZW = -5;
  const castle = {};
  stage.build('castle', () => {
    EDGE = 0.04;
    // the tiled floor, laid on the page (a sheet: it does not fold)
    flat(box(CX - 9, CZW, CX + 9, 7), (P) => { const { box: b } = P; P.fill(C.tile); P.draw((g) => { for (let i = 0; i < 18; i++) for (let j = 0; j < 12; j++) if ((i + j) % 2) { g.fillStyle = P2.rgba(C.rose, 0.85); g.fillRect(b.x0 + i, b.y0 + j, 1, 1); } }); P.innerShade('#4a2a3a', { alpha: 0.18, blurPx: 14 }); }, 36, 'castle floor');
    flat([[CX - 3, -3.6], [CX + 3, -3.6], [CX + 3.4, 1.2], [CX - 3.4, 1.2]], (P) => { P.fill(C.plum); P.draw((g) => { g.strokeStyle = C.gold; g.lineWidth = 0.12; g.strokeRect(P.box.x0 + 0.3, P.box.y0 + 0.3, P.box.w - 0.6, P.box.h - 0.6); }); P.innerShade('#2a1030', { alpha: 0.3, blurPx: 10 }); }, 40, 'castle rug', 0.03);
    // the back wall: stone courses, a tall arched window with the sky and a far tower, two plum banners
    const wallPaint = (P) => {
      const { box: b } = P; P.gradient(C.stoneDeep, C.stone, 0);
      P.draw((g) => {
        for (let y = 0, row = 0; y < b.y1; y += 0.7, row++) for (let x = b.x0 - (row % 2) * 0.8; x < b.x1; x += 1.6) { g.fillStyle = P2.rgba(R() < 0.5 ? C.stoneLit : C.stoneDeep, 0.5); g.fillRect(x + 0.04, y + 0.04, 1.52, 0.62); }
        // the window
        const wx = 5.2, wy = 2.6, ww = 2.2, wh = 4.2;
        g.fillStyle = '#7a6a8a'; g.beginPath(); g.moveTo(wx - ww / 2 - 0.2, wy - 0.2); g.lineTo(wx - ww / 2 - 0.2, wy + wh); g.arc(wx, wy + wh, ww / 2 + 0.2, Math.PI, 0, true); g.lineTo(wx + ww / 2 + 0.2, wy - 0.2); g.closePath(); g.fill();
        const sky = g.createLinearGradient(0, wy, 0, wy + wh + 1); sky.addColorStop(0, '#f6d9b0'); sky.addColorStop(1, '#a9c4e0'); g.fillStyle = sky;
        g.beginPath(); g.moveTo(wx - ww / 2, wy); g.lineTo(wx - ww / 2, wy + wh); g.arc(wx, wy + wh, ww / 2, Math.PI, 0, true); g.lineTo(wx + ww / 2, wy); g.closePath(); g.fill();
        g.fillStyle = '#8a9ab8'; g.fillRect(wx - 0.5, wy, 0.5, 2.4); g.beginPath(); g.moveTo(wx - 0.65, wy + 2.4); g.lineTo(wx - 0.25, wy + 3.2); g.lineTo(wx + 0.15, wy + 2.4); g.fill();
        g.fillStyle = '#6a8a5a'; g.beginPath(); g.ellipse(wx, wy, ww / 2, 0.5, 0, Math.PI, 0); g.fill();
        g.fillStyle = '#5a4a6a'; g.fillRect(wx - 0.05, wy, 0.1, wh + 1); g.fillRect(wx - ww / 2, wy + wh * 0.55, ww, 0.1);
        // banners
        for (const bx of [-5.6, -1.4]) { g.fillStyle = C.plum; g.beginPath(); g.moveTo(bx - 0.6, 7.6); g.lineTo(bx + 0.6, 7.6); g.lineTo(bx + 0.6, 4.2); g.lineTo(bx, 3.7); g.lineTo(bx - 0.6, 4.2); g.closePath(); g.fill(); g.fillStyle = C.gold; g.beginPath(); g.arc(bx, 6.2, 0.28, 0, 7); g.fill(); g.fillRect(bx - 0.7, 7.6, 1.4, 0.12); }
        g.fillStyle = P2.rgba(C.plumDeep, 0.5); g.fillRect(b.x0, 0, b.w, 0.35);   // a skirting course
      });
      P.innerShade('#2a1a30', { alpha: 0.25, blurPx: 16 });
    };
    castle.wall = put([rect(18, 9), wallPaint], CX, CZW, { yaw: 0, res: 0.9, order: 1 });
    const sidePaint = (door) => (P) => {
      const { box: b } = P; P.gradient(C.stoneDeep, C.stone, 0);
      P.draw((g) => {
        for (let y = 0, row = 0; y < b.y1; y += 0.7, row++) for (let x = b.x0 - (row % 2) * 0.8; x < b.x1; x += 1.6) { g.fillStyle = P2.rgba(R() < 0.5 ? C.stoneLit : C.stoneDeep, 0.45); g.fillRect(x + 0.04, y + 0.04, 1.52, 0.62); }
        if (door) { g.fillStyle = '#5a3a2a'; g.beginPath(); g.moveTo(-1.1, 0); g.lineTo(-1.1, 2.6); g.arc(0, 2.6, 1.1, Math.PI, 0, true); g.lineTo(1.1, 0); g.closePath(); g.fill(); g.fillStyle = '#7a5038'; for (let k = -1; k <= 1; k++) g.fillRect(k * 0.6 - 0.25, 0.1, 0.5, 3.0); g.fillStyle = C.gold; g.beginPath(); g.arc(0.6, 1.4, 0.1, 0, 7); g.fill(); }
      });
      P.innerShade('#2a1a30', { alpha: 0.28, blurPx: 14 });
    };
    put([rect(8, 8), sidePaint(false)], CX - 9, CZW + 4, { yaw: Math.PI / 2, res: 0.8, order: 2 });
    put([rect(8, 8), sidePaint(true)], CX + 9, CZW + 4, { yaw: -Math.PI / 2, res: 0.8, order: 2 });
    // a dressing table under the mirror (a folded box), a candle stand, a stool
    const table = prismFold(box(-1.6, 0, 1.6, -1.0), { h: 1.2, roof: 'flat', paints: { wall: (P) => { P.gradient('#7a4a5a', '#9a5a6a', 0); P.draw((g) => { g.fillStyle = C.gold; g.fillRect(P.box.x0, P.box.y1 - 0.12, P.box.w, 0.08); }); P.innerShade('#2a1020', { alpha: 0.3, blurPx: 8 }); }, roof: (P) => { P.fill('#b07080'); P.innerShade('#2a1020', { alpha: 0.2, blurPx: 8 }); } }, paper: H.paper, ...H.cardOpts(CX - 3.5, CZW + 1.4, 1, null, 1.2) });
    H.popup(null, null, { node: table, height: 1.2, x: CX - 3.5, z: CZW + 1.6, yaw: 0, order: 3 });
    const candle = piece((g, ink) => { g.fillStyle = ink(C.gold); D2.rect(g, -0.05, 0, 0.1, 1.6, 0.02); D2.ell(g, 0, 0.05, 0.3, 0.08); D2.rect(g, -0.4, 1.5, 0.8, 0.08, 0.02); for (const x of [-0.35, 0, 0.35]) { g.fillStyle = ink(C.cream); D2.rect(g, x - 0.05, 1.58, 0.1, 0.35, 0.02); g.fillStyle = ink('#ffb03a'); D2.ell(g, x, 2.02, 0.05, 0.1); } }, 1.0, 2.2, 'candle stand', { depth: 0.6 });
    put(candle, CX + 2.6, CZW + 1.2, { yaw: -0.2, order: 3 });
    put(candle, CX - 6.6, CZW + 1.2, { yaw: 0.2, order: 3 });
    castle.mirrorAt = [CX - 3.5, 2.05, CZW + 0.12];
  });

  // ======================================================================================================================
  // the forest: the deep woods, the cottage, the hill
  // ======================================================================================================================
  const [HX, HZ] = AREA.house, HW = 5.4, HD = 4.2, HH = 2.7;
  const house = { x: HX, z: HZ, w: HW, d: HD, h: HH };
  stage.build('forest', () => {
    EDGE = 0.05;
    // -- the cottage: a solid folded house (four walls and a hip roof, closed), a chimney stack against its side --------
    const DOOR = { x0: HW / 2 - 0.5, x1: HW / 2 + 0.5, y1: 1.75 }, WIN = [{ x0: 0.55, x1: 1.65, y0: 1.05, y1: 1.95 }, { x0: HW - 1.65, x1: HW - 0.55, y0: 1.05, y1: 1.95 }];
    house.door = DOOR; house.win = WIN;
    const arch = (x0, x1, y0, y1) => { const out = [[x0, y0], [x1, y0], [x1, y1 - (x1 - x0) / 2]]; for (let k = 1; k < 12; k++) { const a = k / 12 * Math.PI; out.push([(x0 + x1) / 2 + Math.cos(a) * (x1 - x0) / 2, y1 - (x1 - x0) / 2 + Math.sin(a) * (x1 - x0) / 2]); } out.push([x0, y1 - (x1 - x0) / 2]); return out; };
    const wallPaint = (front) => (P) => {
      const { box: b } = P; P.gradient('#e8d6ae', C.wallC, 0);
      P.draw((g) => {
        g.fillStyle = C.timber; g.fillRect(b.x0, b.y0, b.w, 0.14); g.fillRect(b.x0, b.y1 - 0.16, b.w, 0.16); g.fillRect(b.x0, b.y0, 0.16, b.h); g.fillRect(b.x1 - 0.16, b.y0, 0.16, b.h);
        g.fillStyle = P2.rgba('#a88a5a', 0.4); for (let k = 0; k < 40; k++) { g.beginPath(); g.ellipse(b.x0 + R() * b.w, b.y0 + R() * b.h, 0.12, 0.06, 0, 0, 7); g.fill(); }
        if (front) {
          for (const w of WIN) { g.fillStyle = C.timber; g.fillRect(w.x0 - 0.12, w.y0 - 0.12, w.x1 - w.x0 + 0.24, w.y1 - w.y0 + 0.24); g.fillStyle = '#5a8a4a'; g.fillRect(w.x0 - 0.5, w.y0 - 0.1, 0.36, w.y1 - w.y0 + 0.2); g.fillRect(w.x1 + 0.14, w.y0 - 0.1, 0.36, w.y1 - w.y0 + 0.2); g.fillStyle = C.berry; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(w.x0 + 0.1 + k * 0.22, w.y0 - 0.2, 0.1, 0, 7); g.fill(); } }
          g.fillStyle = C.timber; g.beginPath(); const d = DOOR; g.moveTo(d.x0 - 0.12, 0); g.lineTo(d.x0 - 0.12, d.y1 - 0.5); g.arc((d.x0 + d.x1) / 2, d.y1 - 0.5, 0.62, Math.PI, 0, true); g.lineTo(d.x1 + 0.12, 0); g.closePath(); g.fill();
        }
      });
      P.innerShade('#3a2410', { alpha: 0.22, blurPx: 10 });
    };
    const roofPaint = (P) => { const { box: b } = P; P.gradient(C.roofDeep, C.roof, 0); P.draw((g) => { for (let y = b.y0, row = 0; y < b.y1; y += 0.32, row++) for (let x = b.x0 - (row % 2) * 0.22; x < b.x1; x += 0.44) { g.fillStyle = P2.rgba(R() < 0.5 ? '#c86a4a' : C.roofDeep, 0.6); g.beginPath(); g.ellipse(x + 0.22, y + 0.12, 0.2, 0.14, 0, Math.PI, 0); g.fill(); } }); P.innerShade('#2a1008', { alpha: 0.3, blurPx: 8 }); };
    const hp = prismFold(box(-HW / 2, 0, HW / 2, -HD), { h: HH, roof: 'pyramid', roofH: 2.3, paints: { wall: [wallPaint(true), wallPaint(false), wallPaint(false), wallPaint(false)], roof: roofPaint }, holes: { 0: [arch(DOOR.x0, DOOR.x1, 0.02, DOOR.y1), ...WIN.map((w) => [[w.x0, w.y0], [w.x1, w.y0], [w.x1, w.y1], [w.x0, w.y1]])] }, paper: H.paper, ...H.cardOpts(HX, HZ, 1, null, 1.6) });
    house.hinge = H.popup(null, null, { node: hp, height: HH + 2.3, x: HX, z: HZ, yaw: 0, order: 4 });
    // inside the house, a room you glimpse through the door and the windows: a dark back wall with a hearth glow
    const inner = [rect(HW - 0.3, HH - 0.1), (P) => { P.gradient('#2a1c14', '#4a3222', 0); P.draw((g) => { g.fillStyle = P2.rgba('#8a5a2a', 0.5); g.fillRect(-1.6, 0.0, 1.1, 1.0); g.fillStyle = P2.rgba('#e8a050', 0.35); g.beginPath(); g.ellipse(-1.05, 0.35, 0.35, 0.22, 0, 0, 7); g.fill(); }); }];
    house.inner = put(inner, HX, HZ - HD + 0.35, { yaw: 0, order: 5, edge: 0 });
    // the door: a plank card hinged at its left edge (it swings in on "삐걱")
    const doorPiece = [arch(-0.5 + 0.02, 0.5 - 0.02, 0, DOOR.y1 - 0.02).map(([x, y]) => [x + 0.48, y]), (P) => { P.gradient('#7a4a2a', '#9a6238', 0); P.draw((g) => { g.fillStyle = P2.rgba('#5a3418', 0.6); for (const x of [0.25, 0.5, 0.75]) g.fillRect(x - 0.015, 0, 0.03, DOOR.y1); g.fillStyle = C.gold; g.beginPath(); g.arc(0.8, 0.85, 0.05, 0, 7); g.fill(); }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 6 }); }];
    const doorCard = makeCard(doorPiece[0], { paint: doorPiece[1], paper: H.paper, thickness: 0.05, edgeWidth: 0.02, pxPerUnit: 90, seed: 991, folds: [], contact: null, back: 'kraft' });
    house.doorPivot = new THREE.Group(); house.doorPivot.position.set(-HW / 2 + DOOR.x0, 0, 0.03); house.doorPivot.add(doorCard);
    hp.children[0].add(house.doorPivot);
    // the chimney stack: a tall folded box against the right wall, above the eaves (cold: no smoke)
    const ch = prismFold(box(-0.45, 0, 0.45, -0.7), { h: HH + 2.2, roof: 'flat', paints: { wall: (P) => { P.gradient('#9a6a5a', '#b48070', 0); P.draw((g) => { for (let y = 0, row = 0; y < P.box.y1; y += 0.25, row++) for (let x = P.box.x0 - (row % 2) * 0.15; x < P.box.x1; x += 0.3) { g.fillStyle = P2.rgba(R() < 0.5 ? '#c8907a' : '#8a5a4a', 0.55); g.fillRect(x + 0.02, y + 0.02, 0.26, 0.21); } }); P.innerShade('#2a1408', { alpha: 0.25, blurPx: 6 }); }, roof: (P) => P.fill('#3a2418') }, paper: H.paper, ...H.cardOpts(HX + HW / 2 + 0.5, HZ - 1.6, 1, null, 1.4) });
    H.popup(null, null, { node: ch, height: HH + 2.2, x: HX + HW / 2 + 0.47, z: HZ - 1.4, yaw: 0, order: 4.2 });
    // a garden fence, flowers and a path stone or two
    for (const [x, z] of [[HX - 3.6, HZ + 0.6], [HX + 3.8, HZ + 0.9]]) put(K.flowers({ w: 1.6 }), x, z, { sway: 0.4, res: 1.4 });
    for (const [x, z] of [[HX - 4.6, HZ - 1.5], [HX + 4.5, HZ - 3.4]]) put(K.bush({ w: 2.2 }), x, z, { sway: 0.2, res: 1.2 });
    // -- the deep woods (left): dark pines and gnarled trees close round the trail, brambles, an owl on a branch --------
    const woods = [[-22, -6], [-19, -2.5], [-16.5, -7], [-13.5, -3.5], [-11, -7.5], [-8.5, -4], [-6.5, -8], [-20, 2.0], [-9.5, 0.5], [-24, -1], [-18, -10], [-12.5, -11], [-7.5, -11.5]];
    woods.forEach(([x, z], i) => put(i % 3 === 1 ? K.gnarl() : K.pine(), x, z, { sway: 0.08, cross: i % 3 !== 1, res: 0.8 }));
    for (const [x, z] of [[-18.5, 6.2], [-13.5, 2.6], [-10.5, 7.2], [-7.2, 1.8], [-21.5, 4.2], [-15.5, 8.4]]) put(K.bramble(), x, z, { sway: 0.15, res: 1.2 });
    for (const [x, z] of [[-16, 3.5], [-11.8, 4.2], [-8.3, 5.6], [-20.5, 5.8]]) put(K.mushroom(), x, z, { res: 1.6 });
    house.owlTree = [-12.0, -1.0];
    const owlTree = put(K.gnarl({ h: 6.2 }), house.owlTree[0], house.owlTree[1], { sway: 0.05, res: 1.0, yaw: 0.05 });
    // the owl ("부엉부엉") on a branch of the gnarled tree: a small card riding the tree's hinge
    const owl = piece((g, ink) => {
      g.fillStyle = ink('#7a5a3e'); blob(g, [[0, 0.0], [0.32, 0.08], [0.4, 0.45], [0.32, 0.8], [0.36, 1.02], [0.18, 0.9], [0, 0.94], [-0.18, 0.9], [-0.36, 1.02], [-0.32, 0.8], [-0.4, 0.45], [-0.32, 0.08]]);
      g.fillStyle = ink('#c8a878'); blob(g, [[0, 0.1], [0.2, 0.18], [0.22, 0.45], [0, 0.5], [-0.22, 0.45], [-0.2, 0.18]]);
      g.fillStyle = ink('#f2c64a'); D2.ell(g, -0.14, 0.72, 0.12, 0.12); D2.ell(g, 0.14, 0.72, 0.12, 0.12);
      g.fillStyle = ink('#2a1a10', 'print'); D2.ell(g, -0.14, 0.72, 0.055, 0.06); D2.ell(g, 0.14, 0.72, 0.055, 0.06);
      g.fillStyle = ink('#e8a040'); D2.poly(g, [[-0.05, 0.6], [0.05, 0.6], [0, 0.5]]);
      g.fillStyle = ink('#4a3426'); D2.rect(g, -0.6, -0.06, 1.2, 0.09, 0.03);
    }, 1.4, 1.2, 'owl', { depth: 0.6 });
    const owlCard = makeCard(owl[0], { paint: owl[1], paper: H.paper, thickness: 0.04, edgeWidth: 0.02, pxPerUnit: 110, seed: 333, folds: [], contact: null, back: 'kraft' });
    owlCard.position.set(-1.1, 4.35, 0.12); owlTree.pivot.add(owlCard); house.owl = owlCard;
    // -- round the clearing and the hill: oaks, pines further back, bushes, rocks ------------------------------------
    for (const [x, z, kind] of [[-3.5, -7.5, 'oak'], [8.5, -7.5, 'oak'], [-2.0, -12, 'pine'], [6, -12.5, 'pine'], [11, -10, 'pine'], [26, -9, 'pine'], [28.5, -6.5, 'oak'], [12.5, -5.5, 'oak'], [-4.5, 4.5, 'bush'], [9, 5, 'bush'], [14, 6, 'rock'], [21, 5.5, 'bush'], [27, 2, 'pine'], [-1, 7, 'flowers'], [6.5, 7.5, 'flowers'], [16, -10, 'pine'], [21, -11, 'pine']]) {
      const pc = K[kind](); put(pc, x, z, { sway: kind === 'bush' || kind === 'flowers' ? 0.3 : 0.08, cross: kind === 'pine' || kind === 'oak', res: kind === 'flowers' ? 1.3 : 0.85 });
    }
    // the hill (nested sails behind the coffin's place) and the far hills
    H.stack(AREA.hill[0], AREA.hill[1] - 5.5, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k + 1, 20); return { pts, paint, d: k * 1.6, dx: (k % 2 ? 1 : -1) * 1.2 }; }), { yaw: 0, res: 0.6 });
    H.stack(-4, -20, [0, 1, 2, 3].map((k) => { const [pts, paint] = K.hill(k, 60); return { pts, paint, d: k * 2.2, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.5 });
  });

  // ======================================================================================================================
  // the room: inside the cottage
  // ======================================================================================================================
  const [IX] = AREA.room, IZW = -5;
  const room = { beds: [], chairs: [], cups: [] };
  stage.build('room', () => {
    EDGE = 0.035;
    flat(box(IX - 10, IZW, IX + 10, 7), (P) => { const { box: b } = P; P.fill(C.plank); P.draw((g) => { for (let y = b.y0; y < b.y1; y += 0.55) { g.fillStyle = P2.rgba(R() < 0.5 ? C.plankDeep : '#d8a26a', 0.55); g.fillRect(b.x0, y, b.w, 0.5); g.fillStyle = P2.rgba('#6a4020', 0.5); g.fillRect(b.x0, y + 0.5, b.w, 0.04); } }); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 14 }); }, 32, 'room floor');
    flat([[IX - 2.2, -1.5], [IX + 2.2, -1.5], [IX + 2.2, 1.5], [IX - 2.2, 1.5]], (P) => { P.fill('#c8584a'); P.draw((g) => { g.strokeStyle = '#f0d070'; g.lineWidth = 0.1; g.strokeRect(P.box.x0 + 0.25, P.box.y0 + 0.25, P.box.w - 0.5, P.box.h - 0.5); }); }, 40, 'room rug', 0.03);
    const wall = (P) => {
      const { box: b } = P; P.gradient('#e8d6ae', C.plaster, 0);
      P.draw((g) => {
        g.fillStyle = C.timber; for (const x of [-9.8, -5, 0, 5, 9.6]) g.fillRect(x - 0.15, 0, 0.3, b.y1); g.fillRect(b.x0, 5.4, b.w, 0.3); g.fillRect(b.x0, 0, b.w, 0.3);
        // a window (day sky) and shelves with jugs
        const wx = -2.5, wy = 2.6; g.fillStyle = C.timber; g.fillRect(wx - 1.2, wy - 0.15, 2.4, 2.1); const sky = g.createLinearGradient(0, wy, 0, wy + 1.8); sky.addColorStop(0, '#cfe0d0'); sky.addColorStop(1, '#9cc4e4'); g.fillStyle = sky; g.fillRect(wx - 1.05, wy, 2.1, 1.8); g.fillStyle = '#5f8a5a'; g.beginPath(); g.ellipse(wx - 0.4, wy, 0.9, 0.6, 0, Math.PI, 0); g.fill(); g.fillStyle = C.timber; g.fillRect(wx - 0.05, wy, 0.1, 1.8); g.fillRect(wx - 1.05, wy + 0.85, 2.1, 0.1);
        g.fillStyle = '#e8d0a0'; g.fillRect(wx - 1.3, wy + 1.95, 0.4, 0.5); g.fillRect(wx + 0.9, wy + 1.95, 0.4, 0.5);
        g.fillStyle = C.timber; g.fillRect(3.2, 3.6, 3.4, 0.14); for (let k = 0; k < 5; k++) { g.fillStyle = ['#c86a4a', '#5a8ab0', '#e0c04a', '#7a9a5a', '#c86a4a'][k]; g.beginPath(); g.ellipse(3.5 + k * 0.7, 3.95, 0.2, 0.25, 0, 0, 7); g.fill(); }
        // the hearth (left), its fire low and warm
        g.fillStyle = '#9a6a5a'; g.fillRect(-8.6, 0.3, 2.6, 2.6); g.fillStyle = '#3a2418'; g.beginPath(); g.moveTo(-8.1, 0.3); g.lineTo(-8.1, 1.6); g.arc(-7.3, 1.6, 0.8, Math.PI, 0, true); g.lineTo(-6.5, 0.3); g.closePath(); g.fill(); g.fillStyle = '#f0a040'; g.beginPath(); g.ellipse(-7.3, 0.6, 0.5, 0.3, 0, 0, 7); g.fill(); g.fillStyle = '#ffd070'; g.beginPath(); g.ellipse(-7.3, 0.6, 0.25, 0.18, 0, 0, 7); g.fill();
        // seven pegs with seven little hats
        for (let k = 0; k < 7; k++) { g.fillStyle = C.timber; g.fillRect(-1.0 + k * 0.0 + 0, 0, 0, 0); }
      });
      P.innerShade('#3a2410', { alpha: 0.24, blurPx: 16 });
    };
    put([rect(20, 7.2), wall], IX, IZW, { yaw: 0, res: 0.9, order: 1 });
    const side = (door) => (P) => { const { box: b } = P; P.gradient('#e2cea4', C.plaster, 0); P.draw((g) => { g.fillStyle = C.timber; g.fillRect(b.x0, 0, b.w, 0.3); g.fillRect(b.x0, 5.4, b.w, 0.3); if (door) { g.fillStyle = '#7a4a2a'; g.beginPath(); g.moveTo(-0.6, 0.3); g.lineTo(-0.6, 1.6); g.arc(0, 1.6, 0.6, Math.PI, 0, true); g.lineTo(0.6, 0.3); g.closePath(); g.fill(); g.fillStyle = C.gold; g.beginPath(); g.arc(0.35, 1.0, 0.05, 0, 7); g.fill(); } }); P.innerShade('#3a2410', { alpha: 0.26, blurPx: 14 }); };
    put([rect(9, 7.2), side(true)], IX - 10, IZW + 4.5, { yaw: Math.PI / 2, res: 0.8, order: 2 });
    put([rect(9, 7.2), side(false)], IX + 10, IZW + 4.5, { yaw: -Math.PI / 2, res: 0.8, order: 2 });
    // the table of seven: a cloth-covered folded box; plates printed on the cloth, seven cups standing
    const TX = IX - 4.6, TZ = -0.6, TW = 4.2, TD = 1.5, TH = 0.62;
    room.table = [TX, TZ, TW, TD, TH];
    const cloth = (P) => { P.gradient('#e8e0d0', '#fbf6ea', 0); P.draw((g) => { g.fillStyle = P2.rgba('#c8463a', 0.7); for (let x = P.box.x0; x < P.box.x1; x += 0.3) g.fillRect(x, P.box.y0, 0.15, P.box.h); for (let y = P.box.y0; y < P.box.y1; y += 0.3) { g.fillStyle = P2.rgba('#c8463a', 0.35); g.fillRect(P.box.x0, y, P.box.w, 0.15); } }); P.innerShade('#3a2410', { alpha: 0.18, blurPx: 6 }); };
    const top = (P) => { cloth(P); P.draw((g) => { for (let k = 0; k < 7; k++) { const x = -TW / 2 + 0.35 + k * (TW - 0.7) / 6, y = k % 2 ? -0.4 : -1.05; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, 0.22, 0.16, 0, 0, 7); g.fill(); g.fillStyle = '#e8d8c0'; g.beginPath(); g.ellipse(x, y, 0.14, 0.1, 0, 0, 7); g.fill(); } }); };
    const tb = prismFold(box(-TW / 2, 0, TW / 2, -TD), { h: TH, roof: 'flat', paints: { wall: cloth, roof: top }, paper: H.paper, ...H.cardOpts(TX, TZ, 1, null, 2.0) });
    H.popup(null, null, { node: tb, height: TH, x: TX, z: TZ + TD / 2, yaw: 0, order: 3 });
    const cupPc = piece((g, ink) => { g.fillStyle = ink('#5a8ab0'); D2.rect(g, -0.08, 0, 0.16, 0.18, 0.03); g.fillStyle = ink('#3a6a90'); D2.ell(g, 0.11, 0.1, 0.04, 0.05); }, 0.3, 0.22, 'cup', { depth: 0.4 });
    for (let k = 0; k < 7; k++) { const x = TX - TW / 2 + 0.35 + k * (TW - 0.7) / 6 + 0.25, z = TZ + TD / 2 - (k % 2 ? 0.4 : 1.05) - 0.05; room.cups.push(put(cupPc, x, z, { yaw: 0, res: 3, order: 3.5, edge: 0.01 })); }
    // the hinges stand on the page: lift the cups onto the cloth
    for (const h of room.cups) h.group.position.y += TH + 0.01;
    // seven little chairs round the table (front and back rows)
    const chairPc = piece((g, ink) => { g.fillStyle = ink(C.timber); D2.rect(g, -0.25, 0, 0.07, 0.95, 0.02); D2.rect(g, 0.18, 0, 0.07, 0.95, 0.02); D2.rect(g, -0.27, 0.38, 0.54, 0.09, 0.02); D2.rect(g, -0.25, 0.7, 0.5, 0.2, 0.05); g.fillStyle = ink('#c86a4a', 'print'); D2.ell(g, 0, 0.8, 0.07, 0.06); }, 0.7, 1.0, 'little chair', { depth: 0.6 });
    for (let k = 0; k < 7; k++) { const back = k % 2 === 1, x = TX - TW / 2 + 0.4 + k * (TW - 0.8) / 6, z = back ? TZ - TD / 2 - 0.35 : TZ + TD / 2 + 0.35; room.chairs.push([x, z]); put(chairPc, x, z, { yaw: back ? 0 : Math.PI, cross: 'half', res: 2.2, order: back ? 2.5 : 3.8 }); }
    // seven little beds in a row (right), each a folded box with a quilt and a headboard
    const BW = 1.0, BL = 1.75, BH = 0.42;
    for (let k = 0; k < 7; k++) {
      const x = IX + 0.6 + k * 1.3, z = -1.2, col = C.quilt[k];
      const quilt = (P) => { P.gradient(P2.shade(col, -0.08), P2.shade(col, 0.06), 0); P.draw((g) => { g.fillStyle = P2.rgba('#fbf3dc', 0.55); for (let y = P.box.y0 + 0.2; y < P.box.y1; y += 0.35) for (let xx = P.box.x0 + (Math.round(y * 3) % 2) * 0.17; xx < P.box.x1; xx += 0.34) g.fillRect(xx, y, 0.06, 0.06); }); P.innerShade('#2a1408', { alpha: 0.2, blurPx: 5 }); };
      const topP = (P) => { quilt(P); P.draw((g) => { g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(0, -0.28, 0.36, 0.2, 0, 0, 7); g.fill(); }); };
      const bed = prismFold(box(-BW / 2, 0, BW / 2, -BL), { h: BH, roof: 'flat', paints: { wall: quilt, roof: topP }, paper: H.paper, ...H.cardOpts(x, z, 1, null, 1.8) });
      H.popup(null, null, { node: bed, height: BH, x, z: z + BL / 2, yaw: 0, order: 3 });
      const head = piece((g, ink) => { g.fillStyle = ink(C.timber); blob(g, [[-0.55, 0], [-0.55, 0.85], [-0.3, 1.05], [0, 1.12], [0.3, 1.05], [0.55, 0.85], [0.55, 0]]); g.fillStyle = ink(col); D2.ell(g, 0, 0.78, 0.16, 0.16); }, 1.2, 1.2, 'headboard', { depth: 0.6 });
      put(head, x, z - BL / 2 - 0.04, { yaw: 0, res: 1.8, order: 2.6 });
      room.beds.push({ x, z, top: BH, len: BL, w: BW, col });
    }
  });
  // the big bed (rises on "짠!"): beside the seven little ones
  stage.build('bigbed', () => {
    EDGE = 0.035;
    const x = AREA.room[0] + 5.0, z = 2.6, BW = 2.4, BL = 2.6, BH = 0.6;
    const quilt = (P) => { P.gradient('#e8a0b0', '#f6c4cc', 0); P.draw((g) => { g.fillStyle = P2.rgba('#ffffff', 0.6); for (let y = P.box.y0 + 0.2; y < P.box.y1; y += 0.4) for (let xx = P.box.x0 + 0.2; xx < P.box.x1; xx += 0.4) { g.beginPath(); g.arc(xx, y, 0.07, 0, 7); g.fill(); } }); P.innerShade('#2a1408', { alpha: 0.2, blurPx: 6 }); };
    const topP = (P) => { quilt(P); P.draw((g) => { g.fillStyle = '#fbf6ea'; g.beginPath(); g.ellipse(-0.5, -0.4, 0.45, 0.25, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(0.5, -0.4, 0.45, 0.25, 0, 0, 7); g.fill(); }); };
    const bed = prismFold(box(-BW / 2, 0, BW / 2, -BL), { h: BH, roof: 'flat', paints: { wall: quilt, roof: topP }, paper: H.paper, ...H.cardOpts(x, z, 1, null, 1.5) });
    H.popup(null, null, { node: bed, height: BH, x, z: z + BL / 2, yaw: 0, order: 3 });
    const head = piece((g, ink) => { g.fillStyle = ink(C.timber); blob(g, [[-1.3, 0], [-1.3, 1.3], [-0.7, 1.6], [0, 1.75], [0.7, 1.6], [1.3, 1.3], [1.3, 0]]); g.fillStyle = ink('#e8a0b0'); for (const xx of [-0.6, 0, 0.6]) D2.ell(g, xx, 1.15, 0.16, 0.16); }, 2.8, 1.9, 'big headboard', { depth: 0.6 });
    put(head, x, z - BL / 2 - 0.05, { yaw: 0, res: 1.5, order: 2.6 });
    room.bigbed = { x, z, top: BH, len: BL, w: BW };
  });
  // the glass coffin on the hill: a low box with a satin top, and a glass case (frames with the panes cut out) whose lid opens
  const coffin = {};
  stage.build('coffin', () => {
    EDGE = 0.03;
    const [x, z] = [AREA.hill[0], AREA.hill[1] + 0.6], CW = 2.7, CD = 1.1, CH = 0.4;
    const base = prismFold(box(-CW / 2, 0, CW / 2, -CD), { h: CH, roof: 'flat', paints: { wall: (P) => { P.gradient('#b08a3a', '#d8b04a', 0); P.innerShade('#3a2408', { alpha: 0.25, blurPx: 6 }); }, roof: (P) => { P.fill('#f6f0e4'); P.draw((g) => { g.fillStyle = '#e8d8f0'; g.beginPath(); g.ellipse(-0.95, -0.55, 0.3, 0.25, 0, 0, 7); g.fill(); }); } }, paper: H.paper, ...H.cardOpts(x, z, 1, null, 1.8) });
    H.popup(null, null, { node: base, height: CH, x, z: z + CD / 2, yaw: 0, order: 3 });
    const frame = (w, h) => [rect(w, h), (P) => { P.fill('#e2b84a'); P.innerShade('#3a2408', { alpha: 0.2, blurPx: 4 }); }];
    const pane = (w, h) => [[0.08 - w / 2, 0.08], [w / 2 - 0.08, 0.08], [w / 2 - 0.08, h - 0.08], [0.08 - w / 2, h - 0.08]];
    const glassH = 0.55;
    const front = makeCard(rect(CW, glassH), { paint: frame(CW, glassH)[1], holes: [pane(CW, glassH)], paper: H.paper, thickness: 0.03, edgeWidth: 0.01, pxPerUnit: 70, seed: 501, folds: [], contact: null, back: 'mirror' });
    const back = front.clone(); const sideL = makeCard(rect(CD, glassH), { paint: frame(CD, glassH)[1], holes: [pane(CD, glassH)], paper: H.paper, thickness: 0.03, edgeWidth: 0.01, pxPerUnit: 70, seed: 503, folds: [], contact: null, back: 'mirror' }); const sideR = sideL.clone();
    const lid = makeCard(rect(CW, CD), { paint: frame(CW, CD)[1], holes: [pane(CW, CD)], paper: H.paper, thickness: 0.03, edgeWidth: 0.01, pxPerUnit: 70, seed: 505, folds: [], contact: null, back: 'mirror' });
    const caseG = new THREE.Group(); caseG.position.set(x, CH + 0.02, z + 0.02);
    front.position.set(0, 0, 0); back.position.set(0, 0, -CD); sideL.position.set(-CW / 2, 0, -CD / 2); sideL.rotation.y = Math.PI / 2; sideR.position.set(CW / 2, 0, -CD / 2); sideR.rotation.y = -Math.PI / 2;
    const lidP = new THREE.Group(); lidP.position.set(0, glassH, -CD); lid.rotation.x = -Math.PI / 2; lid.position.set(0, 0, 0); lidP.add(lid);
    caseG.add(front, back, sideL, sideR, lidP); caseG.visible = false; H.scene.add(caseG);
    for (const m of [front, back, sideL, sideR, lid]) { m.castShadow = false; }
    coffin.case = caseG; coffin.lid = lidP; coffin.at = [x, CH, z - CD / 2 + 0.02]; coffin.w = CW;
  });

  return { C, K, AREA, castle, house, room, coffin, put };
}
