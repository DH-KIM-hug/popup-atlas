// 구두장이와 요정 / staging: where everyone is, what they do, what the lens shows and what sounds, as pure functions of
// the tale time. Every time comes from the timeline (the measured clips), so a re-timed line moves its action with it.
//   R01 village at dusk -> the shop: the last leather, cut out; he goes to bed        (village, shop)
//   R02-R04 mornings: the shoes are made; customers pay well; two pairs, four; the shelf fills; he pairs them (shop)
//   R05-R06 Christmas eve: the candle, hiding behind the coat; at midnight two elves in rags sew and hammer (shop, night)
//   R07-R09 the wife's plan; little clothes and little shoes; the gifts on the table; hiding again          (shop)
//   R10-R11 the elves find the clothes, dress, sing, dance over the chair and the bench and out of the door (shop, night)
//   R12 they never came back; Christmas morning: the couple wave from the lit shop window       (shop, village)
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { EMO } from './person.js';
import { VIL, SHOP_TOP } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

/** Timing the tale adds to the measured clips: the opening, the folds between scenes, room for an action. */
export const STAGING = {
  opening: 3.6,
  leads: { R02: 3.4, R03: 2.6, R04: 3.0, R05: 3.4, R06: 3.4, R07: 3.4, R08: 2.8, R09: 3.0, R10: 3.4, R11: 1.6, R12: 3.0 },
  pads: { 'R01:1': { post: 1.4 }, 'R01:6': { post: 0.8 }, 'R03:1': { post: 0.8 }, 'R04:2': { post: 0.6 }, 'R06:2': { post: 0.6 }, 'R06:3': { post: 0.4 }, 'R06:7': { post: 1.0 },
    'R10:1': { post: 0.8 }, 'R10:7': { post: 0.4 }, 'R11:1': { post: 0.6 }, 'R11:3': { post: 1.2 }, 'R12:2': { post: 1.8 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, cast, world }) {
  const at = D.at, tl = D.timeline, S = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration, P = world.props;
  const v3 = (v) => [v.x, v.y, v.z], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const T0 = (k) => S(k).tIn, TF = (k) => S(k).tFirst;
  const l0 = (id, off = 0) => L(id).t0 + off, l1 = (id, off = 0) => L(id).t1 + off;

  // ---- spots (the shop's room; y is the floor) ------------------------------------------------------------------------
  const TOP = SHOP_TOP;
  const SP = {
    work: [-0.4, 0, -2.85], wTable: [3.0, 0, -2.7], wFront: [1.4, 0, 0.9], sFront: [-1.6, 0, 0.8],
    door: [-10.0, 0, 0.0], outside: [-12.4, 0, 0.4], inDoor: [-8.6, 0, 0.1],
    cust: [-4.4, 0, -0.5], custB: [-5.4, 0, -0.9], custC: [-3.4, 0, 0.7],
    hideS: [2.75, 0, -4.15], hideW: [6.15, 0, -4.15], peekS: [2.8, 0, -3.5], peekW: [6.4, 0, -3.5],
    shelf: [-6.5, 0, -2.85], bench: [-5.7, 0.74, 1.6], bed: [8.0, 1.15, -0.6], bedSide: [6.2, 0, -1.2],
    elfA: [-1.7, TOP, -0.9], elfB: [0.1, TOP, -0.9], tableFoot: [-3.7, 0, -0.4], tableFootB: [-3.5, 0, 0.3],
    win: [VIL[0] + 1.3, 0, VIL[1] - 1.2], winW: [VIL[0] + 2.75, 0, VIL[1] - 1.2],
  };

  // ---- a character's blocks: from t0 on, fn(t) -> { p, yaw (deg, 0 = toward the lens), face, pose, hide, lie } -------------
  const BL = {}; for (const k of Object.keys(cast)) BL[k] = [];
  const blk = (who, t0, fn) => BL[who].push([t0, typeof fn === 'function' ? fn : () => fn]);
  const stand = (who, t0, p, yaw = 0, pose = {}, face = null) => blk(who, t0, { p, yaw, pose, face });
  const hide = (who, t0) => blk(who, t0, { p: [0, -50, 0], yaw: 0, hide: true });
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  /** Walk (or run) along points between t0 and t1; ends facing endYaw. kid = small quick steps. */
  const walk = (who, t0, t1, pts, { endYaw = null, run = false, face = null, bob = null } = {}) => {
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const total = len[len.length - 1] || 1e-6, stepLen = cast[who].height * (run ? 0.42 : 0.3), B = bob ?? cast[who].height * (run ? 0.05 : 0.025);
    blk(who, t0, (t) => {
      const k = ease.io(clamp((t - t0) / (t1 - t0))), d = k * total; let i = 1; while (i < pts.length - 1 && len[i] < d) i++;
      const u = clamp((d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])), p = mix3(pts[i - 1], pts[i], u), mv = t < t1 && t > t0 ? 1 : 0, s = d / stepLen;
      const dir = yawTo(pts[i - 1], pts[i]), yaw = t >= t1 && endYaw !== null ? endYaw : (t > t1 - 0.4 && endYaw !== null ? deg(lerpAngle(rad(dir), rad(endYaw), clamp((t - t1 + 0.4) / 0.4))) : dir);
      return { p: [p[0], p[1] + mv * B * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw, face, pose: { step: mv * Math.sin(Math.PI * s), lean: mv * (run ? 12 : 4), armL: [mv * (run ? 40 : 22) * Math.sin(Math.PI * s), 4], armR: [-mv * (run ? 40 : 22) * Math.sin(Math.PI * s), 4] } };
    });
    return t1;
  };
  /** Hops through points between t0 and t1 (each a parabola `h` high). */
  const hopAlong = (who, t0, t1, pts, { h = 0.8, face = 'joy', endYaw = null } = {}) => {
    const n = pts.length - 1, per = (t1 - t0) / n;
    blk(who, t0, (t) => {
      const k = Math.min(n - 1, Math.floor((t - t0) / per)), u = clamp((t - t0) / per - k), a = pts[k], b = pts[k + 1], w = 0.18, v = u < w ? 0 : (u - w) / (1 - w), e = ease.io(v);
      const done = t >= t1, p = done ? pts[n] : [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + h * 4 * v * (1 - v), lerp(a[2], b[2], e)], air = done ? 0 : Math.sin(Math.PI * v);
      return { p, yaw: done && endYaw !== null ? endYaw : yawTo(a, b), face, pose: { lean: 10 * air - 10 * (u < w ? Math.sin(Math.PI * u / w) : 0), armL: [60 * air, 30 * air], armR: [60 * air, 30 * air], step: 0.6 * air } };
    });
    return t1;
  };

  // ======== the story, scene by scene ===========================================================================================
  for (const k of Object.keys(cast)) hide(k, 0);
  // R01: the village at dusk; then the room: the last leather; cut out in the evening; he goes to bed
  const r1 = T0('R01');
  walk('shoe', l0('R01:2', 1.2), l0('R01:2', 4.6), [[7.0, 0, 0.6], [3.4, 0, -2.6], SP.work], { endYaw: 0, face: 'tired' });
  stand('shoe', l0('R01:2', 4.6), SP.work, 0, { sit: 0, armL: [30, 0], armR: [30, 0], headPitch: 14 }, 'tired');
  stand('shoe', l0('R01:3', -0.4), SP.work, 0, { sit: 0, armL: [40, 8], armR: [44, 8], headPitch: 4 });
  blk('shoe', l0('R01:4', 0.3), (t) => ({ p: SP.work, yaw: 0, face: 'calm', pose: { sit: 0, armL: [50, 10], armR: [62 + 18 * Math.sin(t * 7), 10 - 10 * Math.sin(t * 7)], headPitch: 22 } }));   // cutting
  blk('shoe', l0('R01:5', -0.3), (t) => ({ p: SP.work, yaw: 0, face: t > l0('R01:5', 2.2) && t < l1('R01:5', -0.2) ? 'yawn' : 'tired', pose: { sit: 0, armL: [20, 6], armR: [t > l0('R01:5', 2.2) ? 150 : 30, 12], headPitch: t > l0('R01:5', 2.2) ? -16 : 4 } }));
  walk('shoe', l1('R01:5', 0.3), l0('R01:6', 1.6), [SP.work, [2.6, 0, -3.4], SP.bedSide], { face: 'tired' });
  blk('shoe', l0('R01:6', 1.6), (t) => ({ p: SP.bed, yaw: 0, face: 'sleep', lie: 1, pose: { y: 0.004 * Math.sin(t * 2) } }));
  // R02: morning; he gets up, sits at the table: the shoes are made!
  const r2 = T0('R02');
  walk('shoe', TF('R02') + 0.4, l1('R02:1', -0.6), [SP.bedSide, [2.6, 0, -3.4], SP.work], { face: 'calm', endYaw: 0 });
  stand('shoe', l1('R02:1', -0.6), SP.work, 0, { sit: 0, armL: [30, 4], armR: [30, 4] });
  blk('shoe', l0('R02:2', 0.6), (t) => ({ p: SP.work, yaw: 0, face: 'surprised', pose: { sit: 0, armL: [70, 26], armR: [70, 26], headPitch: 16, y: 0.02 * pulse(t, l0('R02:2', 0.6), l0('R02:2', 1.2)) } }));
  blk('shoe', l0('R02:4', 0.2), (t) => ({ p: SP.work, yaw: 0, face: 'happy', pose: { sit: 0, armL: [86, -8], armR: [86, -8], headPitch: -4, headYaw: 14 * Math.sin(t * 1.6), headRoll: 6 * Math.sin(t * 1.1) } }));
  stand('shoe', l1('R02:5', 0.1), SP.work, -10, { sit: 0, armL: [40, 4], armR: [40, 4], headYaw: 30 }, 'happy');
  walk('wife', l0('R02:4', 0.5), l0('R02:6', -0.2), [[8.4, 0, 0.8], [5.0, 0, -1.6], SP.wTable], { endYaw: -40, face: 'calm' });
  stand('wife', l0('R02:6', -0.2), SP.wTable, -40, { armL: [60, 20], armR: [60, 20], headYaw: 20 });
  // R03: a customer comes in: such fine shoes! he pays well; leather for two pairs, cut in the evening
  walk('wife', T0('R03'), TF('R03') + 1.5, [SP.wTable, [5.5, 0, -1.5], [8.6, 0, 0.9]], {});
  hide('wife', TF('R03') + 1.6);
  stand('shoe', T0('R03'), SP.work, 0, { sit: 0, armL: [30, 4], armR: [30, 4], headYaw: -25 }, 'calm');
  walk('custa', l0('R03:1', -0.2), l1('R03:1', 0.6), [SP.outside, SP.inDoor, SP.cust], { endYaw: 50 });
  blk('custa', l1('R03:1', 0.6), (t) => ({ p: SP.cust, yaw: 50, pose: { armL: [40 + 10 * Math.sin(t * 2), 10], armR: [70, 18], headPitch: 8, headYaw: -20 } }));
  stand('custa', l0('R03:4', 0.2), SP.cust, 60, { armR: [80, 0], headYaw: -30 }, 'happy');
  walk('custa', l0('R03:6', 0.2), l0('R03:6', 3.6), [SP.cust, SP.inDoor, SP.outside], {});
  hide('custa', l0('R03:6', 3.7));
  stand('shoe', l0('R03:5', -0.3), SP.work, 0, { sit: 0, armL: [60, 20], armR: [60, 20], headPitch: -6 }, 'happy');
  blk('shoe', l0('R03:6', 0.5), (t) => ({ p: SP.work, yaw: 0, face: 'calm', pose: { sit: 0, armL: [50, 10], armR: [62 + 18 * Math.sin(t * 7), 10 - 10 * Math.sin(t * 7)], headPitch: 22 } }));
  // R04: two pairs made; two more customers; days go by; the shelf fills, the pairs get mixed; he pairs them
  stand('shoe', T0('R04'), SP.work, 0, { sit: 0, armL: [70, 26], armR: [70, 26] }, 'surprised');
  stand('shoe', l0('R04:2'), SP.work, 0, { sit: 0, armL: [30, 4], armR: [30, 4], headYaw: -30 }, 'happy');
  walk('custb', l0('R04:2', -0.4), l1('R04:2', 0.5), [SP.outside, SP.inDoor, SP.custB], { endYaw: 45 });
  walk('custc', l0('R04:2', 0.4), l1('R04:2', 0.6), [SP.outside, SP.inDoor, SP.custC], { endYaw: 25 });
  stand('custb', l1('R04:2', 0.5), SP.custB, 45, { armL: [50, 20], armR: [80, 10], headYaw: -15 });
  stand('custc', l1('R04:2', 0.6), SP.custC, 25, { armL: [20, 6], armR: [40, 10], headYaw: -10, lean: 4 });
  walk('custb', l0('R04:5', 0.6), l0('R04:5', 4.0), [SP.custB, SP.inDoor, SP.outside], {}); hide('custb', l0('R04:5', 4.1));
  walk('custc', l0('R04:5', 1.0), l0('R04:5', 4.6), [SP.custC, SP.inDoor, SP.outside], {}); hide('custc', l0('R04:5', 4.7));
  walk('shoe', l0('R04:6', 0.2), l0('R04:6', 3.0), [SP.work, [-3.8, 0, -3.3], SP.shelf], { endYaw: 180 });
  blk('shoe', l0('R04:6', 3.0), (t) => ({ p: SP.shelf, yaw: 180, face: 'calm', pose: { armL: [80 + 30 * Math.sin(t * 3), 10], armR: [90 + 30 * Math.sin(t * 3 + 1.5), 10], headPitch: 4 } }));
  blk('shoe', l0('R04:8', -0.8), (t) => ({ p: SP.shelf, yaw: lerp(180, 360 - 20, ease.io(clamp((t - l0('R04:8', -0.8)) / 0.7))), face: 'happy', pose: { armL: [30, 30], armR: [30, 30] } }));
  walk('shoe', l0('R04:9', 0.3), l0('R04:9', 3.2), [SP.shelf, [-3.2, 0, -3.2], SP.work], { endYaw: 0 });
  stand('shoe', l0('R04:9', 3.2), SP.work, 0, { sit: 0, armL: [40, 10], armR: [40, 10] }, 'happy');
  // R05: Christmas is near; evening snow; let's watch tonight; the candle; hiding behind the coat
  walk('wife', T0('R05') + 1.0, l0('R05:2', 0.5), [[8.6, 0, 0.9], [5.0, 0, -1.4], SP.wTable], { endYaw: -40 });
  stand('wife', l0('R05:2', 0.5), SP.wTable, -40, { armL: [20, 6], armR: [20, 6], headYaw: 10 });
  blk('shoe', l0('R05:2'), (t) => ({ p: SP.work, yaw: 0, face: 'calm', pose: { sit: 0, armL: [50, 10], armR: [62 + 18 * Math.sin(t * 7), 10 - 10 * Math.sin(t * 7)], headPitch: 22 } }));
  stand('shoe', l0('R05:3', -0.5), SP.work, 30, { sit: 0, armL: [40, 10], armR: [70, 20], headYaw: 20 }, 'calm');
  stand('wife', l0('R05:4', -0.3), SP.wTable, -40, { armL: [30, 10], armR: [80, -10], headYaw: 10 }, 'happy');
  walk('wife', l0('R05:5', -0.2), l0('R05:5', 1.0), [SP.wTable, [2.7, 0, -2.85]], { endYaw: -20 });
  blk('wife', l0('R05:5', 1.0), (t) => ({ p: [2.7, 0, -2.85], yaw: -20, face: 'calm', pose: { armR: [95, 0], armL: [60, 0], headPitch: 18 } }));
  walk('shoe', l0('R05:6', 0.2), l0('R05:6', 3.0), [SP.work, [1.8, 0, -3.6], SP.hideS], { endYaw: 0 });
  walk('wife', l0('R05:6', 0.4), l0('R05:6', 3.2), [[2.7, 0, -2.85], [5.5, 0, -3.0], SP.hideW], { endYaw: 0 });
  const peek = (who, t0, spot, face = 'whisper', sd = 1) => blk(who, t0, (t) => ({ p: spot, yaw: sd * -18, face, pose: { sway: sd * 6, armL: [sd < 0 ? 40 : 10, 6], armR: [sd > 0 ? 40 : 10, 6], headYaw: sd * 10, headRoll: sd * 4, y: 0.004 * Math.sin(t * 2.4) } }));
  peek('shoe', l0('R05:6', 3.0), SP.hideS, 'calm', 1); peek('wife', l0('R05:6', 3.2), SP.hideW, 'whisper', -1);
  // R06: midnight; two elves in rags; onto the table; sew and hammer; the couple whisper; the shoes stand made; out they run
  peek('shoe', T0('R06'), SP.hideS, 'surprised', 1); peek('wife', T0('R06'), SP.hideW, 'surprised', -1);
  for (const [who, sp, dt] of [['elfa', SP.elfA, 0], ['elfb', SP.elfB, 0.35]]) {
    const foot = who === 'elfa' ? SP.tableFoot : SP.tableFootB;
    walk(who, l0('R06:2', 0.6 + dt), l0('R06:2', 3.6 + dt), [SP.outside, SP.inDoor, foot], { run: true, face: 'calm' });
    stand(who, l0('R06:2', 3.6 + dt), foot, 60, { headPitch: -20, armL: [20, 10], armR: [20, 10] }, 'calm');
    hopAlong(who, l0('R06:3', 0.6 + dt), l0('R06:3', 1.4 + dt), [foot, sp], { h: 1.0, face: 'joy', endYaw: 0 });
    blk(who, l0('R06:3', 1.4 + dt), { p: sp, yaw: 0, face: 'calm', pose: { sit: 1, y: -0.05, armL: [50, 10], armR: [50, 10], headPitch: 14 } });
    blk(who, l0('R06:4', -0.2), (t) => {
      const hammer = who === 'elfa', ph = t * (hammer ? 9 : 7);
      return { p: sp, yaw: hammer ? 14 : -14, face: 'happy', pose: { sit: 1, y: -0.05, armL: hammer ? [60, 10] : [55 + 20 * Math.sin(ph), 14], armR: hammer ? [80 + 55 * Math.max(0, Math.sin(ph)), 6] : [60 + 25 * Math.sin(ph + 1), -10], headPitch: 18 } };
    });
    hopAlong(who, l0('R06:7', 2.2 + dt), l0('R06:7', 2.9 + dt), [sp, foot], { h: 0.6, face: 'joy' });
    walk(who, l0('R06:7', 2.9 + dt), l1('R06:7', 1.1 + dt), [foot, SP.inDoor, SP.outside], { run: true, face: 'joy' });
    hide(who, l1('R06:7', 1.2 + dt));
  }
  peek('shoe', l0('R06:5', -0.3), SP.hideS, 'whisper', 1); peek('wife', l0('R06:6', -0.3), SP.hideW, 'whisper', -1);
  // R07: morning; the wife's plan
  walk('shoe', T0('R07') + 0.5, TF('R07') + 1.0, [SP.hideS, [1.0, 0, -2.0], SP.sFront], { endYaw: 30 });
  walk('wife', T0('R07') + 0.7, TF('R07') + 1.2, [SP.hideW, [4.0, 0, -1.0], SP.wFront], { endYaw: -30 });
  stand('shoe', TF('R07') + 1.0, SP.sFront, 30, { armL: [14, 4], armR: [14, 4], headYaw: 10 }, 'calm');
  stand('wife', TF('R07') + 1.2, SP.wFront, -30, { armL: [30, 10], armR: [30, 10], headYaw: -6 }, 'calm');
  blk('wife', l0('R07:3', -0.2), (t) => ({ p: SP.wFront, yaw: -30, face: 'sad', pose: { armL: [60, 30], armR: [60, 30], headPitch: 10, headRoll: 6 } }));
  blk('wife', l0('R07:4', -0.2), (t) => ({ p: SP.wFront, yaw: -20, face: 'happy', pose: { armL: [40 + 30 * Math.sin(t * 2), 20], armR: [80 + 20 * Math.sin(t * 2.4), 10], headYaw: -10 } }));
  stand('wife', l0('R07:5', -0.2), SP.wFront, -35, { armL: [20, 6], armR: [90, -16], headYaw: -6 }, 'calm');
  stand('shoe', l0('R07:6', -0.3), SP.sFront, 30, { armL: [120, 20], armR: [30, 6], headPitch: -6 }, 'happy');
  // R08: she knits on the bench; little clothes; he hammers little shoes
  walk('wife', T0('R08') + 0.3, TF('R08') + 0.6, [SP.wFront, [-3.0, 0, 0.4], [-5.7, 0, 0.8]], { endYaw: 0 });
  blk('wife', TF('R08') + 0.6, (t) => ({ p: SP.bench, yaw: 0, face: 'happy', pose: { sit: 1, armL: [60 + 10 * Math.sin(t * 9), 24], armR: [60 - 10 * Math.sin(t * 9), 24], headPitch: 14 } }));
  stand('wife', l0('R08:3', -0.3), SP.bench, 10, { sit: 1, armL: [50, 20], armR: [70, 10], headPitch: 4 }, 'happy');
  blk('wife', l1('R08:3', 0.3), (t) => ({ p: SP.bench, yaw: 0, face: 'happy', pose: { sit: 1, armL: [60 + 10 * Math.sin(t * 9), 24], armR: [60 - 10 * Math.sin(t * 9), 24], headPitch: 14 } }));
  walk('shoe', T0('R08') + 0.4, TF('R08') + 0.9, [SP.sFront, [-2.6, 0, -2.6], SP.work], { endYaw: 0 });
  stand('shoe', TF('R08') + 0.9, SP.work, 0, { sit: 0, armL: [30, 4], armR: [30, 4], headPitch: 10 }, 'calm');
  const hits = (t0, n, gap) => Array.from({ length: n }, (_, i) => t0 + i * gap);
  const HITS = [...hits(l0('R08:5', 1.6), 3, 0.62), ...hits(l0('R08:6', 0.05), 3, 0.5)];
  blk('shoe', l0('R08:4', 0.2), (t) => { let up = 0.6; for (const h of HITS) up = Math.min(up, Math.abs(t - h) < 0.3 ? Math.abs(t - h) / 0.3 : 1); if (t < l0('R08:5', 1.2)) up = 0.5 + 0.5 * Math.sin(t * 6); return { p: SP.work, yaw: 0, face: 'calm', pose: { sit: 0, armL: [55, 10], armR: [60 + 70 * up, 6], headPitch: 22 } }; });
  blk('shoe', l0('R08:6', -0.1), (t) => { let up = 1; for (const h of HITS) up = Math.min(up, Math.abs(t - h) < 0.25 ? Math.abs(t - h) / 0.25 : 1); return { p: SP.work, yaw: 0, face: 'happy', pose: { sit: 0, armL: [55, 10], armR: [60 + 70 * up, 6], headPitch: 6 } }; });
  // R09: evening; the gifts on the table; hiding again
  walk('wife', T0('R09') + 0.4, l0('R09:2', 0.3), [SP.bench, [-3.0, 0, 1.0], [1.6, 0, 0.9], [3.0, 0, -0.5]], { endYaw: -40 });
  blk('wife', l0('R09:2', 0.3), (t) => ({ p: [3.0, 0, -0.5], yaw: lerp(-50, -30, 0.5 + 0.5 * Math.sin(t)), face: 'happy', pose: { armL: [70, 10], armR: [80, 10], headPitch: 22 } }));
  stand('shoe', l0('R09:2', 0.2), SP.work, 0, { armL: [70, 10], armR: [70, 10], headPitch: 20 }, 'happy');
  stand('shoe', l0('R09:3', -0.3), SP.work, 10, { armL: [30, 10], armR: [30, 10], headPitch: 6 }, 'calm');
  blk('wife', l0('R09:4', -0.4), (t) => ({ p: [3.0, 0, -0.5], yaw: -20, face: 'whisper', pose: { armR: [110, 26], armL: [20, 6], headYaw: -10 } }));
  walk('shoe', l0('R09:5', 0.2), l0('R09:5', 3.0), [SP.work, [1.8, 0, -3.6], SP.hideS], { endYaw: 0 });
  walk('wife', l0('R09:5', 0.0), l0('R09:5', 3.0), [[3.0, 0, -0.5], [5.4, 0, -2.6], SP.hideW], { endYaw: 0 });
  peek('shoe', l0('R09:5', 3.0), SP.hideS, 'calm', 1); peek('wife', l0('R09:5', 3.0), SP.hideW, 'whisper', -1);
  // R10: midnight; hop hop in; no leather? little clothes! surprise, then smiles; jumping for joy; dressed; the song
  peek('shoe', T0('R10'), SP.hideS, 'happy', 1); peek('wife', T0('R10'), SP.hideW, 'happy', -1);
  for (const [who, sp, dt] of [['elfa', SP.elfA, 0], ['elfb', SP.elfB, 0.3]]) {
    const foot = who === 'elfa' ? SP.tableFoot : SP.tableFootB, A = who === 'elfa';
    hopAlong(who, l0('R10:1', 1.2 + dt), l1('R10:1', 0.4 + dt), [SP.outside, [-9.0, 0, 0.2], [-7.4, 0, 0.0], [-5.6, 0, -0.2], foot], { h: 0.7, face: 'joy' });
    hopAlong(who, l1('R10:1', 0.4 + dt), l1('R10:1', 1.0 + dt), [foot, sp], { h: 1.0, face: 'joy', endYaw: 0 });
    stand(who, l1('R10:1', 1.0 + dt), sp, A ? 20 : -20, { headPitch: 22, armL: [30, 10], armR: [30, 10] }, 'calm');
    blk(who, l0(A ? 'R10:3' : 'R10:4', -0.4), (t) => ({ p: sp, yaw: A ? 20 : -20, face: 'surprised', pose: { armL: [70, 30], armR: [70, 30], headPitch: 4, headYaw: A ? -10 : 10 } }));
    blk(who, l0('R10:5', 2.6), (t) => ({ p: sp, yaw: A ? 15 : -15, face: 'happy', pose: { armL: [40, 20], armR: [40, 20], headPitch: 0 } }));
    blk(who, l0('R10:6', 0.2), (t) => { const ph = (t - l0('R10:6')) * 2.2 + (A ? 0 : 0.5), up = Math.abs(Math.sin(Math.PI * ph)); return { p: [sp[0], sp[1] + 0.55 * up, sp[2]], yaw: (A ? 1 : -1) * 20 * Math.sin(t * 3), face: 'joy', pose: { armL: [150 * up, 20], armR: [150 * up, 20], lean: -6 * up } }; });
    blk(who, l0('R10:7', 0.0), (t) => { const u = clamp((t - l0('R10:7')) / 2.6); return { p: sp, yaw: 360 * ease.io(u) + (A ? 15 : -15), face: 'happy', outfit: u > 0.5 ? 'new' : 'rags', pose: { armL: [60 + 40 * Math.sin(t * 10), 30], armR: [60 - 40 * Math.sin(t * 10), 30], headPitch: 6 } }; });
    blk(who, l0('R10:7', 2.7), (t) => ({ p: sp, yaw: A ? 15 : -15, face: 'happy', outfit: 'new', pose: { armL: [100, 30], armR: [40, 10], headPitch: 4, headRoll: 6 * Math.sin(t * 2) } }));
    blk(who, l0('R10:8', 0.0), (t) => { const ph = t * 3.2 + (A ? 0 : 1); return { p: [sp[0], sp[1] + 0.06 * Math.abs(Math.sin(ph)), sp[2]], yaw: (A ? 20 : -20) + 12 * Math.sin(ph * 0.5), face: 'joy', outfit: 'new', pose: { armL: [90 + 50 * Math.sin(ph), 30], armR: [90 - 50 * Math.sin(ph), 30], headRoll: 8 * Math.sin(ph) } }; });
  }
  // R11: dancing over the chair and the bench, "야호!", out of the door into the snowy night; goodbye
  const CH = [3.8, 2.75, 1.5], BE = [-5.0, 1.75, 1.6];
  for (const [who, sp, dt] of [['elfa', SP.elfA, 0], ['elfb', SP.elfB, 0.45]]) {
    const A = who === 'elfa', t0 = TF('R11') + 0.2 + dt, t1 = l1('R11:1', -0.2 + dt);
    hopAlong(who, t0, t1, [sp, [2.6, 0, 0.6], CH, [2.0, 0, 2.4], [-1.6, 0, 2.6], BE, [-7.6, 0, -0.4]], { h: 1.4, face: 'joy' });
    blk(who, t1, (t) => { const u = Math.abs(Math.sin((t - t1) * 3.6)); return { p: [A ? -8.4 : -7.6, 0.35 * u, A ? -0.9 : -1.4], yaw: A ? 30 : -10, face: 'joy', outfit: 'new', pose: { armL: [160 * u, 20], armR: [160 * u, 20] } }; });
    const t2 = l0('R11:3', 0.4 + dt * 0.6);
    hopAlong(who, t2, l0('R11:3', 3.8 + dt * 0.6), [[A ? -8.4 : -7.6, 0, A ? -0.9 : -1.4], [-8.9, 0, -0.3], [-9.8, 0, 0.0], SP.outside], { h: 0.8, face: 'joy' });
    hide(who, l0('R11:3', 3.9 + dt * 0.6));
  }
  walk('shoe', T0('R11') + 0.6, l0('R11:3', 2.0), [SP.hideS, SP.peekS, [3.0, 0, -1.5]], { endYaw: -60 });
  walk('wife', T0('R11') + 0.8, l0('R11:3', 2.4), [SP.hideW, SP.peekW, [4.9, 0, -1.3]], { endYaw: -60 });
  blk('shoe', l0('R11:4', -0.4), (t) => ({ p: [3.0, 0, -1.5], yaw: -50, face: 'happy', pose: { armR: [150 + 14 * Math.sin(t * 10), 20], armL: [20, 6], headYaw: -10 } }));
  blk('wife', l0('R11:5', -0.4), (t) => ({ p: [4.9, 0, -1.3], yaw: -50, face: 'happy', pose: { armR: [150 + 14 * Math.sin(t * 10), 20], armL: [20, 6], headYaw: -10 } }));
  // R12: they never came back; a good life; Christmas morning: the window lit; they wave
  stand('shoe', T0('R12') + 0.5, SP.sFront, 20, { armL: [20, 6], armR: [20, 6], headYaw: -10 }, 'calm');
  stand('wife', T0('R12') + 0.5, SP.wFront, -20, { armL: [20, 6], armR: [20, 6], headYaw: 10 }, 'happy');
  const tVil = l1('R12:2', 0.6);
  blk('shoe', tVil, (t) => ({ p: SP.win, yaw: 0, face: 'happy', pose: { armR: [t > l0('R12:4') ? 150 + 16 * Math.sin(t * 9) : 20, 22], armL: [20, 6] } }));
  blk('wife', tVil, (t) => ({ p: SP.winW, yaw: 0, face: 'happy', pose: { armL: [t > l0('R12:4', 0.4) ? 150 + 16 * Math.sin(t * 9 + 1) : 20, 22], armR: [20, 6] } }));

  for (const k of Object.keys(BL)) BL[k].sort((a, b) => a[0] - b[0]);
  const stateOf = (who, t) => { const B = BL[who]; let fn = B[0][1]; for (const [t0, f] of B) { if (t0 <= t) fn = f; else break; } return fn(t); };
  const smooth = (who, t, w = 0.6) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = stateOf(who, t - w * i / 4).p; o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };

  // ---- props through the story ---------------------------------------------------------------------------------------------
  const onTable = (obj, x, z, ry = 0) => { obj.position.set(x, TOP, z); obj.rotation.set(0, ry, 0); };
  onTable(P.leather, -0.6, -1.2); onTable(P.cut1, -0.6, -1.1); onTable(P.cut2, -0.8, -1.1); onTable(P.pair1, -0.9, -1.1, 0.3); onTable(P.pair2, 0.3, -1.0, -0.3);
  onTable(P.coins, 0.9, -0.6); onTable(P.candle, 1.9, -1.95); onTable(P.clothes, -0.9, -0.8); onTable(P.tiny1, 0.6, -0.7, 0.3); onTable(P.tiny2, 1.1, -0.6, -0.2);
  P.knit.position.set(-4.6, 1.0, 1.6);
  const vis = {
    leather: [[l0('R01:2', 2.6), true], [l0('R01:4', 1.0), false]],
    cut1: [[l0('R01:4', 1.0), true], [T0('R02') + 1.0, false]],
    pair1: [[T0('R02') + 1.0, true], [l0('R03:6', 0.4), false], [T0('R04') + 0.8, true], [l0('R04:5', 2.0), false]],
    coins: [[l0('R03:4', 0.8), true], [l0('R03:6', 0.4), false], [l0('R04:9', 0.5), true], [T0('R05'), false]],
    cut2: [[l0('R03:6', 1.2), true], [T0('R04') + 0.8, false], [l0('R05:2', 1.4), true], [l0('R06:7', 0.3), false]],
    pair2: [[T0('R04') + 0.8, true], [l0('R04:5', 2.0), false], [l0('R06:7', 0.3), true], [T0('R07') + 0.5, false]],
    shelfShoes: [[l0('R04:5', 1.5), true]],
    candle: [[l0('R05:5', 0.6), true], [T0('R07') + 0.6, false], [l0('R09:5', -0.4), true], [T0('R12') + 0.4, false]],
    clothes: [[l0('R08:2', 0.6), true], [l0('R10:7', 1.3), false]],
    tiny1: [[l0('R08:5', 3.4), true], [l0('R10:7', 1.3), false]],
    tiny2: [[l0('R08:6', 2.6), true], [l0('R10:7', 1.3), false]],
    knit: [[T0('R08') + 2.0, true], [T0('R09') + 0.6, false]],
  };
  const visAt = {}; for (const [k, keys] of Object.entries(vis)) visAt[k] = steps([[0, false], ...keys]);
  const flameLit = (t) => (t >= l0('R05:5', 1.4) && t < T0('R07') + 0.6) || (t >= l0('R09:5', 0.3) && t < T0('R12') + 0.4);
  // where the little clothes are: on the bench beside her while she makes them, then on the table
  const clothesAt = (t) => (t < T0('R09') + 0.5 ? [[-4.2, 1.07, 1.55], 0] : [[-0.9, TOP + 0.07, -0.8], 0]);
  const tinyAt = (t) => (t < T0('R09') + 0.5 ? null : true);

  // ---- light: day, dusk, night (n = 0, 1, 2) ---------------------------------------------------------------------------------
  const N = track([[0, 1.1], [l0('R01:4'), 1.1], [l0('R01:6', 1.0), 2.0], [T0('R02'), 2.0], [TF('R02'), 0], [l0('R03:6'), 0], [l0('R03:6', 2.5), 1.1], [T0('R04'), 1.1], [TF('R04'), 0], [l0('R04:5', 1.0), 0], [l0('R04:5', 2.4), 1.6], [l0('R04:5', 3.8), 0], [l0('R04:5', 5.2), 1.6], [l0('R04:5', 6.6), 0], [l0('R04:5', 8.0), 1.5], [l1('R04:5', 0.7), 0],
    [T0('R05'), 0], [TF('R05'), 1.1], [l0('R05:5'), 1.2], [l0('R05:6', 2.0), 1.85], [T0('R06'), 1.85], [TF('R06'), 2.0], [T0('R07'), 2.0], [TF('R07'), 0],
    [T0('R09'), 0], [TF('R09'), 1.1], [l0('R09:5'), 1.2], [l0('R09:5', 3.0), 1.85], [T0('R10'), 1.85], [TF('R10'), 2.0], [T0('R12'), 2.0], [TF('R12'), 0]], 'io');
  let nNow = -1, litNow = -1;
  const light = (t) => {
    const n = N(t), lit = flameLit(t) ? 1 : 0;
    if (Math.abs(n - nNow) < 1e-4 && lit === litNow) return;
    nNow = n; litNow = lit;
    if (n <= 1) H.mixMood('day', 'dusk', n); else H.mixMood('dusk', 'night', n - 1);
    for (const Lp of H.lampLights) Lp.intensity *= lit;
  };
  H.lamp(1.9, TOP + 1.2, -1.75, 1.0, 12);

  // ---- the sets --------------------------------------------------------------------------------------------------------------
  stage.wave('village', 0.3, true);
  stage.wave('shop', l1('R01:1', 0.5), true);

  // ---- snow falling past the window (between the snowy view card and the wall: seen only through the cut window) ----------
  const flakeMat = new THREE.MeshLambertMaterial({ color: '#ffffff' }), flakeGeo = new THREE.CircleGeometry(0.05, 8), FL = [];
  for (let i = 0; i < 46; i++) { const m = new THREE.Mesh(flakeGeo, flakeMat); m.userData.s = [-0.9 + ((i * 0.618) % 1) * 4.8, ((i * 0.377) % 1) * 6.2, -5.75 + ((i * 0.29) % 1) * 0.5, 0.25 + ((i * 0.53) % 1) * 0.2]; m.name = 'window snow'; H.scene.add(m); FL.push(m); }
  const snowAt = (t) => { for (const m of FL) { const [x, y, z, v] = m.userData.s, yy = 0.4 + ((y - t * v) % 6.2 + 6.2) % 6.2; m.position.set(x + 0.15 * Math.sin(t * 0.9 + y * 3), yy, z); } };
  // ---- one moment ---------------------------------------------------------------------------------------------------------------
  const pend = P.clock.userData.pendulum, _q = new THREE.Quaternion(), _dv = new THREE.Vector3();
  const update = (t) => {
    light(t); snowAt(t);
    for (const [k, f] of Object.entries(visAt)) P[k].visible = f(t);
    const [cp] = clothesAt(t); P.clothes.position.set(...cp);
    P.candle.userData.flame.visible = flameLit(t);
    if (P.candle.userData.flame.visible) P.candle.userData.flame.scale.set(1 + 0.06 * Math.sin(t * 13), 1 + 0.1 * Math.sin(t * 9.3), 1);
    P.shelfShoes.children.forEach((sh, i) => { sh.visible = t >= l0('R04:5', 1.6 + i * 0.62); });
    for (const sh of P.shelfShoes.children) if (sh.userData.mixed) sh.rotation.y = t < l0('R04:7', 2.0) ? Math.PI * 0.85 : (sh.position.x > -6.5 ? 0.15 : -0.15);
    pend.rotation.z = 0.28 * Math.sin(t * 2.6);
    world.shopHouse.glow && world.shopHouse.glow.userData.setGlow && world.shopHouse.glow.userData.setGlow(t > l0('R12:3', 0.5) ? 1.6 : 0.4);
    const spk = D.speakingAll ? D.speakingAll(t) : [D.speaking(t)];   // a chorus line sounds both elves at once
    for (const [who, c] of Object.entries(cast)) {
      const st = stateOf(who, t), sp = spk.find((s) => s && s.who === who), me = !!sp;
      c.group.visible = !st.hide;
      if (st.hide) continue;
      if (who.startsWith('elf')) c.setOutfit(st.outfit || (t < l0('R10:7', 1.3) ? 'rags' : 'new'));
      let face = st.face || 'calm';
      if (me) face = EMO[sp.seg.emotion] || 'calm';
      if (me && who === 'shoe' && sp.line.id === 'R01:5' && t > l0('R01:5', 2.2)) face = 'yawn';
      if (face === 'sleep' || face === 'yawn') c.setFace(face, me ? sp.open : false); else c.setFace(face, me ? sp.open : false);
      const pose = { ...(st.pose || {}) };
      if (me) { pose.headPitch = (pose.headPitch ?? 0) - 3 * sp.level; pose.headRoll = (pose.headRoll ?? 0) + 2 * Math.sin(t * 3); }
      c.pose(pose);
      c.group.position.set(st.p[0], st.p[1], st.p[2]);
      c.group.rotation.set(st.lie ? -Math.PI / 2 : 0, rad(st.yaw || 0), 0, 'YXZ');
      if (st.lie) c.group.position.y = st.p[1] + 0.25;
    }
    // the hammer in his hand (R08) and the elves' hammers (R06)
    const hold = (obj, who, on, L) => {   // the grip in the hand, the head beyond it along the forearm
      obj.visible = on; if (!on) return;
      const c = cast[who], h = c.hand(1), q = c.arms[1].getWorldQuaternion(_q), dir = _dv.set(0, -1, 0).applyQuaternion(q);
      obj.position.copy(h).addScaledVector(dir, L); obj.quaternion.copy(q); obj.rotateX(Math.PI);
    };
    hold(P.hammer, 'shoe', t > l0('R08:4', 0.2) && t < T0('R09'), 0.45);
    hold(P.hammerA, 'elfa', t > l0('R06:4', -0.2) && t < l0('R06:7', 2.2), 0.2);
    // R02: he holds the new shoes up and turns them this way and that
    const held = t > l0('R02:4', 0.4) && t < l1('R02:5', 0.1);
    P.pairHand.visible = held; if (held) { P.pair1.visible = false; const c = cast.shoe, a = c.hand(0), b = c.hand(1); P.pairHand.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + 0.05, (a.z + b.z) / 2 + 0.15); P.pairHand.rotation.set(0, 0.6 * Math.sin(t * 1.6), 0.25 * Math.sin(t * 1.1)); }
  };

  // ---- the lens ----------------------------------------------------------------------------------------------------------------
  const head = (who) => (t) => { const p = smooth(who, t, 0.5), c = cast[who]; return [p[0], p[1] + c.height * (cast[who].sitting ? 0.6 : 0.72), p[2]]; };
  const headP = (who, dy = 0) => (t) => { const st = stateOf(who, t); const c = cast[who]; const sit = st.pose?.sit ?? 0; const p = smooth(who, t, 0.4); return [p[0], p[1] + c.height * (0.74 - 0.12 * sit) + dy, p[2]]; };
  const mid = (a, b, k = 0.5) => (t) => mix3(typeof a === 'function' ? a(t) : a, typeof b === 'function' ? b(t) : b, k);
  const shots = [];
  const shot = (t, o) => shots.push({ t, move: 1.6, drift: { dist: -0.1, yaw: 0.15 }, ...o });
  const on = (who, t, o = {}) => { const big = cast[who].height > 2; shot(t, { at: headP(who, big ? -0.25 : -0.05), focus: headP(who), yaw: o.yaw ?? 8, pitch: o.pitch ?? (big ? 22 : 26), dist: o.dist ?? (big ? 10.5 : 6.2), band: 0.48, move: o.move ?? 1.0, drift: { dist: -0.04, yaw: 0.12 }, ...o }); };
  const ROOMW = { at: [-0.6, 2.4, -0.8], yaw: 0, pitch: 30, dist: 27, band: 0.42 };
  const V = VIL;
  shot(0, { move: 0, at: [V[0] + 0.5, 2.2, V[1] + 2.0], yaw: -4, pitch: 36, dist: 38, drift: { dist: -0.25, yaw: 0.15 } });
  shot(l0('R01:1', 1.0), { move: 3.0, at: [V[0] + 0.8, 3.0, V[1] + 1.0], yaw: 4, pitch: 26, dist: 21, band: 0.44, drift: { dist: -0.15, yaw: 0.1 } });
  shot(l1('R01:1', 0.2), { move: 2.8, ...ROOMW, drift: { dist: -0.2, yaw: 0.1 } });
  shot(l0('R01:2', 2.0), { move: 2.0, at: [-0.5, 2.1, -2.0], yaw: 4, pitch: 30, dist: 14, band: 0.46 });
  on('shoe', l0('R01:3', -1.0), { move: 1.2 });
  shot(l0('R01:4', 0.0), { move: 1.6, at: [-0.4, 1.7, -1.6], yaw: 6, pitch: 40, dist: 10, band: 0.5 });
  on('shoe', l0('R01:5', -0.7), { move: 1.0 });
  shot(l1('R01:5', 0.4), { move: 2.6, at: mid(headP('shoe'), [6.0, 2.0, -2.0], 0.4), yaw: -8, pitch: 30, dist: 16, band: 0.5, focus: headP('shoe') });
  shot(l0('R01:6', 1.2), { move: 1.8, at: [7.6, 1.6, -2.0], yaw: -14, pitch: 42, dist: 11, band: 0.5, focus: [8.0, 1.4, -2.6] });
  // R02
  shot(T0('R02') + 0.3, { move: 2.6, ...ROOMW, dist: 24 });
  shot(l0('R02:2', -0.2), { move: 1.4, at: [-0.6, 1.9, -1.4], yaw: 2, pitch: 34, dist: 11, band: 0.5, focus: [-0.6, 1.8, -1.4] });
  on('shoe', l0('R02:3', -0.8));
  on('shoe', l0('R02:4', -0.2), { dist: 9, yaw: -6 });
  on('wife', l0('R02:6', -0.75), { move: 0.7, dist: 11.5, yaw: -12 });
  // R03
  shot(T0('R03') + 0.4, { move: 2.2, at: [-4.0, 2.4, -0.6], yaw: 10, pitch: 28, dist: 19, band: 0.46, focus: (t) => headP('custa')(t) });
  on('custa', l0('R03:2', -0.8), { yaw: 16, dist: 10 });
  shot(l0('R03:4', 0.0), { move: 1.4, at: mid(headP('custa'), headP('shoe')), yaw: 10, pitch: 28, dist: 14, band: 0.5 });
  on('shoe', l0('R03:5', -0.75), { move: 0.7 });
  shot(l0('R03:6', 0.6), { move: 2.0, at: [-0.6, 1.9, -1.4], yaw: 0, pitch: 38, dist: 12, band: 0.5 });
  // R04
  shot(T0('R04') + 0.4, { move: 2.2, at: [-0.6, 1.9, -1.4], yaw: -6, pitch: 34, dist: 12, band: 0.5 });
  shot(l0('R04:2', 0.0), { move: 1.8, at: [-4.4, 2.6, -0.2], yaw: 12, pitch: 26, dist: 17, band: 0.5 });
  on('custb', l0('R04:3', -0.75), { move: 0.7, yaw: 18, dist: 10 });
  on('custc', l0('R04:4', -0.75), { move: 0.7, yaw: 10, dist: 10 });
  shot(l0('R04:5', 0.3), { move: 2.4, ...ROOMW, dist: 25, drift: { dist: -0.12, yaw: 0.2 } });
  shot(l0('R04:6', 0.0), { move: 2.0, at: [-6.2, 2.6, -3.2], yaw: 10, pitch: 24, dist: 13, band: 0.5 });
  on('shoe', l0('R04:8', -0.75), { move: 0.7, yaw: -10, dist: 11 });
  shot(l0('R04:9', 0.4), { move: 2.4, ...ROOMW, dist: 23 });
  // R05
  shot(T0('R05') + 0.3, { move: 2.4, at: [1.4, 3.4, -4.0], yaw: 2, pitch: 22, dist: 16, band: 0.46 });
  shot(l0('R05:2', 0.2), { move: 1.8, at: mid(headP('shoe'), headP('wife')), yaw: 4, pitch: 26, dist: 13, band: 0.5 });
  on('shoe', l0('R05:3', -0.75), { move: 0.7, dist: 11 });
  on('wife', l0('R05:4', -0.75), { move: 0.7, dist: 11, yaw: -10 });
  shot(l0('R05:5', 0.2), { move: 1.4, at: [2.2, 2.3, -2.2], yaw: -6, pitch: 28, dist: 8.5, band: 0.5, focus: [1.9, 2.2, -1.95] });
  shot(l0('R05:6', 0.4), { move: 2.2, at: [4.6, 2.8, -3.6], yaw: -4, pitch: 24, dist: 16, band: 0.5 });
  on('wife', l0('R05:7', -0.75), { move: 0.7, dist: 10, yaw: -12 });
  // R06
  shot(T0('R06') + 0.3, { move: 2.2, at: [-2.7, 4.6, -4.6], yaw: 6, pitch: 20, dist: 11, band: 0.5 });
  shot(l0('R06:2', 0.3), { move: 2.0, at: (t) => mid(headP('elfa'), [-5, 1.6, -0.2], 0.4)(t), yaw: 14, pitch: 28, dist: 14, band: 0.52, focus: headP('elfa') });
  shot(l0('R06:2', 3.9), { move: 1.4, at: mid(headP('elfa', -0.1), headP('elfb', -0.1)), focus: mid(headP('elfa'), headP('elfb')), yaw: 16, pitch: 20, dist: 7.0, band: 0.52 });
  shot(l0('R06:3', 0.3), { move: 1.4, at: [-0.8, 2.25, -1.0], yaw: 6, pitch: 30, dist: 8.5, band: 0.52 });
  shot(l0('R06:4', 0.4), { move: 1.6, at: [-0.8, 2.15, -1.0], yaw: -8, pitch: 26, dist: 6.8, band: 0.52 });
  on('shoe', l0('R06:5', -0.75), { move: 0.7, dist: 9 });
  on('wife', l0('R06:6', -0.75), { move: 0.7, dist: 9 });
  shot(l0('R06:7', 0.2), { move: 1.8, at: [-3.2, 2.4, -0.6], yaw: 10, pitch: 30, dist: 16, band: 0.5, focus: headP('elfa') });
  // R07
  shot(T0('R07') + 0.3, { move: 2.4, ...ROOMW, dist: 22 });
  on('wife', l0('R07:2', -1.2), { move: 1.2, dist: 10, yaw: -14 });
  on('shoe', l0('R07:6', -0.75), { move: 0.7, dist: 10, yaw: 12 });
  // R08
  shot(T0('R08') + 0.3, { move: 2.4, at: [-5.4, 2.0, 1.4], yaw: 8, pitch: 28, dist: 12, band: 0.5, focus: headP('wife') });
  on('wife', l0('R08:3', -0.75), { move: 0.7, dist: 9 });
  shot(l0('R08:4', 0.0), { move: 1.8, at: headP('shoe', -0.6), yaw: 4, pitch: 30, dist: 11, band: 0.5, focus: headP('shoe') });
  on('shoe', l0('R08:6', -0.75), { move: 0.7, dist: 9 });
  // R09
  shot(T0('R09') + 0.3, { move: 2.4, at: [0.8, 1.9, -1.0], yaw: 0, pitch: 34, dist: 14, band: 0.5 });
  on('shoe', l0('R09:3', -0.75), { move: 0.7, dist: 10 });
  on('wife', l0('R09:4', -0.75), { move: 0.7, dist: 10 });
  shot(l0('R09:5', 0.3), { move: 2.0, at: [3.0, 2.8, -3.0], yaw: -2, pitch: 26, dist: 17, band: 0.5 });
  // R10
  shot(T0('R10') + 0.3, { move: 2.4, at: [-5.0, 1.8, -0.4], yaw: 14, pitch: 28, dist: 16, band: 0.5, focus: headP('elfa') });
  shot(l0('R10:2', 0.2), { move: 1.6, at: [-0.8, 2.05, -1.0], yaw: 4, pitch: 30, dist: 9, band: 0.52 });
  on('elfa', l0('R10:3', -0.75), { move: 0.7, dist: 6 });
  on('elfb', l0('R10:4', -0.75), { move: 0.7, dist: 6 });
  shot(l0('R10:5', 0.0), { move: 1.4, at: [-0.8, 2.25, -1.0], yaw: 0, pitch: 28, dist: 7.6, band: 0.52 });
  shot(l0('R10:6', 0.0), { move: 1.4, at: [-0.8, 2.45, -1.0], yaw: 8, pitch: 26, dist: 8.5, band: 0.52 });
  shot(l0('R10:7', 0.0), { move: 1.4, at: [-0.8, 2.25, -1.0], yaw: -6, pitch: 26, dist: 7.4, band: 0.52 });
  shot(l0('R10:9', -1.4), { move: 1.2, at: mid(headP('elfa', -0.1), headP('elfb', -0.1)), focus: mid(headP('elfa'), headP('elfb')), yaw: 2, pitch: 22, dist: 7.6, band: 0.54, drift: { dist: -0.06, yaw: 0.35 } });
  // R11
  shot(T0('R11') + 0.2, { move: 2.0, at: [-1.0, 1.8, 1.4], yaw: 0, pitch: 34, dist: 20, band: 0.5, focus: headP('elfa') });
  shot(l0('R11:2', -1.0), { move: 0.9, at: mid(headP('elfa', -0.1), headP('elfb', -0.1)), focus: mid(headP('elfa'), headP('elfb')), yaw: 8, pitch: 24, dist: 8.2, band: 0.54, drift: { dist: -0.08, yaw: 0.2 } });
  shot(l0('R11:3', 0.2), { move: 2.0, at: [-7.6, 1.6, 0.4], yaw: 24, pitch: 28, dist: 13, band: 0.5, focus: headP('elfa') });
  on('shoe', l0('R11:4', -1.0), { move: 1.0, dist: 11, yaw: -14 });
  on('wife', l0('R11:5', -0.75), { move: 0.7, dist: 11, yaw: -14 });
  // R12
  shot(T0('R12') + 0.3, { move: 2.6, ...ROOMW, dist: 23 });
  shot(l0('R12:2', 0.3), { move: 2.2, at: [-0.2, 2.8, -1.0], yaw: -4, pitch: 26, dist: 18, band: 0.5 });
  shot(l0('R12:3', -0.2), { move: 3.2, at: [V[0] + 0.8, 3.0, V[1] + 1.0], yaw: 2, pitch: 26, dist: 22, band: 0.46, drift: { dist: -0.25, yaw: 0.1 } });
  shot(l0('R12:4', 0.0), { move: 2.0, at: [V[0] + 2.0, 2.7, V[1] - 0.8], yaw: 0, pitch: 18, dist: 13, band: 0.5, focus: [V[0] + 2.0, 2.6, V[1] - 1.2] });
  shot(l1('R12:6', 0.6), { move: 3.4, at: [V[0] + 0.5, 2.6, V[1] + 1.0], yaw: -4, pitch: 34, dist: 34, band: 0.42, drift: { dist: 0.3, yaw: -0.1 } });

  // ---- the sound ----------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.3, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.5 });
  D.loop('music.home', 0.3, T0('R03') + 0.5, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', T0('R03') + 1.0, T0('R05') + 0.4, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', T0('R07') + 0.5, T0('R10') + 0.3, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', l0('R10:6', -0.5), T0('R12') + 0.5, { gain_db: -7, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.home', T0('R12') + 0.6, END - 0.4, { gain_db: -5, fadeIn: 2.0, fadeOut: 3.0 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(l1('R01:1', 0.5), 3);
  D.sound('sm.paper_rustle', l0('R01:4', 0.8), { gain_db: -2 });
  D.sound('wg.snore', l0('R01:6', 2.0), { gain_db: -5 }); D.sound('wg.snore', l1('R01:6', 0.2), { gain_db: -7 });
  D.sound('ui.pop', T0('R02') + 1.0, { gain_db: -4 });
  for (const tt of [l0('R03:4', 0.8), l0('R04:9', 0.5)]) D.sound('wg.pop', tt, { gain_db: -6 });
  D.sound('ui.pop', T0('R04') + 0.8, { gain_db: -4 }); D.sound('ui.pop', l0('R04:6', 0.4), { gain_db: -4 });
  D.sound('wg.pop', l0('R05:5', 1.4), { gain_db: -4 });
  D.sound('wg.tiptoe', l0('R05:6', 0.6), { gain_db: -3 }); D.sound('wg.tiptoe', l0('R09:5', 0.4), { gain_db: -3 });
  D.sound('build.brick', l0('R06:1', 0.9), { gain_db: -8, rate: 1.6 });
  D.sound('sm.scurry', l0('R06:2', 0.7), { gain_db: -3 }); D.sound('sm.scurry', l0('R06:7', 2.9), { gain_db: -3 });
  for (let k = 0; k < 10; k++) D.sound('paper.pat', l0('R06:4', 0.3) + k * 0.35, { gain_db: -4 - (k % 3), rate: 1.3 });
  for (const h of HITS) D.sound('paper.pat', h, { gain_db: -1, rate: 1.2 });
  D.sound('tn.rustle', l0('R10:7', 0.3), { gain_db: -4 });
  for (let k = 0; k < 4; k++) D.sound('wc.boing', l0('R10:6', 0.3) + k * 0.46, { gain_db: -10 });
  for (let k = 0; k < 6; k++) D.sound('paper.pat', TF('R11') + 0.6 + k * 0.85, { gain_db: -4 });
  D.sound('sm.scurry', l0('R11:3', 0.6), { gain_db: -4 });
  flaps(l1('R12:2', 0.2), 2, 'paper.flap_up', -6);

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => { const c = cast[who]; return [[0, 0.19, 0.08], [-0.1, 0.24, 0.07], [0.1, 0.24, 0.07], [0, 0.1, 0.09]].map((p) => v3(c.headPoint(p[0], p[1], p[2], _h))); };
  return { update, shots, base: { band: 0.46, ramp: 0.3, blur: 16, exposure: 0.84, near: 1 }, shake: null, speakerPoint, stateOf, spots: SP, light };
}
