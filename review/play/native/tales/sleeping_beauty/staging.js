// 잠자는 숲속의 공주 / staging: who stands where, what they do, which set stands, where the lens looks and what sounds
// play, as pure functions of the tale time (every time comes from the timeline, so a re-timed line moves its action).
//   R01-R05  the hall: the baby in the cradle; the feast table and its plates; the eighth fairy; six gifts; the curse
//   R06-R07  upstairs: the princess climbs to the tower room; the wheel; the prick; laid on the bed (the bedroom)
//   R08      the bedroom: the youngest fairy puts the castle to sleep; outside: the briar rises over the castle
//   R09      outside, a hundred years on: the grandpa and the prince; the briar opens for him
//   R10      the kitchen: everyone asleep; the prince tiptoes through
//   R11      the bedroom: she wakes; the hall: the wedding with eight fairies and eight plates
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { HALL, UP, OUT } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.4,
  leads: { R06_tower: 3.6, R09_hundred: 3.4, R10_palace: 3.6, R11_awake: 3.6 },
  pads: { 'R08_everyone:4': { post: 1.6 }, 'R09_hundred:5': { post: 0.8 }, 'R11_awake:5': { post: 1.4 }, 'R07_prick:5': { post: 0.6 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, cast, world }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const P = world.props, hx = HALL[0], ux = UP[0], ox = OUT[0], CZ = world.CZ;
  const S = Object.fromEntries(tl.scenes.map((s) => [s.key.slice(0, 3), s]));     // S.R01 ...

  // ---- which set stands when (one folds, the camera cuts, the next rises) --------------------------------------------------
  const tOut8 = at('R08_everyone:5', 0, -1.4), tHall11 = at('R11_awake:6', 0, -2.2);
  const SETS = [[0, 'hall'], [S.R06.tIn, 'upstairs'], [tOut8, 'outside'], [S.R10.tIn, 'hall'], [S.R11.tIn, 'upstairs'], [tHall11, 'hall']];
  const setAt = steps(SETS.map(([t, s]) => [t, s]));
  SETS.forEach(([t, s], i) => { if (i) stage.wave(SETS[i - 1][1], t - 0.05, false, { spread: 0.3 }); stage.wave(s, t + (i ? 0.25 : 0.3), true); });
  // the briar: the inner ring rises with "높이높이", the near ring with "더욱 빽빽", the far ring with it
  const tBriar = at('R08_everyone:5', 0.35), tThick = at('R09_hundred:2', 0.3);
  stage.wave('briar2', tBriar, true, { spread: 1.6 }); stage.wave('briar1', tBriar + 1.4, true, { spread: 1.4 });
  stage.wave('briar3', tThick, true, { spread: 1.2 });
  for (const n of ['briar1', 'briar2', 'briar3']) stage.wave(n, S.R10.tIn - 0.05, false, { spread: 0.3 });
  for (const g of P.gate) { g.spring.t0 = tBriar + 1.6; g.spring.t1 = S.R10.tIn; }
  const tOpen = at('R09_hundred:6', 0, 0.6);
  const gateOpen = track([[tOpen, 0], [tOpen + 2.4, 1, 'io2']]);

  // ---- props on their springs ------------------------------------------------------------------------------------------------
  P.cradle.spring.t0 = 1.2; P.cradle.spring.t1 = S.R06.tIn;
  P.plates.forEach((p, i) => { if (i < 7) { p.spring.t0 = at('R02_plates:2', 0.55, i * 0.32); p.spring.t1 = S.R06.tIn; } });
  const tEight = at('R11_awake:7', 's0', 6.4);                               // "접시도 여덟 개!"
  P.plates.forEach((p, i) => { p.spring2 = i < 7 ? tHall11 + 0.6 + i * 0.12 : tEight; });
  P.wheel.spring.t0 = S.R06.tIn + 1.4; P.wheel.spring.t1 = tOut8;
  P.candle.spring.t0 = S.R06.tIn + 1.6; P.candle.spring.t1 = 1e9;
  const tSnuff = at('R08_everyone:4', 0, 1.0);

  // ---- where everyone is: steps of spots [t, x, z, yaw, { walk: seconds, y }]; a walk eases from the last spot -------
  const TX = (i) => P.plates[i].x, ZB = -5.3;
  const BL = {};
  const spots = (name, keys) => { BL[name] = keys.slice().sort((a, b) => a[0] - b[0]); };
  const OFF = [-999, 0, 0];
  const cr = P.cradle.at, arc = (a) => [cr[0] + 2.7 * Math.sin(rad(a)), cr[2] + 1.9 * Math.cos(rad(a))], face = (x, z, tx, tz) => deg(Math.atan2(tx - x, tz - z));
  const FA = { fred: -140, forange: -95, fyellow: -50, fgreen: 50, fblue: 95, fpurple: 140 };
  const COL = ['fred', 'forange', 'fyellow', 'fgreen', 'fblue', 'fpurple'];
  const bedX = P.bed.x, bedZ = P.bed.z;
  // the king and the queen
  spots('king', [[0, ...OFF], [1.7, hx + 3.2, 0.2, 35], [S.R02.tIn, ...OFF], [S.R03.tIn, hx - 1.0, 0.6, 50], [S.R04.tIn, hx + 10.6, -0.8, -30], [S.R05.tIn, hx + 8.6, 0.6, -60],
    [S.R06.tIn, ...OFF], [at('R07_prick:7', 0, -0.4), ux - 16.5, 2.4, 90], [at('R07_prick:7', 0, 0.0), ux - 10.6, 1.6, 50, { walk: 1.6 }], [at('R07_prick:8', 0, -0.6), bedX - 0.9, bedZ - 2.1, 10], [tOut8, ...OFF],
    [S.R11.tIn, ...OFF], [tHall11, hx + 8.8, -3.2, -15], [at('R11_awake:7', 0, -0.2), hx + 9.4, -1.2, -40]]);
  spots('queen', [[0, ...OFF], [1.9, hx + 8.0, 0.2, -35], [at('R01_baby:6', 0, -0.9), cr[0] + 1.35, cr[2] + 0.75, -40, { walk: 1.3 }], [S.R02.tIn, ...OFF], [S.R03.tIn, hx - 2.6, 0.9, 50], [S.R04.tIn, hx + 12.0, -0.6, -30], [S.R05.tIn, hx + 10.0, 0.5, -60],
    [S.R06.tIn, ...OFF], [at('R07_prick:7', 0, -0.4), ux - 17.8, 2.6, 90], [at('R07_prick:7', 0, 0.15), ux - 11.9, 1.9, 50, { walk: 1.6 }], [at('R07_prick:8', 0, -0.6), bedX + 0.7, bedZ - 2.1, -10], [tOut8, ...OFF],
    [S.R11.tIn, ...OFF], [tHall11, hx + 10.4, -3.2, -15], [at('R11_awake:7', 0, -0.2), hx + 10.8, -1.0, -40]]);
  // the six fairies with colours, the youngest and the old fairy
  // R04: the six stand in a row behind the cradle; each comes forward to it for her blessing, then steps back
  COL.forEach((n, i) => {
    const rx = cr[0] + (i - 2.5) * 1.3, rz = cr[2] - 2.4, sd = i < 3 ? -1 : 1, fx = cr[0] + sd * 1.75, fz = cr[2] + 0.9;
    const bl = L(`R04_gifts:${i + 3}`);
    spots(n, [[0, ...OFF], [S.R02.tIn, TX(i + 1), ZB, 0], [S.R04.tIn, rx, rz, 0], [bl.t0 - 1.25, fx, fz, -sd * 40, { walk: 1.0 }], [bl.t1 + 0.35, rx, rz, 0, { walk: 1.0 }],
      [S.R05.tIn, ...OFF], [tHall11, ...OFF], [at('R11_awake:7', 0, -0.3), TX(i + 1), ZB, 0]]);
  });
  spots('young', [[0, ...OFF], [S.R02.tIn, TX(0), ZB, 0], [at('R03_forgotten:6', 0, 0.3), hx - 11.6, -1.7, 30, { walk: 2.6 }], [S.R04.tIn, ...OFF],
    [S.R05.tIn, hx - 11.6, -1.7, 30], [at('R05_hundred_sleep:4', 0, 0.2), hx - 7.5, 0.2, 80, { walk: 2.4 }],
    [S.R06.tIn, ...OFF], [S.R08.tIn, ux + 2.6, 0.6, 40], [tOut8, ...OFF], [tHall11, ...OFF], [at('R11_awake:7', 0, -0.3), TX(0), ZB, 0]]);
  spots('old', [[0, ...OFF], [at('R02_plates:4', 0, 0.2), hx + 14.2, 0.8, -90], [at('R02_plates:4', 0, 1.0), TX(7), ZB, 0, { walk: 3.4 }],
    [S.R03.tIn, hx + 3.9, -1.2, -70], [S.R04.tIn, ...OFF], [S.R05.tIn, hx + 2.6, 0.8, 70], [S.R06.tIn, ...OFF],
    [at('R11_awake:8', 0, -0.6), hx + 14.2, 0.8, -90], [at('R11_awake:8', 0, -0.2), TX(7), ZB, 0, { walk: 3.6 }]]);   // the eighth fairy takes the eighth plate
  // the princess, the granny, the prince, the grandpa, the cooks
  const PLAT = 1.22;
  spots('princess', [[0, ...OFF], [S.R06.tIn, ux - 15.0, 2.2, 90], [at('R06_tower:2', 0, -0.4), ux - 13.6, -1.0, 90, { walk: 2.0 }],
    [at('R06_tower:3', 0, 0.2), ux - 9.4, -1.6, 90, { walk: 3.0, climb: true }], [at('R06_tower:4', 0, 0), ux - 7.6, -2.4, 70, { walk: 1.8, y: PLAT }],
    [at('R07_prick:8', 0, -0.6), bedX + 1.6, bedZ, 90, { y: 0.72, lie: 1 }], [tOut8, ...OFF], [S.R11.tIn, bedX + 1.6, bedZ, 90, { y: 0.72, lie: 1 }],
    [tHall11, hx + 3.2, 1.0, 10], [at('R11_awake:7', 0, -0.3), hx - 4.6, -0.6, 10]]);
  spots('granny', [[0, ...OFF], [S.R06.tIn, ux - 4.3, -3.2, -70, { y: PLAT }], [tOut8, ...OFF]]);
  spots('prince', [[0, ...OFF], [S.R09.tIn, ox + 3.2, 9.2, -60], [at('R09_hundred:6', 0, 0.8), ox + 0.2, 6.2, 180, { walk: 2.2 }], [at('R09_hundred:7', 0, 0.6), ox, 1.6, 180, { walk: 3.0 }],
    [S.R10.tIn, hx + 16.8, 3.0, 110], [at('R10_palace:3', 0, 0), hx + 19.4, 2.0, 100, { walk: 2.6 }], [at('R10_palace:6', 0, 0.3), hx + 27.0, 1.0, 80, { walk: 4.0 }],
    [S.R11.tIn, bedX + 3.6, bedZ + 1.6, -60, { kneel: 1 }], [tHall11, hx + 4.6, 1.0, -10], [at('R11_awake:7', 0, -0.3), hx - 3.2, -0.6, -10]]);
  spots('grandpa', [[0, ...OFF], [S.R09.tIn, ox - 2.4, 9.4, 60], [S.R10.tIn, ...OFF]]);
  spots('cook', [[0, ...OFF], [S.R10.tIn, hx + 25.2, -3.4, -20], [S.R11.tIn, ...OFF], [tHall11, hx + 13.4, 2.0, -50], [at('R11_awake:7', 0, -0.3), ...OFF]]);
  spots('kid', [[0, ...OFF], [S.R10.tIn, hx + 23.8, -2.4, -10], [S.R11.tIn, ...OFF], [tHall11, hx + 12.2, 2.6, -40], [at('R11_awake:7', 0, -0.3), ...OFF]]);
  const spotAt = (name, t) => {
    const K = BL[name]; if (!K) return null;
    let i = -1; for (let k = 0; k < K.length; k++) if (K[k][0] <= t) i = k;
    if (i < 0) return { p: [K[0][1], (K[0][4] || {}).y || 0, K[0][2]], yaw: K[0][3], o: K[0][4] || {}, hide: K[0][1] < -900 };
    const [t0, x, z, yaw, o = {}] = K[i];
    if (x < -900) return { hide: true, p: [0, 0, 0], yaw: 0, o };
    const prev = K[i - 1];
    if (o.walk && prev && prev[1] > -900) {
      const u = clamp((t - t0) / o.walk), e = ease.io(u), y0 = (prev[4] || {}).y || 0, y1 = o.y || 0;
      const mv = u > 0 && u < 1 ? 1 : 0;
      const ph = (t - t0) * 2.6;
      let y = lerp(y0, y1, e) + mv * 0.06 * Math.abs(Math.sin(Math.PI * ph));
      if (o.climb) { const f = (lerp(prev[1], x, e) - (ux - 13.15)) / 1.0, k = clamp(Math.floor(f) + 1, 0, 4), fr = f - Math.floor(f); y = 0.3 * k + (k > 0 && k < 4 ? 0.14 * Math.sin(Math.PI * clamp(fr / 0.35)) * (fr < 0.35 ? 1 : 0) : 0); }   // step by step, a little hop onto each
      const wy = deg(Math.atan2(x - prev[1], z - prev[2]));
      return { p: [lerp(prev[1], x, e), y, lerp(prev[2], z, e)], yaw: u < 1 ? wy : yaw, o, walking: mv, ph };
    }
    return { p: [x, o.y || 0, z], yaw, o };
  };

  // ---- faces and gestures ------------------------------------------------------------------------------------------------------
  const EMO = { happy: 'happy', sad: 'sad', toneup: 'surprised' };
  const FACE_OVR = {
    'R03_forgotten:3': { old: 'sulk' }, 'R03_forgotten:4': { king: 'worry' }, 'R03_forgotten:7': { young: 'hush' }, 'R05_hundred_sleep:2': { old: 'sulk' },
    'R05_hundred_sleep:5': { young: 'firm' }, 'R05_hundred_sleep:6': { king: 'firm' }, 'R06_tower:6': { granny: 'calm' }, 'R07_prick:4': { princess: 'drowsy' },
    'R07_prick:9': { queen: 'sad' }, 'R08_everyone:2': { young: 'calm' }, 'R09_hundred:4': { grandpa: 'calm' }, 'R09_hundred:5': { prince: 'happy' }, 'R10_palace:2': { prince: 'hush' },
    'R11_awake:4': { princess: 'joy' }, 'R11_awake:5': { prince: 'happy' }, 'R11_awake:9': { old: 'joy' },
  };
  const tPrick = at('R07_prick:3', 0, 3.0), tSleepP = at('R07_prick:5', 0, 1.2), tWake = at('R11_awake:3', 0, 2.6);
  const tSleepAll = at('R08_everyone:3', 0, 2.6);
  // a base mood per person per moment (when nobody's line says otherwise)
  const mood = (name, t) => {
    const sc = D.sceneAt(t).key.slice(0, 3);
    if (name === 'princess') { if (t >= tSleepP && t < tWake) return 'sleep'; if (t >= at('R07_prick:4', 0) && t < tSleepP) return 'drowsy'; if (t >= tPrick && t < tPrick + 1.2) return 'surprised'; return t >= tWake ? 'joy' : 'happy'; }
    if (sc === 'R10') return name === 'prince' ? 'hush' : 'sleep';
    if (['cook', 'kid'].includes(name)) return t >= tHall11 ? 'joy' : 'sleep';
    if (sc === 'R08' && t >= tSleepAll && ['king', 'queen'].includes(name)) return 'sleep';
    if (sc === 'R02') return name === 'old' ? 'sulk' : t > at('R02_plates:4', 0) ? 'surprised' : 'happy';
    if (sc === 'R03') return name === 'old' ? 'sulk' : name === 'young' ? 'worry' : 'surprised';
    if (sc === 'R05') { if (name === 'old') return 'sulk'; if (['king', 'queen'].includes(name)) return t < at('R05_hundred_sleep:5', 0) ? 'worry' : 'calm'; return 'calm'; }
    if (sc === 'R07' && ['king', 'queen', 'granny'].includes(name)) return t > tSleepP ? 'worry' : 'calm';
    if (sc === 'R11' && name === 'prince' && t < tWake) return 'calm';
    if (sc === 'R11' && t > tHall11) return 'joy';
    return 'happy';
  };
  // wands wave on the blessings; the old fairy's curse
  const blessing = (name) => { const id = { fred: 3, forange: 4, fyellow: 5, fgreen: 6, fblue: 7, fpurple: 8 }[name]; return id ? L(`R04_gifts:${id}`) : null; };
  const tSpell = at('R08_everyone:3', 0, 0.8);

  // ---- one moment ------------------------------------------------------------------------------------------------------------
  const sleeping = (t) => t >= tSleepAll && t < tWake;
  const update = (t) => {
    world.updateSprings(t);
    // the cradle rocks on "흔들흔들"; the second set of plates (the wedding)
    const rockT = L('R01_baby:4');
    P.cradle.rock.rotation.z = 0.12 * Math.sin((t - rockT.t0) * 4.2) * pulse(t, rockT.t0, rockT.t1 + 1.5, 0.5, 1.0);
    if (t >= tHall11) for (let i = 0; i < 8; i++) { const p = P.plates[i], u = clamp((t - p.spring2) / 0.7); p.spring.obj.visible = u > 0.01; p.spring.obj.rotation.x = -Math.PI / 2 * (1 - ease.back(u)); }
    // the wheel turns while the granny spins
    const spin = t < tPrick ? (t - S.R06.tIn) * 2.2 : (tPrick - S.R06.tIn) * 2.2 + (1 - Math.exp(-(t - tPrick) * 1.5)) * 1.4;
    P.wheel.hub.rotation.z = -spin;
    P.candle.flame.visible = t < tSnuff || t >= S.R11.tIn;
    P.candle.flame.scale.set(1 + 0.06 * Math.sin(t * 13), 1 + 0.1 * Math.sin(t * 9.3), 1);
    // the briar's front halves swing open for the prince
    const go = gateOpen(t); for (const g of P.gate) g.pv.rotation.y = g.sd * rad(-80) * go;
    // the cast
    const sp = D.speaking(t);
    for (const [name, a] of Object.entries(cast)) {
      const s = spotAt(name, t); if (!s) continue;
      a.group.visible = !s.hide; if (s.hide) continue;
      a.group.position.set(s.p[0], s.p[1], s.p[2]);
      const yawLim = s.o.lie ? 180 : s.walking ? 52 : 48;                       // a paper doll turns three-quarters at most: never edge-on to the lens
      a.group.rotation.y = rad(s.o.lie ? s.yaw : clamp(((s.yaw + 540) % 360) - 180, -yawLim, yawLim));
      const me = sp && sp.who === name, line = sp && sp.line.id;
      let f = mood(name, t);
      if (me) f = (FACE_OVR[line] && FACE_OVR[line][name]) || EMO[sp.seg.emotion] || (f === 'sleep' ? 'calm' : f);
      if (!me && name !== 'princess' && sleeping(t) && (t < S.R09.tIn || t >= S.R10.tIn) && name !== 'young' && name !== 'prince' && t < tHall11) f = 'sleep';
      if (a.setFace) a.setFace(f, me ? sp.open : false);
      const pose = { headYaw: 0, headPitch: 0 };
      if (s.walking) { pose.lean = 6; pose.armL = [26 * Math.sin(Math.PI * s.ph), 0]; pose.armR = [-26 * Math.sin(Math.PI * s.ph), 0]; }
      if (me) { pose.headRoll = 3 * Math.sin(t * 2.1); pose.headPitch = -4 + 3 * sp.level; pose.armR = [22 + 18 * sp.level, 12]; }
      if (a.wings && a.wings.length) pose.wing = 0.5 + 0.5 * Math.sin(t * (me ? 9 : 4) + name.length);
      const bl = blessing(name);
      if (bl && t > bl.t0 - 0.3 && t < bl.t1 + 0.6) { const k = pulse(t, bl.t0 - 0.3, bl.t1 + 0.6, 0.3, 0.4); pose.armR = [lerp(10, 110, k) + 14 * Math.sin(t * 10) * k, 18]; pose.spark = k > 0.5; }
      if (name === 'young' && t > tSpell - 0.4 && t < tSpell + 2.4) { const k = pulse(t, tSpell - 0.4, tSpell + 2.4, 0.3, 0.5); pose.armR = [lerp(10, 120, k) + 16 * Math.sin(t * 9) * k, 16]; pose.spark = k > 0.5; }
      if (name === 'old' && t > at('R05_hundred_sleep:2', 0) && t < L('R05_hundred_sleep:2').t1) { pose.armR = [70, 6]; pose.lean = -4; }
      if (name === 'king' && t > at('R05_hundred_sleep:6', 0) && t < L('R05_hundred_sleep:6').t1 + 0.3) pose.armR = [120, 10];
      if (['king', 'queen'].includes(name) && t > at('R05_hundred_sleep:3', 0) && t < L('R05_hundred_sleep:3').t1 + 1) pose.shake = [0.02 * Math.sin(t * 47), 0.01 * Math.sin(t * 39)];
      if (name === 'king' && t > at('R01_baby:3', 0) && t < L('R01_baby:3').t1) { pose.armL = [100, -10]; pose.armR = [100, -10]; pose.y = 0.08 * Math.abs(Math.sin((t - L('R01_baby:3').t0) * 5)); }
      if (name === 'queen' && t > at('R01_baby:6', 0) && t < L('R01_baby:6').t1 + 0.5) { pose.armR = [55, 30]; pose.headPitch = 14; }
      if (name === 'princess') {
        if (t > tPrick - 1.2 && t < tSleepP) { pose.armR = [lerp(10, 70, clamp((t - tPrick + 1.2) / 1.0)), 30]; }
        if (t >= tPrick && t < tSleepP) pose.headPitch = 10 * clamp((t - at('R07_prick:4', 0)) / 2);
        if (t >= tSleepP && t < at('R07_prick:8', 0, -0.6)) { const k = clamp((t - tSleepP) / 1.4); pose.lie = ease.io(k) * 0.95; }
        if (s.o.lie) { pose.lie = 1; if (t >= tWake) pose.headYaw = 30 * ease.io(clamp((t - tWake - 0.6) / 1.2)); }
      }
      if (s.o.kneel) pose.y = -0.42;
      if (name === 'prince' && D.sceneAt(t).key.startsWith('R10')) { pose.lean = 8; pose.headPitch = 6; const h2 = L('R10_palace:2'); if (t > h2.t0 - 0.3 && t < h2.t1 + 0.4) { const k = pulse(t, h2.t0 - 0.3, h2.t1 + 0.4, 0.3, 0.3); pose.armR = [128 * k, -52 * k]; } }   // a finger to the lips: 쉿
      if (t > tHall11 && t < at('R11_awake:7', 0, -0.3)) { const k = pulse(t, tHall11 + 0.4, at('R11_awake:7', 0, -0.4), 0.6, 0.6); pose.armL = [150 * k, -10]; pose.armR = [150 * k, -10]; }
      if (t > at('R11_awake:10', 0, 0) ) { const k = clamp((t - at('R11_awake:10', 0, 0)) / 0.6); pose.armR = [140 * k + 14 * Math.sin(t * 8) * k, 6]; }
      if (a.pose) a.pose(pose);
    }
    // the baby, the dog, the bird
    const bab = cast.__baby; if (bab) { const show = t < S.R06.tIn && P.cradle.spring.up > 0.5; bab.group.visible = show; const b5 = L('R01_baby:5'); bab.setFace(t > b5.t0 - 0.3 && t < b5.t1 + 1.2 ? 'arc' : (t > L('R04_gifts:9').t0 && t < L('R04_gifts:9').t1 + 1) ? 'arc' : 'shut', t > b5.t0 && t < b5.t1 ? 'grin' : 'flat'); }
    const dog = cast.__dog; if (dog) {
      const inBed = t >= S.R08.tIn && t < tOut8, inKit = (t >= S.R10.tIn && t < S.R11.tIn);
      dog.group.visible = inBed || inKit;
      if (inBed) dog.group.position.set(bedX + 3.6, 0, bedZ + 2.6); else dog.group.position.set(hx + 20.5, 0, -1.4);
      dog.group.rotation.y = inBed ? rad(-15) : rad(10); dog.body.position.y = 0.012 * Math.sin(t * 2.0);
    }
    const bird = cast.__bird; if (bird) { bird.group.visible = t >= S.R10.tIn && t < S.R11.tIn; bird.group.position.set(P.shelf.x + 0.9, P.shelf.y + 0.01, P.shelf.z + 0.1); bird.setEye('shut'); bird.group.rotation.z = 0.06 * Math.sin(t * 1.3); }
  };

  // ---- the lens: one path; a cut (move 0) where a set changes ------------------------------------------------------------------
  const head = (name, t) => { const s = spotAt(name, t); const sc = cast[name]?.scale || 1; return [s.p[0], s.p[1] + (s.o.lie ? 0.6 : 1.9 * sc) + (s.o.kneel ? -0.4 : 0), s.p[2]]; };
  const shots = [];
  const shot = (o) => shots.push({ band: 0.4, ...o });
  const WIDE = {
    hall: { at: [hx + 0.5, 2.0, -0.5], yaw: 0, pitch: 34, dist: 50 },
    upstairs: { at: [ux, 2.0, -0.5], yaw: 0, pitch: 34, dist: 46 },
    outside: { at: [ox, 3.5, CZ + 2], yaw: 0, pitch: 30, dist: 54 },
    kitchen: { at: [hx + 22, 1.8, -1.0], yaw: -4, pitch: 30, dist: 30 },
  };
  shot({ name: 'wide: the hall rises', t: 0, move: 0, ...WIDE.hall, drift: { dist: -0.25, yaw: 0.1 } });
  // narration shots per scene (what the scene is about), then a close on every speaker
  const N = {
    R01: [{ at: [cr[0], 1.6, cr[2]], yaw: 0, pitch: 30, dist: 20 }, { at: [cr[0], 1.0, cr[2]], yaw: 8, pitch: 34, dist: 11 }],
    R02: [{ at: [hx - 4.2, 2.0, -3.6], yaw: 0, pitch: 28, dist: 27 }, { at: [hx - 4.2, 1.6, -3.6], yaw: -6, pitch: 26, dist: 22 }],
    R03: [{ at: [hx + 1.0, 1.8, -0.8], yaw: 4, pitch: 26, dist: 20 }],
    R04: [{ at: [cr[0], 1.4, cr[2]], yaw: 0, pitch: 36, dist: 17 }],
    R05: [{ at: [hx + 4.0, 1.6, 0.2], yaw: 0, pitch: 28, dist: 22 }],
    R06: [{ at: [ux - 9.5, 2.2, -1.0], yaw: 0, pitch: 28, dist: 20 }],
    R07: [{ at: [ux - 6.6, 2.6, -2.6], yaw: 0, pitch: 28, dist: 14 }],
    R08: [{ at: [bedX - 0.5, 1.6, bedZ + 1.0], yaw: 0, pitch: 32, dist: 17 }],
    R09: [{ at: [ox, 3.0, CZ + 4], yaw: 0, pitch: 26, dist: 34 }],
    R10: [{ at: [hx + 22, 1.6, -1.2], yaw: -4, pitch: 26, dist: 18 }],
    R11: [{ at: [bedX, 1.5, bedZ + 1.0], yaw: 0, pitch: 32, dist: 14 }],
  };
  const CUT = new Set(SETS.slice(1).map(([t]) => +t.toFixed(3)));
  // the cuts: on a set change the lens jumps to the new place's wide while it rises
  for (const [t, s] of SETS.slice(1)) { const w = s === 'hall' && t >= S.R10.tIn && t < S.R11.tIn ? WIDE.kitchen : WIDE[s]; shot({ name: `cut: ${s} rises`, t: t + 0.3, move: 0, ...w, drift: { dist: -0.3 } }); }
  for (const Sx of tl.scenes) {
    const k = Sx.key.slice(0, 3), nar = N[k] || [WIDE.hall]; let ni = 0;
    for (const Ln of Sx.lines) {
      const g = Ln.segs[0];
      if (g.who !== 'nar' && cast[g.who]) {
        const tt = Ln.t0 + 0.05, h = head(g.who, tt), sc = cast[g.who].scale || 1, other = SPEAK_WITH[Ln.id];
        const at2 = other ? ((o) => [lerp(h[0], o[0], 0.35), lerp(h[1], o[1], 0.35) - 0.2, lerp(h[2], o[2], 0.35)])(head(other, tt)) : [h[0], h[1] - 0.25 * sc, h[2]];
        shot({ name: `${Ln.id} ${g.who}`, t: Ln.t0 - 0.9, move: 1.1, at: at2, focus: h, yaw: (spotAt(g.who, tt).yaw > 0 ? 1 : -1) * Math.min(24, Math.abs(spotAt(g.who, tt).yaw) * 0.4), pitch: 20, dist: other ? 13 : 8.5 * Math.max(0.8, sc), band: 0.5, drift: { dist: -0.06, yaw: 0.15 } });
      } else {
        const n = LINE_CAM[Ln.id] ? LINE_CAM[Ln.id](spotAt, head) : nar[ni++ % nar.length];
        shot({ name: `${Ln.id} nar`, t: Ln.t0 - 0.7, move: 1.8, ...n, drift: { dist: -0.1, yaw: 0.12 } });
      }
    }
  }
  shot({ name: 'wide: everyone waves', t: at('R11_awake:10', 0, 1.0), move: 2.4, at: [hx - 1.0, 2.0, -1.2], yaw: 0, pitch: 30, dist: 30, band: 0.45, drift: { dist: 0.3 } });
  shots.sort((a, b) => a.t - b.t);
  // keep the cuts: a shot that would blend across a set change starts after it
  for (const s of shots) for (const [t] of SETS.slice(1)) if (s.move > 0 && s.t < t + 0.3 && s.t + s.move > t - 0.1 && s.t > t - 1.5) { s.t = t + 0.31; }
  shots.sort((a, b) => a.t - b.t);
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  D.loop('music.home', 0.4, S.R03.tIn, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.wolf', S.R03.tIn + 0.5, S.R04.tIn - 0.2, { gain_db: -8, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('music.home', S.R04.tIn + 0.2, S.R05.tIn - 0.2, { gain_db: -6, fadeIn: 1.2, fadeOut: 1.5 });
  D.loop('music.wolf', S.R05.tIn + 0.4, L('R05_hundred_sleep:4').t0, { gain_db: -8, fadeIn: 1.2, fadeOut: 1.5 });
  D.loop('music.build', S.R06.tIn + 0.5, tPrick, { gain_db: -7, fadeIn: 1.5, fadeOut: 1.2 });
  D.loop('music.home', S.R09.tIn + 0.5, S.R10.tIn - 0.3, { gain_db: -7, fadeIn: 2.0, fadeOut: 1.5 });
  D.loop('amb.birds_day', S.R09.tIn, S.R10.tIn, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('amb.breeze', tOut8, S.R10.tIn, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('music.home', tWake, END - 0.5, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.5 });
  const flaps = (t, n, id = 'paper.flap_up', gdb = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: gdb - k * 2.5 }); };
  flaps(0.3, 4); for (const [t] of SETS.slice(1)) { flaps(t - 0.05, 2, 'paper.fold_down', -6); flaps(t + 0.25, 3); }
  flaps(tBriar, 4, 'sm.paper_rustle', -2); flaps(tThick, 3, 'sm.paper_rustle', -3);
  P.plates.slice(0, 7).forEach((p) => D.sound('paper.pat', p.spring.t0 + 0.2, { gain_db: -4 })); D.sound('ui.pop', tEight + 0.1, { gain_db: -2 });
  for (const n of COL) { const bl = blessing(n); D.sound('ui.pop', bl.t0 + 0.1, { gain_db: -6 }); }
  D.sound('ui.pop', tSpell, { gain_db: -3 }); D.sound('tn.squeak', tPrick, { gain_db: -6 });
  D.sound('wg.snore', tSleepAll + 0.8, { gain_db: -6 }); D.sound('wg.snore', at('R10_palace:4', 0, 1.6), { gain_db: -4 }); D.sound('wg.snore', at('R10_palace:5', 0, 2.6), { gain_db: -2 });
  for (let k = 0; k < 4; k++) D.sound('wg.tiptoe', at('R10_palace:3', 0, 0.2 + k * 0.65), { gain_db: -6 });
  D.sound('tn.rustle', tOpen, { gain_db: -2 }); D.sound('sm.paper_rustle', tOpen + 0.8, { gain_db: -3 });
  D.sound('spk.bird_finch', S.R09.tIn + 1.5, { gain_db: -5 }); D.sound('spk.bird_robin', tWake + 1.0, { gain_db: -6 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => { const a = cast[who]; if (!a || !a.headPoint) return [[0, -99, 0]]; return [[0, 0.5, 0.15], [-0.25, 0.55, 0.15], [0.25, 0.55, 0.15], [0, 0.25, 0.2]].map((p) => { const v = a.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; }); };
  return { update, shots, base, speakerPoint, spotAt, setAt, CUT: [...CUT] };
}

// lines where the lens frames the speaker with whom they speak to
const SPEAK_WITH = { 'R03_forgotten:4': 'old', 'R06_tower:5': 'granny', 'R06_tower:6': 'princess', 'R07_prick:2': 'granny', 'R09_hundred:4': 'prince', 'R09_hundred:5': 'grandpa', 'R11_awake:4': 'prince', 'R11_awake:5': 'princess' };
// narration lines that look at something in particular: fn(spotAt, head) -> a lens pose
const follow = (who, { dy = -0.5, dz = -0.6, yaw = 0, pitch = 24, dist = 14 } = {}) => (spotAt, head) => ({ at: (t) => { const h = head(who, t); return [h[0], h[1] + dy, h[2] + dz]; }, focus: (t) => head(who, t), yaw, pitch, dist, band: 0.5 });
const LINE_CAM = {
  'R02_plates:4': follow('old', { dist: 17, yaw: -6 }),
  'R03_forgotten:5': follow('young', { dist: 12, pitch: 22 }),
  'R03_forgotten:6': follow('young', { dist: 13, pitch: 24 }),
  'R05_hundred_sleep:3': () => ({ at: [HALL[0] + 9.3, 1.7, 0.4], yaw: -6, pitch: 22, dist: 12 }),
  'R05_hundred_sleep:4': follow('young', { dist: 13 }),
  'R09_hundred:3': () => ({ at: [OUT[0] + 0.4, 1.6, 8.6], yaw: 0, pitch: 20, dist: 13 }),
  'R06_tower:2': (spotAt, head) => ({ at: (t) => { const h = head('princess', t); return [h[0] + 1.2, h[1] - 0.6, h[2] - 0.6]; }, focus: (t) => head('princess', t), yaw: 6, pitch: 24, dist: 14, band: 0.5 }),
  'R06_tower:3': (spotAt, head) => ({ at: (t) => { const h = head('princess', t); return [h[0] + 1.0, h[1] - 0.6, h[2] - 0.6]; }, focus: (t) => head('princess', t), yaw: 4, pitch: 22, dist: 12, band: 0.5 }),
  'R06_tower:4': () => ({ at: [UP[0] - 5.6, 2.4, -3.0], yaw: -6, pitch: 24, dist: 13 }),
  'R07_prick:7': () => ({ at: [UP[0] - 9.0, 1.8, -0.4], yaw: 4, pitch: 26, dist: 19 }),
  'R07_prick:8': () => ({ at: [UP[0] + 7.0, 1.4, -2.0], yaw: 0, pitch: 32, dist: 15 }),
  'R08_everyone:3': () => ({ at: [UP[0] + 8.5, 1.2, -1.2], yaw: -4, pitch: 30, dist: 15 }),
  'R08_everyone:4': () => ({ at: [UP[0] + 10.0, 2.0, -3.0], yaw: -8, pitch: 22, dist: 9 }),
  'R08_everyone:5': () => ({ at: [OUT[0], 3.6, -4.0], yaw: 0, pitch: 28, dist: 44 }),
  'R09_hundred:2': () => ({ at: [OUT[0], 3.0, -1.0], yaw: -8, pitch: 24, dist: 34 }),
  'R09_hundred:6': (spotAt, head) => ({ at: (t) => { const h = head('prince', t); return [h[0] * 0.6 + OUT[0] * 0.4, 2.2, h[2] - 1.5]; }, focus: (t) => head('prince', t), yaw: 0, pitch: 24, dist: 20, band: 0.5 }),
  'R09_hundred:7': (spotAt, head) => ({ at: (t) => { const h = head('prince', t); return [h[0], 2.4, h[2] - 2.0]; }, focus: (t) => head('prince', t), yaw: 6, pitch: 26, dist: 18, band: 0.5 }),
  'R10_palace:3': (spotAt, head) => ({ at: (t) => { const h = head('prince', t); return [h[0] + 0.8, h[1] - 0.6, h[2] - 0.5]; }, focus: (t) => head('prince', t), yaw: -6, pitch: 24, dist: 13, band: 0.5 }),
  'R10_palace:4': () => ({ at: [HALL[0] + 22.6, 2.3, -3.4], yaw: -6, pitch: 22, dist: 17 }),
  'R10_palace:5': () => ({ at: [HALL[0] + 24.6, 1.6, -2.8], yaw: -10, pitch: 22, dist: 10 }),
  'R10_palace:6': (spotAt, head) => ({ at: (t) => { const h = head('prince', t); return [h[0], h[1] - 0.4, h[2] - 0.6]; }, focus: (t) => head('prince', t), yaw: -6, pitch: 26, dist: 16, band: 0.5 }),
  'R11_awake:6': () => ({ at: [HALL[0] + 7.0, 1.8, 0.2], yaw: 0, pitch: 28, dist: 26 }),
  'R11_awake:7': () => ({ at: [HALL[0] - 3.4, 1.9, -2.2], yaw: 0, pitch: 26, dist: 27 }),
  'R11_awake:8': follow('old', { dist: 18, yaw: -4, dy: -0.4 }),
  'R11_awake:10': () => ({ at: [HALL[0] - 1.6, 1.9, -1.4], yaw: 0, pitch: 28, dist: 26 }),
};
