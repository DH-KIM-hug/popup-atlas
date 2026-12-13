// 브레멘 음악대 / the cast of this tale: the shared builders (cast.js) with this tale's options.
import { buildBeast, buildBird, buildPerson } from './cast.js';

export function buildCast(H) {
  const donkey = buildBeast(H, { name: 'donkey', L: 1.9, Hb: 0.85, Wb: 0.62, legH: 0.9, legW: 0.22, faceW: 0.66, faceH: 0.9, neckH: 0.5, ear: 'long', earL: 0.62, tail: 'tuft',
    col: { coat: '#a7a3ab', lit: '#bdb9c1', deep: '#8a8690', belly: '#ece6dc', muzzle: '#e9e1d4', earIn: '#f2bdb2', mane: '#5a525e', hoof: '#4e4248' } });
  const dog = buildBeast(H, { name: 'dog', L: 1.25, Hb: 0.56, Wb: 0.5, legH: 0.5, legW: 0.17, faceW: 0.6, faceH: 0.6, neckH: 0.28, ear: 'flop', earL: 0.42, tail: 'wag',
    col: { coat: '#c98f52', lit: '#dba468', deep: '#a8703c', belly: '#f2e2c4', muzzle: '#f4e6cc', earIn: '#8a5a32', hoof: '#6a4a30', nose: '#2e201a' } });
  const cat = buildBeast(H, { name: 'cat', L: 1.0, Hb: 0.42, Wb: 0.4, legH: 0.4, legW: 0.13, faceW: 0.56, faceH: 0.5, neckH: 0.22, ear: 'point', earL: 0.26, tail: 'long', stripes: 4,
    col: { coat: '#e59a4a', lit: '#f2b062', deep: '#c27a34', belly: '#f8ead2', muzzle: '#f8ecd8', earIn: '#f4b4a8', hoof: '#f2e2c8', nose: '#e0767a' } });
  const rooster = buildBird(H, { name: 'rooster', size: 1.05 });
  const miller = buildPerson(H, { name: 'miller', size: 1.0, hat: 'cap', moustache: true, apron: true, seed: 1, col: { coat: '#8aa0b8', coatDeep: '#6a809a', hat: '#f4ecdc', trousers: '#6a5a48', hair: '#8a7a6a', beard: '#9a8a7a', skin: '#f2c8a2' } });
  const boss = buildPerson(H, { name: 'boss', size: 1.12, hat: 'band', beard: true, seed: 2, col: { coat: '#7a4a6a', coatDeep: '#5a3450', hat: '#c23a2e', trousers: '#3a3440', hair: '#3a2a24', beard: '#3a2a24', skin: '#e8b890' } });
  const robber = buildPerson(H, { name: 'robber', size: 0.98, hat: 'beanie', mask: true, seed: 3, col: { coat: '#4a5a6a', coatDeep: '#34404e', hat: '#5a6a3a', trousers: '#3a3440', hair: '#4a3a2a', skin: '#f0c49a' } });
  const robber3 = buildPerson(H, { name: 'robber3', size: 0.94, hat: 'cap', mask: true, seed: 4, col: { coat: '#6a5a3a', coatDeep: '#4e4028', hat: '#3a4a6a', trousers: '#2e2a30', hair: '#2a2018', skin: '#e4b48c' } });
  const all = { donkey, dog, cat, rooster, miller, boss, robber, robber3 };
  for (const m of Object.values(all)) H.scene.add(m.group);
  return { all, ...all };
}
