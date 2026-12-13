// 개구리 왕자 (the frog prince): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A castle garden on a sunny day, a spring in the wood, the castle's dining room and the princess's room at
//           night. A picture book for small children on an iPad, played straight through (no taps): warm, light,
//           a little funny; the promise is the story (the frog keeps turning up where she is). Voice, script and who
//           they are come from 톡톡 동화극장 (its recordings word for word; its designs of the princess, the frog, the
//           king and the prince as the brief, never its art). Must not: felt or plush, a pale sticker rim, teaching,
//           taps, counting, a spoken moral (both cut: tools/native/cuts/frog_prince.json).
// SUBJECT   A golden ball and a green frog. First look: the sunny-yellow princess with her golden ball before a castle
//           of pale stone and coral cone roofs.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units) and the print tooth at 30 %: the lens comes within 4.5 units. The cast on thin card
//           (people 0.035, the frog 0.025), cut edges 0.01-0.012; the sets' edges 0.05 (garden), 0.04 (spring), 0.03
//           (hall).
// PALETTE   meadow #a9bd78 with washes #9db46c #8aa35e; pale stone #e9d9c2, coral roofs #c4574a, leaf #6f9a4e, roses
//           #d9505a, blossom #f6c6d0, water #7fb8c0; the hall: cream walls #f3e6cc, a gold band #c9a046, planks
//           #c89a66, a blue carpet #5a74b0, evening windows #e8a27a, night #2e3a6e. The cast carries the saturation:
//           princess yellow #f2c94c + gold braid, frog pine green #4a7a58, king bean-red #a93b32, prince indigo #2a3768
//           + green cape.
// LIGHT     lion_mouse's: a warm white key from the upper left a little toward the lens, fill ~0.27 of the key,
//           soft amber shadows; candle flames printed lit (they flicker); at 팡 the exposure flashes and settles.
//           Evening in the hall: H.mixMood('day','dusk',k) eases to 0.5 at dinner and 0.72 in her room at night (the
//           candles' H.lamp pools come up with it), back to day for the garden ending (film.mood(t) in staging.js).
// LENS      fov 26; the garden wide at pitch 30 from 46 units; mediums 12-22 deg at 7-14; the frog's closes at 4.4-5;
//           the sharp band on whoever speaks; one continuous camera that crosses the page between the sets.
// FORMAT    iPad landscape 1180x820 @2x (the player's frame). 60 steps a second on one clock; about 5.5 minutes.
// GROUND    One printed page: meadow with washes, grass ticks and daisies; the garden's paved oval and the path to the
//           gate (torn layers); a deeper ring of grass round the spring; the hall's plank floor with a blue carpet and
//           a pink round rug. The spring's water is a flat card on the page (ringed, lit), lily pads float on it.
// LAYOUT    Three places across the page: the garden (x -40), the spring (x 0), the hall (x 40).
//           garden: the castle at the back (a keep with battlements, three round towers with cone roofs and flags),
//             hedges of roses round the paved yard, topiaries, blossom trees, flower beds, far hills.
//           spring: the water left of centre; stones on its far rim, reeds, lilies; blossom trees, ferns; a tower far off.
//           hall: the dining room (the door with a dark corridor behind it, two arched evening windows, the table under
//             a cloth with plates, bread and candles, a sideboard of fruit, candle stands) and past a short wall the
//             bedroom (an arched night window, the bed with a crown headboard and the pillow, a candle by it).
// SETS      'yard' R01, R10 / 'spring' R02-R05 / 'hall' R06-R09. One stands at a time: it folds as the lens leaves
//           and the next rises as the lens arrives.
// CAST      the princess, the king and the prince: ONE person model with options (person.js); the frog (frog.js);
//           the ball, ripples, splash, fish and the star burst (props.js). Replacement face cards for every expression
//           the lines use, the mouth on the clip's envelope.
// MAP       R01 garden: princess + ball / R02-R03 spring: princess, ball, fish / R04-R05 spring: + frog /
//           R06 hall (dining): princess, frog / R07 + king / R08 at the table / R09 hall (bedroom): princess, frog ->
//           prince / R10 garden: princess, prince, ball.
// MOTION    Sets rise and fold on the kit's hinge springs in waves. Actors move on pivots: walks, hops (the frog's legs
//           stretch in the air), a run, a sit; the ball bounces, flies, sinks and is tossed. Rings on the water are
//           replacement cards. One continuous camera path.
// LIFE      Pollen motes, butterflies at the flowers, birds crossing; fish circling in the spring; candle flicker.
// SOUND     Voice leads (톡톡 recordings). Beds: day birds + breeze outdoors; music home / build from this repo's
//           library, ducked 7 dB under a voice; paper pats for bounces and hops, bubbles for the water, a pop for 팡.
// BANNED    look.md's tells + felt, sticker rims, steam, taps, counting, a moral.
// QA        stills across the film (tools/native/shoot.py), the lines sheet, check_lines, gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, PERSON_FACES } from './person.js';
import { buildFrog, FROG_FACES } from './frog.js';
import { buildBall, buildRipples, buildSplash, buildFish, buildBurst } from './props.js';
import { buildWorld, C, AREA } from './world.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { prin: '공주', frog: '개구리', king: '임금님', prince: '왕자' } });

