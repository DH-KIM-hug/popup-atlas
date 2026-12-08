// 미녀와 야수 / the world: one printed page, three places on it, each a set that rises and folds on the kit's hinges.
//   cottage  the poor family's small house in the late-autumn country (R01, R02, R05, R09): a solid folded cottage
//            (four walls, thatched roof, chimney), a picket fence, a few trees, the far hills
//   forest   the snowy wood between (R03): snow-capped pines, drifts and rocks; the father rides through it
//   garden   the beast's palace garden in snow (R03 end, R04, R06, R10, R11): the palace (a folded block, two round
//            towers with cone roofs, a big door that swings open), hedges, topiary, two rose bushes, the spring
//   hall     inside the palace (R03 supper, R06-R08): a room on the page (floor, walls), the long table, chairs, and
//            belle's corner (bed, books, the magic mirror, a small table)
// Every piece is drawn here; nothing is carried over from the kit's examples.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, boxFold, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2 } from '../../lib/actor.js';

export const C = {
  ground: '#e6dcc0', meadow: '#c9bd7a', meadowDeep: '#a9a462', meadowPale: '#ddd3a0', path: '#ece0c0',
  snow: '#eef0f2', snowDeep: '#d3dbe6', snowShade: '#b9c4d8', ice: '#a9c6dc', water: '#7fb0cf', waterDeep: '#5d8fb3',
  pine: '#3f6b55', pineDeep: '#2f5444', pineLit: '#56826a', leafGold: '#e0a03c', leafRust: '#c96a34', leafGreen: '#8a9a4c', olive: '#7c8f46',
  bark: '#7c583e', barkLit: '#987352', straw: '#d9aa52', strawDeep: '#b98a3c', plaster: '#f3e6cc', timber: '#7a5236', door: '#8a5a36',
  stone: '#d8d2dc', stoneDeep: '#b3abbd', slate: '#5d6c9a', slateDeep: '#4a5784', gold: '#e8bf4a', lamp: '#ffd27a',
  hedge: '#3f6a4a', hedgeDeep: '#2e5238', rose: '#d8344a', roseDeep: '#a82236', roseLit: '#f06a78',
  wall: '#e9d8bc', wallDeep: '#d4bf9c', paper2: '#c9a87a', wine: '#8c2f3a', wood: '#a0683e', woodDeep: '#7c4c2c', cloth: '#fbf3e4', night: '#33406e',
  coral: '#e26c5c', cream: '#fbf3dc', lavender: '#8c7cb8', ink: '#3a2412', hillA: '#c9b97e', hillB: '#b4a879', hillC: '#a39f88',
};
export const COT = [-30, 0], GARDEN = [30, 0], HALL = [0, -46];
export const FLOOR_Y = 0.05;            // the hall's floor card (what the cast stands on inside)

