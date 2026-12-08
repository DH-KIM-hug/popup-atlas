// 신데렐라 (Cinderella): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A cottage kitchen and parlour, a kitchen garden under a paper moon, a palace ballroom and its stairs. A
//           picture book for small children on an iPad, played straight through (no taps): warm, a little funny
//           (the sisters), magical (the wand), tender at the end. Voice, script and who everyone is come from 톡톡
//           동화극장 (its recordings, word for word; its designs as the brief for who they are, never its art).
//           Must not: felt or plush, a pale sticker rim, a flat house front, teaching, taps, counting, a moral.
// SUBJECT   The twist: the same girl in two looks (rags by the hearth, the silver gown at the ball) and the slipper that
//           carries her from one to the other. First look: Cinderella sweeping beside the glowing hearth.
// STOCK     Smooth cardstock, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a tile of
//           1.3 units), the print tooth at 30 %, setPrintScale(1.5); the cast on thin card (0.035), props 0.02-0.06.
// PALETTE   house: honey planks #c9925e, warm plaster #efdcb4, rose stripes #e9c9c4, rug red #b9584e, sofa sage
//           #7f9a74; garden: grass #7da35a, soil #8c6644, pumpkin #ec8a34, fence cream #f1e6cf; palace: marble
//           #f1ebe0 / #d8cdbd, hall #e9d9c4, drape plum #7a4fa0, gold #f0c44e; night blue #3b4f86; ink #3a2414.
//           The cast carries the saturation: Cinderella's blue-grey rags then silver-blue gown, the sisters coral
//           and yellow, the stepmother plum, the godmother cornflower, the prince royal blue and gold.
// LIGHT     Day: lion_mouse's warm white key from the upper left, a little toward the lens, soft amber shadows.
//           'moon' (R03-R06, R09): a cool moonlit key, blue fill, the hearth and the palace door as practical lamps,
//           lit panes glow. 'ball' (R07-R08): a warm candle evening. Blends of 2-2.6 s inside the scene leads.
// LENS      fov 26; set wides at pitch 30-34 from 38-46 units; groups 14-22; two-shots 11-16; mediums 12.5; closes
//           8.2 on a face. Sharp band 0.4-0.6 on whoever speaks; the lens glides along the page between the sets.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; 11 scenes, about 6 minutes.
// GROUND    One printed page: honey planks under the house with a stone hearth apron and an oval rug; grass, soil
//           beds and a trodden path in the garden; a marble checkerboard in the ballroom; flagstones before the palace.
// LAYOUT    Three sets side by side on the page, each rising when the tale arrives and folding flat when it leaves:
//             house  (x -42..-18) kitchen | parlour, a doorway between: R01 R02 R03 R10 R11
//             garden (x -13..13) fence, trees and the moon behind, beds, the pumpkin patch: R04 R05 R06
//             palace (x 20..44 ballroom, 50..66 the palace front + stairs): R07 R08 R09
//           Kinds: walls (room cards), hearth / cupboard / palace front / stairs (closed volumes), sofa, dressing
//           table, stool, side table, bucket, fence (gaps cut through), round trees, cabbages, pumpkin leaves, grass,
//           moon, pillars, candelabra, lamp posts, towers.
// CAST      buildPerson (person.js): ONE paper model with options for all six speakers and the coachman / footman:
//           a bell dress or a coat on two legs (T: front + profile), arms on shoulder pivots, a big head (face card per
//           expression, mouth card per shape on the clip envelope, hair behind, fringe in front, skull profile), looks
//           swapped as sets (Cinderella's rags / gown). The two stepsisters are one model in two colourings.
//           Props (props.js): pumpkin and coach (slices + profile), horse (profile + chest, a T), mouse, trap, letter,
//           glass slipper, orange, broom, paper stars for the magic.
// MAP       R01 kitchen: cind, step, sisa, sisb | R02 parlour: cind, sisa, sisb | R03 kitchen at night: cind, fairy |
//           R04-R06 garden: cind, fairy (+ coachman, footman, horses) | R07 ballroom: cind, prince, sisa, sisb |
//           R08 ballroom: cind, prince | R09 stairs: cind, prince | R10 parlour: cind, sisa, sisb, step, prince |
//           R11 parlour: everyone.
// MOTION    Sets rise and fold on the kit's hinge springs in waves. Walks are eased paths with a stepping bob; hops,
//           a dance turning about the floor, a kneel; looks and faces are replacement cards; nothing scales or fades.
// SOUND     Voice leads (톡톡 recordings). Music home / build / wolf, ducked under the voice; paper flaps on folds;
//           sparse effects: pops for the magic, pats for footsteps, boings for hops, a knock.
// BANNED    felt, sticker rims, steam, flat house fronts, taps, counting, the closing moral (cut: R11_forgive:9).
import * as THREE from 'three';
import { createHarness, MOODS } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, FACES } from './person.js';
import { buildPumpkin, buildCoach, buildHorse, buildMouse, buildTrap, buildLetter, buildSlipper, buildOrange, buildBroom } from './props.js';
import { buildWorld, HX, GX, PX, SX } from './world.js';
import { STAGING, SPEAKERS, stageTale } from './staging.js';
import { INK, C } from './ink.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: SPEAKERS });

