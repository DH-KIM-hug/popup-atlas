// 별주부전 / the cast and their props: every character is one spec for toy.js (colours, sizes, kinds of ear, arm,
// muzzle, tail) plus a decorate() for what only it has. Who they are follows 톡톡 동화극장's cast (never its art):
//   jara      자라 (별주부): an olive-green soft-shelled turtle, yellow plastron, a black court official's hat (사모)
//   rabbit    토끼: white, long ears lined pink, a cotton tail
//   king      용왕: a teal dragon in a red robe, gold crown, horns, long whiskers and a cream beard
//   doctor    잉어 의원: an orange carp in a slate-blue robe and a black cap; carries a clay medicine pot (약탕기)
//   octo      문어: a plum octopus, eight curling arms (two of them gesture)
//   crab      게: a red crab guard, eyes on stalks, big claws, a spear
//   gull      갈매기: white, grey wings, a yellow beak
//   squirrel  다람쥐: chestnut with a dark stripe and a bushy tail
//   boar      멧돼지: dark brown, a pink snout with tusks, a bristle ridge
//   sage      산신령: an old man in white, a long white beard, a gnarled staff
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';
import { buildToy, rad } from './toy.js';

export const INK = {
  ink: '#3a2014', eye: '#2b1a12', cream: '#fbf3dc', gold: '#e8b84a', goldDeep: '#c9952e', red: '#c8423a', redDeep: '#9e2f2a',
  jara: '#86a85a', jaraDeep: '#62853f', plastron: '#efd98a', shell: '#557f3c', shellLit: '#6f9a4a', shellRim: '#cdb86c', hat: '#2c2a2e',
  rabbit: '#f3eee4', rabbitDeep: '#ddd2c2', pink: '#f2aaa6', pinkDeep: '#e48c8a',
  dragon: '#4fa394', dragonLit: '#7cc2b0', dragonDeep: '#357d71', horn: '#eadcae', beard: '#f3e8c6',
  carp: '#ef8a3e', carpLit: '#f6a85c', robeBlue: '#6d84a6', robeBlueDeep: '#556b8c',
  octo: '#a5649c', octoLit: '#bf7fb4', octoDeep: '#83497c', sucker: '#f1d9e6',
  crab: '#d9553f', crabLit: '#ea7a5e', crabDeep: '#b13f2f', crabBelly: '#f4b48c',
  gull: '#f6f3ec', gullWing: '#a9b4bf', beak: '#f2c03c', orange: '#ee8a3a',
  squirrel: '#c8763c', squirrelDeep: '#9c5528', stripe: '#6e3e20', squirrelBelly: '#f6dfb8',
  boar: '#6e4c38', boarDeep: '#563a2a', snout: '#d2a08a', bristle: '#3e2a1e',
  skin: '#f2c9a0', robeWhite: '#f4f1ea', robeTrim: '#9fb0c4', beardWhite: '#fbfaf6', staff: '#8a6038', staffDeep: '#6a4628',
};

/** A card on a part of the toy, in that part's frame (the decorate hooks use it). */
const put = (P, draw, w, h, name, at, o = {}) => P.K.card(P.K.piece(draw, w, h, `${P.S.name} ${name}`, { layer: { depth: o.depth ?? 0.8 }, soft: o.soft ?? 0.18 }), { ...at, name: `${P.S.name} ${name}`, back: o.back ?? P.fur(P2.shade(o.backCol || P.S.coat, -0.1), 0.03), rim: o.rim });

