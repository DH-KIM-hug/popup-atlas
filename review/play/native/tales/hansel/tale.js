// 헨젤과 그레텔 (Hansel and Gretel): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A woodcutter's cottage at the edge of a deep wood, a lane of white pebbles and crumbs, a glade of
//           raspberries, a candy house in a sugar clearing, a river with a big white duck. A picture book for small
//           children on an iPad, played straight through (no taps): cosy, a little spooky at night, funny with the witch
//           (a cranky grandma who loves her sweets). Voice, script and who they are come from 톡톡 동화극장 (its
//           recordings word for word; its characters as the brief, never its art). Must not: felt, sticker rims,
//           teaching, taps, smoke from anything but the witch's hot oven.
// SUBJECT   The way home: pebbles that shine in the moon, crumbs the birds eat, a duck across the river.
//           First look: the cottage's lit windows in a blue night.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units) and the print tooth at 30 %; the cast on thin card (T 1.8 % of their height).
// PALETTE   ground #d8d3b0 / washes #cdcb9c #bfc092 (pale sage), lane and yard #ede2c0; LEAD the wood's moss greens
//           #6f8b4a #4f6e3e #8ea45a, pines #3f5e44; bark #7a5a40; the cottage plaster #efe2c6 and thatch #c79a56; the
//           candy house cookie #d9a066 with pink #f2a0b4, mint #9fd6bf, lemon #f4d870 and icing #fbf5ea; brick #b8664a;
//           river #8fb0b4. The cast carries the saturation: Hansel blue, Gretel red, the witch plum.
// LIGHT     Day: warm key #ffe2bd from the upper left (lion_mouse's), fill 0.27, amber shadows. Night: the kit's
//           night mood (navy shadows, lilac-blue key), the candle and the cottage windows glow; dusk between.
// LENS      fov 26; wides 34-38 deg at 20-28 units; mediums 26-30 deg at 10-14; closes 22 deg at 7-8. Sharp band
//           ~0.4-0.5 on whoever speaks; blur to 16 px@1080.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; the whole tale (R01-R11), about 7.5 min.
// GROUND    One printed page: washes, grit and moss ticks; a sandy lane from the cottage yard through the wood to the
//           sugar clearing; the glade; the river printed along the front (bank, water, deep middle, ripples).
// SETS      room (R01): the woodcutter's room at night, a table with a candle, an empty cupboard, a door ajar.
//           home (R02, R04, R11): the cottage (a solid folded house, four walls and a hip roof), its brick chimney
//           stack (cold: no smoke), a woodpile, the yard's white pebbles, the forest edge.
//           forest (R03, R05, R06, R10): trees along the lane (crossed cards from a few shared prints), the glade
//           with raspberry canes under a big oak, ferns, mushrooms, rocks; reeds along the river.
//           candy (R07-R09): the candy house (solid, cookie walls, candy hip roof), the barred cage (an octagon of
//           barred walls: the holes are holes; a barred door on a pivot), the brick oven with its fire, its chimney
//           (the only smoke), lollipops, gumdrops, candy canes.
// CAST      buildPerson x5 (one rig with options): hans (blue shirt, brown hair), gret (red dress, braids), father
//           (green coat, beard), step (plum dress, bun), witch (plum dress, hat, long nose, grey hair);
//           buildBird x2: the sparrow, the duck (big enough to ride); the owl (a prop). Replacement face cards per eye
//           kind and chin plates per mouth; the mouth opens on the clip envelope; faces follow each seg's direction.
// MAP       R01 room (step, father talk; hans behind the door) | R02 home night (hans) | R03 forest (father, gret,
//           hans walk in; father leaves; night) | R04 home (all four) -> the lane (crumbs) | R05 glade (berries, nap,
//           father leaves, night, owl) | R06 forest floor (hans, gret, the sparrow) | R07-R09 candy (hans, gret, the
//           witch) | R10 river (hans, gret, the duck) | R11 home (father, hans, gret; night).
// MOTION    Sets rise on the kit's hinges in waves; people walk (legs and arms on pivots), tiptoe, hop, lie down to
//           sleep, are carried and spun; nothing scales or fades. One continuous camera path.
// SOUND     Voice leads; beds and music from the shared library, ducked under the voice; sparse effects.
// BANNED    felt, sticker rims, smoke from anything cold, taps, counting, a moral (R11:9 is cut).
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale, makeCard } from 'papercraft/lib/paperkit-3d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { D2, blob, ribbon, PROFILE } from '../../lib/actor.js';
import { buildPerson, buildBird, buildOwl, PERSON_FACES, BIRD_FACES } from './cast.js';
import { buildWorld, C, PLACES } from './world.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { hans: '헨젤', gret: '그레텔', father: '아빠', step: '새엄마', witch: '마녀', bird: '새', duck: '오리' } });

