// 사자와 생쥐 (the lion and the mouse): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A dry savanna at midday; a lion asleep in the shade of one acacia, a mouse out for a walk in grass as tall
//           as a forest; that night the lion caught in a net, the mouse gnawing him free; at sunrise the two ride round
//           the clearing. A picture book for small children on an iPad, played straight through (no taps): calm,
//           warm, funny; scale is the story (the mouse is a seventh of the lion's head). Voice, script and who the
//           two are come from 톡톡 동화극장 (its recordings, word for word; its lion and mouse designs as the brief
//           for who they are, never its art). Must not: felt or plush, a pale sticker rim, teaching, taps.
// SUBJECT   The twist: two worlds at one scale, the lion's savanna and the mouse's forest in the grass at his paws.
//           First look: the sleeping lion's mane (the one saturated orange in a straw world).
// STOCK     Smooth cardstock everywhere, one quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a tile of
//           1.3 units) and the print tooth at 30 %: the lens comes within 6 units, and the kit's default sheet reads
//           as felt there. The cast on thinner card (lion 0.08, mouse 0.03).
// PALETTE   ground #e7dab2 / washes #dccb92 #cdb87c (pale straw), clearing and track #f2e7c9; LEAD straw and wheat
//           #d9aa52 #e6ca7c with dusty greens #8b9a4c #6f8b40 #80994a #58753c; accents coral #e26c5c and lavender
//           #8c7cb8 (flowers), cream #fbf3dc; clay #b9794f, bark #7c583e; ink #3a2412; shadow tint amber #a0602c;
//           haze #dcc79a. The cast carries the saturation: lion gold #edb440 + mane #ee8b30, mouse taupe #a9927f + pink.
// LIGHT     Key warm white #ffe2bd from the upper left, a little toward the lens (azimuth ~-55 deg, elevation ~44),
//           fill 0.27 of the key from the front, soft amber shadows; the acacia's crown is die-cut: its shade is real.
// LENS      fov 26; the wide at pitch 43 from 47 units; mediums 30-38 deg at 14-27; the mouse's shots 22-28 deg at
//           6-11 units (her world: the grass towers past the top edge). Sharp band ~0.3-0.42 of the frame on whoever
//           speaks, blur to 16 px@1080; grass and pebbles in front of the lens overlap the bottom edge.
// FORMAT    iPad landscape 1180x820 @2x (the player's frame); checked at 1600x900 for the kit's gates. 60 steps a
//           second on one clock; the whole tale (R01-R04, R06-R08; R05 is a counting scene, cut) runs about 286 s.
// GROUND    A printed straw page with washes, grit and dry-grass ticks in drifts; a paler sand clearing (the lion's
//           bed) and a track through the grass laid on it as cut layers; an animal track going on to the hills.
// LAYOUT    Leading line: the track from the tree's foot to the lion's paws (the mouse's way). Landmark: the acacia,
//           front left, its shade on the lion. Lion right of centre, head toward the lens; the dialogue at his far
//           paw. Groups round the clearing; far rows close the top (acacias, a baobab, termite mounds, nested hills).
//           Kinds (20): acacia (built), far acacia, baobab, termite mound, shrub, rock, pebble, dry tuft, tall grass
//           with ears, aloe, red-hot poker, daisies, lavender, hill sails, and the mouse's forest: giant grass, tall
//           daisy, dandelion clock, clover, pebbles.
// MOTION    Sets rise and fold on the kit's hinge springs in waves (savanna at the opening; the grass rises for R02,
//           folds flat for R03, rises again when the mouse runs home, folds as night falls, rises round her for "쫑긋!"
//           and folds as she runs to him; 'night_net' rises with the moon and folds at dawn; 'morning' rises at dawn). Actors move on pivots: replacement faces, a
//           neck hinge, mane petals on their own hinges, legs on elbows. Nothing scales or fades (the nose bubble
//           grows as six replacement discs). One continuous camera path; grass sways 0.45-0.8.
// LIFE      Drifting dry leaves, pollen motes, butterflies at the flowers, a small flock crossing; the mane in the wind.
// TYPES     card (low plants, rocks), cross (trees, aloe), half cross (termite mound), layered stack (hills), a built
//           tree (crossed trunk + three die-cut crown plates), built ground (clearing, track), paper models (the cast).
// SETS      savanna (R01-R08, the place itself), grass (the mouse's forest), night_net (R06-R07: a forest edge of dark
//           crossed trees and pale moonflowers, plus the net: night.js), morning (R08: flowers round the clearing). The
//           light changes with H.mixMood: day -> night (a pale-blue moon from the front right, navy haze) -> dawn ->
//           day; fireflies by night (life.setNight).
// NET       Two halves of die-cut diamond mesh (real holes) on ground hinges over the lying lion, a low ridge, four
//           lashings over the near half; it lies flat, springs shut on "앗", each lashing is swapped for its two loose
//           ends on its "툭", and it falls open on both sides ("스르르").
// RIDE      R08: two laps of an ellipse round the clearing, each bound a hop, the front legs pumping, the head turned
//           to the lens; the mouse rides on his back; keyed so her "신난다!" falls on the near arc, side on.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze + day birds; music home / build / wolf from this repo's
//           library, ducked 7 dB under a voice; sparse effects (snore, pop, paper pats, a thud); paper flaps on folds.
// BANNED    look.md's tells + felt, sticker rims, steam, Z letters over the sleeper, taps, counting, a moral.
// QA        test card; expressions sheet; one frame per line; the kit's measure gates on wide / medium / close frames.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildLion, LION_FACES } from './lion.js';
import { buildMouse, MOUSE_FACES } from './mouse.js';
import { buildWorld, C, PATCH_Y } from './world.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { lion: '사자', mouse: '생쥐' } });

