// 별주부전 (the turtle and the rabbit): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     Two worlds of one tale on one page: the dragon king's palace on the sea floor and the land above it (the
//           shore, the mountain forest). A picture book for small children on an iPad, played straight through (no
//           taps): warm, funny, a little tense at the throne; the rabbit's wit is the turn. Voice, script and who the
//           cast are come from 톡톡 동화극장 (its recordings, word for word; its designs as the brief for who they are,
//           never its art). Must not: felt or plush, a pale sticker rim, teaching, a spoken moral, taps.
// SUBJECT   The twist: down and up. The turtle goes up out of the sea and comes back down with the rabbit on his
//           shell; the rabbit goes up again by his wits. First look: the palace's red and jade on teal sand.
// STOCK     Smooth cardstock, lion_mouse's numbers: one quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02,
//           a tile of 1.3 units), the print tooth at 30 %, setPrintScale(1.5); the cast on thin card (0.03).
// PALETTE   sea floor #d3dfcf / #b9cfc4 with pale ripples; water #79aebf #a9d3d6, foam #f4f6ee; sand #eedfb6; meadow
//           #b4c784 #98b26a, path #eadab0. LEAD palace red #c8423a, jade #5fa38f, gold #e8b84a, roof teal #3f6f78;
//           coral #ea7a6a #f0a0a6, kelp #5f9a6a; pines #4f7f4a, leaves #7da552. The cast carries the saturation:
//           the turtle's olive green + yellow plastron + black hat, the king's red robe and teal face, the plum octopus.
// LIGHT     Day: key warm white #ffe2bd upper left (as lion_mouse), fill 0.27 of the key, soft amber shadows. Under the
//           sea the same key cooled to #e9f2ea with a teal fill and haze (a blend, H.mixMood); the dive at dusk
//           (#ffc79a key, lilac fill). Blends run 2.4 s inside a scene's fold, never a cut.
// LENS      fov 26; wides at pitch 30-34 from 20-36 units; mediums 22-28 deg at 9-16; closes on the speaker 18-22 deg
//           at 6-10 units (the head ~0.4 of the frame height); sharp band ~0.4-0.46 on whoever speaks, blur 14 px@1080.
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; 12 scenes (R07 keeps the middle door), ~6 min.
// GROUND    One printed page, left to right: sea-floor sand with ripples (the palace), the water and its foam lines,
//           the beach, the meadow with a path that forks twice on its way to the big rock.
// LAYOUT    SETS (3): 'palace' x < -10 (hall with a hip roof, two coral towers, the throne on a red dais, the gate with
//           three doors, coral, kelp, rocks, shells, a reef ridge behind); 'shore' x -10..12 (wave cards on the waterline,
//           the flat rock, the gull's rock, dune grass, pines); 'forest' x > 12 (pines and round trees, bushes, flowers,
//           the squirrel's stump, the big rock, far hills).
//           MAP  R01 palace (king, doctor) | R02 palace (king, doctor, octo, jara) | R03 shore (jara, gull) |
//                R04 forest (jara, squirrel, boar, rabbit) | R05 forest (jara, rabbit) | R06 shore at dusk -> palace
//                (jara, rabbit; under the sea from line 4) | R07 palace gate (jara, rabbit, crab) | R08-R09 palace
//                throne (king, doctor, octo, jara, rabbit) | R10 shore, morning (jara, rabbit) | R11 shore (jara, sage) |
//                R12 palace (king, doctor, octo, crab, jara).
//           CAMERA a wide to open each place, a medium for what the narrator tells, a close on whoever speaks.
// MOTION    Sets rise and fold on the kit's hinge springs in waves at each change of place. Actors move on pivots:
//           replacement faces and mouth plates, a neck, arms, ears, a tail; walks step, the rabbit hops; the turtle
//           comes up out of the water (from under the page), swims with the rabbit on his shell, lies on the sand; the
//           rabbit falls over backwards; the sage rises out of the page. Props unfold on their own hinges when the story
//           reaches them (the ink cloud, the thought bubble, the splash, the sage's cloud); the picture, the gourd, the
//           pot, the spear and the staff are carried.
// LIFE      Under the sea: kelp in the current, fish crossing, rising bubbles; on land: drifting leaves, butterflies.
// TYPES     card (rocks, shells, grass, waves, kelp), cross (coral, pines, trees), half cross (rocks), folded volumes
//           (the hall, the gate, the towers, the dais: prismFold), layered stacks (reef ridge, hills), paper models (cast).
// SOUND     Voice leads (톡톡 recordings). Beds: breeze + day birds on land, bubbles under the sea; music home / build /
//           wolf from this repo's library, ducked 7 dB under a voice; paper flaps on folds; pops, boings, a flop.
// BANNED    look.md's tells + felt, sticker rims, smoke or steam, taps, counting, a moral.
// QA        stills across the film; one frame per line (sheets.py lines); check_lines; gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { pivot, blob, D2, sym } from '../../lib/actor.js';
import { buildJara, buildRabbit, buildKing, buildDoctor, buildOcto, buildCrab, buildGull, buildSquirrel, buildBoar, buildSage, handOf, scrollProp, potProp, gourdProp, spearProp, staffProp } from './cast.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const SPEAKERS = { jara: '자라', rabbit: '토끼', king: '용왕', doctor: '잉어 의원', octo: '문어', crab: '게', gull: '갈매기', squirrel: '다람쥐', boar: '멧돼지', sage: '산신령' };
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: SPEAKERS });
if (D.timeline.byId.R12_healed && D.timeline.byId.R12_healed.card === 'R12_healed') D.timeline.byId.R12_healed.card = '별주부전';   // 톡톡 gives this scene no card title

