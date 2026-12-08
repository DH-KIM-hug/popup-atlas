// 콩쥐팥쥐 (Kongjwi and Patjwi): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A Korean village in early autumn: 콩쥐's thatched house and yard, a field, a stream with stepping stones, the
//           magistrate's tiled house and court. A picture book for small children on an iPad, played straight through
//           (no taps): warm, gentle, a little funny (팥쥐 eating, the fans). Voice, script and who they are come from 톡톡
//           동화극장 (its recordings word for word; its designs as the brief for who they are, never its art). Must not:
//           felt or plush, a pale sticker rim, a flat house front, teaching (the closing moral is cut), taps.
// SUBJECT   The helpers: an ox, a toad, sparrows, a fairy each come to 콩쥐's task. First look: the thatched house (the
//           one solid golden volume) and 콩쥐's coral chima in the pale yard. The key prop: the onggi jar with the hole.
// STOCK     Smooth cardstock, the quiet sheet of lion_mouse (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a tile of
//           1.3 units) and the print tooth at 30 %; cast on thin card (people 0.04, toad 0.03, sparrows 0.02, ox 0.06).
// PALETTE   ground #e9dcbc, washes #dfcfa6 #d0bd8e, yards #efe2c2; LEAD thatch straw #d9b062 #b88d44 and tile slate
//           #5d6672; greens #7fa058 #5f8044 #4f7a52 (pine); accents persimmon #ef7f2c, cosmos pink #f2a6c4, red #d9503e;
//           stream #8cc3d6 / #5f9fbc; far hills blue-green #a9c0a4 .. #7488a0 (layered Korean mountains); ink #3a2412.
//           The cast carries the saturation: 콩쥐 butter + coral, 팥쥐 lilac + orange, 새엄마 plum + teal, 원님 indigo.
// LIGHT     Key warm white #ffe2bd from the upper left (az ~-55, el ~44), fill ~0.27 from the front, soft amber shadows;
//           R06 dims toward dusk (the loom at night), lamplight in the open door.
// LENS      fov 26; the opening wide at pitch 42 from 46 units; each scene opens on its set's wide (pitch 30-38, 13-30
//           units), then a medium on whoever speaks (pitch 22-26, 6.5-12 units), a pull back for narration.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 6 minutes.
// GROUND    A printed page in pale earth with washes and grit; paler yards for the home and the court, a tilled field,
//           the stream as torn blue layers with ripples, paths between the places.
// LAYOUT    One village along x: court (x -50) - stream (x -24) - home (x 0) - field (x 30). Each place: its house at the
//           back (solid volume), a tree as a landmark, the action in the yard in front, far hill sails close the top.
// SETS      home (R01, R03, R04, R05, R06), field (R02; furrows rise behind the ox), stream (R07, R09:1), court (R08-R10).
//           Houses are rigid solid volumes standing from the start (4 walls, stone base, hip roof with turned-up eaves,
//           a ridge, hip caps); every other piece of a set rises on hinges in a wave when the tale goes there.
// CAST      buildPerson (콩쥐 x3 outfits: plain, the fairy's gift, the bride; 팥쥐; 새엄마; 선녀; 원님), buildOx, buildToad,
//           buildSparrow (x5). Replacement face cards per expression, the mouth on the clip's envelope.
// MAP       R01 home: kong, step, pat | R02 field: kong, step, ox | R03 home well: kong, step | R04 home jar: kong, toad |
//           R05 home mat: kong, step, sparrows | R06 home, night, the loom in the room behind the open door: kong, fairy |
//           R07 stream: kong (gift) | R08 court: step, pat, kong | R09 stream then court: won, kong | R10 court: all.
// MOTION    Hinge waves for the sets; actors on pivots (sleeves, head, lean); walks, hops (toad, stones), the ox
//           ploughing, sparrows flying down, the fairy descending; nothing scales or fades (props are swapped).
// SOUND     Voice leads. Beds: breeze, day birds; music home / build; paper flaps on waves; sparse effects.
// BANNED    felt, sticker rims, flat house fronts, steam, taps, counting, the moral (R10 "착한 마음은 도움을 불러와요." cut).
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, buildOx, buildToad, buildSparrow, PERSON_FACES } from './cast.js';
import { INK } from './ink.js';
import { buildWorld, C } from './world.js';
import { makeProps } from './props.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { kong: '콩쥐', pat: '팥쥐', step: '새엄마', fairy: '선녀', won: '원님', ox: '소', toad: '두꺼비', sparrow: '참새' } });
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -68, x1: 48, z0: -46, z1: 28 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 42, dist: 46, fov: 26, target: [0, 1.6, -2] },
  testView: { dist: 18, target: [0, 1.6, 1] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 30, distance: 90, leak: '#a0602c' },
  lens: { haze: '#d8d2b8', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.15 },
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
const props = makeProps(H);
const add = (m) => { H.scene.add(m.group); return m; };
const cast = {
  kong: add(buildPerson(H, { name: 'kong', height: 2.9 })),
  kongGift: add(buildPerson(H, { name: 'kong gift', height: 2.9, jacket: INK.giftJacket, sleeves: INK.stripes, skirt: INK.giftSkirt, skirtBand: INK.giftBand, ribbon: '#d9547a', shoes: '#e86a8a', shoeFlower: '#fbe9ef' })),
  kongBride: add(buildPerson(H, { name: 'kong bride', height: 2.9, robe: true, jacket: INK.brideRobe, jacketTrim: INK.brideBand, sleeves: INK.stripes, skirt: INK.brideRobe, hair: 'bun', hat: 'jokduri', cheeks: true, shoes: '#e86a8a' })),
  pat: add(buildPerson(H, { name: 'pat', height: 2.8, jacket: INK.patJacket, skirt: INK.patSkirt, ribbon: INK.patRibbon })),
  step: add(buildPerson(H, { name: 'step', height: 3.3, jacket: INK.stepJacket, skirt: INK.stepSkirt, ribbon: INK.stepRibbon, hair: 'bun' })),
  fairy: add(buildPerson(H, { name: 'fairy', height: 3.2, jacket: INK.fairyJacket, sleeves: INK.stripes, skirt: INK.fairySkirt, ribbon: '#f6b9a6', hair: 'fairy', scarf: [INK.fairyScarf, INK.fairyScarf2], shoes: '#fdf8ee' })),
  won: add(buildPerson(H, { name: 'won', height: 3.4, robe: true, jacket: INK.wonRobe, skirt: INK.wonRobe, jacketTrim: INK.wonRobeDeep, hair: 'none', hat: 'samo', shoes: '#2a2224' })),
  ox: add(buildOx(H)),
  toad: add(buildToad(H)),
  birds: Array.from({ length: 5 }, (_, i) => add(buildSparrow(H, { name: `sparrow ${i}` }))),
};
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.0, seed: 17, wind: [0.94, 0.34], box: { w: 16, d: 14, h: 4 } });
life.fallers({ count: 10, colors: [C.autumn, C.persimmon, C.straw], cut: 'leaf', size: [0.05, 0.08], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.02, 0.03], height: [0.3, 2.0], speed: [0.1, 0.3], near: 3 });

const film = stageTale({ D, H, stage, cast, world, props });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);
H.lamp(world.home.doorAt.x, 1.8, world.home.doorAt.z - 1.6, 1.4, 7);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) { if (!TEST) film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: film.speakerGroup,
  expose: {
    faces: { person: Object.keys(PERSON_FACES) },
    spots: film.spots,
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
