// 미녀와 야수 / staging: who stands where, who walks, which set stands and where the lens looks, at every moment of the
// eleven scenes, as pure functions of the tale time (every time comes from the timeline, so a re-timed line moves its
// action with it). Actors are keyed: key(who, t, { at: [x, z], move: seconds (walk there from the last place), yaw,
// vis, y, pose, face, ride }); the lens gets one shot per line (the speaker, or the scene for the narrator) plus the
// scene's establishing wide, with hand-made shots where the story shows something (the roses, the ring, the mirror).
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { COT, GARDEN, HALL, FLOOR_Y } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02_rose: 2.6, R03_snow: 4.4, R04_garden: 3.4, R05_resolve: 4.6, R06_guest: 4.6, R07_evenings: 3.4, R08_mirror: 3.0, R09_home: 4.8, R10_spring: 4.8, R11_prince: 1.2 },
  pads: { 'R01_cottage:4': { post: 1.4 }, 'R02_rose:8': { post: 0.8 }, 'R02_rose:9': { post: 0.6 }, 'R03_snow:4': { post: 1.0 }, 'R03_snow:7': { post: 1.2 }, 'R03_snow:8': { post: 1.0 }, 'R03_snow:11': { post: 0.8 },
    'R04_garden:1': { post: 0.6 }, 'R04_garden:6': { post: 1.0 }, 'R06_guest:1': { post: 0.8 }, 'R06_guest:7': { post: 1.4 }, 'R07_evenings:3': { post: 0.8 }, 'R09_home:7': { post: 0.6 },
    'R10_spring:2': { post: 0.6 }, 'R10_spring:7': { post: 1.2 }, 'R11_prince:5': { post: 0.6 }, 'R11_prince:6': { post: 0.8 } },
  tail: 4.2,
};
const EMO = { happy: 'happy', sad: 'sad', toneup: 'excited', tonedown: 'calm' };
// a face for a particular seg (line id + who) when the emotion tag alone says too little
const SEG_FACE = {
  'R02_rose:4:sisa': 'pout', 'R02_rose:4:sisb': 'excited', 'R02_rose:6:belle': 'gentle', 'R02_rose:7:father': 'gentle', 'R03_snow:9:father': 'surprised',
  'R04_garden:4:father': 'gentle', 'R04_garden:8:beast': 'sad', 'R04_garden:9:father': 'worried', 'R04_garden:11:beast': 'calm', 'R04_garden:12:beast': 'firm',
  'R05_resolve:5:belle': 'calm', 'R05_resolve:7:belle': 'happy', 'R06_guest:4:beast': 'gentle', 'R06_guest:5:belle': 'worried', 'R06_guest:6:beast': 'gentle',
  'R07_evenings:5:beast': 'gentle', 'R07_evenings:6:belle': 'gentle', 'R08_mirror:5:belle': 'sad', 'R08_mirror:9:beast': 'gentle', 'R08_mirror:10:beast': 'gentle', 'R08_mirror:12:belle': 'happy',
  'R09_home:5:sisa': 'pout', 'R09_home:5:sisb': 'pout', 'R09_home:6:belle': 'worried', 'R09_home:9:belle': 'surprised', 'R10_spring:3:belle': 'worried', 'R10_spring:5:beast': 'sad', 'R10_spring:6:belle': 'gentle',
};

