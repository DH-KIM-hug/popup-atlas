// 브레멘 음악대 (the Bremen town musicians): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     An old donkey leaves the mill for Bremen; on the road a dog, a cat and a rooster join him; night falls in
//           the woods; a lit window in a robbers' house; the four stand on each other's backs, sing, crash in, and the
//           robbers run. A picture book for small children on an iPad, played straight through (no taps): warm, funny,
//           a little spooky at night. Voice, script and who the five are come from 톡톡 동화극장 (recordings word for
//           word; its designs as the brief for who they are, never its art). Must not: felt, sticker rims, steam
//           (the only hot thing is the hearth's embers: they glow, no smoke), teaching, taps.
// SUBJECT   The tower of four animals at the robbers' lit window (the one warm light in a blue night).
// STOCK     Smooth cardstock, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, 1.3-unit tile),
//           print tooth at 30 %, setPrintScale(1.5); the cast on thin card (0.025-0.03), its cut edge 0.01-0.012.
// PALETTE   day: meadow #d3d7a2 / washes #c7cd92 #b6bf82, road #efe1bd, leaves #7fa04e #5b7f3e, plaster #f1e4c8, thatch
//           #d9b464, tiles #c2553e; night: moss #7f8c58, pines #3f6448 #2e4c3a, the robbers' planks #b89a72, the lamp
//           #ffb36a, embers #ff8a3a. The cast carries the saturation: donkey grey #a3a0a8, dog tan #c98f52, cat orange
//           #e59a4a, rooster red #c8553a / tail green #2f4a3c, robbers in plum and slate.
// LIGHT     Day: lion_mouse's warm key from the upper left (#ffe2bd), amber shadows. R06 the light goes dusk -> night
//           (the kit's moods). Night: the house's lantern (a point light inside) lights the room and its window holes;
//           after the friends put it out only the moon (the night key) and the embers remain; the cat's eyes glow.
//           R11 morning: back to day.
// LENS      fov 26; wides 30-44 units at pitch 30-40; mediums 9-14; closes 5-8 on a face. Inside the house the front
//           wall and front roof slope are wild (hidden while the lens looks in from where they stand).
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; ~8 minutes.
// GROUND    One printed page: meadow washes left, moss and needles right (the woods), a sand road through both.
// LAYOUT    The road runs left to right: mill (x -36) -> bush (-19.5) -> stone wall + village house (-8.5) -> cottage
//           (3.5) -> meadow (12.5) -> woods (17-56: the owl's tree 22, the tall tree 27) -> the robbers' house (41).
// SETS      'village' (R01-R05), 'woods' (R06-R11), 'house' (rises at R07). Scene -> set -> on stage:
//           R01 mill: donkey, miller | R02 bush: donkey, dog | R03 wall: donkey, dog, cat (on the wall) | R04 cottage:
//           + rooster (on the ridge) | R05 meadow: the four | R06 woods: the four, the owl, the tall tree | R07 house:
//           the tower | R08 window (outside) + the room (inside): boss, two robbers | R09 the tower sings, crashes in,
//           the robbers run out the door | R10 the dark room: cat at the hearth, dog at the door, donkey on the straw,
//           rooster on the beam; one robber comes back; outside he tells the others | R11 morning, inside and out.
// CAST      buildBeast (donkey, dog, cat: one model with options), buildBird (rooster), buildPerson (miller, boss,
//           robber, robber 3): paper models, replacement eyes and mouths for look / happy / sad / wow / scared / sleep /
//           fierce / sly / pant / chew; the mouth on the clip envelope; heads turn to the lens or the speaker.
// MOTION    Sets rise on the kit's hinges; walks on four legs (trot), hops, a tower that wobbles; the door swings; the
//           mill wheel turns; one continuous camera path with hard cuts only through the house's wall.
// SOUND     Voice leads. Beds: breeze + day birds (day), breeze (night); music home / build / wolf; paper flaps on rises.
// BANNED    look.md's tells + felt, sticker rims, steam, taps, counting, the closing moral (cut).
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { buildWorld, C } from './world.js';
import { buildCast } from './cast_set.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { donkey: '당나귀', dog: '강아지', cat: '고양이', rooster: '닭', miller: '방앗간 주인', boss: '도둑 두목', robber: '도둑' } });
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -48, x1: 58, z0: -34, z1: 18 }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 44, fov: 26, target: [-33, 1.5, 0] },
  testView: { dist: 16, target: [-31, 1.5, 1.2] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8a078', shadowExtent: 30, distance: 90, leak: '#8a602c' },
  lens: { haze: '#d6d2a8', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.34, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.25 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -48, x1: 58, z0: -34, z1: 18 });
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
const world = buildWorld(H, stage);
const cast = buildCast(H);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 13, wind: [0.9, 0.3], box: { w: 10, d: 8, h: 3 } });
life.fallers({ count: 8, colors: [C.leaf, C.leafLit, C.gold], cut: 'leaf', size: [0.04, 0.06], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.8], speed: [0.1, 0.3], near: 3 });

const film = stageTale({ D, H, stage, world, cast });
if (!TEST) H.setCameraController(film.cam);
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };

D.attach(H, {
  update(t, dt) { if (!TEST) film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => film.groupOf(who),
  expose: {
    seek(t) { film.cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    still(spec) { film.cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec && spec.t ? spec.t : 1e-6, 60); },
    clips: () => Object.fromEntries(Object.entries(cast.all).map(([k, m]) => [k, m.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`)])),
    continuity: () => film.cam.continuity(D.timeline.duration),
    shots: () => film.cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
