// 은혜 갚은 까치 (the magpies who repaid a kindness): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A spring mountain road in old Korea; a kind young scholar on his way to the state exam saves a magpie family
//           from a serpent; that night the serpent's wife holds him in her lone house until a temple bell rings three
//           times before dawn; the magpie pair ring it with their heads and fall asleep under it; at morning he finds
//           them and the family is together again. A picture book for small children on an iPad, played straight
//           through (no taps): warm, tender, a little spooky at night, never scary. Voice, script and who they are come
//           from 톡톡 동화극장 (its recordings word for word; its designs as the brief for who they are, never its art).
//           Must not: felt or plush, a pale sticker rim, teaching or a moral (the closing moral line is cut), taps.
// SUBJECT   One road through four places that rise when the story reaches them: the road, the big pine with the nest,
//           the lone thatched house, the bell pavilion. Day turns to dusk, a moonlit night, dawn, morning, on the same
//           paper (the prints never change: light, shadow tint, haze and grade do, with lit paper doors and a lamp).
//           First look: the scholar's black gat and jade robe on the pale spring road.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units) and the print tooth at 30 %; the cast on thinner card (people 0.05, magpies 0.03).
// PALETTE   ground #dcdcb8 / washes #d0d3a6 #c2c896 (pale spring sage), road #efe2c0; LEAD pine greens #4f7048 #3a5838
//           and spring leaf #8fae62 with red bark #8a4f3a; accents azalea pink #e58aa6, violet #8f7cc0, cream #fbf3dc,
//           gold #f0c44e; the house plaster #efe4cc, thatch #d4b16a; the pavilion vermilion #b8483a, dancheong green
//           #3f8a76, tiles #5b6470, bronze #6e7a5a; ink #2e2016. The cast carries the contrast: the scholar's jade robe
//           #cfe0d6 with navy collar #33456a and red sash #c4473a under a black gat; magpies blue-black #2a2a36 and
//           white; the lady's white jeogori and deep green chima #3f6e5c; the serpent olive #6f7f3e.
// LIGHT     Day: lion_mouse's warm key from the upper left (#ffe2bd), fill 0.27 of it, amber shadows. Dusk, moonlit night
//           (pale blue key #c8d6ff, navy shadows, warm lamp and lit paper doors), dawn (rose key from the right), morning
//           (day again): H.mixMood keyed on the lines ("어느새 해가 지고", "창밖이 조금씩 환해지고").
// LENS      fov 26; wides at pitch 26-40 from 26-42 units; mediums 14-20 at 9-18; closes on faces at 8.5-11, on the nest
//           at 6.6-8.5 (pitch 12-14, the pine's pads cut by the top edge). Sharp band 0.36-0.5 on whoever speaks.
// FORMAT    iPad landscape 1180x820 @2x (the player's frame). 60 steps a second on one clock; about 7.5 minutes.
// GROUND    A printed spring page with washes, grit, grass ticks in drifts and a few petals; the road laid on it as torn
//           pale paper from the front left past the pine and the house up to the pavilion.
// LAYOUT    One road (the leading line) links the four sets: the pine left of centre (nest on a branch toward the lens),
//           the house right (door to the lens), the pavilion far back with ridges behind. Groups of 4-6 different pieces
//           round each place (small pines, broadleaf trees, azaleas, shrubs, tufts, wildflowers, rocks, stone lanterns).
// SETS      road (R01 on) | pine (R02 on) | house (rises at "저기 불빛이!", R05) | temple (rises after R07) | night (the moon
//           on its wire, dusk to dawn). Scene -> set: R01 road; R02-R04 pine; R05 road -> house; R06 house (inside, seen
//           through the open doors); R07 pine (night); R08 temple (night); R09 house (dawn); R10 road -> temple; R11 temple.
// CAST      buildPerson (person.js: one puppet, outfit 'scholar' | 'lady'), buildMagpie (magpie.js: kind 'mom' | 'dad' |
//           'chick'; three chicks, three friends for the flight), buildSnake (snake.js: a chain of T sections on a path);
//           props (props.js): bow, arrow, water bowl. Replacement face cards per expression, mouths on the envelope.
// MOTION    Sets rise on the kit's hinge springs in waves. Walks and runs on paths, flights on paths with flapping wings,
//           the serpent climbs and flees along one path (up one helix, down a wider one); the bell swings on its hook.
//           One continuous camera path; nothing scales or fades.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze, day birds (day and morning); music home / wolf (the serpent, the
//           bargain) / build (the flight), ducked under a voice; sparse effects from the shared library.
// BANNED    look.md's tells + felt, sticker rims, smoke (the lamp's flame glows, nothing steams), taps, counting drills,
//           a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, PERSON_FACES } from './person.js';
import { buildMagpie, BIRD_FACES } from './magpie.js';
import { buildSnake } from './snake.js';
import { buildBow, buildArrow, buildBowl } from './props.js';
import { buildWorld, C } from './world.js';
import { STAGING, MOODS, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { sch: '선비', snake: '여인', mom: '엄마 까치', dad: '아빠 까치', chick: '아기 까치' } });

