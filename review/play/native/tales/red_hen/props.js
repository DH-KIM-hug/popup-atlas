// 빨간 암탉 / props: small paper things the story reaches (each a function with options, so it can move into a shared
// prop library): a wheat seed, the seed sack, a watering can, a round paper sickle, the flour sack, the dough bowl, the
// bread tin, the loaf, tomato, cheese, lettuce, an egg, sandwich layers, a milk cup, a paper picnic cloth.
// A prop is a group with one frontal card and, for the round ones, a T card behind it (they read from the side too); the
// loaf and the half loaf, which the lens sees from every side in her hands, are solid: a crust strip over a domed section + end caps.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE } from '../../lib/actor.js';

const P = {
  kraft: '#c9a574', kraftDeep: '#a8844f', twine: '#7c5538', cream: '#fbf3dc', white: '#fffaf0', flour: '#f4efe4', flourDeep: '#ddd3bf', blue: '#3e7cb1', blueDeep: '#2f6290',
  wood: '#a8774e', woodDeep: '#7c5538', metal: '#9aa6ad', metalDeep: '#76838a', bread: '#d99a4e', breadLit: '#efc27a', breadDeep: '#b0723a', crumb: '#f6e2b6',
  tomato: '#e0533f', tomatoLit: '#f07a62', leaf: '#7fae4f', leafDeep: '#5f8a3a', cheese: '#f2c94e', cheeseDeep: '#d9ab32', lettuce: '#9cc75c', lettuceDeep: '#78a640',
  egg: '#fffaf0', yolk: '#f2b134', milk: '#fbfbf4', cup: '#3e7cb1', cloth: '#f6ecd8', check: '#e8705c', butter: '#f6dc7a', seed: '#c99a4a', seedDeep: '#9c7232', ink: '#3a2412',
};