// the print tooth flattened to 30 % before the first print (the lens comes close: see lion_mouse/tale.js)
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -62, x1: 62, z0: -34, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 34, dist: 36, fov: 26, target: [-37, 2.6, -8] },
  testView: { dist: 17, target: [-37, 2.0, -6] },
  light: { target: new THREE.Vector3(-20, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 34, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dcc79a', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.26, focusBand: 0.4, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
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
const cast = { jara: buildJara(H), rabbit: buildRabbit(H), king: buildKing(H), doctor: buildDoctor(H), octo: buildOcto(H), crab: buildCrab(H), gull: buildGull(H), squirrel: buildSquirrel(H), boar: buildBoar(H), sage: buildSage(H) };
for (const toy of Object.values(cast)) H.scene.add(toy.group);
const world = buildWorld(H, stage);

// ---- props ------------------------------------------------------------------------------------------------------------
const props = {};
props.scroll = scrollProp(cast.jara, handOf(cast.jara, 1));
potProp(cast.doctor, handOf(cast.doctor, 0));
spearProp(cast.crab, handOf(cast.crab, 1));
staffProp(cast.sage, handOf(cast.sage, 0));
props.gourdSage = gourdProp(cast.sage, handOf(cast.sage, 1));
props.gourdJara = gourdProp(cast.jara, handOf(cast.jara, 0));
{
  const K = cast.octo.parts.K, fur = cast.octo.parts.fur;
  const card = (draw, w, h, name, parent, at = {}, backCol = '#d8d0c0') => K.card(K.piece(draw, w, h, name, { layer: { depth: 0.8 }, soft: 0.2 }), { parent, ...at, name, back: fur(backCol, 0.03) });
  // the octopus's ink: a plum-black cloud that unfolds behind him (R02 line 6)
  props.ink = pivot(cast.octo.group, 0, 0, -0.45, 'ink cloud');
  card((c, ink) => { c.fillStyle = ink('#3a2a40'); for (const [x, y, r] of [[0, 0.7, 0.62], [-0.6, 0.5, 0.45], [0.62, 0.55, 0.48], [-0.3, 1.15, 0.42], [0.35, 1.2, 0.4], [0, 0.3, 0.5]]) D2.ell(c, x, y, r, r * 0.9); c.fillStyle = ink('#5a4a62', 'print'); for (const [x, y] of [[-0.4, 0.9], [0.3, 0.8], [0.0, 1.3]]) D2.ell(c, x, y, 0.08, 0.08); }, 2.4, 1.7, 'ink cloud', props.ink, {}, '#3a2a40');
  // the rabbit's daydream: a cloud with a court official's hat and a rice cake (R05 line 4)
  const hold = new THREE.Group(); hold.name = 'thought bubble'; H.scene.add(hold);
  props.bubble = pivot(hold, 0, 0, 0, 'thought bubble hinge');
  card((c, ink) => { c.fillStyle = ink('#fbf6ea'); for (const [x, y, r] of [[0, 0.62, 0.5], [-0.5, 0.5, 0.36], [0.5, 0.52, 0.38], [-0.22, 0.95, 0.34], [0.26, 0.98, 0.34]]) D2.ell(c, x, y, r, r * 0.85); D2.ell(c, -0.44, 0.12, 0.08, 0.07); D2.ell(c, -0.36, 0.2, 0.11, 0.1);
    c.fillStyle = ink('#2c2a2e'); blob(c, sym([[0, 0.92], [0.12, 0.9], [0.17, 0.78], [0.18, 0.62], [0, 0.6]])); D2.ell(c, -0.3, 0.74, 0.12, 0.05, -0.2); D2.ell(c, -0.02, 0.74, 0.02, 0.02);
    c.fillStyle = ink('#f3d9e2'); D2.rect(c, 0.2, 0.42, 0.42, 0.22, 0.06); c.fillStyle = ink('#9fc98a'); D2.rect(c, 0.2, 0.6, 0.42, 0.06, 0.03); c.fillStyle = ink('#f7f0e0'); D2.rect(c, 0.26, 0.3, 0.36, 0.14, 0.05); }, 1.9, 1.4, 'thought bubble', props.bubble, { x: 0.3 }, '#ece4d4');
  // the splash where the two go in (R06 line 3)
  const splashAt = new THREE.Group(); splashAt.position.set(-3.0, 0, 4.2); H.scene.add(splashAt);
  props.splash = pivot(splashAt, 0, 0, 0, 'splash hinge');
  card((c, ink) => { c.fillStyle = ink('#bfe2ea'); blob(c, [[-0.9, 0.04], [-0.78, 0.5], [-0.58, 0.32], [-0.42, 0.98], [-0.22, 0.46], [0, 1.2], [0.22, 0.46], [0.42, 0.98], [0.58, 0.32], [0.78, 0.5], [0.9, 0.04]], 0.5); c.fillStyle = ink('#f4f8f4'); D2.ell(c, 0, 0.16, 0.86, 0.16); c.fillStyle = ink('#e6f4f4', 'print'); for (const [x, y] of [[-0.42, 0.7], [0.42, 0.7], [0, 0.9]]) D2.ell(c, x, y, 0.06, 0.06); }, 2.2, 1.6, 'splash', props.splash, {}, '#9fcfd6');
  // a school of paper fish that crosses in front of the two when the narrator says so (R06 line 5)
  props.fish = ['#f2a24a', '#f2d24a', '#f08a6a', '#f6c25a', '#7fc0d8', '#f2a24a', '#f2d24a'].map((col, i) => {
    const f = new THREE.Group(); f.name = `fish ${i}`; H.scene.add(f); f.visible = false;
    card((c, ink) => { c.fillStyle = ink(col); D2.ell(c, 0, 0.2, 0.26, 0.15); D2.poly(c, [[0.18, 0.2], [0.42, 0.36], [0.42, 0.04]]); c.fillStyle = ink(P2.shade(col, -0.18), 'print'); D2.rect(c, -0.02, 0.07, 0.04, 0.26, 0.02); c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, -0.15, 0.24, 0.035, 0.035); c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, -0.16, 0.25, 0.012, 0.012); }, 0.95, 0.44, `fish ${i}`, f, {}, P2.shade(col, -0.1));
    return f;
  });
  // the sage's cloud, behind him as he rises (R11 line 3)
  const cloudAt = new THREE.Group(); cloudAt.position.set(6.6, 0, 2.2); H.scene.add(cloudAt);
  props.cloud = pivot(cloudAt, 0, 0, 0, 'cloud hinge');
  card((c, ink) => { c.fillStyle = ink('#f7f2e6'); for (const [x, y, r] of [[0, 0.5, 0.7], [-0.8, 0.4, 0.5], [0.8, 0.42, 0.55], [-0.4, 0.9, 0.5], [0.45, 0.95, 0.48]]) D2.ell(c, x, y, r, r * 0.8); c.fillStyle = ink('#e9e0f0', 'print'); for (const [x, y] of [[-0.5, 0.6], [0.4, 0.7]]) D2.ell(c, x, y, 0.25, 0.12); }, 3.2, 1.6, 'sage cloud', props.cloud, {}, '#e8e0d0');
}