// ---- the characters ------------------------------------------------------------------------------------------------------
export function buildJara(H, o = {}) {
  const S = {
    name: 'jara', k: o.k ?? 1.12, coat: INK.jara, coatDeep: INK.jaraDeep, belly: INK.plastron, cheek: '#e9a07a', faces: ['normal', 'proud', 'amazed', 'sly', 'worried', 'sad', 'happy'],
    body: { kind: 'pear', w: 0.7, h: 0.62, d: 0.5 },
    paintBody: (c, ink, S2, ol, w, h) => { c.fillStyle = ink(INK.jara); blob(c, ol); c.fillStyle = ink(INK.plastron); blob(c, sym([[0, h * 0.8], [w * 0.22, h * 0.74], [w * 0.3, h * 0.45], [w * 0.24, h * 0.12], [0, h * 0.04]])); line(c, ink, P2.shade(INK.plastron, -0.2), 0.012, [[-w * 0.25, h * 0.5], [w * 0.25, h * 0.5]], false); line(c, ink, P2.shade(INK.plastron, -0.2), 0.012, [[-w * 0.22, h * 0.28], [w * 0.22, h * 0.28]], false); line(c, ink, P2.shade(INK.plastron, -0.2), 0.012, [[0, h * 0.06], [0, h * 0.78]], false); },
    head: { kind: 'wide', w: 0.8, h: 0.62, d: 0.46, eye: [0.22, 0.56, 0.06] },
    muzzle: { kind: 'snout', w: 0.3, h: 0.16, y: 0.25, col: '#a9c47e', nostrils: true },
    arms: { kind: 'arm', len: 0.36, w: 0.11, col: INK.jara, hand: '#9cbc6c' }, feet: { col: '#9cbc6c', w: 0.16, l: 0.26 },
    tail: { kind: 'curl', col: INK.jara, size: 0.2, y: 0.1 }, headKeep: 0.85,
    decorate(P) {
      // the shell: a domed back plate behind the body (it lies on top when he swims or carries the rabbit) and its rim
      const sh = (c, ink) => { c.fillStyle = ink(INK.shellRim); D2.ell(c, 0, 0.42, 0.46, 0.42); c.fillStyle = ink(INK.shell); D2.ell(c, 0, 0.42, 0.41, 0.37); c.fillStyle = ink(INK.shellLit);
        for (const [x, y, r] of [[0, 0.42, 0.11], [-0.2, 0.55, 0.08], [0.2, 0.55, 0.08], [-0.2, 0.28, 0.08], [0.2, 0.28, 0.08], [0, 0.66, 0.07], [0, 0.18, 0.07]]) D2.poly(c, Array.from({ length: 6 }, (_, i) => [x + Math.cos(i * Math.PI / 3) * r, y + Math.sin(i * Math.PI / 3) * r])); };
      P.shell = put(P, sh, 0.98, 0.9, 'shell', { parent: P.tilt, y: P.Y(0.0), z: P.ZB - P.BD - 0.02, ry: Math.PI }, { backCol: INK.shell });
      // the shell's profile, a dome on the body's side card (one plane with it: drawn as the side card's twin, a hair aside)
      const prof = [[0.0, 0.05], [-0.1, 0.55], [-0.3, 0.72], [-0.48, 0.66], [-0.56, 0.4], [-0.5, 0.12], [-0.3, 0.0]];
      P.K.card([prof, (Pp) => { Pp.gradient(P2.shade(INK.shell, -0.05), P2.shade(INK.shell, 0.05), 0); Pp.layer((g) => { g.beginPath(); g.ellipse(-0.3, 0.38, 0.2, 0.26, 0, 0, 7); g.fill(); }, INK.shellLit, { depth: 0.6 }); Pp.innerShade('#1e2a10', { alpha: 0.2, blurPx: 7 }); }],
        { parent: P.tilt, y: P.Y(0.04), z: P.ZB - P.T / 2 - P.GAP - 0.06, x: 0, ry: PROFILE, name: 'jara shell side' });
      // the black official's hat (사모): a crown and two flat wings
      put(P, (c, ink) => { c.fillStyle = ink(INK.hat); blob(c, sym([[0, 0.3], [0.13, 0.29], [0.19, 0.2], [0.21, 0.04], [0, 0.0]])); D2.ell(c, -0.3, 0.17, 0.12, 0.05, -0.2); D2.ell(c, 0.3, 0.17, 0.12, 0.05, 0.2); c.fillStyle = ink('#4a4650', 'print'); D2.rect(c, -0.2, 0.02, 0.4, 0.05, 0.01); },
        0.86, 0.34, 'hat', { parent: P.head, y: P.HH - P.sink - 0.1, z: P.ZF + 0.02 }, { backCol: INK.hat });
    },
  };
  return buildToy(H, { ...S, ...o });
}
export function buildRabbit(H, o = {}) {
  return buildToy(H, {
    name: 'rabbit', k: o.k ?? 1.0, coat: INK.rabbit, coatDeep: INK.rabbitDeep, belly: '#fffaf2', cheek: '#f7b8b2', eyeCol: '#3a1f18', faces: ['normal', 'happy', 'shock', 'amazed', 'worried', 'proud', 'sly'],
    body: { kind: 'pear', w: 0.6, h: 0.56, d: 0.42 }, head: { kind: 'round', w: 0.8, h: 0.66, d: 0.46, eye: [0.22, 0.56, 0.06] },
    muzzle: { kind: 'snout', w: 0.28, h: 0.16, y: 0.25, col: '#fffaf4', nose: INK.pinkDeep },
    facePrint: (c, ink, { HW, HH }) => { for (const sx of [-1, 1]) for (const [y0, y1] of [[0.27, 0.3], [0.22, 0.2]]) line(c, ink, '#b7a89a', 0.01, [[sx * HW * 0.2, HH * y0], [sx * HW * 0.42, HH * y1]], false); },
    ears: { kind: 'long', w: 0.2, h: 0.62, inner: INK.pink, x: 0.17, y: 0.78, splay: 10 },
    arms: { kind: 'arm', len: 0.32, w: 0.1, col: INK.rabbit, hand: '#fffaf2' }, feet: { col: '#fffaf2', w: 0.16, l: 0.3 },
    tail: { kind: 'puff', col: '#fffdf8', size: 0.24, y: 0.14 }, ...o,
  });
}
export function buildKing(H, o = {}) {
  return buildToy(H, {
    name: 'king', k: o.k ?? 1.7, coat: INK.red, coatDeep: INK.redDeep, face: INK.dragon, faces: ['sad', 'normal', 'happy'], brows: true, browCol: '#2f6a5e', eyeCol: '#1f1a14',
    body: { kind: 'robe', w: 0.92, h: 0.74, d: 0.56 },
    paintBody: (c, ink, S, ol, w, h) => {
      c.fillStyle = ink(INK.red); blob(c, ol);
      c.fillStyle = ink(INK.gold); D2.poly(c, [[-w * 0.2, h * 0.98], [0, h * 0.62], [w * 0.2, h * 0.98], [w * 0.12, h * 0.99], [0, h * 0.76], [-w * 0.12, h * 0.99]]);    // the collar
      D2.rect(c, -w * 0.36, h * 0.38, w * 0.72, h * 0.07);                                                                       // the belt
      c.fillStyle = ink('#f4d27a'); D2.ell(c, 0, h * 0.53, w * 0.11, w * 0.11); c.fillStyle = ink(INK.dragon, 'print'); D2.ell(c, 0, h * 0.53, w * 0.06, w * 0.06);   // the badge
      c.fillStyle = ink(INK.gold); D2.rect(c, -w * 0.5, 0.0, w, h * 0.06);                                                       // the hem
    },
    head: { kind: 'wide', w: 0.98, h: 0.72, d: 0.6, eye: [0.21, 0.6, 0.052] },
    muzzle: { kind: 'snout', w: 0.46, h: 0.24, y: 0.22, col: INK.dragonLit, nostrils: true },
    facePrint: (c, ink, { HW, HH }) => { c.fillStyle = ink(INK.dragonDeep, 'print'); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) D2.ell(c, sx * HW * (0.3 + i * 0.05), HH * (0.86 - i * 0.07), 0.035, 0.024); },
    ears: { kind: 'point', w: 0.16, h: 0.42, col: INK.horn, x: 0.3, y: 0.82, splay: 22 },
    arms: { kind: 'sleeve', len: 0.4, w: 0.14, col: INK.red, trim: INK.gold, hand: INK.dragonLit, x: 0.38, at: 0.66 }, feet: null, headKeep: 0.8,
    decorate(P) {
      // the crown, the beard and the long whiskers
      put(P, (c, ink) => { c.fillStyle = ink(INK.gold); D2.poly(c, [[-0.2, 0], [0.2, 0], [0.22, 0.16], [0.13, 0.09], [0.07, 0.22], [0, 0.12], [-0.07, 0.22], [-0.13, 0.09], [-0.22, 0.16]]); c.fillStyle = ink('#e0503e', 'print'); D2.ell(c, 0, 0.06, 0.035, 0.035); c.fillStyle = ink('#5fb3d9', 'print'); D2.ell(c, -0.12, 0.05, 0.022, 0.022); D2.ell(c, 0.12, 0.05, 0.022, 0.022); },
        0.5, 0.26, 'crown', { parent: P.head, y: P.HH - P.sink - 0.06, z: P.ZF + 0.015 }, { backCol: INK.goldDeep });
      put(P, (c, ink) => { c.fillStyle = ink(INK.beard); blob(c, sym([[0, 0.3], [0.14, 0.28], [0.16, 0.16], [0.08, 0.04], [0, 0.0]])); line(c, ink, '#d9cba0', 0.012, [[0, 0.25], [0, 0.06]], false); },
        0.4, 0.34, 'beard', { parent: P.head, y: 0.22 * P.HH - P.sink - 0.3, z: P.ZF + 0.05 }, { backCol: INK.beard });
      put(P, (c, ink) => { c.fillStyle = ink(INK.beard); D2.rect(c, -0.07, 0.285, 0.14, 0.03); for (const sx of [-1, 1]) ribbon(c, [[sx * 0.04, 0.3], [sx * 0.3, 0.32], [sx * 0.52, 0.2], [sx * 0.62, 0.04]], 0.035, 0.016); },
        1.36, 0.42, 'whiskers', { parent: P.head, y: 0.22 * P.HH - P.sink - 0.1, z: P.ZF + 0.035 }, { backCol: INK.beard });
    },
    ...o,
  });
}
export function buildDoctor(H, o = {}) {
  return buildToy(H, {
    name: 'doctor', k: o.k ?? 1.15, coat: INK.robeBlue, coatDeep: INK.robeBlueDeep, face: INK.carp, faces: ['normal', 'happy'], eyeCol: '#1f1a14',
    body: { kind: 'robe', w: 0.72, h: 0.66, d: 0.46 },
    paintBody: (c, ink, S, ol, w, h) => { c.fillStyle = ink(INK.robeBlue); blob(c, ol); c.fillStyle = ink('#e8dcc0'); D2.poly(c, [[-w * 0.16, h * 0.98], [0, h * 0.6], [w * 0.16, h * 0.98], [w * 0.08, h * 0.99], [0, h * 0.74], [-w * 0.08, h * 0.99]]); D2.rect(c, -w * 0.33, h * 0.36, w * 0.66, h * 0.05); },
    head: { kind: 'fish', w: 0.84, h: 0.7, d: 0.6, eye: [0.25, 0.58, 0.075] },
    muzzle: { kind: 'lips', w: 0.3, h: 0.2, y: 0.18, col: INK.carpLit, lip: '#f2a37a' },
    facePrint: (c, ink, { HW, HH }) => { c.fillStyle = ink(P2.shade(INK.carp, 0.12), 'print'); for (let r = 0; r < 2; r++) for (let i = -2; i <= 2; i++) { const x = i * HW * 0.13 + (r % 2) * HW * 0.065, y = HH * (0.88 - r * 0.1); c.beginPath(); c.arc(x, y, HW * 0.06, Math.PI, 0); c.fill(); } },
    arms: { kind: 'fin', len: 0.34, w: 0.16, col: INK.carpLit }, feet: { col: INK.carpLit, w: 0.16, l: 0.24 }, tail: { kind: 'fish', col: INK.carpLit, size: 0.24, y: 0.12 },
    decorate(P) {
      put(P, (c, ink) => { c.fillStyle = ink(INK.carp); blob(c, [[-0.18, 0], [0.18, 0], [0.1, 0.16], [-0.04, 0.24], [-0.16, 0.14]]); c.fillStyle = ink(P2.shade(INK.carp, -0.15), 'print'); for (const x of [-0.08, 0, 0.08]) D2.rect(c, x - 0.008, 0.02, 0.016, 0.14); },
        0.42, 0.28, 'dorsal fin', { parent: P.head, y: P.HH - P.sink - 0.06, z: P.ZF - 0.07 }, { backCol: INK.carp });
      put(P, (c, ink) => { c.fillStyle = ink('#2c2a2e'); blob(c, sym([[0, 0.16], [0.16, 0.15], [0.2, 0.06], [0.22, 0.0], [0, 0.0]])); },
        0.48, 0.2, 'cap', { parent: P.head, y: P.HH - P.sink - 0.06, z: P.ZF + 0.02 }, { backCol: '#2c2a2e' });
    },
    ...o,
  });
}
export function buildOcto(H, o = {}) {
  return buildToy(H, {
    name: 'octo', k: o.k ?? 1.12, coat: INK.octo, coatDeep: INK.octoDeep, cheek: '#e58fae', faces: ['proud', 'cross', 'normal', 'happy'], eyeCol: '#22161c',
    body: { kind: 'round', w: 0.86, h: 0.42, d: 0.5 },
    paintBody: (c, ink, S, ol, w, h) => {
      c.fillStyle = ink(INK.octo);
      for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6 - 0.5, x0 = u * w * 0.5, x1 = u * w * 1.05, cur = (u < 0 ? -1 : 1) * 0.07; ribbon(c, [[x0, h * 0.95], [x0 + u * 0.12, h * 0.45], [x1, h * 0.12], [x1 + cur, 0.03], [x1 + cur * 1.8, 0.08]], (k) => 0.12 * (1 - 0.65 * k)); }
      c.fillStyle = ink(INK.sucker, 'print'); for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6 - 0.5; for (const k of [0.3, 0.55]) D2.ell(c, u * w * (0.5 + 0.55 * k * 1.2), h * (0.9 - k), 0.018, 0.016); }
    },
    head: { kind: 'dome', w: 0.84, h: 0.86, d: 0.62, sink: 0.12, eye: [0.2, 0.38, 0.064] },
    muzzle: { kind: 'plain', w: 0.24, h: 0.14, y: 0.12, col: INK.octoLit },
    facePrint: (c, ink, { HW, HH }) => { c.fillStyle = ink(P2.shade(INK.octo, 0.12), 'print'); for (const [x, y, r] of [[-0.18, 0.78, 0.05], [0.12, 0.84, 0.035], [0.2, 0.68, 0.03]]) D2.ell(c, x * HW, y * HH, r, r); },
    arms: { kind: 'arm', len: 0.42, w: 0.11, col: INK.octo, hand: INK.octoLit, x: 0.36, at: 0.66 }, feet: null, neckY: 0.36,
    ...o,
  });
}
export function buildCrab(H, o = {}) {
  return buildToy(H, {
    name: 'crab', k: o.k ?? 1.25, coat: INK.crab, coatDeep: INK.crabDeep, face: INK.crab, faces: ['happy', 'normal'], eyeCol: '#1f1414', faceLit: true,
    body: { kind: 'none', w: 0.9, h: 0.2, d: 0.4 },
    head: { kind: 'wide', w: 1.1, h: 0.56, d: 0.66, sink: 0.0, eye: [0.17, 1.12, 0.06] },
    facePrint: (c, ink, { HW, HH, ex, ey, er }) => {
      c.fillStyle = ink(INK.crabDeep); for (const sx of [-1, 1]) ribbon(c, [[sx * ex * 0.9, HH * 0.82], [sx * ex, ey - er]], 0.05, 0.04);
      c.fillStyle = ink('#fffaf0'); for (const sx of [-1, 1]) D2.ell(c, sx * ex, ey, er * 1.45, er * 1.5);
      c.fillStyle = ink(INK.crabLit, 'print'); for (const [x, y] of [[-0.3, 0.55], [0.28, 0.6], [0, 0.72], [-0.1, 0.45], [0.16, 0.42]]) D2.ell(c, x * HW, y * HH, 0.035, 0.03);
    },
    muzzle: { kind: 'plain', w: 0.3, h: 0.14, y: 0.24, col: INK.crabBelly },
    arms: { kind: 'claw', len: 0.36, w: 0.2, col: INK.crab, hand: INK.crabLit, x: 0.6, at: 0.3 }, feet: null, neckY: 0.12,
    decorate(P) {
      // three small legs a side, on the shell's flanks
      for (const sd of [-1, 1]) {
        const p = pivot(P.tilt, sd * 0.42, P.Y(0.22), 0.05, `crab legs ${sd}`); p.rotation.y = sd * rad(40);
        put(P, (c, ink) => { c.fillStyle = ink(INK.crabDeep); for (let i = 0; i < 3; i++) ribbon(c, [[sd * 0.02, 0.24 - i * 0.03], [sd * (0.2 + i * 0.03), 0.2 - i * 0.04], [sd * (0.28 + i * 0.02), 0.02]], 0.05, 0.03); }, 0.7, 0.3, `legs ${sd}`, { parent: p, y: 0, z: 0 }, { backCol: INK.crabDeep });
      }
    },
    ...o,
  });
}
export function buildGull(H, o = {}) {
  return buildToy(H, {
    name: 'gull', k: o.k ?? 1.0, coat: INK.gull, coatDeep: '#ddd8cc', belly: '#ffffff', faces: ['happy', 'normal'], eyeCol: '#1f1a14',
    body: { kind: 'pear', w: 0.6, h: 0.62, d: 0.6 }, head: { kind: 'round', w: 0.62, h: 0.56, d: 0.5, eye: [0.22, 0.58, 0.06] },
    muzzle: { kind: 'beak', w: 0.24, h: 0.2, y: 0.18, col: INK.beak, z: 0.07 },
    arms: { kind: 'wing', len: 0.5, w: 0.22, col: INK.gullWing, x: 0.3, at: 0.86 }, feet: { col: INK.orange, w: 0.16, l: 0.22 }, tail: { kind: 'fish', col: '#c9d0d6', size: 0.24, y: 0.2 }, ...o,
  });
}
export function buildSquirrel(H, o = {}) {
  return buildToy(H, {
    name: 'squirrel', k: o.k ?? 0.95, coat: INK.squirrel, coatDeep: INK.squirrelDeep, belly: INK.squirrelBelly, cheek: '#f0a080', faces: ['happy', 'normal'],
    body: { kind: 'pear', w: 0.56, h: 0.56, d: 0.4 }, head: { kind: 'round', w: 0.72, h: 0.62, d: 0.44, eye: [0.22, 0.56, 0.065] },
    muzzle: { kind: 'snout', w: 0.26, h: 0.15, y: 0.25, col: INK.squirrelBelly, nose: '#4a2a1a' },
    facePrint: (c, ink, { HW, HH }) => { c.fillStyle = ink(INK.stripe, 'print'); D2.rect(c, -0.025, HH * 0.72, 0.05, HH * 0.26, 0.02); },
    ears: { kind: 'round', w: 0.18, h: 0.22, inner: '#f2b48e', tuft: INK.stripe, x: 0.26, y: 0.84, splay: 14 },
    arms: { kind: 'arm', len: 0.28, w: 0.09, col: INK.squirrel, hand: INK.squirrelBelly }, feet: { col: INK.squirrelDeep, w: 0.14, l: 0.24 },
    tail: { kind: 'bushy', col: INK.squirrel, tip: '#e3a56a', size: 0.42, y: 0.08 }, ...o,
  });
}
export function buildBoar(H, o = {}) {
  return buildToy(H, {
    name: 'boar', k: o.k ?? 1.15, coat: INK.boar, coatDeep: INK.boarDeep, belly: '#8c6a52', faces: ['normal', 'happy'], brows: true, browCol: '#2e1e14', eyeCol: '#1a120c',
    body: { kind: 'round', w: 0.82, h: 0.62, d: 0.66 }, head: { kind: 'wide', w: 0.86, h: 0.66, d: 0.6, eye: [0.2, 0.6, 0.052] },
    muzzle: { kind: 'snout', w: 0.36, h: 0.24, y: 0.16, col: INK.snout, nostrils: true, tusks: true },
    ears: { kind: 'point', w: 0.2, h: 0.26, inner: '#a87862', x: 0.32, y: 0.84, splay: 30 },
    arms: { kind: 'arm', len: 0.3, w: 0.13, col: INK.boarDeep, hand: '#3e2a1e', x: 0.38 }, feet: { col: '#3e2a1e', w: 0.17, l: 0.24 },
    tail: { kind: 'curl', col: INK.boarDeep, size: 0.24, y: 0.3 },
    decorate(P) {
      // the bristle ridge, down the back of the head (a profile card behind the skull)
      const pts = [[0, 0]]; for (let i = 0; i <= 8; i++) pts.push([-0.04 - i * 0.07, (i % 2 ? 0.08 : 0.15) - i * 0.006]); pts.push([-0.6, 0]);
      P.K.card([pts, (Pp) => { Pp.fill(INK.bristle); Pp.innerShade('#000', { alpha: 0.2, blurPx: 5 }); }], { parent: P.head, y: P.HH - P.sink - 0.06, z: P.ZF - 0.12, ry: PROFILE, name: 'boar bristles' });
    },
    ...o,
  });
}
export function buildSage(H, o = {}) {
  return buildToy(H, {
    name: 'sage', k: o.k ?? 1.4, coat: INK.robeWhite, coatDeep: '#d9d4c8', face: INK.skin, cheek: '#efa88e', faces: ['happy', 'normal'], brows: true, browCol: '#ffffff', eyeCol: '#2a1c14',
    body: { kind: 'robe', w: 0.8, h: 0.78, d: 0.5 },
    paintBody: (c, ink, S, ol, w, h) => { c.fillStyle = ink(INK.robeWhite); blob(c, ol); c.fillStyle = ink(INK.robeTrim); D2.poly(c, [[-w * 0.16, h * 0.98], [w * 0.06, h * 0.4], [w * 0.14, h * 0.42], [-w * 0.06, h * 0.99]]); D2.rect(c, -w * 0.36, h * 0.42, w * 0.72, h * 0.05); D2.rect(c, -w * 0.5, 0.0, w, h * 0.05); },
    head: { kind: 'round', w: 0.7, h: 0.66, d: 0.5, eye: [0.2, 0.6, 0.05] },
    muzzle: { kind: 'plain', w: 0.26, h: 0.14, y: 0.3, col: INK.skin, z: 0.05 },
    arms: { kind: 'sleeve', len: 0.4, w: 0.13, col: INK.robeWhite, trim: INK.robeTrim, hand: INK.skin, x: 0.34, at: 0.86 }, feet: null,
    decorate(P) {
      // a long white beard below the mouth, white hair and a topknot
      put(P, (c, ink) => { c.fillStyle = ink(INK.beardWhite); blob(c, sym([[0, 0.5], [0.2, 0.47], [0.22, 0.3], [0.12, 0.08], [0, 0.0]])); line(c, ink, '#e2ddd2', 0.012, [[0, 0.44], [0, 0.06]], false); line(c, ink, '#e2ddd2', 0.01, [[-0.09, 0.42], [-0.05, 0.12]], false); line(c, ink, '#e2ddd2', 0.01, [[0.09, 0.42], [0.05, 0.12]], false); },
        0.5, 0.54, 'beard', { parent: P.head, y: 0.3 * P.HH - P.sink - 0.5, z: P.ZF + 0.035 }, { backCol: INK.beardWhite });
      put(P, (c, ink) => { c.fillStyle = ink(INK.beardWhite); blob(c, sym([[0, 0.3], [0.08, 0.3], [0.1, 0.2], [0.3, 0.12], [0.37, 0.0], [0, 0.03]])); c.fillStyle = ink('#c9a24a', 'print'); D2.rect(c, -0.06, 0.16, 0.12, 0.03); },
        0.8, 0.34, 'hair', { parent: P.head, y: P.HH - P.sink - 0.14, z: P.ZF - 0.03 }, { backCol: INK.beardWhite });
    },
    ...o,
  });
}