{ // the print tooth flattened before the first print (lion_mouse's numbers)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -62, x1: 62, z0: -40, z1: 32 }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 34, dist: 23, fov: 26, target: [-46, 1.6, -20] },
  testView: { dist: 17, target: [-32, 1.5, 3] },
  light: { target: new THREE.Vector3(0, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 30, distance: 90, leak: '#a0602c' },
  lens: { haze: '#d6d0a8', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.24, focusBand: 0.4, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.15 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -62, x1: 62, z0: -40, z1: 32 });
setPrintScale(1.5);
{ // the quiet sheet (lion_mouse's)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = buildWorld(H, stage);

// ---- the cast -------------------------------------------------------------------------------------------------------------
const hans = buildPerson(H, { name: 'hans', seed: 1, height: 1.9, skin: '#f3cfae', hair: '#8a5a2e', hairStyle: 'boy', top: '#5f86b8', top2: '#f1e6cc', bottom: '#7a5f44', shoe: '#5a3a22' });
const gret = buildPerson(H, { name: 'gret', seed: 2, height: 1.85, skin: '#f5d2b2', hair: '#c88a3e', hairStyle: 'braids', top: '#d0574f', top2: '#f6ecd4', skirt: '#d0574f', dress: true, apron: '#f6ecd4', ribbon: '#5f86b8', shoe: '#5a3a22' });
const father = buildPerson(H, { name: 'father', seed: 3, height: 2.75, legH: 0.33, torsoH: 0.36, torsoW: 0.38, headR: 0.17, skin: '#eec39e', hair: '#6a4426', hairStyle: 'beard', top: '#6f8b4a', top2: '#c9a46a', bottom: '#6a5240', shoe: '#4a2e1a', cheeks: false });
const step = buildPerson(H, { name: 'step', seed: 4, height: 2.65, legH: 0.33, torsoH: 0.36, torsoW: 0.34, headR: 0.165, skin: '#f0cdb0', hair: '#3e2a24', hairStyle: 'bun', top: '#7a4a78', top2: '#e8d6b6', skirt: '#6a3e66', dress: true, apron: '#b8a07a', shoe: '#3a2418', cheeks: false });
const witch = buildPerson(H, { name: 'witch', seed: 5, height: 2.45, legH: 0.3, torsoH: 0.34, torsoW: 0.36, headR: 0.18, skin: '#e9c8a8', hair: '#cfcbc2', hairStyle: 'witch', top: '#6a4a8a', top2: '#c99a3e', skirt: '#5a3e78', dress: true, apron: '#8a6aa8', shoe: '#2e2230', hat: 'witch', hatCol: '#4a3a6a', nose: 'long', wrinkles: true });
const bird = buildBird(H, { kind: 'bird', name: 'bird', size: 0.62 });
const duck = buildBird(H, { kind: 'duck', name: 'duck', size: 3.4 });
const owl = buildOwl(H, { size: 1.2 });
for (const a of [hans, gret, father, step, witch, bird, duck]) H.scene.add(a.group);
owl.group.position.set(PLACES.glade.oak[0] - 0.4, 5.4, PLACES.glade.oak[1] + 1.1); H.scene.add(owl.group);
witch.hat.userData.y0 = witch.hat.position.y; witch.hat.userData.z0 = witch.hat.position.z;

// small things in hand: Gretel's three keys, the witch's broom, the sparrow's crumb, the oven's iron door
const card = (pts, paint, o = {}) => makeCard(pts, { paint, paper: H.paper, thickness: o.T ?? 0.02, edgeWidth: o.edge ?? 0.008, pxPerUnit: o.ppu ?? 300, seed: o.seed ?? 900, folds: [], contact: null, back: o.back ?? 'mirror', tone: 0.02 });
const keyPiece = (bow) => world.piece((g, ink) => {
  g.fillStyle = ink('#d8aa4a'); D2.rect(g, -0.025, 0.0, 0.05, 0.37); D2.rect(g, 0.0, 0.02, 0.07, 0.04); D2.rect(g, 0.0, 0.09, 0.05, 0.035);
  if (bow === 'circle') D2.ell(g, 0, 0.38, 0.09, 0.09); else if (bow === 'tri') blob(g, [[0, 0.5], [0.1, 0.3], [-0.1, 0.3]], 0.3); else blob(g, Array.from({ length: 10 }, (_, k) => { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.045 : 0.11; return [Math.cos(a) * r, 0.39 + Math.sin(a) * r]; }), 0.2);
}, 0.3, 0.55, `key ${bow}`, { depth: 0.5, res: 400 });
const keys = new THREE.Group(); keys.name = 'three keys';
['circle', 'tri', 'star'].forEach((b, i) => { const [pts, paint] = keyPiece(b); const m = card(pts, paint, { seed: 910 + i }); m.position.set((i - 1) * 0.07, -0.05, 0.02 + i * 0.004); m.rotation.z = (i - 1) * 0.35; m.scale.setScalar(0.55); keys.add(m); });
gret.hands[1].add(keys); keys.visible = false;
const broomP = world.piece((g, ink) => { g.fillStyle = ink('#8a6446'); ribbon(g, [[-0.55, 0.06], [0.0, 0.06], [0.42, 0.07]], 0.05, 0.045); g.fillStyle = ink('#d9b45e'); blob(g, [[-0.5, 0.06], [-0.62, 0.15], [-0.85, 0.16], [-0.92, 0.06], [-0.85, -0.04], [-0.62, -0.03]]); g.fillStyle = ink('#c04a3a'); D2.rect(g, -0.54, 0.0, 0.05, 0.12); }, 1.0 * 2, 0.4, 'broom', { depth: 0.6, res: 300 });
const broom = card(broomP[0], broomP[1], { seed: 920 }); broom.name = 'broom'; broom.rotation.y = PROFILE; broom.position.set(0, 0.24, 0.05); broom.scale.setScalar(0.55); witch.root.add(broom); broom.visible = false;
const crumbP = world.piece((g, ink) => { g.fillStyle = ink('#d9a866'); blob(g, [[-0.08, 0], [-0.06, 0.08], [0.04, 0.1], [0.09, 0.03]]); }, 0.25, 0.16, 'beak crumb', { depth: 0.4, res: 600 });
const crumb = card(crumbP[0], crumbP[1], { seed: 930 }); crumb.position.set(0, -0.06, 0.02); bird.beakFrame.add(crumb);
let ovenDoor = null;
{
  const ov = world.out.props.oven.node, dp = world.piece((g, ink) => { g.translate(-0.85, 0); g.fillStyle = ink('#4a4a52'); blob(g, [[0, 0], [0, 0.85], [0.25, 1.35], [0.85, 1.55], [1.45, 1.35], [1.7, 0.85], [1.7, 0]], 0.6); g.fillStyle = ink('#5e5e66'); for (const y of [0.3, 0.8]) D2.rect(g, 0.1, y, 1.5, 0.08); g.fillStyle = ink('#c9a24a'); D2.ell(g, 1.45, 0.75, 0.07, 0.07); }, 1.8, 1.6, 'oven door', { depth: 0.6, res: 120 });
  const pts = dp[0].map(([x, y]) => [x + 0.9, y]);
  const m = card(dp[0], dp[1], { T: 0.05, edge: 0.03, ppu: 90, seed: 940, back: 'mirror' });
  m.position.x = -0.85; ovenDoor = new THREE.Group(); ovenDoor.position.set(0.85, 0.25, 0.08); ovenDoor.add(m); ov.add(ovenDoor);
}
const cast = { hans, gret, father, step, witch, bird, duck, owl, keys, broom, crumb, ovenDoor };

// the lamps: the candle in the room, the cottage door at night
for (const l of world.out.lamps) H.lamp(...l);
H.lamp(-33.8, 1.6, 1.2, 0.9, 7);
// life: drifting leaves and motes
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 1.9, seed: 13, wind: [0.9, 0.3], box: { w: 9, d: 8, h: 2.6 } });
life.fallers({ count: 8, colors: [C.leaf, C.moss, C.roofThatch], cut: 'leaf', size: [0.04, 0.06], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 10, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.6], speed: [0.1, 0.3], near: 3 });

