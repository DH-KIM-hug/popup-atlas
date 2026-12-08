// 미운 아기 오리 (the ugly duckling): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A grey hatchling who never looks like the others, through a year of seasons on one pond, until he sees a
//           swan in the water. A picture book for small children on an iPad, played straight through (no taps): warm,
//           gentle, a little sad in the middle, bright at the end. Voice, script and who the cast are come from 톡톡
//           동화극장 (its recordings, word for word; its cast as the brief for who they are, never its art). Must not:
//           felt or plush, a pale sticker rim, a flat house front, teaching, taps, counting, a closing moral.
// SUBJECT   The twist: one pond, re-dressed by the seasons, holds the whole year; the hero changes from a grey ball
//           of down to a young bird to a swan (three paper models, swapped while he is out of sight).
//           First look: the cream mother on a straw nest at the edge of a teal pond, five eggs under her.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units), the print tooth at 30 %, setPrintScale(1.5): the lens comes within 5 units.
// PALETTE   meadow #b9cf86 / #a9c477 / #93b166, sandy bank #d9cfa0, pond lagoon #2f7f96 turquoise #3fa7a2 aqua
//           #86cfd2, swamp #3d6f6a, reeds #8aa45a #6a8446 with cattails #7a5132; summer greens #8cbf5a #5e8c5a;
//           autumn tangerine #f28c28 persimmon #e8703a bean red #a93b32 marigold #f5b700; winter snow #f4f6fa with
//           lilac-blue shade #cdd4e6, ice #cfe6f0; spring blossom #f2a7b5 #e8a0b8 magenta #c2397a; barn red #a93b32,
//           planks #b98a5c, stove iron #3c3936 with fire #f5a64b. The cast: cream mother #f1e8d4 + orange bill, yolk
//           ducklings #f4cf4a, the grey hatchling #9b9a95, the young bird #cdcac2, white swans #f6f3ec, brown-grey
//           geese with dark heads, a russet hen and rooster, a blue-grey tabby, the farmer's red cap and brown coat.
// LIGHT     lion_mouse's warm key #ffe2bd from the upper left, a little toward the lens, fill 0.27 of it, soft amber
//           shadows (lilac on the snow comes from the snow's own print); the stove is the room's only warm glow.
// LENS      fov 26; wides at pitch 34-42 from 26-42 units; mediums 22-30 deg at 9-15; closes 14-26 deg at 5-7.6 (the
//           ducklings' eye level). Sharp band ~0.36-0.5 on whoever speaks, blur to 14 px@1080.
// FORMAT    iPad landscape 1180x820 @2x (the player's frame). 60 steps a second on one clock; ~9 minutes.
// GROUND    One printed meadow page: the pond's sandy bank, the swamp's mud, the yard's dirt, the room's plank floor,
//           paths between; laid sheets on it: the pond and the swamp (water), the snow (the frozen pond printed in it),
//           the rug, the swan's reflection, ripple rings.
// LAYOUT    Four places on one page, left to right: marsh (x -32) | pond (x 0) | farm yard (x 30) | grandma's room
//           (x 60). The lens travels between them over the page during the scene leads.
//   SETS    pond (reeds, rocks, the nest, bushes, far hills; always up) + one dressing per season at the same spots:
//           summer (green trees, flowers) R01-R02, autumn (red and orange trees, leaf piles) R06, winter (bare trees
//           with snow, drifts, + the snow sheet) R07, spring (blossom trees, flowers) R09-R11;
//           farm (a barn and a hen house, both boxFold + back wall: closed all round; fences, bales) R03;
//           marsh (reeds 2-5 units against a 0.7-unit duckling, the swamp's ring of reeds) R04-R05;
//           cabin (plank walls on three sides with a window on the snow, the stove: a solid prismFold box with its
//           pipe, a rocking chair, a basket, the hen's straw box) R08.
//   MAP     R01 nest/pond: mom, 4 ducklings, grey hatchling | R02 pond: the line swimming | R03 farm: hen, rooster,
//           ducklings ('ducks'), mom, hero | R04 marsh: hero alone | R05 marsh: hero, 3 young geese | R06 pond
//           autumn: young hero, 2 swans flying over | R07 pond winter: young hero, the farmer | R08 cabin: farmer,
//           grandma, cat, hen, young hero | R09 pond spring: young hero | R10 pond: the swan hero | R11 pond: the swan
//           hero, 2 swans; mom and the ducklings far off on the far bank.
// CAST      buildBird (one model, options per kind: duckling, duck, goose, swan, hen, rooster: colours, neck, legs,
//           comb, plume, tuft, a shell cap), buildCat, buildPerson (the farmer; grandma = other options). Replacement
//           face and bill / mouth cards for every expression the lines use; the bill opens on the clip's envelope.
// MOTION    Sets rise and fold on the kit's hinges in waves; ducks waddle (roll and step) on land and swim (lowered,
//           feet hidden, a ripple ring) on water; hops, dives, flaps, flight on pivots. One continuous camera path.
// LIFE      summer motes and butterflies; autumn leaves; snow; spring petals (each a paper-life layer, on in its season).
// SOUND     Voice leads (톡톡 recordings). Beds: birds, breeze, the winter gust; music home / build / wolf, ducked
//           7 dB under a voice; paper flaps on every set wave; pops, splashes (bubbles), thuds, rustles.
// BANNED    felt, sticker rims, flat house fronts, smoke or steam from cold things, taps, counting, a spoken moral
//           (cut: R10_reflect:5, R11_family:7 - tools/native/cuts/ugly_duckling.json).
// QA        expressions sheet; one frame per line; stills across the film.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale, cloneMaterial } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildBird, BIRD_FACES } from './bird.js';
import { buildCat, buildPerson, CAT_FACES, PERSON_FACES } from './folk.js';
import { buildEgg, buildShellCap, buildTear, buildShard } from './props.js';
import { buildWorld, C } from './world.js';
import { INK } from './ink.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { mom: '엄마 오리', rooster: '수탉', ducks: '오리들', geese: '기러기들', farmer: '농부 할아버지', cat: '고양이', hen: '암탉', hero: '아기 오리', swan: '백조' } });

