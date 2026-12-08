// 유니콘을 찾아서 / staging: who stands where, walks, hops and looks, which set stands, the light, the lens and the
// sound at every moment, as pure functions of the tale time (every time comes from the timeline of measured clips).
//
//   R01 언덕      the meadow by her house; she looks up and wishes; a flower into the basket; off up the hill
//   R02 구름 나라  cloud land: a lost sheep on a cloud island; she opens her arms; the sheep jumps and slides to her
//   R03 길 찾기    along the cloud path, bouncing; a little roof rises far off; the sheep goes home
//   R04 별빛 숲    night: the starlit forest, a hurt deer; three thorns come out one by one
//   R05 사슴의 뿔  the deer's small antlers: not a unicorn; the deer nods and goes
//   R06 무지개 폭포 morning: the rainbow waterfall, a hungry horse
//   R07 간식 나누기 she shares her snack; the horse gallops off past the rainbow
//   R08 빈 길     dusk: the empty road at the forest's edge, the bare tree in the wind; she trudges
//   R09 사박사박   night: the moon rises; soft steps behind her: the unicorn comes out from behind the bush
//   R10 진짜 유니콘 the unicorn under the moon's halo; it saw every kindness; the hug
//   R11 집으로     morning on the hill: the red flower in the unicorn's mane
//   R_bed 잘 자요  night: she is at her window; the unicorn on the hill; a star comes on; the light goes out
// In every scene before R09 the unicorn is already there, peeking over a cloud, a bush or the spray ("나는 계속 여기
// 있었어").
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { clamp, lerp, ease, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { D2 } from '../../lib/actor.js';
import { SETS } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
const M = SETS.meadow, CL = SETS.cloud, F = SETS.forest, FA = SETS.falls, Y0 = 0.012;

/** Timing the tale adds to the measured clips: the opening, the pop-up folds between scenes, room for an action. */
export const STAGING = {
  opening: 3.4,
  leads: { R02_cloudland: 4.6, R03_path: 1.4, R04_forest: 4.8, R05_antlers: 1.2, R06_waterfall: 4.8, R07_snack: 1.2, R08_road: 4.8, R09_steps: 2.6, R10_unicorn: 1.4, R11_home: 5.4, R_bed: 3.6 },
  pads: { 'R01_hill:7': { post: 0.8 }, 'R02_cloudland:7': { post: 0.4 }, 'R03_path:5': { post: 1.2 }, 'R04_forest:6': { post: 0.4 }, 'R05_antlers:4': { post: 1.0 }, 'R07_snack:7': { post: 1.0 }, 'R09_steps:4': { post: 0.6 }, 'R09_steps:5': { post: 1.0 }, 'R10_unicorn:8': { post: 0.8 } },
  tail: 4.2,
};

// ---- a mover: one actor's place, heading, visibility, face and actions as keyed segments (pure in t) ------------------------
function mover(p0, yaw0) {
  const segs = [{ t0: -1e9, t1: -1e9, a: p0, b: p0 }], yaws = [{ t0: -1e9, t1: -1e9, a: yaw0, b: yaw0 }], vis = [[-1e9, false]], faces = [[-1e9, 'look']], acts = [];
  let cur = p0, cy = yaw0;
  const m = {
    get pos() { return cur; },
    place(t, p, yaw = null) { cur = p; segs.push({ t0: t, t1: t, a: p, b: p }); if (yaw != null) m.turn(t, yaw, 0); return m; },
    walk(t0, t1, p, { face = true, stepLen = 0.55, bob = 0.04, how = 'io', turn = 0.45 } = {}) {
      const a = cur; cur = p; segs.push({ t0, t1, a, b: p, walk: true, stepLen, bob, how });
      if (face) m.turn(t0 - 0.1, deg(Math.atan2(p[0] - a[0], p[2] - a[2])), turn);
      return m;
    },
    turn(t, yaw, dur = 0.5) { const a = cy; yaws.push({ t0: t, t1: t + dur, a, b: a + ((yaw - a + 540) % 360 - 180) }); cy = yaws[yaws.length - 1].b; return m; },
    show(t) { vis.push([t, true]); return m; }, hide(t) { vis.push([t, false]); return m; },
    face(t, f) { faces.push([t, f]); return m; },
    act(t0, t1, fn) { acts.push({ t0, t1, fn }); return m; },
    hop(t, dur = 0.5, h = 0.32) { return m.act(t, t + dur, (u) => ({ y: h * Math.sin(Math.PI * u) })); },
    hops(t, n, dur = 0.42, h = 0.25) { for (let i = 0; i < n; i++) m.hop(t + i * dur, dur, h); return m; },
    done() { segs.sort((x, y) => x.t0 - y.t0); yaws.sort((x, y) => x.t0 - y.t0); vis.sort((x, y) => x[0] - y[0]); faces.sort((x, y) => x[0] - y[0]); return m; },
    at(t) {
      let s = segs[0]; for (const q of segs) { if (q.t0 <= t) s = q; else break; }
      const k = s.t1 > s.t0 ? (ease[s.how] || ease.io)(clamp((t - s.t0) / (s.t1 - s.t0))) : 1, p = s.a.map((v, i) => lerp(v, s.b[i], k));
      const moving = s.walk && t > s.t0 && t < s.t1, dist = s.walk ? Math.hypot(s.b[0] - s.a[0], s.b[2] - s.a[2]) : 0, phase = s.walk ? k * dist / s.stepLen * Math.PI : 0;
      if (moving) p[1] += s.bob * Math.abs(Math.sin(phase));
      let y = yaws[0]; for (const q of yaws) { if (q.t0 <= t) y = q; else break; }
      const yaw = y.t1 > y.t0 ? lerp(y.a, y.b, ease.io(clamp((t - y.t0) / (y.t1 - y.t0)))) : y.b;
      let v = false; for (const [tv, vv] of vis) { if (tv <= t) v = vv; else break; }
      let f = 'look'; for (const [tf, ff] of faces) { if (tf <= t) f = ff; else break; }
      const pose = {}; for (const A of acts) if (t >= A.t0 && t <= A.t1) { const o = A.fn(clamp((t - A.t0) / Math.max(1e-6, A.t1 - A.t0)), t); for (const key in o) pose[key] = key === 'y' ? (pose.y || 0) + o.y : o[key]; }
      return { p, yaw, moving, phase, vis: v, face: f, pose };
    },
  };
  return m;
}

export function stageTale({ D, H, stage, cast, world }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const { kid, sheep, deer, horse, uni } = cast;
  const S = Object.fromEntries(tl.scenes.map((s) => [s.key, s]));
  const camRef = { cam: null };

  // ---- the movers ------------------------------------------------------------------------------------------------------------
  const P = (x, z, y = Y0) => [x, y, z];
  const A = { kid: mover(P(M - 0.5, 3.5), 18), sheep: mover(P(CL + 2, 1.05, 0.95), -25), deer: mover(P(F + 2.6, 2.6), -45), horse: mover(P(FA + 2.6, 3.0), -45), uni: mover(P(M + 8.8, -7.6), -60) };
  const HEAD = { kid: 1.75, sheep: 1.0, deer: 2.0, horse: 2.5, uni: 2.5 };
  const body = { kid, sheep, deer, horse, uni };

  // R01 the meadow ------------------------------------------------------------------------------------------------------------
  const R1 = S.R01_hill;
  A.kid.show(0).face(0, 'dream').act(at('R01_hill:1', 0.35), at('R01_hill:2', 1), (u) => ({ headPitch: -24 * pulse(u, 0, 1, 0.15, 0.2) }));
  A.kid.face(at('R01_hill:3', 0), 'look').face(at('R01_hill:4', 0), 'dream').hop(at('R01_hill:4', 0, -0.35), 0.5);
  A.kid.act(at('R01_hill:5', 0, 0.6), at('R01_hill:5', 0, 3.4), (u) => { const k = pulse(u, 0, 1, 0.3, 0.3); return { lean: 34 * k, armL: [50 * k, 0], headPitch: 18 * k }; });
  const tFlower = at('R01_hill:5', 0, 3.6);
  A.kid.face(at('R01_hill:5', 0), 'happy').hop(at('R01_hill:6', 0, -0.3), 0.5).face(at('R01_hill:6', 0), 'happy');
  A.kid.walk(at('R01_hill:7', 0, 0.3), at('R01_hill:7', 1, 0.6), P(M + 7, -1.5), { stepLen: 0.5 }).face(at('R01_hill:7', 0), 'look');
  A.uni.place(0, P(M + 8.9, -7.5), -70).show(0.2).face(0, 'kind');
  // R02 cloud land -------------------------------------------------------------------------------------------------------------
  const R2 = S.R02_cloudland, R2t = R2.tIn;
  A.kid.hide(R2t + 0.2).place(R2t + 0.3, P(CL - 10, 4.2), 90).show(R2t + 0.3);
  A.kid.walk(R2t + 2.6, at('R02_cloudland:1', 1, 0.2), P(CL - 5, 4.0)).turn(at('R02_cloudland:1', 1, 0.3), 40, 0.6).face(R2t, 'look');
  A.uni.hide(R2t + 0.2).place(R2t + 1.8, P(CL + 13.0, -0.1), -20).show(R2t + 1.8);
  A.sheep.place(R2t, P(CL + 2, 1.05, 0.95), -40).show(R2t + 1.2).face(R2t, 'sad');
  A.sheep.act(at('R02_cloudland:3', 0), at('R02_cloudland:4', 1), (u, t) => ({ headPitch: 10 + 6 * Math.sin(t * 7), y: 0.02 * Math.abs(Math.sin(t * 7)) }));
  A.kid.face(at('R02_cloudland:2', 0), 'look').face(at('R02_cloudland:3', 0), 'sad');
  A.kid.walk(at('R02_cloudland:5', 0, 0.1), at('R02_cloudland:5', 0, 2.2), P(CL - 0.4, 3.3)).turn(at('R02_cloudland:5', 0, 2.3), 20, 0.5);
  A.kid.act(at('R02_cloudland:5', 0, 2.2), at('R02_cloudland:7', 1), (u) => { const k = pulse(u, 0, 1, 0.08, 0.05); return { armL: [70 * k, 40 * k], armR: [70 * k, 40 * k], headPitch: -14 * k }; });
  A.kid.face(at('R02_cloudland:6', 0), 'happy').hop(at('R02_cloudland:6', 0, -0.3), 0.5);
  const tJump = at('R02_cloudland:7', 0, 0.35), tLandS = tJump + 0.9;
  A.sheep.face(tJump - 0.4, 'wow').act(tJump, tLandS, (u) => ({ y: 1.0 * Math.sin(Math.PI * u) })).walk(tJump, tLandS, P(CL + 0.9, 3.0), { face: false, stepLen: 9, bob: 0, how: 'lin' });
  A.sheep.turn(tJump, -110, 0.5);
  const tSlide = at('R02_cloudland:8', 0, 0.8);
  A.sheep.walk(tSlide, tSlide + 1.4, P(CL + 0.05, 3.85), { face: false, stepLen: 9, bob: 0 }).face(tSlide, 'happy').hop(at('R02_cloudland:8', 0, 3.6), 0.45, 0.18);
  A.kid.face(at('R02_cloudland:8', 0), 'happy').act(tSlide + 1.0, at('R02_cloudland:9', 1, 0.5), (u) => { const k = pulse(u, 0, 1, 0.1, 0.1); return { armL: [62 * k, -10 * k], armR: [62 * k, -10 * k] }; }).hop(at('R02_cloudland:8', 0, 3.6), 0.45, 0.18);
  A.sheep.turn(tSlide + 1.4, -150, 0.6);
  // R03 the cloud path ---------------------------------------------------------------------------------------------------------
  const R3 = S.R03_path;
  A.sheep.walk(at('R03_path:1', 0, 0.1), at('R03_path:1', 1, 0.4), P(CL + 6.4, 3.75), { stepLen: 0.32 }).face(R3.tIn, 'happy');
  A.kid.walk(at('R03_path:1', 0, 0.0), at('R03_path:1', 1, 0.3), P(CL + 5.2, 3.6), { stepLen: 0.5 }).face(R3.tIn, 'happy');
  A.kid.walk(at('R03_path:2', 0, 0.2), at('R03_path:2', 1, -0.2), P(CL + 7.0, 3.3), { stepLen: 0.5 }).hops(at('R03_path:2', 0, 0.4), 6, 0.7, 0.22);
  A.sheep.walk(at('R03_path:2', 0, 0.3), at('R03_path:2', 1, -0.1), P(CL + 9.3, 3.4), { stepLen: 0.32 }).hops(at('R03_path:2', 0, 0.5), 6, 0.7, 0.22);
  A.kid.turn(at('R03_path:3', 0, 0.2), 40, 0.6); A.sheep.turn(at('R03_path:3', 0, 0.2), 150, 0.8);
  A.sheep.act(at('R03_path:3', 0, 2.8), at('R03_path:3', 1), (u) => ({ ear: -28 * pulse(u, 0, 1, 0.1, 0.1), headPitch: -10 })).face(at('R03_path:3', 0, 2.8), 'wow');
  A.sheep.turn(at('R03_path:4', 0, -0.4), -100, 0.5).face(at('R03_path:4', 0), 'happy').hop(at('R03_path:4', 0, 0.1), 0.45).hop(at('R03_path:4', 0, 0.6), 0.45);
  const tHome0 = at('R03_path:5', 0, 0.6), tHome1 = at('R03_path:5', 0, 3.6);
  A.sheep.walk(tHome0, tHome1, P(CL + 9.45, -3.75), { stepLen: 0.3 }).hide(tHome1 + 0.1);
  A.kid.face(at('R03_path:5', 0), 'happy').act(at('R03_path:5', 0, 0.8), at('R03_path:5', 1, 0.8), (u, t) => { const k = pulse(u, 0, 1, 0.1, 0.15); return { armR: [150 * k, 10 * k + 10 * Math.sin(t * 9) * k] }; }).turn(at('R03_path:5', 0, 0.6), 165, 0.9);
  // R04 the starlit forest --------------------------------------------------------------------------------------------------------
  const R4 = S.R04_forest, R4t = R4.tIn;
  A.sheep.hide(R4t);
  A.kid.hide(R4t + 0.2).place(R4t + 0.3, P(F - 10, 3.4), 90).show(R4t + 0.3).face(R4t, 'look');
  A.kid.walk(at('R04_forest:1', 0, 0.0), at('R04_forest:1', 1, 0.3), P(F - 3.4, 3.5), { stepLen: 0.5 }).turn(at('R04_forest:1', 1, 0.4), 55, 0.6);
  A.uni.hide(R4t + 0.2).place(R4t + 2.0, P(F + 6.2, -2.5), -20).show(R4t + 2.0);
  A.deer.place(R4t, P(F + 2.6, 2.6), -45).show(R4t + 1.4).face(R4t, 'sad').act(R4t, at('R04_forest:7', 1), () => ({ kneel: 0.45 }));
  A.kid.face(at('R04_forest:3', 0), 'wonder').face(at('R04_forest:4', 0), 'sad');
  A.kid.walk(at('R04_forest:6', 0, 0.2), at('R04_forest:6', 0, 1.8), P(F + 1.1, 3.25), { stepLen: 0.4 });
  A.kid.act(at('R04_forest:6', 0, 1.9), at('R04_forest:6', 1, 0.2), (u) => { const k = pulse(u, 0, 1, 0.12, 0.12); return { lean: 26 * k, armL: [58 * k, -12 * k], armR: [64 * k, -8 * k], headPitch: 22 * k }; });
  const tThorn = [at('R04_forest:6', 1, -1.75), at('R04_forest:6', 1, -1.15), at('R04_forest:6', 1, -0.55)];
  A.deer.act(tThorn[2] + 0.3, at('R04_forest:8', 1, 0.4), (u) => ({ kneel: 0.45 * (1 - ease.io(clamp(u * 3))) }));
  A.deer.face(at('R04_forest:7', 0), 'happy').face(at('R04_forest:8', 0), 'happy').hop(at('R04_forest:8', 0, -0.3), 0.5);
  A.kid.face(at('R04_forest:7', 0), 'happy').turn(at('R04_forest:7', 0), 55, 0.5);
  // R05 the deer's antlers ----------------------------------------------------------------------------------------------------------
  A.kid.face(S.R05_antlers.tIn, 'look').face(at('R05_antlers:2', 0), 'wonder').face(at('R05_antlers:3', 0), 'sad').act(at('R05_antlers:2', 0, 0.2), at('R05_antlers:3', 1), () => ({ headPitch: -12 }));
  A.deer.face(S.R05_antlers.tIn, 'kind').act(at('R05_antlers:4', 0, 0.3), at('R05_antlers:4', 0, 2.6), (u) => ({ headPitch: 22 * Math.abs(Math.sin(u * Math.PI * 2)) }));
  const tGo = at('R05_antlers:4', 0, 2.8);
  A.deer.walk(tGo, tGo + 3.2, P(F + 12, -4.5), { stepLen: 0.45 }).hide(tGo + 3.3);
  A.kid.face(tGo, 'look').act(tGo, tGo + 3.5, (u, t) => { const k = pulse(u, 0, 1, 0.1, 0.2); return { armR: [140 * k, 10 + 8 * Math.sin(t * 9) * k] }; });
  // R06 the rainbow waterfall ---------------------------------------------------------------------------------------------------------
  const R6 = S.R06_waterfall, R6t = R6.tIn;
  A.deer.hide(R6t);
  A.kid.hide(R6t + 0.2).place(R6t + 0.3, P(FA - 13, 4.6), 90).show(R6t + 0.3).face(R6t, 'look');
  A.kid.walk(at('R06_waterfall:2', 0, 0.0), at('R06_waterfall:3', 1, 0.0), P(FA - 6.0, 4.3), { stepLen: 0.5 }).turn(at('R06_waterfall:3', 1, 0.1), 50, 0.6).face(at('R06_waterfall:4', 0), 'wonder').act(at('R06_waterfall:4', 0), at('R06_waterfall:5', 1), (u) => ({ headPitch: -22 * pulse(u, 0, 1, 0.1, 0.1) }));
  A.uni.hide(R6t + 0.2).place(R6t + 2.0, P(FA + 7.6, -2.3), -20).show(R6t + 2.0);
  A.horse.place(R6t, P(FA + 2.6, 3.0), -45).show(R6t + 1.4).face(R6t, 'look');
  A.horse.face(at('R06_waterfall:6', 0), 'sad').act(at('R06_waterfall:7', 0, -0.1), at('R06_waterfall:7', 1, 0.3), (u, t) => ({ y: 0.03 * Math.sin(t * 30) * pulse(u, 0, 1, 0.1, 0.2) }));
  A.kid.face(at('R06_waterfall:6', 0), 'look').face(at('R06_waterfall:7', 0, 0.3), 'wonder');
  // R07 sharing the snack -------------------------------------------------------------------------------------------------------------
  A.kid.walk(at('R07_snack:1', 0, 0.2), at('R07_snack:1', 1, 0.0), P(FA - 1.6, 4.0), { stepLen: 0.5 }).turn(at('R07_snack:1', 1, 0.05), 60, 0.5).face(at('R07_snack:2', 0), 'happy').hop(at('R07_snack:2', 0, -0.3), 0.45);
  const tOffer = at('R07_snack:3', 0, 0.2), tEat0 = at('R07_snack:4', 0, 0.0), tEat1 = at('R07_snack:4', 1, 0.2);
  A.kid.act(tOffer, at('R07_snack:4', 1, 0.6), (u) => { const k = pulse(u, 0, 1, 0.12, 0.1); return { armR: [62 * k, -6 * k], armL: [30 * k, 0] }; });
  A.horse.act(tEat0 - 0.4, tEat1, (u, t) => { const k = pulse(u, 0, 1, 0.15, 0.15); return { headPitch: 22 * k + 4 * Math.sin(t * 9) * k, lean: 8 * k }; }).face(tEat0, 'happy');
  A.horse.hops(at('R07_snack:4', 1, 0.3), 3, 0.38, 0.14).face(at('R07_snack:5', 0), 'happy');
  A.kid.face(at('R07_snack:6', 0), 'sad').act(at('R07_snack:6', 0), at('R07_snack:6', 1, 0.5), () => ({ headPitch: 10 }));
  const tGallop = at('R07_snack:7', 0, 2.2);
  A.horse.act(at('R07_snack:7', 0, 0.3), at('R07_snack:7', 0, 1.6), (u) => ({ headPitch: -18 * Math.sin(Math.PI * u), lean: -12 * Math.sin(Math.PI * u) }));
  A.horse.walk(tGallop, tGallop + 2.6, P(FA + 16, -7), { stepLen: 0.9, bob: 0.12, how: 'in' }).hide(tGallop + 2.7);
  A.kid.face(tGallop, 'look').act(tGallop, tGallop + 3, (u, t) => { const k = pulse(u, 0, 1, 0.1, 0.2); return { armR: [140 * k, 10 + 8 * Math.sin(t * 9) * k] }; });
  // R08 the empty road at dusk ----------------------------------------------------------------------------------------------------------
  const R8 = S.R08_road, R8t = R8.tIn;
  A.horse.hide(R8t); A.uni.hide(R8t + 0.2);
  A.kid.hide(R8t + 0.2).place(R8t + 0.3, P(F + 4.4, 10.2), -60).show(R8t + 0.3).face(R8t, 'tired');
  A.kid.act(R8t, at('R08_road:4', 1), () => ({ headPitch: 10 }));
  A.kid.face(at('R08_road:4', 0), 'sad').walk(at('R08_road:5', 0, 0.1), at('R08_road:5', 1, 0.4), P(F + 0.6, 10.1), { stepLen: 0.36, bob: 0.025 }).face(at('R08_road:5', 0), 'tired');
  A.kid.act(at('R08_road:5', 0), at('R08_road:6', 1, 0.5), () => ({ headPitch: 20, lean: 6 }));
  const blinks = []; for (let k = 0; k < 4; k++) blinks.push(at('R08_road:6', 0, 1.6 + k * 0.6));
  for (const tb of blinks) A.kid.face(tb, 'sleepy').face(tb + 0.28, 'tired');
  // R09 soft steps under the moon ---------------------------------------------------------------------------------------------------------
  const R9 = S.R09_steps, R9t = R9.tIn;
  A.kid.walk(at('R09_steps:2', 0, 0.0), at('R09_steps:3', 1, 0.0), P(F - 2.6, 10.0), { stepLen: 0.36, bob: 0.025 }).face(R9t, 'tired');
  A.kid.act(at('R09_steps:3', 0, 0.9), at('R09_steps:5', 1), () => ({ headPitch: -4 })).face(at('R09_steps:3', 0, 0.9), 'look');
  const tSteps0 = at('R09_steps:4', 0, 0.2), tSteps1 = at('R09_steps:5', 1, 0.0);
  A.uni.place(R9t + 0.5, P(F + 7.4, 6.9), -30).show(tSteps0 - 0.4).face(R9t, 'kind');      // out from behind the bush on "사박, 사박"
  A.uni.walk(tSteps0, tSteps1, P(F + 1.6, 10.0), { stepLen: 0.42, bob: 0.02 });
  const tTurn = at('R09_steps:5', 1, 0.15);
  A.kid.turn(tTurn, 60, 0.5).hop(tTurn, 0.5).face(tTurn + 0.25, 'wonder');
  A.uni.turn(tSteps1, -50, 0.6);
  // R10 the real unicorn -------------------------------------------------------------------------------------------------------------------
  const R10 = S.R10_unicorn;
  A.kid.face(R10.tIn, 'wonder'); A.uni.face(R10.tIn, 'kind').face(at('R10_unicorn:4', 0), 'happy');
  A.kid.face(at('R10_unicorn:3', 0), 'look').face(at('R10_unicorn:4', 0), 'happy').face(at('R10_unicorn:6', 0), 'wonder').hop(at('R10_unicorn:6', 0, -0.3), 0.5);
  A.kid.face(at('R10_unicorn:7', 0), 'happy');
  const tHug = at('R10_unicorn:8', 0, 0.3);
  A.kid.walk(tHug, tHug + 1.0, P(F - 0.5, 10.25), { stepLen: 0.45 }).act(tHug + 0.8, L('R10_unicorn:8').t1 + 2.5, (u) => { const k = pulse(u, 0, 1, 0.08, 0.15); return { armL: [96 * k, -18 * k], armR: [96 * k, -18 * k], headPitch: -10 * k }; }).face(tHug + 0.9, 'happy');
  A.uni.act(tHug + 0.8, L('R10_unicorn:8').t1 + 2.5, (u) => ({ headPitch: 26 * pulse(u, 0, 1, 0.12, 0.15) })).hop(tHug + 1.1, 0.5, 0.12);
  A.kid.hop(tHug + 1.1, 0.5, 0.12);
  // R11 home on the hill --------------------------------------------------------------------------------------------------------------------
  const R11 = S.R11_home, R11t = R11.tIn;
  A.kid.hide(R11t + 0.2).place(R11t + 0.3, P(M + 6.5, 1.6), -100).show(R11t + 2.6).face(R11t, 'happy');
  A.uni.hide(R11t + 0.2).place(R11t + 0.3, P(M + 9.0, 1.2), -100).show(R11t + 2.6).face(R11t, 'happy');
  A.kid.walk(at('R11_home:1', 0, 0.1), at('R11_home:1', 1, -0.2), P(M - 1.2, 3.4), { stepLen: 0.5 });
  A.uni.walk(at('R11_home:1', 0, 0.3), at('R11_home:1', 1, 0.0), P(M + 2.2, 3.2), { stepLen: 0.6 });
  A.kid.turn(at('R11_home:1', 1, -0.1), 60, 0.5); A.uni.turn(at('R11_home:1', 1, 0.1), -50, 0.6);
  A.kid.walk(at('R11_home:2', 0, 0.2), at('R11_home:2', 0, 1.3), P(M + 0.15, 3.35), { stepLen: 0.45 });
  const tPin = at('R11_home:2', 0, 3.3);
  A.kid.act(at('R11_home:2', 0, 1.5), at('R11_home:2', 1, 0.3), (u) => { const k = pulse(u, 0, 1, 0.2, 0.2); return { armR: [150 * k, -10 * k], headPitch: -16 * k }; });
  A.uni.act(at('R11_home:2', 0, 1.0), at('R11_home:2', 1, 0.4), (u) => ({ headPitch: 22 * pulse(u, 0, 1, 0.2, 0.2) })).face(tPin + 0.3, 'happy').hop(at('R11_home:4', 0, -0.25), 0.5, 0.15);
  // R_bed: at her window ----------------------------------------------------------------------------------------------------------------------
  const RB = S.R_bed, RBt = RB.tIn;
  const hh = world.home(), hy = 0.12, hx = hh.x, hz = hh.z;
  const inHouse = (lx, lz) => [hx + lx * Math.cos(hy) + lz * Math.sin(hy), Y0, hz - lx * Math.sin(hy) + lz * Math.cos(hy)];
  const WIN = inHouse(0.82, -0.62);
  A.kid.hide(RBt + 0.3).place(RBt + 0.4, WIN, deg(hy)).show(RBt + 0.5).face(RBt, 'sleepy').face(at('R_bed:1', 0, 0.8), 'dream');
  A.kid.face(at('R_bed:2', 0), 'dream').face(at('R_bed:4', 0), 'happy').face(at('R_bed:5', 0, 1.5), 'sleepy');
  A.uni.place(RBt + 0.4, P(M + 3.5, -3.0), -60).face(RBt, 'kind').face(at('R_bed:3', 0), 'happy');
  Object.values(A).forEach((m) => m.done());

  // ---- props: the flower, the thorns, the moon and its halo, sparkles, the star --------------------------------------------------------------
  const opts = (x, z) => ({ ...H.cardOpts(x, z, 1, null, 2), effects: 1, folds: [], contact: null, back: 'mirror' });
  const disc = (r, paint, name, x, z) => { const pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; pts.push([Math.cos(a) * r, r + Math.sin(a) * r]); } const m = makeCard(pts, { ...opts(x, z), paint }); m.name = name; return m; };
  const moon = new THREE.Group(); moon.name = 'moon'; H.scene.add(moon);
  const moonDisc = disc(1.7, (P) => { P.gradient('#f4e6a8', '#fff6d0', 0.6); P.glow((g) => { g.globalAlpha = 0.45; D2.ell(g, 0, 1.7, 1.6, 1.6); }); P.layer((g) => { for (const [x, y, r] of [[-0.5, 2.1, 0.32], [0.6, 1.3, 0.24], [0.1, 2.6, 0.18], [-0.2, 0.9, 0.2]]) D2.ell(g, x, y, r, r); }, '#e8d690', { depth: 0.5 }); P.innerShade('#8a7a3a', { alpha: 0.2, blurPx: 9 }); }, 'moon', F, -9);
  moon.add(moonDisc);
  const haloPts = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, r = i % 2 ? 2.5 : 3.0; haloPts.push([Math.cos(a) * r, 3.0 + Math.sin(a) * r]); }
  const halo = makeCard(haloPts, { ...opts(F, -9), paint: (P) => { P.fill('#f8eebc'); P.layer((g) => { for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; D2.ell(g, Math.cos(a) * 2.35, 3.0 + Math.sin(a) * 2.35, 0.09, 0.09); } }, '#fffbe6', { depth: 0.4 }); } });
  halo.position.set(0, -1.3, -0.12); halo.name = 'moon halo'; moon.add(halo);
  const MOON_X = F + 2.5, MOON_Z = -1.0;
  const starPts = (r, cy = r) => { const o = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; o.push([Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return o; };
  const starPaint = (P) => { P.fill('#f6d160'); P.layer((g) => D2.ell(g, -0.05, P.box.y0 + P.box.h * 0.55, P.box.w * 0.12, P.box.h * 0.12), '#fff3c0', { depth: 0.4 }); P.glow((g) => { g.globalAlpha = 0.8; D2.ell(g, 0, P.box.y0 + P.box.h * 0.5, P.box.w * 0.4, P.box.h * 0.4); }); };
  const sparkles = Array.from({ length: 7 }, (_, i) => { const m = makeCard(starPts(0.16), { ...opts(F, 10), paint: starPaint }); m.name = `sparkle ${i}`; m.visible = false; H.scene.add(m); return m; });
  const star = makeCard(starPts(0.55), { ...opts(M, -6), paint: starPaint }); star.name = 'the star'; star.visible = false; H.scene.add(star);
  H.glowing(moon); H.glowing(star); sparkles.forEach((m) => H.glowing(m));      // lit a little by night (the kit's glow maps)
  // the snack in the basket while she offers it (two rice cakes on the basket's rim)
  const snack = makeCard([[-0.16, 0], [0.16, 0], [0.18, 0.1], [0.08, 0.16], [-0.08, 0.16], [-0.18, 0.1]], { ...opts(FA, 4), paint: (P) => { P.fill('#f6e3c2'); P.layer((g) => { D2.ell(g, -0.07, 0.08, 0.07, 0.06); }, '#f2a6b8', { depth: 0.4 }); P.layer((g) => { D2.ell(g, 0.08, 0.08, 0.07, 0.06); }, '#9fd08a', { depth: 0.4 }); } });
  snack.name = 'snack'; snack.position.set(0, -0.27, 0.09); kid.basket.add(snack); snack.visible = false;
  // the red flower on the unicorn's mane (R11 on)
  const maneFlower = kid.flower.children[0].clone(); maneFlower.name = 'mane flower'; maneFlower.scale.setScalar(1.4); uni.head.add(maneFlower); maneFlower.position.set(0.24, 0.3, 0.02); maneFlower.visible = false;

  // ---- the sets -------------------------------------------------------------------------------------------------------------
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  const rise = (name, t, n = 3) => { stage.wave(name, t, true); flaps(t, n); };
  const fold = (name, t, n = 2) => { stage.wave(name, t, false, { spread: 0.8 }); flaps(t, n, 'paper.fold_down', -6); };
  rise('meadow', 0.3, 4); rise('meadowSky', 0.9, 1);
  fold('meadow', R2t + 0.1); fold('meadowSky', R2t + 0.1, 0); rise('cloud', R2t + 0.9);
  rise('sheepHome', at('R03_path:3', 0, -0.2), 2);
  fold('cloud', R4t + 0.1); fold('sheepHome', R4t + 0.1, 0); rise('forest', R4t + 0.9);
  fold('forest', R6t + 0.1); rise('falls', R6t + 0.9);
  fold('falls', R8t + 0.1); rise('forest', R8t + 0.9); rise('road', R8t + 1.2, 2);
  fold('forest', R11t + 0.1); fold('road', R11t + 0.1, 0); rise('meadow', R11t + 1.0); rise('meadowSky', R11t + 1.4, 1);
  H.lamp(...inHouse(0.6, -1.4).map((v, i) => (i === 1 ? 2.2 : v)), 1, 7);

  // ---- the light: day, night, morning, dusk -------------------------------------------------------------------------------------
  const NIGHT = { key: '#c8d4ff', ki: 1.75, dir: [-0.55, 0.85, 0.5], fill: '#8194d4', fi: 0.85, sky: '#6074c4', skyG: '#2a2c48', si: 0.8, leak: '#2a3a8a', wrap: 0.4, glow: 1.4, lamp: 4.5,
    post: { tint: [0.97, 0.98, 1.04], saturation: 1.04, haze: '#1a2a5a', hazeStart: 44, hazeEnd: 120, hazeAmount: 0.4, vignette: 0.14, vignetteColor: '#0a0c24', shadowTint: '#141c48' } };
  const DUSK = { key: '#ffb38a', ki: 3.0, dir: [-0.866, 0.42, 0.5], fill: '#7a6cb0', fi: 1.2, sky: '#b09cd0', skyG: '#5a4a78', si: 0.95, leak: '#6a4a8a', glow: 1.1, lamp: 3,
    post: { tint: [1.02, 0.97, 1.0], saturation: 0.96, haze: '#c98fa0', hazeStart: 44, hazeEnd: 120, hazeAmount: 0.3, vignette: 0.12, vignetteColor: '#1a1430', shadowTint: '#1e2050' } };
  const MORN = { key: '#ffd2a0', ki: 3.2, dir: [-0.85, 0.55, 0.5], fill: '#c4c4dc', fi: 0.85, sky: '#ffe8cc', skyG: '#8a7a70', si: 0.45, leak: '#8f5034', post: { tint: [1.02, 0.99, 0.98], saturation: 1.0 } };
  const MOOD = { R01_hill: 'day', R02_cloudland: 'day', R03_path: 'day', R04_forest: NIGHT, R05_antlers: NIGHT, R06_waterfall: MORN, R07_snack: 'day', R08_road: DUSK, R09_steps: NIGHT, R10_unicorn: NIGHT, R11_home: MORN, R_bed: NIGHT };
  const EXPO = (m) => (m === NIGHT ? 0.98 : m === DUSK ? 0.92 : m === MORN ? 0.86 : 0.82);
  const moodKeys = tl.scenes.map((s, i) => ({ t0: i ? s.tIn + 0.2 : -1, t1: i ? s.tIn + Math.max(1.2, s.lead - 0.6) : 0, from: i ? MOOD[tl.scenes[i - 1].key] : MOOD[s.key], to: MOOD[s.key] }));
  // R09: dusk deepens into the moon night over the first line; R_bed: the window light goes out at the end
  const moodAt = (t) => { let k = moodKeys[0]; for (const q of moodKeys) { if (q.t0 <= t) k = q; else break; } return [k.from, k.to, k.t1 > k.t0 ? ease.io(clamp((t - k.t0) / (k.t1 - k.t0))) : 1]; };
  let moodLast = '';
  const applyMood = (t) => {
    const [a, b, k] = moodAt(t), key = `${tl.scenes.findIndex((s) => MOOD[s.key] === a)}|${tl.scenes.findIndex((s) => MOOD[s.key] === b)}|${k.toFixed(3)}`;
    if (key !== moodLast) { H.mixMood(a, b, k); moodLast = key; }
    const dim = t > at('R_bed:5', 0, 2.0) ? 1 - ease.io(clamp((t - at('R_bed:5', 0, 2.0)) / 2.0)) : 1;
    for (const Lp of H.lampLights || []) Lp.intensity = (b === NIGHT ? 4.5 * k : 0) * (t > RBt ? dim : 0) * Lp.userData.k;
  };

  // ---- one moment: pose everyone ------------------------------------------------------------------------------------------------
  const KID_EMO = { happy: 'happy', sad: 'sad', toneup: 'wonder' }, BEAST_EMO = { happy: 'happy', sad: 'sad', toneup: 'wow' };
  const camPos = (t) => (camRef.cam ? camRef.cam.place(camRef.cam.pose(t)) : [0, 20, 40]);
  const posOf = (who, t) => A[who].at(t).p;
  const headOf = (who, t) => { const p = posOf(who, t); return [p[0], p[1] + HEAD[who], p[2]]; };
  const lookYaw = (who, st, t) => {          // the head turns to whoever speaks, else to the lens (averaged: no snaps)
    let sx = 0, sz = 0;
    for (let i = 0; i < 5; i++) {
      const tt = t - i * 0.12, sp = D.speaking(tt), other = sp && sp.who !== who && A[sp.who] && A[sp.who].at(tt).vis;
      const tgt = other ? headOf(sp.who, tt) : camPos(tt), p = A[who].at(tt).p;
      const a = Math.atan2(tgt[0] - p[0], tgt[2] - p[2]) - rad(A[who].at(tt).yaw);
      sx += Math.cos(a); sz += Math.sin(a);
    }
    return clamp(deg(Math.atan2(sz, sx)), -62, 62);
  };
  const update = (t) => {
    applyMood(t);
    const sp = D.speaking(t);
    for (const who of Object.keys(A)) {
      const st = A[who].at(t), b = body[who];
      b.group.visible = st.vis;
      if (!st.vis) continue;
      b.group.position.set(...st.p); b.group.rotation.y = rad(st.yaw);
      const speaks = sp && sp.who === who, emo = speaks && sp.seg.emotion ? (who === 'kid' ? KID_EMO : BEAST_EMO)[sp.seg.emotion] : null;
      b.setFace(emo || st.face, speaks ? sp.open : false);
      const yawH = lookYaw(who, st, t) * (st.pose.headYawK ?? 0.85), nod = speaks ? 3 * sp.level : 0;
      if (who === 'kid') {
        const s = st.moving ? Math.sin(st.phase) : 0;
        b.pose({ y: st.pose.y || 0, lean: (st.pose.lean || 0) + (st.moving ? 4 : 0), headYaw: yawH, headPitch: (st.pose.headPitch ?? 0) + nod, headRoll: 2 * Math.sin(t * 0.8),
          armL: st.pose.armL || [st.moving ? -22 * s : 4 + 2 * Math.sin(t * 1.3), 0], armR: st.pose.armR || [st.moving ? 22 * s : 6, 0], step: s, basket: t < RBt });
      } else {
        b.pose({ y: st.pose.y || 0, lean: st.pose.lean || 0, headYaw: yawH, headPitch: (st.pose.headPitch ?? 0) + nod + 2 * Math.sin(t * 1.1), gait: st.phase, stride: st.moving ? 1 : 0, tail: 8 * Math.sin(t * 2.1), ear: st.pose.ear || 0, kneel: st.pose.kneel || 0 });
      }
    }
    // the thorns come out one by one; the flower; the snack
    deer.thorns.forEach((th, i) => { th.visible = t < tThorn[i]; });
    kid.flower.visible = t >= tFlower && t < tPin;
    maneFlower.visible = t >= tPin;
    snack.visible = t >= tOffer - 0.2 && t < tEat1;
    // the moon rises in R09 and stays for R10; its halo turns in under "달빛 아래"
    const mUp = t < R9t ? 0 : ease.io(clamp((t - at('R09_steps:1', 0, 0.2)) / 3.4));
    moon.visible = t >= R9t - 0.1 && t < R11t + 0.5;
    moon.position.set(MOON_X, lerp(-3.6, 4.9, mUp), MOON_Z);       // up out of a slot in the page
    const hk = ease.back(clamp((t - at('R10_unicorn:1', 0, 0.3)) / 0.9)); halo.visible = t > at('R10_unicorn:1', 0, 0.3); halo.rotation.y = (1 - hk) * Math.PI / 2;
    // sparkles round the unicorn (R10:7 on, and at its hug)
    const sp0 = at('R10_unicorn:7', 0, 0.1), up = uni.group.position;
    sparkles.forEach((s, i) => { const t0 = sp0 + i * 0.32, k = clamp((t - t0) / 1.6); s.visible = t > t0 && t < L('R10_unicorn:8').t1 + 1.5; const a = i * 0.9 + t * 0.4, r = 1.3 + 0.25 * Math.sin(i * 2.1);
      s.position.set(up.x + Math.cos(a) * r, 1.6 + i * 0.22 + 0.5 * ease.out(k), up.z + Math.sin(a) * r * 0.5 + 0.4); s.rotation.set(0, Math.sin(t * 2 + i) * 0.6, t * 0.6 + i); });
    // the star over the hill at bedtime
    const sk = ease.back(clamp((t - at('R_bed:4', 0, 2.4)) / 0.9)); star.visible = t > at('R_bed:4', 0, 2.4); star.position.set(M + 3.2, 5.6, -4.4); star.rotation.set(0, (1 - sk) * Math.PI / 2, Math.sin(t * 1.4) * 0.1);
    // the bare tree in the wind (R08), the bush the unicorn steps out of (R09)
    const gust = pulse(t, at('R08_road:3', 0, -0.3), at('R08_road:3', 1, 0.8), 0.6, 1.0);
    for (const h of stage.sets.road || []) h.sway += 0.04 * gust * Math.sin(t * 7 + h.x);
    const rb = world.roadBush(); if (rb) rb.sway += 0.03 * pulse(t, tSteps0 - 0.6, tSteps0 + 1.4, 0.3, 0.6) * Math.sin(t * 14);
  };

  // ---- the lens -------------------------------------------------------------------------------------------------------------------
  const smooth = (who, t, w = 0.6) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = headOf(who, t - w * i / 4); o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };
  const mid = (a, b, k = 0.5) => (t) => { const p = smooth(a, t), q = smooth(b, t); return [lerp(p[0], q[0], k), lerp(p[1], q[1], k) - 0.3, lerp(p[2], q[2], k)]; };
  const on = (who, dy = -0.15) => (t) => { const p = smooth(who, t); return [p[0], p[1] + dy, p[2]]; };
  const base = { band: 0.36, ramp: 0.3, blur: 15, exposure: 0.82, near: 1 };
  const expo = (key) => EXPO(MOOD[key]);
  const shots = [];
  const shot = (t, o, key) => shots.push({ t, move: 1.8, exposure: expo(key), drift: { dist: -0.1, yaw: 0.15 }, ...o });
  const wide = (key, cx, o = {}) => shot(S[key].tIn + 0.05, { name: `wide: ${key}`, move: S[key].lead > 3 ? S[key].lead - 0.6 : 1.6, at: [cx, 1.6, 2.2], yaw: -4, pitch: 36, dist: 36, band: 0.34, drift: { dist: -0.25, yaw: 0.1 }, ...o }, key);
  // R01
  shot(0, { name: 'the meadow rises', move: 0, at: [M + 0.5, 1.8, 0.8], yaw: -6, pitch: 40, dist: 40, drift: { dist: -0.5, yaw: 0.12 } }, 'R01_hill');
  shot(at('R01_hill:1', 0, -0.6), { name: 'on the hill, looking up', at: on('kid', -0.3), yaw: 8, pitch: 20, dist: 12, band: 0.4 }, 'R01_hill');
  shot(at('R01_hill:2', 0, -0.4), { name: 'the clouds (a horn!)', at: [M + 6.5, 2.2, -4.5], yaw: -6, pitch: 22, dist: 17, band: 0.42, drift: { dist: -0.12, yaw: -0.25 } }, 'R01_hill');
  shot(at('R01_hill:3', 0, -0.5), { name: 'she says to herself', at: on('kid', -0.25), yaw: -12, pitch: 18, dist: 9.5, band: 0.42 }, 'R01_hill');
  shot(at('R01_hill:5', 0, -0.3), { name: 'the flower', at: on('kid', -0.8), yaw: 14, pitch: 26, dist: 9, band: 0.44 }, 'R01_hill');
  shot(at('R01_hill:6', 0, -0.4), { name: 'to cloud land', at: on('kid', -0.3), yaw: 4, pitch: 20, dist: 11, band: 0.42 }, 'R01_hill');
  shot(at('R01_hill:7', 0, -0.2), { name: 'up the hill', at: (t) => { const p = smooth('kid', t, 1); return [p[0] - 1, 1.6, p[2] - 1]; }, yaw: -10, pitch: 30, dist: 22, band: 0.4, drift: { dist: -0.1, yaw: 0.2 } }, 'R01_hill');
  // R02
  wide('R02_cloudland', CL, { at: [CL, 1.6, 1.6], dist: 34 });
  shot(at('R02_cloudland:1', 0, 0.4), { name: 'she arrives', at: mid('kid', 'sheep', 0.35), yaw: 6, pitch: 24, dist: 19, band: 0.4 }, 'R02_cloudland');
  shot(at('R02_cloudland:2', 0, -0.3), { name: 'a sheep alone on a cloud', at: on('sheep', -0.2), yaw: -8, pitch: 18, dist: 9.5, band: 0.44 }, 'R02_cloudland');
  shot(at('R02_cloudland:5', 0, -0.3), { name: 'arms open under the cloud', at: mid('kid', 'sheep'), yaw: 4, pitch: 20, dist: 13.5, band: 0.44 }, 'R02_cloudland');
  shot(at('R02_cloudland:7', 0, -0.4), { name: 'the jump', at: mid('kid', 'sheep'), yaw: 10, pitch: 20, dist: 11.5, band: 0.46, move: 1.0 }, 'R02_cloudland');
  shot(at('R02_cloudland:8', 0, 1.6), { name: 'into her arms', at: mid('kid', 'sheep'), yaw: 2, pitch: 20, dist: 9.5, band: 0.46 }, 'R02_cloudland');
  // R03
  shot(R3.tIn + 0.1, { name: 'the cloud path', at: mid('kid', 'sheep'), yaw: 8, pitch: 24, dist: 15, band: 0.44, move: 1.2, drift: { dist: -0.05, yaw: 0.15 } }, 'R03_path');
  shot(at('R03_path:3', 0, -0.2), { name: 'a little roof far off', at: [CL + 9, 1.6, -1.0], yaw: -10, pitch: 24, dist: 18, band: 0.4, move: 2.2 }, 'R03_path');
  shot(at('R03_path:5', 0, 0.2), { name: 'the sheep goes home', at: [CL + 8.6, 1.4, 0.6], yaw: 6, pitch: 28, dist: 19, band: 0.42, drift: { dist: -0.15, yaw: 0.2 } }, 'R03_path');
  // R04
  wide('R04_forest', F, { at: [F - 2, 1.6, 1.4], dist: 32, pitch: 38 });
  shot(at('R04_forest:2', 0, -0.3), { name: 'starlight through the leaves', at: [F - 2, 2.6, -3], yaw: -14, pitch: 26, dist: 20, band: 0.4, drift: { dist: -0.1, yaw: 0.3 } }, 'R04_forest');
  shot(at('R04_forest:3', 0, -0.3), { name: 'she meets the hurt deer', at: mid('kid', 'deer'), yaw: 4, pitch: 20, dist: 15, band: 0.44 }, 'R04_forest');
  shot(at('R04_forest:5', 0, -0.2), { name: 'thorns in the leg', at: (t) => { const p = posOf('deer', t); return [p[0] + 0.6, 0.8, p[2] + 0.3]; }, yaw: 14, pitch: 18, dist: 6.5, band: 0.5 }, 'R04_forest');
  shot(at('R04_forest:6', 0, 1.6), { name: 'out they come', at: mid('kid', 'deer', 0.6), yaw: 10, pitch: 22, dist: 9.5, band: 0.5 }, 'R04_forest');
  shot(at('R04_forest:7', 0, -0.2), { name: 'all three', at: mid('kid', 'deer'), yaw: 2, pitch: 20, dist: 12, band: 0.46 }, 'R04_forest');
  // R05
  shot(S.R05_antlers.tIn + 0.1, { name: 'beside the deer', at: mid('kid', 'deer'), yaw: -6, pitch: 22, dist: 14, band: 0.44, move: 1.2 }, 'R05_antlers');
  shot(at('R05_antlers:2', 0, -0.2), { name: 'the small antlers', at: (t) => { const p = smooth('deer', t); return [p[0], p[1] + 0.35, p[2]]; }, yaw: -16, pitch: 16, dist: 6.8, band: 0.5 }, 'R05_antlers');
  shot(at('R05_antlers:4', 0, 1.2), { name: 'the deer goes', at: [F + 4, 1.4, 1.2], yaw: 4, pitch: 30, dist: 20, band: 0.4 }, 'R05_antlers');
  // R06
  wide('R06_waterfall', FA, { at: [FA, 2.4, 0.4], dist: 38, pitch: 32 });
  shot(at('R06_waterfall:3', 0, -0.2), { name: 'before the falls', at: mid('kid', 'horse', 0.3), yaw: 6, pitch: 22, dist: 20, band: 0.4 }, 'R06_waterfall');
  shot(at('R06_waterfall:4', 0, -0.4), { name: 'the rainbow and the horse', at: [FA + 1, 3.6, -3.5], yaw: -4, pitch: 18, dist: 24, band: 0.36, drift: { dist: -0.25, yaw: 0.1 } }, 'R06_waterfall');
  shot(at('R06_waterfall:5', 0, 0.6), { name: 'spray and colours', at: [FA - 0.5, 2.2, -2.5], yaw: 10, pitch: 16, dist: 16, band: 0.4, drift: { dist: -0.1, yaw: -0.3 } }, 'R06_waterfall');
  shot(at('R06_waterfall:6', 0, -0.4), { name: 'the hungry horse', at: on('horse', -0.6), yaw: -8, pitch: 18, dist: 10.5, band: 0.44 }, 'R06_waterfall');
  shot(at('R06_waterfall:8', 0, -0.2), { name: 'looking at the basket', at: mid('kid', 'horse'), yaw: 4, pitch: 22, dist: 17, band: 0.44 }, 'R06_waterfall');
  // R07
  shot(S.R07_snack.tIn + 0.1, { name: 'kid and horse', at: mid('kid', 'horse'), yaw: 2, pitch: 22, dist: 14.5, band: 0.44, move: 1.2 }, 'R07_snack');
  shot(at('R07_snack:3', 0, -0.2), { name: 'the snack in halves', at: mid('kid', 'horse', 0.45), yaw: 12, pitch: 22, dist: 10, band: 0.48 }, 'R07_snack');
  shot(at('R07_snack:7', 0, 1.2), { name: 'off past the rainbow', at: [FA + 5, 2.2, -1.5], yaw: 2, pitch: 26, dist: 26, band: 0.38, drift: { dist: 0.2, yaw: 0.1 } }, 'R07_snack');
  // R08
  wide('R08_road', F, { at: [F + 2, 1.6, 7.5], dist: 30, pitch: 30, yaw: 6 });
  shot(at('R08_road:2', 0, -0.2), { name: 'the empty road', at: on('kid', -0.5), yaw: 18, pitch: 22, dist: 15, band: 0.42 }, 'R08_road');
  shot(at('R08_road:3', 0, -0.4), { name: 'the bare tree in the wind', at: [F - 7, 2.8, 8.2], yaw: -10, pitch: 18, dist: 15, band: 0.42, drift: { dist: -0.1, yaw: 0.3 } }, 'R08_road');
  shot(at('R08_road:5', 0, -0.2), { name: 'trudging', at: on('kid', -0.4), yaw: 24, pitch: 20, dist: 11.5, band: 0.44, drift: { dist: -0.05, yaw: -0.2 } }, 'R08_road');
  // R09
  shot(R9t + 0.1, { name: 'the moon comes up', at: [F + 1.5, 4.6, 2], yaw: -4, pitch: 14, dist: 30, band: 0.36, move: 2.2, drift: { dist: -0.15, yaw: 0.05 } }, 'R09_steps');
  shot(at('R09_steps:2', 0, -0.2), { name: 'she walks on', at: on('kid', -0.4), yaw: 20, pitch: 20, dist: 12, band: 0.44 }, 'R09_steps');
  shot(at('R09_steps:4', 0, -0.3), { name: 'soft steps behind her', at: mid('kid', 'uni', 0.6), yaw: 10, pitch: 20, dist: 15, band: 0.42, drift: { dist: -0.12, yaw: 0.1 } }, 'R09_steps');
  shot(at('R09_steps:5', 1, -0.2), { name: 'she turns', at: mid('kid', 'uni'), yaw: 4, pitch: 18, dist: 11.5, band: 0.46, move: 1.2 }, 'R09_steps');
  // R10
  shot(R10.tIn + 0.1, { name: 'a white unicorn under the moon', at: (t) => { const p = smooth('uni', t); return [p[0] - 0.8, 3.2, p[2] - 2]; }, yaw: -6, pitch: 8, dist: 24, band: 0.42, move: 1.3, drift: { dist: -0.15, yaw: 0.1 } }, 'R10_unicorn');
  shot(at('R10_unicorn:7', 0, -0.2), { name: 'sparkling', at: mid('kid', 'uni'), yaw: 6, pitch: 16, dist: 11, band: 0.46 }, 'R10_unicorn');
  shot(at('R10_unicorn:8', 0, -0.2), { name: 'the hug', at: mid('kid', 'uni', 0.6), yaw: 12, pitch: 18, dist: 10, band: 0.48 }, 'R10_unicorn');
  // R11
  wide('R11_home', M, { at: [M + 1.5, 1.6, 1.8], dist: 32, pitch: 34 });
  shot(at('R11_home:2', 0, -0.3), { name: 'the flower in the mane', at: mid('kid', 'uni', 0.6), yaw: 10, pitch: 18, dist: 10.5, band: 0.48 }, 'R11_home');
  shot(at('R11_home:3', 0, -0.3), { name: 'the two on the hill', at: mid('kid', 'uni'), yaw: -4, pitch: 22, dist: 14, band: 0.44 }, 'R11_home');
  // R_bed
  shot(RBt + 0.05, { name: 'night: her window', move: RB.lead - 0.5, at: [WIN[0] + 0.3, 1.9, WIN[2]], yaw: 6, pitch: 12, dist: 11, band: 0.42 }, 'R_bed');
  shot(at('R_bed:3', 0, -0.4), { name: 'the unicorn on the hill', at: on('uni', -0.5), yaw: -14, pitch: 14, dist: 12, band: 0.44 }, 'R_bed');
  shot(at('R_bed:4', 0, -0.3), { name: 'the window, the hill, the star', at: [M - 2.0, 2.6, -4.6], yaw: 2, pitch: 14, dist: 20, band: 0.4, drift: { dist: -0.1, yaw: 0.05 } }, 'R_bed');
  shot(at('R_bed:5', 0, -0.2), { name: 'asleep: the light goes out', at: [WIN[0] + 0.3, 1.9, WIN[2]], yaw: 4, pitch: 12, dist: 10, band: 0.42, drift: { dist: 0.3, yaw: 0 } }, 'R_bed');
  // every character line: the lens on the speaker (narration shots that would cut into one give way)
  const sceneOf = (t) => D.sceneAt(t).key;
  const speakerShots = [];
  for (const g of tl.segs) if (A[g.who]) {
    const who = g.who, other = { kid: null }[who];
    const dist = who === 'sheep' ? 8.5 : who === 'kid' ? 9.5 : 11;
    const facing = (t) => A[who].at(t).yaw;
    const y0 = facing(g.t0);
    speakerShots.push({ t: g.t0 - 0.45, move: 0.9, name: `${who}: ${g.text.slice(0, 14)}`, at: on(who, who === 'kid' ? -0.2 : -0.35), yaw: clamp(((y0 + 540) % 360) - 180, -28, 28) * 0.5, pitch: 16, dist, band: 0.46, exposure: expo(sceneOf(g.t0)), drift: { dist: -0.04, yaw: 0.1 }, seg: [g.t0 - 0.3, g.t1] });
  }
  const busy = (t) => speakerShots.some((s) => t > s.seg[0] - 0.9 && t < s.seg[1]);
  const all = [...shots.filter((s) => !busy(s.t) || s.t === 0), ...speakerShots].sort((a, b) => a.t - b.t);

  // ---- the sound -----------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -6, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0.2, R4t + 0.6, { gain_db: -8, fadeIn: 2.0, fadeOut: 1.6 });
  D.loop('amb.birds_day', R6t + 1.0, R8t + 0.6, { gain_db: -8, fadeIn: 2.0, fadeOut: 1.6 });
  D.loop('amb.birds_day', R11t + 1.0, RBt + 0.6, { gain_db: -8, fadeIn: 2.0, fadeOut: 1.6 });
  D.loop('music.home', 0.4, R4t + 0.6, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', R6t + 1.2, R8t + 0.4, { gain_db: -8, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', at('R10_unicorn:1', 0, -0.2), END - 0.6, { gain_db: -6, fadeIn: 2.4, fadeOut: 3.0 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -5 }); D.sound('spk.bird_robin', R6t + 2.6, { gain_db: -5 }); D.sound('spk.bird_finch', R11t + 3.0, { gain_db: -5 });
  D.sound('ui.pop', tFlower, { gain_db: -6 });
  D.sound('wc.boing', tJump, { gain_db: -6 }); D.sound('rp.slide', tSlide, { gain_db: -4 }); D.sound('paper.pat', tSlide + 1.4, { gain_db: -2 });
  for (let k = 0; k < 6; k++) D.sound('paper.pat', at('R03_path:2', 0, 0.4 + k * 0.7 + 0.42), { gain_db: -8 - k });
  tThorn.forEach((tt) => D.sound('ui.pop', tt, { gain_db: -7 }));
  D.sound('tn.rustle', tGo + 0.4, { gain_db: -8 });
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', tGallop + 0.2 + k * 0.36, { gain_db: -4 - k * 1.5, rate: 1.2 });
  D.sound('amb.gust', at('R08_road:3', 0, -0.4), { gain_db: -3 });
  D.sound('sm.paper_rustle', at('R09_steps:1', 0, 0.2), { gain_db: -6 });
  D.sound('wg.tiptoe', tSteps0, { gain_db: -3 }); D.sound('tn.rustle', tSteps0 - 0.3, { gain_db: -7 });
  D.sound('ui.pop', at('R10_unicorn:7', 0, 0.2), { gain_db: -8 });
  D.sound('ui.pop', at('R_bed:4', 0, 2.4), { gain_db: -8 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => {
    const b = body[who];
    if (who === 'kid') return [[0, 0.3, 0.14], [-0.17, 0.32, 0.14], [0.17, 0.32, 0.14], [0, 0.12, 0.2]].map((p) => b.headPoint(p[0], p[1], p[2], _h).toArray());
    return [[0, -0.05, 0.1], [-0.15, 0.1, 0.1], [0.15, 0.1, 0.1], [0, -0.3, 0.15]].map((p) => b.headPoint(p[0], p[1], p[2], _h).toArray());
  };
  return { update, shots: all, base, speakerPoint, setCam: (c) => { camRef.cam = c; }, A, spots: { win: WIN } };
}
