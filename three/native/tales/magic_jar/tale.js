// 요술 항아리 (the magic jar): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     An autumn Korean village on one pop-up page: a kind farmer digs up a jar that multiplies whatever falls in
//           (a hoe, a coin), shares rice with his neighbours; the greedy rich man borrows it, is buried in his own
//           gold, and his father tips into it and comes out eight times over, until the jar breaks. A picture book
//           for small children on an iPad, played straight through (no taps): warm, funny, calm. Voice, script and
//           who the four are come from 톡톡 동화극장 (its recordings word for word; its cast as the brief for who they
//           are, never its art). Must not: felt or plush, a pale sticker rim, teaching, counting, taps.
// SUBJECT   The twist: the jar is a real hollow paper jar; everything that multiplies comes up out of its mouth as
//           paper pieces (hoes, coins, gold, fathers) and lands round it. Nothing scales or fades.
//           First look: the farmer, cream and earth brown, alone in a field of dark furrows under persimmon trees.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units), the print tooth at 30 %, setPrintScale(1.5); the cast on thin card (0.035).
// PALETTE   ground #e6d7b2 (straw paper), washes #dccb9c #cbb684; field soil #b88a5c with furrows #956a42; yard
//           #eadcbb; hall floor planks #c99a62; thatch #d6b06a, tiles #6d7480; autumn persimmon #e7783a, crowns
//           #d9893e, pines #4f6f44, cosmos #e88aa8; the jar dark chocolate #5a3a2e with a cream band #ebd9b4 and an
//           amber inside #c08a4a; gold #efc24a; cast: farmer cream #efe3c8 + brown #8a6a4a, wife peach #f4c7a6 +
//           indigo #5d6f9c, rich red #c8423a + gold clouds + black gat, father white #eceae2 + blue vest #6f86a8.
// LIGHT     lion_mouse's warm low key #ffe2bd from the upper left (az ~-55, el ~44), fill 0.27 of the key, soft amber
//           shadows (#a0602c leak); the same light indoors (the room is a cutaway lit from the open front).
// LENS      fov 26; the opening wide at pitch 40 from 58; mediums 20-30 deg at 9-15; closes 12-18 deg at 6-7 units on a
//           speaker's head; sharp band 0.36, blur to 14 px@1080.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 6.8 minutes.
// GROUND    A printed straw page: the field (torn soil sheet, printed furrows), the yard (packed earth), the lane
//           (a pale band), the hall's plank floor far back left; the pit a flat dark card with a rim of earth mounds.
// LAYOUT    Left to right: field (x -34..-12), the farmer's house and yard (x -7..8), the lane and five neighbours'
//           houses (x 12..30), the rich man's gate and house (x 28..40); far back left the rich man's room. Hills
//           close the top. Leading line: the lane from the yard to the rich man's gate.
// SETS      'land' (outdoors, rises at the opening, stays), 'pit' (R02), 'hall' (R07-R09: rises, folds), 'feast'
//           (R10). Scene -> set -> on stage: R01 field: farmer | R02 field+pit: farmer, jar | R03-R04 yard: farmer,
//           wife, jar | R05 lane: farmer | R06 gate: farmer, rich, jar | R07 hall: rich, jar | R08-R09 hall: rich,
//           father + 7 copies, jar | R10 yard+feast: farmer, wife, rich, father.
// CAST      One parameterised person model (person.js) for all four (and the two village children, village.js,
//           with a paper dog); the father's copies are clones sharing his
//           prints. Ten replacement faces each (calm smile joy wow worried cross sly effort sad panic) with an
//           open-mouth twin; the mouth on the clip envelope; faces from the 톡톡 [direction] notes.
// MOTION    Sets rise and fold on the kit's hinges; houses are solid volumes standing from the first frame. Actors
//           walk on hip pivots, lean, reach; things come out of the jar's mouth in arcs and land (pure functions of t).
// LIFE      Falling persimmon leaves, motes, a few birds crossing.
// SOUND     Voice leads. Beds: breeze + day birds; music home / build; sparse effects (pops for what comes out, paper
//           pats, a thud for the crash), paper flaps on folds.
// BANNED    felt, sticker rims, steam, taps, counting, a moral; houses with flat fronts or gaps.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { D2 } from '../../lib/actor.js';
import { buildPerson, clonePerson, FACE_NAMES } from './person.js';
import { buildJar, propKit, hoePiece, coinCard, ingotPiece, heapPiece, sackPiece, trayPiece, shardPiece, dishPiece } from './props.js';
import { buildWorld, C, SPOTS } from './world.js';
import { STAGING, stageTale } from './staging.js';
import { INK } from './ink.js';
import { buildKids } from './village.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { farmer: '농부', wife: '아내', rich: '부자', father: '아버지' } });

