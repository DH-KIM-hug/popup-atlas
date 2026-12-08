// 빨간 암탉 (the little red hen): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A sunny farm on a summer day: the red hen finds a wheat seed, asks the cat, the dog and the pig to help,
//           they will not; she plants, reaps, mills and bakes alone (her three chicks help); nobody but she and the
//           chicks eat that bread. Next morning the three come first, with tomato, cheese and lettuce, and everyone
//           makes a sandwich and eats it under the big tree. A picture book for small children on an iPad, played
//           straight through (no taps): warm, light, a refrain. Voice, script and who they are come from 톡톡
//           동화극장 (its recordings word for word; its PLAN's colours as the brief, never its art). Must not: felt,
//           a sticker rim, teaching (the closing moral is cut), taps, counting.
// SUBJECT   The refrain: "누가 ~ 줄래?" / "난 싫어!" / "그럼 나 혼자 할게" at the yard, the field, the mill, the kitchen.
//           First look: the cherry-red hen in her cream apron and blue scarf in front of her cottage.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units) and the print tooth at 30 %; setPrintScale(1.5). The cast on thin card (T 0.025 x size).
// PALETTE   ground pale meadow #cfd9a4 with washes #c3cf92 #b4c283 #dfe6bc; the yard and paths dirt #e6d3a8; tilled
//           soil #a8784e; LEAD the farm's warm reds and golds: roof #c4473a, wheat #e9c25a / straw #e3c071, wood
//           #a8774e; greens #8fb05a #6f9446 #a9c46a; accents door blue #3e7cb1, coral #e8705c (apples, flowers),
//           cream #fbf3dc; ink #3a2412; shadow tint amber #8a5a2c; haze #d7dcb8. The cast carries the saturation:
//           hen #d94a3a, chicks #f2c94e, cat #c6bfb4, dog #c9a574, pig #f2a7b5.
// LIGHT     lion_mouse's key: warm white #ffe6c4 from the upper left toward the lens (azimuth ~-55, elevation ~44), fill
//           0.27, soft amber shadows. The harness moods tell time (H.mixMood, a pure function of t in staging.js): over
//           the field in R02:4 day -> dusk -> night -> golden -> day ("해가 뜨고 지고, 또 뜨고"); 40 % golden in the
//           kitchen while the bread bakes (R06-R07); a full golden morning brightening to day in R08. The oven's mouth
//           glows from "오븐에 쏙" until the bread is out.
// LENS      fov 26; wides at pitch 40-43 from 36-46 units; mediums 26-32 deg at 9-14; chick closes 5-7 units. The sharp
//           band (0.36-0.46) on whoever speaks; blur to 16 px@1080.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 6 minutes.
// GROUND    A printed meadow page; flat layers on it: the dirt yard, the pig's mud, the tilled field with furrows,
//           the paths to the mill and to the kitchen, the kitchen's tiled floor.
// LAYOUT    Sets (lib/stage.js waves): 'farm' (yard: the cottage, the big tree, the kennel, hay bales, fence; the
//           field to the left; the windmill far back on the path) stands all film; 'sprouts', 'wheat', 'sheaves' rise
//           and fold in the field as the story reaches them; 'kitchen' (a room set to the right of the yard: floor,
//           back wall with a window onto the yard, side wall, oven, table) rises for R05-R07.
//           Scene -> set -> on stage:
//             R01 seed      farm yard        hen, chicks; cat on the bale, dog by the kennel, pig in the mud
//             R02 plant     farm field       hen, chicks (sprouts, then the wheat rise)
//             R03 reap      farm field       hen, chicks; the three at the field's edge (the wheat falls, sheaves)
//             R04 mill      field -> mill    hen, the three at the field; the hen at the mill (sails turn; flour)
//             R05 dough     kitchen          hen, chicks at the table; the three at the window, then gone
//             R06 oven      kitchen + yard   hen, chicks at the oven (it glows; the loaf); the three sniff outside
//             R07 nobody    kitchen          hen, chicks eat; the three at the window
//             R08 sandwich  farm yard        morning: the hen at her door with a loaf; the three run in with food
//             R09 sandwich  farm yard        all round the hay bale: the sandwich built on it
//             R10 feast     farm yard        all under the big tree on a paper picnic cloth
//           (R08/R09 pizza and pancake are 톡톡's other dishes: one dish per reading; they stay unstaged.)
// CAST      buildCritter (cast.js): one parameterised paper model, presets hen, chick (x3, ribbon colour), cat, dog,
//           pig; replacement faces calm / happy / up / down / sleepy / wide / sniff; the mouth on the envelope.
// MOTION    Sets rise and fold on the kit's hinges; walks bob with arm swing; nothing scales or fades.
// SOUND     Voice leads (톡톡 recordings and its chorus mixes); beds: breeze + day birds; music from the library,
//           ducked under the voice; paper flaps on set waves.
// BANNED    felt, sticker rims, steam from cold things, taps, counting, the moral.
// QA        one frame per line (sheets.py lines); stills across the film; check_lines.py; gpu_mem.py.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildCritter, FACES } from './cast.js';
import { buildWorld, C } from './world.js';
import { stageTale } from './staging.js';