// the lens comes close: the print's tooth flattened before the first print (as lion_mouse)
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -66, x1: 66, z0: -34, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 30, dist: 46, fov: 26, target: [AREA.yard[0], 3.2, -3.0] },
  testView: { dist: 14, target: [AREA.spring[0] - 4, 1.4, 1.4] },
  light: { target: new THREE.Vector3(1, 0, 1), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8a078', shadowExtent: 30, distance: 90, leak: '#8a6a3c' },
  lens: { haze: '#d8dcc0', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.22, focusBand: 0.4, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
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
const prin = buildPerson(H, 'princess'), king = buildPerson(H, 'king'), prince = buildPerson(H, 'prince'), frog = buildFrog(H);
for (const m of [prin, king, prince, frog]) H.scene.add(m.group);
const ball = buildBall(H), ripples = buildRipples(H), splash = buildSplash(H), fish = buildFish(H), burst = buildBurst(H);
H.scene.add(ball, ripples, splash, burst, ...fish);
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.6, seed: 12, wind: [0.9, 0.3], box: { w: 10, d: 8, h: 3 } });
life.motes({ count: 14, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.8], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 5, colors: [C.rose, C.white, C.gold, C.lav], size: 0.07, roam: 0.6, height: [0.4, 0.9], anchors: [[AREA.yard[0] - 7.5, 10.8], [AREA.yard[0] + 7.8, 10.6], [AREA.yard[0] - 11.5, -9.2], [-7.8, 4.8], [7.6, 5.4]] });
life.flock({ size: 5, every: 50, cross: 13, height: 4.2, span: 30, wing: 0.24, colors: ['#fbf3dc', '#efe2c4'] });

const film = stageTale({ D, H, stage, cast: { prin, frog, king, prince }, props: { ball, ripples, splash, fish, burst }, world });
const cam = filmCamera(film.shots, { base: film.base });
const controller = (time, dt, ctx) => { cam(time, dt, ctx); const f = cam.held ? 0 : film.flash(time); if (f > 0.001) { ctx.post.o.exposure += f; ctx.post.apply(); } };
if (!TEST) H.setCameraController(controller);

const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
let still = null, moodNow = -1;
D.attach(H, {
  update(t, dt) {
    if (still) { for (const [k, m] of Object.entries({ prin, frog, king, prince })) { const s = still[k]; m.group.visible = !!s; if (s) { m.group.position.set(...s.at); m.group.rotation.y = rad(s.yaw ?? 0); m.setFace(s.face || m.expr, !!s.open); m.pose(s.pose || {}); } } ball.visible = false; }
    else { film.update(t, dt); const k = Math.round(film.mood(t) * 200) / 200; if (k !== moodNow) { H.mixMood('day', 'dusk', k); moodNow = k; } }
    life.update(dt, H.target);
  },
  restart() { moodNow = -1; life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => ({ prin, frog, king, prince })[who]?.group,
  expose: {
    faces: { prin: prin.faces, king: king.faces, prince: prince.faces, frog: Object.keys(FROG_FACES) },
    spots: film.spots,
    /** Pose the cast by hand and hold the lens: { prin: { at, yaw, face, open, pose }, frog: {...}, cam: { at, yaw, pitch, dist, band }, sets: { hall: 0 } }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { prin: prin.clips().map(f), king: king.clips().map(f), prince: prince.clips().map(f), frog: frog.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    /** Every expression of the cast, close: [{ label, still }] (tools/native/sheets.py). */
    expressions: () => {
      const out = [], S = film.spots;
      for (const [k, m] of [['prin', prin], ['king', king], ['prince', prince]]) for (const f of m.faces) for (const open of [false, true]) {
        const at = [S.P_END[0], 0, S.P_END[2]];
        out.push({ label: `${k}: ${f}${open ? ' (talking)' : ''}`, still: { [k]: { at, yaw: 10, face: f, open, pose: {} }, sets: { yard: 1 }, cam: { at: [at[0], 1.95, at[2]], yaw: 6, pitch: 10, dist: 4.2, band: 0.7 } } });
      }
      for (const f of Object.keys(FROG_FACES)) for (const open of [false, true]) {
        const at = [S.P_END[0], 0, S.P_END[2]];
        out.push({ label: `frog: ${f}${open ? ' (talking)' : ''}`, still: { frog: { at, yaw: 10, face: f, open, pose: {} }, sets: { yard: 1 }, cam: { at: [at[0], 0.5, at[2]], yaw: 6, pitch: 14, dist: 3.2, band: 0.7 } } });
      }
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