{ // the print tooth flattened before the first print (lion_mouse)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -46, x1: 46, z0: -50, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: -6, pitch: 40, dist: 58, fov: 26, target: [-6, 1.5, -3] },
  testView: { dist: 16, target: [0.4, 1.2, -1.4] },
  light: { target: new THREE.Vector3(0, 0, -4), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 40, distance: 100, leak: '#a0602c' },
  lens: { haze: '#dcc79a', hazeStart: 44, hazeEnd: 120, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.15 },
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

// ---- the cast --------------------------------------------------------------------------------------------------------------
const farmer = buildPerson(H, 'farmer'), wife = buildPerson(H, 'wife'), rich = buildPerson(H, 'rich'), father = buildPerson(H, 'father');
const dads = Array.from({ length: 7 }, (_, i) => clonePerson(father, `father copy ${i + 1}`));
for (const p of [farmer, wife, rich, father, ...dads]) H.scene.add(p.group);

// ---- the props ---------------------------------------------------------------------------------------------------------------
const PK = propKit(H);
const jar = buildJar(H); H.scene.add(jar.group);
const hoeCard = PK.card(hoePiece(PK), { name: 'hoe', back: 'mirror' });
const hoes = Array.from({ length: 8 }, (_, i) => { const h = i ? hoeCard.clone(true) : hoeCard; h.visible = false; H.scene.add(h); return h; });
const dropHoe = hoeCard.clone(true); dropHoe.visible = false; H.scene.add(dropHoe);
// the hoe in the farmer's right hand: the handle runs on past the hand, the blade at the far end, in the plane he swings in
const handHoe = new THREE.Group(); handHoe.name = 'hand hoe'; handHoe.rotation.set(Math.PI, -Math.PI / 2, 0);
{ const h = hoeCard.clone(true); h.position.y = -0.45; handHoe.add(h); } farmer.hands[1].add(handHoe);
const coin = coinCard(H);
const coins = Array.from({ length: 22 }, () => { const c = coin.clone(true); c.visible = false; H.scene.add(c); return c; });
const tossCoin = coin.clone(true); tossCoin.visible = false; H.scene.add(tossCoin);
const ingot = PK.card(ingotPiece(PK), { name: 'ingot', back: 'mirror' });
const ingots = Array.from({ length: 30 }, (_, i) => { const g = i ? ingot.clone(true) : ingot; g.visible = false; H.scene.add(g); return g; });
const HJ = SPOTS.hallJar, RG = [HJ[0] - 1.35, HJ[1] + 0.2];
const heaps = [[RG[0] - 0.3, RG[1] - 0.7, 3.0, 2.2, 0.1], [RG[0] + 0.15, RG[1] + 0.8, 2.7, 1.4, -0.08], [HJ[0] + 0.1, HJ[1] + 1.1, 2.0, 1.0, -0.2]].map(([x, z, w, h, yaw], i) => {
  const g = new THREE.Group(); g.position.set(x, 0.03, z); g.rotation.y = yaw; H.scene.add(g);
  const card = PK.card(heapPiece(PK, { w, h, seed: 3 + i }), { name: `gold heap ${i}`, back: 'mirror' }); g.add(card); g.visible = false;
  // staging turns the card about its foot: expose the pivot as the group (visible) and the card (rotation)
  const handle = { get visible() { return g.visible; }, set visible(v) { g.visible = v; }, rotation: card.rotation };
  return handle;
});
const sack = PK.card(sackPiece(PK), { name: 'rice sack', back: 'mirror' });
const sacks = SPOTS.doors.map(([x, z], i) => { const s = i ? sack.clone(true) : sack; s.position.set(x + 0.7, 0.03, z + 0.9); s.rotation.y = -0.2 + i * 0.1; s.visible = false; H.scene.add(s); return s; });
const backSack = sack.clone(true); backSack.position.set(0, 0.62, -0.42); backSack.rotation.set(0.15, 0, 0); farmer.tilt.add(backSack); backSack.visible = false;
const tray = PK.card(trayPiece(PK), { name: 'tray', back: 'mirror' }); tray.position.set(0, 0.86, 0.66); rich.tilt.add(tray); tray.visible = false;
const shards = Array.from({ length: 7 }, (_, i) => { const s = PK.card(shardPiece(PK, i), { name: `shard ${i}`, back: 'mirror' }); s.visible = false; H.scene.add(s); return s; });
// the feast: two low tables with the dishes on them (one cut card each), on hinges in the yard
stage.build('feast', () => {
  const J = SPOTS.jar;
  const table = world.piece((g, ink) => {
    g.fillStyle = ink('#9a6a40'); D2.rect(g, -1.5, 0.42, 3.0, 0.12, 0.04); g.fillStyle = ink('#7a5230'); D2.rect(g, -1.35, 0, 0.16, 0.44, 0.03); D2.rect(g, 1.19, 0, 0.16, 0.44, 0.03); D2.rect(g, -1.4, 0.32, 2.8, 0.1, 0.02);
    const dish = (x, kind) => {
      if (kind === 0) { g.fillStyle = ink(INK.white); D2.rect(g, x - 0.17, 0.5, 0.34, 0.22, 0.06); g.fillStyle = ink(INK.rice); D2.ell(g, x, 0.72, 0.16, 0.09); }
      if (kind === 1) { g.fillStyle = ink('#c9a26a'); D2.rect(g, x - 0.3, 0.5, 0.6, 0.1, 0.02); g.fillStyle = ink('#f2e9dc'); for (const [dx, dy] of [[-0.16, 0], [0, 0], [0.16, 0], [-0.08, 0.08], [0.08, 0.08]]) D2.ell(g, x + dx, 0.63 + dy, 0.085, 0.055); }
      if (kind === 2) { g.fillStyle = ink('#d65a3e'); D2.ell(g, x - 0.1, 0.6, 0.11, 0.1); g.fillStyle = ink('#e88a3a'); D2.ell(g, x + 0.1, 0.6, 0.11, 0.1); }
      if (kind === 3) { g.fillStyle = ink('#e9e0cc'); D2.rect(g, x - 0.22, 0.5, 0.44, 0.12, 0.03); g.fillStyle = ink('#c84a3a'); D2.ell(g, x, 0.64, 0.18, 0.06); }
    };
    [[-1.05, 0], [-0.45, 1], [0.15, 2], [0.7, 3], [1.15, 0]].forEach(([x, k]) => dish(x, k));
  }, 3.3, 1.0, 'feast table', { depth: 0.6 });
  world.put(table, J[0] + 0.4, J[1] + 0.9, { yaw: 0, sway: 0, res: 1.6, edge: 0.03 });
  world.put(table, J[0] - 1.3, J[1] - 0.2, { yaw: 0.5, sway: 0, res: 1.4, edge: 0.03 });
});

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 2.4, seed: 17, wind: [0.9, 0.3], box: { w: 12, d: 10, h: 4 } });
life.fallers({ count: 10, colors: [C.autumn, C.persimmon, C.autumnLit], cut: 'leaf', size: [0.05, 0.08], fall: [0.25, 0.5], sway: 0.7, wind: 1.0 });
life.motes({ count: 12, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.8], speed: [0.1, 0.3], near: 3 });
life.flock({ size: 4, every: 50, cross: 15, height: 5, span: 34, wing: 0.26, colors: ['#5a4a3a', '#6a5a48'] });