{ // the print's tooth flattened before the first print (the lens comes close; see lion_mouse)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -50, x1: 70, z0: -26, z1: 16 };
const moods = {
  ...MOODS,
  moon: { key: '#d2dcff', ki: 2.3, dir: [-0.8, 0.95, 0.55], fill: '#8c9ad8', fi: 0.95, sky: '#5a70c0', skyG: '#2e3050', si: 0.85, leak: '#2e3e8a', wrap: 0.35, glow: 1.3, lamp: 3.2,
    post: { exposure: 0.98, tint: [0.98, 0.99, 1.03], saturation: 1.06, haze: '#1a2650', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.45, vignette: 0.1, vignetteColor: '#0a0c24', shadowTint: '#141c48' } },
  ball: { key: '#ffd6a0', ki: 2.6, dir: [-0.8, 0.95, 0.55], fill: '#c8a0b8', fi: 0.9, sky: '#ffdcb8', skyG: '#6a4a5a', si: 0.6, leak: '#7a3a4a', glow: 1.2, lamp: 3.6,
    post: { exposure: 0.92, tint: [1.03, 0.98, 0.97], saturation: 1.02, haze: '#5a3040', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.3, vignette: 0.1, vignetteColor: '#1a0c14' } },
};
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2', moods,
  view: { yaw: 0, pitch: 34, dist: 44, fov: 26, target: [HX, 2.4, -0.6] },
  testView: { dist: 17, target: [HX, 2.0, -1.0] },
  light: { target: new THREE.Vector3(HX, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 34, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dcc79a', hazeStart: 50, hazeEnd: 130, hazeAmount: 0.2, focusBand: 0.4, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.2 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{ // lion_mouse's quiet sheet: smooth matte card with a few fibres (the kit's default reads as felt this close)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = { sets: buildWorld(H, stage) };

// ---- the cast: one person model, many options ----------------------------------------------------------------------------
const cast = {
  cind: buildPerson(H, { name: 'cind', scale: 0.92, faces: ['calm', 'smile', 'worried', 'sad', 'cry', 'wow', 'joy', 'kind'], looks: {
    rags: { dress: INK.rag, apron: INK.apron, patches: INK.patch, sleeve: INK.ragDeep, hem: 0.56, hair: { style: 'bun', color: INK.cindHair, deep: INK.cindHairDeep }, kerchief: INK.kerchief },
    gown: { dress: INK.gown, dressDeep: INK.gownDeep, hem: 0.86, waist: 0.17, bodice: INK.gownLit, trim: INK.silver, sparkle: '#ffffff', sleeve: INK.gownLit, puff: true, hair: { style: 'updo', color: INK.cindHair, deep: INK.cindHairDeep }, tiara: true },
  } }),
  sisa: buildPerson(H, { name: 'sisa', scale: 1.0, bow: true, faces: ['snooty', 'calm', 'smile', 'joy', 'wow', 'cross', 'sorry'], looks: { main: { dress: INK.sisA, dressDeep: INK.sisADeep, hem: 0.68, trim: INK.sisADeep, lace: '#fbe6dc', sleeve: INK.sisA, puff: true, hair: { style: 'curls', color: INK.sisAHair } } } }),
  sisb: buildPerson(H, { name: 'sisb', scale: 0.95, faces: ['snooty', 'calm', 'smile', 'joy', 'wow', 'cross', 'sorry', 'cry'], looks: { main: { dress: INK.sisB, dressDeep: INK.sisBDeep, hem: 0.64, trim: INK.sisBDeep, sash: '#8fbf6a', sleeve: INK.sisB, puff: true, hair: { style: 'curls', color: INK.sisBHair } } } }),
  step: buildPerson(H, { name: 'step', scale: 1.1, wrinkles: true, faces: ['snooty', 'cross', 'wow', 'sorry', 'joy'], looks: { main: { dress: INK.step, dressDeep: INK.stepDeep, hem: 0.62, lace: INK.lace, trim: INK.stepDeep, sleeve: INK.stepDeep, hair: { style: 'tall', color: INK.stepHair } } } }),
  fairy: buildPerson(H, { name: 'fairy', scale: 0.85, wand: true, wrinkles: true, faces: ['kind', 'worried', 'joy'], looks: { main: { dress: INK.fairy, dressDeep: INK.fairyDeep, hem: 0.66, trim: INK.fairyLit, sparkle: INK.starLit, sleeve: INK.fairyDeep, hair: { style: 'hood', hood: INK.fairyDeep, fringe: INK.fairyHair, color: INK.fairyHair } } } }),
  prince: buildPerson(H, { name: 'prince', scale: 1.05, faces: ['calm', 'smile', 'wow', 'worried', 'kind', 'cross', 'joy'], looks: { main: { coat: true, dress: INK.prince, dressDeep: INK.princeDeep, trim: INK.gold, collar: '#fbf3dc', buttons: INK.gold, sleeve: INK.prince, trouser: INK.trouser, boot: INK.boot, hair: { style: 'short', color: INK.princeHair }, crown: true } } }),
  coachman: buildPerson(H, { name: 'coachman', scale: 0.8, whiskers: true, skin: '#d9c8b8', faces: ['smile'], looks: { main: { coat: true, dress: '#5a6a8a', trim: INK.gold, buttons: INK.gold, sleeve: '#5a6a8a', trouser: '#e8dcc8', boot: '#3a2a20', hair: { style: 'short', color: '#a9927f' }, ears: 'mouse', hat: '#3a3a4a' } } }),
  footman: buildPerson(H, { name: 'footman', scale: 0.8, skin: '#c4dc9e', cheek: '#e6a88e', faces: ['smile'], looks: { main: { coat: true, dress: '#3f7a4e', trim: INK.gold, collar: '#fbf3dc', sleeve: '#3f7a4e', trouser: '#f1ead8', boot: '#3a2a20', hair: { style: 'short', color: '#6f9a4e' }, tail: 'lizard' } } }),
};
for (const r of Object.values(cast)) { r.group.visible = false; H.scene.add(r.group); }

// ---- the props -------------------------------------------------------------------------------------------------------------
const props = {
  pumpkin: buildPumpkin(H, { r: 0.95 }), coach: buildCoach(H), trap: buildTrap(H), letter: buildLetter(H), slipper: buildSlipper(H), slipper2: buildSlipper(H), orange: buildOrange(H), broom: buildBroom(H),
  horses: Array.from({ length: 6 }, () => buildHorse(H, { s: 0.8 })), mice: Array.from({ length: 6 }, () => buildMouse(H)), stars: [],
};
{ // paper stars for the magic: one print, many cards
  const K = cast.fairy.K;
  const starPiece = K.piece((c, ink) => { c.fillStyle = ink(INK.star); const pts = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.07 : 0.17; pts.push([Math.cos(a) * r, 0.18 + Math.sin(a) * r]); } c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); c.fillStyle = ink(INK.starLit, 'print'); c.beginPath(); c.ellipse(-0.02, 0.2, 0.04, 0.04, 0, 0, Math.PI * 2); c.fill(); }, 0.42, 0.42, 'star', { layer: { depth: 0.2 }, soft: 0.04 });
  for (let i = 0; i < 16; i++) { const g = new THREE.Group(); const m = K.card(starPiece, { y: -0.18, parent: g, name: 'magic star', lit: '#fff6c8' }); g.visible = false; H.scene.add(g); props.stars.push(g); }
}
for (const p of [props.pumpkin, props.coach, props.trap, props.letter, props.slipper, props.slipper2, props.orange, props.broom, ...props.horses, ...props.mice]) { p.group.visible = false; H.scene.add(p.group); }

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.8, seed: 23, wind: [0.6, 0.2], box: { w: 10, d: 8, h: 4 } });
life.motes({ count: 14, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.4, 3.0], speed: [0.06, 0.2], near: 3 });