{ // the print tooth flattened before the first print (as lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -50, x1: 46, z0: -52, z1: 26 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 42, fov: 26, target: [-17, 1.6, 6.5] },
  testView: { dist: 16, target: [-4.6, 2.0, 2.4] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8a078', shadowExtent: 34, distance: 90, leak: '#8a6a34' },
  lens: { haze: '#d2d4b4', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 15, saturation: 0.98, greenDesat: 0.2 },
  moods: MOODS, autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // the quiet sheet (as lion_mouse)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
const world = buildWorld(H, stage);
const sch = buildPerson(H, { outfit: 'scholar', name: 'scholar', faces: ['calm', 'happy', 'surprised', 'brave', 'worried', 'scared', 'sleep', 'moved'] });
const lady = buildPerson(H, { outfit: 'lady', name: 'lady', faces: ['calm', 'stern', 'sly', 'surprised', 'soft'], scale: 0.96 });
const mom = buildMagpie(H, { kind: 'mom', name: 'mother magpie', scale: 0.85 });
const dad = buildMagpie(H, { kind: 'dad', name: 'father magpie', scale: 0.92 });
const chicks = [0, 1, 2].map((i) => buildMagpie(H, { kind: 'chick', name: `chick ${i}`, scale: 0.66 }));
const friends = [0, 1, 2].map((i) => buildMagpie(H, { kind: 'dad', name: `magpie friend ${i}`, scale: 0.8 }));
const serpent = buildSnake(H, { n: 18, spacing: 0.3, r: 0.16 });
const bow = buildBow(H); sch.handL.add(bow); bow.rotation.set(0, 0, 0); bow.position.set(0, 0, 0.05);
const arrow = buildArrow(H), bowl = buildBowl(H);
for (const o of [sch.group, lady.group, mom.group, dad.group, ...chicks.map((c) => c.group), ...friends.map((f) => f.group), serpent.group, arrow, bowl]) H.scene.add(o);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.4, seed: 21, wind: [0.9, 0.3], box: { w: 10, d: 8, h: 3 } });
life.fallers({ count: 10, colors: [C.azalea, C.cream, '#f6d7dc'], cut: 'leaf', size: [0.04, 0.07], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });   // a few drifting petals
life.flyers({ count: 4, colors: [C.cream, C.gold, C.azalea, C.violet], size: 0.07, roam: 0.6, height: [0.4, 0.9], anchors: [[-14, 14], [-5, 12.5], [3, 12], [8, 11]] });

const film = stageTale({ D, H, stage, world, cast: { sch, lady, mom, dad, chicks, friends, serpent, bow, arrow, bowl } });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
D.attach(H, {
  update(t, dt) { if (still) film.update(still.t ?? 1); else film.update(TEST ? 40 : t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: film.speakerGroup,
  expose: {
    faces: { sch: sch.faces, snake: lady.faces, mom: Object.keys(BIRD_FACES), dad: Object.keys(BIRD_FACES), chick: Object.keys(BIRD_FACES) },
    spots: film.spots,
    /** A still: { t (the film's pose at t), cam: { at, yaw, pitch, dist, band }, sets }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { sch: sch.clips().map(f), lady: lady.clips().map(f), mom: mom.clips().map(f), chick: chicks[0].clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [], SPT = [0, 0.03, 30];
      for (const f of sch.faces) out.push({ label: `scholar: ${f}`, still: { t: 1, cam: { at: [-27.6, 2.6, 13.4], yaw: 10, pitch: 8, dist: 6, band: 0.7 } } });
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
