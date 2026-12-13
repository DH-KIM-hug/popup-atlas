// 미녀와 야수 (beauty and the beast): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A poor merchant's family in a small country cottage; a snowy wood; the beast's palace with a winter rose
//           garden and a warm hall. A picture book for small children on an iPad, played straight through (no taps):
//           warm, a little hushed in the snow, never frightening (the beast is big and sad, not fierce). Voice, script
//           and who they are come from 톡톡 동화극장 (its recordings, word for word; its designs as the brief for who the
//           cast are, never its art). Must not: felt or plush, a pale sticker rim, teaching (the closing moral is cut),
//           taps, steam or smoke from anything cold.
// SUBJECT   Two worlds on one page: the plain, warm-gold country of the cottage and the blue-white enchanted winter of
//           the palace; the red rose is the thread between them. First look: the thatched cottage among autumn trees.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units) and the print tooth at 30 %; setPrintScale(1.5). The cast on thin card (0.03).
// PALETTE   country: meadow #c9bd7a / #a9a462, straw #d9aa52, autumn gold #e0a03c and rust #c96a34, plaster #f3e6cc,
//           timber #7a5236. winter: snow #eef0f2 with lilac-blue shade #b9c4d8, pine #3f6b55, palace stone #d8d2dc,
//           slate #5d6c9a, lamp-lit windows #ffd27a. hall: wall #e9d8bc, wood #a0683e, wine #8c2f3a, night panes
//           #33406e. The thread: rose red #d8344a. Cast: belle sunflower-yellow + blue bodice, the beast brown fur in a
//           deep blue coat and wine cape (the prince keeps the coat and cape), sisters rose and lilac.
// LIGHT     lion_mouse's key: warm white #ffe2bd from the upper left a little toward the lens, fill 0.27 of the key, soft
//           amber shadows; the snow scenes and the night are darker by the lens's exposure (0.5-0.7), never a filter.
// LENS      fov 26; establishing wides pitch 30-42 from 30-44 units; mediums on the speaker 8-12 units at pitch 12-16
//           (the face in the sharp band); the roses, the ring and the mirror in close-ups at 6-11 units.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; eleven scenes, ~8.5 minutes.
// GROUND    One printed page: a late-autumn meadow on the left, a torn sheet of snow from the wood's edge on, a pale
//           path to the cottage door and a snowy track through the wood to the palace; a boarded floor round the hall.
// LAYOUT    Three places on the page, the lens travels between them on the scene leads: the cottage at x -30, the wood
//           between, the palace garden at x +30 (palace at the back, rose bushes and the spring in front), the hall
//           behind the wood at z -46 (a room on the page: floor card, three walls, the long table left, belle's corner
//           right). The cast plays in front of each landmark, facing each other and the lens.
// SETS      cottage (R01 R02 R05 R09), forest (R03), garden (R03 end, R04, R06, R10, R11), hall (R03 supper, R06 room,
//           R07 table, R08 mirror); small pop-up sets for what the story brings: roses (bloom R04:2), vases (R06:8),
//           dream (R09:8), sparkle (R10:7).
// CAST      one parameterised person model (cast.js buildPerson): belle, the father (coat, beard, hat), the two sisters
//           (one model, two dresses and hair), the prince; the same model with kind 'beast' (fur face, horns, muzzle
//           plate, cape); the horse (its own model). Replacement faces: calm, happy, sad, excited, surprised, worried,
//           sleep, pout, gentle; the mouth plate opens on the clip's envelope.
// MOTION    Sets rise and fold on the kit's hinge springs in waves; the door of the palace swings open by itself; actors
//           walk on keys (a step cycle, arms swinging), ride, sit, kneel, lie, spin. One continuous camera path.
// LIFE      Falling snow in the wood and the garden; drifting motes; leaves falling at the cottage.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze, birds by day; music home / build / wolf (tense, the beast's
//           first entrance and the dream), ducked 7 dB under a voice; paper flaps on folds; hooves as paper pats, the
//           beast's two thuds, a pop for the plucked rose and for the change.
// BANNED    felt, sticker rims, steam or smoke from cold things, taps, counting, a closing moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, buildHorse, FACES } from './cast.js';
import { INK } from './ink.js';
import { buildWorld, C, COT, GARDEN, HALL } from './world.js';
import { buildProps } from './props.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const SPEAK = { belle: '벨', father: '아버지', sisa: '큰언니', sisb: '작은언니', beast: '야수', prince: '왕자' };
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: SPEAK });