// ---- life: fish and bubbles under the sea, leaves and butterflies on land ----------------------------------------------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 1.6, seed: 23, wind: [0.9, 0.3], box: { w: 12, d: 10, h: 3.0 } });
life.flyers({ count: 9, colors: ['#f2a24a', '#f2d24a', '#7fc0d8', '#f08a8a', '#fbf3dc'], size: 0.09, roam: 0.9, height: [0.6, 2.2], anchors: [[-36, -4], [-30, -2], [-42, -2], [-22, 3], [-16, 4], [-26, -6], [-46, -6], [-12, 3], [-34, 2]] });
life.motes({ count: 16, colors: ['#eef8f4', '#dff0ea'], size: [0.02, 0.04], height: [0.3, 2.4], speed: [0.15, 0.35], near: 3 });
life.flyers({ count: 4, colors: ['#ef9fb0', '#fbf3dc', '#f2c94c'], size: 0.06, roam: 0.6, height: [0.3, 0.9], anchors: [[20, 0], [30, 2], [40, -3], [8, -2]] });

const film = stageTale({ D, H, stage, cast, props, world });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

D.attach(H, {
  update(t, dt) {
    if (TEST) { for (const [i, n] of Object.keys(cast).entries()) { const toy = cast[n]; toy.group.visible = true; toy.group.position.set(-41 + i * 1.0, 0, -3 + (i % 2) * 1.4); toy.group.rotation.y = 0; toy.setFace(toy.faces[0]); toy.pose({}); } }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (TEST) for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (cast[who] ? cast[who].group : null),
  expose: {
    faces: Object.fromEntries(Object.entries(cast).map(([n, t]) => [n, t.faces])),
    spots: film.spots,
    /** Jump the film to time t (restart and step there: the same picture every time). */
    seek(t) { cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => Object.fromEntries(Object.entries(cast).map(([n, t]) => [n, t.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`)])),
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1);
await D.ready();