const film = stageTale({ D, H, stage, cast, props, world });
const cam = filmCamera(film.shots, { base: film.base });
film.setCam(cam);
if (!TEST) H.setCameraController(cam);

// a still for the review sheets: one person posed by hand, the lens held (tools/native/sheets.py)
let still = null;
const SPOT = [HX + 6, 0, 0.6];
const applyStill = () => {
  const s = still;
  for (const [w, r] of Object.entries(cast)) r.group.visible = false;
  for (const p of [props.pumpkin, props.coach, props.trap, props.letter, props.slipper, props.slipper2, props.orange, props.broom, ...props.horses, ...props.mice, ...props.stars.map((g) => ({ group: g }))]) p.group.visible = false;
  for (const [w, r] of Object.entries(cast)) if (s[w]) {
    const q = s[w]; r.group.visible = true; r.group.position.set(...(q.at || SPOT)); r.group.rotation.y = rad(q.yaw ?? 0);
    if (q.look) r.setLook(q.look); r.setFace(q.face || 'calm', !!q.open); r.pose(q.pose || {});
  }
  H.mixMood('day');
};
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };

D.attach(H, {
  update(t, dt) { if (still) applyStill(); else film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (still || TEST) openAll(still ? still.sets || { garden: 0, palace: 0 } : null); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (w) => cast[w]?.group,
  expose: {
    faces: Object.fromEntries(Object.entries(cast).map(([w, r]) => [w, r.face.names])),
    spots: film.spots,
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [w, r] of Object.entries(cast)) if (r.group.visible) o[w] = r.clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [], camOn = (w) => { const h = { cind: 2.25, sisa: 2.45, sisb: 2.33, step: 2.66, fairy: 2.08, prince: 2.55, coachman: 1.95, footman: 1.95 }[w]; return { at: [SPOT[0], h - 0.4, SPOT[2]], yaw: 0, pitch: 12, dist: 6.4, band: 0.7 }; };
      for (const [w, r] of Object.entries(cast)) for (const f of Object.keys(FACES)) {
        if (!r.face.cards[FACES[f].eyes] || !r.mouth.cards[FACES[f].mouth]) continue;
        for (const ln of Object.keys(r.looks)) if (ln === Object.keys(r.looks)[0] || f === 'joy') out.push({ label: `${w}: ${f}${ln !== 'main' ? ' / ' + ln : ''}`, note: f, still: { [w]: { face: f, look: ln, yaw: 0 }, sets: { garden: 0, palace: 0 }, cam: camOn(w) } });
      }
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
