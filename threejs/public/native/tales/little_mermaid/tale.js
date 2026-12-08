// 인어공주 (the little mermaid): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A picture book for small children on an iPad, played straight through (no taps): the youngest mermaid's
//           wonder, the storm, the beach, the witch, legs, the garden, the wedding ship, the dawn when she lets him be
//           happy and rises as sea foam, and the morning wind. Tender, never scary. Voice, script and who they are come
//           from 톡톡 동화극장 (its recordings, word for word; its characters as the brief for who they are, never its
//           art). Must not: felt or plush, a pale sticker rim, teaching, taps, counting, a closing moral (cut: R11:7).
// SUBJECT   Two worlds on one page: the teal sea floor (her palace and garden), the sea's face (waves, the ship) and
//           the shore (the beach, the people's palace, the garden). First look: the coral palace under green water.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units), the print tooth at 30 %, setPrintScale(1.5); the cast on thin card (0.035).
// PALETTE   sea floor #7fb3a6 / #5f9a90 / #a9cbbd, kelp #4f8f5a #2f6b4a, coral #f0866e #f4a3b1 #f2c35a, palace #f3c9b9
//           with teal roofs #3f9d97; the lair #3a3f5c; the sea's face #3d7fa6 / waves #4f93b8 #33709a, foam #e9f3f2;
//           the hull #a8673f, sails #f6efe0, lanterns #ffd27a; sand #ecd6a6, grass #8fb764, castle #f4ece0 with blue
//           cones #5b7fb8; roses #e8607a. The cast carries the warm accents: her red-orange hair #d9573a, sea-green tail.
// LIGHT     Warm low key light from the upper left (lion_mouse's), moods mixed per scene (H.mixMood): 'sea' (teal key,
//           shadows lean deep teal #0d4a52, haze #3f8f95), 'witch' (violet), 'night' (moon blue, lanterns), 'storm'
//           (navy, white flashes on the lightning), 'dawn' (rose gold), 'day' (the built warm morning).
// LENS      fov 26, photographed miniature: wides 22-40 at pitch 18-40; mediums 10-16; the speaker's close 7.6 at pitch 14
//           with a sharp band ~0.42-0.6 on whoever speaks; the five sisters held in one frame (band 0.62).
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 9.5 minutes.
// GROUND    One printed page in three places (x -66..-22 sea floor with ripples and starfish, a whirlpool in the lair's
//           corner; -22..26 the sea's face with wave marks; 26..66 sand, a foam line, grass and a stone path).
// LAYOUT    sea: the palace (three coral towers, a gate wall: solid prisms) back centre; her garden front left (a glass
//           bottle, round stones, shells, red anemones); kelp rows close the back; the lair in the far left corner.
//           ocean: the ship side-on, bow to the right; rows of waves in front (she stands behind them) and behind;
//           sky props on sticks behind the far waves. shore: the beach rock at the water's edge, the palace on the
//           rise behind (a solid body, three towers, three solid steps), the garden right (flower beds, a fountain).
// SETS      sea (R01, R05, R06 + cauldron), ocean (R02, R03, R09, R10, R11) with night / fireworks / storm / bolt / sun /
//           clouds on their own hinges, shore (R04, R07, R08). A set rises when its scene comes and folds when it goes.
// CAST      One parameterised paper person (cast.js buildPerson): mer, five sisters (one model, five hair and tail
//           colours, long hair swapped for a bob at dawn), granny, the witch, the prince, the lady. Faces and mouths
//           are replacement cards; the mouth opens on the clip's envelope; the speaker's face comes from its seg's
//           emotion and direction.
// MOTION    Sets rise and fold on the kit's hinge springs; actors move on pivots (the tail kicks, the fin follows; legs
//           step; arms swing); she stands in the sea with her head and shoulders above the page (the page is the
//           water's face). The ship rolls, rocks in the storm and sails on in the morning. One continuous camera path.
// SOUND     Voice leads (톡톡 recordings). Beds and effects only from sound/manifest.json (breeze, birds, bubbles, pops,
//           paper flaps); music home / build / wolf ducked under the voice.
// BANNED    felt, sticker rims, steam (the cauldron bubbles: it is hot), taps, counting, a spoken moral.
// QA        stills across the film, the lines sheet, check_lines, gpu_mem.
import * as THREE from 'three';
import { createHarness, MOODS } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale, makeCard } from 'papercraft/lib/paperkit-3d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, EXPR, SKIN } from './cast.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { mer: '인어공주', granny: '할머니', witch: '마녀', prince: '왕자님', lady: '아가씨', sisa: '언니들', sisb: '언니들', sisc: '언니들', sisd: '언니들', sise: '언니들' } });

