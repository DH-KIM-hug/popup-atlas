// 유니콘을 찾아서 (looking for the unicorn): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     다현 wishes to meet a real unicorn and goes looking: cloud land (a lost sheep), the starlit forest (a deer with
//           thorns), the rainbow waterfall (a hungry horse), the empty road at dusk; under the moon the unicorn steps
//           out: it was there all along and saw every kindness. A picture book for small children on an iPad, played
//           straight through (no taps): warm, quiet, a little magic. Voice, script and who they are come from 톡톡
//           동화극장 (its recordings, word for word; its cast as the brief for who they are, never its art). Must not:
//           felt or plush, a pale sticker rim, teaching (the closing moral is cut), taps, counting.
// SUBJECT   The twist: the unicorn is in every picture before she finds it (a horn over a cloud, over a bush, in the
//           spray), so the child can spot it first. First look: 다현 on the green hill, the red roof, a big cloud.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units) and the print tooth at 30 % (the lens comes within 6-9 units); the cast on thin card
//           (kid 0.035, sheep 0.032, horse / unicorn / deer 0.045). Cut edges: 0.05 on the sets, 0.04 in cloud land,
//           0.01-0.014 on the cast.
// PALETTE   meadow greens #a9c47a #8fae62 #cfdca4, leaf #6f9a4c / #8db55c / #4f7a3c; cloud land sky #dce6f2 with cloud
//           #fbf8f2 shaded #dfe2f0 #c8cde6; forest floor #6f8f62 with pines #3f6a4c; the road #e9d9b0; water #8cc6e0;
//           cliff #a99a86; house cream #f4e6c8 under a coral roof #d9644e. The cast carries the saturation: 다현's
//           coral dress #ec7a64 and yellow ribbon, the chestnut horse #c7834a, the fawn #c98a50, the white unicorn
//           with a pastel mane (#f5a9c4 #c4a8e8 #9fd8c8 #a8c8f0) and a gold horn #f2cf63.
// LIGHT     Day: key warm white #ffe2bd from the upper left (lion_mouse's), fill 0.27 of the key, amber shadows.
//           The light follows the tale (H.mixMood over each scene's lead): day (R01-R03, R07), a moon-blue night
//           (R04-R05, R09-R10, R_bed: navy shadows, a warm lamp in her room), a golden morning (R06, R11), dusk (R08).
// LENS      fov 26; wides at pitch 32-40 from 30-40 units; two-shots 10-20; speaker mediums 8.5-11 at pitch 16, the
//           sharp band on the speaker's face; the moon shots low (pitch 12-14) so the moon stands over the forest.
// FORMAT    iPad landscape 1180x820 @2x (the player's frame). 60 steps a second on one clock; about 7 minutes.
// GROUND    One printed page, each set's ground in its own colours (torn sheets on the green: a sky-blue sheet with
//           white wisps for cloud land, the dark forest floor with the sand road along its front, the waterfall's pool).
// LAYOUT    Four sets in a row, the way she travels, 44 units apart; each rises when the tale gets there and folds when
//           it leaves (the forest rises twice: its front edge is the road home).
//           meadow (x -66): the folded house (left, window to the lens), round trees, flowers, nested far hills, the
//             big cloud the unicorn hides behind. R01, R11, R_bed.
//           cloud (x -22): cloud banks in rows, the sheep's cloud island (two banks), the bank the unicorn peeks over,
//             the sheep's little house far back right (it rises when the story sees it). R02, R03.
//           forest (x 22): pines and dark round trees in rows, ferns, mushrooms, the bush the unicorn peeks over;
//             road set: the bare tree, the bush by the road, tufts and stones; the moon card rises behind. R04, R05,
//             R08-R10.
//           falls (x 66): a three-plate cliff stack with the water down the middle plate, the rainbow over it, the
//             spray, rocks, flowers. R06, R07.
// CAST      다현 (kid.js): toy proportions, replacement eyes (look, happy, sad, wonder, tired, sleepy, dream) and mouth
//           plates on the clip envelope, a basket on her arm. One four-legged model (beast.js) with species options:
//           sheep, deer (thorns, small antlers), horse and unicorn (the same model: white, pastel mane, horn).
// MOTION    Sets rise and fold on the kit's hinge springs in waves. Actors walk (legs on pivots), hop, turn their heads
//           to whoever speaks (else to the lens); the sheep jumps down and slides into her arms; three thorns come out
//           one by one; the horse gallops off; the moon rises; the halo turns in; sparkles; a star comes on.
// SOUND     Voice leads. Breeze throughout, day birds by day; music home (R01-R03, R10 to the end), build (the
//           waterfall); paper flaps on every rise and fold; sparse effects (boing, slide, pops, rustle, tiptoe, gust).
// BANNED    look.md's tells + felt, sticker rims, steam, taps, counting, a moral.
// QA        test card; one frame per line (sheets.py lines); stills across the film; check_lines; gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildKid, KID_FACES } from './kid.js';
import { buildBeast, BEAST_FACES } from './beast.js';
import { buildWorld, C, SETS } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { kid: '다현', sheep: '양', deer: '사슴', horse: '말', uni: '유니콘' } });