{ // the print tooth flattened to 30 % before the first print (lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -64, x1: 64, z0: -62, z1: 24 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 42, dist: 44, fov: 26, target: [COT[0] - 1.5, 1.6, -0.5] },
  testView: { dist: 17, target: [COT[0], 2.0, 1.0] },
  light: { target: new THREE.Vector3(1, 0, 1), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 34, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dccfb0', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.15 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // the paper's own sheet, finer and quieter (lion_mouse's numbers)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
const world = buildWorld(H, stage);
// ---- the cast: one person model, many people ----------------------------------------------------------------------------
const cast = {
  belle: buildPerson(H, { name: 'belle', height: 2.4, hair: INK.belleHair, hairStyle: 'long', dress: 'gown', body: INK.belleDress, bodice: INK.belleBodice, apron: INK.apron, ribbon: '#5f86c4', seed: 1 }),
  father: buildPerson(H, { name: 'father', height: 2.6, hair: INK.fatherHair, hairStyle: 'grey', dress: 'coat', body: INK.fatherCoat, vest: INK.fatherVest, hat: INK.fatherHat, beard: INK.fatherHair, brow: '#8a8478', seed: 2 }),
  sisa: buildPerson(H, { name: 'sister a', height: 2.42, hair: INK.sisAHair, hairStyle: 'bun', dress: 'gown', body: INK.sisADress, ribbon: INK.ribbon, pearls: true, seed: 3 }),
  sisb: buildPerson(H, { name: 'sister b', height: 2.36, hair: INK.sisBHair, hairStyle: 'curls', dress: 'gown', body: INK.sisBDress, ribbon: '#f2c24a', pearls: true, seed: 4 }),
  beast: buildPerson(H, { name: 'beast', kind: 'beast', height: 3.3, dress: 'coat', body: INK.coat, trim: INK.gold, cape: INK.cape, trousers: '#5a3a2a', boot: INK.furDeep, seed: 5 }),
  prince: buildPerson(H, { name: 'prince', height: 2.7, hair: INK.princeHair, hairStyle: 'short', dress: 'coat', body: INK.coat, trim: INK.gold, cape: INK.cape, circlet: true, seed: 6 }),
  horse: buildHorse(H, { size: 1.0 }),
};
for (const a of Object.values(cast)) H.scene.add(a.group);
const L = (id) => D.timeline.byId[id];
const T = {
  pluck: D.at('R04_garden:5', 0, 1.9), hat: D.at('R04_garden:10', 0, 1.7), R05: L('R05_resolve').tIn, R06: L('R06_guest').tIn,
  ring0: D.at('R08_mirror:10', 0, 0.6), ring1: L('R08_mirror').tOut + 1, home0: D.at('R08_mirror:2', 0, 1.0), home1: D.at('R08_mirror:6', 0, 0.2),
};
const props = buildProps(H, stage, world, cast, T);
// life: motes everywhere, leaves at the cottage, snow in the wood and the garden
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 11, wind: [0.94, 0.34], box: { w: 9, d: 8, h: 3 } });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.6], speed: [0.1, 0.3], near: 3 });
const leaves = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 12, wind: [0.94, 0.34], box: { w: 9, d: 8, h: 3 } });
leaves.fallers({ count: 10, colors: [C.leafGold, C.leafRust, C.olive], cut: 'leaf', size: [0.04, 0.07], fall: [0.25, 0.5], sway: 0.7, wind: 1.1 });
const snow = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 13, wind: [0.6, 0.3], box: { w: 10, d: 9, h: 4 } });
snow.fallers({ count: 90, colors: ['#ffffff', '#f2f4fa', '#e8ecf6'], cut: 'disc', size: [0.03, 0.06], fall: [0.35, 0.6], sway: 0.6, wind: 1.2 });

const film = stageTale({ D, H, stage, world, cast, props });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);
const R03 = L('R03_snow'), R04 = L('R04_garden'), t38 = L('R03_snow:8');
const snowing = (t) => (t > R03.tIn + 1 && t < t38.t0 + 0.5) || (t > R04.tIn && t < R04.tOut);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
const door = world.palaceDoor;
const tDoor = D.at('R03_snow:7', 0, 0.3);
D.attach(H, {
  update(t, dt) {
    if (still) { film.update(still.t ?? 0); for (const [a, f] of Object.entries(still.face || {})) cast[a].setFace(f, !!still.open); }
    else if (TEST) film.update(D.at('R01_cottage:7', 0, 0.5));
    else film.update(t);
    // the palace door swings open by itself (and stays open)
    const d = door(); if (d) { const k = Math.min(1, Math.max(0, (t - tDoor) / 2.4)); d.rotation.y = -rad(100) * (k * k * (3 - 2 * k)); }
    const tx = H.target.x, tz = H.target.z;
    life.update(dt, H.target);
    leaves.group.visible = tx < -16 && tz > -30; if (leaves.group.visible) leaves.update(dt, H.target);
    snow.group.visible = snowing(t) && tx > -18; if (snow.group.visible) snow.update(dt, H.target);
  },
  restart() { life.reset(H.target); leaves.reset(H.target); snow.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (cast[who] ? cast[who].group : null),
  expose: {
    faces: Object.fromEntries(['belle', 'father', 'sisa', 'sisb', 'beast', 'prince'].map((a) => [a, Object.keys(FACES)])),
    /** Jump the film to time t (restart and step there: the same picture every time). */
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    /** A still: the film's cast at time t, the lens held at cam; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const a of ['belle', 'father', 'sisa', 'sisb', 'beast', 'prince']) o[a] = cast[a].clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    /** Every expression of each speaker, close, through the film's lens and light (tools/native/sheets.py). */
    expressions: () => {
      const out = [], WHEN = { belle: D.at('R01_cottage:7', 0.5), father: D.at('R02_rose:7', 0.5), sisa: D.at('R02_rose:4', 0.3), beast: D.at('R04_garden:8', 0.5), prince: D.at('R11_prince:3', 0.5) };
      const HEADY = { belle: 1.85, father: 2.0, sisa: 1.85, beast: 2.55, prince: 2.1 };
      for (const [a, t] of Object.entries(WHEN)) {
        const p = film.where(a, t); if (!p) continue;
        const cam = { at: [p[0], (p[1] || 0) + HEADY[a], p[2]], yaw: 0, pitch: 8, dist: a === 'beast' ? 6.5 : 5.2, band: 0.6 };
        for (const f of Object.keys(FACES)) { out.push({ label: `${a}: ${f}`, still: { t, face: { [a]: f }, cam, sets: { dream: 0, sparkle: 0 } } }); out.push({ label: `${a}: ${f} (talking)`, still: { t, face: { [a]: f }, open: true, cam, sets: { dream: 0, sparkle: 0 } } }); }
      }
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