// the light: 0 day .. 0.5 dusk .. 1 night (only when it changes)
let lastK = -1;
const setMood = (k) => { if (lastK >= 0 && Math.abs(k - lastK) < 0.004) return; lastK = k; if (k <= 0.5) H.mixMood('day', 'dusk', k * 2); else H.mixMood('dusk', 'night', (k - 0.5) * 2); };

const film = stageTale({ D, H, stage, world, cast, setMood });
const cam = filmCamera(film.shots, { base: film.base });
film.setLens((t) => cam.place(cam.pose(t)));
if (!TEST) H.setCameraController(cam);

// the sets rise in waves when the tale goes there
const tl = D.timeline, S = (k) => tl.byId[k];
stage.wave('room', 0.3, true);
stage.wave('room', S('R02_pebbles').tIn + 0.1, false);
stage.wave('home', S('R02_pebbles').tIn + 0.4, true);
stage.wave('forest', S('R03_trail').tIn + 0.2, true);
stage.wave('candy', S('R07_candy').tIn + 0.2, true);

const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) { film.update(t, dt); life.update(dt, H.target); },
  restart() { lastK = -1; life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => cast[who]?.group,
  expose: {
    faces: { person: Object.keys(PERSON_FACES), bird: Object.keys(BIRD_FACES) },
    spots: film.spots,
    seek(t) { cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const w of ['hans', 'gret', 'father', 'step', 'witch']) o[w] = cast[w].clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
