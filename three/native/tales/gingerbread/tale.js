// 진저브레드맨 (the gingerbread man): a native pop-up tale. Built in code, no generated images.
//
// PAPER SPEC
// BRIEF     Christmas Eve, snow falling. Granny and grandpa bake a gingerbread child; he jumps out of the oven and runs,
//           and the line of chasers grows (granny, grandpa, two threshers, two mowers, a cow, a pig) until the fox at
//           the forest edge is faster. A picture book for small children on an iPad, played straight through (no taps):
//           brisk, funny, warm; the end is soft (the bites are three replacement cards, nothing more). Voice, script
//           and who they are come from 톡톡 동화극장 (its recordings, word for word; its designs as the brief, never its
//           art). Must not: felt or plush, a pale sticker rim, teaching, taps, smoke from anything cold.
// SUBJECT   A chase down one long snowy road: the camera tracks along it. First look: the cottage under snow, its
//           windows; then the warm kitchen and the cookie on the tray (the one warm brown in a white world).
// STOCK     Smooth cardstock everywhere, lion_mouse's quiet sheet (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, a
//           tile of 1.3 units), the print tooth at 30 %, setPrintScale(1.5). Cast on thin card (0.045-0.07).
// PALETTE   snow #eef0f3 / #fbfcfd / shade #c5c9dc, the road #e2dcd2; pines #3f6a55 #2c4f40 with snow caps; plaster
//           #f0dcc0 and timber #7a4e34, roof red #a8463a under snow; barn red #b24a3a; hay #e2bf5a; iron #4a4a52 and
//           the oven's fire #f08a3a; the cast carries the colour: cookie #c47a3c with icing #fff8ee and candy buttons,
//           granny lilac, grandpa green, threshers brown and blue, mowers red and teal, cow white and black, pink pig,
//           orange fox. Shadow tint lilac-blue #6a6ab0 (snow).
// LIGHT     A warm low key #ffe6c8 from the upper left, a cool fill #dfe6f2 at ~0.3; lilac-blue shadows on the snow; the
//           evening (R11) blends to the kit's dusk mood with a lamp in the cottage (its windows glow).
// LENS      fov 26; the wides at pitch 30-40 from 30-46 units; mediums 22-30 deg at 11-18; closes at 6-10. The sharp
//           band on whoever speaks (check_lines: every speaker sharp and on screen).
// FORMAT    iPad landscape 1180x820 @2x; 60 steps a second on one clock; about 6.5 minutes.
// GROUND    A printed snow page: washes, grit, a trodden road band with ruts and prints from the cottage's side door to
//           the forest; the field's rows under the snow.
// LAYOUT    One long road west to east (x -36 to 52). Stations along it, set back behind it: the cottage (x -44), the
//           barn (x -20), the field (x -4), the paddock and haystack (x 14), the sty (x 31), the oak at the forest edge
//           (x 49.5). Pines close the back; drifts line the road. The kitchen is the cottage's own inside.
// MAP       R01 kitchen  (exterior wide, then inside: granny, grandpa, the table, the dough)
//           R02 decorate (inside: the cookie on the tray gets its mouth, eyes, buttons, shoes)
//           R03 oven     (inside: the oven, the door, he jumps out and runs out of the side door)
//           R04 yard     (road: the cottage's side door; granny and grandpa run after him)
//           R05 barn     (road: the threshers at the sheaves)      R06 field (road: the mowers in the stubble)
//           R07 cow      (road: the paddock)                       R08 pig   (road: the sty; the long line)
//           R09 fox      (road: the oak, the fox lying under it)   R10 caught (road: the fox runs, blocks, bites)
//           R11 evening  (road: the chasers arrive and pant; the camera sweeps home; the cottage at dusk, lit)
// CAST      buildPerson (granny, grandpa, two threshers, two mowers: one model with options), buildCookie (the
//           gingerbread man), buildBeast (cow, pig, fox: one quadruped). Replacement faces per emotion + an open mouth.
// MOTION    Sets rise on the kit's hinges at the opening. Runs are stride cycles on pivots (legs, arms, a bob, a lean),
//           heads turned toward the lens; the chasers trail at their own pace, the line grows; nothing scales or fades.
// LIFE      Snow falling outdoors (off inside the kitchen), the oven's glow.
// SOUND     Voice leads. Beds: breeze; music home / build / wolf; paper flaps on the rise; pats on landings.
// BANNED    felt, sticker rims, cold smoke, quizzes, counting, morals, taps.
import * as THREE from 'three';
import { createHarness } from 'papercraft/templates/popup-3d/harness.js';
import { setPrintScale } from 'papercraft/lib/paperkit-3d.js';
import { neutralTooth, paperSheet, normalMap as sheetNormal } from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createDirector } from '../../lib/director.js';
import { createStage } from '../../lib/stage.js';
import { filmCamera } from '../../lib/camera.js';
import { buildPerson, buildCookie, buildBeast, PERSON_FACES, COOKIE_FACES, BEAST_FACES } from './cast.js';
import { buildWorld, C } from './world.js';
import { STAGING, stageTale } from './staging.js';

