// 황소와 개구리 (the ox and the frogs): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A spring pond and a meadow on one page; a family of frogs and one big, gentle ox. A picture book for small
//           children on an iPad, played straight through (no taps): bouncy, warm, funny; scale is the story (a baby
//           frog is a tenth of the ox). Voice, script and who they are come from 톡톡 동화극장 (its recordings, word
//           for word; its frogs and ox as the brief for who they are, never its art). Must not: felt or plush, a pale
//           sticker rim, teaching (the size chart, the counting and the closing moral are cut), taps.
// SUBJECT   The mother frog who would be as big as an ox: her body cards swapped for bigger ones until she pops.
//           First look: three small green frogs asleep on lily pads on blue water.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units) and the print tooth at 30 %: the lens comes within 4 units of a baby frog. The cast
//           on thin card (frogs 0.024 x size, the ox 0.07).
// PALETTE   page spring green #b7c98c / washes #a9bf7c #97b06c #c8d6a0; water #8ec0cc #6e9fb6 with a mud rim #b6a27a;
//           pads #6d9a4c #86b25c; reeds #7f9a4a, cattails #7a5232, irises #8c7cb8, pink water lilies #f2a6b8; meadow
//           greens #7fa650 #97bc62 #5f8a40, daisies cream + gold; far hills #a9c08a..#83968e. The cast carries the
//           saturation: frogs in four greens (#5d9a52 mother, #86bc5a #9cc65a #6fb27a babies, #7a9a46 uncle) with
//           cream bellies; the ox brown #9a6a46 with cream horns; accents a red bow tie, a pink flower.
// LIGHT     Morning gold easing to a warm day key #ffe9c6 from the upper left (as lion_mouse); fill 0.27 of the key;
//           R08 eases day -> dusk -> night (the kit's moods, mixed on the tale clock).
// LENS      fov 26; the wide at pitch 42 from 40 units; mediums 20-26 deg at 8-14; the frogs' closes 14-22 deg at 4-6
//           units; the ox from frog height (pitch 6-14) for the tail, the hoof and the horns. Sharp band 0.34-0.5 on
//           whoever speaks.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; the whole tale (R01-R08) runs ~270 s.
// GROUND    A printed spring page with washes and grass ticks; on it as flat cut layers: the pond's mud rim and water,
//           lily pads with their notch, and a sandy track from the pond to the meadow (the frogs' way).
// LAYOUT    Pond left (pads at its front edge, reeds and cattails behind), the bank and track in the middle, the meadow
//           right with the ox. Far rows: oaks, shrubs, nested hills. One model world at one scale.
// SETS      pond (R01, R04, R05, R06, R08; stands from the opening) - meadow (R02, R03, R07; rises when the frogs go
//           there, folds when they leave) - night (R08: a moon and stars on stalks rise behind the pond).
// CAST      frog(...) ONE model with options: mother (S 1, puffs 5 body cards, a flower), baby / babyb / babyc (S 0.62,
//           their own greens and spots), uncle (S 1.05, bow tie); ox(...) the big gentle ox. Replacement face and
//           mouth cards per expression; the mouth on the clip's envelope.
// MAP       R01 pond: babies on pads p1-p3 asleep, mother on her pad; they hop off to the bank (cam: wide, pads, mother)
//           R02 meadow: along the track; the ox stands up out of the page (cam: track follow, low on the ox)
//           R03 meadow: tail, hoof, horns, the whole ox; they flee (cam: frog-height closes, a wide)
//           R04 pond bank: babies panting, baby speaks; mother hops ashore (cam: closes on each speaker)
//           R05 pond bank: the puffing (cam: the mother growing, babyb, babyc)
//           R06 pond: pop, the flight over the pond, the splash, dizzy laughter (cam: follows her, then the bank)
//           R07 meadow: the ox lies down to speak; she hops far; he thumps (cam: ox close, follow, wide)
//           R08 pond at night: home along the track; the uncle; singing; sleep (cam: pond wide, uncle, the family)
// MOTION    Sets rise and fold on the kit's hinge springs in waves; actors on pivots; the ox rises from flat on a hinge
//           along his feet; nothing scales or fades (the puffing and the burst and splash are replacement cards).
// LIFE      Pollen motes, butterflies and dragonflies, drifting leaves; the reeds and grass sway; the ox's thumps
//           shake the meadow pieces on their folds.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze + day birds; music home / build / wolf, ducked 7 dB under a
//           voice; sparse effects: paper pats on landings, brick thumps for the hooves, a pop, slides for the
//           whoosh, bubbles for the splash and the puffs, a flop for the ox's thump; paper flaps on folds.
// BANNED    felt, sticker rims, steam, taps, counting, quizzes, a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildFrog, FROG_FACES } from './frog.js';
import { buildOx, OX_FACES } from './ox.js';
import { buildProps } from './props.js';
import { buildWorld, C } from './world.js';
import { INK } from './ink.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { mom: '엄마 개구리', baby: '아기 개구리', babyb: '아기 개구리', babyc: '아기 개구리', ox: '황소' } });

