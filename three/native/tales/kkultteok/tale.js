// 구름 공장 (the cloud factory): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A summer day: 다현, 이현 and little 은우 walk their honey puppy 꿀떡이 over a hill and find the factory
//           where clouds are made; inside, drops on a belt puff into clouds, a press stamps rabbit, whale and puppy
//           clouds, a red button sends them up the chimney; in the dark room a baby dark cloud will not go out,
//           because everyone hates rain; the children cheer it up, it rains, things grow, a rainbow, home to bed.
//           A picture book for small children on an iPad, played straight through (no taps): warm, curious, gentle.
//           Voice, script and who they are come from 톡톡 동화극장 (its recordings, word for word). Must not: felt
//           or plush, a pale sticker rim, teaching, taps, counting, a moral.
// SUBJECT   Where clouds come from. First look: the striped chimney over the green hill with a cloud on top.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units), the print tooth at 30 %, prints at 1.5x. The cast on thin card (kids 0.034).
// PALETTE   ground pale meadow #dfe3c4 with washes #d3dbb4 #c4cfa2, the road #efe4c6; LEAD meadow greens #86a85c
//           #6f9a56 #5f8a4e; the factory sky-grey #dbe6ee with periwinkle #7f9fc4 and a red door #e2493f; the
//           chimney cream with brick bands #e7a08c; inside: warm boards #e6c99a, steel #b8c4cf, butter #f3d36a; the
//           dark room slate #5a6178 / night #2f3f63; accents pink #ef9aa6, butter, lilac #a99ad0, coral; ink #3a2618.
//           The cast carries the saturation: 다현 coral, 이현 teal + navy, 은우 butter, 꿀떡이 honey #e2a656.
// LIGHT     lion_mouse's key: warm white #ffe2bd from the upper left, fill 0.27, soft warm shadows. The dark room dims
//           and cools (key x0.55, exposure 0.72); the storm greys; the flash is two exposure pops; night is blue (key
//           #9fb4e0 x0.45, exposure 0.64).
// LENS      fov 26; wides at 30-40 deg from 28-52 units; mediums 22-30 deg at 13-22; closes 16-22 deg at 6.5-9 on
//           whoever speaks (the speaker always on screen and sharp); clouds in the sky from 20 deg.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 9-10 minutes.
// GROUND    One printed page, four places: the meadow with its road (left), the hall's boards and the dark room's
//           slate (right), the bedroom's planks (far left back).
// LAYOUT    Sets (lib/stage.js waves): 'out' (meadow, hill, factory box + door, open chimney), 'hall' (walls, belt,
//           drippers gantry, press, red button, the pipe), 'dark' (walls, the tank, the bell), 'bed' (walls with a
//           window, the moon outside, the bed); 'sprouts' 'flowers' 'berries' 'rainbow' rise in R10-R11.
//           scene -> set -> on stage:
//             R01 walk      out  (road)       nuna oppa agi dog, sky clouds
//             R02 chimney   out  (hilltop)    nuna oppa agi dog, steam -> cloud -> rabbit/fish/car
//             R03 door      out  (yard/door)  nuna oppa agi dog; the door swings open; they go in
//             R04 belt      hall              nuna oppa agi dog, drops, the belt cloud
//             R05 press     hall              + rabbit, whale, puppy clouds
//             R06 button    hall (corner)     + the puppy cloud up the pipe
//             R07 tank      dark              + four dark clouds
//             R08 baby      dark (corner)     + the baby dark cloud (speaker 'dark')
//             R09 storm     hall -> out       baby up the pipe; outside: the big dark cloud, lightning
//             R10 rain      out  (yard)       rain, puddles, sprouts, flowers, strawberries; the baby in the sky
//             R11 rainbow   out               the rainbow; the baby turns white; home along the road
//             R_bed         bed               the children in bed, the white baby cloud before the moon
// CAST      cast.js: buildKid (one parameterised child: 다현 / 이현 / 은우), buildDog (꿀떡이), buildCloud (any cloud,
//           white or dark, puff or shape; the baby with replacement faces and a white body).
// MOTION    Sets rise on the kit's hinge springs; actors walk on legs (pivots), heads turn to what they look at,
//           replacement faces per beat, the mouth on the clip envelope; one continuous camera path.
// SOUND     Voice leads (톡톡 recordings); breeze and birds outside; music home / build / wolf (the dark room), ducked
//           under the voice; pops, paper flaps on every rise, the door creak, the press thud, the thunder flop.
// BANNED    felt, sticker rims, steam from cold things (the chimney's puffs are the factory's own clouds: the story's),
//           taps, counting, a moral (cut: "비 오는 날도, 해 뜨는 날도 모두 소중하답니다.").
// STATUS    2026-12-08: all 12 scenes staged, 122 lines / 130 segs, 596 s; 541 cards; GPU ~490 MB (gpu_mem.py);
//           check_lines PASS (files, script, order, overlap, speaker). Next: richer actions (the hill climb is a
//           walk past the hill sails, the hug is a huddle), the dog's walk gait, more life in the hall and dark room.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildKid, buildDog, buildCloud, KID_FACES, DOG_FACES, BABY_FACES } from './cast.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';
import { INK } from './ink.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { nuna: '다현', oppa: '이현', agi: '은우', dark: '아기 먹구름' } });
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -60, x1: 60, z0: -37, z1: 24 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 8, pitch: 40, dist: 52, fov: 26, target: [-20, 1.5, 2] },
  testView: { dist: 20, target: [-17, 1.5, 1.6] },
  light: { target: new THREE.Vector3(-8, 0, -4), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a9b48a', shadowExtent: 34, distance: 90, leak: '#7a6a3c' },
  lens: { haze: '#d8dcc0', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.22, focusBand: 0.4, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.15 },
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
const world = buildWorld(H, stage);
const nuna = buildKid(H, { name: '다현', scale: 1.0, style: 'pigtails', hair: INK.nunaHair, top: INK.nunaTop, topDeep: INK.nunaDeep, bottom: INK.nunaLegs, shoe: INK.nunaShoe, dress: true, bobble: '#f2cf5b' });
const oppa = buildKid(H, { name: '이현', scale: 0.94, style: 'short', hair: INK.oppaHair, top: INK.oppaTop, topDeep: INK.oppaDeep, bottom: INK.oppaPants, shoe: INK.oppaShoe });
const agi = buildKid(H, { name: '은우', scale: 0.7, style: 'curl', hair: INK.agiHair, top: INK.agiTop, topDeep: INK.agiDeep, bottom: INK.agiTop, shoe: INK.agiShoe, romper: true, collar: '#fbf3dc' });
const dog = buildDog(H, { scale: 0.95 });
const baby = buildCloud(H, { name: '아기 먹구름', w: 1.7, col: INK.baby, lit: INK.babyLit, deep: INK.babyDeep, faces: true, white: { col: INK.cloud, lit: INK.cloudLit, deep: INK.cloudDeep } });
for (const a of [nuna, oppa, agi, dog, baby]) H.scene.add(a.group);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.0, seed: 13, wind: [0.9, 0.3], box: { w: 9, d: 8, h: 2.6 } });
life.fallers({ count: 8, colors: [C.leaf, C.leafLit, C.pink], cut: 'leaf', size: [0.03, 0.05], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.flyers({ count: 4, colors: [C.pink, C.cream, C.butter, C.lilac], size: 0.06, roam: 0.55, height: [0.3, 0.75], anchors: [[-30, 10], [-14, 6], [-38, 2], [-4, 6]] });

const film = stageTale({ D, H, world, cast: { nuna, oppa, agi, dog, baby, stage } });
const cam = filmCamera(film.shots, { base: film.base });
film.setCam(cam);
const _key = new THREE.Color(), K0 = new THREE.Color('#ffe2bd'), KN = new THREE.Color('#9fb4e0'), KS = new THREE.Color('#d8dce6');
let L0 = null;
const camera = (time, dt, ctx) => {
  cam(time, dt, ctx);
  const L = ctx.lights; if (!L0) L0 = { k: L.key.intensity, f: L.fill.intensity, s: L.sky.intensity };
  const m = cam.held ? { dim: 0, night: 0, flash: 0, storm: 0 } : film.mood(time);
  _key.copy(K0).lerp(KS, m.storm * 0.6).lerp(KN, Math.max(m.night, m.dim * 0.5));
  L.key.color.copy(_key);
  L.key.intensity = L0.k * (1 - 0.45 * m.dim - 0.55 * m.night - 0.3 * m.storm);
  L.fill.intensity = L0.f * (1 - 0.3 * m.dim - 0.4 * m.night);
  L.sky.intensity = L0.s * (1 - 0.3 * m.night);
  ctx.post.o.exposure = ctx.post.o.exposure * (1 - 0.1 * m.storm) + 0.5 * m.flash; ctx.post.apply();
};
if (!TEST) H.setCameraController(camera);

let still = null;
const applyStill = () => {
  const s = still;
  const kid = (k, o) => { if (!o) return; k.group.visible = o.visible !== false; if (o.at) k.group.position.set(...o.at); k.group.rotation.set(0, (o.yaw ?? 0) * Math.PI / 180, 0); k.setFace(o.face || 'happy', !!o.open); k.pose(o.pose || {}); };
  kid(nuna, s.nuna); kid(oppa, s.oppa); kid(agi, s.agi);
  if (s.dog) { dog.group.visible = true; dog.group.position.set(...(s.dog.at || [0, 0, 0])); dog.group.rotation.set(0, (s.dog.yaw ?? 0) * Math.PI / 180, 0); dog.setFace(s.dog.face || 'happy'); dog.pose(s.dog.pose || {}); }
  if (s.baby) { baby.group.visible = true; baby.group.scale.setScalar(1); baby.group.position.set(...(s.baby.at || [0, 2, 0])); baby.group.rotation.set(0, 0, 0); baby.setWhite(!!s.baby.white); baby.setFace(s.baby.face || 'happy'); baby.pose(s.baby.pose || {}); }
};
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) { h.reset(sets && sets[name] === 0 ? 0 : 1); h.group.visible = true; } };

