// 완두콩 공주 (the princess and the pea): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A prince sails the world for a real princess; a stormy night brings a soaked girl to his castle gate; the
//           queen hides one pea under twenty mattresses; the girl cannot sleep, and so she is the real princess. A
//           picture book for small children on an iPad, played straight through (no taps): warm, funny, a little
//           grand. Voice, script and who the cast are come from 톡톡 동화극장 (its recordings word for word; its
//           characters as the brief for who they are, never its art). Must not: felt or plush, a pale sticker rim,
//           teaching (the closing moral is cut), taps, counting drills.
// SUBJECT   The twist: the tallest thing in the book stands on the smallest. HERO PROP: the stack of twenty mattresses,
//           paper boxes in six ticking prints that land one by one on the bed (R05) and tower to the ceiling, a ladder
//           up its side; the pea, a green bead of crossed discs, peeks out under the bottom one.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units), the print tooth flattened to 30 %, setPrintScale(1.5). Cut edges thin: 0.04 on the
//           sea and the castle, 0.03 in the room, 0.012-0.02 on the cast and props.
// PALETTE   page cream #e9dfc6; sea blues #5f97bd #7fb6d2 #a9d2e4 with foam #eef7f8; castle stone #d8cbb0, roofs
//           cornflower #4f7ec0 and brick red #c4544a; lawn #9bbf6a, hedges #5f8a44, roses #e0607a; room wallpaper
//           #f4e3c8 striped #ecd2b2, boards #c9925a, rug #c85a5a with gold #f0c24e. The cast carries the saturation:
//           king red #c6463c, queen plum #8e5aa8 with a red cape, prince blue #4f7ec0, princess rose #ee98a8; the
//           mattresses pastel pink, mint, butter, sky, lilac, apricot; the pea #7cbf4a.
// LIGHT     Day: a warm white key #ffe2bd from the upper left toward the lens, fill 0.27 of the key, soft amber shadows.
//           Night (R02-R03 the storm, R07 the sleepless night): the kit's night mood (pale blue moon), lantern lamps at
//           the gate, the candle lamp by the bed; lightning lifts the light for a breath on "우르릉".
// LENS      fov 26; wides at pitch 34-40 from 34-46 units; mediums 22-30 deg at 14-22; closes 16-22 deg at 7-11 (faces,
//           the pea). Sharp band 0.36-0.5 on whoever speaks; the caption covers the bottom sixth (rise 0.06).
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; nine scenes, about 5 minutes.
// GROUND    One long printed page (cream washes, grit). On it, cut layers: the sea's water, the castle's lawn and
//           cobbled yard, the room's board floor and an oval rug.
// LAYOUT    Three sets in a row so a frame never holds two: the sea (x -52), the castle (x 0), the guest room (x +56);
//           the glide between them always keeps an edge of one in frame. Castle: the keep's gate on the centre line, towers either side, the yard as the stage in
//           front. Room: the bed at the middle of the back half, its long side to the lens; the table by the door (left),
//           the nightstand right; the ladder leans on the stack's front right.
// CAST      One paper person model (cast.js) with options: king (red, ermine, white beard, crown), queen (plum, red cape,
//           grey bun, crown), prince (blue, short hair, circlet), princess (rose, long chestnut hair, tiara). Replacement
//           faces: calm, happy, sad, whisper (a wink), sleepy, surprised, asleep, puzzled; a mouth plate per expression
//           and its open talking mouth on the clip envelope.
// MAP       R01 sea (prince; the ship) | R02 castle, dusk to night, rain (prince goes in; the princess knocks) | R03
//           castle night (king, queen with lanterns, princess) | R04-R06 room day (queen; princess from R06) | R07 room
//           night (princess in bed) | R08 room day (princess, queen, prince) | R09 castle day (all four; the glass case).
// MOTION    Sets rise and fold on the kit's hinge springs in waves at each change of place; the camera glides along the
//           page between them. The cast walks (stepping feet, swinging arms), hops, climbs the ladder rung by rung,
//           lies and tosses; mattresses arc in and land with a quiver; the ladder swings up; the gate doors swing.
// LIFE      Rain streaks at the castle at night; petals in R09; the ship bobs, its flag flutters; the candle flickers.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze, day birds, a gust in the storm; music home / build / wolf, ducked
//           7 dB under a voice; paper pats for the mattresses, paper flaps on folds. Wished for: rain, thunder, a knock,
//           a door creak, waves, a night bed of crickets, a sparkle chime.
// BANNED    felt, sticker rims, steam, flat-fronted buildings, taps, counting drills, a moral.
// QA        stills at about 8 moments, the lines sheet, check_lines, gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, CAST, PERSON_FACES } from './cast.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { king: '왕', queen: '왕비', prince: '왕자', pea: '공주' } });

// the lens comes within 7 units of the cards: the print tooth is flattened before the first print (lion_mouse's numbers)
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -84, x1: 90, z0: -30, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 38, dist: 44, fov: 26, target: [-52, 2, 0] },
  testView: { dist: 20, target: [0, 2.5, 0] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 30, distance: 90, leak: '#a0602c' },
  lens: { haze: '#e2d4b4', hazeStart: 44, hazeEnd: 120, hazeAmount: 0.22, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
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
const cast = {};
for (const [who, o] of Object.entries(CAST)) { cast[who] = buildPerson(H, o); H.scene.add(cast[who].group); }
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 17, wind: [0.5, 0.2], box: { w: 26, d: 20, h: 12 } });
const rain = life.fallers({ count: 420, colors: ['#eef5fa', '#d7e6f0'], cut: 'streak', streak: true, size: [0.12, 0.2], fall: [3.4, 4.4], sway: 0, tumble: 0, wind: 0.4 });
const petals = life.fallers({ count: 46, colors: ['#f5b8c4', '#e0607a', '#fbf3dc', '#f6d27a'], cut: 'leaf', size: [0.05, 0.08], fall: [0.35, 0.6], sway: 0.8, wind: 0.8 });
const motes = life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.4, 2.2], speed: [0.1, 0.25], near: 3 });

const film = stageTale({ D, H, stage, cast, world, life: { rain, petals, motes } });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) {
    if (still) film.update(still.t ?? 0, dt);
    else if (TEST) film.update(D.L('R03_gate').tFirst + 6, dt);
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => cast[who]?.group,
  expose: {
    faces: Object.fromEntries(Object.keys(cast).map((w) => [w, Object.keys(PERSON_FACES)])),
    spots: film.spots,
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => Object.fromEntries(Object.entries(cast).map(([w, p]) => [w, p.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`)])),
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
