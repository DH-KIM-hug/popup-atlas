// 크리스마스 전날 밤 (the night before Christmas): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A snowy night: a quiet house with lit windows, a child who hears a clatter, a tiny sleigh and eight tiny
//           reindeer, a little round Santa down the chimney, stockings filled, away past the moon. A picture book for
//           small children on an iPad, played straight through (no taps): hushed, warm inside, wondering. Voice,
//           script and who they are come from 톡톡 동화극장 (its recordings word for word; its designs as the brief for
//           who they are, never its art). Must not: felt or plush, a sticker rim, teaching, taps, smoke from a cold hearth.
// SUBJECT   The twist: the hush of the snow outside and the warm room inside, and the tiny team on the ridge.
//           First look: the house in the snow, its windows the only warm colour in a lilac-blue night.
// STOCK     Smooth cardstock, the quiet sheet of lion_mouse (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, tile 1.3)
//           and the print tooth at 30 %: the lens comes within 4 units of Santa's face. The cast on thin card (0.025-0.03).
// PALETTE   snow #e6e5ef / #dad9e8 / #cbc9df, shade #c8c6dc; sky #3c4270 -> #6a6f98, moon #f5eed6; firs #55705f #3f5749;
//           house walls #ad7c66 (muted brick), trim #ece3d6, slate #5b5e78 under snow; lit panes #ffd690. The room:
//           paper #e8dbc4, wainscot #a47d68, floor #b4865f, brick #b2725e, rug #a5524a, tree #4e6d57 with ornaments.
//           Low saturation (0.84 in the yard); the cast carries the colour: Santa's red #c3433b, the child's blue pyjamas.
// LIGHT     The yard: a cool moon key #dcdff6 from the upper right (azimuth ~+55 deg, elevation ~38), lilac fill, shadow
//           tint lilac-blue #55529a; from R04:3 "낮처럼 환해요" the moon brightens. The room: a warm key #ffdcb6 from the
//           upper left, warm shadow tint #8a4c34, a lamp pool at the mantel (candles, the tree's lights glow).
// LENS      fov 26; the yard wide at pitch 22 from 52 units; mediums 10-16 deg pitch at 10-30; Santa's close-ups at 4-6
//           units; sharp band 0.36-0.5 on whoever the line is about, blur 14 px@1080.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; the whole tale, 12 scenes, ~4.5 minutes.
// GROUND    The yard: a printed snow page with washes, sparkle and drift ticks, a trodden path to the door with prints.
//           The room: a plank floor sheet and an oval rug, a hearth stone.
// LAYOUT    Yard: the house centre-back (front at z = -2.5), its ridge the stage for the team, the chimney left on the
//           back slope; the fence closes the front, firs frame both sides, far hills and the night sky close the top.
//           Room (x = 100): the bed at the left against the back wall, the window centre-left, the chimney breast right
//           of centre with the mantel and four stockings, the tree in the right corner, the rug before the hearth.
// SETS      'yard' (R01:1-2, R01:5, R04:3-R07, R12) and 'room' (R01:3-4, R02-R04:2, R08-R11). The lens CUTS between them
//           (a page turn); the room rises when the tale first goes in and again at R08, the yard again at R12.
// CAST      Santa (one model, 0.6 in the yard, 1.0 in the room), the child 나 (the same: at the yard window, in the room),
//           three heads on pillows (mum in her kerchief, two little ones), eight reindeer (one model, seven clones that
//           share its prints) and the sleigh. Replacement face cards; Santa's mouth on his beard card on the voice.
// MOTION    Sets rise on the kit's hinge springs; the team glides in, gallops, flies to the ridge in an arc, away past
//           the moon; Santa hops, drops down the chimney, shows himself line by line, fills the stockings, rises up the
//           chimney; the child wakes, jumps out of bed, runs to the window, opens the shutters, pushes up the sash.
// LIFE      Snow falling in the yard (paper discs), leaves whirling up at the take-off, sweets dancing in the dream.
// SOUND     Voice leads. Winter breeze in the yard, music home / build ducked under the voice, paper flaps on the sets,
//           thumps, pats for hooves, pops for the gifts. (Wished for: sleigh bells, hooves on a roof, a clock tick.)
// BANNED    felt, sticker rims, smoke or steam, counting, a moral, taps.
// QA        stills across the film; sheets lines; check_lines; gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildSanta, buildChild, buildSleeper, buildReindeer, deerRig, buildSleigh, SANTA_FACES, CHILD_FACES } from './cast.js';
import { buildWorld } from './world.js';
import { C, INK } from './ink.js';
import { STAGING, MOODS, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { santa: '산타 할아버지' } });

