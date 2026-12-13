// 빨간 모자 / the cast: five paper models from two builders (../../cast/person.js, ../../cast/animal.js) and this table of specs.
// The designs follow 톡톡 동화극장's characters (who they are, not its art):
//   hood    a small girl: brown hair with a fringe and two braids, a cream blouse, a brown skirt with a scalloped hem,
//           cream socks, red shoes; the red hood (pointed, a cream scalloped trim) and capelet go on at R01:4
//   mama    brown hair in a low bun, a blue dress, a cream apron with a scalloped hem
//   granny  white hair in a top bun, round glasses, a lavender dress, a cream shawl, purple slippers, a little stoop
//   hunter  a green hat with a band and a red feather, a big brown beard, a green coat with a belt, trousers, boots
//   wolf    a standing storybook wolf: blue-grey, a long muzzle with a dark nose, a cream chest and paws, tall ears, a
//           brush of a tail; granny's frilled cap and nightgown are his to put on at R06:6
// Sizes are in each model's own units (2 tall); `height` is the height on stage. Everything tale-specific is here.
import { shade } from '../../cast/paper.js';
import { garment } from '../../cast/parts.js';
import { buildPerson } from '../../cast/person.js';
import { buildAnimal, ANIMAL_FACES } from '../../cast/animal.js';
import { PERSON_FACES } from '../../cast/faces.js';

export const HUMAN_FACES = PERSON_FACES, WOLF_FACES = ANIMAL_FACES;
const RED = '#d8433a', CREAM = '#fbf3e2', SKIRT = '#b07a48', BLOUSE = '#f6ecd6', BLUE = '#7f9fc4', LAV = '#a993c4', GOWN = '#c9b4dc', GREEN = '#6c8a4c', GOLD = '#e0b85a', FUR = '#8e96a4', BELLY = '#ebe5da';