const SPEAKERS = { man: '진저브레드맨', granny: '할머니', grandpa: '할아버지', thresha: '탈곡하는 사람', threshb: '탈곡하는 사람', mowa: '풀 베는 사람', mowb: '풀 베는 사람', cow: '소', pig: '돼지', fox: '여우' };
const D = await createDirector({ base: import.meta.url, staging: STAGING, speakers: SPEAKERS });

{ // the lens comes close: the print's tooth flattened to 30 % before the first print (as lion_mouse)
  const tc = neutralTooth(), g2 = tc.getContext('2d'), im = g2.getImageData(0, 0, tc.width, tc.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.round(128 + (d[i] - 128) * 0.3);
  g2.putImageData(im, 0, 0);
}
const BOUNDS = { x0: -66, x1: 66, z0: -34, z1: 22 };
const H = createHarness({
  bounds: BOUNDS, ground: C.snow, stock: '#f6f6f8',
  view: { yaw: 0, pitch: 36, dist: 44, fov: 26, target: [-40, 2, 2] },
  testView: { dist: 18, target: [-40, 2.4, 4] },
  light: { target: new THREE.Vector3(-30, 0, 2), key: '#ffe6c8', keyIntensity: 3.0, fill: '#dfe6f2', fillIntensity: 0.9, sky: '#f2f4fa', ground: '#b8bccc', shadowExtent: 30, distance: 90, leak: '#6a6ab0' },
  lens: { haze: '#dfe3ee', hazeStart: 40, hazeEnd: 120, hazeAmount: 0.24, focusBand: 0.36, ramp: 0.3, maxBlur: 14, saturation: 1.0, greenDesat: 0.1 },
  autoOpen: false, roam: true,
});
Object.assign(H.bounds, BOUNDS);
setPrintScale(1.5);
{
  const sheet = paperSheet({ size: 512, color: '#f6f6f8', seed: 4, fibres: 0.9, mottle: 0.02, grain: 0.018, tooth: 0.02, inclusions: 0.5 });
  H.paper.sheet.getContext('2d').drawImage(sheet, 0, 0);
  H.paper.normalMap.image.getContext('2d').drawImage(sheetNormal(sheet, 1.6), 0, 0);
  for (const t of [H.paper.map, H.paper.normalMap]) { t.repeat.set(1 / 1.3, 1 / 1.3); t.needsUpdate = true; }
  H.paper.unitsPerTile = 1.3;
}
const TEST = H.flags.TEST;
const stage = createStage(H);
const world = buildWorld(H, stage);

// the cast
const cast = {
  man: buildCookie(H),
  granny: buildPerson(H, { name: 'granny', coat: '#8f78b8', apron: '#f4ead8', hair: '#dcd8d2', style: 'bun', glasses: true, legs: '#6a5a74', shoes: '#5a3a2e', trim: '#f4ead8' }),
  grandpa: buildPerson(H, { name: 'grandpa', coat: '#5f8a5e', skirt: false, hair: '#eeeae2', style: 'bald', beard: true, legs: '#5a4a3e', shoes: '#4a3428', trim: '#efe2c8', s: 1.03 }),
  thresha: buildPerson(H, { name: 'thresha', coat: '#9a6a44', skirt: false, hair: '#4a3020', style: 'short', cap: '#c9473a', legs: '#4a4a5a', tool: 'flail', trim: '#e8d8b8' }),
  threshb: buildPerson(H, { name: 'threshb', coat: '#4f6a9a', skirt: false, hair: '#2e2018', style: 'short', cap: '#e2b84a', legs: '#5a4a3e', tool: 'flail', trim: '#e8d8b8', s: 0.97 }),
  mowa: buildPerson(H, { name: 'mowa', coat: '#b8473e', skirt: false, hair: '#6a4426', style: 'short', cap: '#3f6a8a', legs: '#4a4a5a', tool: 'scythe', scarf: '#f0d070', trim: '#f0e0c8' }),
  mowb: buildPerson(H, { name: 'mowb', coat: '#3f8a86', skirt: false, hair: '#3a2a1e', style: 'short', cap: '#a85a8a', legs: '#5a4a3e', tool: 'scythe', scarf: '#f4f0e8', trim: '#f0e0c8', s: 1.02 }),
  cow: buildBeast(H, 'cow'), pig: buildBeast(H, 'pig'), fox: buildBeast(H, 'fox'),
};
for (const a of Object.values(cast)) H.scene.add(a.group);

const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: 3.4, seed: 7, wind: [0.9, 0.3], box: { w: 10, d: 8, h: 4 } });
life.fallers({ count: 70, colors: ['#ffffff', '#f6f8fc', '#eef2f8'], cut: 'disc', size: [0.06, 0.11], fall: [0.4, 0.7], sway: 0.6, tumble: 0.6, wind: 0.35 });

