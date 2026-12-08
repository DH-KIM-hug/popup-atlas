// 골디락스와 곰 세 마리 (Goldilocks and the three bears): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A beech-and-fir wood in early summer and the bears' log cottage in its clearing, inside and out. A picture book
//           for small children on an iPad, played straight through (no taps): warm, funny, a little suspense upstairs,
//           a kind ending. Voice, script and who the four are come from 톡톡 동화극장 (its recordings, word for word; its
//           bears and girl as the brief for who they are, never its art). Must not: felt or plush, a pale sticker rim,
//           teaching (the closing moral is cut), taps, counting drills.
// SUBJECT   Three of everything, small / middle / big, inside one solid little house that opens like a dollhouse.
//           First look: the closed cottage in the clearing; then its front swings open and the bears are at home.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           1.3-unit tile) and the print tooth at 30 %: the lens comes within ~8 units of a face. Cast on thin card.
// PALETTE   moss ground #cfc79a with washes #bfbb84 #a9a874, a pale path #ead9b0; LEAD warm timber #b07a48 #c48c58 and a
//           brick-red shingle roof #a8543e; greens #7fa04e #5e8040 #4f7a4a; limewash inside #f0dcb6, planks #d7b083;
//           accents coral #e26c5c, gold #f0c44e, rose #d97b8e; ink #3a2412. The cast carries the saturation: Goldilocks's
//           curls #f2bf3c and blue pinafore #5b8ac9; papa chestnut #8a5634 in a green vest, mama honey #b9814f in rose,
//           baby light honey #d4a46a in red overalls.
// LIGHT     lion_mouse's warm low key #ffe2bd from the upper left a little toward the lens, fill 0.27, soft warm shadows;
//           while the house stands open the roof, loft and side walls stop casting (a dollhouse is lit from its open side).
// LENS      fov 26 (lion_mouse's photographed-miniature lens); the wood wide from ~60 units at pitch ~28; the open house
//           from ~40; rooms 18-24; faces 8-12. The sharp band on whoever speaks.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; 11 scenes, 440 s (the vo clips get pads).
// GROUND    moss and leaf litter printed on the page; a pale path as a flat paper layer from the left (Goldilocks) to the
//           door and on to the right (the bears' walk).
// SETS      one set, 'wood': the cottage (a solid volume on one level hinge: floor, gables, side walls, two-slope roof,
//           chimney box; its front gable is a dollhouse door on a vertical hinge) and the wood round it.
//           Inside, the ground floor: kitchen (stove + pot, table, three bowls, a fourth at the end) and parlour (three
//           chairs on a rug), and the loft on a beam above (three beds, a toy chest under the back window, a ladder).
// MAP       R01 곰 세 식구     outside -> the front opens -> the kitchen: the bears at home, each waves (their 'hi' clips)
//           R02 앗 뜨거!       kitchen: hot porridge (steam from the bowls), the bears blow, papa says walk, out they go
//           R03 숲길           outside, the front shut: Goldilocks hums along the path, flowers, butterflies; sees the house
//           R04 똑똑똑         at the door: knock, no answer, the door creaks open, she tiptoes in
//           R05 죽 세 그릇     the front opens; kitchen: big bowl hot, middle cold, small just right, eaten up
//           R06 의자 세 개     parlour: big chair too high (legs dangle), middle too soft (sinks), small just right - crack
//           R07 침대 세 개     loft: big bed too hard, middle too soft, small cosy; she falls asleep
//           R08 곰 가족이 왔어요 the bears come home along the path; kitchen (bowls); parlour (chairs; mama hugs baby)
//           R09 누가 내 침대에? loft: they climb up, baby lifts the quilt, eyes meet, she runs to the window, the skirt snags
//           R10 미안해요       loft -> parlour: she frees the skirt, comes down, says sorry; papa forgives; they mend the chair
//           R11 다 함께 냠냠   kitchen: new porridge, a fourth bowl, all four eat (the closing moral is cut)
// CAST      one bear model at three sizes with options (bear.js: papa 4.5, mama 3.9, baby 2.55), Goldilocks (goldi.js,
//           2.6); paper models: frontal + profile T-cards, limbs on pivots, replacement face cards and mouth plates per
//           expression, the mouth on the clip envelope.
// MOTION    the wood rises at the opening on the kit's hinges; the facade and the door swing on their hinges; actors walk
//           on pivots; nothing scales or fades. One continuous camera path.
// LIFE      drifting leaves, motes, butterflies on the path.
// SOUND     voice leads (톡톡 recordings incl. the bears' hellos and Goldilocks's cut-scene shouts); birds and breeze;
//           music home / build / wolf from the library; paper flaps; sparse effects.
// BANNED    felt, sticker rims, smoke or steam from anything not hot, taps, counting, a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildBear, BEARS, BEAR_FACES } from './bear.js';
import { buildGoldi, GOLDI_FACES } from './goldi.js';
import { buildWorld } from './world.js';
import { C } from './ink.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { goldi: '골디락스', dad: '아빠 곰', baby: '아기 곰' } });
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -56, x1: 52, z0: -46, z1: 30 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 28, dist: 62, fov: 26, target: [0, 4, -3] },
  testView: { dist: 26, target: [-3, 3, -5] },
  light: { target: new THREE.Vector3(0, 0, -3), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8a078', shadowExtent: 40, distance: 100, leak: '#8a6030' },
  lens: { haze: '#d8d4a8', hazeStart: 50, hazeEnd: 130, hazeAmount: 0.24, focusBand: 0.34, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.15 },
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
const bears = { dad: buildBear(H, 'dad'), mom: buildBear(H, 'mom'), baby: buildBear(H, 'baby') };
const goldi = buildGoldi(H);
for (const b of Object.values(bears)) H.scene.add(b.group);
H.scene.add(goldi.group);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.0, seed: 17, wind: [0.9, 0.4], box: { w: 14, d: 12, h: 4 } });
life.fallers({ count: 10, colors: [C.leaf, C.leafLit, C.gold], cut: 'leaf', size: [0.05, 0.08], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 14, colors: ['#fff6da', '#f6e6b0'], size: [0.02, 0.03], height: [0.4, 2.4], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 5, colors: [C.coral, C.cream, C.gold, C.lavender], size: 0.14, roam: 0.9, height: [0.6, 1.8], anchors: [[-30, 15], [-22, 12], [-16, 10], [-34, 17], [-26, 9]] });

const film = stageTale({ D, H, stage, world, bears, goldi });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

let still = null;
D.attach(H, {
  update(t, dt) { if (still) film.update(still.t ?? 0, dt); else film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (who === 'goldi' ? goldi.group : bears[who]?.group),
  expose: {
    faces: { goldi: Object.keys(GOLDI_FACES), bear: Object.keys(BEAR_FACES) },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? Math.max(1e-6, spec.t ?? 0.4) : 1e-6, 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { goldi: goldi.clips().map(f), dad: bears.dad.clips().map(f), mom: bears.mom.clips().map(f), baby: bears.baby.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
await D.ready();
