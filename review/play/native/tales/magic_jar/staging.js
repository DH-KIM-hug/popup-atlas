// 요술 항아리 / staging: what the people, the jar, the sets, the lens and the sound do at every moment, as pure functions
// of the tale time (the same picture at T for a capture, a seek and live play). Every time comes from the timeline.
//
//   R01 밭      the farmer walks from his yard to the field with his hoe, hoes the furrows; 쨍! the hoe hits something
//   R02 땅속    he clears the earth (the pit opens), a round lid shows; 영차 영차 으랏차 - 쑥! the jar comes out of the pit
//   R03 마당    the jar in the yard; his wife comes out and taps it; he drops the hoe in: hoes pop out, one after another
//   R04 엽전    a coin goes in: 와르르! coins burst out and roll; the two laugh
//   R05 이웃    he carries rice sacks to the five neighbours' doors along the lane
//   R06 부잣집  at the rich man's gate: lend me the jar! - he hugs it and runs off home
//   R07 큰 방   the room rises; gold in: 와르르, heaps of gold rise round him; he crawls out
//   R08 아버지  his father comes in, peeks, tips head first into the jar; fathers come out of it, one after another
//   R09 쨍그랑  the fathers mill about; the rich man lifts the jar and smashes it; the copies fold away; sorry, father
//   R10 잔치    back in the farmer's yard: the tables rise, everyone eats and laughs
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { SPOTS } from './world.js';
import { JAR_H } from './props.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.4,
  leads: { R02_pit: 3.0, R03_hoes: 3.6, R04_coins: 2.4, R05_village: 3.6, R06_rich: 3.6, R07_gold: 4.2, R08_fathers: 2.6, R09_crash: 2.4, R10_feast: 4.4 },
  pads: { 'R02_pit:5': { post: 0.4 }, 'R03_hoes:3': { post: 0.5 }, 'R03_hoes:5': { post: 1.2 }, 'R04_coins:3': { post: 0.6 }, 'R07_gold:3': { pre: 0.2 }, 'R08_fathers:4': { post: 0.4 }, 'R08_fathers:6': { post: 2.4 }, 'R09_crash:5': { post: 0.2 }, 'R09_crash:6': { pre: 0.2 } },
  tail: 4.0,
};

/** A face for a seg's direction (the 톡톡 script's [direction] notes; its `emotion` is empty for this tale). */
export function dirFace(dir = '', who = '') {
  const d = dir.toLowerCase(), has = (...w) => w.some((x) => d.includes(x));
  if (has('panick', 'muffled')) return 'panic';
  if (has('remorse', 'sincere')) return 'sad';
  if (has('bewildered', 'worried')) return 'worried';
  if (has('exhausted', 'fed up', 'stubborn', 'indignant', 'grumpy', 'whining', 'bicker')) return 'cross';
  if (has('greedy', 'sneaky', 'smug', 'pompous', 'demanding')) return 'sly';
  if (has('amazed', 'surprised', 'curious')) return who === 'father' ? 'calm' : 'wow';
  if (has('grateful', 'genial', 'delighted', 'joy')) return 'joy';
  if (has('kind', 'gentle', 'smiling', 'cheerful', 'warm')) return 'smile';
  return 'calm';
}

