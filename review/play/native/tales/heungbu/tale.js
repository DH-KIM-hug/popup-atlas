// 흥부와 놀부 (Heungbu and Nolbu): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A Korean village in spring: the kind younger brother's small thatched cottage and the greedy elder
//           brother's big tiled house on one page, a swallow family under the eaves, gourds on the roof. A picture
//           book for small children on an iPad, played straight through (no taps): warm, funny, a little sad in the
//           middle, cosy at the end. Voice, script and who they are come from 톡톡 동화극장 (its recordings, word for
//           word; its characters as the brief for who they are, never its art). Must not: felt or plush, a pale
//           sticker rim, teaching (the closing moral is cut), taps, counting.
// SUBJECT   Two houses that tell the two brothers: a small worn cottage full of laughter, a big proud house that
//           falls down. First look: the two roofs, straw gold against slate blue, across one yard of packed earth.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units) and the print tooth at 30 %; the cast on thin card (0.035).
// PALETTE   ground #ddcfa6 / washes #d2c290 #c8b682, yards #eadcb6; LEAD thatch #d8b25e #c39a4a, mud wall #c9a47a,
//           timber #7a5236, plaster #f3ead6, hanji doors #f7efda; tiles slate #5f6b78 #46505c; greens pine #4f7a4a
//           #6d9256, spring grass #9db46a; accents persimmon #e2843a, gourd white-green #e8eecb, plum blossom pink
//           #f1b7c0; ink #2e2016; shadow tint warm umber #8a5a34; haze #d9d2b8 (mountains go blue-green #93a598).
//           The cast carries the saturation: Nolbu blue-violet silk, his wife magenta and yellow, the dokkaebi red.
// LIGHT     Key warm white #ffe2bd from the upper left, toward the lens (as lion_mouse), fill 0.27 of the key; the
//           autumn scene goes golden, the dinner at the end goes to dusk (H.mixMood).
// LENS      fov 26; the opening wide at pitch 40 from 62 units takes both houses; each house's wide 30-36 units;
//           mediums on two people 12-16; closes on a face 6-8. Sharp band ~0.34-0.5 on whoever speaks.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; the whole tale (R01-R10) ~5.5 min.
// GROUND    A printed page of packed earth with washes and grit, a lane between the two houses, spring grass in
//           drifts at the edges, two yards laid on it as paler cut layers.
// LAYOUT    Heungbu's cottage left (x -13), Nolbu's tiled house right (x +14) on a stone plinth, a lane between them
//           with an old zelkova; pines and a persimmon round the yards; nested blue-green mountains close the top.
// SETS      'village' (mountains, trees, the lane: up all film), 'heung' (the thatched cottage, fence, jars: R01-R06),
//           'nol' (the tiled house, walls, jar terrace: R01-R08, it FOLDS FLAT when the third gourd brings it down),
//           'giwa' (Heungbu's new tiled house: rises where the cottage folds when the gourd fairies build it, R06-R10).
//           Map: R01 village wide (both houses) / R02 nol / R03-R06 heung / R07-R08 nol / R09-R10 giwa.
// CAST      one parameterised person (folk.js: toy proportions, replacement face and mouth cards per expression):
//           heung (patched white, headband and topknot), nol (blue-violet silk, a black gat, a moustache, a belly),
//           nwife (magenta skirt, yellow jacket, a bun), hwife (blue skirt, cream jacket: no lines), dok (the same
//           body: red skin, a horn, wild hair, tiger trousers, a club). Props (props.js): swallows and chicks, the
//           nest, gourds and the vine, the saw, rice, treasure, mud, the rice paddle, a dinner table.
// MOTION    Houses are solid folded volumes on one hinge each: they rise out of the page and fold back into it; the
//           cottage folds as the new house rises; Nolbu's house falls flat. Actors on pivots; faces swap by the line's
//           direction; the mouth on the clip envelope. One continuous camera path.
// SOUND     Voice leads. Beds: breeze + day birds; music home / build / wolf, ducked under a voice; paper flaps.
// BANNED    felt, sticker rims, steam not from hot food, taps, counting, the moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildFolk, FOLK_FACES, CAST } from './folk.js';
import { buildProps } from './props.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { heung: '흥부', nol: '놀부', nwife: '형수', dok: '도깨비' } });

{ // the print tooth flattened to 30 % before the first print (lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -44, x1: 44, z0: -44, z1: 24 };
const H = createHarness({
  bounds: { ...BOUNDS }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 62, fov: 26, target: [0, 2.2, -1] },
  testView: { dist: 30, target: [-12, 2.4, 0] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 36, distance: 95, leak: '#8a5a34' },
  lens: { haze: '#d9d2b8', hazeStart: 45, hazeEnd: 120, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 1.0, greenDesat: 0.15 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // the quiet sheet (lion_mouse's numbers)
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
for (const [name, opts] of Object.entries(CAST)) { cast[name] = buildFolk(H, opts); H.scene.add(cast[name].group); cast[name].group.visible = false; }
const props = buildProps(H, world);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 17, wind: [0.9, 0.4], box: { w: 14, d: 10, h: 4 } });
life.fallers({ count: 10, colors: ['#f1b7c0', '#fbe3e6', '#e9d9a0'], cut: 'leaf', size: [0.05, 0.08], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.02, 0.03], height: [0.4, 2.2], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 4, colors: ['#f6e7a0', '#ffffff', '#f1b7c0'], size: 0.08, roam: 0.6, height: [0.4, 1.0], anchors: [[-18, 4], [-7, 5], [8, 5], [19, 4]] });

const film = stageTale({ D, H, stage, cast, props, world });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
D.attach(H, {
  update(t, dt) {
    if (still) { for (const [n, s] of Object.entries(still.cast || {})) { const a = cast[n]; a.group.visible = true; a.group.position.set(...s.at); a.group.rotation.y = (s.yaw || 0) * Math.PI / 180; a.setFace(s.face || 'smile', !!s.open); a.pose(s.pose || {}); } }
    else if (TEST) { const a = cast.heung; a.group.visible = true; a.group.position.set(-12, 0, 3); a.setFace('smile'); a.pose({}); }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (cast[who] ? cast[who].group : null),
  expose: {
    faces: Object.fromEntries(Object.keys(CAST).map((n) => [n, Object.keys(FOLK_FACES)])),
    still(spec) { still = spec || null; for (const a of Object.values(cast)) a.group.visible = false; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => Object.fromEntries(Object.entries(cast).map(([n, a]) => [n, a.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`)])),
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [];
      for (const n of ['heung', 'nol', 'nwife', 'hwife', 'dok']) for (const f of Object.keys(FOLK_FACES)) {
        const at = [0, 0, 8];
        out.push({ label: `${n}: ${f}`, still: { cast: { [n]: { at, yaw: 0, face: f, open: false } }, cam: { at: [0, 1.55, 8], yaw: 0, pitch: 12, dist: 5.5, band: 0.7 } } });
      }
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
