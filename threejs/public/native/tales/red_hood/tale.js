// 빨간 모자 (little red riding hood): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A soft spring forest: hood's home at one end of a winding path, granny's cottage in a clearing at the
//           other, a flower meadow off the path. A picture book for small children on an iPad, played straight through
//           (no taps): warm, gentle, a little suspense and nothing scary (the wolf is a comic storybook wolf; granny is
//           never shown being swallowed: the door shuts, a gulp). Voice and script are 톡톡 동화극장's recordings, word
//           for word (the closing moral is cut). Must not: felt or plush, a pale sticker rim, teaching, taps.
// SUBJECT   The red hood: the one saturated red in a green world. First look: the cottage door and mama in it.
// STOCK     Smooth cardstock, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a 1.3 unit
//           tile) and the print tooth at 30 %; the cast on thin card (0.03).
// PALETTE   ground #b9c98a / washes #a9bd7c #94ab6a #cbd89e; path earth #e6d2a6; LEAD greens #6f9a4a #4f7a3c #3f6e4a
//           (firs) with flowers red #d94a3c, yellow #f0c44e, blue #6f8fd0, pink #ef9fb0; houses plaster #f3e6cc,
//           timber #8a5a3a, roofs terracotta #c8643e and plum #a8627a; the room's wallpaper #efd8c4, floor #c99a66,
//           quilt #e88f8a; ink #3a2412; shadow tint moss-brown #5a6a2c; haze #d8e2b8. The cast carries the saturation:
//           hood's red #d8433a, mama blue, granny lavender, hunter green, the wolf blue-grey #8e96a4.
// LIGHT     lion_mouse's: a warm key #ffe2bd from the upper left (azimuth ~-55 deg, elevation ~44), fill 0.27 of the
//           key from the front, soft shadows; the room is lit by the same sun through its open front and window.
// LENS      fov 26 (lion_mouse's photographed-miniature lens); wides at pitch 30-46 from 26-48 units; mediums 16-26 deg
//           at 9-16; closes 12-16 deg at 6-8 on a face. Sharp band 0.36-0.6 on whoever speaks.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 7 minutes.
// GROUND    A printed meadow-green page with washes, grass ticks and clover; a winding path of pale earth (printed and
//           laid on as a finer sheet), a faint trodden shortcut in front, flower dots in the meadow.
// LAYOUT    Leading line: the path from hood's door (left) to granny's (right). Landmarks: the two cottages, the big
//           tree where the wolf hides (centre), the meadow behind the path; the shortcut runs in front, low.
//   sets    forest  (opening on: home cottage + fence + garden, ~150 trees / bushes / flowers, the meadow)
//           cottage (granny's house outside: R06 the wolf knocks and goes in; folds flat at R06:5 and hides)
//           room    (granny's room, a cutaway in the same clearing: rises at R06:5 and stays: floor, back wall with a
//                    window hole, side wall with a door, bed, wardrobe with doors, round table)
//   cast    one figure model with options (figure.js): hood, mama, granny, hunter; the wolf on the same rig with a
//           snout plate, ears and a tail (granny's cap and gown are cards on him)
//   map     R01 R02 home: mama, hood          R03 path: hood (the wolf hidden)    R04 path: hood, wolf
//           R05 meadow: hood                  R06 shortcut -> cottage -> room: wolf (hood far in the meadow)
//           R07 path -> room: hood, wolf      R08 room: hood, wolf    R09 room: wolf, hunter, granny, hood
//           R10 room (table): granny, hood, hunter
//   camera  a wide to establish each place (home, the path over the forest, the meadow, above-and-below, the room),
//           mediums on the pairs, closes on whoever speaks; one continuous path.
// MOTION    Sets rise and fold on the kit's hinges (the cottage folds and the room rises in its place). Figures walk
//           (legs on hips, a bob), run, hop into bed and into the wardrobe, spin; doors swing on pivots; replacement
//           faces; nothing scales or fades.
// LIFE      Butterflies over the meadow, a small flock, motes in the light, petals drifting.
// SOUND     Voice leads. Beds: birds + breeze; music home / wolf / build from the library, ducked under the voice;
//           paper flaps on folds, footsteps, knocks (paper pats), snores, a pop.
// BANNED    look.md's tells + felt, sticker rims, smoke (nothing hot burns), Z letters, taps, counting, the moral.
// QA        stills across the film; the lines sheet; check_lines; gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildFigure, CAST, HUMAN_FACES, WOLF_FACES } from './figure.js';
import { buildBasket, buildBouquet, buildQuilt, buildTea, buildStool } from './props.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { hood: '빨간 모자', mama: '엄마', granny: '할머니', hunter: '사냥꾼', wolf: '늑대' } });