// The lens of this film sits 6-30 units from the cards (the kit's own frames: ~66), so the print's tooth - a
// soft-light noise in print pixels - would read as plush. Its tile is flattened before the first print (the kit caches
// the tile it is handed on first use; no kit file is changed).
{
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -46, x1: 46, z0: -48, z1: 26 }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 43, dist: 47, fov: 26, target: [0.6, 2.2, 0.8] },
  testView: { dist: 17, target: [5.0, 2.7, 3.2] },
  light: { target: new THREE.Vector3(1, 0, 1), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#b9a078', shadowExtent: 34, distance: 90, leak: '#a0602c' },
  lens: { haze: '#dcc79a', hazeStart: 40, hazeEnd: 110, hazeAmount: 0.26, focusBand: 0.34, ramp: 0.3, maxBlur: 16, saturation: 0.98, greenDesat: 0.2 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -46, x1: 46, z0: -48, z1: 26 });       // one landscape film: the page need not reach a 9:16 frame's far top
setPrintScale(1.5);                                                  // the lens comes close: prints at 1.5x, the same at every frame size
// ...and the paper's own sheet is made finer and quieter to match (the kit's is tuned for a view 3-8x further: this
// close its tooth and mottle read as plush). The harness's sheet and normal map are redrawn in place, so every card
// and print made from here on takes them: smooth matte card with a few fibres.
{
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
const lion = buildLion(H); lion.group.position.set(0, PATCH_Y, 0); lion.group.rotation.y = rad(52); H.scene.add(lion.group);
const mouse = buildMouse(H); H.scene.add(mouse.group, mouse.tailFlat);
const world = buildWorld(H, stage, { lion });
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.6, seed: 11, wind: [0.94, 0.34], box: { w: 9, d: 8, h: 2.6 } });
life.fallers({ count: 10, colors: [C.straw, C.wheat, C.olive], cut: 'leaf', size: [0.03, 0.05], fall: [0.25, 0.5], sway: 0.7, wind: 1.1 });   // small: the lens comes close to a mouse
life.motes({ count: 14, colors: ['#fff6da', '#f6e6b0'], size: [0.016, 0.026], height: [0.3, 1.6], speed: [0.1, 0.3], near: 3 });
life.flyers({ count: 5, colors: [C.coral, C.cream, C.gold, C.lavender], size: 0.06, roam: 0.55, height: [0.3, 0.75], anchors: [[-12.5, -2.5], [9.8, -4.6], [-7.4, -6.4], [12.6, 1.2], [-3.5, 12.6]] });
life.flock({ size: 5, every: 46, cross: 13, height: 3.6, span: 30, wing: 0.24, colors: ['#fbf3dc', '#efe2c4'] });
life.flyers({ count: 8, colors: ['#d6ec6a', '#ece27a'], size: 0.035, roam: 1.2, height: [0.4, 2.2], glow: 0.9, day: 0, night: 1, anchors: [[-6.5, -3.5], [6.5, -5.0], [-3.0, 5.5], [9.0, 3.0], [-9.0, 1.0]] });   // fireflies: at night only (R06-R07)

const film = stageTale({ D, H, stage, lion, mouse, world, life });
const cam = filmCamera(film.shots, { base: film.base, shake: film.shake });
if (!TEST) H.setCameraController(cam);

// a still for the review sheets: the cast posed by hand, the lens held (tools/native/render.py)
let still = null;
const applyStill = () => {
  const s = still;
  if (s.lion) { lion.setFace(s.lion.face || 'look', !!s.lion.open); lion.pose(s.lion.pose || {}); }
  if (s.mouse) {
    const m = s.mouse; mouse.group.visible = m.visible !== false; mouse.tailFlat.visible = false; mouse.tail.visible = true;
    mouse.group.position.set(...(m.at || film.spots.talk)); mouse.group.rotation.y = rad(m.yaw ?? 20);
    mouse.setFace(m.face || 'happy', !!m.open); mouse.pose(m.pose || {});
  }
};
const openAll = (sets) => { for (const [name, hs] of Object.entries(stage.sets)) for (const h of hs) h.reset(sets && sets[name] === 0 ? 0 : 1); };

