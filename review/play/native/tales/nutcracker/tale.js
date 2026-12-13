// 호두까기 인형 (the nutcracker): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     Christmas Eve in a warm parlor; a nutcracker doll given to Clara, broken by her brother, mended with her blue
//           handkerchief; at midnight the tree grows, the mice come and go home, the doll becomes a prince who takes
//           her through a snow forest to the kingdom of sweets; morning. A picture book for small children on an iPad,
//           played straight through (no taps). Only 38 short lines: the PICTURES carry it (the small battle, the
//           snow bridge, the sweets). Voice, script and who they are come from 톡톡 동화극장 (its recordings word
//           for word; its cast as the brief, never its art). Must not: felt, a pale sticker rim, teaching, taps.
// SUBJECT   The twist: the same parlor at two sizes (Clara at the tree's foot by night); then two dream pages.
//           First look: the lit tree beside the window and the fire, in a cut-away room.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a 1.3-unit tile), print tooth at 30 %, setPrintScale 1.5. Cast on thin card (0.032).
// PALETTE   parlor: wall #e3c99c (striped paper), floor #b98457, rug #b0383c + gold #e9c46a, tree #3f7a52 / #2c5e40,
//           brick #b5654a, mantel #f1e4cc, fire #ffb347; night sky #2c3d74. snow: #f2f5fa, shade #d5dfed, ice
//           #bcd6ea, pine #4c7a6c, bridge #a06e4c. sweets: sugar #f6dbe2, pink #f29ab2, mint #9fd8c4, lemon
//           #f6dd7a, lilac #c3a6e0, chocolate #7a4a32, icing #fffaf2. Ink #3a2412; shadow tint warm brown.
// LIGHT     Eve: warm key #ffd9a8 from the upper right front (shadows fall back onto the walls), fire as a lamp.
//           Midnight: moon-blue key #b8c8f0, the fire's warm pool. Snow: cool white #eef4ff. Sweets: rosy #ffd8d0.
//           Morning: low gold sun #ffe0a0 through the window side. Blended with H.mixMood at scene changes.
// LENS      fov 26; the room's wide at pitch 30 from 38; mediums 9-14 at pitch 12-20; the small world (R05-R10) low:
//           pitch 4-12 at 3.4-9 units. Sharp band 0.45-0.6 on whoever speaks; a cut (move 0) at each new place.
// FORMAT    iPad landscape 1180x820 @2x. 60 steps a second on one clock; about 190 s.
// GROUND    The book's page (#d8c4a4) under three flat printed sheets: the parlor's floorboards + rug, the snow field
//           with its frozen stream and paths, the sugar ground with its path and plaza.
// LAYOUT    parlor at x 0 (back wall z -7, left wall x -11; tree left, clock, window, fireplace right; gift box,
//           basket and armchair on the rug side); snow at x +60 (path -> bridge over the stream along z); sweets at
//           x -60 (gate at z 3.4, plaza at z -2.2, houses and lollipops round it).
// MOTION    Sets rise and fold on the kit's hinges in waves (parlor folds for the dream, snow rises, then sweets, then
//           the parlor again for morning). The door swings, the lid lifts, the tree's tiers rise apart, Clara shrinks
//           (magic, once), the flowers' petals open and fold on their own hinges. Everyone moves on pivots: walks,
//           replacement faces, the doll's lever jaw on the voice envelope.
// LIFE      The fire flickers, the pendulum swings; snow falls in the forest; sugar motes in the kingdom.
// TYPES     cut-away room of thick slabs with reveals; closed folded volumes (fireplace, clock, chair, boxes, candy
//           houses, gate pillars); crossed cards (trees, firs, lollipops, flower stems); flat sheets; paper models.
// SOUND     Voice leads (톡톡 recordings). Music home / wolf / build from the library, ducked under a voice; paper
//           flaps on folds; a pat for the lid and the slipper, a scurry for the mice, a pop for the prince.
// BANNED    felt, sticker rims, smoke from anything not hot, taps, counting, a moral, quizzes.
// QA        stills across the film; sheets lines; check_lines; gpu_mem.
//
// CAST      person.js (one model with options): clara, fritz, godfather, nutcracker doll (lever jaw, handkerchief),
//           four toy soldiers (the doll's model, small), prince, sugar-plum fairy. mice.js: mouse king (crown, cape),
//           three mice. Props: walnut, slipper.
// MAP       R01-R04 parlor (full size) | R05-R08 parlor (Clara small, the lens low at the tree's foot) | R09 snow |
//           R10 sweets | R11 parlor (morning).
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale, makeCard } from 'papercraft/lib/paperkit-3d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson } from './person.js';
import { buildMouse } from './mice.js';
import { buildWorld, C, SITES } from './world.js';
import { STAGING, stageTale } from './staging.js';
import { blob, ribbon, D2 } from '../../lib/actor.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { clara: '클라라', fritz: '프리츠', godfather: '대부님', doll: '호두까기 인형', king: '생쥐 왕', prince: '왕자', fairy: '요정' } });

