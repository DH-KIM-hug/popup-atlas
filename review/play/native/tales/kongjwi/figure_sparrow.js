// Chestnut cap, pale cheek patches and dark-tipped folded wings.
import { buildBird } from '../../cast/bird.js';

const sparrow = {
  height: 0.64, ppu: 150, faces: ['happy'],
  col: { body: '#b67c4d', head: '#975531', belly: '#ffedc9', patch: '#ffe1ac',
    wing: '#88502e', wingTip: '#522f25', beak: '#ef9b31', legs: '#cf782f' },
  bodyY: 0.78,
  body: [[-0.72, 0.19, 0.2, 0.12], [-0.26, 0.49, 0.47, 0], [0.28, 0.5, 0.51, 0], [0.63, 0.33, 0.32, 0.07]],
  neck: { at: [0.17, 0.36] }, head: { r: 0.55, mask: true },
  eye: { r: 0.105 }, beak: { len: 0.32, w: 0.16, h: 0.11 },
  wing: { at: [0.48, 0.27, 0.21], len: 0.67, span: 0.8 },
  tail: { at: [0.16, -0.64], len: 0.58, up: -24 }, legs: { len: 0.46, toe: 0.28 },
};

export const buildSparrows = (H, count) => Array.from({ length: count }, (_, i) =>
  buildBird(H, { ...sparrow, name: `sparrow ${i}`, seed: 7500 + i }));