const film = stageTale({ D, H, stage, cast, world, life });
const cam = filmCamera(film.shots, { base: film.base, cuts: film.cuts });
if (!TEST) H.setCameraController(cam);
film.attachCamera?.(cam);

let still = null;
D.attach(H, {
  update(t, dt) {
    if (still) film.update(still.t ?? 0, dt, still); else if (TEST) film.update(60, dt); else film.update(t, dt);
    life.update(dt, H.target);
  },
  restart() { life.reset(H.target); if (still || TEST) for (const hs of Object.values(stage.sets)) for (const h of hs) h.reset(1); },
  speakerPoint: film.speakerPoint,
  speakerGroup: film.speakerGroup,
  expose: {
    faces: { man: Object.keys(COOKIE_FACES), people: Object.keys(PERSON_FACES), beasts: Object.keys(BEAST_FACES) },
    /** Jump the film to time t. */
    seek(t) { still = null; cam.hold(null); window.__papercraft.restart(); return window.__papercraft.step(Math.max(1e-6, t), 60); },
    /** The film at time t with the lens held: { t, cam: { at, yaw, pitch, dist, band } }. */
    still(spec) { still = spec || null; cam.hold(spec && spec.cam ? spec.cam : null); window.__papercraft.restart(); return window.__papercraft.step(spec ? 0.4 : 1e-6, 60); },
    clips: () => { const f = (c) => `${c.a} x ${c.b} (${c.kind} ${c.depth})`; const o = {}; for (const [k, a] of Object.entries(cast)) o[k] = a.clips().map(f); return o; },
    continuity: () => cam.continuity(D.timeline.duration),
    shots: () => cam.shots.map((s) => ({ t: +s.t.toFixed(2), move: s.move, name: s.name || '' })),
    cardCount: () => { let n = 0; H.scene.traverse((o) => { if (o.isMesh && o.userData.card) n++; }); return n; },
  },
});
H.start();
await D.ready();
