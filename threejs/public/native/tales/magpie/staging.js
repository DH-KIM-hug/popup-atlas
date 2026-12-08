// 은혜 갚은 까치 / staging: what the scholar, the magpies, the serpent and the lady, the sets, the light, the lens and the
// sound do at every moment of R01-R11, as pure functions of the tale time (every time is taken from the timeline).
//   R01 산길        the scholar walks the spring road; a magpie's cry
//   R02 큰 소나무    the pine rises; he runs to it: the mother on the nest, the father circling, the serpent climbing; the bow
//   R03 쉬익, 탁!    the arrow strikes the trunk by the serpent; it flees; the magpie pair fly down, thank him and bow
//   R04 둥지        the chicks pop up and chirp; the mother wraps them; he smiles and goes on down the road
//   R05 깊은 밤      dusk to night on the road; a light; the lone house rises; the lady at the door; he sleeps inside
//   R06 구렁이 아내   midnight in the room: the lady at the door, her tail; her bargain; the mother magpie overhears
//   R07 달밤의 까치   the moon; the nest at night; the pair and their friends fly for the temple
//   R08 종탑        the bell pavilion; three strikes; the pair fall asleep under the bell
//   R09 새벽        the far bell; she lets him go, turns serpent and slides out into the dawn
//   R10 아침        he runs up the road to the temple; the pair under the bell; water; their eyes open
//   R11 다시 만난 가족 they wake; the chicks fly in; the family together
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { PINE, HOUSE, PAVILION } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02_pine: 3.6, R03_arrow: 1.0, R04_nest: 2.6, R05_night: 4.4, R06_house: 2.8, R07_moon: 3.6, R08_bell: 3.8, R09_dawn: 3.2, R10_morning: 3.2, R11_family: 1.6 },
  pads: { 'R02_pine:8': { post: 0.5 }, 'R03_arrow:1': { pre: 0.8 }, 'R07_moon:8': { post: 0.5 }, 'R08_bell:5': { post: 0.5 }, 'R09_dawn:6': { post: 0.8 }, 'R10_morning:1': { post: 1.4 }, 'R10_morning:2': { post: 0.4 } },
  tail: 4.2,
};

export const MOODS = {
  dusk: { key: '#ffb08a', ki: 2.4, dir: [-0.86, 0.42, 0.5], fill: '#7a70b0', fi: 1.0, sky: '#a898d0', skyG: '#5a4a78', si: 0.8, leak: '#5a4a8a', glow: 0.9, lamp: 3,
    post: { exposure: 0.95, tint: [1.02, 0.97, 1.0], saturation: 0.95, haze: '#b88fa6', hazeAmount: 0.35 } },
  night: { key: '#d0dcff', ki: 2.7, dir: [-0.7, 0.8, 0.45], fill: '#8a9ed8', fi: 1.05, sky: '#5068b8', skyG: '#2a2c44', si: 1.15, leak: '#26368a', wrap: 0.4, glow: 1.5, lamp: 4.5,
    post: { exposure: 1.1, tint: [0.98, 0.99, 1.03], saturation: 1.0, haze: '#34447a', hazeStart: 34, hazeEnd: 100, hazeAmount: 0.35, vignette: 0.1, vignetteColor: '#141838', shadowTint: '#1e2858', shadowLift: 0.09 } },
  dawn: { key: '#ffc8a8', ki: 2.4, dir: [0.8, 0.4, 0.5], fill: '#a0a0d0', fi: 0.9, sky: '#e8c8d8', skyG: '#6a5a78', si: 0.7, leak: '#7a5a8a', glow: 0.9, lamp: 2.5,
    post: { exposure: 0.92, tint: [1.03, 0.98, 1.0], haze: '#e0b8b8', hazeAmount: 0.35 } },
};