{ // the print tooth flattened before the first print (the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const MOODS = {
  eve: { key: '#ffd9a8', ki: 2.9, dir: [0.55, 0.62, 0.75], fill: '#f0d8c0', fi: 0.85, sky: '#fff0da', skyG: '#a08060', si: 0.45, leak: '#8a4a2a', glow: 0.6, lamp: 3.0,
    post: { haze: '#d8b890', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.18, tint: [1.03, 0.99, 0.97], saturation: 1.0 } },
  night: { key: '#b8c8f0', ki: 1.7, dir: [0.4, 0.7, 0.6], fill: '#7a8cc8', fi: 0.75, sky: '#6a7ec0', skyG: '#2a2a44', si: 0.6, leak: '#2a3470', glow: 1.2, lamp: 6.0,
    post: { haze: '#1a2450', hazeStart: 30, hazeEnd: 90, hazeAmount: 0.3, tint: [0.98, 0.99, 1.04], saturation: 1.05, vignette: 0.1, vignetteColor: '#0a0c24' } },
  snow: { key: '#eef4ff', ki: 2.6, dir: [0.45, 0.7, 0.6], fill: '#c8d8f0', fi: 0.95, sky: '#e8f0ff', skyG: '#8898b8', si: 0.6, leak: '#4a5a8a', glow: 0.4, lamp: 0.0,
    post: { haze: '#dfe8f6', hazeStart: 24, hazeEnd: 70, hazeAmount: 0.35, tint: [0.99, 1.0, 1.03], saturation: 1.0 } },
  sweet: { key: '#ffe0d4', ki: 2.9, dir: [0.5, 0.65, 0.65], fill: '#f4d0e0', fi: 0.9, sky: '#fff0f4', skyG: '#b08090', si: 0.55, leak: '#9a4a6a', glow: 0.4, lamp: 0.0,
    post: { haze: '#f6d8e2', hazeStart: 24, hazeEnd: 70, hazeAmount: 0.3, tint: [1.03, 0.99, 1.0], saturation: 1.03 } },
  morning: { key: '#ffe2a8', ki: 3.2, dir: [0.35, 0.5, 0.8], fill: '#f2e2c8', fi: 0.9, sky: '#fff4dc', skyG: '#b09070', si: 0.5, leak: '#9a5a2a', glow: 0.3, lamp: 0.6,
    post: { haze: '#f0dcb0', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.16, tint: [1.03, 1.0, 0.97], saturation: 1.0 } },
};
const H = createHarness({
  bounds: { x0: -82, x1: 82, z0: -26, z1: 18 }, ground: C.page, stock: '#f8f1e2',
  view: { yaw: 16, pitch: 30, dist: 38, fov: 26, target: [-0.6, 2.4, -1.2] },
  testView: { dist: 18, target: [0, 1.5, 1] },
  light: { target: new THREE.Vector3(0, 0, 0), keyDir: [0.55, 0.62, 0.75], key: '#ffd9a8', keyIntensity: 2.9, fill: '#f0d8c0', fillIntensity: 0.85, sky: '#fff0da', ground: '#a08060', shadowExtent: 26, distance: 90, leak: '#8a4a2a' },
  lens: { haze: '#d8b890', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.18, focusBand: 0.45, ramp: 0.3, maxBlur: 14, saturation: 1.0, greenDesat: 0.1 },
  moods: MOODS, mood: 'eve', autoOpen: false, roam: true,
});
setPrintScale(1.5);
{ // the quiet sheet (lion_mouse's numbers)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
H.printGround(({ washes }) => { washes([P2.shade(C.page, -0.05), P2.shade(C.page, 0.04)]); }, { ppu: 6, seed: 3 });
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = buildWorld(H, stage);

// ---- the cast ---------------------------------------------------------------------------------------------------------
const clara = buildPerson(H, { name: 'clara', hair: '#8a5230', hairStyle: 'bob', bow: '#4a7ec8', body: '#f2b3c2', trim: '#fffaf2', collar: '#fffaf2', legs: '#fbeee6', shoes: '#e07a8a', faces: ['look', 'happy', 'excited', 'sad', 'calm', 'soft', 'sleep', 'wonder'] });
const fritz = buildPerson(H, { name: 'fritz', hair: '#6a3e22', hairStyle: 'short', body: '#4f7fb8', skirt: false, collar: '#fffaf2', buttons: '#f0c44e', legs: '#3e5f8e', shoes: '#4a2a1a', faces: ['happy', 'look', 'excited', 'sad'] });
const god = buildPerson(H, { name: 'godfather', scale: 1.22, tall: 1.25, hair: '#e8e2da', hairStyle: 'white', body: '#5a4a6e', skirt: false, cape: '#2e2a3a', hat: 'top', hatColor: '#2a2430', patch: true, beard: 'moustache', legs: '#3a3040', shoes: '#2a1a14', buttons: '#f0c44e', faces: ['happy', 'look'] });
const doll = buildPerson(H, { name: 'nutcracker', skin: '#f3cfa8', cheek: '#e8606a', hairStyle: 'doll', hair: '#f4efe6', body: '#c8343a', skirt: false, belt: '#2a2230', buttons: '#f0c44e', sleeve: '#c8343a', cuff: '#f0c44e', legs: '#f4efe6', shoes: '#1e1a22', hat: 'shako', hatColor: '#1e1a22', plume: '#f4efe6', beard: 'moustache', jaw: true, faces: ['stiff', 'look', 'happy'], rim: '#d0b090' });
const prince = buildPerson(H, { name: 'prince', hair: '#6a4024', hairStyle: 'prince', body: '#c8343a', skirt: false, belt: '#f4efe6', buttons: '#f0c44e', cuff: '#f0c44e', legs: '#f4efe6', shoes: '#1e1a22', hat: 'crown', scarf: '#4a7ec8', faces: ['happy', 'look'] });
const fairy = buildPerson(H, { name: 'fairy', hair: '#f0d070', hairStyle: 'updo', body: '#f6b8d0', trim: '#fde8f0', wings: true, wand: true, hat: 'tiara', legs: '#fbe6ec', shoes: '#f29ab2', faces: ['happy', 'look'] });
const soldiers = [0, 1, 2, 3].map((i) => buildPerson(H, { name: `soldier ${i}`, skin: '#f3cfa8', cheek: '#e8606a', hairStyle: 'none', body: i % 2 ? '#3a5f9a' : '#c8343a', skirt: false, belt: '#f4efe6', buttons: '#f0c44e', legs: '#f4efe6', shoes: '#1e1a22', hat: 'shako', hatColor: '#1e1a22', plume: '#e0473c', faces: ['stiff', 'look'], ppu: 160 }));
const king = buildMouse(H, { name: 'mouse king', crown: true, cape: '#8a2a5a', scale: 1 });
const mice = [0, 1, 2].map((i) => buildMouse(H, { name: `mouse ${i}`, ink: i === 1 ? { mouse: '#9a9095', mouseLit: '#ada4a8', mouseDeep: '#857c80' } : {} }));
for (const A of [clara, fritz, god, doll, prince, fairy, ...soldiers, king, ...mice]) H.scene.add(A.group);
for (const m of [king, ...mice]) { H.scene.add(m.tailFlat); m.tailFlat.visible = false; }
// props: Fritz's big walnut, Clara's slipper
const prop = (draw, w, h, name, ppu = 200) => { const [pts, base] = P2.drawnPiece(draw, { w, h, res: 120, simplify: 0.7, finish: false, layer: { depth: 0.4 }, name }); const m = makeCard(pts, { paint: (P) => { base(P); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 6 }); }, paper: H.paper, thickness: 0.03, edgeWidth: 0.01, pxPerUnit: ppu, seed: 4411 + name.length, back: 'mirror', folds: [], contact: null, tone: 0 }); m.name = name; H.scene.add(m); m.visible = false; return m; };
const nut = prop((g, ink) => { g.translate(0, 0.22); g.fillStyle = ink('#a8743e'); blob(g, [[0, -0.2], [-0.17, -0.12], [-0.2, 0.06], [-0.1, 0.2], [0, 0.22], [0.1, 0.2], [0.2, 0.06], [0.17, -0.12]]); g.fillStyle = ink('#7a4e26', 'print'); g.fillRect(-0.01, -0.2, 0.02, 0.42); for (let k = 0; k < 5; k++) D2.ell(g, -0.1 + (k % 2) * 0.18, -0.12 + k * 0.06, 0.03, 0.012); }, 0.5, 0.5, 'walnut');
const slipper = prop((g, ink) => { g.fillStyle = ink('#f29ab2'); blob(g, [[-0.3, 0], [-0.32, 0.1], [-0.1, 0.16], [0.2, 0.2], [0.34, 0.1], [0.32, 0]]); g.fillStyle = ink('#fffaf2', 'print'); D2.ell(g, 0.12, 0.17, 0.08, 0.04); g.fillStyle = ink('#c86a86', 'print'); g.fillRect(-0.32, 0, 0.66, 0.03); }, 0.8, 0.3, 'slipper');
const cast = { clara, fritz, god, doll, prince, fairy, king, mice, soldiers, slipper, nut };

