// 빨간 암탉 / props: small paper things the story reaches (each a function with options, so it can move into a shared
// prop library): a wheat seed, the seed sack, a watering can, a round paper sickle, the flour sack, the dough bowl, the
// bread tin, the loaf, tomato, cheese, lettuce, an egg, sandwich layers, a milk cup, a paper picnic cloth.
// A prop is a group with one frontal card and, for the round ones, a T card behind it (they read from the side too).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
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
  // the loaf and the half loaf: solid folded volumes (prismFold: an oval drum of crust under a low faceted dome), so the
  // bread is bread from every side, in her hands and on the table, never two crossed cards
  const crust = (Pp) => { Pp.gradient(P.breadDeep, P.bread, 0.7); Pp.innerShade('#5a3414', { alpha: 0.25, blurPx: 6 }); };
  const dome = (Pp) => { Pp.gradient(P.bread, P.breadLit, 0.8); Pp.layer((g) => { const b = Pp.box; for (let k = 0; k < 3; k++) D2.ell(g, b.x0 + b.w * (0.3 + k * 0.2), b.y0 + b.h * 0.35, b.w * 0.06, b.h * 0.08, -0.6); }, P.crumb, { depth: 0.3 }); };
  const crumbFace = (Pp) => { Pp.fill(P.crumb); Pp.layer((g) => { const b = Pp.box; for (let k = 0; k < 7; k++) D2.ell(g, b.x0 + b.w * ((k * 0.37) % 1), b.y0 + b.h * ((k * 0.61) % 1), b.w * 0.03, b.h * 0.04); }, P2.shade(P.crumb, -0.12), { depth: 0.2 }); };
  const fold = (name, fp, { h, roofH, wall, roof }) => {
    const g = new THREE.Group(); g.name = name;
    const m = prismFold(fp, { h, roof: 'pyramid', roofH, paper: H.paper, seed: 9100 + name.length, thickness: 0.025, edgeWidth: 0.012, center: true, print: { pxPerUnit: 160, effects: 1 }, paints: { wall, roof } });
    m.name = name; g.add(m); g.visible = false; H.scene.add(g); return g;
  };
  const oval = (rx, rz, n) => Array.from({ length: n }, (_, i) => { const a = Math.PI / 2 + Math.PI / n - i * 2 * Math.PI / n; return [Math.cos(a) * rx, Math.sin(a) * rz]; });
  out.loaf = fold('loaf', oval(0.58, 0.32, 12), { h: 0.22, roofH: 0.3, wall: crust, roof: dome });
  // the half: the cut face toward the lens (its first wall and the roof facet above it are crumb), the crust behind
  const halfFp = [[-0.32, 0], [0.32, 0], ...Array.from({ length: 5 }, (_, i) => { const a = -Math.PI * (i + 1) / 6; return [Math.cos(a) * 0.32, Math.sin(a) * 0.5]; })];
  out.half = fold('half loaf', halfFp, { h: 0.22, roofH: 0.28, wall: [crumbFace, crust, crust, crust, crust, crust, crust], roof: [crumbFace, dome, dome, dome, dome, dome, dome] });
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
