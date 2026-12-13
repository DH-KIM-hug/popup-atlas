// 잠자는 숲속의 공주 (sleeping beauty): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A castle in paper, from a christening feast to a hundred years' sleep under a briar and a wedding. A picture
//           book for small children on an iPad, played straight through (no taps): warm, hushed, kind (the old fairy is
//           forgotten and hurt, not wicked; the princess wakes by herself when the hundred years are up; eight fairies
//           and eight plates at the end). Voice, script and who they are come from 톡톡 동화극장 (its recordings word
//           for word, its designs as the brief, never its art). Must not: felt, a sticker rim, teaching, taps, a moral.
// SUBJECT   The castle hall at the feast, and the thorn hedge growing over the castle (die-cut briar layers rising in
//           rings). First look: the gold plates popping up on the long cream table.
// STOCK     Smooth cardstock, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, tile 1.3)
//           and the print tooth at 30 %; the cast on thin card (T 0.035 for a 2.5-unit adult).
// PALETTE   warm stone #dccfb4 / #bba98a / #eee4cd, plaster #f0e3c6, wood #a8744a #7f5434; LEAD the feast's red and
//           gold #b8434e #e9b949 with rose #ec8fa0 and cream #fbf3dc; the briar's greens #4f7a4a #34573a #73a05e with
//           pink roses; slate-blue roofs #5c7bb8; night windows #3e4f7e; shadow tint amber; the cast carries colour
//           (six fairies in red, orange, yellow, green, blue, purple; the youngest mint, the old fairy plum and grey).
// LIGHT     lion_mouse's warm low key from the upper left (#ffe2bd, fill 0.27 of it from the front), soft amber shadows.
// LENS      fov 26; a set's wide at pitch 30-34 from 46-54 units; narration mediums 14-27 units; a speaker's close at
//           pitch 20 from 8.5 units (a two-shot at 13), the sharp band on the head.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 7 minutes.
// GROUND    one printed page: flagstone and plank floors laid as finer cards in the rooms, a meadow outside.
// LAYOUT    SETS (one page, the camera cuts while one folds and the next rises):
//             hall      x=0     R01-R05, R10 (its kitchen through the right wall), R11 from line 6 (the wedding)
//             upstairs  x=-60   R06-R07 (tower room: four steps to a platform, the wheel), R07:8-R08:4 and R11:1-5 (bedroom)
//             outside   x=+60   R08:5, R09 (the castle: a keep + four 12-sided towers with cone roofs, all folded
//                               volumes; three rings of briar layers 'briar1..3'; the front halves swing open)
//           CAST (buildPerson with options, one model): king (crown, beard, red robe, ermine cape), queen (crown, long
//           hair, blue gown, cape), princess (golden hair, tiara, pink gown; a swaddled baby in R01-R05), six fairies
//           (one fairy with colour options: gown + wings + wand), the youngest fairy (mint), the old fairy (grey bun,
//           plum, cane, grey wings, stooped), granny (grey bun, shawl, apron), grandpa (straw hat, white beard, cane),
//           prince (blue tunic, cape, circlet), cook and kid cook (chef hats, aprons), a dog, a bird.
//           MAP  R01 hall: king, queen, cradle+baby | R02 hall: table + 7 plates pop up, 7 fairies behind it, the old
//           fairy comes in at the end without a plate | R03 hall: king, queen, old fairy, the youngest hides by the
//           curtain | R04 hall: six fairies round the cradle wave wands | R05 hall: the curse, the youngest steps out,
//           the king's order | R06 upstairs: the princess climbs, the granny at the wheel | R07: the prick, she sleeps;
//           king and queen rush in; the bed | R08 bedroom: the youngest's spell, the candle out; outside: the briar
//           rises | R09 outside: grandpa and prince; the briar opens | R10 kitchen: sleepers, the prince tiptoes |
//           R11 bedroom: she wakes; the hall: everyone stretches, the wedding, eight plates, the old fairy, waving.
// MOTION    Sets rise and fold in waves; props pop on springs when the story reaches them (plates, cradle, wheel,
//           candle); the cradle rocks; the wheel turns; walks bob; wands wave with a sparkle; wings flutter; the briar
//           rises ring by ring and its front halves swing open. Faces are replacement cards; mouths on the envelope.
// SOUND     Voice leads; music home / wolf (the forgotten fairy, the curse) / build; birds and breeze outside; paper
//           flaps on folds; a pop for each blessing; snores; tiptoes; rustles for the briar.
// BANNED    felt, sticker rims, steam, Z letters over sleepers, taps, counting, the closing moral (cut).
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, buildBaby, buildDog, buildBird, FACES } from './people.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const SPEAKERS = { king: '왕', queen: '왕비', old: '늙은 요정', young: '막내 요정', fred: '빨강 요정', forange: '주황 요정', fyellow: '노랑 요정', fgreen: '초록 요정', fblue: '파랑 요정', fpurple: '보라 요정', princess: '공주', granny: '할머니', grandpa: '할아버지', prince: '왕자' };
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: SPEAKERS });