{ // the print tooth flattened before the first print (lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -46, x1: 46, z0: -36, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 38, dist: 40, fov: 26, target: [-24, 1.5, -2] },
  testView: { dist: 18, target: [28, 1.6, -4] },
  light: { target: new THREE.Vector3(0, 0, -2), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e8d0', fillIntensity: 0.85, sky: '#fff4e0', ground: '#a8b078', shadowExtent: 40, distance: 100, leak: '#5a6a2c' },
  lens: { haze: '#d8e2b8', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.22, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // lion_mouse's quiet sheet: smooth matte card with a few fibres
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
const cast = {}; for (const [k, o] of Object.entries(CAST)) { cast[k] = buildFigure(H, o); H.scene.add(cast[k].group); }
const world = buildWorld(H, stage);
const props = { basket: buildBasket(H), bouquet: buildBouquet(H), quilt: buildQuilt(H), tea: buildTea(H), stools: [buildStool(H, { h: 0.74, r: 0.22, top: 0.78 }), buildStool(H, { h: 0.56, r: 0.28, seed: 7200 })] };
for (const s of props.stools) H.scene.add(s.group);
cast.hood.hands[0].add(props.bouquet.group);
H.scene.add(props.quilt.group);
props.tea.group.position.set(world.ROOM.table[0], 1.28, world.ROOM.table[1]); props.tea.group.scale.setScalar(0.75); H.scene.add(props.tea.group);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 7, wind: [0.9, 0.3], box: { w: 10, d: 9, h: 3 } });
life.fallers({ count: 10, colors: [C.pink, C.cream, C.yellow], cut: 'leaf', size: [0.04, 0.06], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6eab0'], size: [0.016, 0.026], height: [0.3, 2.0], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 6, colors: [C.yellow, C.cream, C.pink, C.blue], size: 0.08, roam: 0.7, height: [0.4, 1.2], anchors: [[0, -9], [3.5, -8], [-2, -10.5], [5, -11], [-24, -2], [-20, 2]] });
life.flock({ size: 5, every: 40, cross: 13, height: 6, span: 30, wing: 0.24, colors: ['#fbf3dc', '#efe2c4'] });

const film = stageTale({ D, H, stage, cast, world, props });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

let still = null;
// review only (__tale.still({ t, cam, cast })): put figures where the review wants them, in any pose and face
const posed = (spec) => { for (const [k, o] of Object.entries(spec)) { const f = cast[k]; if (!f) continue; f.group.visible = o.visible !== false; if (o.at) f.group.position.set(o.at[0], o.y ?? 0, o.at[1]); if (o.yaw != null) f.group.rotation.y = o.yaw * Math.PI / 180; for (const [part, on] of Object.entries(o.wear || {})) f.wear(part, on); if (o.face) f.setFace(o.face, !!o.open, o.level ?? 1); if (o.pose) f.pose(o.pose); } };
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
D.attach(H, {
  update(t, dt) { film.update(still ? (still.t ?? 1) : t, dt); if (still && still.cast) posed(still.cast); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => cast[who]?.group,
  expose: {
    faces: { hood: Object.keys(HUMAN_FACES), wolf: Object.keys(WOLF_FACES) },
    spots: film.spots,
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    where: (k) => { const g = cast[k].group; return { at: [g.position.x, g.position.z], y: g.position.y, yaw: g.rotation.y * 180 / Math.PI, visible: g.visible }; },      // review only: where a figure stands now
    cast: () => Object.fromEntries(Object.entries(cast).map(([k, f]) => [k, { height: f.spec.height, faces: f.faces, wear: f.wearables }])),      // review only: who is in the cast (cast/tools)
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [k, v] of Object.entries(cast)) if (v.group.visible) o[k] = v.clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
