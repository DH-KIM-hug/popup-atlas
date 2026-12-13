// 별주부전 / staging: what the cast, the sets, the props, the light, the lens and the sound do at every moment, as pure
// functions of the tale time. Every time comes from the timeline (the measured clips), so a re-timed line moves its
// action with it.
//   R01 아픈 용왕님   the palace rises on the sea floor; the dragon king sick on his throne; the carp doctor and his pot
//   R02 누가 갈까요?  the court: the octopus boasts (ink cloud), the turtle can walk on land; the painter's picture
//   R03 뭍에 오른 자라 the shore rises in daylight; the turtle comes up out of the water; the gull on her rock
//   R04 산길          the forest rises; the turtle climbs the path, asks the squirrel, the boar; the rabbit at the big rock
//   R05 달콤한 말      sweet words; the rabbit dreams of a hat and a rice cake; off they go
//   R06 풍덩!         the shore at dusk; onto the shell, a splash; then under the sea: the fish, the kelp
//   R07 용궁 구경      the gate and its crab guard; through the middle door
//   R08 간을 다오      the throne: "your liver"; the rabbit falls over backwards
//   R09 토끼의 꾀      the rabbit's trick; the king believes it
//   R10 다시 뭍으로    morning on the shore: the rabbit on the rock laughs, waves, runs for the forest
//   R11 산신령의 약    the turtle lies on the sand; the mountain sage rises with his staff; the gourd of medicine
//   R12 (healed)      back in the palace, the king is well; the whole court
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { SPOT, ROCK_TOP, GULL_TOP, STUMP_TOP } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.6,
  leads: { R02_hall: 2.6, R03_shore: 4.2, R04_forest: 4.0, R05_sweet: 1.8, R06_dive: 4.4, R07_gate_mid: 2.8, R08_liver: 3.0, R09_trick: 1.6, R10_land: 4.4, R11_sage: 2.6, R12_healed: 4.4 },
  pads: { 'R03_shore:1': { pre: 0.6 }, 'R04_forest:1': { post: 1.2 }, 'R04_forest:4': { post: 2.2 }, 'R04_forest:7': { pre: 1.6, post: 0.6 }, 'R05_sweet:6': { post: 1.6 },
    'R06_dive:1': { post: 0.8 }, 'R06_dive:3': { post: 1.4 }, 'R07_gate_mid:4': { post: 0.6 }, 'R07_gate_mid:6': { post: 1.4 }, 'R08_liver:3': { post: 0.4 },
    'R10_land:1': { post: 1.0 }, 'R10_land:2': { pre: 0.4 }, 'R10_land:7': { post: 1.6 }, 'R11_sage:3': { post: 1.0 }, 'R11_sage:6': { post: 1.0 } },
  tail: 4.0,
};

// the faces the lines ask for: the seg's emotion, else its direction's words
const FACE_LINE = { 'R02_hall:4': 'normal', 'R02_hall:8': 'proud', 'R03_shore:2': 'happy', 'R04_forest:9': 'happy', 'R08_liver:6': 'worried', 'R09_trick:1': 'proud', 'R09_trick:6': 'worried', 'R10_land:3': 'happy', 'R10_land:4': 'proud', 'R11_sage:4': 'happy', 'R06_dive:2': 'worried', 'R04_forest:8': 'normal' };
function faceOf(seg) {
  if (FACE_LINE[seg.line.id]) return FACE_LINE[seg.line.id];
  if (seg.emotion) { const e = seg.emotion.split(':')[0]; return e === 'sad' ? 'sad' : e === 'happy' ? 'happy' : 'normal'; }
  const d = (seg.direction || '').toLowerCase();
  if (/shock|surpris/.test(d)) return 'shock';
  if (/sad|sigh|deflat/.test(d)) return 'sad';
  if (/whisper|doubt|worri|urgent/.test(d)) return 'worried';
  if (/huffy|angry|stamp/.test(d)) return 'cross';
  if (/amazed|wonder/.test(d)) return 'amazed';
  if (/sweet|persuasive|tempting|sly/.test(d)) return 'sly';
  if (/boast|proud|confident|determined|firm|show-off/.test(d)) return 'proud';
  if (/cheek|laugh|cheer|excit|greedy|bright|happy|grateful|reliev|chirpy|bouncy|delight|loud/.test(d)) return 'happy';
  return 'normal';
}