// ---- props (each a function with options; a prop is a group to parent where the story needs it) ------------------------
const propKit = (toy) => toy.parts;
/** A held prop: a group on the toy's hand (i = 0 left, 1 right). */
export function handOf(toy, i = 1) { const P = toy.parts, A = P.S.arms; return pivot(P.arms[i], 0, -A.len * 0.93, 0.05, `${P.S.name} hand ${i}`); }
/** The court painter's rabbit picture: a sheet with two rollers and the rabbit drawn on it (long ears, short tail). */
export function scrollProp(toy, parent, { w = 0.62, h = 0.5 } = {}) {
  const P = propKit(toy);
  return put(P, (c, ink) => {
    c.fillStyle = ink('#f7efd8'); D2.rect(c, -w / 2, 0.04, w, h - 0.08);
    c.fillStyle = ink('#8a5a34'); D2.rect(c, -w / 2 - 0.03, h - 0.06, w + 0.06, 0.05, 0.02); D2.rect(c, -w / 2 - 0.03, 0.0, w + 0.06, 0.05, 0.02);
    c.fillStyle = ink('#5a4a40', 'print'); D2.ell(c, 0, h * 0.36, w * 0.18, h * 0.16); D2.ell(c, w * 0.02, h * 0.58, w * 0.12, h * 0.1); D2.ell(c, -w * 0.05, h * 0.78, w * 0.035, h * 0.13, -0.15); D2.ell(c, w * 0.08, h * 0.78, w * 0.035, h * 0.13, 0.15); D2.ell(c, -w * 0.2, h * 0.3, w * 0.05, h * 0.05);
    c.fillStyle = ink('#c8423a', 'print'); D2.rect(c, w * 0.3, h * 0.12, w * 0.07, w * 0.07);
  }, w + 0.1, h + 0.02, 'scroll', { parent, y: -0.12, z: 0.06 }, { backCol: '#f0e4c4', depth: 0.5 });
}
/** The carp doctor's clay medicine pot (약탕기): a round pot, a spout, a lid. */
export function potProp(toy, parent) {
  const P = propKit(toy);
  return put(P, (c, ink) => { c.fillStyle = ink('#8a5a3a'); blob(c, sym([[0, 0.34], [0.1, 0.33], [0.17, 0.24], [0.18, 0.1], [0.12, 0.0], [0, 0.0]])); ribbon(c, [[0.15, 0.2], [0.27, 0.27], [0.32, 0.33]], 0.06, 0.04); c.fillStyle = ink('#a8744c'); D2.ell(c, 0, 0.34, 0.11, 0.035); c.fillStyle = ink('#6e4428'); D2.ell(c, 0, 0.39, 0.03, 0.025); },
    0.76, 0.46, 'pot', { parent, y: -0.2, z: 0.07 }, { backCol: '#6e4428', depth: 0.6 });
}
/** The sage's medicine: a gourd bottle (호리병) with a red cord. */
export function gourdProp(toy, parent) {
  const P = propKit(toy);
  return put(P, (c, ink) => { c.fillStyle = ink('#e6c26a'); D2.ell(c, 0, 0.1, 0.11, 0.1); D2.ell(c, 0, 0.25, 0.07, 0.07); c.fillStyle = ink('#c8423a'); D2.rect(c, -0.07, 0.17, 0.14, 0.025); c.fillStyle = ink('#8a5a34'); D2.rect(c, -0.025, 0.31, 0.05, 0.05, 0.01); },
    0.3, 0.4, 'gourd', { parent, y: -0.16, z: 0.07 }, { backCol: '#c9a24a', depth: 0.6 });
}
/** The crab guard's spear. */
export function spearProp(toy, parent, { len = 1.5 } = {}) {
  const P = propKit(toy);
  return put(P, (c, ink) => { c.fillStyle = ink('#8a6038'); D2.rect(c, -0.02, 0, 0.04, len); c.fillStyle = ink('#d8d4cc'); D2.poly(c, [[-0.06, len], [0.06, len], [0, len + 0.2]]); c.fillStyle = ink('#c8423a'); D2.ell(c, 0, len - 0.04, 0.05, 0.03); },
    0.2, len + 0.24, 'spear', { parent, y: -len * 0.45, z: 0.06 }, { backCol: '#6a4628', depth: 0.5 });
}
/** The sage's gnarled staff. */
export function staffProp(toy, parent, { len = 1.4 } = {}) {
  const P = propKit(toy);
  return put(P, (c, ink) => { c.fillStyle = ink(INK.staff); ribbon(c, [[0, 0], [0.02, len * 0.5], [-0.02, len * 0.9], [0.06, len]], 0.05, 0.04); D2.ell(c, 0.06, len, 0.07, 0.06); c.fillStyle = ink('#e6c26a'); D2.ell(c, -0.06, len * 0.86, 0.06, 0.05); D2.ell(c, -0.06, len * 0.78, 0.075, 0.065); },
    0.3, len + 0.12, 'staff', { parent, y: -len * 0.55, z: 0.07 }, { backCol: INK.staffDeep, depth: 0.5 });
}
