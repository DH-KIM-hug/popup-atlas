// 개미와 베짱이 (the ant and the grasshopper): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     A meadow at insect scale through one year: summer, a shower, autumn, the first snow, a winter night in the
//           ants' store, spring. A picture book for small children on an iPad, played straight through (no taps): warm,
//           cosy, a little funny; the ants work, the grasshopper sings, and in the snow they share. Voice, script and
//           who they are come from 톡톡 동화극장 (its recordings, word for word; its ant and grasshopper designs as the
//           brief for who they are, never its art). Must not: felt or plush, a pale sticker rim, teaching, counting, taps.
// SUBJECT   The twist: one page re-dressed by the seasons (green, rain-grey, gold, white, green), and a barn that opens
//           like a pop-up book to show the warm store inside. First look: the line of ants with golden grains on the
//           pale trail, the green grasshopper asleep on his leaf.
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units), the print tooth at 30 %, printed at 1.5x: the lens comes within 4.6 units of an ant.
//           The cast on thin card (ants 0.022, grasshopper 0.03); printed cut edges 0.04 on the sets, 0.035 on the house.
// PALETTE   page #cfdc9c with washes #bfd18a #a9c172 #e1e8b8; trail #eadbb2; LEAD greens #7fae4a #5e8f3a #a3c766 and
//           clover #6aa04a; flowers cream #fbf3dc, pink #f4b6c2, lilac #b49ad6, yolk #f2c94c; the barn honey wood
//           #c98a4a / #9a6232 under a brick-red roof #c0563e; autumn #d9603c #e8923c #e8c04a, acorn #b8763a; snow
//           #f6f8fa shaded #cfdae6 #aebfd2. The cast carries the saturation: ants chestnut #9a4f2e, grasshopper #7fb446,
//           knitted wear red / mustard / sky / teal.
// LIGHT     Key warm white #ffe2bd from the upper left (lion_mouse's), fill 0.27 of it; the seasons as moods mixed on
//           the clock: day -> storm (grey-blue, dim) -> golden (autumn) -> snow (cool white) -> inside (warm, a lamp in
//           the store) -> day (spring).
// LENS      fov 26; the wide at pitch 40 from 44; mediums 20-30 deg at 9-14; closes 14-22 deg at 4.6-7.6; the ant's-eye
//           shots at 6-16 deg pitch, grass towering past the top edge. Sharp band ~0.34-0.6 on whoever speaks.
// FORMAT    iPad landscape 1180x820 @2x (the player's frame). 60 steps a second on one clock; R01-R10, about 330 s.
// GROUND    A printed green page with washes, grit and grass ticks in drifts; the ants' trail laid on it as a cut layer
//           of pale earth from the fallen wheat to the barn door; snow arrives as flat sheets that spread out.
// LAYOUT    Leading line: the trail, left to right, field to store. Landmarks: the barn (right, back of centre) and the
//           grasshopper's leaf (front left). Groups of grass, flowers and clover round the trail, tall rows behind.
// SETS      'home' (the barn + stones; stands throughout), 'meadow' (summer, folds for the snow, rises for spring),
//           'autumn' (bushes, acorns, maples; R05 only), 'winter' (drifts, bare stalks, snowy stones; R06-R09).
//           Scene -> set: R01-R04 meadow, R05 meadow + autumn, R06-R07 winter (at the barn door), R08-R09 inside the
//           barn (the front wall swung down), R10 meadow again.
// CAST      one ant model with options: the lead ant (who answers), five workers (`ants`, sizes and inks varied), the
//           baby ant (small, a big head); the grasshopper with his guitar; four friends (ladybug, snail, pillbug,
//           firefly). Replacement faces per expression, the mouth on the clip envelope; scarf, hat and jacket options.
// MOTION    Sets rise and fold on the kit's hinge springs in waves; the barn's door and front wall swing on hinges;
//           actors move on pivots; snow sheets spread (and shrink as it melts). One continuous camera path.
// LIFE      Petals and butterflies in summer, rain streaks, autumn leaves, snowflakes; the firefly's glow in the store.
// SOUND     Voice leads (톡톡 recordings). Beds: breeze, day birds, a gust in winter; music home / wolf (the storm) /
//           build (autumn), ducked under a voice; paper flaps on folds; knocks, a creak, scurries, pats.
// BANNED    look.md's tells + felt, sticker rims, steam from cold things, taps, counting, a moral.
// QA        stills across the film; one frame per line; check_lines; gpu_mem.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { actorKit, blob, D2, ribbon, pivot } from '../../lib/actor.js';
import { buildAnt, ANT_FACES } from './ant.js';
import { buildHopper, HOP_FACES } from './hopper.js';
import { buildGuest } from './guests.js';
import { buildWorld, C } from './world.js';
import { INK } from './ink.js';
import { STAGING, stageTale } from './staging.js';