{ // the print tooth flattened to 30 % before the first print (as lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -40, x1: 40, z0: -40, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f3e2',
  view: { yaw: 0, pitch: 42, dist: 40, fov: 26, target: [-7, 1.2, 1.5] },
  testView: { dist: 12, target: [-3.2, 0.8, 4.8] },
  light: { target: new THREE.Vector3(-2, 0, 2), key: '#ffe9c6', keyIntensity: 3.0, fill: '#eef0dc', fillIntensity: 0.82, sky: '#f4f6e4', ground: '#9fb078', shadowExtent: 30, distance: 90, leak: '#5a7a3a' },
  lens: { haze: '#d2dcc0', hazeStart: 36, hazeEnd: 100, hazeAmount: 0.24, focusBand: 0.34, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.12 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // the quiet sheet (lion_mouse's numbers)
  const sheet = paperSheet({ size: 512, color: '#f8f3e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
const frogs = {
  mom: buildFrog(H, { name: 'mother frog', S: 1.0, col: INK.mom, puffs: 5, flower: true, spots: 3, seed: 1 }),
  b1: buildFrog(H, { name: 'baby frog', S: 0.62, col: INK.baby, spots: 2, seed: 2 }),
  b2: buildFrog(H, { name: 'baby frog b', S: 0.6, col: INK.babyb, spots: 4, seed: 3 }),
  b3: buildFrog(H, { name: 'baby frog c', S: 0.64, col: INK.babyc, spots: 3, seed: 4 }),
  uncle: buildFrog(H, { name: 'uncle frog', S: 1.05, col: INK.uncle, bow: true, spots: 5, seed: 5 }),
};
for (const f of Object.values(frogs)) H.scene.add(f.group);
const ox = buildOx(H); H.scene.add(ox.group);
const props = buildProps(H);
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 1.6, seed: 17, wind: [0.9, 0.3], box: { w: 9, d: 8, h: 2.4 } });
life.fallers({ count: 8, colors: [C.grassLit, C.leaf, C.cream], cut: 'leaf', size: [0.03, 0.05], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 14, colors: ['#fff6da', '#f6efc0'], size: [0.014, 0.024], height: [0.2, 1.4], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 6, colors: ['#f4b6c6', C.cream, C.gold, '#7fb6d8'], size: 0.06, roam: 0.55, height: [0.3, 0.8], anchors: [[-14.6, 1.2], [-6.6, 0.6], [4.0, -4.0], [20, 1.5], [-1.5, 8.5], [10.5, 8.6]] });

const film = stageTale({ D, H, stage, frogs, ox, props, world });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

let moodKey = '';
const applyMood = (t) => {
  if (!H.mixMood) return;
  const [a, b, k] = film.moodAt(t), key = `${a}|${b}|${k.toFixed(3)}`;
  if (key !== moodKey) { moodKey = key; H.mixMood(a, b, k); }
};
let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
const applyStill = () => {
  const s = still;
  for (const [k, f] of Object.entries(frogs)) {
    const q = s[k];
    if (!q) { f.group.visible = false; continue; }
    f.group.visible = true; f.group.position.set(...q.at); f.group.rotation.y = rad(q.yaw ?? 0); f.setFace(q.face || 'happy', !!q.open); f.pose(q.pose || {});
  }
  if (s.ox) { ox.group.visible = true; ox.group.position.set(...(s.ox.at || [12, 0.02, -1.4])); ox.group.rotation.y = rad(s.ox.yaw ?? -58); ox.setFace(s.ox.face || 'calm', !!s.ox.open); ox.pose(s.ox.pose || {}); } else ox.group.visible = false;
};

D.attach(H, {
  update(t, dt) {
    if (still) applyStill(); else if (TEST) { frogs.mom.group.position.set(-3.35, 0.03, 5.0); frogs.mom.setFace('proud'); } else film.update(t, dt);
    applyMood(still ? 1 : t);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); moodKey = ''; if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: film.speakerGroup,
  expose: {
    faces: { frog: Object.keys(FROG_FACES), ox: Object.keys(OX_FACES) },
    spots: film.spots,
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [k, fr] of Object.entries(frogs)) o[k] = fr.clips().map(f); o.ox = ox.clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [], at = [-3.35, 0.03, 5.0];
      for (const f of Object.keys(FROG_FACES)) out.push({ label: `mother: ${f}`, still: { mom: { at, yaw: 0, face: f, open: false, pose: { puff: f === 'puff' || f === 'strain' ? 3 : 0 } }, sets: { meadow: 0, night: 0 }, cam: { at: [at[0], 0.75, at[2]], yaw: 0, pitch: 14, dist: f === 'puff' || f === 'strain' ? 8 : 4.6, band: 0.7 } } });
      for (const f of Object.keys(OX_FACES)) out.push({ label: `ox: ${f}`, still: { ox: { face: f, pose: {} }, sets: { meadow: 1, night: 0 }, cam: { at: [8.6, 3.2, 1.0], yaw: -40, pitch: 10, dist: 9, band: 0.7 } } });
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
