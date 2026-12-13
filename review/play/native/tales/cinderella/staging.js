// 신데렐라 / staging: where everyone stands, walks and looks, what the props and the sets do, the light and the lens,
// at every moment, as pure functions of the tale time (every time from the timeline: a re-timed line moves its action).
//
//   R01 재투성이      house, kitchen: Cinderella sweeps by the hearth; the stepmother and sisters come in, point, tease
//   R02 무도회 편지    house, parlour: the letter flutters in; the sisters hop; Cinderella braids, the bow pops on;
//                    the sisters go out by the front door
//   R03 혼자 남은 밤   house, kitchen at night: she cries by the hearth; light, the fairy godmother floats down
//   R04 커다란 호박    garden at night: they walk out; she rolls the pumpkin in; the wand: a golden coach
//   R05 생쥐 여섯 마리  garden: the trap, the mice run out and are white horses, lined up; coachman and footman
//   R06 은빛 드레스    garden: the gown; the warning; she gets in; the coach rolls away toward the palace
//   R07 첫째 밤       palace, ballroom: she comes in; the prince crosses to her; they dance; the orange; the clock: home
//   R08 둘째 밤       ballroom: they dance; the clock strikes twelve; she runs; he calls after her
//   R09 궁전 계단      palace front: down the stairs, the slipper drops; the coach is a pumpkin again; he picks it up
//   R10 유리 구두      house, parlour by day: the prince comes in; the sisters try; she tries: it fits; the other one
//   R11 함께 웃어요    parlour: the godmother again, the gown; the sisters say sorry; a hug; everyone laughs
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { HX, GX, PX, SX, WALL_Z, BALL_Z, STEP, stairY } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02_letter: 3.6, R03_alone: 3.4, R04_pumpkin: 5.0, R05_mice: 2.6, R06_gown: 2.6, R07_night1: 5.2, R08_night2: 3.2, R09_stairs: 4.4, R10_slipper: 5.2, R11_forgive: 2.8 },
  pads: { 'R01_cinders:2': { post: 0.6 }, 'R02_letter:1': { post: 0.4 }, 'R02_letter:7': { post: 0.5 }, 'R02_letter:9': { post: 1.0 }, 'R03_alone:4': { post: 0.5 },
    'R04_pumpkin:3': { post: 0.6 }, 'R04_pumpkin:4': { post: 0.8 }, 'R05_mice:3': { post: 0.6 }, 'R05_mice:4': { post: 0.6 }, 'R06_gown:3': { post: 0.5 }, 'R06_gown:8': { post: 0.6 }, 'R06_gown:9': { post: 0.8 },
    'R07_night1:3': { post: 0.6 }, 'R07_night1:5': { post: 0.8 }, 'R07_night1:9': { post: 0.8 }, 'R08_night2:4': { post: 0.5 }, 'R08_night2:6': { post: 0.6 }, 'R09_stairs:2': { post: 0.6 }, 'R09_stairs:3': { post: 0.5 },
    'R10_slipper:2': { post: 0.8 }, 'R10_slipper:9': { post: 0.6 }, 'R11_forgive:2': { post: 0.5 }, 'R11_forgive:5': { post: 0.4 } },
  tail: 4.0,
};
export const SPEAKERS = { cind: '신데렐라', fairy: '요정 대모', prince: '왕자님', sisa: '큰언니', sisb: '작은언니', step: '새엄마' };