{ // the print tooth flattened before the first print (lion_mouse's numbers)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -50, x1: 74, z0: -30, z1: 24 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 42, fov: 26, target: [0, 1.0, 0.6] },
  testView: { dist: 12, target: [-6.6, 0.6, 5.0] },
  light: { target: new THREE.Vector3(1, 0, 1), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8b880', shadowExtent: 30, distance: 90, leak: '#a0602c' },
  lens: { haze: '#d6dcc0', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // the quiet sheet
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);

// ---- the cast ------------------------------------------------------------------------------------------------------------
const B = (o) => buildBird(H, o);
const duckling = (i) => B({ kind: 'duckling', name: `duckling ${i}`, col: INK.chick, lit: INK.chickLit, deep: INK.chickDeep, billCol: INK.bill, billDeep: INK.billDeep, scale: 0.7, faces: ['calm', 'happy', 'joy', 'smug', 'sorry', 'surprised', 'sleep'] });
const swan = (name, scale, faces) => B({ kind: 'swan', name, col: INK.swan, lit: INK.swanLit, deep: INK.swanDeep, billCol: INK.swanBill, billDeep: '#c96a24', feet: '#3a3430', scale, faces });
const goose = (i) => B({ kind: 'goose', name: `goose ${i}`, col: INK.goose, lit: INK.gooseLit, deep: INK.gooseDeep, headCol: INK.gooseHead, neckCol: INK.gooseHead, cheek: INK.ring, ring: true, billCol: INK.gooseBill, billDeep: '#262220', feet: '#3a3430', scale: 0.85, faces: ['calm', 'happy', 'joy', 'surprised'] });
const cast = {
  mom: B({ kind: 'duck', name: 'mother duck', col: INK.mom, lit: INK.momLit, deep: INK.momDeep, billCol: INK.bill, billDeep: INK.billDeep, feet: INK.feet, bar: INK.bar, scale: 1.6, faces: ['calm', 'happy', 'joy', 'kind', 'sad', 'surprised'] }),
  d1: duckling(1), d2: duckling(2), d3: duckling(3), d4: duckling(4),
  heroB: B({ kind: 'duckling', name: 'grey duckling', col: INK.grey, lit: INK.greyLit, deep: INK.greyDeep, billCol: INK.heroBill, billDeep: '#4e4944', feet: '#8a8078', tuft: INK.greyDeep, cap: true, blush: false, scale: 0.9, faces: ['calm', 'happy', 'joy', 'sad', 'cry', 'scared', 'surprised', 'sleep', 'wonder', 'kind'] }),
  heroY: B({ kind: 'duck', name: 'young bird', col: INK.young, lit: INK.youngLit, deep: INK.youngDeep, billCol: INK.youngBill, billDeep: '#6a5e52', feet: '#8a8078', neck: 0.3, scale: 1.1, faces: ['calm', 'happy', 'joy', 'sad', 'scared', 'surprised', 'sleep', 'wonder', 'laugh'] }),
  heroS: swan('the swan', 1.3, ['calm', 'happy', 'joy', 'surprised', 'wonder']),
  swanA: swan('swan a', 1.35, ['calm', 'happy', 'kind']), swanB: swan('swan b', 1.3, ['calm', 'happy', 'kind']),
  g1: goose(1), g2: goose(2), g3: goose(3),
  hen: B({ kind: 'hen', name: 'hen', col: INK.hen, lit: INK.henLit, deep: INK.henDeep, billCol: INK.beak, billDeep: INK.beakDeep, feet: INK.beak, scale: 1.2, faces: ['calm', 'happy', 'sad', 'surprised', 'laugh'] }),
  rooster: B({ kind: 'rooster', name: 'rooster', col: INK.rooster, lit: INK.roosterLit, deep: INK.roosterDeep, billCol: INK.beak, billDeep: INK.beakDeep, feet: INK.beak, scale: 1.3, faces: ['calm', 'smug', 'sorry', 'surprised'] }),
  cat: buildCat(H, { scale: 1.1 }),
  farmer: buildPerson(H, { scale: 0.95, name: 'farmer' }),
  grandma: buildPerson(H, { scale: 0.9, name: 'grandma', coat: INK.dress, coatDeep: P2.shade(INK.dress, -0.15), beard: false, scarf: null, bun: true, shawl: INK.shawl, apron: INK.apron, legs: INK.dress }),
};
for (const a of Object.values(cast)) { a.group.visible = false; H.scene.add(a.group); }
cast.heroY.sc = cast.heroY.group.children[0];
// white paper under a warm key reads as kraft: the swans' cards get a faint cool glow of their own so they read white
for (const n of ['heroS', 'swanA', 'swanB']) cast[n].group.traverse((o) => {
  if (!o.isMesh || !o.material) return;
  const lift = (m) => { if (!m.emissive || !m.map) return m; const c = cloneMaterial(m); c.emissiveMap = m.map; c.emissive.set('#707070'); c.emissiveIntensity = 1; return c; };   // glow follows the print: eyes stay dark
  o.material = Array.isArray(o.material) ? o.material.map(lift) : lift(o.material);
});
const SIBS = ['d1', 'd2', 'd3', 'd4']; for (const n of SIBS) cast[n].sc = cast[n].group.children[0];   // a year on, the brothers have grown (R11)

// ---- the props and the world ------------------------------------------------------------------------------------------------
const props = {
  eggs: [0, 1, 2, 3].map((i) => buildEgg(H, { name: `egg ${i}` })),
  bigEgg: buildEgg(H, { w: 0.5, h: 0.66, col: '#e9e4d8', speck: '#bdb5a5', name: 'big egg', ppu: 300 }),
  cap: buildShellCap(H, { r: 0.22 }), tear: buildTear(H),
  shards: [0, 1, 2].map((i) => buildShard(H, { pts: [[0, 0], [0.38, -0.06], [0.44, 0.24], [0.1, 0.3]].map(([x, y]) => [x + i * 0.02, y]), name: `ice shard ${i}` })),
};
for (const p of [...props.eggs, props.bigEgg, props.cap, props.tear, ...props.shards]) H.scene.add(p.group);
const world = buildWorld(H, stage);

const mkLife = (seed) => createLife({ scene: H.scene, camera: H.camera, heroHeight: 1.5, seed, wind: [0.94, 0.34], box: { w: 18, d: 16, h: 6 } });
const life = { summer: mkLife(11), autumn: mkLife(12), snow: mkLife(13), spring: mkLife(14) };
life.summer.motes({ count: 16, colors: ['#fff6da', '#f6e6b0'], size: [0.02, 0.034], height: [0.3, 1.4], speed: [0.1, 0.3], near: 3 });
life.summer.flyers({ count: 5, colors: [C.cream, C.sun, C.pink, '#ffffff'], size: 0.09, roam: 0.6, height: [0.3, 0.8], anchors: [[-10.5, 7.8], [5.5, 8.4], [-13.2, 0.8], [13.5, 4.8], [26, 4]] });
life.autumn.fallers({ count: 46, colors: [C.tangerine, C.persimmon, C.marigold, C.bean], cut: 'leaf', size: [0.06, 0.1], fall: [0.25, 0.5], sway: 0.8, wind: 1.0 });
life.snow.fallers({ count: 90, colors: ['#ffffff', '#eef2fa', '#e3e8f4'], cut: 'flake', size: [0.035, 0.06], fall: [0.22, 0.42], sway: 0.5, wind: 0.8 });
life.spring.fallers({ count: 30, colors: [C.pink, C.candy, '#f8cdd6', C.cream], cut: 'petal', size: [0.04, 0.07], fall: [0.18, 0.36], sway: 0.8, wind: 1.0 });
for (const l of Object.values(life)) l.group.visible = false;

const film = stageTale({ D, H, stage, cast, world, props, life });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

// the young bird grows over the winter (he is out of sight while it happens)
const growAt = (t) => (t > D.timeline.byId.R09_spring.tIn ? 1.3 : 1.1);
const sibAt = (t) => (t > D.timeline.byId.R11_family.tIn ? 0.9 : 0.7);

let still = null, lastT = 0;
const applyStill = () => {
  for (const a of Object.values(cast)) a.group.visible = false;
  for (const [n, s] of Object.entries(still.cast || {})) {
    const a = cast[n]; if (!a) continue;
    a.group.visible = true; a.group.position.set(...s.at); a.group.rotation.y = rad(s.yaw ?? 0);
    a.setFace(s.face || 'calm', !!s.open); a.pose(s.pose || {});
  }
};
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] !== undefined ? sets[name] : (['pond', 'summer', 'farm', 'marsh', 'cabin'].includes(name) ? 1 : 0)); };