// life: snow over the forest, sugar motes in the kingdom (small: the cast is small there)
const lifeSnow = createLife({ scene: H.scene, camera: H.camera, heroHeight: 1.2, seed: 21, wind: [0.3, 0.1], box: { w: 10, d: 9, h: 4 } });
lifeSnow.fallers({ count: 40, colors: ['#ffffff', '#f2f6fc'], cut: 'leaf', size: [0.025, 0.04], fall: [0.18, 0.32], sway: 0.5, wind: 0.4 });

const film = stageTale({ D, H, stage, world, cast });
const cam = filmCamera(film.shots, { base: film.base, cuts: film.cuts });
if (!TEST) H.setCameraController(cam);

let still = null;
D.attach(H, {
  update(t, dt) { film.update(t, dt); const snowy = t > D.timeline.byId.R09.tIn && t < D.timeline.byId.R10.tIn; lifeSnow.group && (lifeSnow.group.visible = snowy); if (snowy) lifeSnow.update(dt, H.target); },
  restart() { lifeSnow.reset(H.target); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (w) => film.who[w]?.group,
  expose: {
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [k, A] of Object.entries({ clara, fritz, god, doll, prince, fairy })) o[k] = A.clips().map(f); return o; },
    debug: (t) => { window.__tale.seek(t); const d = cast.doll; return { t, tilt: d.tilt.rotation.x, ker: d.kerchief.visible, vis: d.group.visible, pos: d.group.position.toArray(), lines: ['R04:2', 'R04:3', 'R04:4', 'R05:1'].map((k) => [k, D.timeline.byId[k].t0, D.timeline.byId[k].t1]) }; },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
await D.ready();