const here = (p) => new URL(p, import.meta.url).href;
// the chorus lines (segs [] in the read script) take the time of their 톡톡 chorus clip: a pad after the empty line
const CHORUS = await (await fetch(here('./chorus.json'))).json();
const SCRIPT = await (await fetch(here('./script.json'))).json();
const pads = {}, chorusLines = [];
for (const sc of SCRIPT.scenes) if (sc.staged) for (const ln of sc.lines) if (!ln.segs.length && CHORUS[ln.text]) { pads[ln.id] = { post: CHORUS[ln.text].dur }; chorusLines.push({ id: ln.id, ...CHORUS[ln.text], text: ln.text }); }
const STAGING = { opening: 3.4, leads: { R02_plant: 3.6, R03_reap: 3.0, R04_mill: 2.6, R05_dough: 4.2, R06_oven: 2.8, R07_nobody: 2.6, R08_sandwich: 4.4, R09_sandwich: 3.0, R10_feast: 3.2 }, pads, tail: 4.0 };
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { hen: '암탉', chick: '병아리', cat: '고양이', dog: '개', pig: '돼지' } });

{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -44, x1: 48, z0: -42, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 42, dist: 46, fov: 26, target: [-2, 1.5, 0] },
  testView: { dist: 14, target: [0, 1.2, 2] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe6c4', keyIntensity: 3.0, fill: '#f4e6cc', fillIntensity: 0.85, sky: '#fff4de', ground: '#a9b07c', shadowExtent: 30, distance: 90, leak: '#8a5a2c' },
  lens: { haze: '#d7dcb8', hazeStart: 40, hazeEnd: 115, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.18 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
const cast = {
  hen: buildCritter(H, 'hen', { size: 2.0 }),
  chicks: ['#d94a3a', '#3e7cb1', '#8cbf5a'].map((col, i) => buildCritter(H, 'chick', { size: 0.78, ribbon: col, name: `chick${i}` })),
  cat: buildCritter(H, 'cat', { size: 1.75 }),
  dog: buildCritter(H, 'dog', { size: 1.95 }),
  pig: buildCritter(H, 'pig', { size: 1.7 }),
};
const all = [cast.hen, ...cast.chicks, cast.cat, cast.dog, cast.pig];
for (const c of all) H.scene.add(c.group);
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 21, wind: [0.9, 0.3], box: { w: 10, d: 8, h: 3 } });
life.fallers({ count: 8, colors: [C.leaf, C.wheat, C.coral], cut: 'leaf', size: [0.04, 0.07], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.02, 0.03], height: [0.3, 2.0], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 5, colors: [C.coral, C.cream, C.gold, C.lavender], size: 0.08, roam: 0.6, height: [0.4, 1.0], anchors: [[-4, 11], [5.5, 11.5], [16.5, 0.5], [-24, 6], [14, 9]] });
life.flock({ size: 5, every: 50, cross: 14, height: 5, span: 34, wing: 0.3, colors: ['#fbf3dc', '#efe2c4'] });

const film = stageTale({ D, H, stage, cast, world, chorusLines });
// steam: only from the hot loaf (an emitter staging.js stands up while the bread is fresh and lays down otherwise)
life.puffs({ at: [{ object: film.steamSrc, offset: [0, 0, 0] }], perEmitter: 3, life: 2.4, rise: 0.17, size: [0.05, 0.13], drift: 0.04, wobble: 0.03, spin: 0.6, colors: ['#fbf3e4', '#f3e8d6'] });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) { if (!TEST) film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: film.speakerGroup,
  expose: {
    faces: { critter: Object.keys(FACES) },
    seek(t) { cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => Object.fromEntries(all.map((c) => [c.group.name, c.clips().map((k) => `${k.a} x ${k.b} (${k.kind} ${k.depth})`)])),
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
