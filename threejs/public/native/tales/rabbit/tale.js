// 토끼와 거북이 (the hare and the tortoise): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A spring meadow and a forest village, one morning to night: a cocky rabbit races a slow, steady turtle along
//           a country course (start, the big stone, the stream, the hill with its shady tree, the finish) watched by
//           the forest friends. A picture book for small children on an iPad, played straight through (no taps):
//           bright, funny, warm. Voice, script and who they are from 톡톡 동화극장 (its recordings word for word; its
//           cast as the brief for who they are, never its art). Must not: felt or plush, a pale sticker rim, teaching
//           (the closing moral is cut), taps, counting.
// SUBJECT   The race as a journey the lens travels along: one long page, the start at the left, the finish at the right.
//           First look: the white rabbit's red neckerchief and the turtle's honey shell plates on the green page.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units) and the print tooth at 30 %; print scale 1.5 (the lens comes within 7 units). The cast on
//           thin card (0.025-0.035).
// PALETTE   meadow #c9d69a / washes #bccd86 #a9bf72 #dde6b2; track and paths sand #ead7a6 #efe0b6; LEAD leaf greens
//           #8fbf5a #6f9d43 #4f7a34 #93a04e; water #7cc4d8 #4fa6bf; house walls cream, peach, pale blue, rose, straw with
//           roofs coral #d9654f, blue #6c8fc0, orange #e39a4a, violet #8a6fb0; accents coral #e36b5c, pink #f2a6b8,
//           lilac #b9a3d6, yellow #f2c84e; bark #7c583e; ink #3a2412. The cast carries the contrast: rabbit white
//           #f4efe6 + red #e0574a, turtle green #8fbf5a + olive shell #6b8b3a with honey plates #c99b4a.
// LIGHT     Key warm white #ffe6c4 from the upper left (azimuth ~-55 deg, elevation ~44), fill 0.27 of the key, soft
//           warm shadows. Mood over the film: day until "해가 뉘엿뉘엿" (R09), dusk through the finish and the prize,
//           night with lantern pools for the party (H.mixMood).
// LENS      fov 26; wides at pitch 22-34 from 17-40 units; mediums 18-22 deg at 11-15; closes 12-18 deg at 8-10 on the
//           speaker. Sharp band ~0.42-0.46 on whoever speaks, blur to 14 px@1080; the lens rise puts the subject above
//           the caption strip.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 7.5 minutes.
// GROUND    A printed meadow page with washes, flower dots and grass ticks in drifts; the village path and square and
//           the race track as torn sand bands; the start stripe and the checkered finish stripe printed across it; the
//           stream a flat sheet of water on sand banks; the hill a solid folded mound (terrain: it stands from the
//           opening), the track printed over its top.
// LAYOUT    One long page, left to right: village (x -76..-42) | start + stands A (x -32) | big stone (-16) | stream
//           (-4) | hill 6..28 with the shady tree on top (17) | finish + stands B (36) | podium (43) | the dream on the
//           clear page past it (54). Far rows of trees and nested hill sails close the top.
//           Sets -> scenes: village R01-R03:4 | course R03:5-R11 (rises at R03:5) | drum R04:6 | dream R07:1-3 |
//           podium R11 | party R11:8. On stage: R01-R02 rabbit + turtle (village path) | R03 owl + friends (doors,
//           then stands A) | R04 rabbit, turtle, friends, raccoon + drum | R05 rabbit dashes to the tree | R06 rabbit
//           naps, owl brings the blanket and sings | R07 rabbit on the dream podium, carrot | R08 turtle: stone,
//           stream (fish), hill | R09 turtle tiptoes past the sleeper; dusk; rooster; rabbit wakes | R10 finish, friends
//           stand B, photo | R11 podium, medal, rabbit and turtle, night party.
// CAST      rabbit (rabbit.js: faces happy smug laugh drowsy yawn sleep dream startled run sheepish; long ears for
//           "쭉~"), turtle (turtle.js: happy calm effort joy hush wow; a telescoping neck; a medal), the friends
//           (critters.js: ONE model with a kind: duck cow pig dog chicken sheep cat owl raccoon; calm / cheer faces).
// MOTION    Sets rise and fold on the kit's hinge springs in waves; the cast on pivots: replacement faces and mouths on
//           the clip envelope, hops (rabbit), a diagonal crawl (turtle), wings and arms. One continuous camera path.
// SOUND     Voice leads. Beds: breeze, day birds; music home / build / wolf, ducked under the voice; sparse effects.
// BANNED    felt, sticker rims, Z letters over the sleeper, steam, taps, counting, a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildRabbit, RABBIT_FACES } from './rabbit.js';
import { buildTurtle, TURTLE_FACES } from './turtle.js';
import { buildCritter } from './critters.js';
import { buildProps } from './props.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { rabbit: '토끼', turtle: '거북이' } });
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -82, x1: 60, z0: -44, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 30, dist: 40, fov: 26, target: [-60, 2, -2] },
  testView: { dist: 14, target: [-58, 1.4, 3.6] },
  light: { target: new THREE.Vector3(1, 0, 1), key: '#ffe6c4', keyIntensity: 3.0, fill: '#f0e6d0', fillIntensity: 0.82, sky: '#fff4e0', ground: '#a9b07a', shadowExtent: 30, distance: 90, leak: '#8a6a30' },
  lens: { haze: '#dfe6c8', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.22, focusBand: 0.42, ramp: 0.3, maxBlur: 14, saturation: 1.0, greenDesat: 0.12 },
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
const rabbit = buildRabbit(H); H.scene.add(rabbit.group);
const turtle = buildTurtle(H); H.scene.add(turtle.group);
const crit = {}; for (const k of ['duck', 'pig', 'dog', 'cow', 'sheep', 'chicken', 'cat']) { crit[k] = buildCritter(H, k, { scale: 1.05 }); H.scene.add(crit[k].group); crit[k].group.visible = false; }
const owl = buildCritter(H, 'owl', { scale: 0.85 }); H.scene.add(owl.group);
const raccoon = buildCritter(H, 'raccoon', { scale: 1.15 }); H.scene.add(raccoon.group);
const props = buildProps(H);
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 12, wind: [0.9, 0.3], box: { w: 9, d: 8, h: 2.6 } });
life.fallers({ count: 8, colors: [C.leaf, C.yellow, C.pink], cut: 'leaf', size: [0.04, 0.06], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6f0c0'], size: [0.016, 0.026], height: [0.3, 1.6], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 5, colors: [C.coral, C.cream, C.yellow, C.lilac], size: 0.07, roam: 0.6, height: [0.4, 0.9], anchors: [[-56, 8], [-47, 9], [-20, 6], [0, 7], [30, 8]] });

const film = stageTale({ D, H, stage, rabbit, turtle, crit, owl, raccoon, props, world });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
D.attach(H, {
  update(t, dt) {
    if (still) { /* a held pose: the film at still.t, the lens held */ film.update(still.t ?? 0); }
    else if (TEST) { rabbit.group.position.set(-56, 0, 3.6); rabbit.setFace('happy'); turtle.group.position.set(-60, 0, 3.8); turtle.group.rotation.y = 0.8; }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (who === 'rabbit' ? rabbit.group : turtle.group),
  expose: {
    faces: { rabbit: Object.keys(RABBIT_FACES), turtle: Object.keys(TURTLE_FACES) },
    spots: film.spots,
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { rabbit: rabbit.clips().map(f), turtle: turtle.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [], R0 = [-56, 0, 3.6], T0 = [-60, 0, 3.8];
      for (const f of Object.keys(RABBIT_FACES)) out.push({ label: `rabbit: ${f}`, still: { t: 8, sets: {}, rabbitFace: f, cam: { at: [R0[0], 1.5, R0[2]], yaw: 0, pitch: 12, dist: 6, band: 0.6 } } });
      for (const f of Object.keys(TURTLE_FACES)) out.push({ label: `turtle: ${f}`, still: { t: 8, sets: {}, turtleFace: f, cam: { at: [T0[0], 0.9, T0[2]], yaw: 0, pitch: 12, dist: 5, band: 0.6 } } });
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
