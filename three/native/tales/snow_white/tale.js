// 백설공주 (Snow White): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A small storybook kingdom in three places on one page: the queen's stone room with the magic mirror, the
//           deep dark woods with the dwarfs' little cottage in a clearing and a hill beyond it, and the cottage's one
//           warm room (a table of seven, seven little beds). Played straight through (no taps) for small children on an
//           iPad: calm, warm, a little spooky in the woods and at the window, funny with the little beds. Voice, script
//           and who everyone is come from 톡톡 동화극장 (its recordings, word for word; its designs as the brief for who
//           they are, never its art). Must not: felt or plush, a pale sticker rim, a flat or open house, teaching, taps,
//           the queen's grim end (the script says only "왕비는 멀리 떠났어요"), a kiss (the apple piece falls out).
// SUBJECT   The twist: everything in the cottage is small (door, chairs, beds), so the girl is too big for all of it.
//           First look: snow by the tall window in the queen's room (her red bow and yellow skirt against lilac stone).
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units) and the print tooth at 30 %; prints at 1.5x (setPrintScale). The cast on thin card (0.03).
// PALETTE   forest page #9fae74 / washes #7f9a5a #5f7a44 #8fb060, trail #d9c79a; pines #3f6a4a #2c5040, bark #6a4a36;
//           castle stone #c9bfcf #a99cb4 with plum #6a3a6e and gold #e2b03a, tiles cream #efe2d6 / rose #e8b4b8;
//           cottage plaster #f3e6c6, timber #8a5a3a, roof clay #b4553a, planks #c8925a; quilts in seven colours.
//           The cast carries the saturation: snow blue #3a5fa8 + yellow #f2d16b + red bow, the queen plum and black.
// LIGHT     the harness key, warm white #ffe2bd from the upper left toward the lens; fill 0.27; dusk at the cottage
//           and in the evening (mixMood 'dusk' 0.5), night when the dwarfs come home (mixMood 'night' 0.5).
// LENS      fov 26; wides 13-30 units at pitch 14-26; mediums on whoever speaks 5-7 units at pitch ~12; chorus lines a
//           group shot with a wide sharp band (0.6+). Sharp band on the speaker's head.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; the whole tale (11 scenes) about 12 minutes.
// GROUND    one printed forest page (washes, moss dots, grass ticks in drifts, a torn-paper trail to the cottage and a
//           path to the hill); the castle's tiled floor and the cottage's plank floor are sheets laid on it.
// LAYOUT    castle at x -50, woods x -24..-6, cottage at (2, -2), hill at (18, -2), the cottage room at x +50. Every
//           place faces the lens (+z): its back wall or back rows close the top of the frame.
// MOTION    sets rise on the kit's hinges in waves when the tale first goes there (castle 0, forest R02, room R04, the
//           big bed on "짠!", the coffin in R10); the cottage door swings on "삐걱"; actors on pivots: replacement faces,
//           walking legs and arms, lying down on beds and in the coffin. One continuous camera path.
// LIFE      dust motes in the light; the mood moves day -> dusk -> night -> morning.
// TYPES     cards (walls, trees, bushes, chairs), crosses (pines, oaks), folded volumes (the cottage with a hip roof and
//           chimney stack, the table, beds, the coffin base), layered stacks (hills), sheets (floors), paper models (cast).
// SOUND     voice leads; music home / wolf / build ducked under the voice; paper flaps on the waves; knocks, a creak,
//           steps, hammering, snores, birds.
// BANNED    felt, sticker rims, steam or smoke from cold things (the chimney is cold), taps, counting, a moral.
// QA        shoot.py stills, sheets lines, check_lines, gpu_mem.
// CAST      snow, queen, granny (the queen disguised), hunter, prince, seven dwarfs (one model, hat / beard / tunic
//           options), the mirror (a face on the glass). SETS: castle (R01, R09a), forest (R02, R03, R09b, R10, R11),
//           room (R04-R08, R10b), bigbed, coffin.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from './cam.js';
import { buildPerson, buildDwarf, buildMirror, makeApple, makeLantern, makePick, makeBroom, makeBasket, SKIN, FACES } from './people.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const DWN = { dwarfa: '난쟁이', dwarfb: '난쟁이', dwarfc: '난쟁이', dwarfd: '난쟁이', dwarfe: '난쟁이', dwarff: '난쟁이', dwarfg: '난쟁이' };
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { snow: '백설공주', queen: '왕비', granny: '할머니', hunter: '사냥꾼', prince: '왕자', mirror: '거울', ...DWN } });