{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -84, x1: 92, z0: -30, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 34, dist: 50, fov: 26, target: [0.5, 2.0, -0.5] },
  testView: { dist: 17, target: [5.0, 2.0, 0] },
  light: { target: new THREE.Vector3(1, 0, 1), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 30, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dcc79a', hazeStart: 50, hazeEnd: 130, hazeAmount: 0.2, focusBand: 0.4, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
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

// ---- the cast: one person model with options -----------------------------------------------------------------------
const fairy = (name, dress, seed) => buildPerson(H, { name, dress, dress2: '#fbf3dc', hair: ['#e0b25a', '#8a4a2a', '#5a3a28'][seed % 3], hairStyle: seed % 2 ? 'long' : 'bun', wings: '#dff0f4', wand: true, scale: 0.72, seed, shoes: '#fbf3dc' });
const cast = {
  king: buildPerson(H, { name: 'king', dress: '#b8434e', dress2: '#e9b949', hair: '#7a4a2a', beard: '#7a4a2a', crown: 'king', cape: '#8f2f3a', ermine: true, seed: 1 }),
  queen: buildPerson(H, { name: 'queen', dress: '#5c7bb8', dress2: '#e9b949', hair: '#c9873e', hairStyle: 'long', crown: 'queen', cape: '#3e5a96', seed: 2 }),
  princess: buildPerson(H, { name: 'princess', dress: '#ec8fa0', dress2: '#fbf3dc', hair: '#e8b84e', hairStyle: 'long', crown: 'tiara', scale: 0.9, seed: 3 }),
  fred: fairy('fred', '#d9534f', 4), forange: fairy('forange', '#ee9440', 5), fyellow: fairy('fyellow', '#e8c440', 6),
  fgreen: fairy('fgreen', '#6aaa5a', 7), fblue: fairy('fblue', '#5a8fd0', 8), fpurple: fairy('fpurple', '#9a72c0', 9),
  young: buildPerson(H, { name: 'young', dress: '#8fd0b8', dress2: '#fbf3dc', hair: '#e0a85a', hairStyle: 'curly', wings: '#e8f6ff', wand: true, scale: 0.68, seed: 10 }),
  old: buildPerson(H, { name: 'old', dress: '#7a5a8a', dress2: '#b8a8c8', hair: '#c8c4c0', hairStyle: 'bun', wings: '#c8c8d0', cane: '#6a4a30', stoop: 10, scale: 0.78, seed: 11, skin: '#efcfb4' }),
  granny: buildPerson(H, { name: 'granny', dress: '#8a7a6a', dress2: '#c8b8a0', apron: '#f3ead6', hair: '#d8d4ce', hairStyle: 'bun', stoop: 8, scale: 0.86, seed: 12 }),
  grandpa: buildPerson(H, { name: 'grandpa', dress: '#7a9a5a', dress2: '#a8744a', legs: '#6a5a48', hair: '#e8e4dc', beard: '#f3efe6', hat: 'straw', cane: '#7f5434', stoop: 8, scale: 0.92, seed: 13 }),
  prince: buildPerson(H, { name: 'prince', dress: '#4a6fb0', dress2: '#e9b949', legs: '#3a3a5a', hair: '#6a4026', crown: 'circlet', cape: '#b8434e', seed: 14 }),
  cook: buildPerson(H, { name: 'cook', dress: '#e8ddc8', dress2: '#b8434e', apron: '#fbf6ea', hair: '#5a3a28', hat: 'chef', seed: 15, buttons: false }),
  kid: buildPerson(H, { name: 'kid', dress: '#e8ddc8', dress2: '#5c7bb8', apron: '#fbf6ea', hair: '#8a5a3a', hat: 'chef', scale: 0.66, seed: 16, wand: false, cane: '#9ab0c8' }),
};
for (const a of Object.values(cast)) H.scene.add(a.group);
const baby = buildBaby(H); baby.group.position.set(0, 0.28, -0.05); baby.group.rotation.x = -0.35; world.props.cradle.rock.add(baby.group);
const dog = buildDog(H); H.scene.add(dog.group);
const bird = buildBird(H); H.scene.add(bird.group);
const castAll = { ...cast, __baby: baby, __dog: dog, __bird: bird };

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 21, wind: [0.6, 0.3], box: { w: 10, d: 8, h: 3 } });
life.motes({ count: 16, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.028], height: [0.4, 2.6], speed: [0.06, 0.18], near: 3 });

const film = stageTale({ D, H, stage, cast: castAll, world });
const cam = filmCamera(film.shots, { base: film.base, cuts: film.CUT });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) { film.update(still ? still.t ?? t : t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => cast[who]?.group,
  expose: {
    faces: Object.fromEntries(Object.keys(cast).map((k) => [k, Object.keys(FACES)])),
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => Object.fromEntries(Object.entries(cast).map(([k, a]) => [k, a.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`)])),
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