D.attach(H, {
  update(t, dt) {
    if (still) { film.update(still.t ?? 1); applyStill(); }
    else if (TEST) { film.update(20); }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => ({ nuna, oppa, agi, dark: baby }[who] || nuna).group,
  expose: {
    faces: { kid: Object.keys(KID_FACES), dog: Object.keys(DOG_FACES), baby: Object.keys(BABY_FACES) },
    spots: film.spots,
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { nuna: nuna.clips().map(f), oppa: oppa.clips().map(f), agi: agi.clips().map(f), dog: dog.clips().map(f), baby: baby.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [], X = 24, Z = 0;
      for (const f of Object.keys(KID_FACES)) out.push({ label: `kids: ${f}`, still: { t: 1, nuna: { at: [X - 1.4, 0, Z], face: f, yaw: 10 }, oppa: { at: [X, 0, Z], face: f }, agi: { at: [X + 1.3, 0, Z], face: f, yaw: -10 }, cam: { at: [X, 1.3, Z], yaw: 0, pitch: 14, dist: 8, band: 0.8 }, sets: { hall: 0, dark: 0 } } });
      for (const f of Object.keys(DOG_FACES)) out.push({ label: `dog: ${f}`, still: { t: 1, nuna: { visible: false }, oppa: { visible: false }, agi: { visible: false }, dog: { at: [X, 0, Z], face: f, yaw: 30 }, cam: { at: [X, 0.7, Z], yaw: 10, pitch: 16, dist: 4.5, band: 0.8 }, sets: { hall: 0, dark: 0 } } });
      for (const f of Object.keys(BABY_FACES)) out.push({ label: `baby: ${f}`, still: { t: 1, nuna: { visible: false }, oppa: { visible: false }, agi: { visible: false }, baby: { at: [X, 0.5, Z], face: f, white: f === 'sleep' }, cam: { at: [X, 1.0, Z], yaw: 0, pitch: 14, dist: 6, band: 0.8 }, sets: { hall: 0, dark: 0 } } });
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