{ // the print tooth flattened to 30 % before the first print (lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -64, x1: 64, z0: -26, z1: 20 }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 26, dist: 30, fov: 26, target: [-50, 2.4, -2.5] },
  testView: { dist: 12, target: [2, 1.5, 0] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a0a078', shadowExtent: 26, distance: 80, leak: '#7a5a3c' },
  lens: { haze: '#c8cfb0', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.2, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -64, x1: 64, z0: -26, z1: 20 });
setPrintScale(1.5);
{ // lion_mouse's quiet sheet: smooth matte card with a few fibres (the kit's default reads as plush this close)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = buildWorld(H, stage);

// ---- the cast ---------------------------------------------------------------------------------------------------------
const share = {};
const snow = buildPerson(H, { name: 'snow', skin: SKIN.snow, hair: '#2a1c1a', hairStyle: 'bob', bow: '#d8423a', bodice: '#3a5fa8', skirt: '#f2d16b', sleeve: '#3a5fa8', puff: '#4a72c0', slash: '#d8423a', collar: '#fbf7ee', style: 'gown', lash: true, legH: 0.42, bodyH: 0.95, shoulder: 0.19, hem: 0.36, shoes: '#c8423a', lace: '#e8c25a' });
const queen = buildPerson(H, { name: 'queen', skin: '#f6dccd', hair: '#1e1418', hairStyle: 'bun', crown: '#e2b03a', bodice: '#4a2a64', skirt: '#5b3a7a', sleeve: '#4a2a64', cape: '#1e1a26', capeCollar: '#efe8f4', style: 'gown', lash: true, brow: '#1e1418', legH: 0.44, bodyH: 1.05, shoulder: 0.2, hem: 0.4, trim: '#e2b03a', shoes: '#2a1a2a' });
const granny = buildPerson(H, { name: 'granny', skin: SKIN.old, hair: '#cfcac4', hood: '#4a3b52', wisps: '#d8d4ce', bodice: '#4a3a30', skirt: '#5c4636', sleeve: '#4a3b52', apron: '#8a7a5a', style: 'gown', nose: 'hook', old: true, legH: 0.4, bodyH: 0.92, shoulder: 0.2, hem: 0.36, patch: '#7a6a4a', shoes: '#3a2a20' });
const hunter = buildPerson(H, { name: 'hunter', skin: SKIN.tan, hair: '#5a3a24', hairStyle: 'short', style: 'tunic', dress: '#4f7a3e', sleeve: '#46703a', belt: '#4a3024', legs: '#6a4a30', shoes: '#3a2a1c', hat: 'feather', hatColor: '#3f5f30', beard: '#6a4a30', legH: 0.6, bodyH: 0.85, shoulder: 0.23, hem: 0.27 });
const prince = buildPerson(H, { name: 'prince', skin: SKIN.rose, hair: '#6a4426', hairStyle: 'short', style: 'tunic', dress: '#c0392b', sleeve: '#a8302a', trim: '#e8c25a', belt: '#e8c25a', cape: '#2c4a8a', legs: '#efe6d6', shoes: '#4a3024', crown: '#e8c25a', legH: 0.62, bodyH: 0.85, shoulder: 0.22, hem: 0.26 });
const dwarfs = [0, 1, 2, 3, 4, 5, 6].map((i) => buildDwarf(H, i, share));
const mirror = buildMirror(H);
world.castle.wall.pivot.add(mirror.group); mirror.group.position.set(-3.5, 1.3, 0.1);
for (const m of [snow, queen, granny, hunter, prince, ...dwarfs]) { H.scene.add(m.group); m.group.visible = false; }
// props
const props = { apple: makeApple(H), basket: makeBasket(H), broom: makeBroom(H), lanterns: [], picks: [] };
granny.hold(props.basket, -1, { z: 0.06 }); snow.hold(props.broom, -1, { z: 0.06 });
for (const d of dwarfs) { const l = makeLantern(H); d.hold(l, 1, { z: 0.05 }); props.lanterns.push(l); const p = makePick(H); d.hold(p, -1, { z: 0.05, rz: 0.4 }); props.picks.push(p); }
H.scene.add(props.apple);

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.0, seed: 7, wind: [0.9, 0.3], box: { w: 9, d: 7, h: 3 } });
life.motes({ count: 14, colors: ['#fff6da', '#f6e6b0'], size: [0.014, 0.024], height: [0.3, 2.2], speed: [0.08, 0.25], near: 3 });

const cast = { snow, queen, granny, hunter, prince, dwarfs, mirror };
const film = stageTale({ D, H, stage, cast, world, props });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) {
    if (TEST) { snow.group.visible = true; snow.group.position.set(2, 0, 1.5); snow.setFace('happy'); }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: film.speakerGroup,
  expose: {
    faces: { person: Object.keys(FACES) },
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? Math.max(0.4, spec.t || 0) : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [k, m] of Object.entries({ snow, queen, granny, hunter, prince, dwarfa: dwarfs[0] })) o[k] = m.clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