export function stageTale({ D, H, stage, world, cast, props }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const S = {}; for (const s of tl.scenes) S[s.key.slice(0, 3)] = s;      // S.R01 ...
  const ACT = ['belle', 'father', 'sisa', 'sisb', 'beast', 'prince', 'horse'];
  const KEYS = Object.fromEntries(ACT.map((a) => [a, []]));
  const key = (who, t, o) => { KEYS[who].push({ t, ...o }); };
  const ln = (id, k = 0, off = 0) => at(id, k, off);
  const [cx, cz] = COT, [gx, gz] = GARDEN, [hx, hz] = HALL;
  const FY = FLOOR_Y;
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[1] - a[1]));

  // ---- R01 가난해진 가족: the family on the path, then at their new small house; belle sweeps ----------------------------
  const r1 = S.R01, r1end = r1.tOut;
  key('father', 0, { at: [cx - 10.5, 3.8], yaw: 20, vis: true }); key('belle', 0, { at: [cx - 8.6, 4.4], yaw: 10, vis: true });
  key('sisa', 0, { at: [cx - 6.8, 4.0], yaw: -10, vis: true, face: 'pout' }); key('sisb', 0, { at: [cx - 5.2, 4.5], yaw: -20, vis: true, face: 'pout' });
  for (const a of ['beast', 'prince', 'horse']) key(a, 0, { vis: false, at: [gx, gz] });
  const t14 = L('R01_cottage:4');
  key('father', t14.t0 + 0.8, { at: [cx - 3.4, 0.6], move: 5.0, yaw: 20, face: 'sad' }); key('belle', t14.t0 + 1.0, { at: [cx - 0.6, 1.0], move: 5.0, yaw: -10, face: 'calm' });
  key('sisa', t14.t0 + 1.2, { at: [cx + 2.2, 1.0], move: 5.0, yaw: -20 }); key('sisb', t14.t0 + 1.4, { at: [cx + 3.7, 0.3], move: 5.0, yaw: -35 });
  key('belle', ln('R01_cottage:6', 0, 0.2), { yaw: -60, face: 'happy' }); key('father', ln('R01_cottage:6', 0, 0.4), { yaw: 50, face: 'calm' });
  key('belle', ln('R01_cottage:8', 0, 0), { yaw: 15, face: 'happy', sweep: true, at: [cx - 0.4, 2.0], move: 1.2 });

  // ---- R02 장미 한 송이: before the house; the horse; the gifts; the father rides away --------------------------------------
  const r2 = S.R02;
  key('father', r2.tIn + 0.6, { at: [cx - 1.0, 1.4], yaw: 0, face: 'calm', move: 0.01 }); key('belle', r2.tIn + 0.6, { at: [cx + 1.6, 1.4], yaw: -25, face: 'calm', sweep: false, move: 0.01 });
  key('sisa', r2.tIn + 0.6, { at: [cx - 4.4, 1.2], yaw: 35, face: 'calm', move: 0.01 }); key('sisb', r2.tIn + 0.6, { at: [cx - 3.0, 2.1], yaw: 30, face: 'calm', move: 0.01 });
  key('horse', r2.tIn + 0.6, { at: [cx + 5.0, 2.6], yaw: -90, vis: true, move: 0.01 });
  key('father', ln('R02_rose:2', 0, 0.3), { face: 'excited' });
  key('sisa', ln('R02_rose:3', 0, 0), { face: 'excited' }); key('sisb', ln('R02_rose:3', 0, 0), { face: 'excited' }); key('father', ln('R02_rose:3', 0, 0.2), { yaw: -40, face: 'calm' });
  key('father', ln('R02_rose:5', 0, 0.2), { yaw: 40 }); key('sisa', ln('R02_rose:5', 0), { face: 'calm' }); key('sisb', ln('R02_rose:5', 0), { face: 'calm' });
  const t28 = L('R02_rose:8');
  key('father', t28.t0 + 0.1, { at: [cx + 4.8, 1.3], move: 1.6, yaw: -90 });
  key('father', t28.t0 + 1.9, { ride: true });                                              // 훌쩍: up into the saddle
  const t29 = L('R02_rose:9');
  key('horse', t29.t0 + 0.2, { at: [cx + 14, 3.8], move: t29.t1 - t29.t0 + 1.2, yaw: 90 });
  key('horse', t29.t1 + 1.6, { at: [cx + 22, 4.0], move: 4.0, yaw: 90 });
  key('belle', t29.t0 + 0.4, { yaw: 60, face: 'happy' }); key('sisa', t29.t0 + 0.6, { yaw: 70 }); key('sisb', t29.t0 + 0.8, { yaw: 70 });
  key('belle', ln('R02_rose:10', 0, 0), { wave: true, face: 'calm' });
  key('belle', r2.tOut, { wave: false });

  // ---- R03 눈보라 속 궁전: through the snowy wood, the light, the palace, the door, supper, asleep in the chair ---------------
  const r3 = S.R03;
  for (const a of ['belle', 'sisa', 'sisb']) key(a, r3.tIn + 1.6, { vis: false });
  key('horse', r3.tIn + 0.2, { at: [-17, 3.8], yaw: 90, move: 0.01, vis: true });
  key('father', r3.tIn + 0.2, { face: 'worried' });
  const t35 = L('R03_snow:5'), t37 = L('R03_snow:7'), t38 = L('R03_snow:8');
  key('horse', r3.tFirst, { at: [13, 3.6], move: t35.t0 - r3.tFirst, yaw: 90 });
  key('father', t35.t0, { face: 'surprised' });
  key('horse', t35.t0 + 0.3, { at: [gx - 2.5, gz - 3.4], move: t37.t0 - t35.t0 - 0.2, yaw: 80 });
  key('father', t37.t0 + 0.4, { ride: false, at: [gx - 1.2, gz - 2.8], yaw: 180, face: 'surprised', move: 0.01 });
  key('father', t37.t0 + 1.4, { at: [gx, gz - 10.2], move: Math.max(2.4, t38.t0 - t37.t0 - 1.5), yaw: 180, away: true });
  key('father', t38.t0 + 0.1, { vis: false });
  key('father', t38.t0 + 1.4, { vis: true, at: [hx + 9.3, hz - 6.8], y: FY, yaw: -40, move: 0.01, face: 'calm', away: false });
  key('father', t38.t0 + 1.5, { at: [hx - 3.0, hz + 0.9], move: Math.max(2, t38.t1 - t38.t0 + 0.6), yaw: -150 });
  key('horse', t38.t0 + 1.4, { vis: false });
  const t310 = L('R03_snow:10'), t311 = L('R03_snow:11');
  key('father', t310.t0 + 0.2, { yaw: 180, face: 'happy', eat: true });
  key('father', t311.t0 + 0.2, { eat: false, at: [hx - 9.2, hz - 3.9], move: 2.0, yaw: 20 });
  key('father', t311.t0 + 2.3, { sit: 1, face: 'sleep', yaw: 20 });

  // ---- R04 장미 정원과 야수 ---------------------------------------------------------------------------------------------------
  const r4 = S.R04;
  key('father', r4.tIn + 0.3, { away: false, sit: 0, at: [gx, gz - 4.6], y: 0, yaw: 0, face: 'calm', move: 0.01 });
  key('father', r4.tFirst + 0.2, { at: [gx - 1.4, gz - 0.4], move: 3.0, yaw: -70 });
  key('father', ln('R04_garden:2', 0, 0.3), { face: 'excited', yaw: -90 });
  key('father', ln('R04_garden:4', 0, 0), { face: 'gentle' });
  const tPluck = ln('R04_garden:5', 0, 1.9);
  key('father', tPluck - 0.6, { reach: true }); key('father', tPluck + 0.6, { reach: false, rose: true });
  const t46 = L('R04_garden:6');
  key('beast', t46.t0, { vis: true, at: [gx + 8.6, gz - 5.2], yaw: -90, move: 0.01, face: 'calm' });
  key('beast', t46.t0 + 0.4, { at: [gx + 3.2, gz + 0.2], move: t46.t1 - t46.t0 + 3.6, yaw: -95, heavy: true });
  key('father', t46.t0 + 1.6, { face: 'surprised', yaw: 80 });
  const tHat = ln('R04_garden:10', 0, 1.7);
  key('father', ln('R04_garden:9', 0, 0), { face: 'worried', shake: 1 });
  key('father', ln('R04_garden:13', 0, 0), { face: 'worried', shake: 1, nod: true });
  key('father', r4.tOut, { nod: false, shake: 0 });

  // ---- R05 벨의 결심 -----------------------------------------------------------------------------------------------------------
  const r5 = S.R05;
  key('beast', r5.tIn + 0.5, { vis: false });
  key('belle', r5.tIn + 0.5, { vis: true, at: [cx + 0.4, 1.4], yaw: 30, y: 0, face: 'calm', move: 0.01 });
  key('sisa', r5.tIn + 0.5, { vis: true, at: [cx + 2.6, 1.3], yaw: 10, face: 'calm', move: 0.01 }); key('sisb', r5.tIn + 0.5, { vis: true, at: [cx + 4.0, 0.5], yaw: -10, face: 'calm', move: 0.01 });
  key('father', r5.tIn + 0.5, { away: false, at: [cx + 9.5, 4.0], yaw: -100, face: 'sad', move: 0.01, rose: true });
  key('father', r5.tFirst, { at: [cx - 2.0, 1.0], move: L('R05_resolve:1').t1 - r5.tFirst + 1.4, yaw: 40 });
  key('belle', ln('R05_resolve:2', 0, 0.4), { yaw: -45, face: 'worried' }); key('sisa', ln('R05_resolve:2', 0, 0.4), { yaw: -40 }); key('sisb', ln('R05_resolve:2', 0, 0.6), { yaw: -45 });
  key('sisa', ln('R05_resolve:4', 0, 0.3), { face: 'surprised', gasp: true }); key('sisb', ln('R05_resolve:4', 0, 0.5), { face: 'surprised', gasp: true });
  key('sisa', ln('R05_resolve:5', 0, 0.5), { face: 'worried', gasp: false }); key('sisb', ln('R05_resolve:5', 0, 0.5), { face: 'worried', gasp: false });
  key('belle', ln('R05_resolve:5', 0, 0), { face: 'calm' });
  const t58 = L('R05_resolve:8');
  key('belle', t58.t0 + 0.2, { at: [cx - 0.6, 1.3], move: 1.4, yaw: -70, face: 'happy' });
  key('belle', t58.t0 + 1.6, { hold: true }); key('father', t58.t0 + 1.6, { hold: true, face: 'gentle' });
  key('belle', r5.tOut, { hold: false }); key('father', r5.tOut, { hold: false, rose: false });

  // ---- R06 궁전의 손님: father and belle come to the palace; the beast; belle's room --------------------------------------------
  const r6 = S.R06;
  for (const a of ['sisa', 'sisb']) key(a, r6.tIn + 0.8, { vis: false });
  key('father', r6.tIn + 0.8, { at: [gx - 13, 4.0], yaw: 90, face: 'worried', move: 0.01 }); key('belle', r6.tIn + 0.8, { at: [gx - 14.4, 4.6], yaw: 90, face: 'calm', move: 0.01 });
  key('father', r6.tFirst, { at: [gx - 2.4, 2.2], move: 4.4, yaw: 70 }); key('belle', r6.tFirst + 0.3, { at: [gx - 0.8, 2.9], move: 4.4, yaw: 75 });
  key('beast', r6.tIn + 0.8, { vis: true, at: [gx + 3.2, 0.9], yaw: -105, face: 'calm', move: 0.01 });
  key('belle', ln('R06_guest:3', 0, 0), { face: 'worried', shake: 0.5 }); key('belle', ln('R06_guest:5', 0, 0), { shake: 0 });
  key('beast', ln('R06_guest:6', 0, 0), { face: 'gentle' });
  const t67 = L('R06_guest:7');
  key('belle', t67.t0 + 0.2, { at: [gx + 0.4, gz - 4.6], move: 2.0, yaw: 180, face: 'calm', away: true });
  key('belle', t67.t0 + 2.3, { vis: false });
  key('belle', t67.t0 + 2.4, { vis: true, at: [hx + 9.3, hz - 6.8], y: FY, move: 0.01, yaw: -40, face: 'happy', away: false });
  key('belle', t67.t0 + 2.6, { at: [hx + 7.6, hz - 2.0], move: 2.4, yaw: -160 });
  key('belle', ln('R06_guest:8', 0, 0.4), { yaw: -30, face: 'excited' });
  const t610 = L('R06_guest:10');
  key('belle', t610.t0 + 0.1, { at: [hx + 6.4, hz - 4.2], move: 1.0, yaw: 0 });
  key('belle', t610.t0 + 1.2, { lie: 1, y: FY + 0.82, face: 'happy', book: true });
  key('beast', t67.t0 + 2.5, { vis: false }); key('father', t67.t0 + 2.5, { vis: false });

  // ---- R07 저녁마다: the father goes home; belle at the table; the beast comes every evening ------------------------------------
  const r7 = S.R07;
  key('belle', r7.tIn + 0.4, { away: false, lie: 0, book: false, at: [hx - 8.6, hz - 1.4], y: FY, yaw: 90, face: 'calm', move: 0.01, sit: 0 });
  key('father', r7.tIn + 0.4, { away: false, vis: true, at: [hx - 4.4, hz + 1.6], y: FY, yaw: 60, face: 'gentle', move: 0.01, sit: 0 });
  key('father', r7.tFirst + 0.3, { at: [hx + 9.3, hz - 6.6], move: 4.0, yaw: 150, away: true });
  key('father', r7.tFirst + 4.4, { vis: false });
  key('belle', r7.tFirst + 0.4, { yaw: 60 });
  key('belle', ln('R07_evenings:2', 0, 0.3), { sit: 1, yaw: 90 });
  const t73 = L('R07_evenings:3'), t74 = L('R07_evenings:4');
  key('beast', t73.t0 - 0.2, { vis: true, at: [hx + 9.3, hz - 6.6], y: FY, yaw: -130, move: 0.01, face: 'gentle' });
  key('beast', t73.t0 + 0.1, { at: [hx - 0.4, hz - 1.4], move: t74.t0 - t73.t0 + 1.0, yaw: -90 });
  key('beast', t74.t0 + 1.6, { sit: 1, yaw: -90 });
  key('beast', ln('R07_evenings:7', 0, 0), { face: 'sad' }); key('beast', ln('R07_evenings:8', 0, 0.5), { face: 'gentle' }); key('belle', ln('R07_evenings:8', 0, 0.5), { face: 'happy' });

  // ---- R08 거울과 반지 ---------------------------------------------------------------------------------------------------------
  const r8 = S.R08;
  key('belle', r8.tIn + 0.4, { sit: 0, at: [hx + 4.9, hz - 1.4], yaw: -105, face: 'calm', move: 0.01 });
  key('beast', r8.tIn + 0.4, { sit: 0, at: [hx + 7.9, hz + 1.2], yaw: -115, face: 'gentle', move: 0.01 });
  key('belle', ln('R08_mirror:2', 0, 0), { face: 'surprised' }); key('belle', ln('R08_mirror:4', 0, 0), { face: 'worried' });
  key('belle', ln('R08_mirror:6', 0, 0.2), { yaw: 60, face: 'sad' });
  key('beast', ln('R08_mirror:9', 0, 0.4), { offer: true }); key('beast', ln('R08_mirror:11', 1, 0.3), { offer: false });
  key('belle', ln('R08_mirror:12', 0, -0.6), { face: 'happy', yaw: 15 });

  // ---- R09 집에서 ---------------------------------------------------------------------------------------------------------------
  const r9 = S.R09;
  key('beast', r9.tIn + 0.5, { vis: false });
  key('belle', r9.tIn + 0.5, { away: false, at: [cx + 0.2, 1.4], y: 0, yaw: -50, face: 'calm', move: 0.01 });
  key('father', r9.tIn + 0.5, { away: false, vis: true, at: [cx - 2.2, 0.9], y: 0, yaw: 40, face: 'worried', move: 0.01, sick: true });
  key('sisa', r9.tIn + 0.5, { away: false, vis: true, at: [cx + 2.8, 1.5], yaw: -20, face: 'calm', move: 0.01 }); key('sisb', r9.tIn + 0.5, { away: false, vis: true, at: [cx + 4.2, 0.7], yaw: -30, face: 'calm', move: 0.01 });
  key('father', ln('R09_home:3', 0, 0), { sick: false, face: 'happy' });
  const t94 = L('R09_home:4');
  key('sisa', t94.t0 + 0.3, { at: [cx + 1.5, 1.9], move: 1.2, yaw: -70 }); key('sisb', t94.t0 + 0.5, { at: [cx + 2.0, 0.6], move: 1.2, yaw: -80 });
  key('belle', t94.t0 + 0.8, { yaw: 80 });
  key('sisa', ln('R09_home:5', 0, 0), { plead: true }); key('sisb', ln('R09_home:5', 0, 0), { plead: true });
  key('sisa', ln('R09_home:7', 0, 0), { plead: false }); key('sisb', ln('R09_home:7', 0, 0), { plead: false });
  const t97 = L('R09_home:7');
  key('father', t97.t0 + 0.3, { at: [cx - 2.0, -3.4], move: 2.4, yaw: 180, away: true }); key('father', t97.t0 + 2.8, { vis: false });
  key('sisa', t97.t0 + 0.6, { at: [cx - 1.8, -3.4], move: 2.6, yaw: 180, away: true }); key('sisa', t97.t0 + 3.3, { vis: false });
  key('sisb', t97.t0 + 0.9, { at: [cx - 2.1, -3.4], move: 2.8, yaw: 180, away: true }); key('sisb', t97.t0 + 3.8, { vis: false });
  key('belle', t97.t0 + 2.0, { at: [cx - 0.4, -2.9], move: 2.2, yaw: 0 });
  key('belle', t97.t0 + 4.4, { sit: 1, face: 'sleep' });
  key('belle', ln('R09_home:9', 0, 0), { face: 'surprised', sit: 0.6 });
  key('belle', ln('R09_home:10', 0, 0.3), { ring: true, face: 'calm' });
  key('belle', ln('R09_home:10', 0, 2.2), { face: 'sleep', sit: 1, ring: false });

  // ---- R10 샘가의 야수 ---------------------------------------------------------------------------------------------------------
  const r10 = S.R10;
  for (const a of ['father', 'sisa', 'sisb']) key(a, r10.tIn + 0.6, { vis: false });
  key('beast', r10.tIn + 0.6, { vis: true, at: [gx + 1.8, gz + 4.6], y: 0, yaw: 0, face: 'sleep', lie: 1, sit: 0, move: 0.01 });
  key('belle', r10.tIn + 0.6, { at: [gx - 9.5, 6.4], y: 0, sit: 0, yaw: 90, face: 'surprised', move: 0.01 });
  const t102 = L('R10_spring:2');
  key('belle', ln('R10_spring:1', 0.55), { face: 'worried' });
  key('belle', t102.t0 + 0.2, { at: [gx + 4.6, gz + 5.2], move: 2.6, yaw: -110, run: true });
  key('belle', t102.t0 + 2.9, { kneel: 1, run: false });
  key('belle', ln('R10_spring:4', 0, 0.3), { scoop: true }); key('belle', ln('R10_spring:4', 1, 0.2), { scoop: false });
  key('beast', ln('R10_spring:5', 0, -0.4), { face: 'sad', lie: 0.75 });
  key('beast', ln('R10_spring:6', 0, 0), { face: 'gentle' }); key('belle', ln('R10_spring:6', 0, 0), { face: 'gentle' });
  const tShine = ln('R10_spring:7', 0, 1.15);
  key('beast', tShine, { vis: false });
  key('prince', tShine, { vis: true, at: [gx + 2.4, gz + 4.4], y: 0, yaw: 65, face: 'happy', move: 0.01 });
  key('belle', tShine + 0.4, { kneel: 0, face: 'surprised' });

  // ---- R11 왕자님 ---------------------------------------------------------------------------------------------------------------
  const r11 = S.R11;
  key('belle', r11.tFirst, { face: 'surprised' });
  key('belle', ln('R11_prince:2', 0, 0.2), { rub: true }); key('belle', ln('R11_prince:2', 0.55), { rub: false, face: 'excited' });
  key('belle', ln('R11_prince:3', 0, 0), { face: 'happy' });
  const t115 = L('R11_prince:5'), t116 = L('R11_prince:6');
  const SPIN = { t0: t115.t0 + 0.3, t1: t115.t1 + 0.5, c: [gx + 3.5, gz + 4.8], r: 1.05 };
  key('belle', SPIN.t0, { spin: 0 }); key('prince', SPIN.t0, { spin: Math.PI });
  key('belle', SPIN.t1 + 0.1, { spin: null, at: [gx + 4.6, gz + 5.0], move: 0.01, yaw: -100 }); key('prince', SPIN.t1 + 0.1, { spin: null, at: [gx + 2.4, gz + 4.6], move: 0.01, yaw: 80 });
  key('father', t116.t0, { away: false, vis: true, at: [gx - 12, 6.2], y: 0, sit: 0, sick: false, yaw: 90, face: 'excited', move: 0.01 });
  key('sisa', t116.t0, { away: false, vis: true, at: [gx - 13.4, 5.2], yaw: 90, face: 'excited', move: 0.01, plead: false }); key('sisb', t116.t0, { away: false, vis: true, at: [gx - 14.6, 6.6], yaw: 90, face: 'excited', move: 0.01, plead: false });
  key('father', t116.t0 + 0.1, { at: [gx - 0.4, 5.6], move: 3.0, yaw: 60, run: true }); key('sisa', t116.t0 + 0.2, { at: [gx - 1.9, 4.3], move: 3.1, yaw: 60, run: true }); key('sisb', t116.t0 + 0.3, { at: [gx - 2.6, 6.3], move: 3.2, yaw: 50, run: true });
  for (const a of ['father', 'sisa', 'sisb']) key(a, t116.t0 + 3.6, { run: false, face: 'happy' });
  key('belle', L('R11_prince:7').t0, { face: 'happy', yaw: -30 }); key('prince', L('R11_prince:7').t0, { yaw: 20 });

  // ---- evaluating the keys ------------------------------------------------------------------------------------------------
  for (const a of ACT) {
    KEYS[a].sort((p, q) => p.t - q.t);
    let pos = null, st = {};
    for (const k of KEYS[a]) { k.from = pos; if (k.at) pos = k.at; }
  }
  const SIZE = { belle: 1, father: 1.08, sisa: 1, sisb: 0.98, beast: 1.4, prince: 1.12, horse: 1 };
  const stateOf = (a, t) => {
    const ks = KEYS[a]; const s = { vis: true, at: [0, 0], yaw: 0, y: 0, face: 'calm', walking: 0, dist: 0 };
    let lastAt = null, lastYawT = -9, prevYaw = 0;
    for (const k of ks) {
      if (k.t > t) break;
      for (const [n, v] of Object.entries(k)) if (n !== 't' && n !== 'at' && n !== 'move' && n !== 'from' && n !== 'yaw') s[n] = v;
      if (k.at) lastAt = k;
      if (k.yaw !== undefined) { prevYaw = s.yaw; s.yaw = k.yaw; lastYawT = k.t; }
    }
    if (lastAt) {
      const mv = lastAt.move || 0, u = mv > 0.02 ? clamp((t - lastAt.t) / mv) : 1, from = lastAt.from || lastAt.at;
      const e = ease.io(u);
      s.at = [lerp(from[0], lastAt.at[0], e), lerp(from[1], lastAt.at[1], e)];
      if (u < 1 && mv > 0.02) {
        s.walking = Math.min(1, u / 0.08, (1 - u) / 0.08);
        const len = Math.hypot(lastAt.at[0] - from[0], lastAt.at[1] - from[1]);
        s.dist = e * len; s.travelYaw = yawTo(from, lastAt.at);
      }
    }
    // a turn takes half a second
    const turn = ease.io(clamp((t - lastYawT) / 0.5));
    s.yawNow = deg(lerpAngle(rad(prevYaw), rad(s.yaw), turn));
    if (s.walking > 0 && s.travelYaw !== undefined) s.yawNow = deg(lerpAngle(rad(s.yawNow), rad(s.travelYaw), Math.min(1, s.walking * 1.5)));
    return s;
  };

  // ---- one moment ----------------------------------------------------------------------------------------------------------
  const _v = new THREE.Vector3(), _q = new THREE.Quaternion();
  const posOf = {};
  const sparkleT = tShine;
  const update = (t) => {
    const sp = D.speaking(t);
    const hs = stateOf('horse', t), horse = cast.horse;
    horse.group.visible = hs.vis !== false;
    horse.group.position.set(hs.at[0], 0, hs.at[1]); horse.group.rotation.y = rad(hs.yawNow);
    horse.pose({ phase: hs.dist / 0.55, amp: hs.walking, nod: 3 * Math.sin(t * 0.8) });
    posOf.horse = [hs.at[0], 0, hs.at[1]];
    for (const a of ['belle', 'father', 'sisa', 'sisb', 'beast', 'prince']) {
      const P = cast[a], s = stateOf(a, t), me = sp && sp.who === a ? sp : null;
      P.group.visible = s.vis !== false;
      if (!P.group.visible) { posOf[a] = null; continue; }
      let x = s.at[0], y = s.y || 0, z = s.at[1], yaw = s.yawNow;
      if (s.ride) { horse.group.updateMatrixWorld(true); horse.saddle.getWorldPosition(_v); x = _v.x; y = _v.y - 0.62 * P.S - 0.05; z = _v.z; yaw = hs.yawNow; }
      if (s.spin !== undefined && s.spin !== null) { const k = ease.io(clamp((t - SPIN.t0) / (SPIN.t1 - SPIN.t0))), ang = s.spin + k * TAU * 1.5; x = SPIN.c[0] + Math.sin(ang) * SPIN.r; z = SPIN.c[1] + Math.cos(ang) * SPIN.r; yaw = deg(ang) + 180; }
      // the face: the seg's emotion while speaking, else the keyed face
      let face = s.face || 'calm';
      if (me) { const g = me.seg; face = SEG_FACE[`${g.line.id}:${a}`] || EMO[g.emotion] || (s.face === 'sleep' ? 'calm' : (s.face || 'calm')); if (face === 'firm') face = 'pout'; }
      if (a === 'beast' && face === 'firm') face = 'pout';
      const blink = ((t * 0.37 + 0.43 + ACT.indexOf(a) * 0.29) % 1) < 0.035 && face !== 'sleep' && face !== 'happy';
      P.setFace(blink ? 'sleep' : face, me ? me.open : false);
      // the head turns to whoever speaks (or the lens)
      let headYaw = 0, headPitch = 0;
      if (sp && sp.who !== a && posOf[sp.who] && cast[sp.who] && cast[sp.who].group.visible) { const o = posOf[sp.who]; headYaw = clamp(((deg(Math.atan2(o[0] - x, o[2] - z)) - yaw + 540) % 360) - 180, -45, 45); }
      if (me) headPitch = -2 - 3 * me.level;
      const w = s.walking || 0, run = s.run ? 1 : 0, ph = (s.dist || 0) / (run ? 0.75 : 0.5) * Math.PI;
      const breath = Math.sin(t * 1.7 + a.length) * 1.2;
      const pose = { y: w * (run ? 0.09 : 0.05) * Math.abs(Math.sin(ph)), lean: 2 + w * (run ? 14 : 4) + breath * 0.4, step: w * Math.sin(ph), headYaw, headPitch: headPitch + (s.nod ? 10 * Math.max(0, Math.sin(t * 6)) : 0),
        armL: [w * 30 * Math.sin(ph + Math.PI), 4], armR: [w * 30 * Math.sin(ph), 4], sit: s.sit || 0, kneel: s.kneel || 0, headRoll: me ? 2 * Math.sin(t * 2.1) : 0 };
      if (s.sweep) { const k = Math.sin(t * 4.2); pose.armR = [38 + 18 * k, 34]; pose.armL = [42 + 14 * k, 40]; pose.lean = 10; pose.headRoll = 6 * Math.sin(t * 2.1); }
      if (s.wave) { pose.armR = [160, -6 + 14 * Math.sin(t * 9)]; }
      if (s.reach) pose.armR = [70, 10];
      if (s.rose && !s.hold) pose.armR = [32, 18];
      if (s.hold) { pose.armR = [48, 30]; pose.armL = [10, 4]; }
      if (s.eat) { const k = Math.max(0, Math.sin(t * 5)); pose.armR = [70 + 50 * k, 30]; pose.headPitch = 6; }
      if (s.gasp) { pose.armL = [60, 40]; pose.armR = [60, 40]; pose.lean = -6; }
      if (s.plead) { pose.armL = [62, 52]; pose.armR = [62, 52]; pose.headRoll = 8; pose.lean = 6; }
      if (s.offer) { pose.armR = [64, 16]; }
      if (s.scoop) { const k = Math.max(0, Math.sin((t - 0.2) * 3)); pose.armL = [60 + 20 * k, 50]; pose.armR = [60 + 20 * k, 50]; pose.lean = 18; }
      if (s.rub) { const k = Math.sin(t * 12); pose.armL = [150, 58 + 6 * k]; pose.armR = [150, 58 - 6 * k]; pose.headPitch = 4; }
      if (s.ring) pose.armR = [70, 20];
      if (s.book) { pose.armL = [70, 40]; pose.armR = [70, 40]; }
      if (s.heavy) { pose.y += 0.05 * w * Math.abs(Math.sin(ph)); pose.lean = 8; pose.armL = [12 + 18 * w * Math.sin(ph + Math.PI), 2]; pose.armR = [12 + 18 * w * Math.sin(ph), 2]; }
      if (s.sick) { pose.lean = 9; pose.headPitch = 8; pose.headRoll = -4; }
      if (s.shake) { pose.x = 0.012 * s.shake * Math.sin(t * 57); pose.z = 0.01 * s.shake * Math.sin(t * 49 + 1); }
      if (s.ride) { pose.astride = true; pose.lean = 4; pose.armL = [42, 20]; pose.armR = [42, 20]; }
      if (s.lie) { pose.roll = -84 * s.lie; pose.y = (pose.y || 0) - 0.62 * 0.72 * s.lie + 0.04; pose.headRoll = 10 * s.lie; pose.armR = [60, 0]; }
      if (s.lie && a === 'belle') { pose.roll = 0; pose.lean = -74 * s.lie; pose.y = -0.3 * s.lie; }
      if (s.kneel) { pose.lean = 10 + (s.scoop ? 10 : 0); }
      // cheat to the lens: a paper figure never turns edge-on (body within +-55 deg of the lens, the face within +-58)
      if (!s.away && !s.ride && (s.spin === undefined || s.spin === null)) { const w0 = ((yaw + 540) % 360) - 180; yaw = clamp(w0, -55, 55); }
      if (!s.away) pose.headYaw = clamp(pose.headYaw, -58 - (((yaw + 540) % 360) - 180), 58 - (((yaw + 540) % 360) - 180));
      P.group.position.set(x, y, z); P.group.rotation.y = rad(yaw); P.pose(pose);
      posOf[a] = [x, y, z];
      if (a === 'father' && P.hat) P.hat.visible = t < tHat || t > r4.tOut;
    }
    // props
    props.update(t, { posOf, cast, stateOf });
  };

  // ---- the sets --------------------------------------------------------------------------------------------------------------
  stage.wave('cottage', 0.3, true);
  stage.wave('cottage', r3.tIn + 0.6, false);
  stage.wave('forest', r3.tIn + 0.8, true);
  stage.wave('garden', L('R03_snow:4').t0 + 0.6, true);
  stage.wave('forest', L('R03_snow:8').t0, false);
  stage.wave('hall', L('R03_snow:8').t0 - 0.4, true);
  stage.wave('roses', ln('R04_garden:2', 0, 0.8), true, { spread: 3 });
  stage.wave('hall', r4.tIn + 1.2, false);
  stage.wave('cottage', r5.tIn + 0.6, true);
  stage.wave('garden', r5.tIn + 0.4, false);
  stage.wave('roses', r5.tIn + 0.2, false);
  stage.wave('cottage', r6.tIn + 0.4, false);
  stage.wave('garden', r6.tIn + 0.9, true);
  stage.wave('roses', r6.tIn + 1.6, true);
  stage.wave('hall', t67.t0 + 0.6, true);
  stage.wave('vases', ln('R06_guest:8', 0, 1.2), true, { spread: 4 });
  stage.wave('garden', r7.tIn + 0.4, false); stage.wave('roses', r7.tIn + 0.3, false);
  stage.wave('hall', r9.tIn + 0.4, false); stage.wave('vases', r9.tIn + 0.2, false);
  stage.wave('cottage', r9.tIn + 0.8, true);
  stage.wave('dream', ln('R09_home:8', 0, 0.2), true, { spread: 2 });
  stage.wave('dream', L('R09_home:9').t0 + 0.6, false);
  stage.wave('cottage', r10.tIn + 0.4, false);
  stage.wave('garden', r10.tIn + 0.9, true); stage.wave('roses', r10.tIn + 1.6, true);
  stage.wave('sparkle', tShine - 0.1, true, { spread: 0.6 });
  stage.wave('sparkle', tShine + 2.2, false);

  // ---- the lens ----------------------------------------------------------------------------------------------------------------
  const HEAD = { belle: 2.05, father: 2.2, sisa: 2.05, sisb: 2.0, beast: 2.85, prince: 2.3 };
  const smoothPos = (a, t, w = 0.6) => { const o = [0, 0, 0]; let n = 0; for (let i = 0; i < 5; i++) { const tt = t - w * i / 4; update0(tt); const p = posOf[a]; if (p) { o[0] += p[0]; o[1] += p[1]; o[2] += p[2]; n++; } } return n ? o.map((v) => v / n) : null; };
  // the positions without posing (a light copy of update for the lens: where each actor's feet are)
  const where = (a, t) => { const s = stateOf(a, t); if (s.vis === false) return null; if (s.ride) { const h = stateOf('horse', t); return [h.at[0], 1.0, h.at[1]]; } if (s.spin !== undefined && s.spin !== null) return [SPIN.c[0], 0, SPIN.c[1]]; return [s.at[0], s.y || 0, s.at[1]]; };
  const update0 = () => {};
  const follow = (a, dy = 1.4, dx = 0, w = 0.8) => (t) => { const o = [0, 0, 0]; let n = 0; for (let i = 0; i < 5; i++) { const p = where(a, t - w * i / 4); if (p) { o[0] += p[0]; o[1] += p[1]; o[2] += p[2]; n++; } } return n ? [o[0] / n + dx, o[1] / n + dy, o[2] / n] : [0, dy, 0]; };
  const groupAt = (names, t) => { const ps = names.map((a) => where(a, t)).filter(Boolean); if (!ps.length) return null; const c = [0, 0, 0]; for (const p of ps) { c[0] += p[0] / ps.length; c[2] += p[2] / ps.length; } let r = 0; for (const p of ps) r = Math.max(r, Math.hypot(p[0] - c[0], p[2] - c[2])); return { c, r }; };
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const SETCAM = {
    cottage: { at: [cx - 1.5, 1.6, -0.5], yaw: -4, pitch: 36, dist: 34 },
    forest: { at: [-2, 2.0, 0.5], yaw: 0, pitch: 34, dist: 34, exposure: 0.66 },
    garden: { at: [gx, 3.0, gz - 3.0], yaw: 2, pitch: 30, dist: 40 },
    hall: { at: [hx, 2.0, hz - 2.0], yaw: 0, pitch: 38, dist: 36 },
  };
  const shots = [{ name: 'wide: the cottage rises', t: 0, move: 0, ...SETCAM.cottage, dist: 44, pitch: 42, drift: { dist: -0.25, yaw: 0.1 } }];
  const PRESENT = (t) => ['belle', 'father', 'sisa', 'sisb', 'beast', 'prince'].filter((a) => where(a, t));
  const SPECIAL = {};
  const sh = (id, o) => { SPECIAL[id] = o; };
  // hand-made shots where the story shows something
  sh('R01_cottage:4', { at: [cx - 4, 1.6, 1.2], yaw: -6, pitch: 32, dist: 28 });
  sh('R01_cottage:5', { at: [cx - 2, 2.6, -4.0], yaw: 14, pitch: 22, dist: 18, exposure: 0.8 });
  sh('R02_rose:1', { at: [cx + 0.2, 1.4, 1.6], yaw: 0, pitch: 28, dist: 24 });
  sh('R02_rose:8', { at: (t) => { const p = where('father', t) || [cx, 0, 0]; return [p[0] - 0.6, 1.6, p[2]]; }, yaw: -12, pitch: 24, dist: 16 });
  sh('R02_rose:9', { at: follow('horse', 1.6, 0, 1.4), yaw: -14, pitch: 26, dist: 22 });
  sh('R02_rose:10', { at: follow('belle', 1.5, 3.0), yaw: -18, pitch: 22, dist: 17, focus: follow('belle', 1.8) });
  sh('R03_snow:1', { at: follow('horse', 1.6, 0, 1.6), yaw: 6, pitch: 26, dist: 26, exposure: 0.62 });
  sh('R03_snow:2', { at: follow('horse', 1.8, 0, 1.6), yaw: -8, pitch: 22, dist: 18, exposure: 0.6 });
  sh('R03_snow:3', { at: follow('horse', 1.8, 0, 1.6), yaw: 14, pitch: 30, dist: 28, exposure: 0.58 });
  sh('R03_snow:4', { at: follow('horse', 1.8, 0, 1.6), yaw: -4, pitch: 20, dist: 16, exposure: 0.6 });
  sh('R03_snow:5', { at: [gx - 2, 4.5, gz - 10], yaw: -26, pitch: 16, dist: 44, exposure: 0.62, focus: [gx, 4, gz - 11] });
  sh('R03_snow:6', { at: [gx, 5.0, gz - 8], yaw: -8, pitch: 22, dist: 36, exposure: 0.66 });
  sh('R03_snow:7', { at: [gx, 2.8, gz - 9], yaw: 4, pitch: 14, dist: 17, exposure: 0.68, focus: [gx, 2.2, gz - 10.6] });
  sh('R03_snow:8', { at: [hx - 1, 1.8, hz - 1], yaw: 0, pitch: 36, dist: 30, exposure: 0.74 });
  sh('R03_snow:10', { at: [hx - 4.5, 1.6, hz - 0.6], yaw: 0, pitch: 30, dist: 15, exposure: 0.76 });
  sh('R03_snow:11', { at: [hx - 9.0, 1.4, hz - 3.6], yaw: 18, pitch: 26, dist: 13, exposure: 0.7 });
  sh('R04_garden:1', { at: follow('father', 1.6, 0, 1.0), yaw: -6, pitch: 26, dist: 22 });
  sh('R04_garden:2', { at: [gx - 1.6, 1.4, gz - 1.0], yaw: 0, pitch: 24, dist: 15 });
  sh('R04_garden:3', { at: [gx - 1.5, 1.2, gz - 1.2], yaw: 6, pitch: 22, dist: 11.5 });
  sh('R04_garden:5', { at: [gx - 2.6, 1.6, gz - 0.6], yaw: 18, pitch: 20, dist: 9.5 });
  sh('R04_garden:6', { at: (t) => { const b = where('beast', t) || [gx + 8, 0, -5]; return [lerp(b[0], gx - 1.4, 0.35), 2.0, lerp(b[2], gz - 0.4, 0.35)]; }, yaw: 4, pitch: 22, dist: 22 });
  sh('R04_garden:7', { at: [gx + 1.0, 2.0, gz - 0.2], yaw: 0, pitch: 18, dist: 19 });
  sh('R04_garden:10', { at: [gx - 1.2, 0.9, gz - 0.2], yaw: -10, pitch: 30, dist: 10 });
  sh('R04_garden:13', { at: [gx + 0.8, 1.8, gz], yaw: 6, pitch: 22, dist: 18 });
  sh('R05_resolve:1', { at: follow('father', 1.6, 0, 1.2), yaw: 8, pitch: 26, dist: 20 });
  sh('R05_resolve:2', { at: [cx + 0.6, 1.5, 1.2], yaw: 0, pitch: 26, dist: 21 });
  sh('R05_resolve:4', { at: [cx + 3.3, 1.7, 1.0], yaw: -10, pitch: 18, dist: 11 });
  sh('R05_resolve:8', { at: [cx - 1.3, 1.6, 1.2], yaw: 6, pitch: 20, dist: 11 });
  sh('R06_guest:1', { at: (t) => { const p = where('belle', t) || [gx, 0, 0]; return [lerp(p[0], gx, 0.4), 1.8, 2.0]; }, yaw: 0, pitch: 26, dist: 26 });
  sh('R06_guest:2', { at: [gx + 1.2, 1.9, 1.4], yaw: 0, pitch: 22, dist: 20 });
  sh('R06_guest:7', { at: [hx + 5, 1.6, hz - 3], yaw: -8, pitch: 32, dist: 24, exposure: 0.8 });
  sh('R06_guest:8', { at: [hx + 7.4, 2.8, hz - 6.5], yaw: -10, pitch: 14, dist: 12, exposure: 0.8, focus: [hx + 9.3, 2.5, hz - 7.4] });
  sh('R06_guest:9', { at: [hx + 6.0, 1.0, hz - 0.2], yaw: 4, pitch: 24, dist: 10, exposure: 0.8 });
  sh('R06_guest:10', { at: [hx + 6.4, 1.4, hz - 4.0], yaw: 4, pitch: 34, dist: 13, exposure: 0.8 });
  sh('R07_evenings:1', { at: [hx + 1, 1.8, hz - 2], yaw: 0, pitch: 34, dist: 30, exposure: 0.76 });
  sh('R07_evenings:2', { at: [hx - 6.4, 1.4, hz - 1.0], yaw: 8, pitch: 24, dist: 14, exposure: 0.74 });
  sh('R07_evenings:3', { at: [hx + 2, 1.8, hz - 2], yaw: -6, pitch: 30, dist: 26, exposure: 0.74 });
  sh('R07_evenings:4', { at: [hx - 4.5, 1.6, hz - 1.0], yaw: 0, pitch: 22, dist: 16, exposure: 0.74 });
  sh('R07_evenings:5', { at: [hx - 4.6, 1.5, hz - 1.3], yaw: 0, pitch: 16, dist: 17.5, exposure: 0.74, band: 0.5 });
  sh('R07_evenings:6', 'hold'); sh('R07_evenings:7', 'hold');
  sh('R07_evenings:8', { at: [hx - 4.5, 1.6, hz - 1.0], yaw: 0, pitch: 26, dist: 19, exposure: 0.74 });
  sh('R07_evenings:9', { at: [hx, 2.6, hz - 4], yaw: 0, pitch: 24, dist: 30, exposure: 0.7 });
  sh('R08_mirror:1', { at: [hx + 6.0, 1.8, hz - 0.6], yaw: -6, pitch: 26, dist: 17, exposure: 0.66 });
  sh('R08_mirror:2', { at: [hx + 3.6, 2.0, hz - 2.0], yaw: 8, pitch: 16, dist: 9.5, exposure: 0.66, focus: [hx + 3.2, 2.2, hz - 2.4] });
  sh('R08_mirror:3', { at: [hx + 3.2, 2.2, hz - 2.4], yaw: -12, pitch: 10, dist: 7.0, exposure: 0.68 });
  sh('R08_mirror:4', { at: [hx + 3.2, 2.2, hz - 2.4], yaw: -8, pitch: 8, dist: 5.6, exposure: 0.68 });
  sh('R08_mirror:5', { at: [hx + 4.9, 1.75, hz - 1.4], yaw: -20, pitch: 8, dist: 6.0, exposure: 0.66, band: 0.45 });
  sh('R08_mirror:12', { at: [hx + 4.9, 1.75, hz - 1.4], yaw: -8, pitch: 8, dist: 6.0, exposure: 0.66, band: 0.45 });
  sh('R08_mirror:6', { at: [hx + 6.2, 1.8, hz - 0.2], yaw: -10, pitch: 22, dist: 14, exposure: 0.66 });
  sh('R08_mirror:11', { at: [hx + 6.45, 1.05, hz + 1.15], yaw: -10, pitch: 24, dist: 4.6, exposure: 0.7, band: 0.5 });
  sh('R09_home:1', { at: [cx + 0.6, 1.5, 1.2], yaw: 0, pitch: 28, dist: 22 });
  sh('R09_home:4', { at: [cx + 1.6, 1.5, 1.2], yaw: 0, pitch: 24, dist: 15 });
  sh('R09_home:7', { at: [cx - 1.5, 2.0, -1.5], yaw: -4, pitch: 30, dist: 26, exposure: 0.52 });
  sh('R09_home:8', { at: [cx - 0.4, 2.8, -2.6], yaw: 4, pitch: 18, dist: 13, exposure: 0.52 });
  sh('R09_home:9', { at: [cx - 0.4, 1.5, -2.6], yaw: 0, pitch: 18, dist: 9.5, exposure: 0.55 });
  sh('R09_home:10', { at: [cx - 0.4, 1.3, -2.6], yaw: 6, pitch: 22, dist: 11, exposure: 0.5 });
  sh('R10_spring:1', { at: [gx + 1, 1.6, gz + 3.6], yaw: 0, pitch: 26, dist: 24 });
  sh('R10_spring:2', { at: follow('belle', 1.2, 1.5, 1.0), yaw: -6, pitch: 22, dist: 17 });
  sh('R10_spring:4', { at: [gx + 3.4, 1.1, gz + 4.8], yaw: 4, pitch: 26, dist: 9 });
  sh('R10_spring:7', { at: [gx + 3.0, 1.8, gz + 4.6], yaw: 0, pitch: 18, dist: 13 });
  sh('R11_prince:1', { at: [gx + 3.4, 1.9, gz + 4.6], yaw: 0, pitch: 18, dist: 13 });
  sh('R11_prince:5', { at: [gx + 3.5, 1.6, gz + 4.8], yaw: 0, pitch: 26, dist: 14 });
  sh('R11_prince:6', { at: [gx - 2, 1.6, gz + 4.6], yaw: 0, pitch: 26, dist: 26 });
  sh('R11_prince:7', { at: [gx + 0.5, 2.6, gz + 2.0], yaw: 0, pitch: 30, dist: 34, drift: { dist: 0.3, yaw: 0.2 } });
  const setAt = (sc) => (sc.set === 'snow_forest' ? 'forest' : sc.set === 'garden' ? 'garden' : (sc.set === 'dining' || sc.set === 'room') ? 'hall' : 'cottage');
  let flip = 1;
  for (const sc of tl.scenes) {
    const setName = setAt(sc);
    if (sc.index > 0) shots.push({ name: `${sc.key}: establish`, t: sc.tIn, move: Math.max(2.2, sc.lead * 0.9), ...SETCAM[setName], drift: { dist: -0.2, yaw: 0.15 } });
    let prevWho = null;
    for (const Ln of sc.lines) {
      const id = Ln.id, g0 = Ln.segs[0], who = g0.who, mid = (Ln.t0 + Ln.t1) / 2;
      const exp = SETCAM[setName].exposure ?? 0.82;
      if (SPECIAL[id] === 'hold') { prevWho = null; continue; }
      if (SPECIAL[id]) { shots.push({ name: id, t: Ln.t0 - 0.5, move: 1.6, exposure: exp, ...SPECIAL[id] }); prevWho = null; continue; }
      if (who !== 'nar' && cast[who]) {
        if (who === prevWho) continue;
        prevWho = who;
        const p = where(who, mid); if (!p) continue;
        const s = stateOf(who, mid), fy = clamp((((s.yawNow ?? 0) + 540) % 360) - 180, -55, 55) * 0.55;   // the body's own cheat (wrapped, then clamped)
        const hh = HEAD[who] * (s.sit ? 0.82 : 1) * (s.kneel ? 0.84 : 1) + (p[1] || 0);
        flip = -flip;
        const multi = Ln.segs.length > 1 && Ln.segs[1].who !== who && cast[Ln.segs[1].who];
        if (multi) { const q = where(Ln.segs[1].who, mid) || p; shots.push({ name: `${id}: two`, t: Ln.t0 - 0.75, move: 1.0, at: [(p[0] + q[0]) / 2, hh - 0.5, (p[2] + q[2]) / 2], yaw: fy, pitch: 16, dist: 12, exposure: exp }); continue; }
        shots.push({ name: `${id}: ${who}`, t: Ln.t0 - 0.75, move: 1.0, at: [p[0], hh - 0.55, p[2]], focus: [p[0], hh - 0.2, p[2]], yaw: fy + flip * 6, pitch: who === 'beast' ? 14 : 12, dist: who === 'beast' ? 10.5 : 8.2, exposure: exp, band: 0.42, drift: { dist: -0.06, yaw: flip * 0.3 } });
      } else {
        prevWho = null;
        const G = groupAt(PRESENT(mid), mid); if (!G) continue;
        const k = (Ln.index % 3);
        shots.push({ name: `${id}: nar`, t: Ln.t0 - 0.5, move: 1.8, at: [G.c[0], 1.5 + (G.c[1] || 0), G.c[2]], yaw: [0, -10, 10][k], pitch: [26, 22, 30][k], dist: Math.max(15, G.r * 3.0 + 12) + [0, -2, 3][k], exposure: exp, drift: { dist: -0.12, yaw: 0.2 * flip } });
      }
    }
  }
  shots.sort((p, q) => p.t - q.t);
  // shots too close together: the later one wins (no camera jitter)
  for (let i = shots.length - 1; i > 0; i--) if (shots[i].t - shots[i - 1].t < 0.5 && i - 1 > 0) shots.splice(i - 1, 1);

  // a thud for the beast's steps
  const STEPS = [ln('R04_garden:7', 0, 0.05), ln('R04_garden:7', 0, 0.6)];
  const shake = (t) => { let y = 0; for (const te of STEPS) y += quiver(t, te, 0.09, 7, 8); y += quiver(t, ln('R04_garden:6', 0, 1.6), 0.03, 7, 8); return y ? [0, y, 0] : null; };

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  const cottageRuns = [[0, r3.tIn + 1.0], [r5.tIn + 0.5, r6.tIn + 1.0], [r9.tIn + 0.6, r10.tIn + 1.0]];
  for (const [a, b] of cottageRuns) { D.loop('amb.breeze', a, b, { gain_db: -4, fadeIn: 1.4, fadeOut: 1.8 }); D.loop('amb.birds_day', a, Math.min(b, a === r9.tIn + 0.6 ? L('R09_home:7').t0 : b), { gain_db: -7, fadeIn: 2, fadeOut: 2 }); }
  D.loop('amb.breeze', r3.tIn + 0.8, L('R03_snow:8').t0, { gain_db: 0, fadeIn: 1.4, fadeOut: 1.4 });
  D.loop('amb.breeze', r4.tIn, r5.tIn + 0.8, { gain_db: -6 }); D.loop('amb.breeze', r6.tIn + 0.6, L('R06_guest:7').t0 + 1, { gain_db: -6 }); D.loop('amb.breeze', r10.tIn + 0.6, END - 0.4, { gain_db: -6 });
  D.loop('amb.birds_day', r10.tIn + 0.6, END - 0.4, { gain_db: -9, fadeIn: 3 });
  D.sound('amb.gust', ln('R01_cottage:5', 0, 0.6), { gain_db: -2 }); D.sound('amb.gust', ln('R03_snow:4', 0, 0.2), { gain_db: 0 }); D.sound('amb.gust', ln('R03_snow:4', 0, 2.2), { gain_db: -3 });
  D.loop('music.home', 0.4, r3.tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', r3.tIn + 0.8, L('R03_snow:5').t0, { gain_db: -7, fadeIn: 2, fadeOut: 1.2 });
  D.loop('music.home', L('R03_snow:6').t0, r4.tIn + 0.5, { gain_db: -8, fadeIn: 2, fadeOut: 2 });
  D.loop('music.wolf', L('R04_garden:6').t0 - 0.4, r4.tOut, { gain_db: -7, fadeIn: 1.8, fadeOut: 2 });
  D.loop('music.home', r5.tIn + 0.4, r6.tIn + 0.6, { gain_db: -6, fadeIn: 1.8, fadeOut: 2 });
  D.loop('music.build', r6.tIn + 0.8, r8.tOut, { gain_db: -9, fadeIn: 2, fadeOut: 2.4 });
  D.loop('music.home', r9.tIn + 0.5, L('R09_home:7').t0, { gain_db: -6, fadeIn: 1.8, fadeOut: 2 });
  D.loop('music.wolf', L('R09_home:8').t0 - 0.2, r10.tIn + 1, { gain_db: -10, fadeIn: 1.6, fadeOut: 2 });
  D.loop('music.home', tShine - 0.2, END - 0.6, { gain_db: -4, fadeIn: 1.2, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(r3.tIn + 0.8, 3); flaps(L('R03_snow:4').t0 + 0.6, 3); flaps(L('R03_snow:8').t0 - 0.4, 3); flaps(r5.tIn + 0.6, 3); flaps(r6.tIn + 0.9, 3); flaps(t67.t0 + 0.6, 3); flaps(r9.tIn + 0.8, 3); flaps(r10.tIn + 0.9, 3);
  flaps(r3.tIn + 0.6, 2, 'paper.fold_down'); flaps(r4.tIn + 1.2, 2, 'paper.fold_down', -6); flaps(r5.tIn + 0.4, 2, 'paper.fold_down', -6); flaps(r7.tIn + 0.4, 2, 'paper.fold_down', -6); flaps(r9.tIn + 0.4, 2, 'paper.fold_down', -6);
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', t14.t0 + 1.2 + k * 0.7, { gain_db: -6 });
  D.sound('sm.paper_rustle', ln('R01_cottage:8', 0, 0.4), { gain_db: -4 }); D.sound('sm.paper_rustle', ln('R01_cottage:8', 0, 1.9), { gain_db: -6 });
  D.sound('wc.boing', t28.t0 + 1.8, { gain_db: -6 });
  for (let k = 0; k < 8; k++) D.sound('paper.pat', t29.t0 + 0.4 + k * 0.42, { gain_db: -3 - k });
  for (let k = 0; k < 10; k++) D.sound('paper.pat', r3.tFirst + 0.3 + k * 0.62, { gain_db: -6 });
  D.sound('tn.squeak', ln('R03_snow:7', 0, 0.4), { gain_db: -6, rate: 0.7 });
  D.sound('ui.pop', tPluck, { gain_db: -2 });
  D.sound('wolf.flop', STEPS[0], { gain_db: 2 }); D.sound('wolf.flop', STEPS[1], { gain_db: 1 }); D.sound('build.brick', STEPS[0] + 0.02, { gain_db: -6 });
  D.sound('paper.pat', tHat + 0.35, { gain_db: 0 });
  D.sound('wg.pop', tShine, { gain_db: -2 }); D.sound('wc.bubble', tShine + 0.2, { gain_db: -6 });
  D.sound('wg.tiptoe', t74.t0 + 0.3, { gain_db: -4 });
  D.sound('sm.scurry', t102.t0 + 0.3, { gain_db: -3 }); D.sound('paper.pat', t102.t0 + 2.9, { gain_db: 0 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -5 }); D.sound('spk.bird_robin', r10.tIn + 3.0, { gain_db: -6 }); D.sound('spk.bird_finch', L('R11_prince:7').t0 + 1.0, { gain_db: -5 });

  const _h = new THREE.Vector3(), v3 = (v) => [v.x, v.y, v.z];
  const speakerPoint = (who) => { const P = cast[who]; if (!P) return null; return [[0, 0.3, 0.2], [-0.15, 0.32, 0.2], [0.15, 0.32, 0.2], [0, 0.12, 0.3]].map((p) => v3(P.headPoint(p[0], p[1], p[2], _h))); };
  return { update, shots, base, shake, speakerPoint, stateOf, where, spots: { cottage: SETCAM.cottage.at, garden: SETCAM.garden.at, hall: SETCAM.hall.at }, times: { tShine, tPluck, tHat, sparkleT } };
}