export function buildWorld(H, stage) {
  const R = P2.rng(5151), rr = (a, b) => a + R() * (b - a), pick = (a) => a[Math.floor(R() * a.length)];
  let EDGE = 0.05;
  const piece = (draw, w, h, name, { depth = 1, soft = 0.24, shade = '#3a2a1a', gap = '#3a3a2a', lip = 0.6, lipColor = '#f4ecd0' } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(150, Math.max(30, 280 / Math.max(w, h))), simplify: 0.8, finish: false, layer: { depth, lip, lipColor }, name });
    return [pts, (P) => { P.fill(gap); base(P); P.innerShade(shade, { alpha: soft, blurPx: 8 }); }];
  };
  const put = ([pts, paint], x, z, o = {}) => H.popup(pts, paint, { x, z, sway: 0.3, edge: EDGE, ...o });

  // ---- pieces ---------------------------------------------------------------------------------------------------------
  const K = {
    // a round country tree in autumn: a trunk, a lobed crown in gold and rust, big countable leaves
    tree({ h = rr(5.5, 7), w = rr(4.2, 5.2), cols = [C.leafGold, C.leafRust, C.leafGreen] } = {}) {
      const L = Array.from({ length: 22 }, () => ({ a: R() * 6.28, d: Math.sqrt(R()) * 0.42, c: pick(cols), r: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); ribbon(g, [[0, -0.1], [0.1, h * 0.35], [-0.05, h * 0.6]], 0.55, 0.32);
        ribbon(g, [[0, h * 0.45], [w * 0.2, h * 0.62]], 0.24, 0.14); ribbon(g, [[0, h * 0.5], [-w * 0.18, h * 0.66]], 0.22, 0.12);
        g.fillStyle = ink(P2.shade(cols[0], -0.1)); blob(g, [[-w / 2, h * 0.66], [-w * 0.42, h * 0.86], [-w * 0.2, h], [w * 0.1, h * 1.02], [w * 0.38, h * 0.9], [w / 2, h * 0.7], [w * 0.3, h * 0.52], [0, h * 0.5], [-w * 0.3, h * 0.52]]);
        for (const l of L) { g.fillStyle = ink(l.c); P2.fillLeaf(g, Math.cos(l.a) * w * l.d, h * 0.76 + Math.sin(l.a) * h * 0.2 * l.d * 2.2, w * 0.15, l.r, 0.42); }
      }, w + 0.8, h * 1.06 + 0.3, 'autumn tree', { depth: 0.9 });
    },
    bush({ w = rr(2.4, 3.2), col = pick([C.olive, C.leafGreen, '#9a8a44']), berry = C.coral } = {}) {
      const h = w * 0.6;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 6, depth: 0.16 }), R), (P) => {
        const { box, r } = P;
        P.gradient(P2.shade(col, -0.12), P2.shade(col, 0.05), 0);
        P.layer((g) => { for (let i = 0; i < 20; i++) P2.fillLeaf(g, box.x0 + r() * box.w, box.y0 + (0.2 + r() * 0.75) * box.h, w * 0.13, r() * 6.28, 0.36); }, P2.shade(col, 0.16), { depth: 0.8 });
        if (berry) P.layer((g) => { for (let i = 0; i < 7; i++) D2.ell(g, box.x0 + (0.15 + r() * 0.7) * box.w, box.y0 + (0.3 + r() * 0.5) * box.h, w * 0.035, w * 0.035); }, berry, { depth: 0.6 });
        P.innerShade('#3a2a10', { alpha: 0.28, blurPx: 9 });
      }];
    },
    tuft({ w = 2.0, h = 1.3, cols = [C.straw, C.meadowDeep, C.strawDeep] } = {}) {
      const B = Array.from({ length: 7 }, (_, i) => ({ x: (i / 6 - 0.5) * w * 0.5, L: h * rr(0.6, 1), b: (i / 6 - 0.5) * w * 0.6 + rr(-0.15, 0.15), c: cols[i % cols.length] }));
      return piece((g, ink) => { for (const b of B) { g.fillStyle = ink(b.c); ribbon(g, [[b.x, -0.05], [b.x + b.b * 0.3, b.L * 0.5], [b.x + b.b, b.L]], (u) => 0.3 * (1 - 0.8 * u)); } g.fillStyle = ink(C.meadowDeep); D2.ell(g, 0, 0.06, w * 0.32, 0.2); }, w * 1.5 + 0.8, h * 1.1 + 0.3, 'tuft', { depth: 0.55 });
    },
    flowers({ w = rr(1.8, 2.4), petal = pick([C.cream, C.coral, C.lavender]) } = {}) {
      const F = Array.from({ length: 5 }, () => ({ x: rr(-0.4, 0.4) * w, y: rr(0.45, 0.95), r: rr(0.18, 0.24), t: R() * 6.28 }));
      return piece((g, ink) => {
        g.fillStyle = ink(C.olive); blob(g, [[-w * 0.5, 0], [-w * 0.4, 0.4], [0, 0.6], [w * 0.4, 0.42], [w * 0.5, 0]]);
        for (const f of F) { g.fillStyle = ink(C.olive); ribbon(g, [[f.x * 0.7, 0.2], [f.x, f.y]], 0.12, 0.1); }
        for (const f of F) { g.fillStyle = ink(petal); for (let k = 0; k < 7; k++) P2.fillLeaf(g, f.x, f.y, f.r, f.t + k * 0.9, 0.38); g.fillStyle = ink(C.gold); D2.ell(g, f.x, f.y, f.r * 0.36, f.r * 0.36); }
      }, w + 1, 1.5, 'flowers', { depth: 0.7 });
    },
    rock({ w = rr(1.2, 2.2), col = pick([C.stone, C.stoneDeep, '#c9b8a0']), snow = false } = {}) {
      const h = w * 0.55;
      return [P2.roughen(P2.shape.mound(R, { w, h, lobes: 4, depth: 0.1 }), R), (P) => {
        const { box } = P;
        P.gradient(P2.shade(col, -0.14), P2.shade(col, 0.08), 0.4);
        P.layer([[box.x0 + box.w * 0.1, box.y0 + box.h * 0.2], [box.x0 + box.w * 0.32, box.y0 + box.h * 0.85], [box.x0 + box.w * 0.55, box.y0 + box.h * 0.95], [box.x0 + box.w * 0.45, box.y0 + box.h * 0.3]], P2.shade(col, 0.15), { depth: 0.7 });
        if (snow) P.layer((g) => blob(g, [[box.x0 + box.w * 0.12, box.y0 + box.h * 0.7], [box.x0 + box.w * 0.4, box.y1 + 0.05], [box.x0 + box.w * 0.8, box.y0 + box.h * 0.85], [box.x0 + box.w * 0.6, box.y0 + box.h * 0.7]]), C.snow, { depth: 0.7 });
        P.innerShade('#2a2440', { alpha: 0.3, blurPx: 8 });
      }];
    },
    // a snowy pine: three tiers, each with a white cap; crossed (it is round)
    pine({ h = rr(5, 7.5) } = {}) {
      const w = h * 0.52;
      return piece((g, ink) => {
        g.fillStyle = ink(C.bark); D2.rect(g, -0.22, -0.1, 0.44, h * 0.25);
        for (let k = 0; k < 3; k++) {
          const y0 = h * (0.16 + k * 0.25), ww = w * (1 - k * 0.26) / 2, top = y0 + h * 0.36;
          g.fillStyle = ink(k % 2 ? C.pine : C.pineDeep); blob(g, [[-ww, y0], [-ww * 0.3, y0 + 0.12], [0, top], [ww * 0.3, y0 + 0.12], [ww, y0], [0, y0 - 0.15]], 0.4);
          g.fillStyle = ink(C.snow); blob(g, [[-ww * 0.55, y0 + (top - y0) * 0.42], [0, top + 0.05], [ww * 0.55, y0 + (top - y0) * 0.42], [ww * 0.2, y0 + (top - y0) * 0.5], [0, y0 + (top - y0) * 0.4], [-ww * 0.2, y0 + (top - y0) * 0.5]], 0.5);
        }
      }, w + 0.6, h * 1.04 + 0.3, 'snowy pine', { depth: 0.9, gap: '#24402f' });
    },
    drift({ w = rr(2.6, 4.2) } = {}) {
      const h = w * 0.32;
      return [P2.shape.mound(R, { w, h, lobes: 3, depth: 0.08 }), (P) => { P.gradient(C.snowShade, C.snow, 0.5); P.layer((g) => { const { box } = P; blob(g, [[box.x0 + box.w * 0.2, box.y0 + box.h * 0.5], [box.x0 + box.w * 0.5, box.y1], [box.x0 + box.w * 0.85, box.y0 + box.h * 0.55], [box.x0 + box.w * 0.5, box.y0 + box.h * 0.6]]); }, '#ffffff', { depth: 0.5 }); P.innerShade('#4a5a8a', { alpha: 0.22, blurPx: 10 }); }];
    },
    hedge({ w = 5, h = 1.6 } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.hedgeDeep); blob(g, [[-w / 2, 0], [-w / 2, h * 0.85], [-w * 0.3, h], [0, h * 1.02], [w * 0.3, h], [w / 2, h * 0.85], [w / 2, 0]], 0.5);
        g.fillStyle = ink(C.hedge); for (let i = 0; i < 12; i++) P2.fillLeaf(g, (i / 11 - 0.5) * w * 0.9, h * rr(0.3, 0.8), 0.5, R() * 6.28, 0.4);
        g.fillStyle = ink(C.snow); blob(g, [[-w / 2 + 0.05, h * 0.86], [-w * 0.3, h * 1.04], [0, h * 1.06], [w * 0.3, h * 1.04], [w / 2 - 0.05, h * 0.86], [w * 0.2, h * 0.9], [0, h * 0.84], [-w * 0.2, h * 0.9]], 0.5);
      }, w + 0.5, h * 1.1 + 0.2, 'hedge', { depth: 0.8, gap: '#1e3624' });
    },
    topiary({ h = rr(2.6, 3.4) } = {}) {
      return piece((g, ink) => {
        g.fillStyle = ink(C.timber); D2.rect(g, -0.12, -0.05, 0.24, h * 0.3);
        g.fillStyle = ink(C.hedgeDeep); blob(g, [[-h * 0.24, h * 0.24], [0, h], [h * 0.24, h * 0.24], [0, h * 0.18]], 0.6);
        g.fillStyle = ink(C.snow); blob(g, [[-h * 0.1, h * 0.72], [0, h * 1.01], [h * 0.1, h * 0.72], [0, h * 0.78]], 0.6);
      }, h * 0.6, h * 1.05 + 0.1, 'topiary', { depth: 0.8 });
    },
    // a rose bush: a round dark mound with leaves (the roses are their own cards: they bloom when the tale says so)
    roseBush({ w = 2.4 } = {}) {
      const h = w * 0.78;
      return piece((g, ink) => {
        g.fillStyle = ink(C.hedgeDeep); blob(g, [[-w / 2, 0], [-w * 0.48, h * 0.55], [-w * 0.25, h * 0.92], [0, h], [w * 0.28, h * 0.92], [w * 0.48, h * 0.55], [w / 2, 0]], 0.7);
        g.fillStyle = ink(C.hedge); for (let i = 0; i < 16; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 0.4; P2.fillLeaf(g, Math.cos(a) * w * d, h * 0.5 + Math.sin(a) * h * d, w * 0.14, R() * 6.28, 0.42); }
        g.fillStyle = ink(C.snow); blob(g, [[-w * 0.3, h * 0.86], [0, h * 1.02], [w * 0.3, h * 0.86], [0, h * 0.9]], 0.6);
      }, w + 0.4, h * 1.04 + 0.2, 'rose bush', { depth: 0.8, gap: '#1e3624' });
    },
    hill(k, w = 46) { const col = [C.hillC, C.hillB, C.hillA][k]; return [P2.shape.hill(R, { w: w - k * 5, h: 7 - k * 1.6, bumps: 2 + k }), (P) => { P.gradient(P2.shade(col, -0.06), P2.shade(col, 0.08), 0); P.marks('tick', { color: P2.shade(col, -0.25), alpha: 0.3, size: 0.045, density: 0.5, angle: 1.3, width: 1.4 }); P.innerShade('#4a3418', { alpha: 0.2, blurPx: 10 }); }]; },
    snowHill(k, w = 40) { const col = [C.snowShade, C.snowDeep, C.snow][k]; return [P2.shape.hill(R, { w: w - k * 5, h: 7.5 - k * 1.6, bumps: 2 + k }), (P) => { P.gradient(P2.shade(col, -0.05), P2.shade(col, 0.04), 0); P.layer((g) => { const { box, r } = P; for (let i = 0; i < 14; i++) { const x = box.x0 + r() * box.w, y = box.y0 + (0.15 + r() * 0.45) * box.h; blob(g, [[x - 0.6, y], [x, y + 1.6], [x + 0.6, y]], 0.4); } }, C.pineDeep, { depth: 0.5 }); P.innerShade('#4a5a8a', { alpha: 0.2, blurPx: 10 }); }]; },
  };

  // ---- the page: meadow on the left, snow from the wood on, a dark boarded floor round the hall ----------------------
  H.printGround(({ g, ppu, X, Z, rnd, washes, torn, drifts }) => {
    washes([C.meadow, C.meadowDeep, C.meadowPale, C.meadow]);
    // the snow: a torn sheet over everything right of the wood's edge
    const edge = []; for (let z = 30; z >= -66; z -= 2) edge.push([-15 + Math.sin(z * 0.37) * 1.6 + Math.sin(z * 0.11) * 2.2, z]);
    torn([[70, 30], ...edge, [70, -66]], P2.rgba(C.snow, 1), 'rgba(255,255,255,0.9)');
    for (let k = 0; k < 900; k++) { const x = -14 + rnd() * 84, z = -66 + rnd() * 96, r = (0.4 + rnd() * 1.4) * ppu; const gr = g.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), r); gr.addColorStop(0, P2.rgba(C.snowDeep, 0.35)); gr.addColorStop(1, P2.rgba(C.snowDeep, 0)); g.fillStyle = gr; g.fillRect(X(x) - r, Z(z) - r, 2 * r, 2 * r); }
    // the path from the cottage door and the track through the wood to the palace
    torn([[-31.4, -1.5], [-28.6, -1.5], [-27.6, 8], [-32.4, 8]], P2.rgba(C.path, 0.95));
    torn([[-29, 3.6], [-15, 2.6], [0, 2.4], [16, 2.8], [28, 3.2], [28, 5.4], [16, 5.0], [0, 4.6], [-15, 4.8], [-29, 5.8]], P2.rgba('#e2e6ee', 0.9), 'rgba(255,255,255,0.8)');
    // the floor round the hall (the room's own floor card lies on it)
    torn([[-15, -36], [15, -36], [15, -58], [-15, -58]], P2.rgba('#8a6a52', 1), 'rgba(240,220,190,0.6)');
    drifts((x, y) => { const n = 3 + Math.floor(rnd() * 3); for (let q = 0; q < n; q++) { g.strokeStyle = P2.rgba(rnd() < 0.5 ? C.strawDeep : C.olive, 0.6); g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); const dx = (rnd() - 0.5) * 8; g.moveTo(x + dx * 0.4, y); g.lineTo(x + dx, y - 5 - rnd() * 6); g.stroke(); } }, { n: 7000, inside: 0.5, outside: 0.02 });
  }, { ppu: 18, seed: 31 });

  // ---- a solid folded house: boxFold (front, gables, roof) + its back wall, so it is closed all round ------------------
  const house = (x, z, { w, d, wallH, roofH, overhang = 0.3, front, gable, roof, back, holes = {}, yaw = 0, res = 1, chimney = null, extra = null }) => {
    const o = H.cardOpts(x, z, 1, null, res);
    const node = boxFold({ w, d, wallH, roofH, overhang, paper: H.paper, seed: o.seed, edgeWidth: EDGE, paints: { front, gable, roof }, holes, print: { pxPerUnit: o.pxPerUnit * 1.2, effects: 1 } });
    const backWall = makeCard(P2.shape.rect(w, wallH), { paper: H.paper, seed: o.seed + 11, thickness: 0.08, edgeWidth: EDGE, pxPerUnit: o.pxPerUnit * 0.8, effects: 1, paint: back || front, folds: ['bottom', 'left', 'right'], back: 'kraft' });
    backWall.rotation.y = Math.PI; backWall.position.z = -d + 0.04; node.add(backWall);
    if (chimney) { const ch = prismFold([[-0.4, 0], [0.4, 0], [0.4, -0.6], [-0.4, -0.6]], { h: chimney.h, roof: 'flat', paper: H.paper, seed: o.seed + 21, edgeWidth: EDGE, paints: { wall: chimney.paint, roof: chimney.top }, print: { pxPerUnit: o.pxPerUnit, effects: 1 } }); ch.position.set(chimney.x, -0.3, 0.1); node.userData.ridge.add(ch); node.userData.chimney = ch; }
    if (extra) extra(node);
    const f0 = node.userData.follow;
    node.userData.follow = (p) => { f0(p); backWall.visible = p > 0.97; if (node.userData.chimney) node.userData.chimney.userData.follow(Math.min(1, Math.max(0, (p - 0.7) / 0.3))); };
    return H.popup(null, null, { node, height: wallH + roofH, x, z, yaw, sway: 0 });
  };

  // ---- the cottage (R01 R02 R05 R09) -------------------------------------------------------------------------------
  const spots = {};
  stage.build('cottage', () => {
    EDGE = 0.05;
    const [cx, cz] = COT;
    const plaster = (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(C.plaster, -0.06), P2.shade(C.plaster, 0.03), 0.3);
      P.layer((g) => { for (const x of [0.04, 0.96]) D2.rect(g, box.x0 + box.w * x - 0.16, box.y0, 0.32, box.h); D2.rect(g, box.x0, box.y0 + box.h * 0.94 - 0.14, box.w, 0.28); D2.rect(g, box.x0, box.y0 + 0.02, box.w, 0.26); }, C.timber, { depth: 0.7 });
      P.layer((g) => { blob(g, [[box.x0 + box.w * 0.7, box.y0 + box.h * 0.55], [box.x0 + box.w * 0.82, box.y0 + box.h * 0.62], [box.x0 + box.w * 0.8, box.y0 + box.h * 0.45], [box.x0 + box.w * 0.72, box.y0 + box.h * 0.42]]); }, P2.shade(C.plaster, -0.14), { depth: 0.5 });   // a patch where the wind gets in
      P.marks('dab', { color: P2.shade(C.plaster, -0.12), alpha: 0.4, size: 0.12, density: 0.2 });
      P.innerShade('#5a3a1a', { alpha: 0.22, blurPx: 10 });
    };
    const front = (P) => {
      plaster(P); const { box } = P, mx = box.x0 + box.w / 2;
      P.layer((g) => { D2.rect(g, mx - 0.62, box.y0 + 0.02, 1.24, 2.15, 0.5); }, C.door, { depth: 0.9 });
      P.layer((g) => { for (const dx of [-0.3, 0, 0.3]) D2.rect(g, mx + dx - 0.02, box.y0 + 0.1, 0.04, 1.9); D2.ell(g, mx + 0.4, box.y0 + 1.0, 0.07, 0.07); }, P2.shade(C.door, -0.2), { depth: 0.4 });
      for (const sx of [-1, 1]) {
        const wx = mx + sx * box.w * 0.3;
        P.layer((g) => D2.rect(g, wx - 0.5, box.y0 + 1.25, 1.0, 1.05, 0.08), C.timber, { depth: 0.8 });
        P.layer((g) => { D2.rect(g, wx - 0.4, box.y0 + 1.33, 0.36, 0.42, 0.04); D2.rect(g, wx + 0.04, box.y0 + 1.33, 0.36, 0.42, 0.04); D2.rect(g, wx - 0.4, box.y0 + 1.8, 0.36, 0.42, 0.04); D2.rect(g, wx + 0.04, box.y0 + 1.8, 0.36, 0.42, 0.04); }, '#f2d27a', { depth: 0.5 });   // warm panes
        P.layer((g) => { D2.rect(g, wx - 0.86, box.y0 + 1.22, 0.32, 1.12, 0.04); D2.rect(g, wx + 0.54, box.y0 + 1.22, 0.32, 1.12, 0.04); }, '#6f8b52', { depth: 0.7 });   // shutters
      }
    };
    const gable = (P) => { plaster(P); const { box } = P; P.layer((g) => { D2.rect(g, box.x0 + box.w * 0.5 - 0.4, box.y0 + 1.3, 0.8, 0.9, 0.06); }, C.timber, { depth: 0.8 }); P.layer((g) => D2.rect(g, box.x0 + box.w * 0.5 - 0.3, box.y0 + 1.38, 0.6, 0.74, 0.04), '#f2d27a', { depth: 0.5 }); };
    const thatch = (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(C.straw, -0.1), P2.shade(C.straw, 0.06), 0);
      for (let k = 0; k < 6; k++) P.layer((g) => { const y = box.y0 + box.h * (k / 6); for (let i = 0; i < 14; i++) D2.ell(g, box.x0 + (i + (k % 2) * 0.5) / 13.5 * box.w, y + 0.12, box.w / 24, 0.32); }, k % 2 ? C.straw : P2.shade(C.straw, -0.08), { depth: 0.6 });
      P.marks('tick', { color: C.strawDeep, alpha: 0.5, size: 0.08, density: 0.6, angle: 1.5, width: 1.4 });
      P.innerShade('#5a3a10', { alpha: 0.25, blurPx: 10 });
    };
    const brick = (P) => { P.gradient('#b9794f', '#c98a5c', 0); P.marks('dash', { color: '#8a5236', alpha: 0.6, size: 0.12, density: 0.6 }); P.innerShade('#3a2010', { alpha: 0.3, blurPx: 6 }); };
    house(cx - 2, cz - 4.2, { w: 6.4, d: 4.4, wallH: 3.3, roofH: 2.5, front, gable, roof: thatch, back: plaster, chimney: { x: 1.6, h: 1.6, paint: brick, top: brick } });
    spots.door = [cx - 2, 0, cz - 3.6];
    // the picket fence: pickets on a low rail (the gaps open at the top: real cuts, not printed holes)
    const fence = (w) => piece((g, ink) => { g.fillStyle = ink(C.wood); D2.rect(g, -w / 2, 0, w, 0.3); for (let i = 0; i <= w / 0.42; i++) { const x = -w / 2 + 0.1 + i * 0.42; blob(g, [[x - 0.13, 0.1], [x - 0.13, 0.95], [x, 1.12], [x + 0.13, 0.95], [x + 0.13, 0.1]], 0.3); } g.fillStyle = ink(P2.shade(C.wood, 0.1)); D2.rect(g, -w / 2, 0.55, w, 0.18); }, w + 0.3, 1.25, 'fence', { depth: 0.6 });
    put(fence(5.2), cx - 7.6, cz - 0.6, { yaw: 0.25, sway: 0 }); put(fence(4.6), cx + 4.6, cz - 1.2, { yaw: -0.2, sway: 0 });
    put(K.tree({ h: 7, w: 5 }), cx - 8.8, cz - 6.5, { cross: true, sway: 0.12 }); put(K.tree({ h: 6.2, w: 4.6 }), cx + 5.4, cz - 7.5, { cross: true, sway: 0.12 });
    put(K.tree({ h: 5.4, w: 4, cols: [C.leafRust, C.leafGold, C.leafRust] }), cx + 9, cz - 2.5, { cross: true, sway: 0.12 });
    put(K.tree({ h: 6.8, w: 5 }), cx - 13, cz - 1, { cross: true, sway: 0.12 }); put(K.tree({ h: 7.5, w: 5.4 }), cx - 4, cz - 13, { cross: true, sway: 0.1 });
    for (const [x, z, k] of [[-6.2, -2.4, 'bush'], [3.0, -3.0, 'bush'], [-5.0, -1.4, 'flowers'], [2.2, -1.8, 'flowers'], [-9, 3, 'tuft'], [7, 3.5, 'tuft'], [-11, 6, 'bush'], [10, 6.5, 'bush'], [-7, 7.5, 'tuft'], [5.5, 8.5, 'flowers'], [-3.5, 9.5, 'tuft'], [12, 1, 'rock'], [-12.5, 3.5, 'rock'], [8.5, -9, 'bush'], [-10, -9, 'bush'], [0.5, -9.5, 'tuft'], [13.5, -5, 'tuft'], [-15, -4, 'tuft']]) put(K[k](), cx + x, cz + z, { sway: k === 'rock' ? 0 : 0.4, res: 0.9 });
    H.stack(cx - 2, cz - 24, [0, 1, 2].map((k) => { const [pts, paint] = K.hill(k, 48); return { pts, paint, d: k * 2.6, dx: (k % 2 ? 1 : -1) * 4 }; }), { yaw: 0, res: 0.5 });
  });

  // ---- the snowy wood between (R03) ---------------------------------------------------------------------------------
  stage.build('forest', () => {
    EDGE = 0.05;
    const P = [[-11, -3.5, 6.5], [-7.5, -6, 7.2], [-3.5, -2.8, 5.6], [0.5, -6.5, 7.4], [4.5, -3.2, 6.2], [8.5, -6.2, 7], [12, -3, 5.8], [-9, 8.5, 4.2], [-2, 9.5, 4.6], [6, 9, 4.4], [11.5, 8.6, 4], [-13, 1, 5], [-5.5, -9.5, 7.6], [3, -10, 7.8], [10, -10, 7.4], [-1, -13.5, 8], [7, -14, 8.2]];
    for (const [x, z, h] of P) put(K.pine({ h }), x, z, { cross: true, sway: 0.1 });
    for (const [x, z] of [[-8, 1.2], [2.6, 0.6], [9.5, 1], [-4.5, 7.2], [4, 7.4], [-12, 6.8], [13, 6.4]]) put(K.drift(), x, z, { sway: 0 });
    for (const [x, z] of [[-1, 0.8], [7, 7.8], [-10, -0.5]]) put(K.rock({ snow: true, col: C.stoneDeep }), x, z, { sway: 0 });
  });

  // ---- the palace garden (R03 end, R04, R06, R10, R11) -----------------------------------------------------------------
  const roses = [];
  let palaceDoor = null;
  stage.build('garden', () => {
    EDGE = 0.05;
    const [gx, gz] = GARDEN;
    const stone = (P) => { const { box, r } = P; P.gradient(P2.shade(C.stone, -0.06), P2.shade(C.stone, 0.04), 0.2); P.layer((g) => { for (let y = box.y0 + 0.5; y < box.y1; y += 0.9) for (let x = box.x0 + ((y * 7) % 2) * 0.5; x < box.x1; x += 1.4) D2.rect(g, x + 0.05, y, 1.25, 0.06); }, C.stoneDeep, { depth: 0.3 }); P.innerShade('#3a3060', { alpha: 0.2, blurPx: 10 }); };
    const lit = (P, x, y, w, h) => { P.layer((g) => { D2.rect(g, x - w / 2 - 0.12, y - 0.12, w + 0.24, h + 0.24 - w / 2); D2.ell(g, x, y + h - w / 2 + 0.12, w / 2 + 0.12, w / 2 + 0.12); }, C.stoneDeep, { depth: 0.8 }); P.layer((g) => { D2.rect(g, x - w / 2, y, w, h - w / 2); D2.ell(g, x, y + h - w / 2, w / 2, w / 2); }, C.lamp, { depth: 0.5 }); P.layer((g) => { D2.rect(g, x - 0.03, y, 0.06, h); D2.rect(g, x - w / 2, y + h * 0.45, w, 0.06); }, C.stoneDeep, { depth: 0.2 }); };
    const W = 12, D = 6, WH = 6.2;
    const front = (P) => { stone(P); const { box } = P, mx = box.x0 + box.w / 2; for (const dx of [-4.2, -2.3, 2.3, 4.2]) { lit(P, mx + dx, box.y0 + 1.1, 0.9, 1.7); lit(P, mx + dx, box.y0 + 3.8, 0.9, 1.6); } lit(P, mx, box.y0 + 4.2, 1.0, 1.4);
      P.layer((g) => { D2.rect(g, mx - 1.35, box.y0, 2.7, 2.4); D2.ell(g, mx, box.y0 + 2.4, 1.35, 1.1); }, C.stoneDeep, { depth: 0.9 }); };
    const gable = (P) => { stone(P); const { box } = P; lit(P, box.x0 + box.w / 2, box.y0 + 2.2, 0.9, 1.8); };
    const slate = (P) => { const { box } = P; P.gradient(C.slateDeep, C.slate, 0); for (let k = 0; k < 7; k++) P.layer((g) => { const y = box.y0 + box.h * k / 7; for (let i = 0; i < 18; i++) D2.ell(g, box.x0 + (i + (k % 2) * 0.5) / 17.5 * box.w, y + 0.1, box.w / 34, 0.26); }, k % 2 ? C.slate : P2.shade(C.slate, -0.08), { depth: 0.5 }); P.layer((g) => { blob(g, [[box.x0, box.y1 - 0.5], [box.x0 + box.w * 0.3, box.y1], [box.x0 + box.w * 0.7, box.y1], [box.x1, box.y1 - 0.4], [box.x1, box.y1 - 0.9], [box.x0, box.y1 - 1.0]], 0.4); }, C.snow, { depth: 0.6 }); P.innerShade('#1a2040', { alpha: 0.25, blurPx: 10 }); };
    // the big door: an arch cut through the front wall, the warm hall seen through it, a door leaf on its own hinge
    const arch = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; arch.push([Math.cos(a) * 1.25 + W / 2, 2.4 + Math.sin(a) * 1.05]); }
    const doorHole = [[W / 2 + 1.25, 0.02], ...arch, [W / 2 - 1.25, 0.02]].map(([x, y]) => [x - W / 2, y]);
    const pz = gz - 11;
    house(gx, pz, { w: W, d: D, wallH: WH, roofH: 3.2, overhang: 0.4, front, gable, roof: slate, back: stone, holes: { front: [doorHole] }, extra: (node) => {
      // inside the arch: a warm glow card (a lit hall behind the door), and the door leaf hinged on the arch's left side
      const glow = makeCard(P2.shape.rect(3, 3.6), { paper: H.paper, seed: 991, thickness: 0.04, edgeWidth: 0, pxPerUnit: 40, effects: 1, paint: (P) => { const { box } = P; P.gradient('#c9783a', '#ffd88a', 0.9); P.layer((g) => D2.rect(g, box.x0 + box.w * 0.3, box.y0, box.w * 0.4, box.h * 0.12), C.wine, { depth: 0.4 }); }, back: 'kraft', folds: [] });
      glow.position.set(0, 0, -0.9); node.add(glow);
      const leaf = []; leaf.push([0, 0.02], [2.48, 0.02]); for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; leaf.push([1.24 + Math.cos(a) * 1.24, 2.4 + Math.sin(a) * 1.04]); }
      const hingeG = new THREE.Group(); hingeG.position.set(-1.24, 0, 0.09); node.add(hingeG);
      const door = makeCard(leaf, { paper: H.paper, seed: 992, thickness: 0.06, edgeWidth: EDGE, pxPerUnit: 60, effects: 1, back: 'mirror', folds: ['bottom'], paint: (P) => { const { box } = P; P.gradient('#6e4630', '#8a5a36', 0); P.layer((g) => { for (const x of [0.25, 0.5, 0.75]) D2.rect(g, box.x0 + box.w * x - 0.03, box.y0 + 0.1, 0.06, box.h - 0.4); }, '#5a3a24', { depth: 0.4 }); P.layer((g) => { D2.ell(g, box.x0 + box.w * 0.82, box.y0 + 1.6, 0.1, 0.1); D2.rect(g, box.x0 + 0.1, box.y0 + 0.6, box.w - 0.2, 0.12); D2.rect(g, box.x0 + 0.1, box.y0 + 2.4, box.w - 0.2, 0.12); }, C.gold, { depth: 0.5 }); P.innerShade('#2a1408', { alpha: 0.3, blurPx: 8 }); } });
      hingeG.add(door); palaceDoor = hingeG;
    } });
    spots.palaceDoor = [gx, 0, pz + 0.6];
    // two round towers with cone roofs (prism folds), either side of the block
    const tower = (x) => {
      const fp = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 - i * Math.PI * 2 / 10 + Math.PI / 10; fp.push([Math.cos(a) * 1.9, Math.sin(a) * 1.9]); }
      const o = H.cardOpts(x, pz, 1, null, 1);
      const towerWall = (P) => { stone(P); const { box } = P; lit(P, box.x0 + box.w / 2, box.y0 + 5.6, 0.55, 1.2); };
      const node = prismFold(fp, { h: 8.2, roof: 'pyramid', roofH: 4.2, paper: H.paper, seed: o.seed, edgeWidth: EDGE, paints: { wall: towerWall, roof: slate }, print: { pxPerUnit: o.pxPerUnit, effects: 1 } });
      return H.popup(null, null, { node, height: 12, x, z: pz + 0.4, yaw: 0, sway: 0 });
    };
    tower(gx - 7.9); tower(gx + 7.9);
    // hedges, topiary, pines behind
    for (const [x, z, w] of [[-9, -3.5, 5], [9, -3.5, 5], [-12.5, 2, 4], [12.5, 2.5, 4]]) put(K.hedge({ w }), gx + x, gz + z, { sway: 0, yaw: x < 0 ? 0.2 : -0.2 });
    for (const [x, z] of [[-6.5, -2.2], [6.5, -2.2], [-10.5, 5.5], [10.8, 6]]) put(K.topiary(), gx + x, gz + z, { cross: true, sway: 0 });
    for (const [x, z, h] of [[-14, -9, 7], [14, -9.5, 7.4], [-17, -2, 6.4], [17.5, -1.5, 6.6], [-4, -20, 8.5], [5, -21, 8.8], [-12, -18, 8], [13, -18, 8.2]]) put(K.pine({ h }), gx + x, gz + z, { cross: true, sway: 0.08 });
    for (const [x, z] of [[-8, 8.5], [8.5, 9], [0, 10.5], [-14, 9], [15, 8]]) put(K.drift(), gx + x, gz + z, { sway: 0 });
    // the two rose bushes (bush5 left, bush2 right) and the spring
    put(K.roseBush({ w: 2.8 }), gx - 3.6, gz - 1.2, { sway: 0.1, yaw: 0.1 });
    put(K.roseBush({ w: 2.3 }), gx + 0.6, gz - 1.8, { sway: 0.1, yaw: -0.1 });
    spots.bush5 = [gx - 3.6, 0, gz - 1.2]; spots.bush2 = [gx + 0.6, 0, gz - 1.8];
    {
      const fp = []; for (let i = 0; i < 12; i++) { const a = -Math.PI / 2 - i * Math.PI * 2 / 12 + Math.PI / 12; fp.push([Math.cos(a) * 1.7, Math.sin(a) * 1.7 * 0.8]); }
      const o = H.cardOpts(gx + 5.6, gz + 2.6, 1, null, 1);
      const rim = (P) => { stone(P); }, water = (P) => { const { box, r } = P; P.gradient(C.waterDeep, C.water, 0.5); P.layer((g) => { for (let i = 0; i < 5; i++) { g.lineWidth = 0.06; g.strokeStyle = '#000'; } for (let i = 0; i < 6; i++) D2.ell(g, box.x0 + (0.2 + r() * 0.6) * box.w, box.y0 + (0.2 + r() * 0.6) * box.h, 0.35, 0.07); }, '#b8d8ea', { depth: 0.3 }); };
      const node = prismFold(fp, { h: 0.5, roof: 'flat', paper: H.paper, seed: o.seed, edgeWidth: EDGE, paints: { wall: rim, roof: water }, print: { pxPerUnit: o.pxPerUnit * 1.2, effects: 1 } });
      H.popup(null, null, { node, height: 0.5, x: gx + 5.6, z: gz + 2.6 + 1.36, yaw: 0, sway: 0 });
      spots.spring = [gx + 5.6, 0, gz + 2.6];
    }
  });
  // the roses: their own little cards on the bushes, rising (blooming) when the story reaches them; 5 + 2
  const roseCard = (H2) => piece((g, ink) => { g.fillStyle = ink(C.hedge); ribbon(g, [[0, 0.0], [0, 0.22]], 0.08, 0.07); P2.fillLeaf(g, -0.02, 0.2, 0.26, 2.7, 0.45); P2.fillLeaf(g, 0.02, 0.2, 0.26, 0.45, 0.45); g.fillStyle = ink(C.roseDeep); D2.ell(g, 0, 0.3, 0.2, 0.18); g.fillStyle = ink(C.rose); D2.ell(g, 0, 0.33, 0.15, 0.13); g.fillStyle = ink(C.roseLit); D2.ell(g, -0.03, 0.36, 0.07, 0.06); }, 0.7, 0.56, 'rose', { depth: 0.6 });
  const [b5, b2] = [[GARDEN[0] - 3.6, GARDEN[1] - 1.2], [GARDEN[0] + 0.6, GARDEN[1] - 1.8]];
  stage.build('roses', () => {
    EDGE = 0.025;
    for (const [dx, y, dz] of [[-0.85, 1.25, 0.25], [-0.25, 1.9, 0.2], [0.45, 1.55, 0.3], [0.95, 1.0, 0.35], [0.05, 0.9, 0.5]]) roses.push(H.popup(...roseCard(), { x: b5[0] + dx, z: b5[1] + dz + 0.55, yaw: 0, sway: 0.2, edge: EDGE, base: y }));
    for (const [dx, y, dz] of [[-0.45, 1.3, 0.3], [0.4, 0.95, 0.45]]) roses.push(H.popup(...roseCard(), { x: b2[0] + dx, z: b2[1] + dz + 0.5, yaw: 0, sway: 0.2, edge: EDGE, base: y }));
  });
  // (popup's base only matters for walk solids: lift each rose's hinge group onto the bush by hand)
  const ROSE_Y = [1.25, 1.9, 1.55, 1.0, 0.9, 1.3, 0.95];
  roses.forEach((h, i) => { h.group.position.y += ROSE_Y[i] - 0.25; });

  // ---- the hall: inside the palace (R03 supper, R06 belle's room, R07, R08) ---------------------------------------------
  const hall = {};
  stage.build('hall', () => {
    EDGE = 0.04;
    const [hx, hz] = HALL;
    // the floor: a flat card of boards and a long rug, on the page (the cast stands on it)
    {
      const fw = 26, fd = 16, poly = [[-fw / 2, -fd / 2], [fw / 2, -fd / 2], [fw / 2, fd / 2], [-fw / 2, fd / 2]];
      const m = makeCard(poly.map(([x, z]) => [x, -z]), { paper: H.paper, seed: 501, thickness: 0.04, edgeWidth: 0, pxPerUnit: 26, effects: 1, back: 'kraft', folds: [], paint: (P) => {
        const { box, r } = P; P.gradient('#b07a4c', '#c08a58', 0.4);
        P.layer((g) => { for (let y = box.y0; y < box.y1; y += 0.9) D2.rect(g, box.x0, y, box.w, 0.05); }, '#8a5a36', { depth: 0.2 });
        P.layer((g) => D2.rect(g, box.x0 + 3, box.y0 + box.h * 0.3, box.w * 0.48, box.h * 0.38, 0.3), C.wine, { depth: 0.5 });
        P.layer((g) => D2.rect(g, box.x0 + 3.4, box.y0 + box.h * 0.3 + 0.4, box.w * 0.48 - 0.8, box.h * 0.38 - 0.8, 0.2), '#a8404a', { depth: 0.4 });
        P.layer((g) => D2.rect(g, box.x1 - 10.5, box.y0 + box.h * 0.36, 7.5, 5.2, 0.4), '#5f86c4', { depth: 0.5 });
        P.innerShade('#3a2010', { alpha: 0.25, blurPx: 14 });
      } });
      m.rotation.x = -Math.PI / 2; m.position.set(hx, FLOOR_Y - 0.03, hz); m.castShadow = false; m.receiveShadow = true; H.scene.add(m); hall.floor = m;
    }
    // the walls: a back wall and two side walls, each its own pop-up card
    const wallPaint = (w, h, { fire = false, windows = 3, door = false } = {}) => (P) => {
      const { box, r } = P;
      P.gradient(P2.shade(C.wall, -0.06), P2.shade(C.wall, 0.03), 0.3);
      P.layer((g) => { for (let x = box.x0 + 0.6; x < box.x1; x += 1.2) D2.rect(g, x, box.y0 + 1.3, 0.08, box.h - 1.6); }, C.wallDeep, { depth: 0.2 });
      P.layer((g) => { D2.rect(g, box.x0, box.y0, box.w, 1.2); D2.rect(g, box.x0, box.y1 - 0.5, box.w, 0.5); }, C.woodDeep, { depth: 0.7 });
      for (let i = 0; i < windows; i++) {
        const x = box.x0 + box.w * (i + 0.5) / windows;
        if (fire && i === Math.floor(windows / 2)) continue;
        P.layer((g) => { D2.rect(g, x - 0.95, box.y0 + 2.0, 1.9, 2.6); D2.ell(g, x, box.y0 + 4.6, 0.95, 0.8); }, C.woodDeep, { depth: 0.8 });
        P.layer((g) => { D2.rect(g, x - 0.75, box.y0 + 2.15, 1.5, 2.45); D2.ell(g, x, box.y0 + 4.6, 0.75, 0.62); }, C.night, { depth: 0.5 });
        P.layer((g) => { for (let k = 0; k < 5; k++) D2.ell(g, x - 0.5 + r() * 1.0, box.y0 + 2.6 + r() * 2.2, 0.05, 0.05); D2.ell(g, x + 0.35, box.y0 + 4.5, 0.18, 0.18); }, '#fff6d8', { depth: 0.2 });
        P.layer((g) => { D2.rect(g, x - 0.04, box.y0 + 2.15, 0.08, 3.0); D2.rect(g, x - 0.75, box.y0 + 3.4, 1.5, 0.08); }, C.woodDeep, { depth: 0.2 });
      }
      if (fire) {
        const x = box.x0 + box.w / 2;
        P.layer((g) => { D2.rect(g, x - 1.7, box.y0, 3.4, 3.0); D2.rect(g, x - 2.0, box.y0 + 2.9, 4.0, 0.35); }, C.stoneDeep, { depth: 0.9 });
        P.layer((g) => { D2.rect(g, x - 1.1, box.y0, 2.2, 2.1); D2.ell(g, x, box.y0 + 2.1, 1.1, 0.5); }, '#2a1a18', { depth: 0.6 });
        P.layer((g) => { blob(g, [[x - 0.8, box.y0 + 0.2], [x - 0.5, box.y0 + 1.1], [x - 0.2, box.y0 + 0.7], [x, box.y0 + 1.5], [x + 0.25, box.y0 + 0.8], [x + 0.55, box.y0 + 1.15], [x + 0.8, box.y0 + 0.2]], 0.5); }, '#f08a3a', { depth: 0.4 });
        P.layer((g) => { blob(g, [[x - 0.45, box.y0 + 0.2], [x - 0.2, box.y0 + 0.75], [x, box.y0 + 0.5], [x + 0.2, box.y0 + 0.85], [x + 0.45, box.y0 + 0.2]], 0.5); }, '#ffd27a', { depth: 0.3 });
        P.layer((g) => { D2.rect(g, x - 0.9, box.y0 + 0.1, 1.8, 0.16, 0.06); }, C.woodDeep, { depth: 0.3 });
      }
      if (door) {
        const x = box.x1 - 3.2;
        P.layer((g) => { D2.rect(g, x - 1.0, box.y0, 2.0, 3.2); D2.ell(g, x, box.y0 + 3.2, 1.0, 0.6); }, C.woodDeep, { depth: 0.8 });
        P.layer((g) => { D2.rect(g, x - 0.82, box.y0, 1.64, 3.1); D2.ell(g, x, box.y0 + 3.1, 0.82, 0.48); }, C.wood, { depth: 0.6 });
        P.layer((g) => D2.rect(g, x - 0.62, box.y0 + 2.2, 1.24, 0.5, 0.08), C.cream, { depth: 0.5 });       // the name plate
        P.draw((g) => { g.save(); g.scale(1, -1); g.fillStyle = '#5a3020'; g.font = 'bold 0.34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('벨의 방', x, -(box.y0 + 2.45)); g.restore(); });
        P.layer((g) => D2.ell(g, x + 0.55, box.y0 + 1.5, 0.08, 0.08), C.gold, { depth: 0.4 });
      }
      P.innerShade('#4a2a10', { alpha: 0.2, blurPx: 14 });
    };
    const wall = (w, h, x, z, yaw, o) => { const pts = P2.shape.rect(w, h); return H.popup(pts, wallPaint(w, h, o), { x, z, yaw, sway: 0, edge: EDGE, res: 1.0, effects: 1 }); };
    wall(25, 7.2, hx, hz - 7.5, 0, { fire: true, windows: 5, door: true });
    wall(14, 7.2, hx - 12.6, hz - 0.5, Math.PI / 2 - 0.06, { windows: 2 });
    wall(14, 7.2, hx + 12.6, hz - 0.5, -Math.PI / 2 + 0.06, { windows: 2 });
    hall.door = [hx + 9.3, 0, hz - 7.0];
    // the long table: a folded box under a long cloth, the supper printed on the cloth's top
    const box3 = (x, z, w, d, h, wallP, topP, name) => { const o = H.cardOpts(x, z, 1, null, 1); const node = prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', paper: H.paper, seed: o.seed, edgeWidth: EDGE, paints: { wall: wallP, roof: topP }, print: { pxPerUnit: 60, effects: 1 } }); node.name = name; return { node, h: H.popup(null, null, { node, height: h, x, z: z + d / 2, yaw: 0, sway: 0 }) }; };
    const cloth = (P) => { const { box } = P; P.gradient('#efe4d0', C.cloth, 0.6); P.layer((g) => D2.rect(g, box.x0, box.y0 + 0.08, box.w, 0.14), C.wine, { depth: 0.4 }); P.layer((g) => { for (let x = box.x0 + 0.3; x < box.x1; x += 0.6) D2.ell(g, x, box.y0 + 0.36, 0.12, 0.08); }, '#e8c9a0', { depth: 0.3 }); P.innerShade('#5a3a20', { alpha: 0.18, blurPx: 8 }); };
    const top = (P) => { const { box } = P; P.gradient('#efe4d0', C.cloth, 0.6); P.layer((g) => D2.rect(g, box.x0 + 0.2, box.y0 + 0.2, box.w - 0.4, box.h - 0.4, 0.1), '#f6ecd8', { depth: 0.3 }); P.innerShade('#5a3a20', { alpha: 0.12, blurPx: 8 }); };
    const T = box3(hx - 4.5, hz - 0.6, 7.2, 1.9, 1.05, cloth, top, 'long table');
    hall.table = { x: hx - 4.5, z: hz - 1.55, y: 1.05 + 0.02, w: 7.2, d: 1.9 };
    // the supper: plates, soup, bread and a candlestick as small standing cards riding the table's lid
    const lidTop = T.node.userData.top;
    hall.supper = new THREE.Group(); lidTop.add(hall.supper);
    const small = (draw, w, h, name, x, z, yaw = 0) => { const [pts, paint] = piece(draw, w, h, name, { depth: 0.6 }); const m = makeCard(pts, { paint, paper: H.paper, seed: 600 + x * 10, thickness: 0.03, edgeWidth: 0.012, pxPerUnit: 160, effects: 1, back: 'mirror', folds: [], contact: null }); m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(x, z, 0.01); return m; };
    // (in the lid's top frame: x along the table, y back into it (toward the wall), z up out of the cloth)
    const stand = (draw, w, h, name, x, y) => { const g0 = new THREE.Group(); g0.position.set(x, y, 0); g0.rotation.x = -Math.PI / 2; const [pts, paint] = piece(draw, w, h, name, { depth: 0.6 }); const m = makeCard(pts, { paint, paper: H.paper, seed: 700 + Math.round(x * 10), thickness: 0.03, edgeWidth: 0.012, pxPerUnit: 150, effects: 1, back: 'mirror', folds: [], contact: null }); g0.add(m); return g0; };
    const candle = (P0) => (g, ink) => { g.fillStyle = ink(C.gold); D2.rect(g, -0.06, 0, 0.12, 0.5); D2.ell(g, 0, 0.02, 0.2, 0.05); D2.rect(g, -0.32, 0.45, 0.64, 0.07); g.fillStyle = ink(C.cream); for (const x of [-0.28, 0, 0.28]) D2.rect(g, x - 0.04, 0.5, 0.08, 0.34); g.fillStyle = ink('#ffb84a'); for (const x of [-0.28, 0, 0.28]) D2.ell(g, x, 0.88, 0.045, 0.08); };
    const bowl = (g, ink) => { g.fillStyle = ink('#fbf3e8'); blob(g, [[-0.34, 0.2], [-0.26, 0.04], [0, 0], [0.26, 0.04], [0.34, 0.2]]); g.fillStyle = ink('#e8a04a'); D2.ell(g, 0, 0.21, 0.3, 0.06); g.fillStyle = ink('#5f86c4', 'print'); D2.rect(g, -0.28, 0.12, 0.56, 0.03); };
    const bread = (g, ink) => { g.fillStyle = ink('#c98a4a'); D2.ell(g, 0, 0.14, 0.34, 0.15); g.fillStyle = ink('#e0a860', 'print'); for (const x of [-0.15, 0, 0.15]) D2.rect(g, x - 0.02, 0.1, 0.04, 0.12); };
    hall.supper.add(stand(candle(), 0.8, 1.05, 'candlestick', 0, -0.2), stand(bowl, 0.8, 0.32, 'soup', 2.6, -0.3), stand(bread, 0.8, 0.34, 'bread', 1.6, -0.5), stand(bowl, 0.8, 0.32, 'soup', -2.6, -0.3), stand(bread, 0.8, 0.34, 'bread', -1.5, -0.6));
    // chairs: high backs standing behind the two ends of the table, and the father's soft armchair by the fire
    const chair = (col, w = 1.3, h = 2.5) => piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -w / 2, 0, 0.16, h * 0.42); D2.rect(g, w / 2 - 0.16, 0, 0.16, h * 0.42); blob(g, [[-w / 2, h * 0.38], [-w / 2, h * 0.9], [-w * 0.3, h], [w * 0.3, h], [w / 2, h * 0.9], [w / 2, h * 0.38]], 0.4); g.fillStyle = ink(col); blob(g, [[-w * 0.36, h * 0.46], [-w * 0.36, h * 0.86], [0, h * 0.94], [w * 0.36, h * 0.86], [w * 0.36, h * 0.46]], 0.5); }, w + 0.3, h + 0.2, 'chair', { depth: 0.7 });
    put(chair(C.wine), hx - 8.8, hz - 2.4, { yaw: 0.5, sway: 0 }); put(chair(C.wine), hx - 0.2, hz - 2.4, { yaw: -0.5, sway: 0 });
    hall.seatL = [hx - 8.4, FLOOR_Y, hz - 1.7]; hall.seatR = [hx - 0.6, FLOOR_Y, hz - 1.7];
    const arm = piece((g, ink) => { g.fillStyle = ink('#7a3a44'); blob(g, [[-1.2, 0], [-1.3, 1.1], [-1.0, 2.3], [0, 2.6], [1.0, 2.3], [1.3, 1.1], [1.2, 0]], 0.6); g.fillStyle = ink('#a8505a'); blob(g, [[-0.8, 0.9], [-0.8, 2.0], [0, 2.25], [0.8, 2.0], [0.8, 0.9]], 0.6); g.fillStyle = ink(C.gold, 'print'); for (const x of [-0.5, 0, 0.5]) D2.ell(g, x, 1.6, 0.05, 0.05); }, 2.8, 2.7, 'armchair', { depth: 0.8 });
    put(arm, hx - 11.0, hz - 1.7, { yaw: 0.6, sway: 0 });                 // the soft armchair by the left wall, clear of the table and its chairs
    hall.armchair = [hx - 10.5, FLOOR_Y, hz - 0.9];
    // belle's corner: the bed, a bookshelf, the magic mirror on its stand, the small table
    const quilt = (P) => { const { box } = P; P.gradient('#f2c24a', '#f6d27a', 0.5); P.layer((g) => { for (let x = box.x0 + 0.3; x < box.x1; x += 0.7) for (let y = box.y0 + 0.3; y < box.y1; y += 0.7) D2.ell(g, x, y, 0.1, 0.1); }, C.coral, { depth: 0.3 }); P.layer((g) => D2.rect(g, box.x0 + 0.2, box.y1 - 1.0, box.w - 0.4, 0.8, 0.3), C.cloth, { depth: 0.6 }); P.innerShade('#5a3a10', { alpha: 0.18, blurPx: 8 }); };
    const bedSide = (P) => { const { box } = P; P.gradient(C.woodDeep, C.wood, 0); P.layer((g) => D2.rect(g, box.x0, box.y1 - 0.2, box.w, 0.2), '#f6d27a', { depth: 0.4 }); };
    box3(hx + 6.4, hz - 3.6, 3.0, 3.4, 0.8, bedSide, quilt, 'bed');
    hall.bed = [hx + 6.4, 0.85, hz - 5.0];
    put(piece((g, ink) => { g.fillStyle = ink(C.woodDeep); blob(g, [[-1.6, 0], [-1.6, 2.0], [-1.0, 2.6], [0, 2.8], [1.0, 2.6], [1.6, 2.0], [1.6, 0]], 0.5); g.fillStyle = ink(C.wood); blob(g, [[-1.3, 1.0], [-1.3, 1.9], [0, 2.4], [1.3, 1.9], [1.3, 1.0]], 0.5); g.fillStyle = ink(C.rose, 'print'); D2.ell(g, 0, 1.9, 0.18, 0.15); }, 3.4, 2.9, 'headboard', { depth: 0.8 }), hx + 6.4, hz - 7.1, { yaw: 0, sway: 0 });
    const books = piece((g, ink) => { g.fillStyle = ink(C.woodDeep); D2.rect(g, -1.2, 0, 2.4, 4.6); g.fillStyle = ink('#3a2418'); for (let k = 0; k < 4; k++) D2.rect(g, -1.05, 0.3 + k * 1.08, 2.1, 0.92); const cols = ['#a8323e', '#5f86c4', '#6f8b52', '#e8bf4a', '#8c7cb8', '#c96a34']; for (let k = 0; k < 4; k++) for (let i = 0; i < 9; i++) { g.fillStyle = ink(cols[(i + k * 2) % cols.length]); D2.rect(g, -1.0 + i * 0.225, 0.3 + k * 1.08, 0.19, 0.6 + ((i * 7 + k) % 3) * 0.1); } }, 2.6, 4.8, 'bookshelf', { depth: 0.7 });
    put(books, hx + 2.6, hz - 6.9, { yaw: 0, sway: 0 });
    put(books, hx + 10.9, hz - 4.0, { yaw: -1.2, sway: 0 });
    // the mirror: a gold oval frame on a stand (its glass is a replacement card: plain, or the cottage far away)
    hall.mirrorHinge = put(piece((g, ink) => { g.fillStyle = ink(C.gold); D2.rect(g, -0.12, 0, 0.24, 1.2); D2.ell(g, 0, 0.05, 0.6, 0.1); D2.ell(g, 0, 2.2, 0.95, 1.2); g.fillStyle = ink('#c99a32'); D2.ell(g, 0, 2.2, 0.82, 1.06); g.fillStyle = ink(C.gold); D2.ell(g, 0, 3.45, 0.2, 0.16); }, 2.1, 3.7, 'mirror frame', { depth: 0.8 }), hx + 3.2, hz - 2.4, { yaw: -0.25, sway: 0 });
    hall.mirror = [hx + 3.2, 2.2, hz - 2.4];
    box3(hx + 6.0, hz + 0.6, 1.5, 1.3, 0.9, (P) => { P.gradient(C.woodDeep, C.wood, 0); P.layer((g) => { const { box } = P; D2.rect(g, box.x0, box.y1 - 0.2, box.w, 0.2); }, C.cloth, { depth: 0.4 }); }, (P) => { P.gradient('#efe4d0', C.cloth, 0.6); P.innerShade('#5a3a20', { alpha: 0.15, blurPx: 6 }); }, 'small table');
    hall.smallTable = [hx + 6.0, 0.92, hz + 0.6];
    put(K.flowers({ petal: C.cream }), hx - 11, hz + 5.5, { sway: 0 });
  });
  const glass = (kind) => piece((g, ink) => {
    g.fillStyle = ink(kind === 'home' ? '#cfe0ea' : '#b9cfdc'); D2.ell(g, 0, 1.06, 0.8, 1.04);
    if (kind === 'plain') { g.fillStyle = ink('#e6f0f6'); blob(g, [[-0.5, 1.4], [-0.3, 1.8], [-0.1, 1.7], [-0.36, 1.2]]); return; }
    g.fillStyle = ink('#9fc0a0'); D2.ell(g, 0, 0.42, 0.74, 0.32);
    g.fillStyle = ink(C.plaster); D2.rect(g, -0.42, 0.42, 0.84, 0.62); g.fillStyle = ink(C.straw); blob(g, [[-0.56, 1.0], [0, 1.5], [0.56, 1.0]], 0.2);
    g.fillStyle = ink('#f2d27a'); D2.rect(g, -0.3, 0.6, 0.6, 0.34); g.fillStyle = ink(C.fatherHair || '#b9b2a6'); D2.ell(g, -0.05, 0.8, 0.1, 0.1); g.fillStyle = ink('#f6d2b4', 'print'); D2.ell(g, -0.05, 0.78, 0.07, 0.07); g.fillStyle = ink('#e9d8bc'); D2.rect(g, -0.25, 0.6, 0.5, 0.12);
  }, 1.7, 2.15, `mirror glass ${kind}`, { depth: 0.5, gap: '#8aa8bc' });
  return { C, K, spots, roses, hall, palaceDoor: () => palaceDoor, glass, piece, put };
}