export function stageTale({ D, H, stage, world, cast }) {
  const { sch, lady, mom, dad, chicks, friends, serpent, bow, arrow, bowl } = cast;
  const tl = D.timeline, L = (id) => tl.byId[id], at = D.at, END = tl.duration, SC = (k) => tl.byId[k];
  const v3 = (v) => [v.x, v.y, v.z], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  const S = {}; for (const k of ['R01_path', 'R02_pine', 'R03_arrow', 'R04_nest', 'R05_night', 'R06_house', 'R07_moon', 'R08_bell', 'R09_dawn', 'R10_morning', 'R11_family']) S[k.slice(0, 3)] = SC(k);
  const l = (id) => L(id);

  // ---- paths ---------------------------------------------------------------------------------------------------------------
  const path = (pts) => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
    const len = cum[cum.length - 1];
    return { pts, len, at(d) { d = clamp(d, 0, len); let i = 1; while (i < pts.length - 1 && cum[i] < d) i++; const k = clamp((d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1])); return { p: mix3(pts[i - 1], pts[i], k), dir: Math.atan2(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]) }; } }; };
  /** Walk (or run) a path between t0 and t1: { p, yaw, mv, s } (s = steps taken). */
  const walker = (pts, t0, t1, { stepLen = 0.62, how = 'io' } = {}) => { const P = path(pts); return (t) => {
    const k = (ease[how] || ease.io)(clamp((t - t0) / Math.max(1e-6, t1 - t0))), d = k * P.len, a = P.at(d), b = P.at(Math.min(P.len, d + 0.4));
    return { p: a.p, yaw: deg(lerpAngle(a.dir, b.dir, 0.5)), mv: t > t0 && t < t1 ? 1 : 0, s: d / stepLen };
  }; };
  const walkPose = (w, { arm = 22, lean = 4, run = false } = {}) => ({ y: w.mv * (run ? 0.12 : 0.05) * Math.abs(Math.sin(Math.PI * w.s)), lean: w.mv * (run ? 14 : lean), step: w.mv * Math.sin(Math.PI * w.s),
    armL: [w.mv * (run ? 40 : arm) * Math.sin(Math.PI * w.s), 4], armR: [-w.mv * (run ? 40 : arm) * Math.sin(Math.PI * w.s), 4] });
  const flier = (pts, t0, t1, how = 'io') => { const P = path(pts); return (t) => { const k = (ease[how] || ease.io)(clamp((t - t0) / Math.max(1e-6, t1 - t0))), d = k * P.len, a = P.at(d), b = P.at(Math.min(P.len, d + 0.3)); return { p: a.p, yaw: deg(lerpAngle(a.dir, b.dir, 0.5)), mv: t > t0 && t < t1 ? 1 : 0 }; }; };
  const flyPose = (t, extra = {}) => ({ wing: 1, flap: 42 * Math.sin(t * 17), fly: 1, lean: 8, tail: 6, ...extra });

  // ---- places ----------------------------------------------------------------------------------------------------------------
  const G = 0.0, Y0 = 0.03;
  const S0 = [-28.5, Y0, 13.4], S1 = [-22, Y0, 11.4], S2 = [-17.2, Y0, 9.3];
  const SP = [-4.6, Y0, 2.4];                                                        // under the pine, to the right of the trunk
  const NEST = [PINE[0] + world.TRUNK_R + world.NEST_X, world.BRANCH_Y + 0.35, PINE[1] + 0.3];   // the nest's floor (the camera's constant; the cast read it live)
  const _n = new THREE.Vector3();
  const nestLive = () => { world.nest.getWorldPosition(_n); return [_n.x, _n.y, _n.z]; };
  const M_LAND = [SP[0] - 1.5, Y0, SP[2] + 1.5], D_LAND = [SP[0] - 0.3, Y0, SP[2] + 1.9];
  const ROAD_ON = [[-4.6, Y0, 2.4], [-2, Y0, 5.2], [2, Y0, 6.0]];
  const DOOR = [HOUSE[0], Y0, HOUSE[1] + world.HD / 2], SH = [HOUSE[0] - 2.6, Y0, DOOR[2] + 3.0], LADY_OUT = [HOUSE[0] + 1.3, Y0, DOOR[2] + 1.0];
  const SI = [HOUSE[0] - 1.1, 0.05, HOUSE[1] - 0.2], LI = [HOUSE[0] + 0.85, 0.05, HOUSE[1] + 0.9];   // inside: he sits at the left, she stands by the door
  const BELL = [PAVILION[0], 3.9, PAVILION[1]], PH = world.PH;
  const B_MOM = [PAVILION[0] - 1.25, PH + 0.02, PAVILION[1] + 2.35], B_DAD = [PAVILION[0] - 0.05, PH + 0.02, PAVILION[1] + 2.55], S_KNEEL = [PAVILION[0] + 1.6, PH, PAVILION[1] + 1.6];
  const EAVE = [HOUSE[0] - 3.0, Y0, DOOR[2] + 1.4];                                  // the mother magpie listens at the wall, outside

  // ---- the sets and the light ----------------------------------------------------------------------------------------------------
  stage.wave('road', 0.3, true);
  stage.wave('pine', S.R02.tIn + 0.2, true, { spread: 0.8 });
  stage.wave('house', at('R05_night:3', 0, 0.62), true, { spread: 0.7 });
  stage.wave('night', S.R05.tIn + 0.4, true);
  stage.wave('temple', S.R07.tOut + 0.2, true, { spread: 0.7 });
  stage.wave('night', at('R09_dawn:7', 0, 0.2), false);
  const tDusk0 = S.R05.tIn + 0.2, tNight = l('R05_night:1').t1 + 0.8, tDawn0 = l('R09_dawn:6').t1, tDawn1 = l('R09_dawn:7').t1, tDay = S.R10.tFirst;
  const light = (t) => {
    if (t < tDusk0) return ['day', 'day', 0];
    if (t < tNight) { const k = (t - tDusk0) / (tNight - tDusk0); return k < 0.55 ? ['day', 'dusk', k / 0.55] : ['dusk', 'night', (k - 0.55) / 0.45]; }
    if (t < tDawn0) return ['night', 'night', 0];
    if (t < tDawn1) return ['night', 'dawn', ease.io((t - tDawn0) / (tDawn1 - tDawn0))];
    if (t < tDay) return ['dawn', 'day', ease.io(clamp((t - tDawn1) / Math.max(0.5, tDay - tDawn1)))];
    return ['day', 'day', 0];
  };
  let moodKey = '';
  const applyLight = (t) => { const [a, b, k] = light(t), key = `${a}${b}${k.toFixed(3)}`; if (key !== moodKey) { moodKey = key; H.mixMood(a, b, k); } };

  // ---- faces from the line's emotion ---------------------------------------------------------------------------------------------
  const EMO = { sch: { sad: 'worried', happy: 'happy' }, snake: { sad: 'soft', happy: 'calm' }, mom: { sad: 'sad', happy: 'happy' }, dad: { sad: 'sad', happy: 'happy' }, chick: { happy: 'chirp', sad: 'sad' } };
  const speak = (t, who, face) => { const sp = D.speaking(t); if (!sp || sp.who !== who) return { face, open: false }; return { face: (sp.seg.emotion && EMO[who][sp.seg.emotion]) || face, open: sp.open, level: sp.level }; };

  // ---- the scholar ---------------------------------------------------------------------------------------------------------------
  const SCH = [], st = (list, t0, fn) => list.push([t0, fn]);
  const tCaw = l('R01_path:5').t1;
  const w1 = walker([S0, S1], 0.6, l('R01_path:2').t1 + 0.4), w2 = walker([S1, S2], l('R01_path:3').t0, l('R01_path:4').t1 + 0.2);
  st(SCH, 0, (t) => { const w = w1(t); return { p: w.p, yaw: w.yaw, face: 'calm', pose: { ...walkPose(w), headYaw: -18 * w.mv } }; });
  st(SCH, l('R01_path:3').t0, (t) => { const w = w2(t), look = pulse(t, l('R01_path:4').t0, l('R01_path:4').t1 + 0.4, 0.6, 0.6); return { p: w.p, yaw: w.yaw, face: 'calm', pose: { ...walkPose(w), headYaw: -10 + 26 * look, headPitch: -12 * look } }; });
  st(SCH, l('R01_path:4').t1 + 0.2, (t) => { const s = t > tCaw - 1.2 ? ease.io(clamp((t - tCaw + 1.2) / 0.5)) : 0, hp = pulse(t, tCaw, tCaw + 0.5, 0.15, 0.3); return { p: [S2[0], Y0 + 0.25 * hp, S2[2]], yaw: lerp(yawTo(S1, S2), 50, s), face: s > 0.4 ? 'surprised' : 'calm', pose: { headYaw: 30 * s, headPitch: -10 * s, armL: [30 * s, 20 * s], armR: [30 * s, 20 * s], lean: -6 * s } }; });
  const wRun = walker([S2, [-12, Y0, 7.4], [-7, Y0, 5.0], SP], S.R02.tIn + 0.6, l('R02_pine:1').t1, { stepLen: 1.0 });
  const tBow = at('R02_pine:7', 0, 0.35), tDraw = at('R02_pine:8', 0, 0.3), tRel = at('R03_arrow:1', 0, 0.06), tHit = at('R03_arrow:1', 0, 0.45);
  const AIM = yawTo(SP, [PINE[0], 0, PINE[1]]);
  st(SCH, S.R02.tIn + 0.6, (t) => {
    const w = wRun(t), sp = speak(t, 'sch', 'worried');
    if (w.mv) return { p: w.p, yaw: w.yaw, face: 'surprised', pose: walkPose(w, { run: true }) };
    const brave = t > l('R02_pine:6').t0 - 0.3, up = ease.io(clamp((t - l('R02_pine:1').t1) / 0.6));
    return { p: SP, yaw: lerp(-40, -62, up), face: brave ? (t > tBow ? 'brave' : sp.face === 'worried' ? 'brave' : sp.face) : 'worried', open: sp.open,
      pose: { headPitch: -26 * up + (brave && t < tBow ? 18 : 0), headYaw: brave && t < tBow ? 48 : 22, lean: -3, armR: brave && t < tBow ? [50 * pulse(t, l('R02_pine:6').t0, l('R02_pine:6').t1, 0.3, 0.3), 30] : [0, 0] } };
  });
  st(SCH, tBow, (t) => { const k = ease.io(clamp((t - tBow) / 0.8)), dr = ease.io(clamp((t - tDraw) / 1.6)); return { p: SP, yaw: lerp(-62, AIM + 30, k), face: 'brave', pose: { armL: [lerp(10, 82, k), lerp(4, 6, k)], armR: [lerp(0, 74, dr), lerp(0, -14, dr)], headPitch: -22 * k, headYaw: -18 * k, lean: -6 * dr } }; });
  st(SCH, tRel, (t) => { const lo = ease.io(clamp((t - at('R03_arrow:3', 0, 0.2)) / 1.0)), sigh = pulse(t, at('R03_arrow:3', 0, 0.5), at('R03_arrow:3', 1, 0.3), 0.6, 0.8), rec = quiver(t, tRel, 6, 3, 4);
    const down = ease.io(clamp((t - at('R03_arrow:4', 0, 0)) / 1.0)), sp = speak(t, 'sch', 'calm');
    return { p: SP, yaw: lerp(AIM + 30, -28, Math.max(lo, 0) * 0.6 + down * 0.4), face: t < at('R03_arrow:2', 1, 0) ? 'brave' : 'calm', pose: { armL: [lerp(82, 4, lo), 6], armR: [lerp(30, 4, lo), -6], headPitch: lerp(-22, 4, lo) + 20 * down + 10 * sigh, headYaw: lerp(-18, -10, lo), lean: -4 + rec + 6 * sigh } }; });
  // R04: he looks up at the nest, smiles, and goes on along the road
  const wAway = walker(ROAD_ON, l('R04_nest:7').t0 + 0.2, l('R04_nest:8').t1 + 0.5);
  st(SCH, S.R04.tIn, (t) => { const up = ease.io(clamp((t - S.R04.tIn - 0.4) / 0.9)), smile = t > l('R04_nest:6').t0; return { p: SP, yaw: -50, face: smile ? 'happy' : 'calm', pose: { headPitch: -30 * up, headYaw: 20, lean: -4 * up } }; });
  st(SCH, l('R04_nest:7').t0 + 0.2, (t) => { const w = wAway(t), back = pulse(t, l('R04_nest:8').t0 + 1.4, l('R04_nest:8').t1, 0.5, 0.5); return { p: w.p, yaw: w.yaw, face: 'happy', pose: { ...walkPose(w), headYaw: -60 * back, armR: [w.mv * 22 * Math.sin(Math.PI * w.s) * -1 + 120 * back, 10] } }; });
  // R05: night on the road; a light; to the house; inside to sleep
  const wNight = walker([[-1, Y0, 6.6], [4, Y0, 5.9], [8.4, Y0, 4.6]], S.R05.tIn + 0.8, l('R05_night:2').t1);
  const tLight = at('R05_night:3', 0, 0.55);
  const wHouse = walker([[8.4, Y0, 4.6], [10.6, Y0, 3.8], SH], l('R05_night:3').t1 + 0.1, l('R05_night:4').t1);
  const wIn = walker([SH, [DOOR[0] - 0.4, Y0, DOOR[2] + 0.9], [DOOR[0] - 0.4, Y0, DOOR[2] - 0.8], SI], l('R05_night:7').t1 + 0.1, l('R05_night:8').t0 + 1.0, { stepLen: 0.5 });
  st(SCH, S.R05.tIn, (t) => { const w = wNight(t), fear = pulse(t, l('R05_night:2').t0 + 1.5, l('R05_night:2').t1 + 0.5, 0.5, 0.5); return { p: w.p, yaw: w.yaw, face: fear > 0.3 ? 'scared' : 'worried', pose: { ...walkPose(w, { arm: 12 }), headYaw: 40 * Math.sin(t * 1.3) * fear, lean: 2 } }; });
  st(SCH, l('R05_night:2').t1, (t) => { const sp = speak(t, 'sch', 'worried'), seen = t > tLight, k = ease.io(clamp((t - tLight) / 0.5)), hp = pulse(t, l('R05_night:3').t1 - 0.2, l('R05_night:3').t1 + 0.3, 0.15, 0.25);
    return { p: [8.4, Y0 + 0.25 * hp, 4.6], yaw: lerp(110, 140, k), face: seen ? 'surprised' : 'worried', open: sp.open, pose: { headYaw: lerp(-70, -30, k), headPitch: -6 * k, armR: [70 * k, 20 * k], lean: -4 * k } }; });
  st(SCH, l('R05_night:3').t1 + 0.1, (t) => { const w = wHouse(t), sp = speak(t, 'sch', 'calm'), bowK = pulse(t, l('R05_night:7').t0 + 0.3, l('R05_night:7').t1, 0.5, 0.5); return { p: w.p, yaw: w.mv ? w.yaw : 52, face: w.mv ? 'calm' : sp.open ? 'calm' : 'calm', open: sp.open, pose: { ...walkPose(w), lean: 20 * bowK, headPitch: 12 * bowK } }; });
  st(SCH, l('R05_night:7').t1 + 0.1, (t) => { const w = wIn(t), sit = ease.io(clamp((t - (l('R05_night:8').t0 + 1.0)) / 0.8)), sleep = t > l('R05_night:8').t0 + 1.7; return { p: w.p, yaw: w.mv ? w.yaw : lerp(w.yaw, 24, sit), face: sleep ? 'sleep' : 'calm', pose: { ...walkPose(w), sit, headPitch: sleep ? 14 : 0, headRoll: sleep ? 8 : 0 } }; });
  // R06: midnight in the room
  const tWake = at('R06_house:1', 0, 0.75), tTail = at('R06_house:3', 0, 0.78);
  st(SCH, S.R06.tIn, (t) => {
    const sp = speak(t, 'sch', 'worried'), awake = t > tWake, k = ease.io(clamp((t - tWake) / 0.8)), tr = t > l('R06_house:10').t0 ? 1 : t > tTail ? 0.5 : 0;
    const face = !awake ? 'sleep' : t < tTail ? 'worried' : t < l('R06_house:4').t0 ? 'surprised' : t < l('R06_house:10').t0 ? (sp.who ? sp.face : 'scared') : 'scared';
    const look = t > l('R06_house:10').t0 ? -40 : 30 * k;
    return { p: SI, yaw: 24, face: sp.open !== undefined && D.speaking(t)?.who === 'sch' ? sp.face : face, open: sp.open, pose: { sit: 1, headPitch: awake ? -4 : 14, headRoll: awake ? 0 : 8, headYaw: look, armL: tr > 0.9 ? [62, -26] : [0, 0], armR: tr > 0.9 ? [62, -26] : [0, 0], lean: tr > 0.9 ? 10 : 0, shake: tr ? [0.012 * tr * Math.sin(t * 57), 0.008 * tr * Math.sin(t * 61)] : null } };
  });
  // R09: dawn in the room; R10: he runs up the road to the temple
  const tFar = at('R09_dawn:2', 0, 0.2), tGo = at('R09_dawn:8', 0, 0.62);
  st(SCH, S.R09.tIn, (t) => { const sp = speak(t, 'sch', 'calm'), up = ease.io(clamp((t - tGo) / 0.7)), face = t < tFar ? 'scared' : t < l('R09_dawn:6').t0 ? 'surprised' : t < tGo ? 'calm' : 'brave';
    return { p: SI, yaw: 24, face: D.speaking(t)?.who === 'sch' ? (t < tGo ? 'calm' : 'brave') : face, open: sp.open, pose: { sit: 1 - up, headYaw: t < tFar ? -30 : 20, headPitch: -4 } }; });
  const RUN = [SI, [DOOR[0] - 0.4, Y0, DOOR[2] - 0.8], [DOOR[0] - 0.4, Y0, DOOR[2] + 0.9], [12.2, Y0, 0.4], [11.5, Y0, -2.5], [7, Y0, -7], [3.5, Y0, -13], [1, Y0, -18], [PAVILION[0] + 0.6, Y0, PAVILION[1] + 5.2]];
  const wRun2 = walker(RUN, S.R10.tIn + 0.2, l('R10_morning:2').t1 + 0.3, { stepLen: 1.1, how: 'lin' });
  const tUp = l('R10_morning:3').t0 + 0.3, wUp = walker([[PAVILION[0] + 0.6, Y0, PAVILION[1] + 5.2], [S_KNEEL[0] + 0.2, PH, PAVILION[1] + 3.6], [S_KNEEL[0], PH, S_KNEEL[2] + 0.4]], tUp, l('R10_morning:3').t1 + 0.6, { stepLen: 0.5 });
  st(SCH, S.R10.tIn, (t) => { const w = wRun2(t); return { p: w.p, yaw: w.yaw, face: 'brave', pose: walkPose(w, { run: true }) }; });
  st(SCH, tUp, (t) => {
    const w = wUp(t), sp = speak(t, 'sch', 'moved'), stop = pulse(t, l('R10_morning:4').t0, l('R10_morning:4').t1 + 0.3, 0.3, 0.6), kneel = ease.io(clamp((t - l('R10_morning:6').t0) / 0.8));
    const face = t < l('R10_morning:4').t0 ? 'calm' : t < l('R10_morning:7').t0 ? (D.speaking(t)?.who === 'sch' ? 'moved' : 'moved') : t < at('R10_morning:7', 0, 0.6) ? 'moved' : 'happy';
    const give = pulse(t, at('R10_morning:6', 0, 0.3), l('R10_morning:7').t1, 0.6, 0.6);
    return { p: w.p, yaw: w.mv ? w.yaw : lerp(-70, -66, kneel), face, open: sp.open, pose: { ...walkPose(w), sit: kneel, headPitch: 18 * kneel + 8 * stop, armL: [50 * give, 10], armR: [50 * give, 10], lean: 10 * kneel - 4 * stop } };
  });
  st(SCH, S.R11.tIn, (t) => { const sp = speak(t, 'sch', 'happy'), laugh = pulse(t, l('R11_family:7').t0, l('R11_family:7').t1, 0.3, 0.3), hp = pulse(t, at('R11_family:8', 0, 0.1), at('R11_family:8', 0, 0.45), 0.12, 0.2), stand = ease.io(clamp((t - l('R11_family:7').t0) / 0.8));
    const face = D.speaking(t)?.who === 'sch' ? sp.face : t < l('R11_family:4').t0 ? 'moved' : 'happy';
    return { p: [S_KNEEL[0], PH + 0.22 * hp, S_KNEEL[2] + 0.4], yaw: lerp(-66, -20, stand), face, open: laugh > 0.2 ? (Math.sin(t * 20) > 0) : sp.open, pose: { sit: 1 - stand, headPitch: lerp(18, -6, stand) - 6 * laugh, armL: [60 * stand * pulse(t, at('R11_family:8', 0, 0), END, 0.4, 0.5), 30], armR: [60 * stand * pulse(t, at('R11_family:8', 0, 0), END, 0.4, 0.5), 30], lean: -6 * laugh } }; });

  // ---- the lady ----------------------------------------------------------------------------------------------------------------
  const LADYS = [];
  st(LADYS, 0, () => ({ hide: true }));
  const wOut = walker([[DOOR[0] + 0.3, Y0, DOOR[2] - 1.6], [DOOR[0] + 0.5, Y0, DOOR[2] + 0.4], LADY_OUT], l('R05_night:5').t0 + 0.4, l('R05_night:5').t1 + 0.3, { stepLen: 0.42 });
  const wBack = walker([LADY_OUT, [DOOR[0] + 0.5, Y0, DOOR[2] + 0.4], [DOOR[0] + 0.8, Y0, DOOR[2] - 1.6], [HOUSE[0] + 2.6, Y0, HOUSE[1] - 1.2]], l('R05_night:7').t1 + 0.4, l('R05_night:8').t0 + 1.4, { stepLen: 0.42 });
  st(LADYS, l('R05_night:5').t0 + 0.4, (t) => { const w = wOut(t), sp = speak(t, 'snake', 'calm'), bowK = pulse(t, l('R05_night:6').t1 - 0.6, l('R05_night:7').t1, 0.5, 0.6); return { p: w.p, yaw: w.mv ? w.yaw : -48, face: 'calm', open: sp.open, pose: { ...walkPose(w, { arm: 6, lean: 1 }), lean: 14 * bowK, headPitch: 8 * bowK + (sp.open ? 2 : 0) } }; });
  st(LADYS, l('R05_night:7').t1 + 0.4, (t) => { const w = wBack(t); return { p: w.p, yaw: w.yaw, face: 'calm', pose: walkPose(w, { arm: 6, lean: 1 }), hide: t > l('R05_night:8').t0 + 1.4 }; });
  const wIn6 = walker([[DOOR[0] + 0.9, Y0, DOOR[2] + 0.6], [DOOR[0] + 0.9, Y0, DOOR[2] - 0.6], LI], l('R06_house:2').t1 - 0.6, l('R06_house:3').t0 + 0.9, { stepLen: 0.42 });
  st(LADYS, S.R06.tIn, (t) => ({ hide: true }));
  st(LADYS, l('R06_house:2').t1 - 0.6, (t) => { const w = wIn6(t), sp = speak(t, 'snake', 'stern'), face = t < l('R06_house:7').t0 ? 'stern' : 'sly', laugh = pulse(t, at('R06_house:8', 0, 0.78), l('R06_house:8').t1 + 0.3, 0.2, 0.3);
    return { p: w.p, yaw: w.mv ? w.yaw : -62, face, open: laugh > 0.2 ? Math.sin(t * 18) > 0 : sp.open, tail: t > tTail, pose: { ...walkPose(w, { arm: 4, lean: 0 }), headYaw: -8, headPitch: -4 + (sp.open ? 2 * sp.level : 0), headRoll: 4 * laugh * Math.sin(t * 9) } }; });
  st(LADYS, S.R07.tIn, () => ({ hide: true }));
  const tTurn = at('R09_dawn:6', 0, 0.3);
  st(LADYS, S.R09.tIn, (t) => { const sp = speak(t, 'snake', 'stern'), face = t < tFar ? 'stern' : t < l('R09_dawn:4').t0 ? 'surprised' : 'soft', sigh = pulse(t, at('R09_dawn:4', 0, 0.2), at('R09_dawn:4', 0, 0.7), 0.5, 0.8);
    return { p: LI, yaw: -62 + 30 * ease.io(clamp((t - tFar) / 0.8)) * (t < l('R09_dawn:4').t0 ? 1 : 0), face, open: sp.open, tail: true, hide: t > tTurn, pose: { headYaw: t > tFar && t < l('R09_dawn:4').t0 ? 30 : -6, headPitch: 6 * sigh, lean: 4 * sigh } }; });

  // ---- the magpies ---------------------------------------------------------------------------------------------------------------
  const MOM = [], DAD = [], CH = [[], [], []], FR = [[], [], []];
  for (const list of [MOM, DAD, ...CH, ...FR]) st(list, 0, () => ({ hide: true }));
  const live = (dx, dy, dz) => () => add(nestLive(), [dx, dy, dz]);
  const IN_NEST = [0.0, 0.0, -0.42], RIM_L = [-0.86, 0.42, 0.12], RIM_R = [0.88, 0.42, 0.1], BRANCH = [-1.25, -0.16, 0.0];
  const tShow = S.R02.tIn + 1.4, tFlee = at('R03_arrow:2', 0, 0.1), tLand0 = l('R03_arrow:4').t0, tLand1 = at('R03_arrow:5', 0, -0.05);
  // R02-R03: the mother on the nest
  st(MOM, tShow, (t) => { const sp = speak(t, 'mom', 'alarm'), hp = pulse(t, l('R02_pine:3').t0 - 0.4, l('R02_pine:3').t0 + 0.1, 0.12, 0.2); return { at: live(...IN_NEST), dy: 0.2 * hp, yaw: 18, face: t < tFlee + 1.5 ? sp.face : 'calm', open: sp.open, pose: { wing: 0.35 + 0.25 * Math.abs(Math.sin(t * 9)) * (sp.open ? 1 : 0.3), headPitch: 10, tail: 8 * Math.sin(t * 4) } }; });
  // the father circling the nest
  st(DAD, tShow, (t) => { const a = (t - tShow) * TAU / 4.2, n = NEST; return { p: [n[0] + Math.cos(a) * 2.3, n[1] + 1.4 + 0.3 * Math.sin(a * 2), n[2] + Math.sin(a) * 1.6], yaw: deg(Math.atan2(-Math.sin(a), Math.cos(a))) , face: 'alarm', pose: flyPose(t, { lean: 6 }) }; });
  // R03: down to the scholar; thanks; a bow
  const fM = flier([NEST, [NEST[0] + 0.6, NEST[1] - 2, NEST[2] + 2.4], M_LAND], tLand0, tLand1), fD = flier([[NEST[0] - 2, NEST[1] + 1.4, NEST[2]], [NEST[0] - 0.4, NEST[1] - 1.6, NEST[2] + 3], D_LAND], tLand0 + 0.15, tLand1 + 0.1);
  const bowAt = (t) => pulse(t, at('R03_arrow:6', 0, 0.55), at('R03_arrow:6', 1, -0.1), 0.35, 0.5);
  st(MOM, tLand0, (t) => { const f = fM(t), sp = speak(t, 'mom', 'happy'); return f.mv ? { p: f.p, yaw: f.yaw, face: 'happy', pose: flyPose(t) } : { p: M_LAND, yaw: yawTo(M_LAND, SP) - 10, face: sp.face, open: sp.open, pose: { bow: bowAt(t), headPitch: -26 * (1 - bowAt(t)), tail: 10 * Math.sin(t * 3) } }; });
  st(DAD, tLand0 + 0.15, (t) => { const f = fD(t), sp = speak(t, 'dad', 'calm'); return f.mv ? { p: f.p, yaw: f.yaw, face: 'happy', pose: flyPose(t) } : { p: D_LAND, yaw: yawTo(D_LAND, SP) + 10, face: sp.open ? 'brave' : 'calm', open: sp.open, pose: { bow: bowAt(t + 0.15), headPitch: -26 * (1 - bowAt(t + 0.15)), tail: 10 * Math.sin(t * 3 + 1) } }; });
  // R04: home to the nest; the chicks pop up, chirp; the wings round them
  const fM4 = flier([M_LAND, [M_LAND[0] + 0.5, 3.5, M_LAND[2] - 0.5], NEST], S.R04.tIn, S.R04.tFirst + 0.6), fD4 = flier([D_LAND, [D_LAND[0] - 1, 4, D_LAND[2] - 1], add(NEST, BRANCH)], S.R04.tIn + 0.2, S.R04.tFirst + 0.9);
  const tPop = at('R04_nest:2', 0, 0.62), tWrap = at('R04_nest:5', 0, 0.5);
  st(MOM, S.R04.tIn, (t) => { const f = fM4(t); if (f.mv) return { p: f.p, yaw: f.yaw, face: 'happy', pose: flyPose(t) }; const wr = ease.io(clamp((t - tWrap) / 0.8)); return { at: live(...IN_NEST), yaw: 0, face: t > tPop ? 'happy' : 'calm', pose: { wing: 0.62 * wr, headPitch: 18 * wr, tail: 6 * Math.sin(t * 3) } }; });
  st(DAD, S.R04.tIn + 0.2, (t) => { const f = fD4(t); if (f.mv) return { p: f.p, yaw: f.yaw, face: 'happy', pose: flyPose(t) }; return { at: live(...BRANCH), yaw: 40, face: 'happy', pose: { headPitch: 6, tail: 6 * Math.sin(t * 2.6) } }; });
  const CHK = [[-0.46, 0, 0.3], [0.0, 0, 0.46], [0.46, 0, 0.28]];
  CH.forEach((list, i) => st(list, tShow, (t) => {
    const pop = ease.back(clamp((t - tPop - i * 0.14) / 0.5)), sp = speak(t, 'chick', 'happy'), chirp = t > l('R04_nest:3').t0 && t < l('R04_nest:4').t1 + 0.3, nod = t > l('R07_moon:7').t0 && t < l('R07_moon:7').t1;
    const night = t > S.R05.tIn && t < S.R07.tIn, up = t < S.R05.tIn ? pop : night ? 0 : 1;
    const hop = chirp ? 0.08 * Math.abs(Math.sin(t * 7 + i * 1.7)) : 0;
    return { at: live(...CHK[i]), dy: lerp(-0.42, 0, up) + hop, yaw: [-20, 0, 22][i], face: chirp ? (Math.sin(t * 6 + i) > 0 ? 'chirp' : 'happy') : sp.open ? 'chirp' : t > S.R07.tIn && t < S.R08.tIn ? 'sad' : 'happy', open: sp.open && i === 1, hide: up < 0.03 || (t > S.R11.tIn && t < l('R11_family:5').t0),
      pose: { headPitch: nod ? 22 * Math.max(0, Math.sin((t - l('R07_moon:7').t0) * 5 + i)) : -10, headRoll: chirp ? 10 * Math.sin(t * 5 + i) : 0, wing: chirp ? 0.25 : 0 } };
  }));
  // R06: the mother at the wall outside; she flies off to tell
  const tMomIn = l('R06_house:7').t0 - 0.6, tMomOff = l('R06_house:8').t1 + 0.1;
  const fOff = flier([EAVE, [EAVE[0] - 3, 3, EAVE[2] + 1], [EAVE[0] - 12, 7, EAVE[2] - 2]], tMomOff, tMomOff + 2.4);
  st(MOM, S.R05.tIn, () => ({ hide: true }));
  st(MOM, tMomIn, (t) => { const f = fOff(t); if (t > tMomOff) return { p: f.p, yaw: f.yaw, face: 'alarm', pose: flyPose(t), hide: t > tMomOff + 2.4 }; return { p: EAVE, yaw: 70, face: t > l('R06_house:7').t0 + 1.5 ? 'alarm' : 'sad', pose: { headYaw: 10, headPitch: -6, tail: 6 * Math.sin(t * 3) } }; });
  st(DAD, S.R05.tIn, () => ({ hide: true }));
  // R07: night at the nest; the flight
  const fIn7 = flier([[NEST[0] + 8, NEST[1] + 3, NEST[2] + 3], [NEST[0] + 3, NEST[1] + 1.5, NEST[2] + 1], add(NEST, RIM_R)], S.R07.tIn + 1.0, at('R07_moon:3', 0, 0.1));
  const tUp7 = at('R07_moon:8', 0, 0.1), FLY7 = (o) => [add(NEST, o), add(NEST, [o[0] + 1, o[1] + 3, o[2] - 3]), [-3 + o[0], 11.5 + o[1] * 0.5, -11], [-1 + o[0], 11 + o[1] * 0.5, -17], [PAVILION[0] + o[0] * 2, 8, PAVILION[1] + 9]];
  const fM7 = flier(FLY7(RIM_R), tUp7, l('R07_moon:10').t1, 'lin'), fD7 = flier(FLY7(RIM_L), tUp7 + 0.2, l('R07_moon:10').t1, 'lin');
  st(MOM, S.R07.tIn, (t) => { const f = fIn7(t), sp = speak(t, 'mom', 'alarm'); if (t < at('R07_moon:3', 0, 0.1)) return { p: f.p, yaw: f.yaw, face: 'alarm', pose: flyPose(t), hide: t < S.R07.tIn + 1.0 };
    const toKids = t > l('R07_moon:6').t0 - 0.2 && t < l('R07_moon:7').t1; return { at: live(...RIM_R), yaw: toKids ? -100 : -60, face: toKids ? 'calm' : sp.face, open: sp.open, pose: { headPitch: toKids ? 26 : -4, wing: sp.open ? 0.2 : 0, tail: 6 * Math.sin(t * 4) } }; });
  st(DAD, S.R07.tIn, (t) => { const sp = speak(t, 'dad', 'brave'); return { at: live(...RIM_L), yaw: 60, face: t < l('R07_moon:5').t0 ? 'sad' : 'brave', open: sp.open, pose: { headPitch: 0, tail: 6 * Math.sin(t * 3.4) } }; });
  st(MOM, tUp7, (t) => { const f = fM7(t); return { p: f.p, yaw: f.yaw, face: 'brave', pose: flyPose(t), hide: t > l('R07_moon:10').t1 - 0.05 }; });
  st(DAD, tUp7 + 0.2, (t) => { const f = fD7(t); return { p: f.p, yaw: f.yaw, face: 'brave', pose: flyPose(t + 0.3), hide: t > l('R07_moon:10').t1 - 0.05 }; });
  const FRO = [[-2.6, 1.2, 1.0], [2.4, 1.8, -0.6], [-1.2, 2.6, -1.8]];
  FR.forEach((list, i) => { const f = flier(FLY7(FRO[i]).map((p, k) => (k === 0 ? add(p, [i % 2 ? 6 : -6, -1, 2]) : p)), tUp7 + 0.3 + i * 0.25, l('R07_moon:10').t1, 'lin'); st(list, tUp7 + 0.3 + i * 0.25, (t) => ({ p: f(t).p, yaw: f(t).yaw, face: 'brave', pose: flyPose(t + i), hide: t > l('R07_moon:10').t1 - 0.05 })); });
  // R08: the bell: they come, look at each other, strike three times, and fall asleep under it
  const HOV_M = [BELL[0] - 1.3, 3.9, BELL[2] + 3.4], HOV_D = [BELL[0] + 1.3, 3.9, BELL[2] + 3.4];
  const fM8 = flier([[PAVILION[0] - 8, 7, PAVILION[1] + 10], [PAVILION[0] - 3, 5, PAVILION[1] + 6], HOV_M], S.R08.tIn + 0.6, S.R08.tFirst + 0.6), fD8 = flier([[PAVILION[0] + 8, 7, PAVILION[1] + 10], [PAVILION[0] + 3, 5, PAVILION[1] + 6], HOV_D], S.R08.tIn + 0.8, S.R08.tFirst + 0.8);
  const STR = [l('R08_bell:6').t0 + 0.02, l('R08_bell:7').t0 + 0.02, l('R08_bell:8').t0 + 0.02];
  const strike = (t, home, sd) => {                                   // the dive into the bell's face and the rebound
    let p = home.slice(), lean = 8, face = 'brave';
    for (const ts of STR) { const k = t - ts; if (k > -0.55 && k < 1.1) { const u = k < 0 ? ease.in((k + 0.55) / 0.55) : 1 - ease.out(clamp(k / 1.1)); p = mix3(home, [BELL[0] + sd * 0.35, 3.9, BELL[2] + 1.25], u); lean = 8 + 30 * u; } }
    return { p, lean, face };
  };
  const tFall = at('R08_bell:10', 0, 0.35);
  for (const [list, f, home, lie, sd, who] of [[MOM, fM8, HOV_M, B_MOM, -1, 'mom'], [DAD, fD8, HOV_D, B_DAD, 1, 'dad']]) {
    st(list, S.R08.tIn, (t) => {
      if (t < S.R08.tIn + 0.6 + (sd > 0 ? 0.2 : 0)) return { hide: true };
      const fl = f(t); if (fl.mv) return { p: fl.p, yaw: fl.yaw, face: 'brave', pose: flyPose(t) };
      const sp = speak(t, who, 'brave'), look = pulse(t, l('R08_bell:4').t0, at('R08_bell:4', 0, 0.55), 0.4, 0.4), s = strike(t, home, sd);
      if (t < tFall) return { p: [s.p[0], s.p[1] + 0.15 * Math.sin(t * 3 + sd), s.p[2]], yaw: lerp(180 + sd * 10, 180 - sd * 80, look), face: look > 0.5 ? 'brave' : sp.face, open: sp.open, pose: flyPose(t + sd, { lean: s.lean, headPitch: 6 }) };
      const k = ease.in(clamp((t - tFall) / 0.9)), from = [home[0], 3.9, home[2]];
      return { p: mix3(from, lie, k), yaw: sd < 0 ? 80 : -80, face: k > 0.6 ? 'sleep' : 'tired', pose: { wing: 1 - k * 0.8, flap: 20 * (1 - k) * Math.sin(t * 12), fly: 1 - k, lie: ease.io(clamp((t - tFall - 0.6) / 0.6)) } };
    });
    // R10-R11: asleep under the bell; the wings tremble; eyes open; they sit up, talk, and are glad
    st(list, S.R09.tIn, () => ({ hide: true }));
    st(list, S.R10.tIn, (t) => {
      const tremble = pulse(t, l('R10_morning:7').t0, l('R10_morning:7').t1, 0.3, 0.3), open = t > at('R10_morning:7', 0, 0.62), up = ease.io(clamp((t - l('R11_family:1').t0) / 1.2)), sp = speak(t, who, 'tired');
      const glad = t > l('R11_family:5').t0, hp = glad ? pulse(t, at('R11_family:8', 0, 0.1 + (sd > 0 ? 0.08 : 0)), at('R11_family:8', 0, 0.5), 0.12, 0.2) : 0;
      return { p: [lie[0], lie[1] + 0.25 * hp, lie[2]], yaw: lerp(sd < 0 ? 80 : -80, sd < 0 ? 62 : 72, up), face: !open ? 'sleep' : glad ? 'happy' : sp.face, open: sp.open, pose: { lie: 1 - up, wing: 0.12 * tremble * Math.abs(Math.sin(t * 30)) + (glad ? 0.3 * Math.abs(Math.sin(t * 6)) : 0), headPitch: -18 * up, tail: 6 * Math.sin(t * 3) * up } };
    });
  }
  // R11: the chicks fly in from the pine and land by their parents
  const LAND_C = [[PAVILION[0] - 2.1, PH + 0.02, PAVILION[1] + 3.1], [PAVILION[0] - 0.65, PH + 0.02, PAVILION[1] + 3.45], [PAVILION[0] + 0.7, PH + 0.02, PAVILION[1] + 3.2]];
  CH.forEach((list, i) => { const t0 = l('R11_family:5').t0 + i * 0.25, f = flier([[PAVILION[0] - 12 + i, 6, PAVILION[1] + 9], [PAVILION[0] - 5, 3.5, PAVILION[1] + 6], LAND_C[i]], t0, l('R11_family:5').t1 + 0.4 + i * 0.2);
    st(list, t0, (t) => { const fl = f(t), sp = speak(t, 'chick', 'happy'); if (fl.mv) return { p: fl.p, yaw: fl.yaw, face: 'chirp', pose: flyPose(t + i, { flap: 50 * Math.sin(t * 22 + i) }) };
      const hp = 0.12 * Math.abs(Math.sin(t * 6 + i)) * (t < l('R11_family:7').t1 ? 1 : 0.5); return { p: [LAND_C[i][0], LAND_C[i][1] + hp, LAND_C[i][2]], yaw: [150, 180, -150][i], face: sp.open ? 'chirp' : 'happy', open: sp.open, pose: { wing: 0.3 * Math.abs(Math.sin(t * 8 + i)), headPitch: -14 } }; }); });

  // ---- the serpent ----------------------------------------------------------------------------------------------------------------
  const TR = world.TRUNK_R, helix = (r, y0, y1, a0, turns, n, dir = 1) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n, a = a0 + dir * turns * TAU * k; return [PINE[0] + Math.cos(a) * r, y0 + (y1 - y0) * k, PINE[1] + Math.sin(a) * r, Math.cos(a), 0, Math.sin(a)]; });
  const UPH = helix(TR + 0.04, 0.2, 5.0, Math.PI * 1.1, 1.35, 44), DOWNH = helix(TR + 0.36, 5.0, 0.2, Math.PI * 1.1 + 1.35 * TAU + 0.5, 1.1, 36);
  const SN_PATH = [[PINE[0] - 9, 0, PINE[1] - 5], [PINE[0] - 5, 0, PINE[1] - 3.2], [PINE[0] - 1.6, 0, PINE[1] - 1.2], ...UPH, ...DOWNH, [PINE[0] - 3, 0, PINE[1] - 3.4], [PINE[0] - 8, 0, PINE[1] - 6], [PINE[0] - 14, 0, PINE[1] - 9]];
  const snP = path(SN_PATH), dTop = path(SN_PATH.slice(0, 3 + UPH.length)).len - 0.05;
  const sn2 = [...Array.from({ length: 28 }, (_, i) => { const a = i / 27 * TAU * 1.25, r = 0.75 - 0.35 * i / 27; return [LI[0] + Math.cos(a) * r, 0.06, LI[2] + Math.sin(a) * r]; }).reverse(), [DOOR[0] + 0.6, 0.06, DOOR[2] - 0.6], [DOOR[0] + 0.8, 0.04, DOOR[2] + 1.0], [DOOR[0] + 4, 0, DOOR[2] + 2.5], [DOOR[0] + 8, 0, DOOR[2] - 1], [DOOR[0] + 12, 0, DOOR[2] - 6]];
  const sn2P = path(sn2), dCoil = path(sn2.slice(0, 28)).len;
  serpent.setPath(SN_PATH);
  const D_SN = track([[S.R02.tIn + 1.4, 3.0], [l('R02_pine:4').t0, 10.5, 'out'], [l('R02_pine:8').t1, dTop - 0.4], [tHit, dTop], [tFlee, dTop + 0.1], [tFlee + 3.2, snP.len, 'in']], 'io');
  const D_SN2 = track([[tTurn, dCoil], [tTurn + 1.0, dCoil + 0.3], [l('R09_dawn:6').t1 + 0.6, sn2P.len, 'in']], 'io');
  let snMode = 0;
  const serpentAt = (t) => {
    if (t > S.R02.tIn + 1.3 && t < tFlee + 3.3) return { mode: 1, d: D_SN(t), lift: 0.25 * pulse(t, tHit, tHit + 0.8, 0.1, 0.5) + 0.12 * pulse(t, l('R02_pine:6').t0, l('R02_pine:6').t1, 0.4, 0.4), tongue: Math.sin(t * 3) > 0.6 };
    if (t > tTurn && t < l('R09_dawn:6').t1 + 0.7) return { mode: 2, d: D_SN2(t), lift: 0.3 * pulse(t, tTurn, tTurn + 1.0, 0.2, 0.5), tongue: Math.sin(t * 3.4) > 0.4 };
    return { mode: 0 };
  };

  // ---- props -----------------------------------------------------------------------------------------------------------------------
  const hitA = Math.PI * 1.1 + 1.35 * TAU + 0.55, HIT = [PINE[0] + Math.cos(hitA) * TR, 4.55, PINE[1] + Math.sin(hitA) * TR];
  const FROM = add(SP, [0.1, 2.2, -0.2]);
  const arrowAt = (t) => { if (t < tRel) return null; const k = clamp((t - tRel) / (tHit - tRel)); return { p: mix3(FROM, HIT, k), dir: [HIT[0] - FROM[0], HIT[1] - FROM[1], HIT[2] - FROM[2]], wob: t > tHit ? quiver(t, tHit, 5, 6, 4) : 0 }; };

  // ---- one moment ------------------------------------------------------------------------------------------------------------------
  const pick = (list, t) => { let fn = list[0][1]; for (const [t0, f] of list) { if (t0 <= t) fn = f; else break; } return fn(t); };
  for (const list of [SCH, LADYS, MOM, DAD, ...CH, ...FR]) list.sort((a, b) => a[0] - b[0]);
  const schAt = (t) => pick(SCH, t), ladyAt = (t) => pick(LADYS, t);
  const putBird = (b, s) => {
    b.group.visible = !s.hide; if (s.hide) return;
    const p = s.at ? s.at() : s.p; b.group.position.set(p[0], p[1] + (s.dy ?? 0), p[2]); b.group.rotation.y = rad(s.yaw ?? 0);
    b.setFace(s.face || 'calm', !!s.open); b.pose(s.pose || {});
  };
  const putPerson = (P, s) => {
    P.group.visible = !s.hide; if (s.hide) return;
    P.group.position.set(s.p[0], s.p[1], s.p[2]); P.group.rotation.y = rad(s.yaw ?? 0);
    P.setFace(s.face || P.faces[0], !!s.open); P.pose(s.pose || {});
    if (P.tail) P.tail.visible = !!s.tail;
  };
  const _q = new THREE.Vector3();
  const NIGHT_ON = [S.R05.tIn + 0.35, at('R09_dawn:7', 0, 0.2) + 3.2];   // the moon card is hidden while it lies folded on the ground
  const update = (t) => {
    applyLight(t);
    const nightOn = t > NIGHT_ON[0] && t < NIGHT_ON[1]; for (const h of stage.sets.night) h.group.visible = nightOn;
    putPerson(sch, schAt(t)); putPerson(lady, ladyAt(t));
    putBird(mom, pick(MOM, t)); putBird(dad, pick(DAD, t));
    chicks.forEach((c, i) => putBird(c, pick(CH[i], t))); friends.forEach((f, i) => putBird(f, pick(FR[i], t)));
    const sn = serpentAt(t);
    serpent.group.visible = sn.mode > 0;
    if (sn.mode) { if (snMode !== sn.mode) { serpent.setPath(sn.mode === 1 ? SN_PATH : sn2); snMode = sn.mode; } serpent.place(sn.d, { lift: sn.lift, tongue: sn.tongue, wave: 1, t }); }
    bow.visible = t > tBow && t < at('R03_arrow:3', 0, 0.5);
    bow.userData.string.position.z = 0.12 + 0.5 * (t > tDraw && t < tRel ? ease.io(clamp((t - tDraw) / 1.6)) : 0);
    const a = arrowAt(t); arrow.visible = !!a && t < S.R10.tIn;
    if (a) { arrow.position.set(...a.p); _q.set(a.p[0] + a.dir[0], a.p[1] + a.dir[1], a.p[2] + a.dir[2]); arrow.lookAt(_q); arrow.rotateX(rad(a.wob)); }
    bowl.visible = t > at('R10_morning:6', 0, 0.25) && t < l('R11_family:4').t1;
    if (bowl.visible) bowl.position.set(B_MOM[0] + 0.7, PH + 0.01, B_MOM[2] + 0.75);
    // the bell swings after each strike
    let sw = 0; for (const ts of STR) sw += quiver(t, ts, 5.5, 0.9, 0.8);
    world.bell.rotation.x = rad(-sw);
  };
  const shake = (t) => { let y = 0; for (const ts of STR) y += quiver(t, ts, 0.06, 7, 7); y += quiver(t, tHit, 0.03, 8, 9); return y ? [0, y, 0] : null; };

  // ---- the lens ----------------------------------------------------------------------------------------------------------------
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const sAt = (dy = 1.8, dx = 0, w = 0.6) => (t) => { const o = [0, 0, 0]; for (let i = 0; i < 4; i++) { const p = schAt(t - w * i / 3).p || SP; o[0] += p[0] / 4; o[1] += p[1] / 4; o[2] += p[2] / 4; } return up(o, dy, dx); };
  const bAt = (list, dy = 0.4) => (t) => { const s = pick(list, t); const p = s.at ? s.at() : s.p || NEST; return up(p, dy); };
  const NM = up(NEST, 0.45);
  const base = { band: 0.36, ramp: 0.3, blur: 15, exposure: 0.84, near: 1 };
  const shots = [
    { name: 'wide: the spring road', t: 0, move: 0, at: [-17, 1.6, 6.5], yaw: -6, pitch: 40, dist: 42, drift: { dist: -0.3, yaw: 0.12 } },
    { name: 'the scholar on his way', t: l('R01_path:1').t0 - 1.2, move: 2.6, at: sAt(1.9, 0.4), yaw: 50, pitch: 26, dist: 15, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'wildflowers by the road', t: l('R01_path:2').t0, move: 2.2, at: sAt(1.2, 1.8), yaw: 30, pitch: 32, dist: 11, band: 0.42, drift: { dist: -0.05, yaw: -0.3 } },
    { name: 'deeper into the hills', t: l('R01_path:3').t0, move: 2.2, at: sAt(2.0, 2.5), yaw: 38, pitch: 30, dist: 20, band: 0.42, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'a cry', t: l('R01_path:5').t0 - 0.2, move: 1.8, at: sAt(2.1, 0.2, 0.2), yaw: 24, pitch: 18, dist: 9.5, band: 0.46, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'wide: the pine rises', t: S.R02.tIn + 0.2, move: 2.6, at: [PINE[0] + 2.6, 4.6, PINE[1] + 3], yaw: 6, pitch: 26, dist: 30, band: 0.4, drift: { dist: -0.25, yaw: 0.15 } },
    { name: 'the mother on the nest', t: l('R02_pine:2').t0 - 0.4, move: 2.0, at: NM, yaw: 14, pitch: 14, dist: 8.5, band: 0.46, drift: { dist: -0.05, yaw: 0.25 } },
    { name: 'the serpent climbs', t: l('R02_pine:4').t0 - 0.2, move: 2.0, at: [PINE[0] + 0.8, 3.9, PINE[1] + 0.4], yaw: -10, pitch: 12, dist: 20, band: 0.46, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'the father circles', t: l('R02_pine:5').t0, move: 2.0, at: up(NEST, 1.0, -0.6), yaw: 8, pitch: 18, dist: 14, band: 0.46, drift: { dist: -0.08, yaw: -0.2 } },
    { name: 'no!', t: l('R02_pine:6').t0 - 2.0, move: 1.6, at: up(SP, 2.6, 0.1), yaw: -32, pitch: 12, dist: 9, band: 0.46, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the bow', t: l('R02_pine:7').t0, move: 2.0, at: mix3(up(SP, 2.6), [PINE[0], 4.0, PINE[1]], 0.45), yaw: 14, pitch: 14, dist: 15, band: 0.46, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'the arrow strikes', t: S.R03.tIn - 0.4, move: 1.4, at: up(HIT, -0.2, 0.6), yaw: 10, pitch: 10, dist: 10, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'it flees', t: l('R03_arrow:2').t0 - 0.2, move: 1.8, at: [PINE[0] - 2.5, 1.8, PINE[1] - 0.5], yaw: -6, pitch: 24, dist: 16, band: 0.46, drift: { dist: -0.06, yaw: -0.2 } },
    { name: 'a long sigh', t: l('R03_arrow:3').t0, move: 1.8, at: up(SP, 2.4), yaw: -24, pitch: 16, dist: 9.5, band: 0.46, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the pair land and thank him', t: l('R03_arrow:4').t0 - 0.2, move: 2.0, at: mix3(up(SP, 1.9), up(M_LAND, 0.7), 0.5), yaw: -14, pitch: 18, dist: 12, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'he looks up at the nest', t: S.R04.tIn + 0.2, move: 2.4, at: mix3(up(SP, 2.6), NM, 0.55), yaw: -18, pitch: 12, dist: 15, band: 0.46, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'the chicks pop up', t: l('R04_nest:2').t0 - 0.5, move: 1.8, at: NM, yaw: 10, pitch: 12, dist: 6.6, band: 0.5, drift: { dist: -0.04, yaw: 0.25 } },
    { name: 'the scholar smiles', t: l('R04_nest:6').t0 - 0.3, move: 1.8, at: up(SP, 2.6), yaw: -30, pitch: 10, dist: 8.5, band: 0.46, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'wide: on down the road', t: l('R04_nest:7').t0, move: 2.6, at: [-3.2, 3.2, 2.6], yaw: 2, pitch: 26, dist: 26, band: 0.4, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'dusk on the road', t: S.R05.tIn + 0.3, move: 2.8, at: sAt(1.8, 1.4, 0.8), yaw: 10, pitch: 30, dist: 18, band: 0.42, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'a little afraid', t: l('R05_night:2').t0 + 0.4, move: 2.2, at: sAt(2.0, 0.2, 0.5), yaw: 26, pitch: 18, dist: 10.5, band: 0.46, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'a light!', t: at('R05_night:3', 0, 0.45), move: 2.2, at: mix3(up([8.4, 0, 4.6], 2.2), up([HOUSE[0], 0, HOUSE[1]], 3), 0.3), yaw: -24, pitch: 18, dist: 15, band: 0.44, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'the lady at the door', t: l('R05_night:5').t0 - 0.3, move: 2.0, at: mix3(up(SH, 1.9), up(LADY_OUT, 1.9), 0.5), yaw: 6, pitch: 14, dist: 11.5, band: 0.46, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'asleep in the warm room', t: l('R05_night:8').t0 + 0.4, move: 2.2, at: up(SI, 1.5, 0.6, 0.8), yaw: 4, pitch: 12, dist: 11, band: 0.46, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'midnight: he wakes', t: S.R06.tIn + 0.2, move: 2.0, at: up(SI, 1.6, 0.4, 0.6), yaw: 2, pitch: 11, dist: 10, band: 0.46, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'the lady and her tail', t: l('R06_house:3').t0 - 0.3, move: 1.8, at: mix3(up(LI, 1.2), up(SI, 1.2), 0.3), yaw: 6, pitch: 12, dist: 10.5, band: 0.48, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'her bargain', t: l('R06_house:4').t0, move: 1.8, at: up(LI, 2.2, -0.2), yaw: -4, pitch: 9, dist: 9.5, band: 0.48, drift: { dist: -0.04, yaw: -0.1 } },
    { name: 'he pleads', t: l('R06_house:6').t0 - 0.2, move: 1.8, at: up(SI, 1.7, 0.3), yaw: 6, pitch: 9, dist: 9, band: 0.48, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'the bell, three times', t: l('R06_house:7').t0 - 0.2, move: 2.0, at: mix3(up(LI, 2.0), up(EAVE, 1.0), 0.18), yaw: 4, pitch: 11, dist: 12, band: 0.46, drift: { dist: -0.04, yaw: -0.1 } },
    { name: 'who would ring it?', t: l('R06_house:8').t0, move: 1.8, at: up(LI, 2.2), yaw: -6, pitch: 9, dist: 9.5, band: 0.48, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'he trembles', t: l('R06_house:9').t0 - 0.2, move: 2.0, at: up(SI, 1.6, 0.3), yaw: 10, pitch: 10, dist: 9.5, band: 0.48, drift: { dist: 0.06, yaw: 0.1 } },
    { name: 'night: the pine and the moon', t: S.R07.tIn + 0.2, move: 2.8, at: [PINE[0] + 3.2, 6.4, PINE[1] - 0.5], yaw: 4, pitch: 20, dist: 26, band: 0.42, drift: { dist: -0.15, yaw: 0.1 } },
    { name: 'the nest at night', t: l('R07_moon:3').t0 - 0.6, move: 2.0, at: NM, yaw: 8, pitch: 12, dist: 7.6, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'up into the night', t: tUp7 - 0.2, move: 1.8, at: bAt(MOM, 0.6), yaw: 6, pitch: 14, dist: 15, band: 0.46, drift: { dist: 0, yaw: 0.1 } },
    { name: 'the moon lights the way', t: l('R07_moon:9').t0, move: 2.4, at: [-3, 10.5, -11.5], yaw: 0, pitch: 8, dist: 22, band: 0.48, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'for the temple', t: l('R07_moon:10').t0, move: 1.8, at: bAt(MOM, 0.6), yaw: 16, pitch: 16, dist: 16, band: 0.46, drift: { dist: 0, yaw: 0.1 } },
    { name: 'wide: the temple at night', t: S.R08.tIn + 0.1, move: 2.6, at: [PAVILION[0], 3.4, PAVILION[1] + 2], yaw: 4, pitch: 22, dist: 30, band: 0.42, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'the great bell', t: l('R08_bell:1').t0 + 0.2, move: 2.2, at: up(BELL, 0.2, 0, 1.0), yaw: 8, pitch: 8, dist: 14, band: 0.46, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'we must ring it', t: l('R08_bell:2').t0, move: 2.0, at: up(HOV_D, 0.3, -0.6, 0.4), yaw: 10, pitch: 10, dist: 9.5, band: 0.48, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'the strikes', t: l('R08_bell:5').t0 - 0.2, move: 1.8, at: up(BELL, -0.4, 0, 1.8), yaw: 6, pitch: 12, dist: 12, band: 0.46, drift: { dist: -0.06, yaw: 0.06 } },
    { name: 'asleep under the bell', t: at('R08_bell:10', 0, 0.2), move: 2.4, at: up(mix3(B_MOM, B_DAD, 0.5), 1.5), yaw: 4, pitch: 15, dist: 12, band: 0.48, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'dawn: the room', t: S.R09.tIn + 0.2, move: 2.4, at: mix3(up(SI, 1.5), up(LI, 1.5), 0.4), yaw: 4, pitch: 11, dist: 11.5, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'she hears it', t: l('R09_dawn:3').t0 - 0.2, move: 1.8, at: up(LI, 2.2), yaw: -2, pitch: 9, dist: 9.5, band: 0.48, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'she turns serpent', t: l('R09_dawn:6').t0 - 0.2, move: 2.0, at: [DOOR[0] + 1.6, 1.0, DOOR[2] + 0.4], yaw: 8, pitch: 20, dist: 14, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'morning at the window', t: l('R09_dawn:7').t0, move: 2.2, at: mix3(up(SI, 1.6), [DOOR[0], 2.2, DOOR[2]], 0.4), yaw: 2, pitch: 12, dist: 13, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'I must go', t: l('R09_dawn:8').t0 - 0.2, move: 1.6, at: up(SI, 1.8, 0.3), yaw: 6, pitch: 10, dist: 9, band: 0.48, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'wide: up the road to the temple', t: S.R10.tIn + 0.2, move: 2.4, at: sAt(1.8, 0, 1.2), yaw: 12, pitch: 34, dist: 26, band: 0.44, drift: { dist: 0, yaw: 0.1 } },
    { name: 'under the bell', t: l('R10_morning:3').t0 - 0.2, move: 2.0, at: up(mix3(B_MOM, B_DAD, 0.5), 0.7), yaw: 10, pitch: 22, dist: 10, band: 0.48, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'it was you', t: l('R10_morning:4').t0, move: 2.0, at: up(S_KNEEL, 2.4, -0.4), yaw: -16, pitch: 14, dist: 10.5, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'water', t: l('R10_morning:6').t0 - 0.2, move: 2.0, at: mix3(up(S_KNEEL, 1.6), up(mix3(B_MOM, B_DAD, 0.5), 0.5), 0.5), yaw: -6, pitch: 20, dist: 9.5, band: 0.48, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'they wake', t: l('R11_family:1').t0 - 0.2, move: 2.0, at: mix3(up(S_KNEEL, 1.8), up(mix3(B_MOM, B_DAD, 0.5), 0.6), 0.45), yaw: -8, pitch: 16, dist: 9, band: 0.48, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'the chicks fly in', t: l('R11_family:5').t0 - 0.2, move: 2.0, at: up(mix3(B_MOM, B_DAD, 0.5), 1.2, 0.2, 0.6), yaw: -4, pitch: 18, dist: 13, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'the family together', t: l('R11_family:7').t0 - 0.2, move: 2.0, at: mix3(up(S_KNEEL, 1.8), up(mix3(B_MOM, B_DAD, 0.5), 0.6), 0.4), yaw: -4, pitch: 16, dist: 10.5, band: 0.48, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'wide: the temple in the morning', t: l('R11_family:8').t1 + 0.4, move: 3.2, at: [PAVILION[0], 3.0, PAVILION[1] + 2], yaw: 4, pitch: 30, dist: 32, band: 0.42, drift: { dist: 0.25, yaw: -0.1 } },
  ];

  // ---- the sound ---------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -4, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, S.R05.tIn + 2, { gain_db: -6, fadeIn: 2.0, fadeOut: 3.0 });
  D.loop('amb.birds_day', l('R09_dawn:7').t0, END - 0.4, { gain_db: -7, fadeIn: 3.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, l('R01_path:5').t0, { gain_db: -5, fadeIn: 1.5, fadeOut: 1.6 });
  D.loop('music.wolf', l('R02_pine:4').t0 - 0.5, tHit + 0.4, { gain_db: -7, fadeIn: 1.8, fadeOut: 0.6 });
  D.loop('music.home', l('R03_arrow:4').t0, S.R05.tIn + 1.0, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.wolf', l('R06_house:3').t0, l('R06_house:10').t1, { gain_db: -8, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.build', l('R07_moon:5').t0, l('R08_bell:5').t0, { gain_db: -6, fadeIn: 1.8, fadeOut: 1.6 });
  D.loop('music.home', l('R10_morning:7').t0, END - 0.6, { gain_db: -5, fadeIn: 2.4, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(S.R02.tIn + 0.2, 3); flaps(at('R05_night:3', 0, 0.62), 2); flaps(S.R05.tIn + 0.4, 1, 'paper.flap_up', -6); flaps(S.R07.tOut + 0.2, 3); flaps(at('R09_dawn:7', 0, 0.2), 1, 'paper.fold_down', -6);
  for (let k = 0; k < 7; k++) D.sound('foot.pig.grass', 0.9 + k * 1.2, { gain_db: -6 });
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', l('R01_path:3').t0 + k * 1.1, { gain_db: -6 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -5 }); D.sound('spk.bird_robin', l('R01_path:4').t0 + 1.4, { gain_db: -4 }); D.sound('spk.bird_finch', l('R01_path:4').t0 + 2.6, { gain_db: -3 });
  D.sound('tn.rustle', l('R02_pine:4').t0 + 0.6, { gain_db: -3 }); D.sound('rp.slide', l('R02_pine:4').t0 + 2.4, { gain_db: -7, rate: 0.8 });
  D.sound('sm.paper_rustle', tBow, { gain_db: -2 });
  D.sound('rp.slide', tRel, { gain_db: -2, rate: 1.4 }); D.sound('wolf.flop', tHit, { gain_db: 0 });
  D.sound('sm.scurry', tFlee + 0.2, { gain_db: -3 }); D.sound('tn.rustle', tFlee + 1.8, { gain_db: -4 });
  D.sound('paper.pat', tLand1, { gain_db: -2 });
  D.sound('ui.pop', tPop, { gain_db: -3 }); D.sound('ui.pop', tPop + 0.14, { gain_db: -5 }); D.sound('ui.pop', tPop + 0.28, { gain_db: -6 });
  D.sound('spk.bird_finch', l('R04_nest:3').t0 + 1.6, { gain_db: -2 }); D.sound('spk.bird_robin', l('R04_nest:3').t0 + 2.8, { gain_db: -4 });
  D.sound('amb.gust', l('R05_night:2').t0 + 0.2, { gain_db: -2 }); D.sound('tn.rustle', l('R05_night:2').t0 + 2.4, { gain_db: -2 });
  D.sound('house.brick_hold', tTail, { gain_db: -6 });
  D.sound('spk.bird_finch', l('R07_moon:6').t1 + 0.1, { gain_db: -3 });
  D.sound('amb.gust', tUp7, { gain_db: -4 });
  STR.forEach((ts) => { D.sound('build.brick', ts - 0.02, { gain_db: -4 }); });
  D.sound('rp.slide', tTurn + 0.6, { gain_db: -4, rate: 0.8 }); D.sound('sm.scurry', tTurn + 1.4, { gain_db: -5 });
  for (let k = 0; k < 9; k++) D.sound('foot.pig.grass', S.R10.tIn + 0.4 + k * 0.62, { gain_db: -4 });
  D.sound('spk.bird_robin', l('R11_family:5').t0 + 0.4, { gain_db: -2 }); D.sound('spk.bird_finch', l('R11_family:5').t0 + 1.2, { gain_db: -3 });

  const _h = new THREE.Vector3();
  const PERS = [[0, 0.55, 0.2], [-0.32, 0.6, 0.2], [0.32, 0.6, 0.2], [0, 0.3, 0.3]], BIRD = [[0, 0.22, 0.13], [-0.1, 0.24, 0.13], [0.1, 0.24, 0.13], [0, 0.12, 0.2]];
  const speakerPoint = (who) => {
    const P = who === 'sch' ? sch : who === 'snake' ? lady : null;
    if (P) return PERS.map((q) => v3(P.headPoint(q[0], q[1], q[2], _h)));
    const B = who === 'mom' ? mom : who === 'dad' ? dad : chicks[1];
    return BIRD.map((q) => v3(B.headPoint(q[0], q[1], q[2], _h)));
  };
  const speakerGroup = (who) => (who === 'sch' ? sch.group : who === 'snake' ? lady.group : who === 'mom' ? mom.group : who === 'dad' ? dad.group : chicks[1].group);
  return { update, shots, base, shake, speakerPoint, speakerGroup, schAt, spots: { SP, NEST, SI, LI, DOOR, BELL, B_MOM, B_DAD, S_KNEEL, M_LAND, HIT } };
}
