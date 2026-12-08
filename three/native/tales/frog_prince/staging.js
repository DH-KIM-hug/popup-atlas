// 개구리 왕자 / staging: what the princess, the frog, the king, the prince, the ball, the sets, the lens and the sound do
// at every moment of the ten scenes, as pure functions of the tale time. Every time is read from the timeline (the
// measured clips), so a re-timed line moves its action with it.
//   R01 성 뜰        the castle garden; the princess bounces her golden ball, throws it high
//   R02 샘가         the spring in the wood: fish in the water; the ball goes higher, flies off, drops over the water
//   R03 풍덩         the splash, the rings; the ball is gone; she sits down and cries
//   R04 개구리의 약속  bubbles: the frog comes up, hops onto the bank; the promise
//   R05 공을 찾았어요  the frog dives, swims this way and that, comes up with the ball; she runs off; he blinks alone
//   R06 문 앞의 개구리  the dining room; the frog at the door, hops over the threshold; she says no and turns away
//   R07 아버지의 말씀  the king walks in; the promise must be kept; she takes the frog to the table
//   R08 같이 먹어요    at the table: bread; the frog bites, she bites and smiles
//   R09 베개 위로 폴짝  her room at night: the frog hops onto the pillow; 팡! paper stars: the prince
//   R10 약속을 지켜요  the garden next day: the two of them toss the golden ball
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, hops, lerpAngle } from '../../lib/tracks.js';
import { AREA, POND, TABLE, BED, PILLOW, DOOR } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

