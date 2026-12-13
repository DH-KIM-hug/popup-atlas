import { buildQuadruped } from './cast_quadruped.js';

// A broad charcoal ox with a cream muzzle and upturned horns.
export const buildOx = (H) => buildQuadruped(H, {
  name: 'ox', height: 3.6, seed: 7300, faces: ['kind', 'moo', 'happy'],
  coat: '#46404a', coatDeep: '#302936', coatLit: '#69616a', light: '#e7bd99',
  trunk: { rings: [[-1.04, 0.34, 0.36, 1.12], [-0.72, 0.47, 0.53, 1.12],
    [0.2, 0.5, 0.56, 1.11], [0.68, 0.47, 0.59, 1.17], [0.96, 0.35, 0.41, 1.18]] },
  legs: { hipX: 0.26, hindZ: -0.68, foreZ: 0.65, thigh: 0.48, shin: 0.43, foot: 0.16,
    w: 0.11, ankle: 0.082, thighW: 0.16, hoof: { color: '#a88973', w: 0.12 } },
  neck: { y: 1.41, z: 0.81, len: 0.5, w: 0.33, h: 0.35 },
  head: { back: [-0.27, 0.31, 0.32, 0], wide: [0.02, 0.46, 0.44, 0],
    base: [0.45, 0.34, 0.235, -0.08], tip: [0.72, 0.32, 0.19, -0.1], pitch: 16 },
  horns: { len: 0.43, out: 58 }, ears: { h: 0.36, droop: 18 }, tuft: {}, tail: { len: 1.1 },
});