const kids = buildKids(H, PK);
const film = stageTale({ D, H, stage, world, kids, cast: { farmer, wife, rich, father, dads }, props: { jar, hoes, dropHoe, handHoe, coins, tossCoin, ingots, heaps, sacks, backSack, tray, shards } });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

let still = null, curT = 0;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };
const activeFather = () => { const i = film.fatherSpeaker(curT); return i ? dads[i - 1] : father; };
const applyStill = () => {
  const s = still;
  for (const [who, P] of Object.entries({ farmer, wife, rich, father })) {
    const o = s[who]; if (!o) { P.group.visible = false; continue; }
    P.group.visible = true; P.group.position.set(o.at[0], 0.02, o.at[2] ?? o.at[1]); P.group.rotation.set(0, rad(o.yaw ?? 0), 0);
    P.setFace(o.face || 'calm', !!o.open); P.pose(o.pose || {});
  }
  for (const d of dads) d.group.visible = false;
  kids.boy.group.visible = kids.girl.group.visible = kids.dog.visible = false;
};
D.attach(H, {
  update(t, dt) { curT = t; if (still) applyStill(); else if (TEST) film.update(30); else film.update(t); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: (who) => (who === 'father' ? activeFather() : film.people[who]) && (() => { const P = who === 'father' ? activeFather() : film.people[who], _v = new THREE.Vector3(); return [[0, 0.45, 0.2], [-0.3, 0.55, 0.2], [0.3, 0.55, 0.2], [0, 0.15, 0.2]].map((p) => { const v = P.headPoint(p[0], p[1], p[2], _v); return [v.x, v.y, v.z]; }); })(),
  speakerGroup: (who) => (who === 'father' ? activeFather().group : film.people[who].group),
  expose: {
    faces: { farmer: FACE_NAMES, wife: FACE_NAMES, rich: FACE_NAMES, father: FACE_NAMES },
    /** Pose the cast by hand and hold the lens: { farmer: { face, open, pose, at, yaw }, ..., cam: { at, yaw, pitch, dist, band } }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { farmer: farmer.clips().map(f), wife: wife.clips().map(f), rich: rich.clips().map(f), father: father.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [];
      for (const who of ['farmer', 'wife', 'rich', 'father']) for (const f of FACE_NAMES) {
        const at = [0, 0, 0], cam2 = { at: [0, 2.0, 0], yaw: 0, pitch: 8, dist: 5.2, band: 0.7 };
        out.push({ label: `${who}: ${f}`, still: { [who]: { face: f, open: false, at, yaw: 0, pose: {} }, cam: cam2 } });
      }
      return out;
    },
    setsUp: () => Object.fromEntries(Object.keys(stage.sets).map((k) => [k, +stage.up(k).toFixed(2)])),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