export function stageTale({ D, H, stage, cast, props, world }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const K = ['R01_chamber', 'R02_hall', 'R03_shore', 'R04_forest', 'R05_sweet', 'R06_dive', 'R07_gate_mid', 'R08_liver', 'R09_trick', 'R10_land', 'R11_sage', 'R12_healed'].map(Sc);
  const [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12] = K;
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));

  // ---- the sets ---------------------------------------------------------------------------------------------------------
  const tDive = at('R06_dive:3', 0, 3.55);                          // "풍덩!"
  const tUnder = L('R06_dive:4').t0 - 0.4;
  stage.wave('palace', 0.3, true);
  stage.wave('palace', S3.tIn + 0.6, false);
  stage.wave('shore', S3.tIn + 0.4, true);
  stage.wave('forest', S4.tIn + 0.3, true);
  stage.wave('shore', S4.tIn + 3.2, false);
  stage.wave('shore', S6.tIn + 0.3, true);
  stage.wave('forest', S6.tIn + 2.4, false);
  stage.wave('palace', tUnder - 0.6, true);
  stage.wave('shore', tUnder + 2.2, false);
  stage.wave('palace', S10.tIn + 1.4, false);
  stage.wave('shore', S10.tIn + 0.3, true);
  stage.wave('forest', S10.tIn + 0.8, true);
  stage.wave('palace', S12.tIn + 0.2, true);
  stage.wave('shore', S12.tIn + 2.0, false);
  stage.wave('forest', S12.tIn + 2.2, false);

  // ---- the light: the sea's teal under the water, day on land, dusk for the dive ----------------------------------------
  const SEA = { key: '#e9f2ea', ki: 2.7, fill: '#9cc9cf', fi: 1.05, sky: '#cfeee8', skyG: '#5a8a8a', si: 0.75, leak: '#2f6f7f', post: { tint: [0.95, 1.0, 1.04], saturation: 0.96, haze: '#8fc0c4', hazeStart: 30, hazeEnd: 95, hazeAmount: 0.34 } };
  const DUSK = { key: '#ffc79a', ki: 2.9, fill: '#9b8cc0', fi: 1.0, sky: '#e0b8c8', skyG: '#6a5a78', si: 0.8, leak: '#7a4a6a', post: { tint: [1.03, 0.97, 0.98], saturation: 0.98, haze: '#d6a6a6', hazeStart: 30, hazeEnd: 95, hazeAmount: 0.3 } };
  const MOODS = [[0, SEA], [S3.tIn + 0.4, 'day'], [S6.tIn + 0.4, DUSK], [tUnder - 0.2, SEA], [S10.tIn + 0.4, 'day'], [S12.tIn + 0.4, SEA]];
  const moodAt = (t) => { let i = 0; while (i + 1 < MOODS.length && MOODS[i + 1][0] <= t) i++; const prev = i ? MOODS[i - 1][1] : MOODS[0][1], k = i ? ease.io(clamp((t - MOODS[i][0]) / 2.4)) : 1; return [prev, MOODS[i][1], k]; };

  // ---- blocking: each character's stages; fn(t) -> { p (feet), yaw (deg, 0 = to the lens), face?, pose?, hide?, carry? }
  const B = {}; for (const n of Object.keys(cast)) B[n] = [];
  const stg = (who, t0, fn) => B[who].push([t0, fn]);
  const hide = (who, t0) => stg(who, t0, () => ({ p: [0, -30, 0], yaw: 0, hide: true }));
  const stand = (p, yaw, extra = {}) => () => ({ p, yaw, ...extra });
  /** A walk from a to b between t0 and t1 (eased), stepping; yaw toward the way it goes unless given. */
  const walk = (a, b, t0, t1, { stepLen = 0.32, bob = 0.04, yaw = null, lean = 5, extra = {} } = {}) => (t) => {
    const k = ease.io(clamp((t - t0) / (t1 - t0))), p = mix3(a, b, k), dist = Math.hypot(b[0] - a[0], b[2] - a[2]), s = k * dist / stepLen, mv = k > 0.001 && k < 0.999 ? 1 : 0;
    return { p: [p[0], p[1] + mv * bob * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: yaw ?? yawTo(a, b), pose: { lean: lean * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 24 * Math.sin(Math.PI * s), 0], armR: [-mv * 24 * Math.sin(Math.PI * s), 0] }, ...extra };
  };
  /** Through several points at an even pace. */
  const walkPath = (pts, t0, t1, o = {}) => {
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const T = len[len.length - 1];
    return (t) => {
      const u = ease.io(clamp((t - t0) / (t1 - t0))) * T; let i = 1; while (i < pts.length - 1 && len[i] < u) i++;
      const k = clamp((u - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])), s = u / (o.stepLen ?? 0.32), mv = t > t0 && t < t1 ? 1 : 0;
      const p = mix3(pts[i - 1], pts[i], k);
      return { p: [p[0], p[1] + mv * (o.bob ?? 0.04) * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: o.yaw ?? yawTo(pts[i - 1], pts[i]), pose: { lean: (o.lean ?? 5) * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 24 * Math.sin(Math.PI * s), 0], armR: [-mv * 24 * Math.sin(Math.PI * s), 0] }, ...(o.extra || {}) };
    };
  };
  /** Hops from a to b (the rabbit, the squirrel): n hops between t0 and t1. */
  const hops = (a, b, t0, t1, n = 3, h = 0.5, extra = {}) => (t) => {
    const u = clamp((t - t0) / (t1 - t0)) * n, k = Math.min(n - 1, Math.floor(u)), f = u - k, w = 0.25, v = f < w ? 0 : (f - w) / (1 - w), e = ease.io(v);
    const p0 = mix3(a, b, k / n), p1 = mix3(a, b, (k + 1) / n), done = t >= t1, p = done ? b : mix3(p0, p1, e);
    const air = done || t <= t0 ? 0 : Math.sin(Math.PI * v);
    return { p: [p[0], p[1] + (done ? 0 : h * 4 * v * (1 - v)), p[2]], yaw: yawTo(a, b), pose: { lean: 12 * air - 10 * (f < w && !done && t > t0 ? Math.sin(Math.PI * f / w) : 0), armL: [70 * air, 0], armR: [70 * air, 0], ear: -12 * air }, ...extra };
  };
  const P = SPOT, Y0 = 0;
  // --- the king, the doctor, the octopus: the court (palace scenes) ---
  const KING = [-38, 0.62, -9.4], DOC = [-41.6, 0, -6.2], OCT = [-40.8, 0, -3.6], JH = [-35.0, 0, -4.2], JH2 = [-34.2, 0, -4.8], RH = [-36.2, 0, -6.0], CH = [-33.2, 0, -4.0];
  for (const who of ['king', 'doctor']) hide(who, 0);
  stg('king', 0.0, stand(KING, 0)); hide('king', S3.tIn + 2.6); stg('king', S7.tIn + 2.0, stand(KING, 0)); hide('king', S10.tIn + 2.8); stg('king', S12.tIn, stand(KING, 0));
  stg('doctor', 0.0, stand(DOC, 38)); hide('doctor', S3.tIn + 2.6); stg('doctor', S8.tIn - 0.5, stand(DOC, 38)); hide('doctor', S10.tIn + 2.8); stg('doctor', S12.tIn, stand(DOC, 38));
  hide('octo', 0); stg('octo', S2.tIn, stand(OCT, 42)); hide('octo', S3.tIn + 2.6); stg('octo', S8.tIn - 0.5, stand(OCT, 42)); hide('octo', S10.tIn + 2.8); stg('octo', S12.tIn, stand(OCT, 42));
  // --- the crab: at the gate, then in the hall at the end ---
  hide('crab', 0); stg('crab', S6.tIn + 1.0, stand(P.CRAB_GATE, -28)); hide('crab', S10.tIn + 2.8); stg('crab', S12.tIn, stand(CH, -34));
  // --- the gull on her rock (R03) ---
  hide('gull', 0); stg('gull', S3.tIn, stand([P.GULL_ROCK[0], GULL_TOP, P.GULL_ROCK[2]], -18)); hide('gull', S4.tIn + 3.2);
  // --- the squirrel on the stump, the boar by the bushes (R04-R05) ---
  hide('squirrel', 0); stg('squirrel', S4.tIn, stand([P.SQ_STUMP[0], STUMP_TOP, P.SQ_STUMP[2]], -30)); hide('squirrel', S6.tIn + 2.0);
  hide('boar', 0); stg('boar', S4.tIn, stand(P.BOAR, -32)); hide('boar', S6.tIn + 2.0);
  // --- the sage (R11) rises out of the page ---
  const tSage = at('R11_sage:3', 0, 0.5), SAGE_P = [6.4, 0, 3.0];
  hide('sage', 0); stg('sage', tSage, (t) => { const k = ease.out(clamp((t - tSage) / 1.6)); return { p: [SAGE_P[0], -2.8 * (1 - k), SAGE_P[2]], yaw: -32, pose: { armR: [20 + 30 * (1 - k), 10] } }; }); hide('sage', S12.tIn + 2.0);
  // --- the turtle: everywhere ---
  const J = (t0, fn) => stg('jara', t0, fn);
  hide('jara', 0);
  J(S2.tIn, stand(JH, -40));
  // R03: up out of the water and onto the sand
  const tUp = S3.tFirst - 0.2, WU = P.WATER_UP, SJ = [0.6, 0, 2.8];
  J(S3.tIn, () => ({ p: [WU[0], -2.4, WU[2]], yaw: 30, hide: true }));
  J(tUp, (t) => { const k = ease.out(clamp((t - tUp) / 1.8)); return { p: [WU[0], -2.2 * (1 - k), WU[2]], yaw: 30, pose: { headPitch: -10 * k } }; });
  J(L('R03_shore:3').t0, walk(WU, SJ, L('R03_shore:3').t0 + 0.3, L('R03_shore:3').t1 - 0.2, { extra: {} }));
  J(L('R03_shore:3').t1, stand(SJ, 25));
  // R04: up the path, the squirrel, the boar, the big rock
  const t41 = L('R04_forest:1'), t44 = L('R04_forest:4'), t47 = L('R04_forest:7');
  J(S4.tIn, walkPath([P.PATH0, [17, 0, 3.4], P.JARA_SQ], S4.tIn + 1.0, t41.t1 + 1.0, { stepLen: 0.26 }));
  J(t41.t1 + 1.0, stand(P.JARA_SQ, 34));
  J(t44.t0, walkPath([P.JARA_SQ, [28, 0, 1.6], P.JARA_BOAR], t44.t0 + 0.2, t44.t1 + 2.0, { stepLen: 0.26 }));
  J(t44.t1 + 2.0, stand(P.JARA_BOAR, 36));
  J(t47.t0 - 1.6, walkPath([P.JARA_BOAR, [38, 0, -1.2], P.JARA_MEET], t47.t0 - 1.4, t47.t1 - 0.4, { stepLen: 0.26 }));
  J(t47.t1 - 0.4, stand(P.JARA_MEET, 40));
  // R05: sweet words; then off to the shore with the rabbit
  const t56 = L('R05_sweet:6');
  J(t56.t0 + 0.6, walkPath([P.JARA_MEET, [38, 0, -1.2], [33, 0, 1.0]], t56.t0 + 0.8, t56.t1 + 1.8, { stepLen: 0.26 }));
  // R06: dusk on the shore; onto the shell; the splash; under the sea
  const t61 = L('R06_dive:1'), t62 = L('R06_dive:2'), t63 = L('R06_dive:3'), DJ = [1.4, 0, 3.4], WATER = [-3.0, 0, 4.0], tOn = at('R06_dive:3', 0, 1.1);
  J(S6.tIn, walk([9.5, 0, 3.6], DJ, S6.tFirst - 1.0, t61.t1 + 0.6, { stepLen: 0.26 }));
  J(t62.t0 - 0.2, (t) => { const k = ease.io(clamp((t - t62.t0 + 0.2) / 0.8)); return { p: DJ, yaw: lerp(-80, -70, k), pose: { lean: 62 * k, armL: [30 * k, 0], armR: [30 * k, 0] }, carry: k > 0.95 && t > tOn + 0.45, noFeet: false }; });
  J(tDive - 0.35, (t) => { const k = clamp((t - tDive + 0.35) / 0.9), e = ease.io(k), y = 0.9 * 4 * k * (1 - k) - 2.6 * clamp((t - tDive - 0.4) / 0.9); return { p: [lerp(DJ[0], WATER[0], e), y, lerp(DJ[2], WATER[2], e)], yaw: -78, pose: { lean: 66 + 14 * k, armL: [60, 0], armR: [60, 0] }, carry: true, hide: t > tDive + 1.5 }; });
  const SW = [[-12.6, 1.6, 6.2], [-15.6, 1.7, 5.3], [-18.2, 1.2, 4.1], [-20.4, 0.0, 3.2]], tSw0 = L('R06_dive:4').t0 - 0.2, tSw1 = S7.tFirst + 1.4;
  J(tSw0, (t) => { const w = walkPath(SW, tSw0, tSw1, { stepLen: 0.6, bob: 0 })(t), k = clamp((t - tSw0) / (tSw1 - tSw0)); return { p: [w.p[0], w.p[1] + 0.12 * Math.sin(t * 2.2) * (1 - k), w.p[2]], yaw: -82, pose: { lean: lerp(78, 62, ease.io(clamp((t - tSw1 + 1.2) / 1.2))), armL: [40 + 40 * Math.sin(t * 4), 10], armR: [40 + 40 * Math.sin(t * 4 + 1), 10] }, carry: true, noFeet: t < tSw1 - 0.5 }; });
  // R07: at the gate, then through the middle door
  const t74 = L('R07_gate_mid:4'), t76 = L('R07_gate_mid:6'), GS = [-20.4, 0, 3.2], DOOR = [-22.0, 0, 1.3], IN = [-22.0, 0, -0.6];
  J(tSw1, (t) => ({ p: GS, yaw: lerp(-82, 20, ease.io(clamp((t - tSw1) / 1.0))), pose: { lean: 60 }, carry: true }));
  J(t74.t0 + 0.4, walk(GS, DOOR, t74.t0 + 0.4, t74.t1 + 0.4, { lean: 60, extra: { carry: true }, stepLen: 0.24 }));
  J(t74.t1 + 0.4, (t) => ({ p: DOOR, yaw: lerp(yawTo(GS, DOOR), -14, ease.io(clamp((t - t74.t1 - 0.4) / 0.8))), pose: { lean: 60 }, carry: true }));
  J(t76.t1 - 0.3, (t) => ({ p: DOOR, yaw: lerp(-14, -180, ease.io(clamp((t - t76.t1 + 0.3) / 0.4))), pose: { lean: 60 }, carry: true }));
  J(t76.t1 + 0.1, walk(DOOR, IN, t76.t1 + 0.1, t76.t1 + 1.3, { lean: 60, yaw: 180, extra: { carry: true }, stepLen: 0.24 }));
  J(t76.t1 + 1.35, () => ({ p: IN, yaw: 180, hide: true }));
  // R08-R09: before the throne
  J(S8.tIn, stand(JH2, -40)); J(L('R09_trick:6').t0 - 0.3, stand(JH2, -44));
  // R10: morning; up from the water with the rabbit on his back; the rabbit on the rock
  const t101 = L('R10_land:1'), t102 = L('R10_land:2'), JR = [4.4, 0, 3.6];
  J(S10.tIn, () => ({ p: [WU[0], -2.4, WU[2]], yaw: 60, hide: true }));
  J(S10.tFirst - 0.6, (t) => { const k = ease.out(clamp((t - S10.tFirst + 0.6) / 1.8)); return { p: [WU[0], -2.4 * (1 - k), WU[2]], yaw: 60, pose: { lean: 60 }, carry: true }; });
  J(t101.t0 + 1.4, walk(WU, JR, t101.t0 + 1.4, t101.t1 + 0.9, { lean: 60, extra: { carry: true }, stepLen: 0.24 }));
  const tOff = t102.t0 + 0.2;
  J(t101.t1 + 0.9, (t) => ({ p: JR, yaw: lerp(70, 25, ease.io(clamp((t - t101.t1 - 0.9) / 0.8))), pose: { lean: t < tOff + 0.3 ? 60 : lerp(60, 0, ease.io(clamp((t - tOff - 0.3) / 0.8))) }, carry: t < tOff }));
  // R11: lying on the sand; the sage; the gourd; back into the sea
  const t111 = L('R11_sage:1'), t115 = L('R11_sage:5'), t116 = L('R11_sage:6'), LIE = [3.0, 0, 4.4];
  J(S11.tIn, (t) => { const k = ease.io(clamp((t - S11.tIn - 0.6) / 1.4)), up = ease.io(clamp((t - L('R11_sage:4').t1 + 0.2) / 0.9)); return { p: LIE, yaw: lerp(20, 34, up), face: 'sad', pose: { lean: lerp(78 * k, 0, up), y: 0, headPitch: -18 * (1 - up), armL: [lerp(60 * k, 0, up), 20], armR: [lerp(60 * k, 0, up), 20] }, noFeet: k > 0.5 && up < 0.5 }; });
  J(t116.t0 + 0.4, walk(LIE, [-2.6, 0, 4.6], t116.t0 + 0.4, t116.t1 + 0.9, { stepLen: 0.24 }));
  J(t116.t1 + 0.9, (t) => { const k = clamp((t - t116.t1 - 0.9) / 1.0); return { p: [-2.6, -2.6 * ease.in(k), 4.6], yaw: -90, pose: { lean: 40 * k }, hide: k >= 1 }; });
  // R12: home with the medicine
  const t121 = L('R12_healed:1'), JK = [-36.4, 0, -7.0];
  J(S12.tIn, stand([-35.2, 0, -5.2], -42));
  J(t121.t0 + 0.3, walk([-35.2, 0, -5.2], JK, t121.t0 + 0.3, t121.t0 + 2.4, { stepLen: 0.24 }));
  J(t121.t0 + 2.4, stand(JK, -36));
  // --- the rabbit ---
  const Rb = (t0, fn) => stg('rabbit', t0, fn);
  const tRustle = at('R04_forest:7', 0, 3.4), BEHIND = [46.4, 0, -10.8];
  hide('rabbit', 0);
  Rb(tRustle, hops(BEHIND, P.RABBIT_MEET, tRustle, tRustle + 1.6, 3, 0.45));
  Rb(tRustle + 1.6, stand(P.RABBIT_MEET, -42));
  Rb(t56.t0 + 0.6, (t) => { const h = hops(P.RABBIT_MEET, [39.4, 0, -2.2], t56.t0 + 1.0, t56.t1 + 0.6, 4, 0.4)(t); return h; });
  Rb(t56.t1 + 0.6, hops([39.4, 0, -2.2], [34.4, 0, 1.4], t56.t1 + 0.6, t56.t1 + 2.0, 3, 0.4));
  const RD = [2.8, 0, 3.0];
  Rb(S6.tIn, hops([10.8, 0, 3.0], RD, S6.tFirst - 0.6, t61.t1 + 0.4, 7, 0.42));
  Rb(t61.t1 + 0.4, stand(RD, -70));
  Rb(tOn - 0.1, (t) => { const k = clamp((t - tOn + 0.1) / 0.55); return { p: [lerp(RD[0], DJ[0] + 0.1, ease.io(k)), 1.3 * 4 * k * (1 - k), lerp(RD[2], DJ[2], ease.io(k))], yaw: -70, pose: { armL: [80, 0], armR: [80, 0] } }; });
  Rb(tOn + 0.45, () => ({ ride: true, yaw: 0 }));
  Rb(t76.t1 + 1.35, () => ({ p: [0, -30, 0], hide: true }));
  Rb(S8.tIn, stand(RH, -30));
  // "벌러덩": over backwards; sits up; stands
  const tFall = at('R08_liver:3', 0, 1.25), tSit = L('R08_liver:4').t0 + 0.2, tStandUp = L('R08_liver:5').t0 + 0.5;
  Rb(tFall, (t) => { const f = ease.snap(clamp((t - tFall) / 0.35)), s = ease.io(clamp((t - tSit) / 0.6)), u = ease.io(clamp((t - tStandUp) / 0.9)); return { p: RH, yaw: -30, face: t < tStandUp ? 'shock' : null, pose: { lean: lerp(lerp(0, -78, f), -30, s) * (1 - u), y: (-0.05 * f) * (1 - u), armL: [lerp(110 * f, 40, s) * (1 - u), 20], armR: [lerp(110 * f, 40, s) * (1 - u), 20], headPitch: -14 * f * (1 - u) } }; });
  Rb(L('R08_liver:6').t0 - 0.2, stand(RH, -30));
  // R10: off the shell onto the rock, then away to the forest
  const ROCK = [P.FLAT_ROCK[0], ROCK_TOP, P.FLAT_ROCK[2] + 0.1];
  Rb(S10.tIn, () => ({ ride: true, yaw: 0 }));
  Rb(tOff, (t) => { const k = clamp((t - tOff) / 0.7); return { p: [lerp(JR[0], ROCK[0], ease.io(k)), lerp(1.2, ROCK_TOP, k) + 1.0 * 4 * k * (1 - k), lerp(JR[2], ROCK[2], ease.io(k))], yaw: -20, pose: { armL: [70, 0], armR: [70, 0] } }; });
  Rb(tOff + 0.7, stand(ROCK, -32));
  const t107 = L('R10_land:7');
  Rb(t107.t0 + 0.4, hops(ROCK, [11.5, 0, 2.2], t107.t0 + 0.4, t107.t0 + 1.4, 1, 0.6));
  Rb(t107.t0 + 1.4, hops([11.5, 0, 2.2], [19, 0, -1.5], t107.t0 + 1.4, t107.t1 + 1.2, 4, 0.5));
  hide('rabbit', t107.t1 + 1.3);

  // ---- the faces: each speaker keeps the face of his last line in the scene; reactions the narrator tells ---------------
  const REACT = { rabbit: [[at('R05_sweet:4', 0, 0.5), 'happy'], [L('R05_sweet:6').t0, 'happy'], [L('R06_dive:5').t0, 'amazed'], [at('R08_liver:2', 0, 1.6), 'worried'], [tFall, 'shock'], [L('R08_liver:5').t0, 'worried'], [L('R09_trick:5').t0, 'happy'], [L('R10_land:2').t0, 'happy']],
    jara: [[L('R10_land:5').t0 - 0.3, 'sad'], [S11.tIn, 'sad'], [L('R11_sage:5').t0, 'happy'], [S12.tIn, 'happy'], [L('R09_trick:4').t0, 'worried'], [S6.tIn, 'normal'], [L('R05_sweet:6').t0, 'sly'], [L('R07_gate_mid:1').t0, 'normal']],
    king: [[0, 'sad'], [L('R02_hall:1').t0, 'sad'], [S8.tIn, 'normal'], [L('R12_healed:2').t0, 'happy']],
    doctor: [[L('R12_healed:2').t0, 'happy']], octo: [[L('R12_healed:2').t0, 'happy'], [S8.tIn, 'normal']], crab: [[S12.tIn, 'happy']] };
  const faceKeys = {};
  for (const n of Object.keys(cast)) {
    const ks = [[0, cast[n].faces[0]]];
    for (const g of tl.segs) if (g.who === n) ks.push([g.t0 - 0.15, faceOf(g)]);
    for (const r of REACT[n] || []) ks.push(r);
    faceKeys[n] = steps(ks);
  }

  // ---- props --------------------------------------------------------------------------------------------------------------
  const tScroll = at('R02_hall:10', 0, 1.2), tGourd = at('R11_sage:4', 0, 1.4), tGive = L('R11_sage:5').t0 - 0.2, tGone = L('R12_healed:2').t0;
  const holdUp = [L('R03_shore:4'), L('R04_forest:2'), L('R04_forest:5'), L('R04_forest:9')];
  const inkT = [L('R02_hall:6').t0 - 0.3, L('R02_hall:7').t0 - 0.2], bubT = [at('R05_sweet:4', 0, 0.6), L('R05_sweet:5').t1 + 0.3];
  const splashT = tDive + 0.45, cloudT = tSage - 0.2, tDoor = at('R07_gate_mid:3', 0, 1.0);
  const flapUp = (g, t, t0, t1, axis = 'x') => { const u = Math.min(ease.back(clamp((t - t0) / 0.45)), 1 - ease.io(clamp((t - t1) / 0.4))); g.visible = u > 0.01; g.rotation[axis] = -Math.PI / 2 * (1 - u); };

  // ---- small acts the lines tell: coughs, a nod, a bow, a wave, arms up --------------------------------------------------
  const during = (id, t, a = 0, b = 0) => t >= L(id).t0 + a && t < L(id).t1 + b;
  const tC3 = L('R01_chamber:3').t0, tH2 = L('R12_healed:2').t0, tH3 = L('R12_healed:3').t0;
  function actOn(n, t, pose) {
    if (n === 'king') {
      for (const tc of [tC3 + 3.9, tC3 + 4.9]) { const k = pulse(t, tc, tc + 0.45, 0.08, 0.3); pose.lean = (pose.lean ?? 0) + 9 * k; pose.headPitch += 12 * k; }
      if (during('R09_trick:4', t)) pose.headPitch += 9 * Math.max(0, Math.sin((t - L('R09_trick:4').t0) * 6));
      if (t > tH2 - 0.2) { const k = ease.io(clamp((t - tH2 + 0.2) / 0.5)); pose.armL = [120 * k, 10]; pose.armR = [120 * k, 10]; pose.y = 0.05 * Math.abs(Math.sin(t * 6)) * k; }
    }
    if (n === 'doctor' && during('R01_chamber:5', t, 0.3, 0.3)) { pose.headRoll = 12; pose.headPitch += 6; }
    if (n === 'octo' && during('R02_hall:5', t)) pose.y = 0.08 * Math.abs(Math.sin(t * 9));
    if (n === 'jara') {
      if (during('R03_shore:3', t)) pose.headYaw = (pose.headYaw ?? 0) + 40 * Math.sin((t - L('R03_shore:3').t0) * 2.4);
      if (during('R05_sweet:1', t, 0.4, 0)) pose.lean = (pose.lean ?? 0) + 30 * pulse(t, L('R05_sweet:1').t0 + 0.4, L('R05_sweet:1').t1, 0.5, 0.6);
      if (t > S12.tIn && t < tH2) pose.armL = [100, 25];
    }
    if (n === 'rabbit') {
      if (during('R10_land:6', t, -0.2, 0.4)) pose.armR = [150 + 14 * Math.sin(t * 13), -10];
      if (during('R09_trick:5', t)) pose.lean = (pose.lean ?? 0) - 8 * pulse(t, L('R09_trick:5').t0 + 1.0, L('R09_trick:5').t1, 0.6, 0.8);
    }
    if (n === 'sage' && t > tGourd && t < tGive) pose.armR = [75, 5];
    if (t > tH3 - 0.3 && (n === 'octo' || n === 'doctor' || n === 'crab' || n === 'jara')) { pose.y = (pose.y ?? 0) + 0.06 * Math.abs(Math.sin(t * 5 + n.length)); if (n !== 'crab') { pose.armL = [110, 10]; pose.armR = [110, 10]; } }
  }

  // ---- the update ---------------------------------------------------------------------------------------------------------
  const stateAt = (who, t) => { const Bs = B[who]; let fn = null; for (const [t0, f] of Bs) { if (t0 <= t) fn = f; else break; } return fn ? fn(t) : { p: [0, -30, 0], hide: true, yaw: 0 }; };
  for (const n of Object.keys(B)) B[n].sort((a, b) => a[0] - b[0]);
  const POS = {};
  const _v = new THREE.Vector3();
  const update = (t) => {
    const sp = D.speaking(t), who = sp ? sp.who : null;
    const [ma, mb, mk] = moodAt(t); H.mixMood(ma, mb, mk);
    const order = ['jara', ...Object.keys(cast).filter((n) => n !== 'jara')];
    for (const n of order) {
      const toy = cast[n]; let s = stateAt(n, t);
      if (s.ride) {                                                  // on the turtle's shell
        const jt = cast.jara.parts.tilt; jt.updateMatrixWorld(true); jt.localToWorld(_v.set(0, 0.26, -0.5));
        s = { p: [_v.x, _v.y - 0.02, _v.z], yaw: clamp((POS.jara ? POS.jara.yaw : 0) * 0.25, -25, 25), pose: { lean: -6, armL: [55, 30], armR: [55, 30], step: 0 }, noFeet: true };
      }
      toy.group.visible = !s.hide;
      if (s.hide) { POS[n] = null; continue; }
      toy.group.position.set(s.p[0], s.p[1], s.p[2]); toy.group.rotation.y = rad(s.yaw);
      POS[n] = { p: s.p, yaw: s.yaw };
      const me = who === n, pose = { ...(s.pose || {}) };
      const breathe = Math.sin(t * 2.1 + n.length) * 1.2;
      pose.headPitch = (pose.headPitch ?? 0) + breathe * 0.5 + (me ? 4 * sp.level : 0);
      if (me) { const gst = Math.sin(t * 3.1) * 12; if (!s.pose || s.pose.armR == null || (s.pose.armR[0] === 0)) pose.armR = [28 + gst + 20 * sp.level, 12]; }
      else if (who && POS[who] && n !== 'jara' || (who && POS[who] && n === 'jara' && who !== 'jara')) {
        const q = POS[who].p, a = deg(Math.atan2(q[0] - s.p[0], q[2] - s.p[2])) - s.yaw, d = ((a + 540) % 360) - 180;
        pose.headYaw = (pose.headYaw ?? 0) + clamp(d, -45, 45);
      }
      if (n === 'jara' && t > tScroll && t < S5.tOut) { const up = holdUp.some((l) => t > l.t0 - 0.3 && t < l.t1 + 0.3); if (!s.pose || !s.pose.lean || s.pose.lean < 20) pose.armR = up ? [95, 20] : [36, 18]; }
      if (n === 'king') pose.headPitch += 8;                       // he looks down from his throne
      if (n === 'king' && t < S3.tIn) pose.sway = 4 * Math.sin(t * 0.9);  // sick: he sways
      actOn(n, t, pose);
      for (const f of toy.parts.feet) f.visible = !s.noFeet;
      let face = s.face || faceKeys[n](t);
      toy.setFace(face, me ? sp.open : false); toy.pose(pose);
    }
    // the gate's middle door: its leaves stand with the gate and swing in when the crab bids them enter
    { const lv = world.handles.leaves, gh = world.handles.gate; lv.group.visible = (gh.p ?? 0) > 0.98 && t < S10.tIn; const a = ease.io(clamp((t - tDoor) / 0.9)) * rad(84); lv.left.rotation.y = a; lv.right.rotation.y = -a; }
    // the school of fish (R06 line 5): seven fish cross from right to left in front of the two, wiggling
    { const L5 = L('R06_dive:5'), f0 = L5.t0 - 0.6, f1 = L5.t1 + 1.6;
      props.fish.forEach((f, i) => { const on = t > f0 && t < f1; f.visible = on; if (!on) return; const u = (t - f0) / (f1 - f0), row = i % 3, col = Math.floor(i / 3);
        f.position.set(lerp(-9.5, -25.5, u) + col * 0.9 + row * 0.35, 1.7 + row * 0.42 + 0.08 * Math.sin(t * 3 + i), 7.0 + row * 0.5 - col * 0.3); f.rotation.set(0, 0.25 * Math.sin(t * 9 + i * 1.3), 0.06 * Math.sin(t * 5 + i)); }); }
    // props
    props.scroll.visible = t > tScroll && t < S6.tIn;
    props.gourdSage.visible = t > tGourd && t < tGive;
    props.gourdJara.visible = t > tGive && t < tGone;
    flapUp(props.ink, t, inkT[0], inkT[1]);
    flapUp(props.bubble, t, bubT[0], bubT[1]);
    flapUp(props.splash, t, splashT, splashT + 1.4);
    flapUp(props.cloud, t, cloudT, cloudT + 3.2);
    if (cast.rabbit.group.visible) { const r = cast.rabbit.group.position; props.bubble.parent.position.set(r.x + 0.75, r.y + 1.7, r.z - 0.2); }
  };

  // ---- the lens: wides to establish, mediums and closes on whoever speaks ---------------------------------------------------
  const HEAD = { king: 2.3, doctor: 1.7, octo: 1.7, crab: 1.2, gull: 1.15, squirrel: 1.1, boar: 1.4, sage: 2.0, rabbit: 1.35, jara: 1.4 };
  const posAt = (who, t) => { const s = stateAt(who, t); if (s.ride) { const j = stateAt('jara', t); return add(j.p, [0, 1.0, 0]); } return s.p; };
  const on = (who, dy = 0) => (t) => { const p = posAt(who, t); return [p[0], p[1] + (HEAD[who] || 1.3) * 0.62 + dy, p[2]]; };
  const between = (a, b, k = 0.5, dy = 0.9) => (t) => { const pa = posAt(a, t), pb = posAt(b, t); return [lerp(pa[0], pb[0], k), lerp(pa[1], pb[1], k) + dy, lerp(pa[2], pb[2], k)]; };
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const shots = [];
  const shot = (t, o) => shots.push({ t, move: 1.6, ...o });
  const close = (who, t, { yaw = null, dist = null, pitch = 20, move = 1.4, dy = 0 } = {}) => { if (typeof t === 'string') { t = L(t).t0 - 1.0; move = 0.95; } const s = stateAt(who, t + 1.0); const y = yaw ?? clamp((s.yaw ?? 0) * 0.65, -40, 40); shot(t, { name: `${who} speaks`, at: on(who, dy), yaw: y, pitch, dist: dist ?? 3.4 + (HEAD[who] || 1.3) * 3.1, band: 0.46, move, drift: { dist: -0.05, yaw: 0.2 } }); };
  // R01: the palace rises; the sick king; the doctor
  shot(0, { name: 'wide: the palace on the sea floor', move: 0, at: [-37, 2.6, -8], yaw: 0, pitch: 34, dist: 36, drift: { dist: -0.25, yaw: 0.1 } });
  shot(at('R01_chamber:2', 0, -0.3), { name: 'coral pillars and bubbles', at: [-39.6, 2.4, -7.6], yaw: 12, pitch: 24, dist: 22, drift: { dist: -0.15, yaw: 0.3 } });
  close('king', 'R01_chamber:3', { yaw: 4, dist: 9.5, pitch: 18 });
  close('doctor', 'R01_chamber:5', { yaw: 22, dist: 8.2 });
  // R02: the court
  shot(S2.tIn + 0.2, { name: 'the court', at: [-38, 1.6, -5.6], yaw: 0, pitch: 30, dist: 21, move: 2.2, drift: { dist: -0.12, yaw: 0.15 } });
  close('king', 'R02_hall:2', { yaw: 2, dist: 9.5 });
  close('octo', 'R02_hall:3', { yaw: 26 });
  close('jara', 'R02_hall:4', { yaw: -26 });
  close('octo', 'R02_hall:5', { yaw: 30, dist: 7 });
  shot(L('R02_hall:6').t0 - 0.3, { name: 'the ink cloud', at: between('octo', 'jara', 0.35, 1.2), yaw: 6, pitch: 26, dist: 13, drift: { dist: -0.1, yaw: 0.2 } });
  close('jara', 'R02_hall:8', { yaw: -24 });
  close('king', 'R02_hall:9', { yaw: -6, dist: 10 });
  shot(L('R02_hall:10').t0 - 0.2, { name: 'the picture', at: on('jara', 0.1), yaw: -16, pitch: 22, dist: 6.4, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } });
  close('jara', 'R02_hall:11', { yaw: -18, dist: 7.6 });
  // R03: the shore in daylight
  shot(S3.tIn + 0.3, { name: 'wide: up to the light', at: [1.5, 1.6, 2.0], yaw: -8, pitch: 34, dist: 26, move: 3.4, drift: { dist: -0.2, yaw: 0.2 } });
  close('jara', 'R03_shore:2', { yaw: 18, dist: 7.6 });
  shot(L('R03_shore:3').t0 - 0.2, { name: 'looking about', at: between('jara', 'gull', 0.5, 1.0), yaw: 4, pitch: 28, dist: 13, drift: { dist: -0.1, yaw: 0.2 } });
  close('jara', 'R03_shore:4', { yaw: 14 });
  close('gull', 'R03_shore:5', { yaw: -14, dist: 6.2 });
  close('jara', 'R03_shore:6', { yaw: 22, dist: 7.6 });
  // R04: the forest path
  shot(S4.tIn + 0.2, { name: 'wide: the mountain path', at: [26, 2.4, -1.0], yaw: -10, pitch: 32, dist: 34, move: 3.4, drift: { dist: -0.2, yaw: 0.2 } });
  shot(L('R04_forest:1').t0 + 0.5, { name: 'he climbs', at: on('jara', 0.2), yaw: -14, pitch: 26, dist: 12, drift: { dist: -0.05, yaw: 0.2 } });
  close('jara', 'R04_forest:2', { yaw: 20 });
  close('squirrel', 'R04_forest:3', { yaw: 12, dist: 6.2 });
  shot(L('R04_forest:4').t0 - 0.2, { name: 'the right-hand path', at: on('jara', 0.2), yaw: -6, pitch: 28, dist: 14, move: 2.0, drift: { dist: -0.05, yaw: 0.2 } });
  close('jara', 'R04_forest:5', { yaw: 22 });
  close('boar', 'R04_forest:6', { yaw: -20, dist: 7.6 });
  shot(L('R04_forest:7').t0 - 1.4, { name: 'to the big rock', at: [44, 1.6, -6.2], yaw: 6, pitch: 26, dist: 16, move: 2.2, drift: { dist: -0.08, yaw: 0.2 } });
  close('rabbit', 'R04_forest:8', { yaw: -22, dist: 7.0 });
  shot(L('R04_forest:9').t0 - 0.4, { name: 'the picture and the rabbit', at: between('jara', 'rabbit', 0.5, 0.9), yaw: 4, pitch: 22, dist: 9.6, drift: { dist: -0.06, yaw: 0.2 } });
  // R05: sweet words
  close('jara', S5.tIn + 0.2, { yaw: 24, dist: 7.6, move: 1.8 });
  close('rabbit', 'R05_sweet:4', { yaw: -18, dist: 9.0, dy: 0.5 });
  close('rabbit', 'R05_sweet:5', { yaw: -24, dist: 7.0 });
  shot(L('R05_sweet:6').t0 - 0.2, { name: 'off they go', at: between('jara', 'rabbit', 0.5, 0.9), yaw: 4, pitch: 28, dist: 16, move: 2.0, drift: { dist: 0.1, yaw: 0.2 } });
  // R06: dusk; the splash; under the sea
  shot(S6.tIn + 0.3, { name: 'wide: the shore at dusk', at: [3.0, 1.4, 2.8], yaw: -6, pitch: 30, dist: 24, move: 3.4, drift: { dist: -0.2, yaw: 0.2 } });
  close('jara', 'R06_dive:2', { yaw: -40, dist: 8 });
  shot(L('R06_dive:3').t0 - 0.2, { name: 'onto the shell, splash', at: [0.0, 1.0, 3.6], yaw: -10, pitch: 26, dist: 12, drift: { dist: -0.05, yaw: 0.2 } });
  shot(tUnder, { name: 'under the sea', at: (t) => add(posAt('jara', t), [-1.6, 0.6, 0]), yaw: -12, pitch: 18, dist: 13, move: 2.6, drift: { dist: -0.05, yaw: 0.2 } });
  close('rabbit', 'R06_dive:6', { yaw: -10, dist: 8.0 });
  // R07: the gate
  shot(S7.tIn + 0.2, { name: 'wide: the gate', at: [-21, 2.0, 1.4], yaw: 4, pitch: 26, dist: 19, move: 2.4, drift: { dist: -0.12, yaw: 0.2 } });
  close('crab', 'R07_gate_mid:2', { yaw: 24, dist: 6.6 });
  shot(L('R07_gate_mid:4').t0 - 0.2, { name: 'to the middle door', at: [-21.4, 1.8, 1.6], yaw: 8, pitch: 24, dist: 13, drift: { dist: -0.05, yaw: 0.2 } });
  close('rabbit', 'R07_gate_mid:5', { yaw: 6, dist: 8.0 });
  close('jara', 'R07_gate_mid:6', { yaw: 10, dist: 8.6 });
  // R08-R09: the throne
  shot(S8.tIn + 0.2, { name: 'the throne', at: [-37, 2.0, -6.8], yaw: 0, pitch: 26, dist: 18, move: 2.6, drift: { dist: -0.1, yaw: 0.15 } });
  close('king', 'R08_liver:2', { yaw: 2, dist: 9.4 });
  shot(L('R08_liver:3').t0 - 0.2, { name: 'over backwards', at: on('rabbit', -0.2), yaw: -14, pitch: 26, dist: 9.0 });
  close('rabbit', 'R08_liver:4', { yaw: -18, dist: 7.0, dy: -0.3 });
  shot(L('R08_liver:5').t0 - 0.2, { name: 'he understands', at: between('rabbit', 'jara', 0.4, 0.9), yaw: -12, pitch: 24, dist: 10 });
  close('rabbit', 'R08_liver:6', { yaw: -20, dist: 6.4 });
  close('rabbit', S9.tIn + 0.2, { yaw: -12, dist: 8.4, move: 1.6 });
  close('king', 'R09_trick:3', { yaw: 4, dist: 9.4 });
  shot(L('R09_trick:4').t0 - 0.2, { name: 'the king believes him', at: [-37.2, 1.9, -7.0], yaw: -4, pitch: 26, dist: 15 });
  close('rabbit', 'R09_trick:5', { yaw: -20, dist: 7.0 });
  close('jara', 'R09_trick:6', { yaw: -24, dist: 7.6 });
  // R10: morning on the shore
  shot(S10.tIn + 0.3, { name: 'wide: back to land', at: [2.6, 1.4, 2.6], yaw: -8, pitch: 30, dist: 24, move: 3.4, drift: { dist: -0.15, yaw: 0.2 } });
  shot(L('R10_land:2').t0 - 0.2, { name: 'up on the rock', at: between('jara', 'rabbit', 0.55, 1.2), yaw: -4, pitch: 22, dist: 11 });
  close('rabbit', 'R10_land:3', { yaw: -16, dist: 7.6, dy: 0.2 });
  close('jara', 'R10_land:5', { yaw: 14, dist: 7.6 });
  close('rabbit', 'R10_land:6', { yaw: -16, dist: 8.4 });
  shot(L('R10_land:7').t0 - 0.2, { name: 'away to the forest', at: (t) => { const p = posAt('rabbit', Math.min(t, L('R10_land:7').t1 + 1.0)); return [lerp(p[0], 8, 0.4), 1.4, lerp(p[2], 2, 0.4)]; }, yaw: -6, pitch: 28, dist: 17, move: 1.8 });
  // R11: the sage
  shot(S11.tIn + 0.2, { name: 'alone on the sand', at: on('jara', 0.0), yaw: 10, pitch: 26, dist: 10, move: 2.2, drift: { dist: -0.05, yaw: 0.2 } });
  shot(L('R11_sage:3').t0 - 0.2, { name: 'the sage rises', at: between('jara', 'sage', 0.55, 1.4), yaw: 2, pitch: 22, dist: 13.5 });
  close('sage', 'R11_sage:4', { yaw: -20, dist: 9.6 });
  close('jara', 'R11_sage:5', { yaw: 24, dist: 8.0 });
  shot(L('R11_sage:6').t0 - 0.2, { name: 'back to the sea', at: [0.6, 1.4, 4.0], yaw: -4, pitch: 26, dist: 15 });
  // R12: well again
  shot(S12.tIn + 0.3, { name: 'wide: the palace again', at: [-37, 2.0, -6.4], yaw: 0, pitch: 30, dist: 22, move: 3.4, drift: { dist: -0.1, yaw: 0.1 } });
  close('king', 'R12_healed:2', { yaw: 2, dist: 9.4 });
  shot(L('R12_healed:3').t0 - 0.2, { name: 'laughter in the palace', at: [-37.6, 1.8, -5.0], yaw: 0, pitch: 27, dist: 18, drift: { dist: 0.3, yaw: 0.2 } });

  // ---- sound --------------------------------------------------------------------------------------------------------------
  const sea = (a, b) => { for (let t = a + 0.6; t < b; t += 2.7) D.sound('wc.bubble', t, { gain_db: -12 }); };
  sea(0.4, S3.tIn); sea(tUnder, S10.tIn); sea(S12.tIn + 0.4, END - 1.5);
  D.loop('amb.breeze', S3.tIn, S6.tOut + 0.4, { gain_db: -5 }); D.loop('amb.birds_day', S3.tIn + 1.0, S6.tIn, { gain_db: -8 });
  D.loop('amb.breeze', S10.tIn, S12.tIn + 1.0, { gain_db: -5 }); D.loop('amb.birds_day', S10.tIn + 1.0, S12.tIn, { gain_db: -9 });
  D.loop('music.home', 0.4, S3.tIn + 0.6, { gain_db: -6 });
  D.loop('music.build', S3.tIn + 1.2, S6.tIn + 0.4, { gain_db: -7 });
  D.loop('music.home', S6.tIn + 1.0, S8.tIn + 0.2, { gain_db: -7 });
  D.loop('music.wolf', S8.tIn + 0.8, S10.tIn + 0.2, { gain_db: -9 });
  D.loop('music.build', S10.tIn + 1.0, S12.tIn + 0.4, { gain_db: -7 });
  D.loop('music.home', S12.tIn + 0.8, END - 0.4, { gain_db: -5 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(S3.tIn + 0.4, 3); flaps(S4.tIn + 0.3, 3); flaps(S6.tIn + 0.3, 3); flaps(tUnder - 0.6, 3); flaps(S10.tIn + 0.3, 3); flaps(S12.tIn + 0.2, 3);
  flaps(S3.tIn + 0.6, 2, 'paper.fold_down', -7); flaps(S10.tIn + 1.4, 2, 'paper.fold_down', -8);
  D.sound('wc.bubble', tUp + 0.1, { gain_db: -4 }); D.sound('wc.bubble', S10.tFirst - 0.5, { gain_db: -4 });
  for (let k = 0; k < 3; k++) D.sound('tn.rustle', tRustle + k * 0.5, { gain_db: -6 });
  D.sound('wc.boing', tOn, { gain_db: -6 }); D.sound('wg.pop', tDive + 0.4, { gain_db: 0 }); D.sound('wc.bubble', tDive + 0.6, { gain_db: -2 }); D.sound('wc.bubble', tDive + 1.0, { gain_db: -4 });
  D.sound('sm.paper_rustle', inkT[0] + 0.1, { gain_db: -3 }); D.sound('ui.pop', bubT[0], { gain_db: -4 });
  D.sound('wolf.flop', tFall + 0.3, { gain_db: -2 }); D.sound('wc.boing', tOff + 0.05, { gain_db: -6 }); D.sound('paper.pat', tOff + 0.7, { gain_db: -2 });
  D.sound('sm.scurry', t107.t0 + 0.6, { gain_db: -3 }); D.sound('sm.scurry', t107.t0 + 1.8, { gain_db: -6 });
  D.sound('ui.pop', tSage, { gain_db: -3 }); D.sound('sm.paper_rustle', tDoor, { gain_db: -3 }); D.sound('sm.paper_rustle', tSage + 0.3, { gain_db: -4 }); D.sound('ui.pop', tGourd, { gain_db: -6 });
  D.sound('spk.bird_finch', S3.tIn + 2.4, { gain_db: -6 }); D.sound('spk.bird_robin', S4.tIn + 2.6, { gain_db: -6 }); D.sound('spk.bird_finch', S10.tIn + 2.6, { gain_db: -6 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => { const toy = cast[who]; if (!toy) return null; const H2 = toy.parts.HH; return [[0, H2 * 0.5, toy.parts.ZF], [-toy.parts.HW * 0.3, H2 * 0.6, toy.parts.ZF], [toy.parts.HW * 0.3, H2 * 0.6, toy.parts.ZF], [0, H2 * 0.25, toy.parts.ZF + 0.05]].map((p) => { const v = toy.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; }); };
  return { update, shots, base, speakerPoint, stateAt, spots: { king: KING, rabbit: RH, jara: JH } };
}
