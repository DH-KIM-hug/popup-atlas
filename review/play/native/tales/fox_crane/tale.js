// 여우와 두루미 (the fox and the crane): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A forest meadow in early autumn: the fox's thatched cottage on one side, the crane's round reed hut by a
//           pond on the other, and inside each house a dinner that one friend cannot eat. A picture book for small
//           children on an iPad, played straight through (no taps): warm, funny, a little sad in the middle, glad at
//           the end. The two dishes ARE the story: the flat plate (a wide disc, the soup a thin film: a beak only taps
//           it) and the tall jar (a tower with a neck as narrow as a beak: a snout cannot go in); both are shown close
//           whenever the words reach them. Voice, script and who the two are come from 톡톡 동화극장 (its recordings,
//           word for word; its fox and crane as the brief for who they are, never its art). Must not: felt or plush,
//           a pale sticker rim, teaching (the quiz line and the closing moral are cut), taps, steam from cold things.
// SUBJECT   The twist: a long beak and a short snout, a flat plate and a tall jar. First look: the fox's russet tail
//           and the crane's red crown against a muted green meadow.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           tile 1.3 units) and the print tooth flattened to 30 %: the lens comes within 5 units. Cast on thin card
//           (0.028 x their scale 2).
// PALETTE   ground #dcdcba / washes #d0d2a6 #c2c794 (pale sage straw); LEAD muted paper greens #8fa05a #6f8a4a #a8b46a
//           #4f7048 with autumn accents #d98a3e #e8bc4e #c2603a; thatch #c9ad6a; water #8fbcb8; kitchen ochre
//           #e9c98e / boards #c99a68; crane room celadon #c9dccf / mat #dccca2; ink #3a2412. The cast carries the
//           saturation: fox #e07f3c + cream, crane cream-white + black + red #d6463a, jar glaze #6f9fb4, plate rim
//           #5f86b0, soup #e7a64a; guests duck #f2d064, butterfly #a88ccc.
// LIGHT     lion_mouse's: key warm white #ffe2bd from the upper left toward the lens, fill 0.27 of it, soft amber
//           shadows. R08 goes to night (the harness's dusk -> night moods) and the paper lanterns glow (lit panes).
// LENS      fov 26; wides at pitch 38-42 from 34-44 units; mediums 26-34 deg at 12-18; closes on the dishes 20-28 deg at
//           5-8 units (the plate an ellipse under the beak, the jar towering over the fox). Sharp band on whoever
//           speaks or on the dish the words name.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 300 s.
// GROUND    A printed meadow page with washes, grit, fallen-leaf flecks and grass ticks in drifts; a sandy path from
//           the cottage to the hut; the pond as a cut layer with ripples and lily pads; board / mat floors as sheets.
// SETS      'meadow' (R01, R04, R07, R08; stands from the opening), 'feast' (the cloth table, lantern posts, bunting
//           and lanterns: rises in R07), 'kitchen' (R02-R03, x = -46: a room box with a stove and the pot, the table,
//           stools), 'craneroom' (R05-R06, x = +46: a room box, a woven mat, potted reeds, a low table). Interiors
//           rise when the tale goes in and fold flat when it leaves; the lens glides across the page between them.
// MAP       R01 meadow: fox (with the letter) + crane      R02 kitchen: fox at the stove (pot, ladle, steam), plate
//           R03 kitchen: fox + crane at the table (plates)  R04 meadow: crane at her hut, fox at his cottage, the jar
//           R05 crane room: fox + crane, the tall jars      R06 crane room: fox + crane, the plate and the jar
//           R07 meadow feast: fox, crane, duck, butterfly, the four dishes   R08 the same at night, lanterns lit
// CAST      fox.js, crane.js (paper models, replacement faces per expression, mouth on the envelope); props.js: the
//           flat plate, the tall jar, the soup pot, the letter, the wide bowl, the potted flower, lanterns, tables,
//           the duck and the butterfly (each a function with options).
// MOTION    Sets rise / fold in waves on the kit's hinges; actors on pivots (walks, hops, pecks, licks, a nose stuck
//           in a jar, a pratfall); nothing scales or fades. One continuous camera path.
// LIFE      Falling leaves, motes, butterflies at the flowers by day; a flock crossing.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze + day birds; music home / build; paper flaps on folds; sparse
//           effects (bubble for the pot, pats for pecks, pop, flop, boing, footsteps).
// BANNED    look.md's tells + felt, sticker rims, steam from cold things, taps, counting, a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildFox, FOX_FACES } from './fox.js';
import { buildCrane, CRANE_FACES } from './crane.js';
import { propKit, flatPlate, tallJar, soupPot, soupJug, letterCard, wideBowl, potFlower, lantern, table, buildDuck, buildButterfly } from './props.js';
import { buildWorld, C, KX, CX } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { fox: '여우', crane: '두루미' } });
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -60, x1: 60, z0: -36, z1: 20 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 42, fov: 26, target: [0, 2, 0] },
  testView: { dist: 17, target: [0, 2, 1] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8a078', shadowExtent: 30, distance: 90, leak: '#9a6a34' },
  lens: { haze: '#d2d0a8', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.34, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.25 },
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
const fox = buildFox(H), crane = buildCrane(H), duck = buildDuck(H, { scale: 2.3 }), fly = buildButterfly(H, { size: 0.8 });
H.scene.add(fox.group, crane.group, duck.group, fly.group);

// ---- props: built once, placed by the staging (they appear when the story reaches them) --------------------------------
const PK = propKit(H);
const props = {};
props.letter = letterCard(PK); fox.hand.add(props.letter); props.letter.rotation.set(0, -1.1, 0); props.letter.position.set(0.02, -0.12, 0.06); props.letter.scale.setScalar(0.85);
props.letterC = letterCard(PK); crane.hand.add(props.letterC); props.letterC.rotation.set(0, 0.9, 0); props.letterC.position.set(0, -0.1, 0.02); props.letterC.scale.setScalar(0.8); props.letterC.visible = false;
props.handPlate = flatPlate(PK, { r: 0.24 }); fox.hand.add(props.handPlate); props.handPlate.rotation.set(-0.3, 0, 0); props.handPlate.position.set(0, 0, 0.12); props.handPlate.visible = false;
props.pot = soupPot(PK); world.kitchen.stoveTop.add(props.pot); props.pot.position.set(0, 0, 0.05);
// the kitchen table, its two flat plates
stage.build('kitchen', () => {
  const t = table(PK, { w: 3.0, d: 1.5, h: 1.0 });
  props.kTable = t; props.kTableH = H.popup(null, null, { node: t, height: 1.3, x: KX + 0.7, z: 0.5, yaw: 0, sway: 0 });
});
props.plateF = flatPlate(PK); props.kTable.add(props.plateF); props.plateF.position.set(-0.95, props.kTable.userData.h, 0.1);
props.plateC = flatPlate(PK); props.kTable.add(props.plateC); props.plateC.position.set(0.95, props.kTable.userData.h, 0.1);
// the crane's room: a low table for R06, and the jars
stage.build('craneroom', () => {
  const t = table(PK, { w: 2.4, d: 1.2, h: 0.62, wood: '#7e5a3e' });
  props.lowTable = t; H.popup(null, null, { node: t, height: 0.9, x: CX + 0.5, z: -0.9, yaw: 0, sway: 0 });
});
props.plateR = flatPlate(PK); props.lowTable.add(props.plateR); props.plateR.position.set(-0.5, props.lowTable.userData.h, 0.1); props.plateR.visible = false;
props.jarF = tallJar(PK, H, { h: 2.55, belly: 0.62 }); props.jarC = tallJar(PK, H, { h: 2.55, belly: 0.62, glaze: '#7aa88e', deep: '#507a62' }); H.scene.add(props.jarF, props.jarC);
props.jarOut = tallJar(PK, H, { h: 2.55, belly: 0.62 }); H.scene.add(props.jarOut);
props.jug = soupJug(PK); H.scene.add(props.jug); props.jug.visible = false;
// the feast: the cloth table, lanterns on the bunting, the four dishes
stage.build('feast', () => {
  const t = table(PK, { w: 4.6, d: 1.6, h: 0.95, wood: '#9a6a42', cloth: '#e8dcc4' });
  props.fTable = t; H.popup(null, null, { node: t, height: 1.3, x: 0, z: -0.7, yaw: 0, sway: 0 });
});
props.lanterns = [-3.4, -1.7, 0, 1.7, 3.4].map((x, i) => { const l = lantern(PK, H, { col: i % 2 ? '#f2b04a' : '#ee8a4a' }); l.position.set(x, 4.25 - 0.6 * Math.sin((x + 5.2) / 10.4 * Math.PI) - 0.1, -2.38); H.scene.add(l); l.visible = false; return l; });
for (const l of props.lanterns) H.glowing(l);
props.plateX = flatPlate(PK); props.fTable.add(props.plateX); props.plateX.position.set(-1.85, props.fTable.userData.h, 0.2);
props.jarX = tallJar(PK, H, { h: 2.55, belly: 0.62, glaze: '#7aa88e', deep: '#507a62' }); H.scene.add(props.jarX);
props.bowl = wideBowl(PK); H.scene.add(props.bowl);
props.flower = potFlower(PK); props.fTable.add(props.flower); props.flower.position.set(1.3, props.fTable.userData.h, -0.2);

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 11, wind: [0.94, 0.34], box: { w: 10, d: 9, h: 3 } });
life.fallers({ count: 12, colors: [C.autumn, C.gold, C.grass], cut: 'leaf', size: [0.05, 0.08], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.8], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 4, colors: [C.coral, C.cream, C.gold, C.lavender], size: 0.07, roam: 0.6, height: [0.3, 0.8], anchors: [[-6.5, 4.8], [6.2, 5.2], [-12, 9], [10, 10]] });
life.flock({ size: 5, every: 50, cross: 13, height: 4.2, span: 30, wing: 0.24, colors: ['#fbf3dc', '#efe2c4'] });

const film = stageTale({ D, H, stage, fox, crane, duck, fly, world, props });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
D.attach(H, {
  update(t, dt) {
    if (still) { film.update(still.t ?? 0, dt, still); } else if (TEST) { film.update(D.at('R03_plate:4', 0.5), dt); }
    else film.update(t, dt);
    life.group.visible = Math.abs(H.target.x) < 30;      // leaves and motes fall outdoors only (the interiors sit at x = +-46)
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (who === 'fox' ? fox.group : who === 'crane' ? crane.group : null),
  expose: {
    faces: { fox: Object.keys(FOX_FACES), crane: Object.keys(CRANE_FACES) },
    spots: film.spots,
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { fox: fox.clips().map(f), crane: crane.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => film.expressions(),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