D.attach(H, {
  update(t, dt) {
    lastT = t;
    if (still) applyStill();
    else if (TEST) { const m = cast.mom; m.group.visible = true; m.group.position.set(-4.4, 0, 5.6); m.group.rotation.y = rad(-30); m.setFace('happy'); m.pose({}); }
    else { cast.heroY.sc.scale.setScalar(growAt(t)); cast.heroY.s = growAt(t); for (const n of SIBS) { cast[n].sc.scale.setScalar(sibAt(t)); cast[n].s = sibAt(t); } film.update(t, dt); }
    for (const l of Object.values(life)) l.update(dt, H.target);
  },
  restart() { for (const l of Object.values(life)) l.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: (who) => film.speakerPoint(who, lastT),
  speakerGroup: (who) => (cast[film.repOf(who, lastT)] || {}).group,
  expose: {
    faces: { bird: Object.keys(BIRD_FACES), cat: Object.keys(CAT_FACES), person: Object.keys(PERSON_FACES) },
    spots: film.spots,
    /** Pose the cast by hand and hold the lens: { cast: { name: { at, yaw, face, open, pose } }, cam: { at, yaw, pitch, dist, band }, sets: { name: 0|1 } }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const out = {}; for (const [n, a] of Object.entries(cast)) { if (!a.group.visible) continue; const c = a.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`); if (c.length) out[n] = c; } return out; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    /** Every expression of the cast, close, through the film's lens and light (tools/native/sheets.py). */
    expressions: () => {
      const out = [], spot = [CAT_SPOT[0], 0, CAT_SPOT[1]];
      const one = (n, face, open = false, pose = {}) => {
        const a = cast[n], h = a.height, p = [spot[0], 0, spot[2]];
        out.push({ label: `${n}: ${face}${open ? ' (talking)' : ''}`, still: { cast: { [n]: { at: p, yaw: 12, face, open, pose } }, sets: { summer: 1 }, cam: { at: [p[0], h * 0.62, p[2]], yaw: 6, pitch: 16, dist: Math.max(3.2, h * 3.4), band: 0.7 } } });
      };
      for (const n of ['heroB', 'heroY', 'heroS', 'mom', 'd1', 'rooster', 'hen', 'g1', 'swanA']) for (const f of cast[n].face ? Object.keys(BIRD_FACES).filter((k) => cast[n].face.cards[BIRD_FACES[k][0]]) : []) one(n, f, f === 'joy' || f === 'laugh');
      for (const f of Object.keys(CAT_FACES)) one('cat', f);
      for (const f of Object.keys(PERSON_FACES)) one('farmer', f);
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
const CAT_SPOT = [-4.0, 9.0];
H.start();
if (TEST) openAll();
await D.ready();