D.attach(H, {
  update(t, dt) {
    if (still) applyStill(); else if (TEST) { lion.setFace('look'); lion.pose({ headYaw: 10, headPitch: 6 }); mouse.group.position.set(...film.spots.talk); mouse.group.rotation.y = rad(-25); mouse.setFace('happy'); mouse.pose({ headYaw: -20, headPitch: -14 }); }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) openAll(still && still.sets); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (who === 'lion' ? lion.group : mouse.group),
  expose: {
    faces: { lion: Object.keys(LION_FACES), mouse: Object.keys(MOUSE_FACES) },
    spots: film.spots,
    /** Pose the cast by hand and hold the lens: { lion: { face, open, pose }, mouse: { face, open, pose, at, yaw }, cam: { at, yaw, pitch, dist, band }, sets: { grass: 0 } }; null = the film. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    /** Jump the film to time t (restart and step there: the same picture every time). */
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    /** Cards of the cast that cut into each other in the pose they are in now (the kit's cardClips): [] = clean. */
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { lion: lion.clips().map(f), mouse: mouse.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    /** Every expression of the cast, close, through the film's lens and light: [{ label, still }] (tools/native/sheets.py). */
    expressions: () => {
      const H0 = film.spots.headAwake, HS = film.spots.headAsleep, T = film.spots.talk, out = [];
      const lionCam = (h, dy = -0.35) => ({ at: [h[0] + 0.35, h[1] + dy, h[2]], yaw: 16, pitch: 24, dist: 11.5, band: 0.6 });
      const LP = { sleep: { sleep: 1 }, snore: { sleep: 1, bubble: 0.9 }, waking: { sleep: 0.45, headYaw: 12, headPitch: 9 }, grumpy: { headYaw: 12, headPitch: 9 }, yawn: { headYaw: 4, headPitch: -14 },
        sly: { headYaw: 20, headPitch: 12 }, look: { headYaw: 22, headPitch: 14 }, amused: { headYaw: 22, headPitch: 12, headRoll: -5 }, laugh: { headYaw: 8, headPitch: -12, lift: 0.07 }, kind: { headYaw: 20, headPitch: 12, legFar: 16 },
        sad: { headYaw: 4, headPitch: 20, sleep: 0.2 }, roar: { headYaw: 10, headPitch: -16 }, strain: { headYaw: 4, headPitch: 10, headRoll: 7 }, cheer: { headYaw: 14, headPitch: 6 } };
      const LN = { sleep: 'asleep', snore: 'snoring, the nose bubble', waking: 'waking: one eye', grumpy: 'grumpy', yawn: 'yawning', sly: 'sly ("한입에 꿀꺽")', look: 'looking down at her', amused: 'amused ("네가?")', laugh: 'belly laugh', kind: 'kind ("가 보렴")', sad: 'sad, in the net', roar: 'the sad roar ("어흥")', strain: 'struggling', cheer: 'cheerful ("꽉 잡아!")' };
      for (const f of Object.keys(LION_FACES)) {
        const asleep = (LP[f].sleep ?? 0) > 0.9, open = f === 'yawn' || f === 'laugh';
        out.push({ label: `lion: ${f}`, note: LN[f], still: { lion: { face: f, open, pose: LP[f] }, mouse: { visible: false }, sets: { grass: 0 }, cam: lionCam(asleep ? HS : H0, asleep ? -0.1 : -0.45) } });
      }
      const mouseCam = { at: [T[0] - 0.05, T[1] + 0.74, T[2]], yaw: -6, pitch: 22, dist: 4.4, band: 0.7 };
      const MP = { happy: { headPitch: -6 }, curious: { headPitch: -20, headRoll: 12, armR: [34, 10] }, startled: { ear: 16, tailUp: 30, lean: -6, armL: [40, -20], armR: [40, -20], headPitch: -14, y: 0.08 },
        scared: { lean: -2, armL: [70, 40], armR: [70, 40], headPitch: -22, ear: -22, shake: [0.012, 0.006] }, plead: { lean: -4, armL: [12, 63], armR: [2, 63], headPitch: -24, headRoll: 8, ear: -20 },
        brave: { lean: -10, armL: [14, 2], armR: [100, 28], headPitch: -26, ear: 6 }, relieved: { headPitch: -14, armL: [12, 0], armR: [12, 0], ear: 8 }, joy: { armL: [150, -8], armR: [150, -8], headPitch: -12, tailUp: 20, y: 0.04 },
        run: { lean: 20, step: 0.9, armL: [45, 0], armR: [-45, 0], tailUp: 22, ear: -10, headYaw: -30 } };
      const MN = { happy: 'happy', curious: 'curious ("이건 뭐지?")', startled: 'startled', scared: 'scared, trembling', plead: 'pleading, paws together', brave: 'brave ("이빨이 튼튼")', relieved: 'relieved', joy: 'joy ("와아!")', run: 'running' };
      for (const f of Object.keys(MOUSE_FACES)) {
        const open = ['scared', 'brave', 'joy', 'run'].includes(f);
        out.push({ label: `mouse: ${f}${open ? ' (talking)' : ''}`, note: MN[f], still: { lion: { face: 'look', pose: { headYaw: 22, headPitch: 14 } }, mouse: { face: f, open, yaw: f === 'run' ? 62 : -24, pose: MP[f] }, sets: { grass: 0 }, cam: mouseCam } });
      }
      return out;
    },
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