{ // the print tooth flattened before the first print (as lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -40, x1: 40, z0: -34, z1: 22 }, ground: C.ground, stock: '#f3f1f6',
  view: { yaw: 0, pitch: 22, dist: 52, fov: 26, target: [0, 4.5, -4] },
  testView: { dist: 18, target: [0, 4, 0] },
  light: { target: new THREE.Vector3(0, 0, -2), key: MOODS.yard.key, keyIntensity: MOODS.yard.ki, keyDir: MOODS.yard.dir, fill: MOODS.yard.fill, fillIntensity: MOODS.yard.fi, sky: MOODS.yard.sky, ground: MOODS.yard.skyG, shadowExtent: 34, distance: 90, leak: MOODS.yard.leak },
  lens: { haze: '#8f92bc', hazeStart: 30, hazeEnd: 95, hazeAmount: 0.45, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 0.84, greenDesat: 0.15 },
  moods: MOODS, autoOpen: false, roam: true,
});
setPrintScale(1.5);
{
  const sheet = paperSheet({ size: 512, color: '#f3f1f6', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = buildWorld(H, stage);

// the cast
const santa = buildSanta(H); H.scene.add(santa.group);
const child = buildChild(H); H.scene.add(child.group);
const sleepers = [buildSleeper(H, { kerchief: true, hair: INK.hairC, size: 1.15 }), buildSleeper(H, { hair: INK.hairB, size: 0.9 }), buildSleeper(H, { hair: INK.hairC, size: 0.86 })];
for (const s of sleepers) H.scene.add(s.group);
const deer0 = buildReindeer(H), team = { group: new THREE.Group(), deer: [] };
team.group.name = 'team';
const sleigh = buildSleigh(H); team.group.add(sleigh.group);
for (let i = 0; i < 8; i++) { const g = i ? deer0.clone(true) : deer0; team.group.add(g); team.deer.push(deerRig(g)); }
H.scene.add(team.group);
// sweets for the dream, leaves for the take-off: small cut cards, one print each
const sweet = (draw, w, h, name) => { const [pts, paint] = P2.drawnPiece(draw, { w, h, res: 120, finish: false, layer: { depth: 0.5 }, name }); const m = new THREE.Group(); const c = H.popup(pts, paint, { x: 0, z: 0, yaw: 0, sway: 0, edge: 0.012, effects: 1 }); c.reset(1); H.scene.remove(c.group); m.add(c.group); H.scene.add(m); m.visible = false; return m; };
const { D2: d2 } = { D2: P2.draw2 };
const candies = [
  sweet((g) => { g.fillStyle = INK.toyB; d2.poly(g, [[-0.6, 0.2], [-0.3, 0.35], [-0.6, 0.5]]); d2.poly(g, [[0.6, 0.2], [0.3, 0.35], [0.6, 0.5]]); g.fillStyle = INK.red; d2.ell(g, 0, 0.35, 0.32, 0.22); }, 1.3, 0.7, 'candy'),
  sweet((g) => { g.fillStyle = '#e9e2d6'; d2.rect(g, -0.04, 0, 0.08, 0.6); g.fillStyle = '#d06a8a'; d2.ell(g, 0, 0.82, 0.3, 0.3); }, 0.7, 1.2, 'lollipop'),
  sweet((g) => { g.fillStyle = '#f1ece2'; g.lineWidth = 0.14; g.strokeStyle = '#f1ece2'; g.beginPath(); g.moveTo(0, 0.05); g.lineTo(0, 0.7); g.arc(0.18, 0.7, 0.18, Math.PI, 0, true); g.stroke(); d2.ell(g, 0, 0.05, 0.07, 0.07); d2.ell(g, 0.36, 0.7, 0.07, 0.07); }, 0.7, 1.0, 'candy cane'),
  sweet((g) => { g.fillStyle = '#7aa07a'; d2.poly(g, [[-0.3, 0.02], [0.3, 0.02], [0.2, 0.42], [-0.2, 0.42]]); d2.ell(g, 0, 0.42, 0.2, 0.12); }, 0.7, 0.6, 'gumdrop'),
  sweet((g) => { g.fillStyle = '#f1ece2'; d2.ell(g, 0, 0.32, 0.3, 0.3); g.fillStyle = INK.red; for (let k = 0; k < 4; k++) d2.ell(g, Math.cos(k * 1.57) * 0.15, 0.32 + Math.sin(k * 1.57) * 0.15, 0.08, 0.08); }, 0.7, 0.66, 'peppermint'),
  sweet((g) => { g.fillStyle = INK.toyA; d2.poly(g, [[-0.6, 0.2], [-0.3, 0.35], [-0.6, 0.5]]); d2.poly(g, [[0.6, 0.2], [0.3, 0.35], [0.6, 0.5]]); g.fillStyle = INK.toyB; d2.ell(g, 0, 0.35, 0.32, 0.22); }, 1.3, 0.7, 'candy 2'),
];
const leafGeo = new THREE.ShapeGeometry(new THREE.Shape([[0, 0], [0.08, 0.1], [0.05, 0.25], [0, 0.32], [-0.05, 0.25], [-0.08, 0.1]].map(([x, y]) => new THREE.Vector2(x * 1.4, y * 1.4))));
const leaves = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(leafGeo, new THREE.MeshLambertMaterial({ color: ['#a0703f', '#b98a4a', '#8a6a3e'][i % 3], side: THREE.DoubleSide })); m.visible = false; H.scene.add(m); return m; });

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 12, wind: [0.4, 0.2], box: { w: 9, d: 8, h: 4 } });
life.fallers({ count: 300, colors: ['#ffffff', '#f4f3fa', '#e9e8f4'], cut: 'disc', size: [0.022, 0.036], fall: [0.1, 0.17], sway: 0.12, tumble: 0.6, land: 5, wind: 0.12 });

const film = stageTale({ D, H, stage, world, santa, child, sleepers, team, life, candies, leaves });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake, cuts: film.cuts });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) { film.update(t); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: () => santa.group,
  expose: {
    faces: { santa: Object.keys(SANTA_FACES), child: CHILD_FACES },
    spots: film.spots,
    seek(t) { cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