export function stageTale({ D, H, stage, world, cast, props, kids }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const { farmer, wife, rich, father, dads } = cast, { jar, hoes, coins, ingots, heaps, sacks, tray, shards, handHoe, tables } = props;
  const S1 = Sc('R01_field'), S2 = Sc('R02_pit'), S3 = Sc('R03_hoes'), S4 = Sc('R04_coins'), S5 = Sc('R05_village'), S6 = Sc('R06_rich'), S7 = Sc('R07_gold'), S8 = Sc('R08_fathers'), S9 = Sc('R09_crash'), S10 = Sc('R10_feast');
  const xz = (p, y = 0) => [p[0], y, p[1]];
  const dist2 = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const face2 = (a, b) => deg(Math.atan2(b[0] - a[0], b[1] - a[1]));   // the yaw (deg) from a toward b
  const mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

  // ---- blocking: per person, blocks from a time on; fn(t) -> { p: [x, z], yaw, face, pose, y, hide } -------------------------
  const blocks = new Map();
  const act = (who, t0, fn) => { if (!blocks.has(who)) blocks.set(who, []); blocks.get(who).push([t0, fn]); blocks.get(who).sort((a, b) => a[0] - b[0]); };
  const stateOf = (who, t) => { const B = blocks.get(who); let f = B[0][1]; for (const [t0, fn] of B) { if (t0 <= t) f = fn; else break; } return f(t); };
  /** Walk along points between t0 and t1 (constant speed), facing the way; then stand at the end. */
  const walk = (pts, t0, t1, { yawEnd = null, face = 'calm', stride = 0.55, pose = {} } = {}) => {
    const seg = [], len = [0]; for (let i = 1; i < pts.length; i++) { seg.push([pts[i - 1], pts[i]]); len.push(len[i - 1] + dist2(pts[i - 1], pts[i])); }
    const total = len[len.length - 1];
    return (t) => {
      const u = clamp((t - t0) / Math.max(1e-6, t1 - t0)), d = ease.io(u) * total; let i = 1; while (i < len.length - 1 && len[i] < d) i++;
      const k = clamp((d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])), p = mix2(pts[i - 1], pts[i], k), moving = u > 0 && u < 1;
      const yawWay = face2(pts[i - 1], pts[i]), yaw = !moving && u >= 1 && yawEnd != null ? lerpAngle(rad(yawWay), rad(yawEnd), clamp((t - t1) / 0.5)) * 180 / Math.PI : yawWay;
      return { p, yaw, face, pose: moving ? { walk: d / stride, lean: 4, ...pose } : { ...pose } };
    };
  };
  const stand = (p, yaw, face = 'calm', pose = {}) => () => ({ p, yaw, face, pose });

  // ---- props as pure functions of time ---------------------------------------------------------------------------------------
  const out = [];   // prop updaters: fn(t)
  const prop = (fn) => out.push(fn);
  const arcPos = (a, b, h, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + h * 4 * u * (1 - u), lerp(a[2], b[2], u)];

  // ===== R01 the field ===========================================================================================================
  const FF = [SPOTS.pit[0] - 1.35, SPOTS.pit[1] - 0.95];                // where he hoes, facing the pit
  const yawPit = face2(FF, SPOTS.pit);
  const tWalk0 = L('R01_field:2').t0 + 0.6, tWalk1 = L('R01_field:2').t1 + 0.6;
  const tHoe0 = L('R01_field:3').t0 - 0.2, tClank = at('R01_field:5', 0, 0.12);
  const swing = (t) => (t > tHoe0 && t < tClank ? Math.max(0, Math.sin((t - tHoe0) * Math.PI / 0.62)) : 0);   // one stroke every 1.24 s
  act('farmer', 0, stand([SPOTS.fieldGate[0] + 2.0, SPOTS.fieldGate[1] - 0.2], -90, 'smile', { armR: [150, 10] }));
  act('farmer', tWalk0, (t) => {
    if (t < tWalk1 + 0.2) { const w = walk([[SPOTS.fieldGate[0] + 2.0, SPOTS.fieldGate[1] - 0.2], [SPOTS.fieldGate[0] - 4, 1.8], FF], tWalk0, tWalk1, { yawEnd: yawPit, face: 'smile', pose: { armR: [150, 10] } })(t); return w; }
    const s = swing(t), sweat = t > L('R01_field:4').t0;
    return { p: FF, yaw: yawPit, face: t > tClank ? 'wow' : s > 0.5 ? 'effort' : sweat ? 'effort' : 'smile', pose: { armR: [lerp(60, 165, s), 6], armL: [lerp(50, 150, s), -6], lean: lerp(14, -4, s), headPitch: 8 } };
  });
  act('farmer', L('R01_field:6').t0, (t) => ({ p: FF, yaw: yawPit, face: 'wow', pose: { armR: [70, 6], armL: [60, -6], headRoll: 14 * ease.io(clamp((t - at('R01_field:6', 's1')) / 0.6)), headPitch: 10, lean: 4 } }));
  // the hoe: on his shoulder while he walks, in both hands while he hoes
  // (handHoe is parented to his right hand; its angle follows the pose)

  // ===== R02 the pit ============================================================================================================
  const tClear = L('R02_pit:1').t0 + 0.8, tLid = L('R02_pit:2').t0, tGrab = at('R02_pit:3', 0.55), tPull0 = L('R02_pit:4').t0, tOut = at('R02_pit:5', 0, 0.3);
  const PULL = [SPOTS.pit[0] - 1.05, SPOTS.pit[1] - 0.75];
  act('farmer', S2.tIn + 0.2, (t) => {
    const dig = t > tClear && t < tLid + 0.4 ? Math.abs(Math.sin((t - tClear) * 5)) : 0;
    if (t < tGrab) return { p: FF, yaw: yawPit, face: t > tLid ? 'wow' : 'calm', pose: { lean: 30 + dig * 10, armL: [70 + dig * 30, -8], armR: [70 + dig * 30, 8], headPitch: 18 } };
    if (t < tPull0) return { p: mix2(FF, PULL, ease.io(clamp((t - tGrab) / 0.8))), yaw: yawPit, face: 'calm', pose: { lean: 34, armL: [95, -14], armR: [95, 14], headPitch: 14 } };
    if (t < tOut) { const tug = Math.max(0, Math.sin((t - tPull0) * Math.PI / 0.7)); return { p: PULL, yaw: yawPit, face: 'effort', pose: { lean: lerp(26, -12, tug), armL: [100, -12], armR: [100, 12], headPitch: 4, shake: [0.012 * Math.sin(t * 60), 0] } }; }
    const k = clamp((t - tOut) / 0.5);    // he sits back on his bottom, eyes round
    return { p: [PULL[0] - 0.5 * ease.out(k), PULL[1] + 0.2 * ease.out(k)], yaw: yawPit, face: 'wow', y: -0.25 * ease.io(k), pose: { lean: -14 * k, armL: [40, -30], armR: [40, 30], headPitch: -6, legL: 70 * k, legR: 60 * k } };
  });
  // the jar: under the page with only its lid showing, rises in tugs, then out
  const JAR_FIELD = [SPOTS.pit[0], SPOTS.pit[1]];
  const jarYField = (t) => {
    if (t < tPull0) return -JAR_H + 0.02;
    if (t < tOut) { const n = Math.floor((t - tPull0) / 1.4), fr = ((t - tPull0) / 1.4) % 1; return -JAR_H + 0.02 + Math.min(3, n) * 0.12 + (n < 3 ? 0.12 * ease.out(clamp(fr * 3)) * 0 : 0); }
    return lerp(-JAR_H + 0.38, 0.0, ease.back(clamp((t - tOut) / 0.5)));
  };

  // ===== R03 the yard: hoes ======================================================================================================
  const J = SPOTS.jar, YF = SPOTS.yardFarmer, YW = SPOTS.yardWife, DOOR = [SPOTS.house[0] - 1.2, SPOTS.house[1] + 1.9];
  const tWife0 = at('R03_hoes:1', 0.45), tWife1 = L('R03_hoes:1').t1 + 1.0, tTap = at('R03_hoes:2', 0.6), tDrop = at('R03_hoes:3', 0.62);
  const tTwo = L('R03_hoes:4').t0 - 0.3, tMore = L('R03_hoes:5').t0;
  act('farmer', S3.tIn + 1.4, (t) => {
    const reach = pulse(t, at('R03_hoes:3', 0.15), tDrop + 0.4, 0.6, 0.3), clap = t > L('R03_hoes:5').t0 + 1.2 ? Math.abs(Math.sin((t - L('R03_hoes:5').t0) * 6)) : 0;
    const sp = D.speaking(t), wow = t > tDrop && t < tDrop + 1.6;
    return { p: mix2(YF, [J[0] - 1.4, J[1] + 0.1], reach), yaw: face2(YF, J) + (t > tTwo + 0.4 && t < tMore ? 30 : 0), face: wow ? 'wow' : t > tTwo ? 'joy' : 'smile', pose: { armR: [reach > 0 ? 80 : 20 + clap * 60, 8], armL: [20 + clap * 60, -8], lean: reach * 14, headPitch: reach * 10 } };
  });
  act('wife', 0, () => ({ p: DOOR, yaw: 0, face: 'calm', pose: {}, hide: true }));
  act('wife', tWife0, (t) => {
    if (t < tWife1) return { ...walk([DOOR, [DOOR[0] + 1.5, DOOR[1] + 2.6], YW], tWife0, tWife1, { yawEnd: face2(YW, J), face: 'smile' })(t), hide: false };
    const tap = t > tTap - 0.8 && t < tTap + 1.0 ? Math.max(0, Math.sin((t - tTap) * Math.PI * 3)) : 0, look = t > L('R03_hoes:2').t0 && t < tTap + 1.2;
    return { p: look ? mix2(YW, [J[0] + 1.25, J[1] + 0.25], ease.io(clamp((t - L('R03_hoes:2').t0) / 0.8))) : YW, yaw: face2(YW, J), face: t > tTwo ? (t < tMore ? 'wow' : 'joy') : look ? 'wow' : 'smile', pose: { armR: [look ? 70 + tap * 25 : 15, 10], armL: [15, -8], lean: look ? 12 : 0, headPitch: look ? 10 : 0, headRoll: look ? 10 * Math.sin(t * 1.6) : 0 } };
  });
  // the hoes that pop out: [time out, landing spot (x, z), yaw]
  const HOE_OUT = [[at('R03_hoes:4', 0, 0.05), [J[0] - 1.1, J[1] + 1.0], 30], [at('R03_hoes:4', 0, 0.55), [J[0] + 1.2, J[1] + 0.9], -40]];
  { const t6 = L('R03_hoes:5'); [0.9, 1.5, 2.3, 2.7, 3.1, 3.5].forEach((k, i) => HOE_OUT.push([t6.t0 + k, [J[0] + [-1.8, 1.9, -0.6, 0.8, -2.2, 2.3][i], J[1] + [0.2, 0.3, 1.7, 1.6, 1.3, 1.4][i]], [60, -70, 15, -20, 75, -60][i]])); }
  const MOUTH = (y = JAR_H) => [J[0], y, J[1]];

  // ===== R04 coins =================================================================================================================
  const tToss = at('R04_coins:3', 0.12), tBurst = at('R04_coins:3', 0.42), tRoll = L('R04_coins:4').t0;
  act('farmer', S4.tIn, (t) => {
    const toss = pulse(t, tToss - 0.5, tToss + 0.3, 0.4, 0.3), laugh = t > L('R04_coins:5').t0 ? Math.abs(Math.sin((t - L('R04_coins:5').t0) * 7)) : 0;
    const look = t > L('R04_coins:5').t0 - 0.3 ? face2(YF, YW) : face2(YF, J);
    return { p: YF, yaw: look, face: t > tBurst && t < L('R04_coins:5').t0 ? 'wow' : laugh > 0 || t > L('R04_coins:5').t0 ? 'joy' : 'smile', pose: { armR: [30 + toss * 90, 10], armL: [20 + laugh * 40, -8], y: laugh * 0.05, headPitch: -laugh * 6 } };
  });
  act('wife', S4.tIn, (t) => {
    const laugh = t > L('R04_coins:5').t0 ? Math.abs(Math.sin((t - L('R04_coins:5').t0) * 7 + 1)) : 0;
    return { p: YW, yaw: t > L('R04_coins:5').t0 - 0.3 ? face2(YW, YF) : face2(YW, J), face: t > tBurst && t < L('R04_coins:5').t0 ? 'wow' : t > tBurst ? 'joy' : 'smile', pose: { armL: [20 + laugh * 50, -8], armR: [20 + laugh * 50, 8], y: laugh * 0.04 } };
  });
  const COIN_OUT = []; { const R = (i) => ((Math.sin(i * 91.7) * 43758.5453) % 1 + 1) % 1; for (let i = 0; i < 22; i++) { const a = R(i) * Math.PI * 2, r = 0.9 + R(i + 40) * 1.8; COIN_OUT.push([tBurst + i * 0.06, [J[0] + Math.cos(a) * r, J[1] + Math.abs(Math.sin(a)) * r * 0.9 + 0.2], R(i + 80) * 6]); } }

  // ===== R05 the village ==========================================================================================================
  const LANE_PTS = [[J[0] + 1.6, J[1] + 2.4], [8.6, 0.6], [12.4, -4.8], ...SPOTS.doors.slice(0, 3).map(([x, z]) => [x, z + 1.4])];
  const tGo = L('R05_village:3').t0 - 0.4, tArrive = L('R05_village:4').t1;
  const DOORS = SPOTS.doors.map(([x, z]) => [x, z + 1.2]);
  act('farmer', S5.tIn, (t) => {
    if (t < tGo) return { p: [J[0] + 1.4, J[1] + 2.0], yaw: 60, face: 'smile', pose: { armL: [60, -10], armR: [60, 10] } };
    // along the lane to each door in turn: the five doors in order, a short stop at each
    const route = [[J[0] + 1.4, J[1] + 2.0], [8.6, 0.6], [12.4, -4.8], DOORS[0], DOORS[3], DOORS[1], DOORS[4], DOORS[2]];
    const T0 = tGo, T1 = L('R05_village:5').t1 - 0.5, n = route.length - 1, per = (T1 - T0) / n, i = Math.min(n - 1, Math.floor((t - T0) / per)), u = clamp((t - T0 - i * per) / (per * 0.7));
    if (t >= T1) return { p: DOORS[2], yaw: 10, face: 'joy', pose: { armL: [20, -8], armR: [20, 8] } };
    const p = mix2(route[i], route[i + 1], ease.io(u)), moving = u < 1;
    return { p, yaw: moving ? face2(route[i], route[i + 1]) : 0, face: moving ? 'smile' : 'joy', pose: moving ? { walk: (t - T0) * 2.4, lean: 6 } : { armL: [40, -10], armR: [40, 10] } };
  });
  act('farmer', L('R05_village:6').t0 - 0.3, (t) => ({ p: [24.6, -5.8], yaw: -10, face: 'joy', y: 0.06 * Math.abs(Math.sin(t * 5)), pose: { armL: [130, -14], armR: [130, 14] } }));

  // ===== R06 the gate ===============================================================================================================
  const GF = SPOTS.gateFarmer, GR = SPOTS.gateRich, tCome0 = L('R06_rich:2').t0 + 0.2, tCome1 = L('R06_rich:2').t1 + 0.4;
  const tHug = at('R06_rich:5', 's1', 0.3), tRun0 = at('R06_rich:5', 's1', 1.6), tRun1 = L('R06_rich:6').t1 + 0.4;
  const RUN = [GR, [GR[0] + 2.0, GR[1] + 0.8], [41, -2.8], [44.5, -3.5]];
  act('farmer', S6.tIn, (t) => {
    if (t < tCome1) { const w = walk([[GF[0] - 7, GF[1] + 0.8], [GF[0] - 3, GF[1] + 0.4], GF], tCome0, tCome1, { yawEnd: face2(GF, GR), face: 'smile', pose: { armL: [62, -18], armR: [62, 18] } })(t); return w; }
    return { p: GF, yaw: t > tRun0 ? face2(GF, RUN[2]) : face2(GF, GR), face: t > tRun0 + 0.5 ? 'wow' : 'smile', pose: { armL: [t > tHug ? 15 : 30, -8], armR: [t > tHug ? 15 : 30, 8] } };
  });
  act('rich', 0, () => ({ p: GR, yaw: -60, face: 'sly', pose: {}, hide: true }));
  act('rich', S6.tIn, (t) => {
    if (t < tHug) return { p: GR, yaw: t < tCome0 ? 0 : face2(GR, GF), face: 'sly', pose: { armL: [20, -6], armR: [20, 6], lean: -6, headPitch: -6 } };
    if (t < tRun0) return { p: mix2(GR, [GF[0] + 1.25, GF[1]], ease.io(clamp((t - tHug) / 0.8))), yaw: face2(GR, GF), face: 'sly', pose: { armL: [75, 26], armR: [75, 26], lean: 10 } };
    const w = walk(RUN, tRun0, tRun1, { face: 'sly', stride: 0.45, pose: { armL: [75, 26], armR: [75, 26], lean: 16 } })(t);
    return { ...w, hide: t > tRun1 - 0.05 };
  });
  // the jar travels: field -> (carried to the yard between scenes) -> yard -> carried to the gate -> hugged and run off -> the hall
  const HJ = SPOTS.hallJar, HR = SPOTS.hallRich;

  // ===== R07 the hall: gold ==========================================================================================================
  const tGold0 = L('R07_gold:2').t0 + 0.4, tGold1 = L('R07_gold:2').t1 - 0.2, tPour = at('R07_gold:3', 0, 0.3), tBuried = at('R07_gold:3', 0, 1.6), tCrawl = L('R07_gold:4').t0, tFree = at('R07_gold:5', 0, 0.2);
  const RICH_GOLD = [HJ[0] - 1.35, HJ[1] + 0.2], FREE = [HJ[0] - 2.9, HJ[1] + 2.0];
  act('rich', S7.tIn, (t) => {
    if (t < tPour) { const drop = t > tGold0 && t < tGold1 ? Math.max(0, Math.sin((t - tGold0) * Math.PI / 0.55)) : 0;
      return { p: RICH_GOLD, yaw: face2(RICH_GOLD, HJ), face: t < L('R07_gold:1').t0 + 1 ? 'smile' : 'sly', pose: { armR: [60 + drop * 50, 6], armL: [30, -6], lean: drop * 8, headPitch: 6 } }; }
    if (t < tCrawl) return { p: RICH_GOLD, yaw: face2(RICH_GOLD, HJ) - 30, face: 'panic', y: -0.05, pose: { armL: [160 + 20 * Math.sin(t * 9), -10], armR: [160 + 20 * Math.sin(t * 9 + 1), 10] } };
    if (t < tFree) { const k = clamp((t - tCrawl) / (tFree - tCrawl)); return { p: mix2(RICH_GOLD, FREE, ease.in(k) * 0.4), yaw: face2(RICH_GOLD, FREE), face: 'effort', y: -0.25, pose: { lean: 40, armL: [120 + 40 * Math.sin(t * 8), -14], armR: [120 + 40 * Math.sin(t * 8 + 2), 14], legL: 30 * Math.sin(t * 8), legR: -30 * Math.sin(t * 8) } }; }
    const k = clamp((t - tFree) / 0.6);
    return { p: mix2(mix2(RICH_GOLD, FREE, 0.4), FREE, ease.out(k)), yaw: face2(RICH_GOLD, FREE) * (1 - k) + 20 * k, face: t > tFree + 1.6 ? 'calm' : 'worried', y: 0.25 * Math.sin(Math.PI * k), pose: { armL: [40, -20], armR: [40, 20] } };
  });

  // ===== R08 fathers =================================================================================================================
  const DOORL = [HJ[0] - 8.0, HJ[1] + 2.0], PEEK = [HJ[0] - 1.05, HJ[1] + 0.35], tIn0 = L('R08_fathers:1').t0 + 0.4, tIn1 = L('R08_fathers:1').t1 + 0.6;
  const tTip = L('R08_fathers:3').t0, tFall = at('R08_fathers:4', 0, 0.15), tGone = tFall + 0.9, tOut0 = at('R08_fathers:6', 0, 1.0);
  const DAD_SPOTS = [[HJ[0] - 2.4, HJ[1] + 1.6], [HJ[0] + 1.8, HJ[1] + 1.4], [HJ[0] - 4.2, HJ[1] + 0.6], [HJ[0] + 3.4, HJ[1] + 0.2], [HJ[0] - 1.0, HJ[1] + 2.9], [HJ[0] + 0.9, HJ[1] + 3.0], [HJ[0] - 3.4, HJ[1] + 2.9], [HJ[0] + 3.0, HJ[1] + 2.4]];
  const OUT_T = DAD_SPOTS.map((_, i) => tOut0 + i * 0.62);
  const RICH8 = [HJ[0] - 4.6, HJ[1] + 2.6];
  act('rich', S8.tIn, (t) => ({ p: RICH8, yaw: t > tFall + 0.5 ? face2(RICH8, HJ) : 40, face: t > tOut0 ? 'wow' : t > tFall ? 'worried' : 'calm', pose: { armL: [20, -8], armR: [20, 8] } }));
  const tBicker = L('R08_fathers:7').t0, tHungry = L('R08_fathers:8').t0, tTray = at('R08_fathers:8', 's1', 0);
  // the rich man runs round with a tray among his fathers (R08:9 to the end of R09:2)
  const TRAY_LOOP = [[HJ[0] - 4.4, HJ[1] + 2.4], [HJ[0] - 1.8, HJ[1] + 3.8], [HJ[0] + 2.2, HJ[1] + 3.6], [HJ[0] + 4.4, HJ[1] + 1.8], [HJ[0] + 1.6, HJ[1] + 2.2], [HJ[0] - 2.6, HJ[1] + 2.2], [HJ[0] - 4.4, HJ[1] + 2.4]];
  const loopAt = (u) => { const n = TRAY_LOOP.length - 1, f = ((u % 1) + 1) % 1 * n, i = Math.floor(f), k = f - i; return { p: mix2(TRAY_LOOP[i], TRAY_LOOP[i + 1], k), yaw: face2(TRAY_LOOP[i], TRAY_LOOP[i + 1]) }; };
  act('rich', tTray - 0.3, (t) => { const l = loopAt((t - tTray) / 7.5); return { p: l.p, yaw: l.yaw, face: 'worried', pose: { walk: (t - tTray) * 3.2, armL: [80, 18], armR: [80, 18], lean: 10 } }; });

  // ===== R09 the crash ================================================================================================================
  const tShout = L('R09_crash:3').t0, tLift = L('R09_crash:4').t0 + 0.3, tSmash = at('R09_crash:5', 0.55), tCrash = at('R09_crash:6', 0, 0.05), tBow = L('R09_crash:7').t0 + 2.4, tPat = L('R09_crash:9').t0;
  const RICH9 = [HJ[0] - 1.3, HJ[1] + 0.6];
  act('rich', tShout - 0.6, (t) => {
    const go = ease.io(clamp((t - tShout + 0.6) / 0.6)), from = loopAt((tShout - 0.6 - tTray) / 7.5).p;
    if (t < tLift) return { p: mix2(from, [HJ[0] - 2.6, HJ[1] + 1.8], go), yaw: 30, face: 'cross', pose: { armL: [30, -16], armR: [30, 16], lean: -4 } };
    if (t < tSmash) { const k = ease.io(clamp((t - tLift) / 0.7)); return { p: mix2([HJ[0] - 2.6, HJ[1] + 1.8], RICH9, ease.io(clamp((t - tLift + 0.6) / 0.6))), yaw: face2(RICH9, HJ) * (1 - k) + 0 * k, face: 'effort', pose: { armL: [lerp(70, 175, k), -4], armR: [lerp(70, 175, k), 4], lean: -8 * k } }; }
    const k = clamp((t - tSmash) / 0.25), bow = ease.io(clamp((t - tBow) / 1.0));
    return { p: RICH9, yaw: lerp(0, 50, bow), face: t < tCrash + 1.2 ? 'wow' : 'sad', pose: { armL: [lerp(175, 40, k) - bow * 30, -4], armR: [lerp(175, 40, k) - bow * 30, 4], lean: 16 * (1 - k) * (t < tSmash + 0.4 ? 1 : 0) + bow * 10, headPitch: bow * 30 } };
  });

  // ===== R10 the feast ================================================================================================================
  const tCome10 = L('R10_feast:1').t0 + 0.4, tSet = L('R10_feast:3').t0 - 0.2, tEat = L('R10_feast:5').t0;
  const TF = [J[0] - 2.6, J[1] + 0.2], TW = [J[0] - 0.6, J[1] - 1.0], TR = [J[0] + 1.6, J[1] - 0.9], TD = [J[0] + 3.4, J[1] + 0.1];
  act('farmer', S10.tIn, (t) => ({ p: TF, yaw: t < tSet ? 60 : 50, face: t > tEat ? 'joy' : 'smile', y: t > L('R10_feast:6').t0 ? 0.04 * Math.abs(Math.sin(t * 6)) : 0, pose: { armL: [t > tEat ? 40 + 30 * Math.abs(Math.sin(t * 3)) : 20, -8], armR: [20, 8] } }));
  act('wife', S10.tIn, (t) => ({ p: TW, yaw: 15, face: t > tEat ? 'joy' : 'smile', y: t > L('R10_feast:6').t0 ? 0.04 * Math.abs(Math.sin(t * 6 + 1)) : 0, pose: { armL: [20, -8], armR: [t > tEat ? 50 + 30 * Math.abs(Math.sin(t * 3 + 1)) : 20, 8] } }));
  act('rich', S10.tIn, (t) => { if (t < L('R10_feast:2').t0) return { ...walk([[J[0] + 9.6, J[1] + 1.6], [J[0] + 5, J[1] + 0.4], TR], tCome10, L('R10_feast:2').t0, { yawEnd: -60, face: 'smile' })(t) };
    return { p: TR, yaw: t < tSet ? -60 : -30, face: t > tEat ? 'joy' : 'smile', y: t > L('R10_feast:6').t0 ? 0.04 * Math.abs(Math.sin(t * 6 + 2)) : 0, pose: { armL: [t < tSet ? 40 : 20, -8], armR: [t < tSet ? 40 : 20, 8], lean: t < tSet ? 14 : 0 } }; });

  // ===== the father (the real one) and his copies ======================================================================================
  act('father', 0, () => ({ p: DOORL, yaw: 90, face: 'calm', pose: {}, hide: true }));
  act('father', tIn0, (t) => {
    if (t < tIn1) return { ...walk([DOORL, [HJ[0] - 4, HJ[1] + 1.2], PEEK], tIn0, tIn1, { yawEnd: face2(PEEK, HJ), face: 'calm', stride: 0.4 })(t), hide: false };
    if (t < tTip) return { p: PEEK, yaw: face2(PEEK, HJ), face: 'calm', pose: { lean: 14, headPitch: 14, armL: [20, -10], armR: [20, 10] } };
    if (t < tFall) { const wob = Math.sin((t - tTip) * 5.5); return { p: PEEK, yaw: face2(PEEK, HJ), face: 'wow', y: 0.1, pose: { lean: 24 + 10 * wob, sway: 10 * wob, headPitch: 20, armL: [80 + 30 * wob, -30], armR: [80 - 30 * wob, 30] } }; }
    if (t < tGone) {   // head first over the rim and down into the jar
      const k = clamp((t - tFall) / 0.9), over = ease.in(clamp(k / 0.45)), down = ease.in(clamp((k - 0.4) / 0.6));
      return { p: mix2(PEEK, HJ, over), yaw: face2(PEEK, HJ), face: 'panic', y: lerp(0.3, JAR_H + 0.4, over) - down * 3.2, flip: over * 180, pose: { armL: [170, -10], armR: [170, 10], legL: 20 * Math.sin(t * 20), legR: -20 * Math.sin(t * 20) } };
    }
    return { p: HJ, yaw: 0, face: 'panic', pose: {}, hide: true };
  });
  // he comes out first (he is the real one), then the copies; all hop to their spots
  const outOf = (i) => (t) => {
    const t0 = OUT_T[i], sp = DAD_SPOTS[i];
    if (t < t0) return { p: HJ, yaw: 0, face: 'calm', pose: {}, hide: true };
    const rise = clamp((t - t0) / 0.35), hopK = clamp((t - t0 - 0.35) / 0.6);
    if (hopK <= 0) return { p: HJ, yaw: face2(HJ, sp), face: 'wow', y: lerp(JAR_H - 2.0, JAR_H - 0.2, ease.out(rise)), pose: { armL: [150, -10], armR: [150, 10] } };
    const pos = mix2(HJ, sp, ease.io(hopK)), y = lerp(JAR_H - 0.2, 0, hopK) + 1.1 * Math.sin(Math.PI * hopK);
    return { p: pos, yaw: face2(HJ, sp), face: 'wow', y: hopK < 1 ? y : 0, pose: { armL: [120 * (1 - hopK) + 20, -10], armR: [120 * (1 - hopK) + 20, 10] } };
  };
  act('father', OUT_T[0] - 0.01, outOf(0));
  // after they are all out: bicker (bounce, arms up, turn to each other); then mill about in R09; the copies fold flat at the crash
  const bick = (i) => (t) => {
    const sp = DAD_SPOTS[i], ph = i * 1.7, b = Math.abs(Math.sin(t * 4.2 + ph));
    const sp8 = D.speaking(t), me = sp8 && sp8.who === 'father' && fatherSpeaker(t) === i;
    if (t > L('R09_crash:2').t0 && t < tShout + 0.4) { const a = (t - L('R09_crash:2').t0) * 0.5 + i * 0.785, r = 2.2 + (i % 3) * 0.7; const p = [HJ[0] + Math.cos(a) * r * 1.3, HJ[1] + 1.8 + Math.sin(a) * r * 0.55]; return { p, yaw: deg(a) + 180, face: 'cross', pose: { walk: (t - L('R09_crash:2').t0) * 2.6, armL: [40, -10], armR: [40, 10] } }; }
    const base = t > tShout + 0.4 ? (() => { const a = (tShout + 0.4 - L('R09_crash:2').t0) * 0.5 + i * 0.785, r = 2.2 + (i % 3) * 0.7, from = [HJ[0] + Math.cos(a) * r * 1.3, HJ[1] + 1.8 + Math.sin(a) * r * 0.55], back = [HJ[0] - 5.6 + i * 1.45, HJ[1] - 1.5 - (i % 2) * 0.5]; return mix2(from, back, ease.io(clamp((t - tShout - 0.4) / 1.4))); })() : sp;
    const other = DAD_SPOTS[(i + 1) % 8];
    return { p: base, yaw: t > tShout ? face2(base, RICH9) : face2(base, other) * 0.5, face: me ? 'cross' : t > tHungry ? 'cross' : t > tBicker ? 'cross' : 'wow', y: t > tBicker && t < tShout ? 0.05 * b : 0, pose: { armL: [t > tBicker ? 60 + 60 * b : 20, -10], armR: [t > tBicker ? 40 + 50 * (1 - b) : 20, 10] } };
  };
  const fatherSpeaker = (t) => { const L8 = L('R08_fathers:7'); if (t >= L8.segs[1].t0 && t < L8.segs[1].t1) return 1; if (t >= L('R08_fathers:8').t0 && t < L('R08_fathers:8').t1) return 7; return 0; };
  act('father', OUT_T[0] + 1.0, (t) => {
    if (t < tCrash + 0.5) return bick(0)(t);
    // the real one stays: then pats his son's shoulder
    const base = bick(0)(tCrash + 0.5).p, near = [RICH9[0] + 1.65, RICH9[1] + 0.45], k = ease.io(clamp((t - tPat + 1.5) / 1.4)), pat = t > tPat ? Math.abs(Math.sin((t - tPat) * 7)) : 0;
    return { p: mix2(base, near, k), yaw: k > 0.5 ? face2(near, RICH9) : face2(base, RICH9), face: t > tPat ? 'smile' : 'calm', pose: { walk: k > 0 && k < 1 ? t * 2.4 : undefined, armR: [k >= 1 ? 110 + pat * 20 : 20, -30], armL: [20, -10] } };
  });
  act('father', S10.tIn, (t) => { if (t < L('R10_feast:2').t0 + 0.4) return walk([[J[0] + 10.4, J[1] + 2.4], [J[0] + 5.6, J[1] + 1.4], TD], tCome10 + 0.3, L('R10_feast:2').t0 + 0.4, { yawEnd: -80, face: 'smile', stride: 0.4 })(t);
    return { p: TD, yaw: -70, face: t > tEat ? 'joy' : 'smile', y: t > L('R10_feast:6').t0 ? 0.04 * Math.abs(Math.sin(t * 6 + 3)) : 0, pose: { armL: [20, -8], armR: [20, 8] } }; });
  dads.forEach((d, j) => {
    const i = j + 1;
    act(`dad${i}`, 0, outOf(i));
    act(`dad${i}`, OUT_T[i] + 1.0, (t) => {
      if (t < tCrash) return bick(i)(t);
      // they fold flat on the floor, one after another, and are gone
      const k = clamp((t - tCrash - 0.15 - j * 0.12) / 0.35), s = bick(i)(tCrash);
      return { ...s, face: 'wow', fold: ease.in(k) * 90, hide: k >= 1 };
    });
  });

  // ---- the props over time ------------------------------------------------------------------------------------------------------------
  // the hoe in the farmer's hand (R01: on the shoulder, then hoeing; R02-R03: in his hand till he drops it in the jar)
  const handHoeAt = (t) => {
    if (t > tDrop) return null;
    return true;
  };
  // the jar: where it is at t
  const tCarryYard = S3.tIn, tCarry6 = tCome0;
  const jarAt = (t) => {
    if (t < S3.tIn + 1.4) return { p: [JAR_FIELD[0], jarYField(t), JAR_FIELD[1]], lid: true, rot: 0 };
    if (t < S6.tIn) return { p: xz(J), lid: false, rot: 0 };
    if (t < tCome1) { // carried to the gate in the farmer's arms
      const f = stateOf('farmer', t); return { p: [f.p[0] + Math.sin(rad(f.yaw)) * 0.75, 0.55, f.p[1] + Math.cos(rad(f.yaw)) * 0.75], lid: false, rot: 0 };
    }
    if (t < tHug + 0.5) return { p: [GF[0] + 0.75 * Math.sin(rad(face2(GF, GR))), 0, GF[1] + 0.75 * Math.cos(rad(face2(GF, GR)))], lid: false, rot: 0 };
    if (t < S7.tIn) { const r = stateOf('rich', t); return { p: [r.p[0] + Math.sin(rad(r.yaw)) * 0.8, 0.5, r.p[1] + Math.cos(rad(r.yaw)) * 0.8], lid: false, rot: 0, hide: !!r.hide }; }
    if (t < tLift) return { p: xz(HJ), lid: false, rot: 0 };
    if (t < tSmash) { const k = ease.io(clamp((t - tLift) / 0.7)); return { p: [lerp(HJ[0], RICH9[0] + 0.1, k), lerp(0, 2.25, k), lerp(HJ[1], RICH9[1] + 0.35, k)], lid: false, rot: 0 }; }
    if (t < tCrash) { const k = ease.in(clamp((t - tSmash) / Math.max(0.1, tCrash - tSmash))); return { p: [lerp(RICH9[0] + 0.1, HJ[0] - 0.4, k), lerp(2.25, 0, k), lerp(RICH9[1] + 0.35, HJ[1] + 0.2, k)], lid: false, rot: 0 }; }
    return { p: xz(HJ), lid: false, rot: 0, hide: true };
  };

  // ---- the sets -------------------------------------------------------------------------------------------------------------------------
  stage.wave('land', 0.3, true);
  stage.wave('pit', tClear + 0.2, true);
  stage.wave('pit', S3.tIn + 0.3, false);
  stage.wave('hall', S7.tIn + 0.6, true);
  stage.wave('hall', S10.tIn + 0.2, false);
  stage.wave('feast', tSet, true);

  // ---- update: pose everything for time t ----------------------------------------------------------------------------------------------
  const people = { farmer, wife, rich, father }; dads.forEach((d, j) => { people[`dad${j + 1}`] = d; });
  const posePerson = (who, P, t) => {
    const s = stateOf(who, t), sp = D.speaking(t);
    let speaks = sp && sp.who === who;
    if (who === 'father' && speaks) speaks = true;
    if (who.startsWith('dad')) { const i = Number(who.slice(3)); speaks = sp && sp.who === 'father' && fatherSpeaker(t) === i; }
    if (who === 'father' && sp && sp.who === 'father' && fatherSpeaker(t) !== 0) speaks = false;
    P.group.visible = !s.hide;
    P.group.position.set(s.p[0], 0.02, s.p[1]);
    const walking = s.pose && s.pose.walk != null, yaw0 = rad(s.yaw ?? 0);
    P.group.rotation.set(0, walking || s.flip || s.noCheat ? yaw0 : lerpAngle(yaw0, 0, 0.4), 0);
    if (s.flip) { P.group.rotation.x = 0; P.root.rotation.x = rad(s.flip); P.root.position.y = (s.y ?? 0) + (s.flip > 90 ? 2.0 * (s.flip - 90) / 90 : 0); }
    else if (P.root) { P.root.rotation.x = rad(-(s.fold || 0)); P.root.position.y = s.y ?? 0; }
    const face = speaks ? dirFace(sp.seg.direction, who) : (s.face || 'calm');
    P.setFace(face, speaks ? sp.open : false);
    P.pose({ ...(s.pose || {}), ...(speaks && !(s.pose || {}).walk ? { headPitch: ((s.pose || {}).headPitch ?? 0) - 4 * sp.level } : {}) });
  };
  const update = (t) => {
    for (const [who, P] of Object.entries(people)) posePerson(who, P, t);
    // the hoe in the farmer's hand
    handHoe.visible = t < S2.tIn + 1.0 || (t > S3.tIn && t < tDrop);
    // jar
    const j = jarAt(t); jar.group.visible = !j.hide; jar.group.position.set(j.p[0], j.p[1] + 0.02, j.p[2]); jar.lid.visible = j.lid;
    world.pitCard.visible = t > tClear && t < S3.tIn + 1.4;
    // the dropped hoe: from his hand into the jar
    { const h = props.dropHoe, k = clamp((t - tDrop) / 0.55); h.visible = t > tDrop && k < 1; if (h.visible) { h.position.set(...arcPos([J[0] - 1.0, 1.6, J[1] + 0.2], [J[0], JAR_H - 0.6, J[1]], 0.8, ease.in(k))); h.rotation.set(0, 0.4, -k * 2.4); } }
    // hoes out of the jar
    HOE_OUT.forEach(([t0, spot, yaw], i) => {
      const h = hoes[i], k = clamp((t - t0) / 0.75); h.visible = t > t0 && t < S4.tIn;
      if (!h.visible) return;
      const rise = clamp(k / 0.3), arc = clamp((k - 0.3) / 0.7);
      if (arc <= 0) { h.position.set(J[0], lerp(JAR_H - 1.2, JAR_H + 0.1, ease.out(rise)), J[1]); h.rotation.set(0, rad(yaw), 0); }
      else { const p = arcPos([J[0], JAR_H + 0.1, J[1]], [spot[0], 0.04, spot[1]], 0.9, ease.io(arc)); h.position.set(...p); h.rotation.set(-Math.PI / 2 * ease.in(arc), rad(yaw), 0, 'YXZ'); }
    });
    // the coin he tosses in, then the burst; a few roll
    { const c = props.tossCoin, k = clamp((t - tToss) / 0.6); c.visible = t > tToss && k < 1; if (c.visible) { c.position.set(...arcPos([YF[0] + 0.5, 1.4, YF[1] + 0.2], [J[0], JAR_H - 0.3, J[1]], 0.9, k)); c.rotation.set(0, 0, k * 6); } }
    COIN_OUT.forEach(([t0, spot, spin], i) => {
      const c = coins[i], k = clamp((t - t0) / 0.8); c.visible = t > t0 && t < S5.tIn;
      if (!c.visible) return;
      const rolls = i < 5, tr = clamp((t - tRoll - i * 0.3) / 2.2);
      const land = [spot[0], 0.03, spot[1]];
      if (k < 1) { const p = arcPos([J[0], JAR_H - 0.1, J[1]], land, 1.4 + (i % 4) * 0.3, k); c.position.set(...p); c.rotation.set(k * spin, k * 3, 0); }
      else if (rolls && tr > 0) { const dir = [Math.cos(i * 2.1), Math.sin(i * 2.1)], d = ease.out(tr) * 2.4; c.position.set(land[0] + dir[0] * d, 0.13, land[2] + Math.abs(dir[1]) * d); c.rotation.set(0, Math.atan2(dir[0], dir[1]) + Math.PI / 2, -d / 0.13, 'YXZ'); if (tr >= 1) { c.rotation.set(-Math.PI / 2, 0, i, 'YXZ'); c.position.y = 0.03; } }
      else { c.position.set(...land); c.rotation.set(-Math.PI / 2, 0, i, 'YXZ'); }
    });
    // rice: a sack on his back on the way; one set down at every door as he leaves it
    { const f = farmer; props.backSack.visible = t > S5.tIn && t < L('R05_village:5').t1; }
    sacks.forEach((s, i) => { const tArr = tGo + (L('R05_village:5').t1 - 0.5 - tGo) * (i + 3.7) / 7; s.visible = t > (i === 0 ? S5.tIn : tArr) && t < S6.tIn; });
    // the gold: ingots dropped in one by one, the burst, the heaps
    ingots.forEach((g, i) => {
      if (i < 3) { const t0 = tGold0 + i * 1.1, k = clamp((t - t0) / 0.6); g.visible = t > t0 && k < 1; if (g.visible) { g.position.set(...arcPos([RICH_GOLD[0] + 0.5, 1.5, RICH_GOLD[1] + 0.2], [HJ[0], JAR_H - 0.4, HJ[1]], 0.6, ease.in(k))); g.rotation.set(0, 0.3, k * 2); } return; }
      const t0 = tPour + (i - 3) * 0.07, k = clamp((t - t0) / 0.7), a = i * 2.4, r = 0.8 + (i % 5) * 0.45, land = [HJ[0] + Math.cos(a) * r * 1.2, 0.03, HJ[1] + Math.abs(Math.sin(a)) * r + 0.3];
      g.visible = t > t0 && t < S8.tIn - 0.5;
      if (!g.visible) return;
      if (k < 1) { g.position.set(...arcPos([HJ[0], JAR_H, HJ[1]], land, 1.8, k)); g.rotation.set(k * 5, k * 3, 0); } else { g.position.set(...land); g.rotation.set(-Math.PI / 2, 0, a, 'YXZ'); }
    });
    heaps.forEach((hp, i) => { const t0 = tPour + 0.3 + i * 0.25, k = clamp((t - t0) / 0.5); hp.visible = t > t0 && t < S8.tIn - 0.5; hp.rotation.x = -Math.PI / 2 * (1 - ease.back(k)); });
    // the tray in the rich man's hands
    tray.visible = t > tTray - 0.3 && t < tLift - 0.2;
    // shards
    shards.forEach((sh, i) => { const k = clamp((t - tCrash) / 0.6), a = i * 1.05, r = 1.1 + (i % 3) * 0.5; sh.visible = t > tCrash && t < S10.tIn; if (!sh.visible) return; const land = [HJ[0] - 0.4 + Math.cos(a) * r, 0.03, HJ[1] + 0.2 + Math.sin(a) * r * 0.7]; if (k < 1) { sh.position.set(...arcPos([HJ[0] - 0.4, 0.4, HJ[1] + 0.2], land, 0.9, k)); sh.rotation.set(k * 4, a, 0); } else { sh.position.set(...land); sh.rotation.set(-Math.PI / 2, 0, a, 'YXZ'); } });
    // the children and the dog in the lane (R05): they watch the farmer, then hop for joy; the dog barks
    if (kids) {
      const on = t > S5.tIn + 1.0 && t < S6.tIn + 0.5, hopT = L('R05_village:6').t0, joy = t > hopT;
      const KS = [[kids.boy, [22.7, -4.6], 0.0], [kids.girl, [23.7, -3.9], 1.3]];
      for (const [k, p, ph] of KS) {
        k.group.visible = on; if (!on) continue;
        const f = stateOf('farmer', t), y = joy ? 0.28 * Math.abs(Math.sin((t - hopT) * 5.2 + ph)) : 0;
        k.group.position.set(p[0], 0.02, p[1]); k.group.rotation.y = joy ? rad(10 * Math.sin(t * 2 + ph)) : lerpAngle(Math.atan2(f.p[0] - p[0], f.p[1] - p[1]), 0, 0.4);
        k.root.position.y = y; k.setFace(joy || t > L('R05_village:4').t0 ? 'joy' : 'smile'); k.pose({ armL: [joy ? 150 : 20, -10], armR: [joy ? 150 : 20, 10], legL: y > 0.05 ? 20 : 0, legR: y > 0.05 ? -20 : 0 });
      }
      kids.dog.visible = on;
      if (on) { const dy = joy ? 0.22 * Math.abs(Math.sin((t - hopT) * 6.5)) : 0; kids.dog.position.set(25.3, 0.03 + dy, -4.1); kids.dog.rotation.y = -0.5; kids.bark(joy && Math.sin((t - hopT) * 6.5) > 0.2 && (t - hopT) % 1.6 < 0.9); }
    }
    const showSet = (name, on) => { for (const h of stage.sets[name]) h.group.visible = on; };
    showSet('feast', t > S10.tIn + 1.0); showSet('hall', t > S7.tIn - 2.0 && t < S10.tIn + 3.5); showSet('pit', t > tClear - 0.3 && t < S3.tIn + 1.4);
    for (const f of out) f(t);
  };

  // ---- the lens -------------------------------------------------------------------------------------------------------------------------
  const head = (who, t, dy = 0) => { const s = stateOf(who, t), P = people[who]; return [s.p[0], (P.top || 1.4) + 0.62 * ((P.root && P.root.scale.x) || 1) + dy + (s.y || 0), s.p[1]]; };
  const mid = (a, b, dy = 1.3) => [(a[0] + b[0]) / 2, dy, (a[1] + b[1]) / 2];
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const shots = [
    { name: 'wide: the village rises', t: 0, move: 0, at: [-6, 1.5, -3], yaw: -6, pitch: 40, dist: 58, drift: { dist: -0.4, yaw: 0.1 } },
    { name: 'the farmer sets off', t: L('R01_field:1').t0 + 1.0, move: 3.0, at: [SPOTS.fieldGate[0] + 1.5, 1.4, SPOTS.fieldGate[1]], yaw: -8, pitch: 30, dist: 15, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'to the field', t: tWalk0 + 0.5, move: 3.2, at: (t) => { const s = stateOf('farmer', t); return [s.p[0] + 0.5, 1.3, s.p[1]]; }, yaw: -4, pitch: 28, dist: 16, drift: { dist: -0.05 } },
    { name: 'hoeing', t: L('R01_field:3').t0 - 0.4, move: 2.0, at: [FF[0] + 0.5, 1.4, FF[1]], yaw: 18, pitch: 24, dist: 10.5, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'sweat', t: L('R01_field:4').t0 + 1.4, move: 2.0, at: [FF[0], 1.9, FF[1]], yaw: 24, pitch: 18, dist: 6.5, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'clank', t: tClank - 0.6, move: 1.0, at: [mix2(FF, SPOTS.pit, 0.5)[0], 0.9, mix2(FF, SPOTS.pit, 0.5)[1]], yaw: 30, pitch: 32, dist: 8.5, drift: { dist: -0.06 } },
    { name: 'what was that?', t: L('R01_field:6').t0 - 0.2, move: 1.6, at: [FF[0], 2.15, FF[1]], yaw: 30, pitch: 16, dist: 6.8, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'the pit', t: S2.tIn + 0.3, move: 2.6, at: [SPOTS.pit[0] - 0.6, 0.6, SPOTS.pit[1]], yaw: 22, pitch: 40, dist: 10, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'a round lid', t: tLid - 0.2, move: 1.8, at: [SPOTS.pit[0], 0.2, SPOTS.pit[1]], yaw: 18, pitch: 48, dist: 6.4, drift: { dist: -0.05 } },
    { name: 'he pulls', t: tPull0 - 0.4, move: 1.8, at: [mix2(PULL, SPOTS.pit, 0.5)[0], 1.1, mix2(PULL, SPOTS.pit, 0.5)[1]], yaw: 40, pitch: 22, dist: 8.6, drift: { dist: -0.1, yaw: -0.3 } },
    { name: 'the jar is out', t: tOut + 0.4, move: 1.6, at: [SPOTS.pit[0] - 0.6, 0.9, SPOTS.pit[1]], yaw: 24, pitch: 22, dist: 8.0, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'shiny jar', t: L('R02_pit:6').t0, move: 2.0, at: [SPOTS.pit[0], 0.8, SPOTS.pit[1]], yaw: 6, pitch: 16, dist: 5.4, band: 0.42, drift: { dist: -0.05, yaw: 0.4 } },
    { name: 'wide: the yard', t: S3.tIn + 0.2, move: 3.4, at: [J[0], 1.3, J[1] - 2.6], yaw: 0, pitch: 34, dist: 22, drift: { dist: -0.15, yaw: 0.15 } },
    { name: 'the wife comes out', t: tWife0 + 0.6, move: 2.4, at: (t) => { const s = stateOf('wife', t); return [lerp(s.p[0], J[0], 0.4), 1.4, lerp(s.p[1], J[1], 0.4)]; }, yaw: -6, pitch: 26, dist: 12.5, drift: { dist: -0.05 } },
    { name: 'tap tap', t: L('R03_hoes:2').t0 + 0.4, move: 1.8, at: [mix2(J, YW, 0.5)[0], 1.3, mix2(J, YW, 0.5)[1]], yaw: -16, pitch: 20, dist: 7.6, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the hoe falls in', t: L('R03_hoes:3').t0 + 0.6, move: 1.8, at: [mix2(J, YF, 0.4)[0], 1.3, mix2(J, YF, 0.4)[1]], yaw: 12, pitch: 26, dist: 8.2, drift: { dist: -0.05 } },
    { name: 'two hoes!', t: tTwo - 0.6, move: 1.2, at: [J[0] + 1.3, 1.4, J[1]], yaw: -10, pitch: 22, dist: 10.0, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'more hoes', t: tMore + 0.4, move: 2.2, at: [J[0], 1.0, J[1] + 0.6], yaw: 4, pitch: 34, dist: 12.5, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'the two by the jar', t: S4.tIn + 0.2, move: 2.2, at: [J[0], 1.2, J[1]], yaw: 0, pitch: 26, dist: 10.5, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'something else?', t: L('R04_coins:2').t0 - 1.7, move: 1.3, at: head('farmer', L('R04_coins:2').t0, -0.15), yaw: 26, pitch: 14, dist: 6.2, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'coins!', t: tToss - 0.4, move: 1.6, at: [J[0], 0.8, J[1] + 0.6], yaw: 6, pitch: 38, dist: 10, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'rolling coins', t: tRoll + 0.2, move: 1.8, at: [J[0] + 0.4, 0.4, J[1] + 1.8], yaw: -10, pitch: 30, dist: 7.2, band: 0.42, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'they laugh', t: L('R04_coins:5').t0 - 0.4, move: 1.8, at: [J[0], 1.6, J[1] - 0.2], yaw: 0, pitch: 18, dist: 9.0, drift: { dist: -0.06 } },
    { name: 'rice for the neighbours', t: S5.tIn + 0.3, move: 3.0, at: [J[0] + 3.2, 1.2, J[1] + 1.2], yaw: 10, pitch: 28, dist: 11, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'wide: the lane', t: L('R05_village:2').t0 + 1.4, move: 3.2, at: [16, 1.0, -8], yaw: -8, pitch: 34, dist: 30, drift: { dist: -0.12, yaw: 0.1 } },
    { name: 'door to door', t: tGo + 2.4, move: 2.4, at: (t) => { const s = stateOf('farmer', t); return [lerp(s.p[0], 20.5, 0.5), 1.4, lerp(s.p[1], -10, 0.5)]; }, yaw: 0, pitch: 28, dist: 18, drift: { dist: -0.05 } },
    { name: 'a happy village', t: L('R05_village:5').t0 + 0.6, move: 2.4, at: [22.5, 1.2, -9.0], yaw: 6, pitch: 30, dist: 22, drift: { dist: -0.1, yaw: 0.15 } },
    { name: 'children hop, the dog barks', t: L('R05_village:6').t0 - 0.5, move: 2.0, at: [24.0, 0.9, -4.6], yaw: 4, pitch: 22, dist: 10.5, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the rich man at his gate', t: S6.tIn + 0.2, move: 3.4, at: [SPOTS.gate[0], 1.6, SPOTS.gate[1] + 3], yaw: -6, pitch: 22, dist: 14, drift: { dist: -0.1, yaw: 0.15 } },
    { name: 'the farmer comes', t: tCome0 + 0.6, move: 2.2, at: [mix2(GF, GR, 0.4)[0], 1.4, mix2(GF, GR, 0.4)[1]], yaw: -10, pitch: 22, dist: 11, drift: { dist: -0.06 } },
    { name: 'lend me that jar', t: at('R06_rich:3', 's1', -1.6), move: 1.3, at: head('rich', at('R06_rich:3', 's1'), -0.2), yaw: -28, pitch: 12, dist: 6.4, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'the two at the gate: use it, then / thanks, hehe', t: at('R06_rich:4', 0, 0.2), move: 1.6, at: mid(GF, GR, 1.75), yaw: 0, pitch: 14, dist: 10.0, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'he runs off with it', t: tRun0 - 0.3, move: 2.0, at: (t) => { const s = stateOf('rich', Math.min(t, tRun1 - 0.6)); return [lerp(s.p[0], GF[0], 0.3), 1.2, s.p[1]]; }, yaw: -14, pitch: 22, dist: 14, drift: { dist: 0 } },
    { name: 'the big room rises', t: S7.tIn + 0.3, move: 3.6, at: [SPOTS.hall[0], 1.8, SPOTS.hall[1] - 1.5], yaw: 0, pitch: 26, dist: 20, drift: { dist: -0.15, yaw: 0.1 } },
    { name: 'gold, a mountain of it', t: L('R07_gold:1').t0 + 0.6, move: 2.2, at: [mix2(RICH_GOLD, HJ, 0.5)[0], 1.5, mix2(RICH_GOLD, HJ, 0.5)[1]], yaw: 6, pitch: 16, dist: 7.6, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'plop plop', t: tGold0, move: 1.6, at: [HJ[0] - 0.4, 1.2, HJ[1]], yaw: 18, pitch: 26, dist: 6.6, drift: { dist: -0.05 } },
    { name: 'buried in gold', t: tPour - 0.3, move: 1.2, at: [mix2(RICH_GOLD, HJ, 0.4)[0], 1.0, mix2(RICH_GOLD, HJ, 0.4)[1] + 0.5], yaw: 4, pitch: 26, dist: 11, drift: { dist: -0.1, yaw: 0.15 } },
    { name: 'help!', t: at('R07_gold:3', 's1', -0.3), move: 1.0, at: [RICH_GOLD[0], 1.6, RICH_GOLD[1]], yaw: 10, pitch: 14, dist: 6.4, drift: { dist: -0.05 } },
    { name: 'crawling out', t: tCrawl + 0.2, move: 1.8, at: [mix2(RICH_GOLD, FREE, 0.5)[0], 0.9, mix2(RICH_GOLD, FREE, 0.5)[1]], yaw: 0, pitch: 24, dist: 9.0, drift: { dist: -0.06, yaw: -0.2 } },
    { name: 'the father comes in', t: S8.tIn + 0.2, move: 2.6, at: [HJ[0] - 3.4, 1.4, HJ[1] + 1.0], yaw: 0, pitch: 24, dist: 15, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'what is this?', t: at('R08_fathers:2', 's1', -0.5), move: 1.4, at: head('father', at('R08_fathers:2', 's1'), -0.2), yaw: 30, pitch: 12, dist: 6.0, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'on tiptoe', t: tTip - 0.2, move: 1.6, at: [mix2(PEEK, HJ, 0.5)[0], 1.5, mix2(PEEK, HJ, 0.5)[1]], yaw: 20, pitch: 18, dist: 7.6, drift: { dist: -0.05 } },
    { name: 'splash: in he goes', t: tFall - 0.5, move: 1.2, at: [HJ[0], 1.4, HJ[1]], yaw: 12, pitch: 28, dist: 8.2, drift: { dist: -0.05 } },
    { name: 'where is father?', t: L('R08_fathers:5').t0 - 1.6, move: 1.2, at: head('rich', L('R08_fathers:5').t0, -0.2), yaw: -20, pitch: 14, dist: 6.6, drift: { dist: -0.05 } },
    { name: 'fathers out of the jar', t: tOut0 - 0.8, move: 1.8, at: [HJ[0] - 0.3, 1.3, HJ[1] + 1.4], yaw: 0, pitch: 26, dist: 13.5, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'I am the real one! no, I am!', t: tBicker - 1.5, move: 1.4, at: mid(DAD_SPOTS[0], DAD_SPOTS[1], 1.75), yaw: 4, pitch: 16, dist: 11.5, drift: { dist: -0.04 } },
    { name: 'all of them bicker', t: at('R08_fathers:7', 's2', -0.3), move: 1.6, at: [HJ[0] - 0.4, 1.4, HJ[1] + 1.6], yaw: 0, pitch: 24, dist: 14, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'hungry!', t: tHungry - 1.5, move: 1.2, at: head('dad7', tHungry, -0.2), yaw: 0, pitch: 14, dist: 7.0, drift: { dist: -0.04 } },
    { name: 'the tray', t: tTray - 0.2, move: 1.6, at: [HJ[0] - 0.4, 1.3, HJ[1] + 2.0], yaw: 4, pitch: 26, dist: 15, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'eight fathers milling', t: S9.tIn + 0.2, move: 2.0, at: [HJ[0] - 0.4, 1.3, HJ[1] + 1.8], yaw: -6, pitch: 30, dist: 17, drift: { dist: -0.06, yaw: 0.12 } },
    { name: 'enough!', t: tShout - 0.3, move: 1.4, at: head('rich', tShout + 0.5, -0.2), yaw: 16, pitch: 12, dist: 6.6, drift: { dist: -0.04 } },
    { name: 'the jar up high', t: tLift - 0.3, move: 1.4, at: [RICH9[0] + 0.4, 2.0, RICH9[1]], yaw: 14, pitch: 10, dist: 9.0, drift: { dist: -0.05 } },
    { name: 'crash', t: tCrash - 0.5, move: 1.2, at: [HJ[0] - 0.6, 1.2, HJ[1] + 1.4], yaw: 0, pitch: 28, dist: 14.5, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'quiet; head down', t: L('R09_crash:7').t0 + 1.6, move: 2.2, at: mid(RICH9, [RICH9[0] + 0.9, RICH9[1]], 1.7), yaw: 10, pitch: 14, dist: 7.6, drift: { dist: -0.05 } },
    { name: 'sorry, father', t: L('R09_crash:8').t0 - 1.5, move: 1.3, at: head('rich', L('R09_crash:8').t0, -0.2), yaw: 24, pitch: 12, dist: 6.2, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'pat pat', t: tPat - 0.6, move: 1.6, at: mid(RICH9, [RICH9[0] + 1.65, RICH9[1] + 0.45], 1.7), yaw: 0, pitch: 16, dist: 7.0, drift: { dist: -0.05 } },
    { name: 'back to the farmer\'s yard', t: S10.tIn + 0.4, move: 4.0, at: [J[0] + 2, 1.3, J[1]], yaw: 6, pitch: 30, dist: 18, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'the tables', t: tSet, move: 2.2, at: [J[0] + 0.4, 1.0, J[1] - 0.2], yaw: 0, pitch: 30, dist: 12, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'it is fine now', t: L('R10_feast:4').t0 - 1.6, move: 1.3, at: head('farmer', L('R10_feast:4').t0, -0.2), yaw: 30, pitch: 12, dist: 6.4, drift: { dist: -0.04 } },
    { name: 'thank you all', t: L('R10_feast:5').t0 - 1.9, move: 1.3, at: head('rich', L('R10_feast:5').t0, -0.2), yaw: -24, pitch: 12, dist: 6.6, drift: { dist: -0.04 } },
    { name: 'everyone eats', t: L('R10_feast:5').t0 + 2.0, move: 2.0, at: [J[0] + 0.4, 1.2, J[1] - 0.4], yaw: 0, pitch: 22, dist: 11, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'wide: laughter over the village', t: L('R10_feast:6').t0 + 1.6, move: 4.0, at: [4, 1.5, -5], yaw: -4, pitch: 38, dist: 40, drift: { dist: 0.3, yaw: -0.05 } },
  ];

  // ---- the sound ------------------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -5, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, S7.tIn + 1, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('amb.birds_day', S10.tIn, END - 0.4, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, S3.tIn + 0.4, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', S3.tIn + 1.0, S5.tIn + 0.6, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.8 });
  D.loop('music.home', S5.tIn + 1.0, S7.tIn + 0.5, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.build', S7.tIn + 1.0, tCrash - 0.3, { gain_db: -7, fadeIn: 1.5, fadeOut: 0.6 });
  D.loop('music.home', S10.tIn + 0.5, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(tClear + 0.2, 2, 'paper.flap_up', -6); flaps(S7.tIn + 0.6, 3); flaps(S10.tIn + 0.2, 2, 'paper.fold_down'); flaps(tSet, 2, 'paper.flap_up', -5);
  try {
    D.sound('build.brick', tClank - 0.02, { gain_db: -2 });
    D.sound('ui.pop', tOut, { gain_db: 0 });
    D.sound('paper.pat', tTap - 0.3, { gain_db: -1 }); D.sound('paper.pat', tTap + 0.05, { gain_db: -1 });
    HOE_OUT.forEach(([t0]) => D.sound('ui.pop', t0 + 0.05, { gain_db: -3 }));
    D.sound('ui.pop', tBurst, { gain_db: 0 });
    for (const [t0] of [[tGold0], [tGold0 + 1.1], [tGold0 + 2.2]]) D.sound('paper.pat', t0 + 0.6, { gain_db: -2 });
    D.sound('ui.pop', tPour, { gain_db: 1 });
    D.sound('wolf.flop', tFall + 0.6, { gain_db: -2 });
    OUT_T.forEach((t0) => D.sound('ui.pop', t0, { gain_db: -4 }));
    D.sound('build.brick', tCrash - 0.05, { gain_db: 2 });
    dads.forEach((_, j) => D.sound('paper.fold_down', tCrash + 0.15 + j * 0.12, { gain_db: -8 }));
  } catch (e) { console.warn(e); }

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => {
    let P = people[who];
    return [[0, 0.45, 0.2], [-0.3, 0.55, 0.2], [0.3, 0.55, 0.2], [0, 0.15, 0.2]].map((p) => { const v = P.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
  };
  return { update, shots, base, speakerPoint, stateOf, people, fatherSpeaker, spots: { jar: J, hallJar: HJ } };
}