{ // the print tooth flattened before the first print (lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const moods = {
  ...MOODS,
  sea: { key: '#f6f2e0', ki: 2.8, dir: [-0.7, 0.75, 0.45], fill: '#86bcb8', fi: 1.0, sky: '#a6dcd6', skyG: '#1f5a60', si: 0.75, leak: '#0d4a52',
    post: { exposure: 0.92, tint: [0.99, 1.0, 1.01], saturation: 1.02, haze: '#3f8f95', hazeStart: 24, hazeEnd: 84, hazeAmount: 0.42, vignette: 0.12, vignetteColor: '#0a2a30', shadowTint: '#0d4a52' } },
  witch: { key: '#f6f2fa', ki: 3.4, dir: [-0.6, 0.8, 0.5], fill: '#959cc8', fi: 1.1, sky: '#7a78b8', skyG: '#1a1a3a', si: 0.7, leak: '#2a1a5a',
    post: { exposure: 0.98, tint: [0.99, 0.98, 1.03], saturation: 1.0, haze: '#3a3f6a', hazeStart: 18, hazeEnd: 64, hazeAmount: 0.45, vignette: 0.18, vignetteColor: '#0a0a24', shadowTint: '#1a1a48' } },
  night: { key: '#c8d6ff', ki: 1.9, fill: '#7890d0', fi: 0.85, sky: '#3a56b0', skyG: '#22243a', si: 0.9, leak: '#26368a', wrap: 0.4, glow: 1.4,
    post: { exposure: 0.98, tint: [0.98, 0.98, 1.03], saturation: 1.1, haze: '#0e1a44', hazeStart: 22, hazeEnd: 80, hazeAmount: 0.7, vignette: 0.12, vignetteColor: '#0a0c24', shadowTint: '#141c48', shadowLift: 0.05 } },
  storm: { key: '#c4d0f0', ki: 2.5, fill: '#7a8ab8', fi: 1.0, sky: '#38507a', skyG: '#1a2030', si: 0.8, leak: '#1a2a5a', glow: 1.0,
    post: { exposure: 1.02, tint: [0.98, 0.99, 1.02], saturation: 0.95, haze: '#24305a', hazeStart: 20, hazeEnd: 70, hazeAmount: 0.6, vignette: 0.16, vignetteColor: '#0a0c1c', shadowTint: '#1a2448', shadowLift: 0.04 } },
  dawn: { key: '#ffc09a', ki: 2.8, dir: [-0.9, 0.35, 0.4], fill: '#8a80c0', fi: 0.95, sky: '#ffd0c0', skyG: '#6a5a80', si: 0.6, leak: '#7a4a6a',
    post: { exposure: 0.92, tint: [1.03, 0.98, 0.99], saturation: 1.0, haze: '#e8a8a0', hazeStart: 24, hazeEnd: 90, hazeAmount: 0.4, vignette: 0.1, vignetteColor: '#2a1830', shadowTint: '#4a3060' } },
};
const H = createHarness({
  bounds: { x0: -66, x1: 66, z0: -34, z1: 22 }, ground: C.ground, stock: '#f6f2e8', moods,
  view: { yaw: 0, pitch: 40, dist: 46, fov: 26, target: [-44, 2.2, -5] },
  testView: { dist: 18, target: [-44, 2.5, -3] },
  light: { target: new THREE.Vector3(-40, 0, -2), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 34, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dcc79a', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.26, focusBand: 0.4, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.1 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -66, x1: 66, z0: -34, z1: 22 });
setPrintScale(1.5);
{ // lion_mouse's quiet sheet
  const sheet = paperSheet({ size: 512, color: '#f6f2e8', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = buildWorld(H, stage);

// ---- the cast: one model, many people -------------------------------------------------------------------------------------
const MER_FACES = ['calm', 'happy', 'wow', 'soft', 'sad', 'firm', 'worry'];
const mer = buildPerson(H, { name: 'mer', seed: 1, lower: 'tail', legsToo: true, skin: SKIN.fair, hair: '#d9573a', hairStyle: 'long', tail: '#3fa38f', shell: '#f2b6c2', skirt: '#dff1ee', legs: SKIN.fair, shoes: '#e9d8c8', crown: null, faces: MER_FACES, scale: 0.92, lashes: true });
const SIS = [['#e8b04a', '#4f8fc8'], ['#8a5a3a', '#b878c8'], ['#f0d47a', '#e07a8a'], ['#5a3a2a', '#4fae7a'], ['#c8704a', '#5a9ad0']];
const sisters = SIS.map(([hair, tail], i) => buildPerson(H, { name: `sis${'abcde'[i]}`, seed: 10 + i, lower: 'tail', hair, hairStyle: 'long', short: true, tail, shell: '#f6e2cf', faces: ['happy', 'worry', 'sad'], scale: 0.95, lashes: true }));
const granny = buildPerson(H, { name: 'granny', seed: 20, lower: 'tail', skin: SKIN.warm, hair: '#e6e2dc', hairDeep: '#cfc8c0', hairStyle: 'bun', tail: '#3c7f9a', top: '#7aa6c8', crown: '#f7f1e6', crownKind: 'pearl', faces: ['kind', 'calm'], scale: 1.0, wrinkles: true });
const witch = buildPerson(H, { name: 'witch', seed: 30, lower: 'tail', skin: '#f3ecf4', hair: '#f2f0f6', hairDeep: '#cfcadf', hairStyle: 'wild', tail: '#6a4a9a', fin: '#8a6ab8', top: '#4a3a6a', faces: ['sly', 'calm'], scale: 1.08, mouth: '#6a2a5a', cheek: '#c8a0d8' });
const prince = buildPerson(H, { name: 'prince', seed: 40, lower: 'legs', skin: SKIN.warm, hair: '#4a3020', hairStyle: 'boy', top: '#2f4f8f', sleeve: '#2f4f8f', collar: '#f2e6c8', buttons: '#f2c45a', skirt: '#2f4f8f', legs: '#f2ece0', shoes: '#5a3a2a', crown: '#f2c45a', crownKind: 'crown', faces: ['kind', 'happy', 'worry', 'sleep'], scale: 1.05 });
const lady = buildPerson(H, { name: 'lady', seed: 50, lower: 'gown', skin: SKIN.fair, hair: '#7a4a2a', hairStyle: 'long', top: '#fbf7ee', skirt: '#fbf7ee', sash: '#f2b6c2', faces: ['calm', 'kind', 'happy', 'sleep'], scale: 1.0, lashes: true });
for (const p of [mer, ...sisters, granny, witch, prince, lady]) H.scene.add(p.group);
// props in hands: the potion (a little glass bottle), the dagger in its sheath, the pearl
const propPiece = (draw, w, h, name) => mer.K.piece(draw, w, h, name, { layer: { depth: 0.5 }, soft: 0.1 });
const potion = (c, ink) => { c.fillStyle = ink('#9be0d8'); D2e(c, 0, 0.12, 0.12, 0.12); c.fillStyle = ink('#9be0d8'); c.fillRect(-0.035, 0.18, 0.07, 0.12); c.fillStyle = ink('#b88a5a'); c.fillRect(-0.04, 0.28, 0.08, 0.05); c.fillStyle = ink('#ffffff', 'print'); D2e(c, -0.04, 0.15, 0.03, 0.03); };
const dagger = (c, ink) => { c.fillStyle = ink('#8a5a3a'); c.fillRect(-0.04, 0.0, 0.08, 0.16); c.fillStyle = ink('#f2c45a'); c.fillRect(-0.1, 0.15, 0.2, 0.04); c.fillStyle = ink('#6a3a4a'); c.beginPath(); c.moveTo(-0.045, 0.19); c.lineTo(0.045, 0.19); c.lineTo(0.03, 0.56); c.lineTo(0, 0.62); c.lineTo(-0.03, 0.56); c.closePath(); c.fill(); c.fillStyle = ink('#f2c45a', 'print'); D2e(c, 0, 0.38, 0.025, 0.025); };
const pearl = (c, ink) => { c.fillStyle = ink('#f7f1e6'); D2e(c, 0, 0.12, 0.11, 0.11); c.fillStyle = ink('#ffffff', 'print'); D2e(c, -0.03, 0.15, 0.035, 0.03); };
function D2e(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); }
mer.holdProp('potion', propPiece(potion, 0.32, 0.36, 'potion'), { side: 1, y: -0.75 });
mer.holdProp('dagger', propPiece(dagger, 0.26, 0.66, 'dagger'), { side: 1, y: -0.8 });
witch.holdProp('potion', witch.K.piece(potion, 0.32, 0.36, 'witch potion', { layer: { depth: 0.5 }, soft: 0.1 }), { side: 1, y: -0.75 });
witch.holdProp('pearl', witch.K.piece(pearl, 0.28, 0.26, 'pearl', { layer: { depth: 0.5 }, soft: 0.1 }), { side: -1, y: -0.72 });
sisters[2].holdProp('dagger', sisters[2].K.piece(dagger, 0.26, 0.66, 'sister dagger', { layer: { depth: 0.5 }, soft: 0.1 }), { side: 1, y: -0.8 });
// the foam she becomes: small discs of pale card, a rainbow of tints
const foam = new THREE.Group(); foam.name = 'foam';
{
  const cols = ['#ffffff', '#ffe0ec', '#e0f4ff', '#fff4d0', '#e6ffe8', '#efe4ff'];
  for (let i = 0; i < 26; i++) {
    const r = 0.07 + (i % 4) * 0.035, pts = Array.from({ length: 14 }, (_, k) => [Math.cos(k / 14 * Math.PI * 2) * r, Math.sin(k / 14 * Math.PI * 2) * r + r]);
    const m = makeCard(pts, { paint: (P) => { P.fill(cols[i % cols.length]); P.innerShade('#8aa0c0', { alpha: 0.35, blurPx: 3 }); }, paper: H.paper, thickness: 0.02, edgeWidth: 0.008, pxPerUnit: 160, seed: 900 + i, folds: [], contact: null, back: 'mirror' });
    m.name = 'foam'; foam.add(m);
  }
  foam.visible = false; H.scene.add(foam);
}
const cast = { mer, granny, witch, prince, lady, sisters, foam };
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3, seed: 7, wind: [0.6, 0.3], box: { w: 10, d: 9, h: 4 } });
life.motes({ count: 18, colors: ['#e8fbff', '#d8f2ee'], size: [0.02, 0.035], height: [0.3, 3.2], speed: [0.1, 0.25], near: 3 });
life.flyers({ count: 5, colors: [C.rose, '#fff2b0', C.blossom, '#a8d8ff'], size: 0.07, roam: 0.6, height: [0.4, 1.4], anchors: [[54, -2], [58, 2], [52, 4], [60, -5], [56, 7]] });
life.flock({ size: 4, every: 38, cross: 13, height: 6, span: 34, wing: 0.3, colors: ['#ffffff', '#eef2f4'] });

const film = stageTale({ D, H, stage, world, cast });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] != null ? sets[name] : 0); };
D.attach(H, {
  update(t, dt) { if (!still && !TEST) film.update(t, dt); life.update(dt, H.target); },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => film.ACTORS[who]?.group,
  expose: {
    faces: Object.fromEntries(Object.entries(film.ACTORS).map(([k, a]) => [k, a.opts.faces])),
    spots: film.spots,
    /** Hold the lens and show the sets: { cam: { at, yaw, pitch, dist, band }, sets: { sea: 1 }, t }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); if (spec && spec.t != null) film.update(spec.t, 0); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => Object.fromEntries(Object.entries(film.ACTORS).map(([k, a]) => [k, a.clips().map((c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`)])),
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    expressions: () => {
      const out = [];
      for (const [who, a] of Object.entries(film.ACTORS)) {
        if (who.startsWith('sis') && who !== 'sisa') continue;
        for (const f of a.opts.faces) out.push({ label: `${who}: ${f}`, note: EXPR[f].join(' / '), still: { t: 0, cam: { at: [0, 0, 0], yaw: 0, pitch: 12, dist: 6, band: 0.7 }, who, face: f } });
      }
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