export const CAST = {
  hood: { kind: 'person', name: 'hood', height: 1.7, seed: 5100, skin: '#f8d6ba',
    legs: { thigh: 0.24, shin: 0.25, foot: 0.09, hipX: 0.1, w: 0.05, ankle: 0.04, color: '#fbf3e4', hidden: true, shoe: { color: '#c8382e', len: 0.25, w: 0.074, strap: '#a42c24' } },
    body: [
      { name: 'dress', tint: SKIRT, rings: [[0.4, 0.37, 0.31, 0.13], [0.74, 0.2, 0.17, 0.07], [0.96, 0.19, 0.16, 0.07], [1.04, 0.1, 0.09, 0.04]],
        paint: garment({ color: SKIRT, blocks: [[-9, SKIRT], [0.74, BLOUSE]], hem: { y: 0.455, color: CREAM, scallop: 0.075 }, belt: { y: 0.715, h: 0.05, color: shade(SKIRT, -0.16) }, buttons: { color: SKIRT, ys: [0.9, 0.82] } }) },
      { name: 'cape', wear: 'hood', tint: RED, rings: [[0.895, 0.275, 0.24, 0.1], [0.99, 0.225, 0.2, 0.085], [1.05, 0.125, 0.115, 0.045]], paint: garment({ color: RED, hem: { y: 0.922, color: CREAM, scallop: 0.05 }, buttons: { color: GOLD, ys: [1.0], r: 0.03 } }) },
    ],
    arms: { x: 0.3, y: 0.85, upper: 0.2, fore: 0.21, w: 0.05, wF: 0.044, sleeve: BLOUSE, cuff: { color: CREAM, h: 0.03 }, hand: 0.052, out: 14 },
    neck: 1.1, carryYaw: 46, step: 1.15, runAt: 4.4, runStep: 1.8, runLift: 0.2, runLean: 8, sitThigh: 55, sitKnee: 55,      // short legs under a skirt: quick small steps, a run that keeps its knees in
    head: { w: 0.42, d: 0.36, h: 0.8, hair: '#8a5530', hairDeep: '#6a3c20', cut: 'long', plateTop: 0.86, braids: { tie: RED }, hood: { color: RED, trim: CREAM } },
    face: { fringe: 'bangs', ex: 0.38, ey: 0.36, er: 0.085, my: 0.155 },
    faces: ['happy', 'joy', 'curious', 'surprised', 'scared', 'sad', 'kind'] },

  mama: { kind: 'person', name: 'mama', height: 2.3, seed: 5200,
    legs: { thigh: 0.36, shin: 0.36, foot: 0.09, hipX: 0.09, w: 0.05, ankle: 0.04, color: '#e9dcc8', hidden: true, shoe: { color: '#6a3e2a', len: 0.24, w: 0.07 } },
    body: [{ name: 'dress', tint: BLUE, rings: [[0.13, 0.36, 0.3, 0.12], [0.86, 0.22, 0.19, 0.08], [1.03, 0.165, 0.14, 0.06], [1.2, 0.2, 0.15, 0.07], [1.29, 0.19, 0.13, 0.06], [1.345, 0.1, 0.09, 0.04]],
      paint: garment({ color: BLUE, hem: { y: 0.175, color: shade(BLUE, -0.14) }, apron: { color: CREAM, top: 1.03, bottom: 0.34, k: 0.86, scallop: 0.07 }, belt: { y: 1.0, h: 0.05, color: CREAM }, collar: { y: 1.3, color: CREAM } }) }],
    arms: { x: 0.265, y: 1.245, upper: 0.29, fore: 0.29, w: 0.048, wF: 0.042, sleeve: BLUE, cuff: { color: CREAM, h: 0.035 }, hand: 0.05, out: 9 },
    neck: 1.4,
    head: { w: 0.3, d: 0.27, h: 0.6, hair: '#7a4a2a', hairDeep: '#5a3420', cut: 'up', plateTop: 0.9, bun: 'back', bunR: 0.11 },
    face: { fringe: 'part', ex: 0.4, ey: 0.4, er: 0.075, my: 0.19 },
    faces: ['kind', 'worry'] },

  granny: { kind: 'person', name: 'granny', height: 2.05, seed: 5300, stoop: 5,
    legs: { thigh: 0.31, shin: 0.31, foot: 0.085, hipX: 0.1, w: 0.05, ankle: 0.04, color: '#e9dcc8', hidden: true, shoe: { color: '#8a6aa8', len: 0.24, w: 0.076 } },
    body: [
      { name: 'dress', tint: LAV, rings: [[0.12, 0.4, 0.34, 0.14], [0.75, 0.29, 0.25, 0.1], [1.0, 0.23, 0.2, 0.08], [1.19, 0.215, 0.165, 0.07], [1.24, 0.1, 0.09, 0.04]],
        paint: garment({ color: LAV, hem: { y: 0.17, color: shade(LAV, -0.14) }, dots: { color: shade(LAV, 0.12), r: 0.016, gap: 0.13, top: 1.0 }, buttons: { color: CREAM, ys: [0.95, 0.82, 0.69] } }) },
      { name: 'shawl', tint: CREAM, rings: [[1.1, 0.275, 0.235, 0.1], [1.2, 0.235, 0.195, 0.085], [1.255, 0.13, 0.115, 0.045]], paint: garment({ color: CREAM, hem: { y: 1.13, color: shade(CREAM, -0.1), scallop: 0.06 } }) },
    ],
    arms: { x: 0.3, y: 1.055, upper: 0.26, fore: 0.26, w: 0.048, wF: 0.042, sleeve: LAV, cuff: { color: CREAM, h: 0.035 }, hand: 0.05, out: 10 },
    neck: 1.3,
    head: { w: 0.33, d: 0.29, h: 0.56, hair: '#ebe7e2', hairDeep: '#c4bcb6', cut: 'up', plateTop: 0.9, bun: 'top', bunR: 0.115, glasses: '#8a6a4a' },
    face: { fringe: 'swept', ex: 0.38, ey: 0.4, er: 0.066, my: 0.19, wrinkles: true },
    faces: ['joy', 'happy'] },

  hunter: { kind: 'person', name: 'hunter', height: 2.45, seed: 5400,
    legs: { thigh: 0.4, shin: 0.4, foot: 0.11, hipX: 0.11, w: 0.066, ankle: 0.058, thighW: 0.084, color: '#8a6a44', boot: { color: '#5a3a26', y: 0.2 }, shoe: { color: '#5a3a26', len: 0.3, w: 0.09 } },
    body: [{ name: 'coat', tint: GREEN, capBottom: true, rings: [[1.02, 0.3, 0.22, 0.1], [1.2, 0.29, 0.21, 0.1], [1.36, 0.33, 0.215, 0.1], [1.43, 0.3, 0.19, 0.09], [1.47, 0.12, 0.1, 0.045]],
      paint: garment({ color: GREEN, belt: { y: 1.08, h: 0.06, color: '#6a3e22', buckle: GOLD }, buttons: { color: GOLD, ys: [1.36, 1.27, 1.19] }, collar: { y: 1.43, color: shade(GREEN, -0.16) } }) }],
    arms: { x: 0.4, y: 1.385, upper: 0.33, fore: 0.33, w: 0.062, wF: 0.055, sleeve: GREEN, cuff: { color: shade(GREEN, -0.16), h: 0.04 }, hand: 0.062, out: 8 },
    neck: 1.52,
    head: { w: 0.27, d: 0.25, h: 0.5, hair: '#8a5630', hairDeep: '#6a4020', cut: 'short', plateTop: 0.72, beard: '#8a5630', hat: { y: 0.84, crown: '#5a7a3e', band: '#7a4e2a', feather: '#c8433a', brimW: 0.13, h: 0.2 } },
    face: { fringe: 'short', beard: '#8a5630', ex: 0.42, ey: 0.42, er: 0.08, my: 0.2 },
    faces: ['curious', 'surprised', 'joy', 'happy'] },

  wolf: { kind: 'animal', name: 'wolf', height: 2.55, seed: 5500, fur: FUR, furDeep: '#687082', belly: BELLY, inner: '#dba6a2', nose: '#2c2e3e', stoop: 8, neckBend: 17,
    legs: { thigh: 0.36, shin: 0.36, foot: 0.1, hipX: 0.125, w: 0.055, ankle: 0.048, thighW: 0.105, shoe: { len: 0.32, w: 0.09, heel: 0.1 } },
    body: [
      { name: 'body', capBottom: true, rings: [[0.945, 0.24, 0.2, 0.09], [1.06, 0.26, 0.235, 0.1, 0, 0.012], [1.22, 0.225, 0.19, 0.085], [1.3, 0.12, 0.11, 0.045]], paint: garment({ color: FUR, draw: (P, S) => S.layer(P, BELLY, (c, f) => {      // the chest: a bib of light fur, its edge in tufts
          if (f.side !== 'f' || f.kind === 'cap') return; const pts = [], step = 0.045, k = (y) => 0.86 * Math.min(1, (y - 0.95) / 0.07 + 0.35) * Math.min(1, (1.3 - y) / 0.1 + 0.3);
          for (let y = 0.96, i = 0; y <= 1.285; y += step, i++) pts.push([(i & 1 ? 0.78 : 1.06) * k(y) * f.hw, f.Y(y)]);
          c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); [...pts].reverse().forEach(([x, y]) => c.lineTo(-x, y)); c.closePath(); c.fill();
        }, { lip: 0.7 }) }) },
      { name: 'gown', wear: 'gown', tint: GOWN, rings: [[0.94, 0.345, 0.315, 0.13], [1.12, 0.3, 0.27, 0.11], [1.25, 0.26, 0.215, 0.09], [1.325, 0.16, 0.15, 0.06]],
        paint: garment({ color: GOWN, dots: { color: shade(GOWN, 0.14), r: 0.02, gap: 0.12, top: 1.22 }, hem: { y: 0.98, color: CREAM, scallop: 0.075 }, collar: { y: 1.265, color: CREAM, scallop: 0.07 }, buttons: { color: '#8a6aa8', ys: [1.2, 1.11, 1.03] } }) },
    ],
    arms: { x: 0.356, y: 1.18, upper: 0.3, fore: 0.3, w: 0.052, wF: 0.046, hand: 0.07, handLen: 0.13, out: 13 },
    neck: 1.33,
    head: { back: [-0.24, 0.17, 0.15, 0.27], wide: [-0.04, 0.31, 0.24, 0.27], base: [0.24, 0.14, 0.1, 0.17], tip: [0.58, 0.095, 0.07, 0.15] },
    ears: { h: 0.3, w: 0.085, x: 0.24, tilt: 20 }, eye: { color: '#e8b838' }, ruff: 0.24,
    tail: { at: [0, 0.88, -0.26], len: 0.8, w: 0.17, up: 118 },
    cap: { color: '#fbf5ea', frill: '#f8dfe2', band: '#e58fa0', wear: 'cap' },
    faces: ['sly', 'normal', 'lick', 'grin', 'roar', 'surprised', 'sleep', 'scared'] },
};

/** One figure from its spec: { group, hands, pose(p), setFace(name, open, level), wear(part, on), speakerPoints(), clips(), ... } */
export const buildFigure = (H, spec) => (spec.kind === 'animal' ? buildAnimal(H, spec) : buildPerson(H, spec));