export function stageTale({ D, H, stage, cast, props, world }) {
  const tl = D.timeline, L = (id) => D.L(id), t0 = (id, off = 0) => L(id).t0 + off, t1 = (id, off = 0) => L(id).t1 + off, at = D.at, S = (k) => tl.byId[k], END = tl.duration;
  const who = Object.keys(cast);
  const HEAD = { cind: 2.25, sisa: 2.45, sisb: 2.33, step: 2.66, fairy: 2.08, prince: 2.55, coachman: 1.95, footman: 1.95 };

  // ---- per character: keys of place (jump) and walks, visibility, faces, looks, actions -------------------------------
  const TR = {}; for (const w of who) TR[w] = { keys: [], vis: [[-1, false]], face: [[-1, 'calm']], look: [[-1, null]], acts: [] };
  const jump = (w, t, x, z, yaw) => TR[w].keys.push({ t, x, z, yaw });
  const walk = (w, ts, te, x, z, yaw) => TR[w].keys.push({ ts, t: te, x, z, yaw });
  const show = (w, t, v = true) => TR[w].vis.push([t, v]);
  const face = (w, t, f) => TR[w].face.push([t, f]);
  const look = (w, t, l) => TR[w].look.push([t, l]);
  const act = (w, a, b, kind, o = {}) => TR[w].acts.push({ a, b, kind, ...o });
  const enter = (w, t, x, z, yaw) => { jump(w, t, x, z, yaw); show(w, t); };

  const SC = {}; for (const s of tl.scenes) SC[s.key] = s;
  const K = { kx: HX - 6, px: HX + 6 };   // kitchen and parlour centres

  // R01 kitchen ---------------------------------------------------------------------------------------------------------
  const r1 = SC.R01_cinders;
  enter('cind', 0, K.kx - 1.6, -2.2, 18); look('cind', 0, 'rags'); face('cind', 0, 'calm');
  act('cind', 0.4, t1('R01_cinders:1'), 'sweep');
  for (const [w, x, z, yaw, tx, tz, ty] of [['step', HX + 2.2, -3.6, -90, K.kx + 3.4, -2.0, -62], ['sisa', HX + 3.6, -2.6, -90, K.kx + 4.6, -3.2, -50], ['sisb', HX + 2.0, -4.6, -90, K.kx + 1.9, -3.9, -30]]) {
    enter(w, 0, x, z, yaw); walk(w, t0('R01_cinders:2', 0.2), t0('R01_cinders:2', 3.2 + (w === 'step' ? 0 : 0.4)), tx, tz, ty);
  }
  face('step', 0, 'snooty'); face('sisa', 0, 'snooty'); face('sisb', 0, 'snooty');
  face('cind', t0('R01_cinders:3'), 'worried');
  act('step', t0('R01_cinders:4', -0.2), t1('R01_cinders:4', 0.4), 'point'); face('step', t0('R01_cinders:4', -0.2), 'cross'); face('step', t1('R01_cinders:4', 0.5), 'snooty');
  act('cind', t0('R01_cinders:5'), t1('R01_cinders:5'), 'sweep'); face('cind', t0('R01_cinders:5'), 'calm');
  const r16 = L('R01_cinders:6');
  act('sisa', r16.segs[0].t0, r16.segs[0].t1 + 0.2, 'hop', { n: 2 }); act('sisb', r16.segs[1].t0, r16.segs[1].t1 + 0.2, 'hop', { n: 2 });
  face('sisa', r16.t0 - 0.2, 'joy'); face('sisb', r16.t0 - 0.2, 'joy'); face('cind', r16.t0, 'sad');
  face('sisa', r16.t1 + 0.6, 'snooty'); face('sisb', r16.t1 + 0.6, 'snooty');
  face('cind', t0('R01_cinders:7'), 'calm');

  // R02 parlour ---------------------------------------------------------------------------------------------------------
  const r2 = SC.R02_letter;
  for (const w of ['step', 'sisa', 'sisb', 'cind']) show(w, r2.tIn + 0.4, false);
  enter('sisa', r2.tIn + 1.2, K.px - 1.8, -1.6, 10); enter('sisb', r2.tIn + 1.2, K.px + 1.0, -2.2, -10); enter('cind', r2.tIn + 1.2, HX + 1.4, -3.0, 30);
  face('sisa', r2.tIn, 'calm'); face('sisb', r2.tIn, 'calm'); face('cind', r2.tIn, 'calm');
  face('sisa', t0('R02_letter:2'), 'wow'); face('sisb', t0('R02_letter:2'), 'wow');
  act('sisa', t0('R02_letter:3', 0.6), t1('R02_letter:3'), 'hop', { n: 3 }); act('sisb', t0('R02_letter:3', 0.8), t1('R02_letter:3', 0.2), 'hop', { n: 3 });
  face('sisa', t0('R02_letter:3'), 'joy'); face('sisb', t0('R02_letter:3'), 'joy');
  face('sisa', t0('R02_letter:4'), 'snooty'); face('sisb', t0('R02_letter:4'), 'smile');
  act('sisa', t0('R02_letter:5'), t1('R02_letter:5'), 'point');
  walk('sisa', t0('R02_letter:6', 0.0), t0('R02_letter:6', 1.8), HX + 3.2, -1.0, 10);
  walk('cind', t0('R02_letter:7', 0.0), t0('R02_letter:7', 1.6), HX + 2.4, -2.1, 35); face('cind', t0('R02_letter:6'), 'smile');
  act('cind', t0('R02_letter:7', 1.4), t1('R02_letter:7'), 'braid');
  const tBow = at('R02_letter:7', 0, 3.9);
  face('sisa', t0('R02_letter:7'), 'calm'); face('sisa', t0('R02_letter:8', -0.3), 'joy'); act('sisa', t0('R02_letter:8'), t1('R02_letter:8'), 'hop', { n: 2 });
  face('cind', t0('R02_letter:8'), 'smile');
  walk('sisa', t0('R02_letter:9', 0.4), t1('R02_letter:9', 1.0), HX + 11.3, -2.2, 90); walk('sisb', t0('R02_letter:9', 0.6), t1('R02_letter:9', 1.0), HX + 11.3, -3.3, 90);
  face('sisb', t0('R02_letter:9'), 'joy'); face('sisa', t0('R02_letter:9'), 'joy');
  show('sisa', t1('R02_letter:9', 1.0), false); show('sisb', t1('R02_letter:9', 1.0), false);
  face('cind', t0('R02_letter:9', 1.0), 'sad');

  // R03 kitchen at night ------------------------------------------------------------------------------------------------
  const r3 = SC.R03_alone;
  show('cind', r3.tIn + 0.3, false); enter('cind', r3.tIn + 1.0, K.kx - 0.4, -2.0, 12); face('cind', r3.tIn, 'sad');
  face('cind', t0('R03_alone:2'), 'cry'); act('cind', t0('R03_alone:2'), t1('R03_alone:3'), 'sob');
  face('cind', t0('R03_alone:3'), 'sad');
  const tFairy = at('R03_alone:4', 0, 3.6);
  enter('fairy', tFairy - 1.6, K.kx + 3.6, -0.8, -40); face('fairy', 0, 'kind'); act('fairy', tFairy - 1.6, tFairy, 'descend');
  face('cind', at('R03_alone:4', 0, 1.0), 'wow');
  face('cind', t1('R03_alone:6', 0.1), 'joy'); act('cind', t1('R03_alone:6', 0.1), t1('R03_alone:6', 1.3), 'hop', { n: 1 });
  act('fairy', t0('R03_alone:6'), t1('R03_alone:6'), 'reach');

  // R04 garden ----------------------------------------------------------------------------------------------------------
  const r4 = SC.R04_pumpkin;
  show('cind', r4.tIn + 0.4, false); show('fairy', r4.tIn + 0.4, false);
  enter('cind', r4.tFirst - 0.6, GX - 12, 1.8, 90); enter('fairy', r4.tFirst - 0.6, GX - 13.5, 0.8, 90);
  walk('cind', t0('R04_pumpkin:1', 0.0), t0('R04_pumpkin:1', 3.6), GX - 3.4, 1.8, 35); walk('fairy', t0('R04_pumpkin:1', 0.2), t0('R04_pumpkin:1', 4.2), GX + 2.8, 1.5, -30);
  face('cind', r4.tIn, 'smile');
  act('fairy', t0('R04_pumpkin:2'), t1('R04_pumpkin:2'), 'point');
  walk('cind', t0('R04_pumpkin:2', 1.2), t0('R04_pumpkin:3', 0.0), GX - 6.8, -1.6, 150);
  const tRoll0 = t0('R04_pumpkin:3', 0.6), tRoll1 = t1('R04_pumpkin:3', 0.2);
  walk('cind', tRoll0, tRoll1, GX - 1.6, -0.3, 60); act('cind', tRoll0, tRoll1, 'push');
  walk('cind', tRoll1 + 0.1, tRoll1 + 1.2, GX - 2.6, 1.4, 30);
  act('fairy', t0('R04_pumpkin:4'), t1('R04_pumpkin:4', 0.4), 'wave');
  const tCoach = t0('R04_pumpkin:5', 0.1);
  face('cind', tCoach, 'wow'); face('cind', tCoach + 1.4, 'joy'); act('cind', t1('R04_pumpkin:5', 0.0), t1('R04_pumpkin:5', 1.4), 'hop', { n: 2 });

  // R05 the mice ----------------------------------------------------------------------------------------------------------
  walk('fairy', t0('R05_mice:1', 0.2), t0('R05_mice:1', 2.6), GX + 4.0, 3.4, 40);
  walk('cind', t0('R05_mice:1', 0.6), t0('R05_mice:1', 2.8), GX - 1.4, 2.6, 30); face('cind', t0('R05_mice:1'), 'smile');
  act('fairy', t0('R05_mice:3', 1.5), t1('R05_mice:3'), 'tap');
  const tMice = t1('R05_mice:3', -0.6), tHorse = t0('R05_mice:4', 1.9), tLine = t0('R05_mice:5', 0.2);
  face('cind', tHorse, 'wow'); face('cind', tHorse + 1.6, 'joy');
  act('fairy', t0('R05_mice:4', 1.2), t0('R05_mice:4', 2.4), 'wave');
  const tMen = t0('R05_mice:6', 0.3);
  enter('coachman', tMen, GX + 2.6, 0.6, 20); enter('footman', at('R05_mice:6', 0, 2.2), GX - 1.6, 0.8, -10);
  face('coachman', 0, 'smile'); face('footman', 0, 'smile');

  // R06 the gown ----------------------------------------------------------------------------------------------------------
  walk('fairy', t0('R06_gown:1', 0.3), t0('R06_gown:1', 2.6), GX + 1.6, 3.0, -50); walk('cind', t0('R06_gown:1', 0.3), t0('R06_gown:1', 2.4), GX - 1.8, 3.0, 40);
  act('fairy', t0('R06_gown:1', 2.0), t1('R06_gown:2'), 'point');
  act('fairy', t0('R06_gown:3'), t0('R06_gown:3', 2.0), 'wave');
  const tGown = t0('R06_gown:3', 3.0);
  act('cind', t0('R06_gown:3', 1.0), tGown + 0.5, 'spin'); look('cind', tGown, 'gown'); face('cind', t0('R06_gown:3'), 'wow'); face('cind', tGown + 0.4, 'joy');
  act('cind', t0('R06_gown:5'), t1('R06_gown:5'), 'hop', { n: 2 });
  face('fairy', t0('R06_gown:6'), 'worried'); act('fairy', t0('R06_gown:6'), t1('R06_gown:6'), 'point'); face('cind', t0('R06_gown:6'), 'calm');
  face('cind', t0('R06_gown:7'), 'smile'); face('fairy', t1('R06_gown:7'), 'kind');
  walk('cind', t0('R06_gown:8', 0.2), t1('R06_gown:8', 0.2), GX + 0.4, 0.2, 180);
  show('cind', t1('R06_gown:8', 0.4), false);
  show('coachman', t1('R06_gown:8', 0.4), false); show('footman', t1('R06_gown:8', 0.4), false);
  const tDrive0 = t0('R06_gown:9', 0.5), tDrive1 = t1('R06_gown:9', 0.8);
  act('fairy', tDrive0, tDrive1, 'wave');
  show('fairy', SC.R07_night1.tIn + 0.4, false);

  // R07 the ballroom ----------------------------------------------------------------------------------------------------
  const r7 = SC.R07_night1;
  enter('prince', r7.tIn + 1.0, PX + 7.6, -1.6, -40); look('prince', 0, 'main'); face('prince', 0, 'calm');
  enter('sisa', r7.tIn + 1.0, PX - 8.0, -3.2, 30); enter('sisb', r7.tIn + 1.0, PX - 6.2, -3.8, 20); face('sisa', r7.tIn, 'snooty'); face('sisb', r7.tIn, 'snooty');
  enter('cind', r7.tFirst - 0.4, PX - 13.5, 1.0, 90); look('cind', r7.tIn, 'gown'); face('cind', r7.tIn, 'smile');
  walk('cind', t0('R07_night1:1', 0.0), t1('R07_night1:1', 0.2), PX - 2.6, 0.6, 30);
  face('sisa', t0('R07_night1:2'), 'wow'); face('sisb', t0('R07_night1:2'), 'wow'); face('prince', t0('R07_night1:2'), 'wow');
  walk('prince', t0('R07_night1:3', 0.2), t1('R07_night1:3', 0.2), PX + 0.6, 0.4, -75); face('prince', t0('R07_night1:3'), 'smile');
  act('prince', t1('R07_night1:3', -0.8), t1('R07_night1:4', 0.3), 'offer');
  face('cind', t0('R07_night1:4'), 'joy');
  const DC = [PX - 1.0, 0.5], tDance0 = t0('R07_night1:5', -0.2), tDance1 = t1('R07_night1:5', 0.6);
  act('cind', tDance0, tDance1, 'dance', { c: DC, phase: Math.PI }); act('prince', tDance0, tDance1, 'dance', { c: DC, phase: 0 });
  face('sisa', t0('R07_night1:5'), 'smile'); face('sisb', t0('R07_night1:5'), 'smile');
  walk('cind', t0('R07_night1:6', 0.0), t0('R07_night1:6', 2.2), PX - 4.8, -2.4, -120);
  act('cind', t0('R07_night1:6', 2.0), t1('R07_night1:6', 0.4), 'give');
  face('sisb', t0('R07_night1:7', -0.3), 'joy'); face('sisa', t0('R07_night1:7', -0.3), 'joy');
  face('sisa', t0('R07_night1:8'), 'smile'); face('sisb', t0('R07_night1:8'), 'smile'); face('cind', t0('R07_night1:8'), 'kind');
  face('cind', t0('R07_night1:9', 0.3), 'worried');
  walk('cind', t0('R07_night1:9', 2.6), t1('R07_night1:9', 0.8), PX - 13.5, 1.6, -90);
  show('cind', t1('R07_night1:9', 0.8), false);
  face('prince', t0('R07_night1:9', 2.6), 'worried');

  // R08 the second night ------------------------------------------------------------------------------------------------
  const r8 = SC.R08_night2;
  show('sisa', r8.tIn + 0.4, false); show('sisb', r8.tIn + 0.4, false);
  enter('cind', r8.tIn + 1.0, PX - 2.4, 0.6, 30); face('cind', r8.tIn, 'joy'); face('prince', r8.tIn, 'smile');
  jump('prince', r8.tIn + 1.0, PX + 0.4, 0.4, -75);
  const tD2a = r8.tIn + 1.6, tD2b = t1('R08_night2:3', 0.4);
  act('cind', tD2a, tD2b, 'dance', { c: DC, phase: Math.PI }); act('prince', tD2a, tD2b, 'dance', { c: DC, phase: 0 });
  const tBell = at('R08_night2:4', 0, 2.2);
  face('cind', t0('R08_night2:5', -0.3), 'wow'); face('prince', t0('R08_night2:5'), 'wow');
  const tRun0 = t0('R08_night2:6', 0.6), tRun1 = t1('R08_night2:6', 0.4);
  walk('cind', tRun0, tRun1, PX - 13.6, 2.0, -90); act('cind', tRun0, tRun1, 'run'); show('cind', tRun1, false);
  face('prince', t0('R08_night2:7'), 'worried'); act('prince', t0('R08_night2:7', 0.5), t1('R08_night2:8', 0.6), 'call');
  walk('prince', t0('R08_night2:7', 0.4), t1('R08_night2:7', 0.2), PX - 4.6, 1.0, -80);

  // R09 the stairs ------------------------------------------------------------------------------------------------------
  const r9 = SC.R09_stairs, zTop = STEP.z0 - STEP.n * STEP.run - 0.6;
  show('prince', r9.tIn + 0.3, false);
  enter('cind', r9.tFirst - 0.8, SX + 0.4, zTop, 175); act('cind', r9.tFirst - 0.8, t1('R09_stairs:2'), 'run'); face('cind', r9.tIn, 'worried');
  walk('cind', t0('R09_stairs:1', 0.4), t1('R09_stairs:2', -0.2), SX - 1.0, STEP.z0 + 1.6, 200);
  const tDrop = at('R09_stairs:2', 0, 3.1);
  walk('cind', t1('R09_stairs:2', 0.0), t0('R09_stairs:3', 1.4), SX - 5.0, 4.8, -110);
  const tPoof = at('R09_stairs:3', 0, 2.3);
  look('cind', tPoof, 'rags'); face('cind', tPoof, 'wow'); face('cind', tPoof + 1.2, 'sad');
  walk('cind', t0('R09_stairs:4', 0.3), t1('R09_stairs:4', 0.3), SX - 11.6, 6.2, -100); show('cind', t1('R09_stairs:4', 0.3), false);
  enter('prince', t0('R09_stairs:1', 0.2), SX + 0.6, zTop - 0.1, 180); face('prince', t0('R09_stairs:1'), 'worried');
  walk('prince', t0('R09_stairs:1', 1.2), t1('R09_stairs:2', 1.0), SX + 0.4, -2.0, 180);
  const slipZ = -1.3;
  walk('prince', t0('R09_stairs:5', 0.0), t0('R09_stairs:5', 1.6), SX - 0.2, slipZ - 0.6, 165);
  const tPick = t0('R09_stairs:5', 2.2);
  act('prince', tPick - 0.6, tPick + 0.6, 'stoop');
  face('prince', t0('R09_stairs:6'), 'kind'); face('prince', t0('R09_stairs:7'), 'cross');

  // R10 the slipper -----------------------------------------------------------------------------------------------------
  const r10 = SC.R10_slipper;
  show('prince', r10.tIn + 0.4, false);
  enter('sisa', r10.tIn + 1.2, HX + 3.4, -1.8, 20); enter('sisb', r10.tIn + 1.2, HX + 5.4, -2.6, 10); enter('cind', r10.tIn + 1.2, HX + 1.2, -3.4, 35);
  enter('step', r10.tIn + 1.2, HX + 7.6, -3.4, -20); face('step', r10.tIn, 'snooty');
  look('cind', r10.tIn, 'rags'); face('cind', r10.tIn, 'calm'); face('sisa', r10.tIn, 'calm'); face('sisb', r10.tIn, 'calm');
  const tKnock = at('R10_slipper:2', 0, 0.2);
  enter('prince', tKnock + 0.8, HX + 11.3, -2.8, -90); look('prince', 0, 'main');
  walk('prince', tKnock + 1.0, t1('R10_slipper:2', 0.8), HX + 8.8, -0.8, -80); face('prince', tKnock, 'smile');
  face('sisa', t0('R10_slipper:3'), 'snooty'); face('sisb', t0('R10_slipper:3'), 'snooty');
  walk('sisa', t0('R10_slipper:3', 0.6), t1('R10_slipper:3', 0.2), HX + 7.0, -0.5, 70);
  act('sisa', t0('R10_slipper:4'), t1('R10_slipper:6', -1.2), 'foot');
  walk('sisa', t1('R10_slipper:4', 0.1), t1('R10_slipper:4', 1.4), HX + 3.4, -1.8, 30);
  walk('sisb', t0('R10_slipper:5', -0.6), t0('R10_slipper:5', 0.9), HX + 7.0, -0.5, 70); act('sisb', t0('R10_slipper:5', 0.4), t1('R10_slipper:6'), 'foot');
  face('sisa', t0('R10_slipper:6'), 'cross'); face('sisb', t0('R10_slipper:6'), 'cross');
  walk('sisb', t1('R10_slipper:6', 0.1), t1('R10_slipper:6', 1.2), HX + 5.4, -2.6, 20);
  act('prince', t0('R10_slipper:4'), t1('R10_slipper:6'), 'stoop');
  walk('cind', t0('R10_slipper:7', -0.8), t0('R10_slipper:7', 0.9), HX + 7.0, -0.5, 70); face('cind', t0('R10_slipper:7', -0.8), 'worried');
  face('sisa', t0('R10_slipper:8'), 'snooty'); face('sisb', t0('R10_slipper:8'), 'snooty'); face('prince', t0('R10_slipper:8', 2.4), 'smile');
  act('prince', t0('R10_slipper:8', 2.6), t0('R10_slipper:8', 3.6), 'nod');
  const tKneel = t0('R10_slipper:9', 0.2), tFit = at('R10_slipper:9', 0, 3.4);
  act('prince', tKneel, t1('R10_slipper:10', 0.4), 'kneel'); act('cind', tFit - 0.9, t1('R10_slipper:10', 0.2), 'foot');
  face('cind', tFit, 'joy'); face('sisa', tFit + 0.4, 'wow'); face('sisb', tFit + 0.4, 'wow'); face('prince', tFit, 'joy'); face('step', tFit + 0.4, 'wow');
  act('cind', t0('R10_slipper:11', 0.6), t1('R10_slipper:11', 0.8), 'show');
  face('cind', t0('R10_slipper:11'), 'smile');

  // R11 forgive ---------------------------------------------------------------------------------------------------------
  const r11 = SC.R11_forgive;
  const tF2 = t0('R11_forgive:1', 1.6);
  enter('fairy', tF2 - 1.4, HX + 1.4, -0.6, 30); act('fairy', tF2 - 1.4, tF2, 'descend'); face('fairy', r11.tIn, 'kind');
  face('cind', t0('R11_forgive:1', 1.0), 'wow'); face('prince', t0('R11_forgive:1', 1.0), 'wow'); face('sisa', t0('R11_forgive:1', 1.0), 'wow'); face('sisb', t0('R11_forgive:1', 1.0), 'wow');
  act('fairy', t0('R11_forgive:2', 0.0), t0('R11_forgive:2', 1.8), 'wave');
  const tGown2 = t0('R11_forgive:2', 1.7);
  act('cind', t0('R11_forgive:2', 0.6), tGown2 + 0.5, 'spin'); look('cind', tGown2, 'gown'); face('cind', tGown2 + 0.3, 'joy');
  face('prince', tGown2 + 0.3, 'smile');
  face('sisa', t0('R11_forgive:3'), 'sorry'); face('sisb', t0('R11_forgive:3'), 'sorry'); face('step', t0('R11_forgive:3'), 'sorry');
  walk('sisa', t0('R11_forgive:3', 0.4), t1('R11_forgive:3', 0.0), HX + 2.9, -0.9, 60); walk('sisb', t0('R11_forgive:3', 0.6), t1('R11_forgive:3', 0.2), HX + 4.3, -1.3, 45);
  walk('cind', t0('R11_forgive:3', 0.2), t1('R11_forgive:3', 0.0), HX + 5.9, -0.3, -70);
  face('sisb', L('R11_forgive:4').segs[1].t0, 'cry');
  face('cind', t0('R11_forgive:5'), 'kind'); act('cind', t0('R11_forgive:5', 0.2), t1('R11_forgive:5', 0.4), 'hug');
  face('sisa', t0('R11_forgive:5', 1.0), 'smile'); face('sisb', t0('R11_forgive:5', 1.0), 'smile');
  face('cind', t0('R11_forgive:6'), 'kind');
  for (const w of ['cind', 'sisa', 'sisb', 'prince', 'fairy', 'step']) face(w, t0('R11_forgive:8', -0.2), 'joy');
  for (const w of ['sisa', 'sisb']) act(w, t0('R11_forgive:8', 0.0), t1('R11_forgive:8', 1.0), 'hop', { n: 2 });
  act('cind', t0('R11_forgive:8', 0.2), t1('R11_forgive:8', 1.2), 'hop', { n: 2 });

  // ---- tracks ---------------------------------------------------------------------------------------------------------
  for (const w of who) { const T = TR[w]; T.keys.sort((a, b) => a.t - b.t); T.visAt = steps(T.vis); T.faceAt = steps(T.face); T.lookAt = steps(T.look); }
  const placeAt = (w, t) => {
    const ks = TR[w].keys; if (!ks.length) return { x: 0, z: 0, yaw: 0, walking: 0, phase: 0 };
    let i = 0; while (i + 1 < ks.length && ks[i + 1].t <= t) i++;
    if (ks[0].t > t) i = 0;
    const cur = ks[i], prevPos = (j) => (j >= 0 ? ks[j] : ks[0]);
    const nx = ks[i + 1];
    if (nx && nx.ts !== undefined && t >= nx.ts && t < nx.t) {
      const a = cur, dur = nx.t - nx.ts, u = clamp((t - nx.ts) / dur), e = u < 0.12 ? u * u / 0.24 : u > 0.88 ? 1 - (1 - u) * (1 - u) / 0.24 : (u - 0.06) / 0.88;
      const dx = nx.x - a.x, dz = nx.z - a.z, dist = Math.hypot(dx, dz), head = dist > 0.05 ? deg(Math.atan2(dx, dz)) : nx.yaw;
      const turnIn = clamp((t - nx.ts) / 0.35), turnOut = clamp((nx.t - t) / 0.35);
      let yaw = a.yaw + dAng(a.yaw, head) * turnIn; yaw = yaw + dAng(yaw, nx.yaw) * (1 - turnOut);
      return { x: lerp(a.x, nx.x, e), z: lerp(a.z, nx.z, e), yaw, walking: Math.min(turnIn, turnOut, 1) * (dist > 0.05 ? 1 : 0), phase: (t - nx.ts) * 2.2, speed: dist / dur };
    }
    let yaw = cur.yaw;
    return { x: cur.x, z: cur.z, yaw, walking: 0, phase: 0 };
  };
  const dAng = (a, b) => { let d = (b - a) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; return d; };

  // the stage height under a point (the palace stairs)
  const groundY = (x, z) => (Math.abs(x - SX) < STEP.w / 2 + 0.2 && z < STEP.z0 + 0.05 && z > STEP.z0 - STEP.n * STEP.run - 3 ? stairY(z) : 0);

  // ---- poses ------------------------------------------------------------------------------------------------------------
  const ACT_POSE = {
    sweep: (k, t) => ({ armL: [40 + 12 * Math.sin(t * 5), 6], armR: [52 + 12 * Math.sin(t * 5), -6], lean: 8, sway: 3 * Math.sin(t * 5), headPitch: 10 }),
    point: (k) => ({ armR: [70 * k, 18 * k], lean: -3 * k, headPitch: -4 * k }),
    hop: (k, t, a) => { const n = a.n || 1, u = clamp((t - a.a) / (a.b - a.a)), ph = (u * n) % 1; return { y: 0.32 * Math.sin(Math.PI * ph) * k, armL: [30 * k, 20 * k], armR: [30 * k, 20 * k] }; },
    braid: (k, t) => ({ armL: [95 * k + 8 * Math.sin(t * 6), -10 * k], armR: [95 * k + 8 * Math.sin(t * 6 + 1.4), -10 * k], headPitch: 18 * k, lean: 4 * k }),
    sob: (k, t) => ({ armL: [100 * k, -18 * k], armR: [100 * k, -18 * k], headPitch: 20 * k, lean: 6 * k, sway: 2 * Math.sin(t * 7) * k }),
    descend: (k, t, a) => { const u = clamp((t - a.a) / (a.b - a.a)); return { y: 4.5 * Math.pow(1 - u, 2), armL: [40, 30], armR: [60, 30] }; },
    reach: (k) => ({ armR: [55 * k, 10 * k], armL: [30 * k, 6 * k] }),
    wave: (k, t) => ({ armR: [120 * k + 30 * Math.sin(t * 9) * k, 10 * k], headPitch: -6 * k }),
    tap: (k, t) => ({ armR: [50 * k + 18 * Math.abs(Math.sin(t * 7)) * k, 6 * k], lean: 10 * k, headPitch: 14 * k }),
    push: (k, t) => ({ armL: [80 * k, -6 * k], armR: [80 * k, -6 * k], lean: 16 * k }),
    spin: (k) => ({ armL: [60 * k, 40 * k], armR: [60 * k, 40 * k], headPitch: -10 * k }),
    offer: (k) => ({ armR: [70 * k, 4 * k], lean: 8 * k, headPitch: 6 * k }),
    give: (k) => ({ armR: [70 * k, 0], lean: 6 * k }),
    run: (k, t) => ({ lean: 12 * k, armL: [50 * Math.sin(t * 11) * k, 10], armR: [-50 * Math.sin(t * 11) * k, 10] }),
    call: (k) => ({ armR: [80 * k, 24 * k], lean: 6 * k, headPitch: -4 * k }),
    stoop: (k) => ({ lean: 24 * k, armR: [60 * k, 0], headPitch: 16 * k }),
    nod: (k, t) => ({ headPitch: 14 * Math.sin(Math.PI * clamp(k)) }),
    kneel: (k) => ({ y: -0.42 * k, legR: 82 * k, legL: -60 * k, lean: 8 * k, armR: [62 * k, 0], headPitch: 8 * k }),
    foot: (k) => ({ lean: -6 * k, headPitch: 12 * k, armL: [20 * k, 30 * k], armR: [20 * k, 30 * k] }),
    show: (k) => ({ armR: [75 * k, -10 * k], headPitch: 4 * k }),
    hug: (k) => ({ armL: [80 * k, 40 * k], armR: [80 * k, 40 * k], lean: 6 * k }),
    dance: (k, t) => ({ armR: [70 * k, 30 * k], armL: [40 * k, 40 * k], sway: 5 * Math.sin(t * 3) * k }),
  };
  const merge = (A, B) => { const o = { ...A }; for (const [k, v] of Object.entries(B)) o[k] = Array.isArray(v) ? v : (o[k] ?? 0) + v; return o; };

  const memo = {};
  const stateAt = (w, t) => { const m = memo[w]; if (m && m.t === t) return m.s; const s = stateAt0(w, t); memo[w] = { t, s }; return s; };
  const stateAt0 = (w, t) => {
    const T = TR[w], vis = T.visAt(t);
    const pl = placeAt(w, t); let x = pl.x, z = pl.z, yaw = pl.yaw, y = 0;
    let pose = { headPitch: 0, armL: [4, 4], armR: [4, 4] };
    const breath = Math.sin(t * 2.1 + w.length) * 1.2;
    pose.sway = breath * 0.6;
    if (pl.walking > 0) { const s = Math.sin(pl.phase * TAU); pose = merge(pose, { y: 0.06 * Math.abs(s) * pl.walking, legL: 26 * s * pl.walking, legR: -26 * s * pl.walking, armL: [22 * s * pl.walking, 6], armR: [-22 * s * pl.walking, 6], sway: 3 * s * pl.walking }); }
    for (const a of T.acts) {
      if (t < a.a - 0.4 || t > a.b + 0.4) continue;
      const k = Math.min(ease.io(clamp((t - a.a + 0.4) / 0.4)), ease.io(clamp((a.b + 0.4 - t) / 0.4)));
      if (a.kind === 'dance' && t >= a.a && t <= a.b) {      // the pair turns about the centre of the floor
        const u = (t - a.a), k2 = Math.min(1, u / 0.8, (a.b - t) / 0.8), ang = a.phase + u * 1.1 * k2 + (u > 0.8 ? 0 : 0);
        const r = 0.95; x = lerp(x, a.c[0] + Math.sin(ang) * r, k2); z = lerp(z, a.c[1] + Math.cos(ang) * r, k2);
        yaw = yaw + dAng(yaw, deg(ang) + 180) * k2;
      }
      const p = ACT_POSE[a.kind] ? ACT_POSE[a.kind](a.kind === 'descend' || a.kind === 'hop' ? 1 : k, t, a) : {};
      if (a.kind === 'descend' && (t < a.a || t > a.b)) continue;
      if (a.kind === 'hop' && (t < a.a || t > a.b)) continue;
      pose = merge(pose, p);
    }
    const sp = D.speaking(t), me = sp && sp.who === w;
    if (me) pose.headPitch = (pose.headPitch ?? 0) + 2.5 * sp.level;
    y += groundY(x, z);
    return { vis, x, y, z, yaw, face: T.faceAt(t), open: me ? sp.open : false, look: T.lookAt(t), pose, walking: pl.walking };
  };

  // ---- props ------------------------------------------------------------------------------------------------------------
  const P = props;
  const tLetter0 = t0('R02_letter:1', 0.4), tLetter1 = t0('R02_letter:1', 2.6);
  const tPumpRoll = [tRoll0, tRoll1];
  const PUMP_A = [GX - 7.4, -2.6], PUMP_B = [GX - 0.4, -0.8];
  const COACH = [GX + 0.4, -1.2], DRIVE = (t) => clamp((t - tDrive0) / (tDrive1 - tDrive0));
  const TRAP = [GX + 5.4, 2.4];
  const HORSE_SPOTS = [[3.6, -0.5], [3.6, -1.9], [5.9, -0.5], [5.9, -1.9], [8.2, -0.5], [8.2, -1.9]].map(([x, z]) => [GX + COACH[0] + x - 0.4, z + COACH[1] + 1.2]);
  const STAIR_COACH = [SX - 7.0, 4.6];
  const slipOnStep = [SX - 0.5, stairY(slipZ) + 0.02, slipZ];
  const sparkles = [];   // [t0, t1, centre fn, radius]
  sparkles.push([at('R03_alone:4', 0, 0.6), tFairy + 1.0, () => [K.kx + 3.6, 2.2, -0.8], 1.2]);
  sparkles.push([t1('R04_pumpkin:4', -0.2), tCoach + 1.4, () => [COACH[0], 1.8, COACH[1]], 2.0]);
  sparkles.push([t1('R05_mice:3', -0.8), tHorse + 1.0, () => [GX + 7.0, 1.2, -0.6], 2.4]);
  sparkles.push([t0('R06_gown:3', 0.4), tGown + 1.2, (t) => { const s = stateAt('cind', t); return [s.x, 1.5, s.z]; }, 1.1]);
  sparkles.push([t0('R09_stairs:6', 0.0), t1('R09_stairs:6', 0.2), () => [slipOnStep[0], 2.0, slipOnStep[2]], 0.8]);
  sparkles.push([t0('R10_slipper:10', -0.2), t1('R10_slipper:10', 0.6), (t) => { const s = stateAt('cind', t); return [s.x, 0.6, s.z + 0.4]; }, 0.9]);
  sparkles.push([tF2 - 1.6, tF2 + 0.6, () => [HX + 1.4, 2.0, -0.6], 1.1]);
  sparkles.push([t0('R11_forgive:2', 0.3), tGown2 + 1.0, (t) => { const s = stateAt('cind', t); return [s.x, 1.5, s.z]; }, 1.1]);
  sparkles.push([at('R09_stairs:3', 0, 2.0), at('R09_stairs:3', 0, 3.4), () => [STAIR_COACH[0], 1.6, STAIR_COACH[1]], 2.0]);

  const propsAt = (t) => {
    // the letter: it flutters in at the window and lands in the big sister's hands; she holds it to R02:4
    const L1 = P.letter.group;
    L1.visible = t > tLetter0 && t < t0('R02_letter:5');
    if (L1.visible) {
      const u = clamp((t - tLetter0) / (tLetter1 - tLetter0));
      if (u < 1) { L1.position.set(lerp(HX + 4.8, K.px - 1.4, u) + 0.3 * Math.sin(u * 9), lerp(5.2, 1.8, ease.io(u)) + 0.2 * Math.sin(u * 13), lerp(-5.4, -1.0, u)); L1.rotation.set(0.4 * Math.sin(u * 11), 0.3, 0.3 * Math.sin(u * 7)); }
      else { cast.sisa.group.updateMatrixWorld(true); const h = cast.sisa.handPoint(1); L1.position.set(h.x, h.y + 0.1, h.z + 0.15); L1.rotation.set(0, rad(stateAt('sisa', t).yaw), 0); }
    }
    // the broom in Cinderella's hands while she sweeps (R01)
    const B = P.broom.group; B.visible = t < SC.R02_letter.tIn + 0.4;
    if (B.visible) { const h = cast.cind.handPoint(1); const s = stateAt('cind', t); B.position.set(h.x, h.y, h.z); B.rotation.set(0, rad(s.yaw), rad(-20 + 10 * Math.sin(t * 5))); }
    // the pumpkin: in the patch, rolled in, then the coach; again at the stairs at twelve
    const Pm = P.pumpkin.group;
    const inGarden = t > SC.R04_pumpkin.tIn && t < tCoach, atStairs = t > tPoof;
    Pm.visible = inGarden || atStairs;
    if (inGarden) { const u = clamp((t - tRoll0) / (tRoll1 - tRoll0)), e = ease.io(u); Pm.position.set(lerp(PUMP_A[0], PUMP_B[0], e), 0.02, lerp(PUMP_A[1], PUMP_B[1], e)); P.pumpkin.spin.rotation.z = -e * TAU * Math.max(1, Math.round(Math.hypot(PUMP_B[0] - PUMP_A[0], PUMP_B[1] - PUMP_A[1]) / P.pumpkin.r / TAU)); Pm.rotation.y = rad(-14); }
    if (atStairs) { Pm.position.set(STAIR_COACH[0], 0.02, STAIR_COACH[1]); Pm.scale.setScalar(1.3); P.pumpkin.spin.rotation.z = 0.2; } else Pm.scale.setScalar(1);
    // the coach: from the wand to the drive away; then waiting at the foot of the stairs until twelve
    const Co = P.coach.group, d = DRIVE(t);
    const garden = t >= tCoach && t < tDrive1 + 0.2, stairs = t > SC.R09_stairs.tIn && t < tPoof;
    Co.visible = garden || stairs;
    let horseBase = null, horseDx = 0;
    if (garden) { const dx = ease.in(d) * 16; Co.position.set(COACH[0] + dx, 0.02, COACH[1]); P.coach.roll(dx); horseDx = dx; horseBase = 'garden'; }
    if (stairs) { Co.position.set(STAIR_COACH[0], 0.02, STAIR_COACH[1]); P.coach.roll(0); horseBase = 'stairs'; }
    Co.rotation.y = 0;
    // the mice and the horses
    P.mice.forEach((m, i) => {
      const s = HORSE_SPOTS[i], out = clamp((t - tMice) / 1.0);
      m.group.visible = t > tMice && t < tHorse;
      const ang = i / 6 * TAU;
      m.group.position.set(lerp(TRAP[0], s[0], ease.out(out)) + 0.1 * Math.sin(t * 20 + i), 0.02, lerp(TRAP[1], s[1], ease.out(out)));
      m.group.rotation.y = Math.atan2(s[0] - TRAP[0], s[1] - TRAP[1]) - Math.PI / 2;
    });
    P.horses.forEach((hs, i) => {
      const s = HORSE_SPOTS[i];
      hs.group.visible = (horseBase === 'garden' && t > tHorse) || horseBase === 'stairs';
      if (!hs.group.visible) return;
      const base = horseBase === 'stairs' ? [STAIR_COACH[0] + (s[0] - COACH[0] - GX), s[1] - COACH[1] + STAIR_COACH[1]] : s;
      const settle = clamp((t - tHorse) / 1.2), line = horseBase === 'garden' ? clamp((t - tLine) / 1.4) : 1;
      hs.group.position.set(base[0] + horseDx, 0.02, base[1]);
      hs.bob.position.y = (horseBase === 'garden' && d > 0 ? 0.12 * Math.abs(Math.sin(t * 9 + i)) : 0) + (1 - settle) * 0.3 * Math.abs(Math.sin(t * 12 + i));
      hs.bob.rotation.z = line < 1 ? 0.15 * Math.sin(Math.PI * line) * (i % 2 ? 1 : -1) : 0;
    });
    P.trap.group.visible = t > SC.R04_pumpkin.tIn && t < SC.R07_night1.tIn;
    P.trap.group.position.set(TRAP[0], 0.02, TRAP[1]); P.trap.group.rotation.y = rad(-20);
    P.trap.lid.rotation.x = -Math.PI / 2 - (t > tMice - 0.3 ? 0.9 * ease.out(clamp((t - tMice + 0.3) / 0.4)) : 0);
    // the orange: Cinderella's hand to the little sister's
    const O = P.orange.group, tGive = t0('R07_night1:6', 2.6);
    O.visible = t > t0('R07_night1:6', 0) && t < SC.R08_night2.tIn;
    if (O.visible) { const hc = cast.cind.handPoint(1), hb = cast.sisb.handPoint(1), u = clamp((t - tGive) / 0.8); O.position.set(lerp(hc.x, hb.x, u), lerp(hc.y, hb.y, u) + 0.1, lerp(hc.z, hb.z, u) + 0.1); }
    // the slipper: drops on a step, the prince picks it up and carries it; it fits; the other from her pocket
    const Sl = P.slipper.group;
    Sl.visible = (t > tDrop && t < SC.R09_stairs.tOut + 2) || (t > SC.R10_slipper.tIn + 1.0 && t < END);
    if (Sl.visible) {
      if (t < tPick) { const u = clamp((t - tDrop) / 0.5); Sl.position.set(slipOnStep[0], slipOnStep[1] + 0.6 * (1 - u) * (1 - u), slipOnStep[2]); Sl.rotation.set(0, 0.5, 0); }
      else if (t > tFit - 0.4 && t > SC.R10_slipper.tIn) { const s = stateAt('cind', t), yr = rad(s.yaw); Sl.position.set(s.x + Math.sin(yr) * 0.45, 0.02, s.z + Math.cos(yr) * 0.45); Sl.rotation.set(0, yr - Math.PI / 2, 0); }
      else { const h = cast.prince.handPoint(1); Sl.position.set(h.x, h.y - 0.08, h.z); Sl.rotation.set(0, rad(stateAt('prince', t).yaw) - Math.PI / 2, 0); }
    }
    const S2 = P.slipper2.group; S2.visible = t > t0('R10_slipper:11', 1.0) && t < SC.R11_forgive.tIn + 0.5;
    if (S2.visible) { const h = cast.cind.handPoint(1); S2.position.set(h.x, h.y - 0.05, h.z + 0.05); S2.rotation.set(0, rad(stateAt('cind', t).yaw) - Math.PI / 2, 0); }
    // the clock's hands: a quarter to twelve on the first night, then twelve
    const ck = world.sets.clock; if (ck) {
      let mins = t < SC.R07_night1.tIn ? 60 * 10.5 : t < t0('R07_night1:9') ? 60 * 11.2 : t < SC.R08_night2.tIn ? lerp(60 * 11.2, 60 * 11.75, clamp((t - t0('R07_night1:9')) / 3)) : t < t0('R08_night2:4') ? lerp(60 * 11.45, 60 * 11.92, clamp((t - SC.R08_night2.tIn) / (t0('R08_night2:4') - SC.R08_night2.tIn))) : lerp(60 * 11.92, 60 * 12, clamp((t - t0('R08_night2:4')) / 1.0));
      ck.userData.minute.rotation.z = -(mins % 60) / 60 * TAU; ck.userData.hour.rotation.z = -(mins / 60 % 12) / 12 * TAU;
      ck.rotation.z = t > tBell - 0.2 && t < tBell + 3.2 ? 0.03 * Math.sin((t - tBell) * 18) * Math.exp(-(((t - tBell) % 1.1)) * 3) : 0;
    }
    // sparkles: a ring of paper stars turning about the place the magic happens
    let n = 0;
    for (const [a, b, c, r] of sparkles) {
      if (t < a || t > b) continue;
      const k = Math.min(1, (t - a) / 0.5, (b - t) / 0.5), cen = c(t);
      for (let i = 0; i < 8 && n < P.stars.length; i++, n++) {
        const st = P.stars[n], ang = i / 8 * TAU + (t - a) * 1.6, h = (i % 3) * 0.5 + 0.4 * Math.sin((t - a) * 2 + i);
        st.visible = true; st.position.set(cen[0] + Math.cos(ang) * r * k, cen[1] - 0.6 + h, cen[2] + Math.sin(ang) * r * k); st.rotation.set(0, 0, (t - a) * 3 + i);
      }
    }
    for (; n < P.stars.length; n++) P.stars[n].visible = false;
    // the bow pops onto the big sister's hair
    if (cast.sisa.bow) cast.sisa.bow.visible = t > tBow && t < SC.R03_alone.tIn;
    // the fire burns brighter at night: it sways (paper flames do not scale)
    if (world.sets.fire) world.sets.fire.rotation.z = 0.04 * Math.sin(t * 7) + 0.03 * Math.sin(t * 11.3);
  };

  // ---- the sets ------------------------------------------------------------------------------------------------------
  stage.wave('house', 0.3, true);
  stage.wave('house', SC.R04_pumpkin.tIn + 0.2, false); stage.wave('garden', SC.R04_pumpkin.tIn + 1.4, true);
  stage.wave('garden', SC.R07_night1.tIn + 0.2, false); stage.wave('palace', SC.R07_night1.tIn + 1.2, true);
  stage.wave('palace', SC.R10_slipper.tIn + 0.2, false); stage.wave('house', SC.R10_slipper.tIn + 1.4, true);

  // ---- light: day, night (R03-R06, R09), the ball (R07-R08), day again ------------------------------------------------------
  const moodKeys = [[0, 0, 0], [SC.R03_alone.tIn + 0.6, 0, 0], [SC.R03_alone.tIn + 2.6, 1, 0], [SC.R07_night1.tIn + 1.0, 1, 0], [SC.R07_night1.tIn + 3.4, 0, 1], [SC.R09_stairs.tIn + 0.6, 0, 1], [SC.R09_stairs.tIn + 2.8, 1, 0], [SC.R10_slipper.tIn + 0.8, 1, 0], [SC.R10_slipper.tIn + 3.4, 0, 0]];
  const NIGHT = track(moodKeys.map(([t, n]) => [t, n])), BALL = track(moodKeys.map(([t, , b]) => [t, b]));
  const light = (t) => { const n = NIGHT(t), b = BALL(t); if (b > 0.001) H.mixMood('day', 'ball', b); else H.mixMood('day', 'moon', n); };

  // ---- the lens: one continuous path ------------------------------------------------------------------------------------
  const headOf = (w, t) => { const s = stateAt(w, t); const sc = cast[w].group.scale.x; return [s.x, s.y + (HEAD[w] ?? 2.3) * (s.pose.y !== undefined ? 1 : 1) + (s.pose.y || 0), s.z]; };
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const shots = [];
  const shot = (o) => shots.push(o);
  const wideOf = { house: { at: [HX, 2.6, -0.6], yaw: 0, pitch: 34, dist: 44 }, garden: { at: [GX, 2.0, -1.0], yaw: 0, pitch: 34, dist: 42 }, palace: { at: [PX, 3.0, -1.4], yaw: 0, pitch: 30, dist: 46 }, stairs: { at: [SX, 2.6, -0.8], yaw: 10, pitch: 26, dist: 38 } };
  shot({ name: 'wide: the house rises', t: 0, move: 0, ...wideOf.house, at: [HX, 2.4, -0.6], drift: { dist: -0.3, yaw: 0.1 } });
  // per line: who the lens looks at (speakers look at themselves), how close; a scene opens wide
  const LOOKS = {
    'R01_cinders:1': [['cind'], 'med'], 'R01_cinders:2': [['cind', 'step', 'sisa', 'sisb'], 'group'], 'R01_cinders:3': [['step', 'cind'], 'two'], 'R01_cinders:5': [['cind'], 'med'], 'R01_cinders:6': [['sisa', 'sisb'], 'two'], 'R01_cinders:7': [['cind'], 'close'],
    'R02_letter:1': [['sisa', 'sisb'], 'group'], 'R02_letter:2': [['sisa', 'sisb'], 'two'], 'R02_letter:3': [['sisa', 'sisb'], 'two'], 'R02_letter:4': [['sisa', 'cind'], 'group'], 'R02_letter:7': [['cind', 'sisa'], 'two'], 'R02_letter:9': [['sisa', 'sisb', 'cind'], 'group'],
    'R03_alone:1': [['cind'], 'med'], 'R03_alone:2': [['cind'], 'close'], 'R03_alone:4': [['cind', 'fairy'], 'group'], 'R03_alone:5': [['fairy', 'cind'], 'two'],
    'R04_pumpkin:1': [['cind', 'fairy'], 'group'], 'R04_pumpkin:3': [['cind'], 'med'], 'R04_pumpkin:5': [['cind', 'fairy'], 'group'],
    'R05_mice:1': [['fairy'], 'med'], 'R05_mice:3': [['fairy'], 'med'], 'R05_mice:4': [['fairy', 'cind'], 'wide'], 'R05_mice:5': [['cind', 'fairy'], 'wide'], 'R05_mice:6': [['coachman', 'footman'], 'group'],
    'R06_gown:1': [['fairy', 'cind'], 'two'], 'R06_gown:3': [['cind'], 'med'], 'R06_gown:4': [['cind'], 'med'], 'R06_gown:8': [['cind'], 'group'], 'R06_gown:9': [['fairy'], 'wide'],
    'R07_night1:1': [['cind'], 'group'], 'R07_night1:2': [['cind', 'sisa', 'sisb', 'prince'], 'wide'], 'R07_night1:3': [['prince', 'cind'], 'two'], 'R07_night1:5': [['cind', 'prince'], 'two'], 'R07_night1:6': [['cind', 'sisa', 'sisb'], 'group'], 'R07_night1:8': [['sisa', 'sisb', 'cind'], 'group'], 'R07_night1:9': [['cind', 'prince'], 'clock'],
    'R08_night2:1': [['cind', 'prince'], 'group'], 'R08_night2:2': [['cind', 'prince'], 'two'], 'R08_night2:3': [['cind', 'prince'], 'two'], 'R08_night2:4': [['cind', 'prince'], 'clock'], 'R08_night2:6': [['cind', 'prince'], 'group'], 'R08_night2:7': [['prince'], 'med'],
    'R09_stairs:1': [['cind', 'prince'], 'wide'], 'R09_stairs:2': [['cind'], 'group'], 'R09_stairs:3': [['cind'], 'coach'], 'R09_stairs:4': [['cind'], 'group'], 'R09_stairs:5': [['prince'], 'med'], 'R09_stairs:6': [['prince'], 'close'],
    'R10_slipper:1': [['sisa', 'sisb', 'cind', 'step'], 'group'], 'R10_slipper:2': [['prince'], 'group'], 'R10_slipper:3': [['sisa', 'sisb', 'prince'], 'group'], 'R10_slipper:6': [['sisa', 'sisb', 'prince'], 'group'], 'R10_slipper:8': [['sisa', 'sisb', 'prince', 'cind'], 'group'], 'R10_slipper:9': [['cind', 'prince'], 'two'], 'R10_slipper:10': [['cind', 'prince'], 'two'], 'R10_slipper:11': [['cind'], 'med'],
    'R11_forgive:1': [['fairy', 'cind', 'prince'], 'group'], 'R11_forgive:2': [['cind', 'fairy'], 'two'], 'R11_forgive:3': [['sisa', 'sisb', 'cind'], 'group'], 'R11_forgive:4': [['sisa', 'sisb'], 'two'], 'R11_forgive:5': [['cind', 'sisa', 'sisb'], 'group'], 'R11_forgive:8': [['cind', 'sisa', 'sisb', 'prince', 'fairy', 'step'], 'wide'],
  };
  const setOf = (key) => ({ R01_cinders: 'house', R02_letter: 'house', R03_alone: 'house', R04_pumpkin: 'garden', R05_mice: 'garden', R06_gown: 'garden', R07_night1: 'palace', R08_night2: 'palace', R09_stairs: 'stairs', R10_slipper: 'house', R11_forgive: 'house' })[key];
  let side = 1, lastKey = '';
  for (const sc of tl.scenes) {
    const set = setOf(sc.key);
    if (sc.index > 0 && set !== setOf(tl.scenes[sc.index - 1].key)) shot({ name: `wide: to the ${set}`, t: sc.tIn + 0.1, move: Math.min(3.4, sc.lead - 0.4), ...wideOf[set], drift: { dist: -0.25, yaw: 0.08 } });
    for (const ln of sc.lines) {
      const g0 = ln.segs[0], spk = g0.who !== 'nar' ? g0.who : null;
      let [ws, kind] = LOOKS[ln.id] || (spk ? [[spk], 'close'] : [null, null]);
      if (!ws) continue;
      if (spk && !ws.includes(spk)) ws = [spk, ...ws];
      if (ln.segs.length > 1) for (const g of ln.segs) if (g.who !== 'nar' && !ws.includes(g.who)) ws.push(g.who);
      const tm = (ln.t0 + ln.t1) / 2, key = ws.join(',') + kind;
      if (key === lastKey) continue; lastKey = key;
      const heads = ws.filter((w) => TR[w].visAt(tm) || TR[w].visAt(ln.t1)).map((w) => headOf(w, tm));
      if (!heads.length) continue;
      const c = [0, 1, 2].map((i) => heads.reduce((s, h) => s + h[i], 0) / heads.length);
      const spread = Math.max(0.1, ...heads.map((h) => Math.hypot(h[0] - c[0], h[2] - c[2])));
      side = -side;
      let o;
      if (kind === 'close') o = { at: [c[0], c[1] - 0.35, c[2]], yaw: 10 * side, pitch: 16, dist: 8.2, band: 0.5 };
      else if (kind === 'med') o = { at: [c[0], c[1] - 0.9, c[2]], yaw: 12 * side, pitch: 20, dist: 12.5, band: 0.5 };
      else if (kind === 'two') o = { at: [c[0], c[1] - 0.8, c[2]], yaw: 8 * side, pitch: 20, dist: 11 + spread * 2.4, band: 0.55 };
      else if (kind === 'group') o = { at: [c[0], c[1] - 1.0, c[2]], yaw: 6 * side, pitch: 24, dist: 14 + spread * 2.4, band: 0.6 };
      else if (kind === 'clock') o = { at: [PX, 4.4, -3.0], yaw: 4 * side, pitch: 16, dist: 19, band: 0.6, focus: [PX, 5.2, BALL_Z + 0.4] };
      else if (kind === 'coach') o = { at: [STAIR_COACH[0] + 2.2, 1.6, STAIR_COACH[1] - 0.6], yaw: 12, pitch: 20, dist: 15, band: 0.6 };
      else o = { at: [c[0], c[1] - 1.0, c[2]], yaw: 4 * side, pitch: 28, dist: 22 + spread * 2, band: 0.6 };
      if (spk) o.focus = headOf(spk, tm);
      shot({ name: `${ln.id} ${kind} ${ws.join('+')}`, t: Math.max(ln.t0 - 0.9, shots[shots.length - 1].t + 1.2), move: 1.5, drift: { dist: -0.08, yaw: 0.15 * side }, ...o });
    }
  }
  shot({ name: 'wide: everyone in the parlour', t: t1('R11_forgive:8', 0.8), move: 3.0, ...wideOf.house, at: [HX + 4, 2.4, -1.0], dist: 34, drift: { dist: 0.3, yaw: -0.1 } });
  // a speaker's head must stay in the lens: shots that follow a mover (dance, walks) look at the speaker live
  for (const s of shots) if (s.name && /two|med|close|group/.test(s.name)) {
    const ws = s.name.split(' ')[2]?.split('+') || [];
    if (ws.length && ws.some((w) => cast[w])) { const fixedAt = s.at, fixedFocus = s.focus; const dyn = (t) => { const hs = ws.filter((w) => TR[w].visAt(t)).map((w) => headOf(w, t)); if (!hs.length) return fixedAt; const c = [0, 1, 2].map((i) => hs.reduce((q, h) => q + h[i], 0) / hs.length); return [lerp(fixedAt[0], c[0], 0.7), fixedAt[1], lerp(fixedAt[2], c[2], 0.7)]; }; s.at = dyn; if (fixedFocus) { const sp = ws[0]; s.focus = (t) => headOf(sp, t); } }
  }

  // ---- the sound ----------------------------------------------------------------------------------------------------------
  D.loop('music.home', 0.4, SC.R03_alone.tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', SC.R04_pumpkin.tIn + 1.0, SC.R07_night1.tIn + 0.8, { gain_db: -6, fadeIn: 1.8, fadeOut: 2.0 });
  D.loop('music.home', SC.R07_night1.tIn + 1.6, t0('R08_night2:4', -0.2), { gain_db: -5, fadeIn: 2.0, fadeOut: 1.2 });
  D.loop('music.wolf', t0('R08_night2:5', -0.2), SC.R09_stairs.tOut - 0.6, { gain_db: -9, fadeIn: 1.0, fadeOut: 2.0 });
  D.loop('music.home', SC.R10_slipper.tIn + 1.0, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  D.loop('amb.birds_day', 0, SC.R03_alone.tIn + 0.4, { gain_db: -10, fadeIn: 2.0, fadeOut: 1.5 });
  D.loop('amb.breeze', SC.R04_pumpkin.tIn, SC.R07_night1.tIn + 0.5, { gain_db: -8, fadeIn: 2.0, fadeOut: 1.5 });
  D.loop('amb.birds_day', SC.R10_slipper.tIn + 1.0, END - 0.4, { gain_db: -12, fadeIn: 2.0, fadeOut: 2.0 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(SC.R04_pumpkin.tIn + 0.2, 2, 'paper.fold_down'); flaps(SC.R04_pumpkin.tIn + 1.4, 3); flaps(SC.R07_night1.tIn + 0.2, 2, 'paper.fold_down'); flaps(SC.R07_night1.tIn + 1.2, 4); flaps(SC.R10_slipper.tIn + 0.2, 2, 'paper.fold_down'); flaps(SC.R10_slipper.tIn + 1.4, 3);
  for (let k = 0; k < 4; k++) D.sound('paper.pat', t0('R01_cinders:5', 0.4 + k * 0.7), { gain_db: -8 });
  for (const [a, n] of [[r16.segs[0].t0, 2], [r16.segs[1].t0, 2], [t0('R02_letter:3', 0.6), 3], [t0('R02_letter:8'), 2]]) for (let k = 0; k < n; k++) D.sound('wc.boing', a + 0.3 + k * 0.5, { gain_db: -12 });
  D.sound('sm.paper_rustle', tLetter0, { gain_db: -4 }); D.sound('ui.pop', tBow, { gain_db: -2 });
  for (const [a] of sparkles) D.sound('wg.tiptoe', a, { gain_db: -8 });
  D.sound('wg.pop', tCoach, { gain_db: -1 }); D.sound('rp.slide', tRoll0 + 0.2, { gain_db: -8 });
  D.sound('tn.squeak', tMice, { gain_db: -6 }); D.sound('sm.scurry', tMice + 0.1, { gain_db: -6 }); D.sound('wg.pop', tHorse, { gain_db: -3 });
  D.sound('ui.pop', tMen, { gain_db: -4 }); D.sound('ui.pop', at('R05_mice:6', 0, 2.2), { gain_db: -4 });
  D.sound('wg.pop', tGown, { gain_db: -4 });
  for (let k = 0; k < 6; k++) D.sound('paper.pat', tDrive0 + k * 0.35, { gain_db: -6 - k });
  D.sound('paper.pat', tDrop, { gain_db: -2 }); D.sound('wg.pop', tPoof, { gain_db: 0 }); D.sound('sm.scurry', tPoof + 0.3, { gain_db: -8 });
  D.sound('house.brick_hold', tKnock, { gain_db: -6 }); D.sound('house.brick_hold', tKnock + 0.35, { gain_db: -8 });
  D.sound('wg.tiptoe', tFit, { gain_db: -4 }); D.sound('ui.pop', tFit, { gain_db: -6 });
  for (let k = 0; k < 5; k++) D.sound('paper.pat', tRun0 + k * 0.3, { gain_db: -6 });

  // ---- one moment ----------------------------------------------------------------------------------------------------
  let camRef = null;
  const camPos = (t) => (camRef ? camRef.place(camRef.held || camRef.pose(t)) : [0, 20, 40]);
  const update = (t) => {
    light(t);
    const cp = camPos(t);
    for (const w of who) {
      const r = cast[w], s = stateAt(w, t);
      r.group.visible = !!s.vis;
      if (!s.vis) continue;
      const rel = dAng(s.yaw, deg(Math.atan2(cp[0] - s.x, cp[2] - s.z))), cheat = s.walking > 0.2 ? clamp(rel * 0.5, -45, 45) : clamp(rel * 0.35, -30, 30);
      s.pose = { ...s.pose, headYaw: (s.pose.headYaw ?? 0) + clamp((rel - cheat) * 0.75, -50, 50) };
      r.group.position.set(s.x, s.y, s.z); r.group.rotation.y = rad(s.yaw + cheat);
      if (s.look) r.setLook(s.look);
      r.setFace(s.face, s.open); r.pose(s.pose);
    }
    propsAt(t);
  };
  const _h = new THREE.Vector3();
  const v3 = (v) => [v.x, v.y, v.z];
  const speakerPoint = (w) => [[0, 0, 0.3], [-0.25, 0.1, 0.25], [0.25, 0.1, 0.25], [0, -0.3, 0.3]].map((p) => v3(cast[w].headPoint(p[0], p[1], p[2], _h)));
  return { update, shots, base, speakerPoint, stateAt, setCam: (c) => { camRef = c; }, spots: { kitchen: [K.kx, 0, -2], parlour: [K.px, 0, -1.5], garden: [GX, 0, 1], ballroom: [PX, 0, 0], stairs: [SX, 0, 0] } };
}