const rad = (d) => d * Math.PI / 180;
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: { hop: '베짱이', ant: '개미', ants: '개미들', baby: '아기 개미' } });

{ // the print tooth flattened to 30 % before the first print (as lion_mouse: the lens comes close)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const H = createHarness({
  bounds: { x0: -40, x1: 40, z0: -34, z1: 22 }, ground: C.ground, stock: '#f8f1e2',
  view: { yaw: 0, pitch: 40, dist: 44, fov: 26, target: [-1.2, 1.0, 1.4] },
  testView: { dist: 12, target: [8.2, 1.2, -1.0] },
  light: { target: new THREE.Vector3(1, 0, 0), key: '#ffe2bd', keyIntensity: 3.0, fill: '#f4e2c8', fillIntensity: 0.82, sky: '#fff2dc', ground: '#a8b078', shadowExtent: 30, distance: 80, leak: '#7a6a2c' },
  lens: { haze: '#d8e0b8', hazeStart: 36, hazeEnd: 100, hazeAmount: 0.24, focusBand: 0.34, ramp: 0.3, maxBlur: 14, saturation: 0.98, greenDesat: 0.12 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, { x0: -40, x1: 40, z0: -34, z1: 22 });
setPrintScale(1.5);
{ // lion_mouse's quiet sheet: smooth matte card with a few fibres (the kit's default reads as plush this close)
  const sheet = paperSheet({ size: 512, color: '#f8f1e2', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;

const stage = createStage(H);
// the cast: one ant model with options; the grasshopper in a root that places him (his own group tips him to lie down)
const lead = buildAnt(H, { name: 'lead ant', size: 1.0, scarf: INK.red, hat: INK.mustard, jacket: INK.teal });
const workers = [
  { size: 0.94, body: '#a0553a', scarf: INK.mustard, hat: INK.red, jacket: INK.orange },
  { size: 0.97, body: '#93492a', scarf: INK.sky, hat: INK.cream, hatBand: INK.sky, jacket: INK.plum },
  { size: 0.91, body: '#a65a34', scarf: INK.plum, hat: INK.sky, jacket: INK.mustard },
  { size: 0.95, body: '#8f4628', scarf: INK.teal, hat: INK.orange, jacket: INK.red },
  { size: 0.92, body: '#9c5232', scarf: INK.orange, hat: INK.teal, jacket: INK.sky },
].map((o, i) => buildAnt(H, { name: `ant ${i + 1}`, ...o }));
const baby = buildAnt(H, { name: 'baby ant', baby: true, size: 0.9, body: '#b0623c', face: '#d28a5a', scarf: '#f2a0b0', hat: INK.sky });
const crew = new THREE.Group(); crew.name = 'ants'; for (const a of [lead, ...workers, baby]) crew.add(a.group); H.scene.add(crew);
const hop = buildHopper(H);
const hopRoot = new THREE.Group(); hopRoot.name = 'grasshopper'; hopRoot.add(hop.group); H.scene.add(hopRoot);
const guests = ['ladybug', 'snail', 'pillbug', 'firefly'].map((k) => { const g = buildGuest(H, k); H.scene.add(g.group); return g; });
const world = buildWorld(H, stage);
// the grasshopper's props: a soup bowl at his mouth (R08) and a grain overhead (R10)
{
  const K = actorKit(H, { T: 0.025, ppu: 240, edge: 0.008, edgeColor: '#e8d0b0', depth: 0.3 });
  const bowlP = pivot(hop.tilt, 0, 1.0 - 0.42, 0.32, 'hop bowl');
  K.card(K.piece((c, ink) => { c.fillStyle = ink('#e8a04a'); blob(c, [[-0.2, 0.16], [0.2, 0.16], [0.16, 0.05], [0.08, 0.0], [-0.08, 0.0], [-0.16, 0.05]]); c.fillStyle = ink('#f6d79a', 'print'); D2.rect(c, -0.19, 0.12, 0.38, 0.03, 0.01); c.fillStyle = ink('#c04a3a', 'print'); for (const x of [-0.1, 0, 0.1]) D2.ell(c, x, 0.07, 0.02, 0.02); }, 0.44, 0.2, 'soup bowl', { layer: { depth: 0.6 } }), { parent: bowlP, name: 'soup bowl' });
  const grainP = pivot(hop.tilt, 0, 1.78 - 0.42, 0.06, 'hop grain');
  K.card(K.piece((c, ink) => { c.fillStyle = ink(INK.mustard); D2.ell(c, 0, 0.2, 0.26, 0.2); c.fillStyle = ink('#f3d27a'); D2.ell(c, -0.07, 0.24, 0.12, 0.08); }, 0.56, 0.44, 'big grain', { layer: { depth: 0.6 } }), { parent: grainP, name: 'big grain' });
  world.props.bowl = bowlP; world.props.grain = grainP; bowlP.visible = false; grainP.visible = false;
}
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 1, seed: 17, wind: [0.9, 0.3], box: { w: 34, d: 28, h: 9 } });
life.kinds = {
  petals: life.fallers({ count: 14, colors: [C.petal, C.pink, C.lilac], cut: 'petal', size: [0.1, 0.16], fall: [0.25, 0.5], sway: 0.6, wind: 0.6 }),
  rain: life.fallers({ count: 520, colors: ['#e4eef8', '#d2e2f0', '#f0f4fa'], cut: [[-0.012, -0.5], [0.012, -0.5], [0.012, 0.5], [-0.012, 0.5]], size: [0.2, 0.34], fall: [6, 8], streak: true, sway: 0, wind: 0.25, land: 0.1 }),
  leaves: life.fallers({ count: 46, colors: [C.autumnR, C.autumnO, C.autumnY], cut: 'leaf', size: [0.16, 0.26], fall: [0.4, 0.8], sway: 0.7, wind: 1.0 }),
  snow: life.fallers({ count: 200, colors: ['#ffffff', '#eef4fb'], cut: 'flake', size: [0.07, 0.12], fall: [0.35, 0.6], sway: 0.5, wind: 0.4, land: 5 }),
  butterflies: life.flyers({ count: 5, colors: [C.yellow, C.petal, '#f4a0b4', C.lilac], size: 0.24, roam: 1.6, height: [0.9, 2.4], anchors: [[-4.8, 6.5], [-8, 6.5], [1.5, 6.4], [-2.5, -1.5], [-1, 8.5]] }),
};
life.motes({ count: 16, colors: ['#fff6da', '#f6f0c0'], size: [0.02, 0.035], height: [0.3, 2.0], speed: [0.1, 0.3], near: 3 });

const film = stageTale({ D, H, stage, hop, hopRoot, lead, workers, baby, crew, guests, world, life });
const cam = filmCamera(film.shots, { base: film.base });
if (!TEST) H.setCameraController(cam);

let still = null;
const openAll = () => { for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); };
D.attach(H, {
  update(t, dt) {
    if (TEST) { lead.group.position.set(7.9, 0.05, -0.6); lead.setFace('happy'); hopRoot.position.set(9.2, 0.05, -0.4); hopRoot.rotation.y = rad(-40); hop.setFace('sing'); hop.pose({ guitar: true, strum: 0.5 }); }
    else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (TEST) openAll(); },
  speakerPoint: film.speakerPoint,
  speakerGroup: (who) => (who === 'hop' ? hopRoot : crew),
  expose: {
    faces: { ant: Object.keys(ANT_FACES), hop: Object.keys(HOP_FACES) },
    spots: film.spots,
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; return { hop: hop.clips().map(f), lead: lead.clips().map(f) }; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
if (TEST) openAll();
await D.ready();
