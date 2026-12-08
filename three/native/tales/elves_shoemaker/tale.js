// 구두장이와 요정 (the elves and the shoemaker): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A snowy little village near Christmas and the shoe shop's one warm room. A picture book for small children on
//           an iPad, played straight through (no taps): calm, cosy, a little magic at midnight; the elves are tiny (knee
//           high to the shoemaker) and quick. Voice, script and who they are come from 톡톡 동화극장 (its recordings word
//           for word; its PLAN §3 designs as the brief for who they are, never its art). Must not: felt or plush, a pale
//           sticker rim, teaching, taps, smoke from anything cold.
// SUBJECT   The twist: the shoes that make themselves; then the turn, the couple sewing for the ones who sewed for them.
//           First look: the lit shop window in the snow; inside, the work table under one candle at night.
// STOCK     Smooth cardstock, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, tile 1.3) and
//           the print tooth at 30 %; setPrintScale 1.5. The cast on thin card (2.2 % of a figure's height).
// PALETTE   snow page #e3e8ec with washes #d9e0e6 #ccd5dd, a trodden street #d6d0c6; the room: plaster #efe2c6, beams
//           #8a5a34, floorboards #c08a58, wood #b07a4a, leather #9a5a32, brass #d9a845; village roofs red #b4553f, blue
//           #5a6e8c, brown #8a5a40; firs #4f7a5a. The cast carries the saturation: green vest, red headscarf, teal dress,
//           blue coat, rose dress, the elves' new clothes (red, yellow, blue, green). Shadow tint lilac-blue #6a6aa0.
// LIGHT     Key warm white #ffe6c8 from the upper left toward the lens, fill cool #dfe6f2 at ~0.3 of the key; the tale
//           moves through day / dusk / night (H.mixMood): evenings dusk, midnights night with the one candle (H.lamp)
//           lit only when the story lights it; the shop window glows on Christmas morning.
// LENS      fov 26; village wides at pitch 26-36 from 21-38 units; the room's wide at pitch 30 from 22-27; mediums on a
//           speaker 9-11.5 units (pitch 22); the elves 6-7.5 units. Focus on whoever speaks (band 0.46-0.52).
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; the whole tale (R01-R12) about 7 minutes.
// GROUND    One printed snow page: washes, sparkle, wind ticks; a trodden street through the village; the room's
//           floorboards a flat card laid on the page.
// LAYOUT    Village (x ~ -52): the shoe shop centre front (display window cut through, lit from inside, a boot sign),
//           six neighbours as solid folded houses, firs, drifts, lamp posts, fences, snowy hills behind. Room (x ~ 0):
//           back wall (window cut through, snowy view behind), left wall (the door cut through: the elves' way in and
//           out), right wall; the work table in the middle, the shoe shelf back left, the clock, the coat on its peg
//           rail back right (the couple hide behind it), the bed in the right corner, a chair and a long bench in front.
// SETS      'village' (R01:1, R12:3-6), 'shop' (R01:2 - R12:2): 2 sets.
// CAST      one paper person model with options (person.js): shoe (the shoemaker), wife, custa / custb / custc (the
//           three customers), elfa / elfb (the elves: rags -> new clothes as a second outfit). Replacement face cards
//           (eyes) and mouth plates per expression; the mouth on the clip envelope; each seg's emotion picks the face.
// MAP       R01 village -> shop: shoe (table, bed) | R02 shop morning: shoe, wife | R03: shoe, custa | R04: shoe, custb,
//           custc | R05 dusk: shoe, wife (candle, hide) | R06 night: elfa, elfb (+ the couple hiding) | R07-R08 day:
//           shoe, wife | R09 dusk: shoe, wife | R10-R11 night: elfa, elfb (+ couple) | R12 shop -> village: shoe, wife.
// MOTION    Sets rise on the kit's hinges (village at the opening, the room as the tale goes inside). People walk on
//           pivots (legs swing, a bob), sit at the table, lie in bed; elves run, hop onto the table, sew and hammer,
//           jump for joy, change into their new clothes in a spin, dance over the chair and the bench and out.
// LIFE      Snow falling in the village; the clock's pendulum; the candle's flame flickers.
// SOUND     Voice leads (톡톡 recordings). Breeze bed; music home / build from this repo's library ducked under a voice;
//           paper flaps on rises; pats for hops and hammering; a snore; scurries for the elves.
// BANNED    look.md's tells + felt, sticker rims, smoke or steam, taps, counting, a moral.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, FACES } from './person.js';
import { INK } from './ink.js';
import { buildWorld, C, VIL } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { shoe: '구두장이', wife: '아내', custa: '손님', custb: '손님', custc: '손님', elfa: '요정', elfb: '요정' } });