export function buildProps(H) {
  const K = actorKit(H, { T: 0.04, ppu: 150, edge: 0.012, edgeColor: '#f4e6c8', depth: 0.4, shade: '#4a2a18' });
  const mk = (draw, w, h, name, { t = false, ppu = 1, side = null } = {}) => {
    const g = new THREE.Group(); g.name = name;
    const front = K.card(K.piece(draw, w, h, name, { layer: { depth: 0.7 } }), { parent: g, name, k: ppu, back: (Pp) => { Pp.fill(P2.shade(P.kraft, -0.05)); } });
    if (t) K.card(K.piece(side || draw, w * 0.8, h, `${name} side`, { layer: { depth: 0.6 } }), { parent: g, z: -0.03, ry: PROFILE, name: `${name} side`, k: ppu * 0.8 });
    g.visible = false; H.scene.add(g); return g;
  };
  const out = {
    seed: mk((c, ink) => { c.fillStyle = ink(P.seed); blob(c, [[0, 0.02], [0.09, 0.08], [0.1, 0.2], [0.05, 0.3], [0, 0.32], [-0.05, 0.3], [-0.1, 0.2], [-0.09, 0.08]]); line(c, ink, P.seedDeep, 0.018, [[0, 0.06], [0, 0.28]], false); }, 0.3, 0.36, 'wheat seed', { ppu: 2.5 }),
    sack: mk((c, ink) => {
      c.fillStyle = ink(P.kraft); blob(c, sym([[0, 0.92], [0.18, 0.95], [0.3, 0.8], [0.26, 0.72], [0.38, 0.5], [0.4, 0.2], [0.32, 0.02], [0, 0]]));
      c.fillStyle = ink(P.twine); D2.rect(c, -0.28, 0.68, 0.56, 0.07, 0.03);
      c.fillStyle = ink(P.seed); for (const [x, y] of [[-0.1, 0.4], [0.08, 0.32], [0.0, 0.5], [0.14, 0.48], [-0.16, 0.26]]) D2.ell(c, x, y, 0.045, 0.07, 0.3);
    }, 1.0, 1.0, 'seed sack', { t: true }),
    sackOpen: mk((c, ink) => {
      c.fillStyle = ink(P.kraft); blob(c, sym([[0, 0.78], [0.3, 0.82], [0.44, 0.74], [0.38, 0.5], [0.4, 0.2], [0.32, 0.02], [0, 0]]));
      c.fillStyle = ink(P.kraftDeep); D2.ell(c, 0, 0.76, 0.34, 0.07);
      c.fillStyle = ink(P.seed); for (const [x, y] of [[-0.14, 0.78], [0, 0.8], [0.14, 0.78], [-0.06, 0.76], [0.08, 0.76]]) D2.ell(c, x, y, 0.05, 0.035);
    }, 1.0, 0.95, 'seed sack open', { t: true }),
    can: mk((c, ink) => {
      c.fillStyle = ink(P.blue); D2.rect(c, -0.26, 0.0, 0.52, 0.5, 0.06); ribbon(c, [[0.2, 0.3], [0.45, 0.45], [0.62, 0.62]], 0.08, 0.06); D2.ell(c, 0.64, 0.64, 0.07, 0.05, 0.6);
      c.fillStyle = ink(P.blueDeep); ribbon(c, [[-0.22, 0.45], [-0.05, 0.72], [0.18, 0.46]], 0.06, 0.06);
      c.fillStyle = ink(P.white, 'print'); D2.ell(c, -0.06, 0.25, 0.08, 0.08);
    }, 1.5, 0.85, 'watering can'),
    drop: mk((c, ink) => { c.fillStyle = ink('#8fc3e0'); blob(c, [[0, 0.0], [0.05, 0.06], [0.04, 0.12], [0, 0.18], [-0.04, 0.12], [-0.05, 0.06]]); }, 0.16, 0.2, 'water drop', { ppu: 2 }),
    sickle: mk((c, ink) => { c.fillStyle = ink(P.wood); D2.rect(c, -0.05, 0.0, 0.1, 0.36, 0.04); c.fillStyle = ink(P.metal); ribbon(c, [[0.0, 0.34], [0.22, 0.48], [0.3, 0.7], [0.18, 0.88], [-0.02, 0.9]], 0.11, 0.05); }, 0.8, 1.0, 'sickle'),
    flour: mk((c, ink) => {
      c.fillStyle = ink(P.flour); blob(c, sym([[0, 1.0], [0.2, 1.02], [0.32, 0.86], [0.28, 0.78], [0.42, 0.52], [0.44, 0.2], [0.36, 0.02], [0, 0]]));
      c.fillStyle = ink(P.twine); D2.rect(c, -0.3, 0.74, 0.6, 0.07, 0.03);
      c.fillStyle = ink(P.cheeseDeep); for (const s of [-1, 0, 1]) P2.fillLeaf(c, s * 0.08, 0.2, 0.32, Math.PI / 2 + s * 0.4, 0.4);   // a printed wheat ear
      c.fillStyle = ink(P.flourDeep, 'print'); D2.ell(c, 0.18, 0.5, 0.06, 0.12, 0.2);
    }, 1.0, 1.1, 'flour sack', { t: true }),
    bowl: mk((c, ink) => {
      c.fillStyle = ink(P.crumb); D2.ell(c, 0, 0.36, 0.36, 0.16);
      c.fillStyle = ink(P.blue); blob(c, [[-0.5, 0.36], [0.5, 0.36], [0.4, 0.1], [0.22, 0.0], [-0.22, 0.0], [-0.4, 0.1]]);
      c.fillStyle = ink(P.white, 'print'); D2.rect(c, -0.42, 0.24, 0.84, 0.04, 0.02);
    }, 1.2, 0.6, 'dough bowl', { t: true }),
    tin: mk((c, ink) => { c.fillStyle = ink(P.crumb); D2.ell(c, 0, 0.3, 0.4, 0.14); c.fillStyle = ink(P.metal); D2.poly(c, [[-0.5, 0.3], [0.5, 0.3], [0.42, 0.0], [-0.42, 0.0]]); c.fillStyle = ink(P.butter, 'print'); D2.rect(c, -0.12, 0.38, 0.24, 0.05, 0.02); }, 1.2, 0.55, 'bread tin', { t: true }),
    tomato: mk((c, ink) => { c.fillStyle = ink(P.tomato); D2.ell(c, 0, 0.2, 0.22, 0.19); c.fillStyle = ink(P.tomatoLit, 'print'); D2.ell(c, -0.08, 0.27, 0.06, 0.04, -0.5); c.fillStyle = ink(P.leaf); for (let k = 0; k < 5; k++) P2.fillLeaf(c, 0, 0.37, 0.1, Math.PI / 2 + (k - 2) * 0.6, 0.45); }, 0.6, 0.5, 'tomato', { ppu: 1.6 }),
    cheese: mk((c, ink) => { c.fillStyle = ink(P.cheese); D2.poly(c, [[-0.3, 0], [0.3, 0], [0.3, 0.2], [-0.3, 0.36]]); c.fillStyle = ink(P.cheeseDeep, 'print'); for (const [x, y, r] of [[-0.14, 0.16, 0.05], [0.1, 0.1, 0.04], [0.16, 0.22, 0.03]]) D2.ell(c, x, y, r, r); }, 0.7, 0.45, 'cheese', { ppu: 1.6 }),
    lettuce: mk((c, ink) => { c.fillStyle = ink(P.lettuceDeep); blob(c, [[-0.3, 0.02], [0.3, 0.02], [0.34, 0.2], [0.18, 0.38], [0, 0.42], [-0.18, 0.38], [-0.34, 0.2]]); c.fillStyle = ink(P.lettuce); for (let k = 0; k < 4; k++) P2.fillLeaf(c, -0.15 + k * 0.1, 0.06, 0.3, Math.PI / 2 + (k - 1.5) * 0.35, 0.5); }, 0.8, 0.5, 'lettuce', { ppu: 1.6 }),
    egg: mk((c, ink) => { c.fillStyle = ink(P.egg); blob(c, [[-0.24, 0.02], [0.24, 0.02], [0.28, 0.1], [0.12, 0.16], [-0.12, 0.16], [-0.28, 0.1]]); c.fillStyle = ink(P.yolk); D2.ell(c, 0, 0.11, 0.09, 0.06); }, 0.7, 0.24, 'fried egg', { ppu: 1.8 }),
    cup: mk((c, ink) => { c.fillStyle = ink(P.cup); D2.poly(c, [[-0.13, 0.0], [0.13, 0.0], [0.16, 0.34], [-0.16, 0.34]]); ribbon(c, [[0.14, 0.26], [0.24, 0.2], [0.15, 0.1]], 0.04, 0.04); c.fillStyle = ink(P.milk); D2.ell(c, 0, 0.33, 0.15, 0.04); }, 0.6, 0.42, 'milk cup', { ppu: 1.8 }),
  };
  // the loaf and the half loaf: solid folded volumes, a strip of crust wrapped over a domed cross-section (its long edges
  // are folds, no rim) and closed by two end caps: bread from every side, in her hands and on the table, never crossed cards
  const PROF = [[0.3, 0], [0.34, 0.1], [0.31, 0.22], [0.22, 0.33], [0.1, 0.4], [0, 0.415], [-0.1, 0.4], [-0.22, 0.33], [-0.31, 0.22], [-0.34, 0.1], [-0.3, 0]];   // [z, y]: a domed cross-section
  const crust = (Pp) => { Pp.fill(P.bread); Pp.innerShade('#6a3c16', { alpha: 0.18, blurPx: 4 }); };
  const scored = (Pp) => { Pp.fill(P.bread); Pp.layer((g) => { const b = Pp.box; for (let k = -1; k <= 1; k++) D2.ell(g, b.x0 + b.w * (0.5 + k * 0.26), b.y0 + b.h * 0.5, b.w * 0.045, b.h * 0.62); }, P.breadLit, { depth: 0.35 }); };   // three cuts across the top, each running over the two top panels
  const capCrust = (Pp) => { Pp.fill(P.breadDeep); Pp.innerShade('#4a2a10', { alpha: 0.2, blurPx: 5 }); };
  const crumbFace = (Pp) => { Pp.fill(P.crumb); Pp.layer((g) => { const b = Pp.box; for (let k = 0; k < 9; k++) D2.ell(g, b.x0 + b.w * (0.15 + ((k * 0.37) % 0.7)), b.y0 + b.h * (0.15 + ((k * 0.61) % 0.6)), b.w * 0.025, b.h * 0.035); }, P2.shade(P.crumb, -0.14), { depth: 0.2 }); Pp.innerShade(P.breadDeep, { alpha: 0.95, blurPx: 3 }); };
  const solidLoaf = (name, L, { cut = false } = {}) => {
    const g = new THREE.Group(), body = new THREE.Group(); g.name = name; g.add(body);
    const o = (paint, seed, extra = {}) => ({ paint, paper: H.paper, thickness: 0.022, edgeWidth: 0.008, pxPerUnit: 170, seed, contact: null, back: 'kraft', ...extra });
    for (let i = 0; i < PROF.length; i++) {
      const a = PROF[i], b = PROF[(i + 1) % PROF.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const m = makeCard([[-L / 2, 0], [L / 2, 0], [L / 2, len], [-L / 2, len]], o(i === 4 || i === 5 ? scored : crust, 9200 + i, { folds: ['bottom', 'top'] }));
      m.position.set(0, a[1], a[0]); m.rotation.x = Math.atan2(b[0] - a[0], b[1] - a[1]); m.name = `${name} crust ${i}`; body.add(m);
    }
    const capR = makeCard(PROF.map(([z, y]) => [-z, y]), o(cut ? crumbFace : capCrust, 9230)); capR.position.x = L / 2; capR.rotation.y = Math.PI / 2; capR.name = `${name} end`; body.add(capR);
    const capL = makeCard(PROF.map(([z, y]) => [z, y]), o(capCrust, 9231)); capL.position.x = -L / 2; capL.rotation.y = -Math.PI / 2; capL.name = `${name} end 2`; body.add(capL);
    if (cut) { body.rotation.y = -Math.PI / 2; body.position.z = -L / 2; }        // the cut end toward the lens
    g.visible = false; H.scene.add(g); return g;
  };
  out.loaf = solidLoaf('loaf', 1.05);
  out.half = solidLoaf('half loaf', 0.5, { cut: true });
  // sandwich layers: flat-ish slices stacked on the bale (each its own card, so each lands when its line comes)
  const slice = (col, deep, h, name, wave = 0) => mk((c, ink) => { c.fillStyle = ink(deep); blob(c, [[-0.5, 0], [0.5, 0], [0.52, h * 0.7], [0.3 + wave, h], [-0.3, h], [-0.52, h * 0.7]]); c.fillStyle = ink(col); blob(c, [[-0.46, h * 0.18], [0.46, h * 0.18], [0.47, h * 0.7], [0.28, h * 0.92], [-0.28, h * 0.92], [-0.47, h * 0.7]]); }, 1.3, h + 0.08, name);
  out.layers = {
    breadB: slice(P.crumb, P.breadDeep, 0.16, 'bread slice'), lettuce: slice(P.lettuce, P.lettuceDeep, 0.1, 'lettuce leaf', 0.06), tomato: slice(P.tomato, '#b8402f', 0.08, 'tomato slices'),
    cheese: slice(P.cheese, P.cheeseDeep, 0.07, 'cheese slice'), egg: slice(P.egg, P.yolk, 0.08, 'egg'), breadT: mk((c, ink) => { c.fillStyle = ink(P.breadDeep); blob(c, [[-0.52, 0], [0.52, 0], [0.5, 0.14], [0.3, 0.26], [-0.3, 0.26], [-0.5, 0.14]]); c.fillStyle = ink(P.bread); blob(c, [[-0.46, 0.05], [0.46, 0.05], [0.44, 0.14], [0.27, 0.22], [-0.27, 0.22], [-0.44, 0.14]]); }, 1.3, 0.32, 'bread top'),
  };
  // the picnic cloth: a sheet of paper laid on the grass under the tree (printed checks)
  out.cloth = (() => {
    const m = makeCard([[-2.2, -1.5], [2.2, -1.5], [2.2, 1.5], [-2.2, 1.5]], { paint: (Pp) => { Pp.fill(P.cloth); Pp.layer((g) => { for (let x = -2.2; x < 2.2; x += 0.55) D2.rect(g, x, -1.5, 0.275, 3.0); }, P2.rgba(P.check, 0.85), { depth: 0.2 }); Pp.layer((g) => { for (let y = -1.5; y < 1.5; y += 0.55) D2.rect(g, -2.2, y, 4.4, 0.275); }, P2.rgba(P.check, 0.5), { depth: 0.15 }); Pp.innerShade('#5a3a18', { alpha: 0.14, blurPx: 10 }); },
      paper: H.paper, thickness: 0.03, edgeWidth: 0, pxPerUnit: 40, seed: 950, folds: [], contact: null, back: false, tone: 0 });
    m.rotation.x = -Math.PI / 2; m.castShadow = false; m.visible = false; H.scene.add(m); return m;
  })();
  return out;
}