/** Timing the tale adds to the measured clips: the opening, the pop-up folds between scenes, room for an action. */
export const STAGING = {
  opening: 3.6,
  leads: { R02_spring: 4.4, R03_splash: 0.6, R04_promise: 1.2, R05_found: 1.0, R06_door: 4.6, R07_king: 1.0, R08_dinner: 2.6, R09_pillow: 3.4, R10_friends: 4.6 },
  pads: { 'R01_yard:5': { post: 0.4 }, 'R02_spring:3': { post: 0.3 }, 'R04_promise:1': { pre: 0.4 }, 'R05_found:2': { post: 0.6 }, 'R05_found:4': { post: 0.5 }, 'R06_door:4': { post: 0.4 }, 'R07_king:8': { post: 0.8 }, 'R09_pillow:5': { post: 0.3 }, 'R09_pillow:6': { pre: 0.2 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, cast, props, world }) {
  const { prin, frog, king, prince } = cast, { ball, ripples, splash, fish, burst } = props;
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], S = (k) => tl.byId[k], END = tl.duration;
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  const R = ['R01_yard', 'R02_spring', 'R03_splash', 'R04_promise', 'R05_found', 'R06_door', 'R07_king', 'R08_dinner', 'R09_pillow', 'R10_friends'].map(S);
  const [R1, R2, R3, R4, R5, R6, R7, R8, R9, R10] = R;

  // ---- places ------------------------------------------------------------------------------------------------------------
  const YX = AREA.yard[0], HX = AREA.hall[0];
  const P_YARD = [YX - 0.6, 0, 2.4], P_BANK = [-6.0, 0, 1.4], F_RISE = [-1.7, 0, 0.2], F_BANK = [-3.4, 0, 1.7], F_DIVE = [-0.4, 0, -0.4];
  const BALL_FALL = [0.9, 0, -1.0];
  const P_HALL = [32.6, 0, 0.9], P_AWAY = [34.0, 0, 1.2], K_IN = [46.0, 0, 1.6], K_STOP = [37.2, 0, 1.3];
  const F_DOOR = [DOOR.x, 0, DOOR.z - 1.2], F_IN = [DOOR.x + 1.0, 0, -1.2], F_TABLE = [TABLE.x - 1.25, TABLE.h, TABLE.z + 0.45];
  const P_SEAT = [TABLE.x + 1.2, 0, TABLE.z - TABLE.d / 2 - 0.6];
  const P_ROOM = [48.6, 0, -1.2], F_ROOM = [46.6, 0, -0.7], PR_ROOM = [50.6, 0, -1.6], F_PILLOW = [PILLOW.x, PILLOW.y + 0.02, PILLOW.z];
  const P_END = [YX - 1.7, 0, 2.6], PR_END = [YX + 1.5, 0, 2.4];

  // ---- the times the action lands on ---------------------------------------------------------------------------------
  const tBounce0 = at('R01_yard:3', 0, 0.6), tThrow1 = at('R01_yard:5', 0, 0.8);
  const tHigh = at('R02_spring:3', 0, 0.1), tAway = at('R02_spring:3', 0, 2.2), tSplash = at('R03_splash:1', 0, 1.1);
  const tRise = at('R04_promise:1', 0, 1.0), tBankHop = at('R04_promise:2', 0, -0.9);
  const tDive = at('R05_found:1', 0, 0.9), tUp = at('R05_found:2', 0, 0.2), tOut = at('R05_found:2', 1, 0.05);
  const tGive = at('R05_found:4', 0, 0.2), tRun = at('R05_found:4', 0, 1.1);
  const tKnock = at('R06_door:2', 0, 4.9), tHopIn = at('R06_door:4', 0, 0.2), tNo = at('R06_door:6', 0, 0.1), tTurn = at('R06_door:7', 0, 0.9);
  const tKing = R7.tIn + 0.4, tTurnBack = at('R07_king:7', 0, 2.2), tLead = at('R07_king:8', 0, 0.2);
  const tBite = at('R08_dinner:4', 0, 2.0), tBite2 = at('R08_dinner:6', 0, 1.0);
  const tPillow0 = at('R09_pillow:5', 0, 0.3), tPillow1 = at('R09_pillow:5', 0, 3.4), tPang = at('R09_pillow:6', 0, 0.95);
  const tPass = at('R10_friends:4', 0, 0.0);

  // ---- the sets: one stands at a time; the lens crosses the page while one folds and the next rises -----------------
  stage.wave('yard', 0.3, true);
  stage.wave('yard', R2.tIn + 0.1, false);
  stage.wave('spring', R2.tIn + 1.2, true);
  stage.wave('spring', R6.tIn + 0.1, false);
  stage.wave('hall', R6.tIn + 1.3, true);
  stage.wave('hall', R10.tIn + 0.1, false);
  stage.wave('yard', R10.tIn + 1.3, true);

  // ---- helpers -------------------------------------------------------------------------------------------------------------
  /** One actor's staging: stages [t0, fn(t) -> { p, yaw, face, say, pose, hide }]; the last one started rules. */
  const lane = () => { const M = []; return { add: (t0, fn) => { M.push([t0, fn]); M.sort((a, b) => a[0] - b[0]); }, at: (t) => { let f = M[0][1]; for (const [t0, g] of M) { if (t0 <= t) f = g; else break; } return f(t); } }; };
  const walk = (a, b, t0, t1, { stepLen = 0.42, bob = 0.04, face = 'calm', head = {}, arms = 18 } = {}) => (t) => {
    const k = ease.io(clamp((t - t0) / (t1 - t0))), p = mix3(a, b, k), dist = Math.hypot(b[0] - a[0], b[2] - a[2]), s = k * dist / stepLen, mv = k > 0.001 && k < 0.999 ? 1 : 0;
    return { p: [p[0], p[1] + mv * bob * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: yawTo(a, b), face, pose: { lean: 4 * mv, step: mv * Math.sin(Math.PI * s), sway: 2 * mv * Math.sin(Math.PI * s), armL: [mv * arms * Math.sin(Math.PI * s), 4], armR: [-mv * arms * Math.sin(Math.PI * s), 4], ...head } };
  };
  const pathWalk = (pts, t0, t1, o = {}) => {                     // a walk along several points at an even pace
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const total = len[len.length - 1];
    return (t) => {
      const k = ease.io(clamp((t - t0) / (t1 - t0))), d = k * total; let i = 1; while (i < pts.length - 1 && len[i] < d) i++;
      const u = clamp((d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])), p = mix3(pts[i - 1], pts[i], u), s = d / (o.stepLen ?? 0.42), mv = k > 0.001 && k < 0.999 ? 1 : 0;
      return { p: [p[0], p[1] + mv * 0.04 * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: yawTo(pts[i - 1], pts[i]), face: o.face ?? 'calm', pose: { lean: 5 * mv, step: mv * Math.sin(Math.PI * s), sway: 2 * mv * Math.sin(Math.PI * s), armL: [mv * 18 * Math.sin(Math.PI * s), 4], armR: [-mv * 18 * Math.sin(Math.PI * s), 4], ...(o.head || {}) } };
    };
  };
  const HOLD = { armL: [52, -16], armR: [52, -16] };
  const talkNod = (who, t, amp = 3) => { const sp = D.speaking(t); return sp && sp.who === who ? amp * sp.level : 0; };

  // ---- the princess ---------------------------------------------------------------------------------------------------------
  const P = lane();
  // R01: in the yard, the ball held; she bounces it, then throws it up and catches it
  P.add(0, (t) => {
    const bouncing = t > tBounce0 && t < at('R01_yard:4', 1, 0.2), th = pulse(t, tThrow1 - 0.3, tThrow1 + 2.2, 0.3, 0.4);
    const b = bouncing ? Math.abs(Math.sin(Math.PI * (t - tBounce0) / 0.62)) : 0;
    return { p: P_YARD, yaw: 14, face: 'happy', pose: { armL: [50 - 22 * b + 80 * th, -14], armR: [50 - 22 * b + 80 * th, -14], headPitch: bouncing ? 12 * (1 - b) : -18 * th, headYaw: -6, lean: -3 * th } };
  });
  // R02: on the bank; bounces, throws higher, "어머나"
  P.add(R2.tIn, (t) => {
    const th = pulse(t, tHigh - 0.2, tAway + 0.6, 0.3, 0.5), gasp = t > tAway + 0.3, b = t < tHigh - 0.3 && t > R2.tFirst ? Math.abs(Math.sin(Math.PI * (t - R2.tFirst) / 0.62)) : 0;
    return { p: P_BANK, yaw: gasp ? 70 : 40, face: gasp ? 'wow' : 'happy', pose: { armL: [50 - 22 * b + 90 * th, -14 + (gasp ? 30 : 0)], armR: [50 - 22 * b + 90 * th, -14 + (gasp ? 30 : 0)], headPitch: -20 * th, headYaw: gasp ? -20 : -10, lean: gasp ? -5 : 0 } };
  });
  // R03: she watches the water, cries, sits down
  const tSit = at('R03_splash:4', 0, 0.6);
  P.add(R3.tIn, (t) => {
    const sit = ease.io(clamp((t - tSit) / 0.8)), sob = t > at('R03_splash:3', 0, 0) ? Math.sin(t * 9) : 0, cry = t > at('R03_splash:2', 1, 0.3);
    return { p: P_BANK, yaw: 62, face: cry ? 'cry' : 'wow', pose: { sit: 0.85 * sit, armL: cry ? [100, -24] : [40, 20], armR: cry ? [100, -24] : [40, 20], headPitch: cry ? 14 : 8, headYaw: -18, shake: [0.006 * sob, 0], lean: cry ? 8 : 0 } };
  });
  // R04: the frog comes up: she looks; stands; wipes her tears; nods; "좋아, 약속할게!"
  const tStand = at('R04_promise:3', 0, -0.4), tWipe = at('R04_promise:5', 0, 0.2), tNod = at('R04_promise:5', 0, 2.2), tOk = at('R04_promise:6', 0, 0.1);
  P.add(R4.tIn, (t) => {
    const sit = 1 - ease.io(clamp((t - tStand) / 0.7)), wipe = pulse(t, tWipe, tWipe + 1.8, 0.3, 0.3), nod = pulse(t, tNod, tNod + 1.4, 0.2, 0.2) * Math.sin((t - tNod) * 10), hop = pulse(t, tOk, tOk + 0.5, 0.2, 0.3);
    const face = t < tStand ? (t > tRise ? 'wow' : 'cry') : t < tOk ? 'sad' : 'happy';
    return { p: P_BANK, yaw: 64, face, pose: { sit: 0.85 * sit, y: 0.18 * hop, armL: [t < tStand ? 90 : 20 + 100 * wipe, -20], armR: [t < tStand ? 90 : 14 + 30 * hop, -6], headPitch: 6 + 9 * nod - talkNod('prin', t), headYaw: -24, headRoll: 6 * wipe } };
  });
  // R05: "내 공이다!" - takes the ball, runs off to the left, out of the frame
  const RUNPATH = [P_BANK, [-8.5, 0, 2.6], [-14.5, 0, 4.0], [-19, 0, 4.4]];
  P.add(R5.tIn, (t) => {
    if (t >= tRun) { const w = pathWalk(RUNPATH, tRun, tRun + 2.6, { stepLen: 0.6, face: 'happy' })(t); w.pose = { ...w.pose, ...HOLD, lean: 14, headYaw: 0 }; w.hide = t > tRun + 2.55; return w; }
    const hop = pulse(t, at('R05_found:3', 0, 0), at('R05_found:3', 0, 0.6), 0.2, 0.3), got = t > tGive + 0.4;
    return { p: P_BANK, yaw: 64, face: t > at('R05_found:3', 0, -0.3) ? 'wow' : 'calm', pose: { y: 0.18 * hop, armL: got ? HOLD.armL : [30 + 60 * hop, -10], armR: got ? HOLD.armR : [30 + 60 * hop, -10], headYaw: -18, headPitch: 6 } };
  });
  // R06: in the dining room, facing the door; "싫어! 저리 가!"; arms crossed, she turns away
  P.add(R6.tIn, (t) => {
    const mv = ease.io(clamp((t - tNo) / 0.6)), turn = ease.io2(clamp((t - tTurn) / 0.6)), cross = ease.io(clamp((t - tNo + 0.1) / 0.4));
    const p = mix3(P_HALL, P_AWAY, mv), look = t > tKnock - 0.3 ? -70 : -25;
    return { p, yaw: lerp(look, 120, turn), face: t >= tNo - 0.2 ? 'cross' : t > tKnock ? 'wow' : 'calm', pose: { armL: [lerp(4, 62, cross), lerp(4, -58, cross)], armR: [lerp(4, 70, cross), lerp(4, -52, cross)], headYaw: lerp(-10, -36, turn), headPitch: 4, headRoll: -6 * turn } };
  });
  // R07: the king: she turns to him, head down; pouts; turns back to the frog; walks to the table with it
  const tFaceKing = at('R07_king:3', 0, -0.2);
  P.add(R7.tIn, (t) => {
    const toK = ease.io2(clamp((t - tFaceKing) / 0.8)), back = ease.io2(clamp((t - tTurnBack) / 0.8));
    const yaw = lerp(lerp(120, 75, toK), -60, back), hush = t > at('R07_king:4', 0, -0.3) && t < tTurnBack;
    if (t > tLead) { const w = walk(P_AWAY, [TABLE.x - 3.6, 0, 0.6], tLead, tLead + 1.8, { face: 'calm' })(t); return w; }
    return { p: P_AWAY, yaw, face: t > at('R07_king:7', 0, 0) ? 'cross' : hush ? 'sorry' : 'calm', pose: { armL: hush ? [20, -30] : [62, -58], armR: hush ? [20, -30] : [70, -52], headPitch: hush ? 16 : 4, headYaw: lerp(-36, -14, toK) } };
  });
  // R08: round the table to her seat; sits; "같이 먹자"; bites her bread, smiles
  const SEATPATH = [[TABLE.x - 3.6, 0, 0.6], [TABLE.x + 4.4, 0, 0.4], [TABLE.x + 4.4, 0, P_SEAT[2]], P_SEAT];
  P.add(R8.tIn - 0.6, (t) => {
    const tw1 = R8.tFirst + 1.6;
    if (t < tw1) return pathWalk(SEATPATH, R8.tIn - 0.6, tw1, { stepLen: 0.55 })(t);
    const sit = ease.io(clamp((t - tw1) / 0.6)), bite = pulse(t, tBite2 - 0.2, tBite2 + 1.4, 0.3, 0.3), smile = t > tBite2 + 0.8;
    return { p: P_SEAT, yaw: lerp(-90, -35, sit), face: smile ? 'happy' : 'calm', pose: { sit: 0.5 * sit, armL: [40, -12], armR: [40 + 70 * bite, -20 - 20 * bite], headYaw: -18, headPitch: 6 - talkNod('prin', t) } };
  });
  // R09: her room; she looks at the pillow; points to it; the light; "어머"
  const tLookP = at('R09_pillow:3', 0, 0.2), tPoint = at('R09_pillow:4', 0, 1.6), tWow = at('R09_pillow:9', 0, 0);
  P.add(R9.tIn, (t) => {
    const look = pulse(t, tLookP, at('R09_pillow:4', 0, 0.8), 0.5, 0.5), point = pulse(t, tPoint, tPoint + 2.6, 0.4, 0.5), dazzle = pulse(t, tPang - 0.05, tPang + 1.6, 0.1, 0.6), hop = pulse(t, tWow + 0.3, tWow + 0.9, 0.2, 0.3);
    const face = t > tWow - 0.4 ? 'wow' : t > tPang - 0.1 ? 'wow' : t > tLookP && t < tPoint ? 'sorry' : 'calm';
    return { p: P_ROOM, yaw: t > tPang + 1 ? 70 : lerp(-42, 30, look), face, pose: { y: 0.18 * hop, armL: [10 + 90 * dazzle, -20], armR: [10 + 70 * point + 90 * dazzle, 30 * point - 20 * dazzle], headYaw: lerp(-10, 30, look), headPitch: 10 * look + 4, lean: -6 * dazzle } };
  });
  // R10: the garden; hands out to the prince; the ball back and forth
  P.add(R10.tIn, (t) => {
    const reach = pulse(t, at('R10_friends:2', 0, 0), at('R10_friends:3', 1, 0.2), 0.6, 0.5), hop = pulse(t, at('R10_friends:3', 0, 0.1), at('R10_friends:3', 0, 0.7), 0.2, 0.3);
    const pass = t > tPass ? Math.cos(Math.PI * ((t - tPass) / 1.25)) : 0;
    return { p: P_END, yaw: 62, face: 'happy', pose: { y: 0.18 * hop, armL: t > tPass ? [50 + 30 * Math.max(0, pass), -14] : [12 + 40 * reach, -6], armR: t > tPass ? [50 + 30 * Math.max(0, pass), -14] : [12 + 70 * reach, 10], headYaw: -26, headPitch: -talkNod('prin', t) } };
  });

  // ---- the frog -----------------------------------------------------------------------------------------------------------
  const F = lane();
  const frogHop = (pts, t0, t1, height = 0.6, extra = {}) => { const hp = hops(pts, t0, t1, { height, hang: 0.7 }); return (t) => { const h = hp(t); return { p: h.p, yaw: deg(h.yaw), air: h.air, land: h.land, ...extra }; }; };
  F.add(0, () => ({ p: F_RISE, hide: true }));
  // R04: up through the water (the spring's sheet hides what is still under it), then onto the bank
  F.add(tRise - 0.1, (t) => {
    const k = ease.out(clamp((t - tRise) / 1.4)), bob = Math.sin(t * 2.2) * 0.03;
    if (t < tBankHop) return { p: [F_RISE[0], -0.95 + 0.62 * k + bob * k, F_RISE[2]], yaw: -60, face: 'calm', pose: { headPitch: -6 } };
    const h = frogHop([F_RISE, F_BANK], tBankHop, tBankHop + 0.8, 0.7)(t), yIn = -0.33 * (1 - clamp((t - tBankHop) / 0.3));
    return { p: [h.p[0], h.p[1] + yIn, h.p[2]], yaw: lerp(-60, -70, clamp((t - tBankHop) / 0.8)), face: 'calm', pose: { kick: h.air, lean: 8 * h.air } };
  });
  F.add(tBankHop + 0.85, (t) => {
    const hp = pulse(t, at('R04_promise:4', 0, 0), at('R04_promise:4', 0, 0.45), 0.15, 0.25);
    return { p: [F_BANK[0], 0.2 * hp, F_BANK[2]], yaw: -66, face: t > at('R04_promise:6', 0, 0) ? 'happy' : 'calm', pose: { kick: hp, headYaw: 24, headPitch: -4 - talkNod('frog', t, 4) } };
  });
  // R05: the dive, the zigzag swim (only the head above the water), out with the ball
  F.add(tDive - 0.6, (t) => {
    if (t < tDive + 0.5) { const h = frogHop([F_BANK, F_DIVE], tDive - 0.6, tDive + 0.1, 0.9)(t); const under = clamp((t - tDive - 0.1) / 0.3); return { p: [h.p[0], h.p[1] - 1.1 * under, h.p[2]], yaw: h.yaw, face: 'happy', pose: { kick: h.air + under } }; }
    if (t < tUp) return { p: F_DIVE, hide: true };
    const k = clamp((t - tUp) / (tOut - tUp - 0.8)), zig = Math.sin(k * Math.PI * 3) * 1.2;
    const p = mix3([F_DIVE[0] + 1.2, 0, F_DIVE[2] - 0.8], F_RISE, ease.io(k));
    if (t < tOut - 0.6) return { p: [p[0] + zig * (1 - k), -0.62 + 0.02 * Math.sin(t * 6), p[2]], yaw: deg(Math.atan2(Math.cos(k * Math.PI * 3) * 1.2 + (F_RISE[0] - F_DIVE[0]), F_RISE[2] - F_DIVE[2] + 0.8)), face: 'calm', pose: {} };
    const h = frogHop([F_RISE, F_BANK], tOut - 0.6, tOut + 0.2, 0.7)(t), yIn = -0.62 * (1 - clamp((t - tOut + 0.6) / 0.3));
    return { p: [h.p[0], h.p[1] + yIn, h.p[2]], yaw: -66, face: 'happy', pose: { kick: h.air } };
  });
  F.add(tOut + 0.25, (t) => {
    const call = t > at('R05_found:5', 0, -0.2) && t < at('R05_found:5', 1, 0.4), alone = t > at('R05_found:6', 0, 0), blink = alone && ((t - at('R05_found:6', 0, 0)) % 1.1) < 0.18;
    return { p: F_BANK, yaw: call ? -100 : -66, face: blink ? 'blink' : alone ? 'sad' : call ? 'wow' : 'happy', pose: { arms: call ? 70 : 0, headYaw: call ? 30 : 20, headPitch: alone ? 8 : -4, y: call ? 0.05 * Math.abs(Math.sin(t * 10)) : 0 } };
  });
  // R06: at the door, beyond the threshold; knocks; hops in; asks
  F.add(R6.tIn, () => ({ p: [DOOR.x, 0, DOOR.z - 2.2], hide: true }));
  F.add(at('R06_door:2', 0, 1.0), (t) => {
    if (t < tHopIn) { const h = frogHop([[DOOR.x - 0.2, 0, DOOR.z - 2.6], F_DOOR], at('R06_door:2', 0, 1.0), at('R06_door:2', 0, 3.2), 0.5)(t); const knock = pulse(t, tKnock - 0.1, tKnock + 0.7, 0.1, 0.1) * Math.abs(Math.sin((t - tKnock) * 9)); return { p: h.p, yaw: 8, face: 'calm', pose: { kick: h.air, arms: 70 * knock } }; }
    const h = frogHop([F_DOOR, [DOOR.x + 0.3, 0, DOOR.z + 1.2], [DOOR.x + 0.7, 0, -3.6], F_IN], tHopIn, at('R06_door:4', 1, 0.2), 0.75)(t);
    return { p: h.p, yaw: h.yaw, face: 'happy', pose: { kick: h.air, lean: 8 * h.air } };
  });
  F.add(at('R06_door:4', 1, 0.25), (t) => {
    const ask = t > at('R06_door:5', 0, -0.2) && t < at('R06_door:5', 1, 0.3), hp = pulse(t, at('R06_door:5', 0, 0), at('R06_door:5', 0, 0.45), 0.15, 0.25), wig = pulse(t, at('R06_door:7', 1, -0.6), at('R06_door:7', 1, 0.6), 0.2, 0.2);
    return { p: [F_IN[0], 0.2 * hp, F_IN[2]], yaw: lerp(70, yawTo(F_IN, P_HALL) + 20, clamp((t - at('R06_door:4', 1, 0.25)) / 0.6)), face: t > tNo ? 'sad' : ask ? 'calm' : 'happy', pose: { kick: hp, headYaw: -20, headPitch: -10, headRoll: 8 * Math.sin(t * 9) * wig } };
  });
  // R07: waits; then two hops up onto the table (to the chair's height, then the top)
  F.add(tLead + 0.6, (t) => {
    const h = frogHop([F_IN, [TABLE.x - 3.0, 0, -0.4], [F_TABLE[0] - 0.4, F_TABLE[1], F_TABLE[2] + 0.2], F_TABLE], tLead + 0.6, at('R07_king:8', 1, 0.6), [0.6, 1.9, 0.3])(t);
    return { p: h.p, yaw: h.yaw, face: 'happy', pose: { kick: h.air } };
  });
  F.add(at('R07_king:8', 1, 0.65), (t) => {
    const lean = pulse(t, tBite - 0.6, tBite + 0.6, 0.3, 0.3), munch = t > tBite && t < at('R08_dinner:5', 1, 0.0) ? Math.abs(Math.sin(t * 8)) : 0, hp = pulse(t, at('R08_dinner:5', 0, 0.1), at('R08_dinner:5', 0, 0.6), 0.15, 0.25);
    return { p: [F_TABLE[0], F_TABLE[1] + 0.15 * hp, F_TABLE[2]], yaw: 28 + 40 * lean, face: t > tBite ? 'happy' : 'calm', open: munch > 0.5 ? true : null, pose: { lean: 24 * lean, kick: hp, headYaw: -10, headPitch: -talkNod('frog', t, 4) } };
  });
  // R09: follows her into her room; asks; hops onto the pillow - "포옥"; 팡! gone
  F.add(R9.tIn, (t) => {
    const h = frogHop([[42.4, 0, 0.6], [44.0, 0, 0.3], [45.4, 0, -0.2], F_ROOM], R9.tIn + 0.6, at('R09_pillow:1', 1, 0.0), 0.6)(t);
    return { p: h.p, yaw: h.yaw, face: 'happy', pose: { kick: h.air } };
  });
  F.add(at('R09_pillow:1', 1, 0.05), (t) => {
    if (t < tPillow0) return { p: F_ROOM, yaw: 50, face: 'calm', pose: { headYaw: -24, headPitch: -12 - talkNod('frog', t, 4) } };
    const h = frogHop([F_ROOM, [BED.x - 1.2, BED.h, BED.z + 1.6], F_PILLOW], tPillow0, tPillow1, [1.6, 0.7])(t), sink = t > tPillow1 ? pulse(t, tPillow1 + 0.3, tPillow1 + 1.6, 0.2, 0.6) : 0;
    return { p: [h.p[0], h.p[1] - 0.06 * sink, h.p[2]], yaw: t > tPillow1 ? 10 : lerp(78, 10, clamp((t - tPillow1 + 0.45) / 0.45)), face: t > tPillow1 + 0.4 ? 'blink' : 'happy', pose: { kick: h.air, squash: sink }, hide: t > tPang + 0.05 };
  });

  // ---- the king, the prince ----------------------------------------------------------------------------------------------
  const KG = lane();
  KG.add(0, () => ({ p: K_IN, hide: true }));
  KG.add(tKing, (t) => {
    if (t < at('R07_king:2', 1, -0.6)) return walk(K_IN, K_STOP, tKing, at('R07_king:2', 1, -0.6), { stepLen: 0.5, face: 'calm' })(t);
    const finger = pulse(t, at('R07_king:5', 0, 0.1), at('R07_king:5', 1, 0.2), 0.4, 0.4);
    return { p: K_STOP, yaw: -58, face: 'kind', pose: { armR: [20 + 110 * finger, 10 - 30 * finger], armL: [10, 4], headYaw: 22, headPitch: 6 - talkNod('king', t) } };
  });
  KG.add(R8.tIn, () => ({ p: K_STOP, hide: true }));
  const PR = lane();
  PR.add(0, () => ({ p: PR_ROOM, hide: true }));
  PR.add(tPang + 0.05, (t) => {
    const hand = pulse(t, at('R09_pillow:8', 0, 0.2), at('R09_pillow:8', 1, 0.2), 0.4, 0.4);
    return { p: PR_ROOM, yaw: -64, face: t > at('R09_pillow:9', 0, 0.4) ? 'wow' : 'happy', pose: { armR: [24 + 50 * hand, -40 * hand], armL: [8, 4], headYaw: 24, headPitch: -talkNod('prince', t) } };
  });
  PR.add(R10.tIn, (t) => {
    const step = clamp((t - at('R10_friends:2', 0, 0.2)) / 0.8), reach = pulse(t, at('R10_friends:2', 0, 0), at('R10_friends:3', 1, 0.2), 0.6, 0.5), hop = pulse(t, at('R10_friends:3', 0, 0.4), at('R10_friends:3', 0, 1.0), 0.2, 0.3);
    const p = mix3(PR_END, [PR_END[0] - 0.4, 0, PR_END[2]], ease.io(step)), pass = t > tPass ? Math.cos(Math.PI * ((t - tPass) / 1.25) + Math.PI) : 0;
    return { p, yaw: -62, face: 'happy', pose: { y: 0.16 * hop, armL: t > tPass ? [50 + 30 * Math.max(0, pass), -14] : [12 + 70 * reach, 10], armR: t > tPass ? [50 + 30 * Math.max(0, pass), -14] : [12 + 30 * reach, -6], headYaw: 26, headPitch: -talkNod('prince', t) } };
  });

  // ---- the ball ---------------------------------------------------------------------------------------------------------------
  const _v = new THREE.Vector3();
  const holdAt = (who, dz = 0.42, dy = 0.98) => { who.group.updateMatrixWorld(true); const v = who.group.localToWorld(_v.set(0, dy, dz)); return [v.x, v.y, v.z]; };
  const arc = (a, b, k, h) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + h * 4 * k * (1 - k), lerp(a[2], b[2], k)];
  const ballAt = (t) => {
    const r = 0.2;
    if (t < R2.tIn + 0.4) {                                         // R01: held, bounced, thrown and caught
      const hp = holdAt(prin);
      if (t > tBounce0 && t < at('R01_yard:4', 1, 0.2)) { const u = ((t - tBounce0) / 0.62) % 1, y = r + (hp[1] - r) * Math.abs(Math.cos(Math.PI * u)); return { p: [hp[0], y, hp[2] + 0.1], vis: true }; }
      if (t > tThrow1 && t < tThrow1 + 1.6) { const k = (t - tThrow1) / 1.6; return { p: [hp[0], hp[1] + 3.2 * 4 * k * (1 - k) + 0.3, hp[2]], vis: true }; }
      return { p: hp, vis: t < R2.tIn + 0.2 };
    }
    if (t < tSplash + 0.1) {                                        // R02: bounces, two throws, then away over the water
      const hp = holdAt(prin);
      if (t < R2.tFirst) return { p: hp, vis: t > R2.tIn + 1.6 };
      if (t < tHigh - 0.3) { const u = ((t - R2.tFirst) / 0.62) % 1, y = r + (hp[1] - r) * Math.abs(Math.cos(Math.PI * u)); return { p: [hp[0], y, hp[2] + 0.1], vis: true }; }
      if (t < tHigh + 1.2) { const k = clamp((t - tHigh) / 1.2); return { p: [hp[0], hp[1] + 1.9 * 4 * k * (1 - k), hp[2]], vis: true }; }
      if (t < tAway) { const k = clamp((t - tHigh - 1.2) / (tAway - tHigh - 1.2)); return { p: [hp[0], hp[1] + 3.0 * 4 * k * (1 - k), hp[2]], vis: true }; }
      const k = clamp((t - tAway) / (tSplash - tAway)); return { p: arc(hp, [BALL_FALL[0], 0.05, BALL_FALL[2]], k, 3.4), vis: true };
    }
    if (t < tUp + 0.2) return { p: BALL_FALL, vis: false };          // R03-R05: under the water
    if (t < tGive) { frog.group.updateMatrixWorld(true); const v = frog.head.localToWorld(_v.set(0, 0.12, 0.3)); return { p: [v.x, v.y - 0.06, v.z], vis: frog.group.visible && v.y > 0.12 }; }
    if (t < tGive + 0.5) { frog.group.updateMatrixWorld(true); const v = frog.head.localToWorld(_v.set(0, 0.12, 0.3)); return { p: arc([v.x, v.y, v.z], holdAt(prin), clamp((t - tGive) / 0.5), 0.8), vis: true }; }
    if (t < R6.tIn) return { p: holdAt(prin), vis: prin.group.visible };
    if (t < R10.tIn + 1.0) return { p: [0, -5, 0], vis: false };
    if (t < tPass) return { p: holdAt(prin), vis: t > R10.tIn + 2.2 };
    const u = (t - tPass) / 1.25, n = Math.floor(u), k = u - n, a = holdAt(n % 2 ? prince : prin), b = holdAt(n % 2 ? prin : prince);
    return { p: arc(a, b, ease.io(k), 0.9), vis: true };
  };

  // ---- the spring's ripples and splash, the fish ---------------------------------------------------------------------------
  const RIP = [[tSplash, BALL_FALL, 1], [tRise - 0.2, F_RISE, 0.6], [tDive + 0.1, F_DIVE, 0.8], [tOut - 0.5, F_RISE, 0.6]];   // ring size: the rise is near the bank
  const fishAt = (t, i) => { const a = t * (0.22 + 0.06 * i) + i * 2.6, c = [POND.x + 0.6 - i * 1.6, POND.z - 0.6 + i * 0.5]; return { p: [c[0] + Math.cos(a) * (1.4 + 0.3 * i), 0.044, c[1] + Math.sin(a) * (0.9 + 0.2 * i)], yaw: -a + (i % 2 ? 0 : Math.PI) }; };

  // ---- one moment ------------------------------------------------------------------------------------------------------------
  const EMO = { prin: { happy: 'happy', sad: 'sad', toneup: 'wow' }, frog: { happy: 'happy', toneup: 'wow', sad: 'sad' }, king: {}, prince: { happy: 'happy' } };
  const SAY = { 'R03_splash:3': 'cry', 'R04_promise:3': 'sad', 'R06_door:6': 'cross', 'R07_king:4': 'sorry', 'R07_king:6': 'sorry', 'R09_pillow:4': 'calm', 'R09_pillow:9': 'wow', 'R05_found:5': 'wow' };
  const DEF = { prin: 'calm', frog: 'calm', king: 'kind', prince: 'happy' };
  const apply = (who, model, s, t) => {
    model.group.visible = !s.hide;
    if (s.hide) return;
    model.group.position.set(s.p[0], s.p[1], s.p[2]); model.group.rotation.y = rad(s.yaw ?? 0);
    const sp = D.speaking(t), me = sp && sp.who === who;
    let face = s.face || DEF[who];
    if (me) face = SAY[sp.line.id] || EMO[who][sp.seg.emotion] || s.face || DEF[who];
    model.setFace(face, s.open ?? (me ? sp.open : false));
    model.pose(s.pose || {});
  };
  const flicker = (t) => 0.82 + 0.12 * Math.sin(t * 13.1) + 0.06 * Math.sin(t * 29.7);
  const update = (t) => {
    apply('prin', prin, P.at(t), t);
    apply('frog', frog, F.at(t), t);
    apply('king', king, KG.at(t), t);
    apply('prince', prince, PR.at(t), t);
    const b = ballAt(t); ball.visible = b.vis; ball.position.set(b.p[0], b.p[1], b.p[2]); ball.rotation.y = t * 1.3; ball.rotation.z = Math.sin(t * 2) * 0.3;
    // ripples: the latest ring set within 2.4 s of its start
    let shown = false;
    for (const [t0, pos, sz] of RIP) { const d = t - t0; if (d >= 0 && d < 2.4) { ripples.position.set(pos[0], 0.05, pos[2]); ripples.scale.set(sz, 1, sz); const k = Math.floor(d / 2.4 * 7); ripples.userData.show(k, k >= 3 ? k - 3 : -1); shown = true; } }
    if (!shown) ripples.userData.show(-1);
    splash.position.set(BALL_FALL[0], 0.04, BALL_FALL[2]); splash.userData.set(pulse(t, tSplash - 0.02, tSplash + 0.9, 0.12, 0.6));
    fish.forEach((f, i) => { const s = fishAt(t, i); f.position.set(s.p[0], s.p[1], s.p[2]); f.rotation.y = s.yaw; f.visible = t > R2.tIn && t < R6.tIn + 1; });
    burst.position.set(PR_ROOM[0] + 0.3, 1.5, PR_ROOM[2] - 0.5); burst.userData.at(t - tPang);
    for (const m of world.lit) m.traverse((o) => o.userData.setGlow?.(flicker(t + m.id * 0.37)));
    world.breads.forEach((br, i) => br.bite(t > (i === 0 ? tBite : i === 1 ? tBite2 + 0.3 : 1e9)));   // a bite out of the frog's loaf, then hers
  };
  // evening in the hall: the light mixes toward the kit's dusk (warm key, violet fill, candle pools), deeper in her room
  // at night, a little lighter once the spell is broken; back to day for the garden
  const mood = track([[R6.tIn + 1.0, 0], [R6.tIn + 4.0, 0.5], [R9.tIn, 0.5], [R9.tIn + 2.5, 0.72], [tPang, 0.72], [tPang + 1.8, 0.5], [R10.tIn + 0.8, 0.5], [R10.tIn + 3.8, 0]]);
  // the flash at "팡": the exposure jumps and settles
  const flash = (t) => 1.6 * pulse(t, tPang - 0.04, tPang + 1.6, 0.08, 1.4);

  // ---- the lens: one continuous path ------------------------------------------------------------------------------------------
  const head = (who, dy = 0) => (t) => { const s = who === 'prin' ? P.at(t) : who === 'frog' ? F.at(t) : who === 'king' ? KG.at(t) : PR.at(t); return up(s.p, dy); };
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const shots = [
    // R01
    { name: 'wide: the castle garden rises', t: 0, move: 0, at: [YX, 3.2, -3.0], yaw: -3, pitch: 30, dist: 46, drift: { dist: -0.3, yaw: 0.1 } },
    { name: 'the princess and her ball', t: at('R01_yard:2', 0, -0.8), move: 2.4, at: up(P_YARD, 1.5, 0.2), yaw: 8, pitch: 18, dist: 8.6, band: 0.5, drift: { dist: -0.06, yaw: 0.25 } },
    { name: 'bouncing', t: at('R01_yard:3', 0, -0.5), move: 1.8, at: up(P_YARD, 1.4, 0.3), yaw: 18, pitch: 22, dist: 10.5, band: 0.5, drift: { dist: -0.05, yaw: -0.3 } },
    { name: 'her words', t: at('R01_yard:4', 0, -0.3), move: 1.4, at: up(P_YARD, 1.9), yaw: 4, pitch: 14, dist: 6.8, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'high, the castle behind', t: at('R01_yard:5', 0, -0.4), move: 2.0, at: up(P_YARD, 3.0, 0.4, -2), yaw: -8, pitch: 12, dist: 15, band: 0.5, focus: up(P_YARD, 1.8), drift: { dist: -0.05, yaw: 0.2 } },
    // R02
    { name: 'across the page to the spring', t: R2.tIn + 0.2, move: 3.8, at: [-0.5, 1.6, 0.4], yaw: 6, pitch: 28, dist: 24, drift: { dist: -0.2, yaw: 0.15 } },
    { name: 'fish in the clear water', t: at('R02_spring:2', 0, -0.4), move: 2.2, at: [POND.x + 0.2, 0.2, POND.z + 0.4], yaw: 10, pitch: 40, dist: 10.5, band: 0.5, drift: { dist: -0.08, yaw: 0.3 } },
    { name: 'higher, higher', t: at('R02_spring:3', 0, -0.4), move: 1.6, at: up(P_BANK, 2.5, 1.2), yaw: 14, pitch: 9, dist: 12.5, band: 0.6, focus: up(P_BANK, 2.2), drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'it drops over the water', t: at('R02_spring:4', 0, -0.4), move: 1.6, at: mix3(up(P_BANK, 1.5), [BALL_FALL[0], 0.6, BALL_FALL[2]], 0.55), yaw: 4, pitch: 26, dist: 14, band: 0.5, drift: { dist: -0.06, yaw: 0.1 } },
    // R03
    { name: 'splash', t: R3.tIn, move: 1.4, at: [BALL_FALL[0], 0.5, BALL_FALL[2] + 0.4], yaw: 6, pitch: 30, dist: 9, band: 0.5, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'the rings spread', t: at('R03_splash:2', 0, -0.3), move: 1.8, at: [BALL_FALL[0] - 0.6, 0.3, BALL_FALL[2] + 0.6], yaw: -6, pitch: 44, dist: 9.5, band: 0.5, drift: { dist: -0.06, yaw: -0.2 } },
    { name: 'she cries', t: at('R03_splash:3', 0, -1.7), move: 1.4, at: up(P_BANK, 1.75, 0.3), yaw: 26, pitch: 14, dist: 6.6, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'down on the bank', t: at('R03_splash:4', 0, -0.2), move: 1.8, at: up(P_BANK, 1.2, 1.2), yaw: 16, pitch: 22, dist: 10.5, band: 0.55, drift: { dist: -0.05, yaw: 0.15 } },
    // R04
    { name: 'something in the water', t: R4.tIn + 0.2, move: 1.8, at: mix3(up(P_BANK, 1.2), up(F_RISE, 0.2), 0.55), yaw: 10, pitch: 22, dist: 8.5, band: 0.55, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the frog', t: at('R04_promise:2', 0, -0.9), move: 1.4, at: up(F_BANK, 0.6, -0.1), yaw: -14, pitch: 16, dist: 4.6, band: 0.6, drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'the princess answers', t: at('R04_promise:2', 1, -0.1), move: 0.9, at: up(P_BANK, 1.8, 0.4), yaw: 30, pitch: 14, dist: 6.2, band: 0.55, drift: { dist: -0.03, yaw: 0.15 } },
    { name: 'the frog bargains', t: at('R04_promise:4', 0, -0.4), move: 1.4, at: mix3(up(P_BANK, 1.5), up(F_BANK, 0.5), 0.62), yaw: -4, pitch: 16, dist: 7.8, band: 0.6, focus: up(F_BANK, 0.6), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the promise', t: at('R04_promise:5', 0, -0.4), move: 1.6, at: mix3(up(P_BANK, 1.6), up(F_BANK, 0.5), 0.4), yaw: 8, pitch: 16, dist: 8.2, band: 0.6, focus: up(P_BANK, 1.9), drift: { dist: -0.04, yaw: -0.2 } },
    // R05
    { name: 'the dive', t: R5.tIn + 0.1, move: 1.6, at: mix3(up(F_BANK, 0.3), up(F_DIVE, 0.2), 0.5), yaw: 4, pitch: 30, dist: 9.6, band: 0.55, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'this way and that', t: at('R05_found:2', 0, -0.4), move: 1.6, at: (t) => up(F.at(Math.min(t, tOut - 0.7)).p, 0.3), yaw: 6, pitch: 34, dist: 8.5, band: 0.6, focus: (t) => up(F.at(Math.min(t, tOut - 0.7)).p, 0.6), drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'my ball!', t: at('R05_found:3', 0, -0.6), move: 1.2, at: mix3(up(P_BANK, 1.6), up(F_BANK, 0.5), 0.35), yaw: 10, pitch: 16, dist: 7.6, band: 0.6, focus: up(P_BANK, 1.9), drift: { dist: -0.03, yaw: 0.1 } },
    { name: 'off she runs', t: at('R05_found:4', 0, 0.4), move: 1.8, at: [-8.5, 1.4, 2.6], yaw: 8, pitch: 20, dist: 14, band: 0.5, focus: (t) => up(P.at(t).p, 1.6), drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'wait!', t: at('R05_found:5', 0, -0.6), move: 1.4, at: up(F_BANK, 0.5, -0.4), yaw: -24, pitch: 14, dist: 4.4, band: 0.6, drift: { dist: -0.03, yaw: -0.2 } },
    { name: 'alone, blinking', t: at('R05_found:6', 0, -0.2), move: 2.4, at: up(F_BANK, 0.45, 0.2), yaw: 6, pitch: 20, dist: 5.6, band: 0.6, drift: { dist: 0.15, yaw: 0.2 } },
    // R06
    { name: 'across the page to the castle hall', t: R6.tIn + 0.2, move: 4.0, at: [36.5, 2.6, -1.0], yaw: 4, pitch: 24, dist: 26, band: 0.45, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'a knock at the door', t: at('R06_door:2', 0, 0.4), move: 2.2, at: [DOOR.x + 1.2, 1.5, DOOR.z + 2.4], yaw: 14, pitch: 18, dist: 11, band: 0.5, focus: [DOOR.x, 0.6, DOOR.z - 1.0], drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'over the threshold', t: at('R06_door:4', 0, -0.2), move: 1.6, at: (t) => up(F.at(t).p, 0.8, 0.4), yaw: 18, pitch: 22, dist: 9.0, band: 0.55, focus: (t) => up(F.at(t).p, 0.4), drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'the frog asks', t: at('R06_door:5', 0, -0.4), move: 1.4, at: up(F_IN, 0.6, 0.3), yaw: 22, pitch: 16, dist: 5.0, band: 0.6, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'no!', t: at('R06_door:6', 0, -0.5), move: 1.2, at: mix3(up(P_AWAY, 1.7), up(F_IN, 0.5), 0.3), yaw: -6, pitch: 14, dist: 7.6, band: 0.55, focus: up(P_AWAY, 1.9), drift: { dist: -0.04, yaw: 0.2 } },
    // R07
    { name: 'the king comes in', t: R7.tIn + 0.2, move: 2.0, at: (t) => [clamp(KG.at(t).p[0] - 2.4, 38.2, 43.0), 1.8, 0.8], yaw: 4, pitch: 16, dist: 13, band: 0.5, focus: (t) => up(KG.at(t).p, 2.0), drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'the king asks', t: at('R07_king:3', 0, -0.5), move: 1.4, at: up(K_STOP, 2.0, -0.2), yaw: -24, pitch: 12, dist: 6.6, band: 0.55, drift: { dist: -0.03, yaw: -0.15 } },
    { name: 'she answers, small', t: at('R07_king:3', 1, 0.0), move: 0.7, at: up(P_AWAY, 1.8, 0.4), yaw: 28, pitch: 12, dist: 6.2, band: 0.55, drift: { dist: -0.03, yaw: 0.15 } },
    { name: 'a promise is kept', t: at('R07_king:4', 1, 0.0), move: 0.7, at: mix3(up(K_STOP, 1.9), up(P_AWAY, 1.7), 0.35), yaw: -12, pitch: 12, dist: 8.0, band: 0.6, focus: up(K_STOP, 2.1), drift: { dist: -0.04, yaw: -0.1 } },
    { name: 'yes, father', t: at('R07_king:6', 0, -0.4), move: 1.2, at: up(P_AWAY, 1.8, 0.2), yaw: 18, pitch: 12, dist: 5.8, band: 0.55, drift: { dist: -0.03, yaw: 0.1 } },
    { name: 'she turns to the frog', t: at('R07_king:7', 0, -0.2), move: 1.8, at: mix3(up(P_AWAY, 1.3), up(F_IN, 0.4), 0.45), yaw: 8, pitch: 18, dist: 10, band: 0.55, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'to the table', t: at('R07_king:8', 0, -0.2), move: 1.8, at: [TABLE.x - 1.6, 1.4, TABLE.z + 1.4], yaw: 2, pitch: 22, dist: 12, band: 0.5, focus: (t) => up(F.at(t).p, 0.4), drift: { dist: -0.04, yaw: 0.1 } },
    // R08
    { name: 'at the table', t: R8.tIn, move: 2.4, at: [TABLE.x, 1.7, TABLE.z], yaw: 2, pitch: 18, dist: 11, band: 0.5, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'let us eat', t: at('R08_dinner:2', 0, -0.5), move: 1.4, at: up(P_SEAT, 1.6, -0.2), yaw: 10, pitch: 12, dist: 6.0, band: 0.55, drift: { dist: -0.03, yaw: 0.1 } },
    { name: 'golden bread', t: at('R08_dinner:3', 0, -0.4), move: 1.6, at: [TABLE.x - 0.4, TABLE.h + 0.3, TABLE.z + 0.4], yaw: 6, pitch: 30, dist: 4.6, band: 0.6, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the frog bites', t: at('R08_dinner:4', 0, -0.4), move: 1.4, at: up(F_TABLE, 0.45, 0.4), yaw: 14, pitch: 18, dist: 4.4, band: 0.6, focus: up(F_TABLE, 0.5), drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'she smiles', t: at('R08_dinner:6', 0, -0.3), move: 1.6, at: mix3(up(P_SEAT, 1.5), up(F_TABLE, 0.4), 0.4), yaw: 4, pitch: 16, dist: 7.6, band: 0.6, focus: up(P_SEAT, 1.6), drift: { dist: -0.04, yaw: 0.1 } },
    // R09
    { name: 'night: her room', t: R9.tIn + 0.2, move: 3.0, at: [49.2, 1.8, -1.6], yaw: -4, pitch: 20, dist: 14, band: 0.5, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'the frog asks again', t: at('R09_pillow:2', 0, -0.4), move: 1.4, at: up(F_ROOM, 0.6, 0.3), yaw: 10, pitch: 16, dist: 5.0, band: 0.6, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'she looks at the pillow', t: at('R09_pillow:3', 0, -0.2), move: 1.6, at: mix3(up(P_ROOM, 1.6), up(F_PILLOW, 0.3), 0.4), yaw: 6, pitch: 16, dist: 9, band: 0.55, focus: up(P_ROOM, 1.9), drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'sleep here', t: at('R09_pillow:4', 0, -0.4), move: 1.4, at: up(P_ROOM, 1.8, 0.4), yaw: -4, pitch: 12, dist: 6.4, band: 0.55, drift: { dist: -0.03, yaw: 0.15 } },
    { name: 'onto the pillow', t: at('R09_pillow:5', 0, -0.2), move: 1.6, at: [BED.x - 1.0, 1.6, BED.z + 0.4], yaw: 12, pitch: 22, dist: 9.6, band: 0.55, focus: (t) => up(F.at(Math.min(t, tPang - 0.1)).p, 0.4), drift: { dist: -0.04, yaw: 0.1 } },
    { name: '팡!', t: tPang - 0.5, move: 1.0, at: [PR_ROOM[0] + 0.2, 1.8, PR_ROOM[2] - 0.8], yaw: 4, pitch: 14, dist: 9.0, band: 0.55, focus: up(PR_ROOM, 2.0), drift: { dist: 0.1, yaw: 0.1 } },
    { name: 'the prince', t: at('R09_pillow:8', 0, -0.5), move: 1.4, at: up(PR_ROOM, 2.0, -0.2), yaw: -16, pitch: 10, dist: 6.4, band: 0.55, drift: { dist: -0.03, yaw: -0.15 } },
    { name: 'the prince!', t: at('R09_pillow:9', 0, -0.4), move: 1.4, at: mix3(up(P_ROOM, 1.8), up(PR_ROOM, 1.9), 0.4), yaw: 4, pitch: 12, dist: 7.0, band: 0.6, focus: up(P_ROOM, 1.9), drift: { dist: -0.04, yaw: 0.1 } },
    // R10
    { name: 'across the page: the garden, next day', t: R10.tIn + 0.2, move: 4.0, at: [YX, 2.8, -1.0], yaw: 4, pitch: 26, dist: 34, band: 0.45, drift: { dist: -0.25, yaw: 0.1 } },
    { name: 'real friends', t: at('R10_friends:2', 0, -0.6), move: 1.6, at: up(mix3(P_END, PR_END, 0.6), 1.8), yaw: -8, pitch: 12, dist: 7.6, band: 0.6, focus: up(PR_END, 2.0), drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'let us play', t: at('R10_friends:3', 0, -0.4), move: 1.2, at: up(mix3(P_END, PR_END, 0.4), 1.8), yaw: 8, pitch: 12, dist: 7.4, band: 0.6, focus: up(P_END, 1.9), drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'the ball between them', t: at('R10_friends:4', 0, -0.4), move: 1.8, at: up(mix3(P_END, PR_END, 0.5), 1.9), yaw: 0, pitch: 16, dist: 10, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'wide: happily ever after', t: at('R10_friends:5', 0, 0.2), move: 4.0, at: [YX, 3.4, -2.0], yaw: -4, pitch: 22, dist: 30, band: 0.45, focus: up(mix3(P_END, PR_END, 0.5), 1.8), drift: { dist: 0.3, yaw: -0.1 } },
  ];

  // ---- the sound --------------------------------------------------------------------------------------------------------------
  const outdoors = [[0, R6.tIn + 1.0], [R10.tIn + 0.4, END - 0.4]];
  for (const [a, b] of outdoors) { D.loop('amb.birds_day', a, b, { gain_db: -6, fadeIn: 1.6, fadeOut: 2.2 }); D.loop('amb.breeze', a, b, { gain_db: -6, fadeIn: 1.6, fadeOut: 2.2 }); }
  D.loop('music.home', 0.4, R2.tIn + 0.8, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', R2.tIn + 1.4, tAway - 0.2, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.0 });
  D.loop('music.home', R4.tIn + 1.0, R5.tOut, { gain_db: -8, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', R6.tIn + 1.0, R9.tIn + 1.5, { gain_db: -9, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', tPang + 0.6, R9.tOut, { gain_db: -7, fadeIn: 1.0, fadeOut: 1.6 });
  D.loop('music.home', R10.tIn + 1.0, END - 0.6, { gain_db: -4, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); for (const S0 of [R2, R6, R10]) { flaps(S0.tIn + 0.1, 2, 'paper.fold_down', -4); flaps(S0.tIn + 1.3, 3); }
  for (let k = 0; k < 5; k++) D.sound('paper.pat', tBounce0 + 0.31 + k * 0.62, { gain_db: -6 - k });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', R2.tFirst + 0.31 + k * 0.62, { gain_db: -7 - k });
  D.sound('wc.boing', tAway, { gain_db: -9 });
  D.sound('wc.bubble', tSplash, { gain_db: 0 }); D.sound('paper.pat', tSplash, { gain_db: 2 }); D.sound('wc.bubble', tSplash + 0.5, { gain_db: -6 });
  D.sound('wc.bubble', tRise - 0.4, { gain_db: -4 }); D.sound('wc.bubble', tRise + 0.2, { gain_db: -6 });
  D.sound('wc.boing', tBankHop + 0.2, { gain_db: -10 }); D.sound('paper.pat', tBankHop + 0.8, { gain_db: -4 });
  D.sound('wc.bubble', tDive + 0.1, { gain_db: -1 }); D.sound('paper.pat', tDive + 0.1, { gain_db: 0 }); D.sound('wc.bubble', tOut - 0.5, { gain_db: -5 });
  D.sound('sm.scurry', tRun + 0.1, { gain_db: -2 }); D.sound('sm.scurry', tRun + 1.2, { gain_db: -5 });
  D.sound('paper.pat', tKnock, { gain_db: 2 }); D.sound('paper.pat', tKnock + 0.32, { gain_db: 1 });
  for (let k = 0; k < 3; k++) D.sound('paper.pat', tHopIn + 0.95 + k * 1.2, { gain_db: -6 });
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', tKing + 0.2 + k * 0.5, { gain_db: -8 });
  D.sound('paper.pat', at('R07_king:8', 1, 0.6), { gain_db: -4 });
  D.sound('tn.rustle', tBite, { gain_db: -4 }); D.sound('tn.rustle', tBite2 + 0.2, { gain_db: -6 });
  D.sound('wc.boing', tPillow0 + 0.6, { gain_db: -10 }); D.sound('paper.pat', tPillow1, { gain_db: -3 });
  D.sound('wg.pop', tPang, { gain_db: 1 }); D.sound('ui.pop', tPang + 0.1, { gain_db: -2 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -5 }); D.sound('spk.bird_robin', R2.tIn + 2.8, { gain_db: -6 }); D.sound('spk.bird_finch', R10.tIn + 2.6, { gain_db: -5 });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', tPass + 1.25 * (k + 1) - 0.05, { gain_db: -7 });

  const _h = new THREE.Vector3(), v3 = (v) => [v.x, v.y, v.z];
  const pts = (m, list) => list.map((p) => v3(m.headPoint(p[0], p[1], p[2], _h)));
  const speakerPoint = (who) => (who === 'frog' ? pts(frog, [[0, 0.3, 0.17], [-0.2, 0.42, 0.17], [0.2, 0.42, 0.17], [0, 0.15, 0.17]])
    : pts(who === 'prin' ? prin : who === 'king' ? king : prince, [[0, 0.46, 0.17], [-0.2, 0.5, 0.17], [0.2, 0.5, 0.17], [0, 0.26, 0.17]]));
  return { update, shots, base, flash, mood, speakerPoint, spots: { P_YARD, P_BANK, F_BANK, P_HALL, K_STOP, P_SEAT, F_TABLE, P_ROOM, PR_ROOM, P_END, PR_END } };
}