// the print tooth flattened before the first print (lion_mouse's: the lens comes close)
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -92, x1: 92, z0: -36, z1: 24 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 40, fov: 26, target: [SETS.meadow + 0.5, 1.8, 0.8] },
  testView: { dist: 16, target: [SETS.meadow, 1.6, 3.4] },
  light: { target: new THREE.Vector3(SETS.meadow, 0, 1), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a9b078', shadowExtent: 30, distance: 90, leak: '#7a6a2c' },
  lens: { haze: '#d6dcc0', hazeStart: 44, hazeEnd: 120, hazeAmount: 0.22, focusBand: 0.36, ramp: 0.3, maxBlur: 15, saturation: 0.98, greenDesat: 0.12 },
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
const kid = buildKid(H), sheep = buildBeast(H, 'sheep'), deer = buildBeast(H, 'deer', { thorns: true }), horse = buildBeast(H, 'horse'), uni = buildBeast(H, 'unicorn');
const cast = { kid, sheep, deer, horse, uni };
for (const a of Object.values(cast)) { a.group.visible = false; H.scene.add(a.group); }
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.3, seed: 17, wind: [0.9, 0.3], box: { w: 9, d: 8, h: 2.6 } });
life.motes({ count: 14, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.8], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 6, colors: [C.coral, C.cream, C.butter, C.lilac], size: 0.07, roam: 0.6, height: [0.3, 0.9], anchors: [[SETS.meadow - 4, 6], [SETS.meadow + 6, 4], [SETS.falls - 6, 5], [SETS.falls + 5, 3]] });

const film = stageTale({ D, H, stage, cast, world });
const cam = filmCamera(film.shots, { base: film.base });
film.setCam(cam);
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
const applyStill = () => {
  for (const [who, a] of Object.entries(cast)) {
    const s = still[who]; a.group.visible = !!s; if (!s) continue;
    a.group.position.set(...s.at); a.group.rotation.y = (s.yaw ?? 0) * Math.PI / 180; a.setFace(s.face || 'look', !!s.open); a.pose(s.pose || {});
  }
};

D.attach(H, {
  update(t, dt) {
    if (still) applyStill();
    else if (TEST) { kid.group.visible = true; kid.group.position.set(SETS.meadow, 0.012, 3.4); kid.setFace('happy'); kid.pose({}); }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => cast[who]?.group,
  expose: {
    faces: { kid: Object.keys(KID_FACES), beast: Object.keys(BEAST_FACES) },
    spots: film.spots,
    /** Pose the cast by hand and hold the lens: { kid: { at, yaw, face, open, pose }, sheep: {...}, cam: { at, yaw, pitch, dist, band }, sets: { cloud: 0 } }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return Object.fromEntries(Object.entries(cast).map(([k, a]) => [k, a.clips().map(f)])); },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
