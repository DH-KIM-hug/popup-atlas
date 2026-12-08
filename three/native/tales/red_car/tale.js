// 나의 빨간 자동차 (my red car): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     이현's little red toy car gets left behind in the garden, sets off alone through the gate of the toy world,
//           gathers the friends 이현 once lost (police car, fire engine, ambulance, and, when it gives out on the hill,
//           the tow truck) and rides home to her in a train. A picture book for small children on an iPad, played
//           straight through (no taps): bright, brave, cosy. Voice, script and who they are come from 톡톡 동화극장
//           (its recordings word for word; its designs as the brief, never its art). Must not: felt, sticker rims,
//           teaching, counting, a closing moral (both cut: tools/native/cuts/red_car.json), taps.
// SUBJECT   The twist: two scales on one page, the child's world (room, garden, playground) and the toy world at the
//           cars' own height (block houses twice a car's height, a road for toys). First look: the red car on the
//           wooden floor, the one cherry red against the blue blocks and the yellow duck.
// STOCK     Smooth cardstock, lion_mouse's numbers: one quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth
//           0.02, a 1.3-unit tile), the print tooth at 30 %, setPrintScale(1.5): the lens comes within 5 units of a car.
// PALETTE   page #e6e0c6 (pale warm), lawn #b9c98a, road #8e98ab with cream dashes, floor #d6ae7c; toy primaries carry
//           the colour: red #d9433a, blue #4f78b8, yellow #f2c84a, green #79a85a, orange #ef8a2c, pink #f2a6c8; cream
//           #fbf3dc, ink #3a2412; shadow tint amber #a0602c. The cars: red, police white + navy, fire vermilion +
//           cream ladder, ambulance cream + red cross, tow orange + charcoal boom.
// LIGHT     lion_mouse's: warm key #ffe2bd from the upper left a little toward the lens, fill 0.27, amber shadows.
// LENS      fov 26; wides 15-34 units at pitch 36-42; the cars' mediums 8-11, their closes 5.4 at pitch 26; the
//           child's closes 9-10.5. Driving shots come from the front-right (yaw 20-36) so the faces read.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 7.5 minutes.
// GROUND    one printed page, left to right: the room's wooden floor and rug, the garden lawn, the toy road from the
//           gate through the town to the playground lawn (flat layers on the page).
// SETS      room (R01, R_bed) + garage (R_bed) / yard (R02-R03) + gate (rises at R03:4) / town (R04-R09: block
//           houses, the burning house, the hospital, hills, trees, cones, block towers) / playground (R10).
//           scene -> set -> on stage: R01 room: kid, red | R02 yard: kid (red in her hand), butterfly | R03 yard+gate:
//           red | R04 town@police: police, thieves, red | R05 town@fire: fire, red, police | R06 town@hospital: amb,
//           dolls, red, police, fire | R07 town@long road: red, police, fire, amb | R08 town@hill: + tow |
//           R09 town: the train of five | R10 playground: kid, the five | R_bed room+garage: kid (red in hand), four.
// CAST      buildCar(kind) (car.js): ONE folded paper car (two printed side cards + a strip of panels round the
//           profile: a closed tube), eyes on the windshield and mouth on the bumper as replacement cards, disc wheels
//           that turn with the distance; kinds red / police / fire / amb / tow add their extras (light bar, ladder +
//           water, beacon + back door, boom + hook). buildKid (people.js): 이현, big head, face card per expression.
//           buildFigure: the toy thieves and the poorly dolls. buildButterfly.
// MOTION    Sets rise and fold in waves on the kit's hinges; cars drive on keyed paths (pure functions of t), hop,
//           tremble; the gate's doors swing; flames fold flat when the water reaches them; one continuous camera.
// SOUND     Voice leads (톡톡 recordings, the vo clips 부릉부릉 / sirens / 찰칵 / cheer before their lines); beds:
//           birds + breeze; music home / build; paper flaps on every wave; boings on hops.
// BANNED    felt, sticker rims, steam or smoke from cold things, taps, counting, a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildCar, CAR_FACES } from './car.js';
import { buildKid, buildFigure, buildButterfly, KID_FACES } from './people.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { red: '빨간 자동차', police: '경찰차', fire: '소방차', amb: '구급차', tow: '견인차', child: '이현' } });

{ // the print tooth flattened before the first print (lion_mouse): up close the default reads as plush
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -46, x1: 70, z0: -16, z1: 14 }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 8, pitch: 40, dist: 34, fov: 26, target: [-33.8, 1.6, 0.1] },
  testView: { dist: 12, target: [-33, 1.0, 1.0] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 30, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dcd2b0', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.2, focusBand: 0.38, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.15 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -46, x1: 70, z0: -16, z1: 14 });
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
const cars = Object.fromEntries(['red', 'police', 'fire', 'amb', 'tow'].map((k) => { const c = buildCar(H, k); H.scene.add(c.group); return [k, c]; }));
const kid = buildKid(H); H.scene.add(kid.group);
const thieves = [0, 1].map((i) => { const f = buildFigure(H, { name: `thief ${i}`, top: '#3a3640', stripe: '#f4efe3', bottom: '#3a3640', hat: '#3a3640', mask: true, h: 0.62 + i * 0.06 }); H.scene.add(f.group); return f; });
const dolls = [buildFigure(H, { name: 'teddy', bear: true, top: '#b98a5c', stripe: null, bottom: '#b98a5c', hat: null, mask: false, bandage: true, h: 0.6 }), buildFigure(H, { name: 'doll', top: '#f2a6c8', stripe: '#fbf3dc', bottom: '#f2a6c8', hat: '#e2c04a', mask: false, bandage: true, h: 0.66 })];
for (const d of dolls) H.scene.add(d.group);
const fly = buildButterfly(H); H.scene.add(fly.group);
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 1.2, seed: 7, wind: [0.94, 0.34], box: { w: 9, d: 8, h: 2.6 } });
life.motes({ count: 10, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.6], speed: [0.1, 0.3], near: 3 });

// the speakers' names on the timeline are the script's: the child is 'child' there, the model 'kid'
const film = stageTale({ D, H, stage, cars, kid, thieves, dolls, fly, world });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };

D.attach(H, {
  update(t, dt) { if (!TEST) film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: (who) => film.speakerPoint(who === 'child' ? 'kid' : who),
  speakerGroup: (who) => (who === 'child' ? kid.group : cars[who]?.group),
  expose: {
    faces: { car: Object.keys(CAR_FACES), kid: KID_FACES },
    seek(t) { cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    clips: () => Object.fromEntries(Object.entries(cars).map(([k, c]) => [k, c.clips().length])),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