{ // the print's tooth flattened before the first print (the lens comes close: the default reads as plush)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -86, x1: 18, z0: -42, z1: 20 };
const H = createHarness({
  bounds: BOUNDS, ground: C.snow, stock: '#f6f3ec',
  view: { yaw: 0, pitch: 36, dist: 38, fov: 26, target: [VIL[0] + 0.5, 2.2, VIL[1] + 2.0] },
  testView: { dist: 16, target: [0, 2.5, -1] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe6c8', keyIntensity: 3.0, fill: '#dfe6f2', fillIntensity: 0.9, sky: '#f4f2ee', ground: '#a8b0c0', shadowExtent: 34, distance: 90, leak: '#6a6aa0' },
  lens: { haze: '#c8d0dc', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.22, focusBand: 0.46, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.15 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{
  const sheet = paperSheet({ size: 512, color: '#f6f3ec', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);

// ---- the cast: one person model with options ---------------------------------------------------------------------------
const ADULT = ['calm', 'surprised', 'happy', 'whisper'];
const cast = {
  shoe: buildPerson(H, { name: 'shoe', height: 3.4, hair: INK.shoeHair, grey: INK.shoeGrey, beard: '#8a6a52', faces: [...ADULT, 'tired', 'sleep', 'yawn'],
    outfits: { main: { top: INK.shirt, vest: INK.vest, apron: INK.apron, legs: INK.trousers, shoes: INK.boot } } }),
  wife: buildPerson(H, { name: 'wife', height: 3.2, hairStyle: 'scarf', hair: INK.wifeHair, scarf: INK.scarf, faces: [...ADULT, 'sad'],
    outfits: { main: { dress: INK.dress, top: INK.dress, apron: INK.wApron, legs: INK.dress, shoes: INK.boot } } }),
  custa: buildPerson(H, { name: 'custa', height: 3.55, hair: '#4a3020', hat: 'top', hatColor: INK.hatCocoa, faces: ['calm', 'happy'],
    outfits: { main: { coat: INK.coatBlue, top: '#f4f0e6', legs: '#4a4a56', shoes: '#2e2a2a' } } }),
  custb: buildPerson(H, { name: 'custb', height: 3.2, hair: '#6a4030', faces: ['calm', 'happy'], outfits: { main: { dress: INK.rose, top: INK.rose, shawl: INK.shawl, legs: INK.rose, shoes: '#5a3a2a' } } }),
  custc: buildPerson(H, { name: 'custc', height: 3.3, hair: '#e8e4dc', beard: INK.beard, hat: 'cap', hatColor: '#5a5a6a', faces: ['calm', 'happy'],
    outfits: { main: { coat: INK.coatGreen, top: '#f0ead8', legs: '#6a5040', shoes: '#3a2a20' } } }),
  elfa: buildPerson(H, { name: 'elfa', height: 1.43, headScale: 1.22, ppu: 900, skin: INK.skinElf, hair: INK.elfHairA, faces: ['calm', 'surprised', 'happy', 'joy'],
    outfits: { rags: { rag: INK.rag, top: INK.rag, legs: INK.skinElf, shoes: INK.skinElf }, new: { top: INK.white2, coat: INK.red, vest: INK.yellow, legs: INK.blue, socks: INK.green, stripe: INK.white2, shoes: INK.cocoa } } }),
  elfb: buildPerson(H, { name: 'elfb', height: 1.43, headScale: 1.22, ppu: 900, skin: INK.skinElf, hair: INK.elfHairB, hairStyle: 'pigtails', ribbon: INK.red, freckles: true, faces: ['calm', 'surprised', 'happy', 'joy'],
    outfits: { rags: { rag: INK.rag, top: INK.rag, legs: INK.skinElf, shoes: INK.skinElf }, new: { shirtUnder: INK.white2, top: INK.white2, coat: INK.green, vest: INK.red, dress: INK.blueGrey, legs: INK.yellow, socks: INK.yellow, stripe: INK.white2, shoes: INK.cocoa } } }),
};
for (const c of Object.values(cast)) H.scene.add(c.group);
const world = buildWorld(H, stage);
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.4, seed: 21, wind: [0.6, 0.3], box: { w: 12, d: 10, h: 4.2 } });
life.fallers({ count: 150, colors: ['#ffffff', '#f2f6fa', '#e8eef4'], cut: 'flake', size: [0.035, 0.06], fall: [0.22, 0.4], sway: 0.6, tumble: 1.2, wind: 0.35 });

const film = stageTale({ D, H, stage, cast, world });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);
const outside = (t) => t < D.at('R01:2', 0, 1.5) || t > D.at('R12:3', 0, 0.5);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) {
    if (TEST) { for (const [k, c] of Object.entries(cast)) { c.setFace('happy'); c.pose({}); } }
    else film.update(t, dt);
    life.group.visible = outside(t);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => cast[who].group,
  expose: {
    faces: Object.fromEntries(Object.entries(cast).map(([k, c]) => [k, Object.keys(FACES)])),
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
