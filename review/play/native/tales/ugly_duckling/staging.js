// 미운 아기 오리 / staging: what the cast, the sets, the lens and the sound do at every moment, as pure functions of
// the tale time (every time is taken from the timeline, so a re-timed line moves its action with it).
//   R01 둥지      the mother sits on the nest; four yellow ducklings hatch; the big egg wobbles; the grey one hatches
//                 with a shell cap that rolls off; "모두 내 아기란다!"
//   R02 연못      down to the pond in a line; splashing; the grey one dives and pops up; he swims last, alone
//   R03 농장 마당  the yard: he waddles in; the rooster and the ducklings tease; a tear; the mother hugs him; he leaves
//   R04 갈대숲    through reeds far taller than he is, the sun glinting, to the swamp
//   R05 늪        young geese ask him to play; a loud bang, they fly off; he hides trembling in the reeds, then rests
//   R06 가을      the pond in autumn: the young bird walks the shore; leaves fall; swans fly over; "나도 저렇게 날고 싶다"
//   R07 겨울      snow; the pond frozen, his feet stuck; the farmer cracks the ice and carries him off asleep
//   R08 할머니 집  grandma's room by the stove: the cat, the hen; "꽥!"; everyone laughs; he is proud of his swimming
//   R09 봄        spring: he stretches, his wings are big, he flaps and flies
//   R10 물에 비친 나 he lands on the water and sees a white swan in it
//   R11 백조 가족  the swans swim to him; far off the mother and the ducklings wave; the swans dance
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { WATER_Y, POND, SWAMP, FARM, CABIN, NEST } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.4,
  leads: { R02_pond: 3.4, R03_yard: 4.2, R04_reeds: 4.8, R05_swamp: 2.6, R06_autumn: 5.0, R07_winter: 4.6, R08_cabin: 5.0, R09_spring: 5.0, R10_reflect: 3.4, R11_family: 3.0 },
  pads: { 'R01_nest:4': { post: 0.6 }, 'R01_nest:6': { post: 0.5 }, 'R02_pond:4': { post: 0.4 }, 'R05_swamp:6': { post: 0.8 }, 'R07_winter:7': { post: 0.4 }, 'R09_spring:6': { post: 1.0 }, 'R10_reflect:1': { pre: 0.6 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, cast, world, props, life }) {
  const at = D.at, tl = D.timeline, S = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const v3 = (v) => [v.x, v.y, v.z], mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const SC = {}; for (const k of ['R01_nest', 'R02_pond', 'R03_yard', 'R04_reeds', 'R05_swamp', 'R06_autumn', 'R07_winter', 'R08_cabin', 'R09_spring', 'R10_reflect', 'R11_family']) SC[k] = S(k);
  const mid = (k) => SC[k].tIn + SC[k].lead * 0.55;                // the actors change place while the lens is between places
  const inPond = (x, z) => ((x - POND.cx) / POND.rx) ** 2 + ((z - POND.cz) / POND.rz) ** 2 < 0.97;
  const inSwamp = (x, z) => ((x - SWAMP.cx) / SWAMP.rx) ** 2 + ((z - SWAMP.cz) / SWAMP.rz) ** 2 < 0.95;
  const SNOW_Y = WATER_Y + 0.045;
  const snowOn = SC.R07_winter.tIn + SC.R07_winter.lead * 0.5, snowOff = SC.R09_spring.tIn + SC.R09_spring.lead * 0.45;
  const groundAt = (x, z, t) => (t >= snowOn && t < snowOff && Math.hypot((x - POND.cx - 0.5) / 17, (z - POND.cz - 2.2) / 11.5) < 0.98 ? SNOW_Y : (Math.abs(x - CABIN[0]) < 8.5 && Math.abs(z - CABIN[1]) < 7.5 ? 0.0 : 0.0));
  const wetAt = (x, z, t) => !(t >= snowOn && t < snowOff) && (inPond(x, z) || inSwamp(x, z));

  // ---- actors: per name a list of [t0, fn(t) -> { p, yaw, face, pose, hide, open }] -----------------------------------
  const ACT = {};
  const key = (who, t0, fn) => (ACT[who] ||= []).push([t0, fn]);
  const hold = (p, yaw, face = 'calm', pose = {}, extra = {}) => () => ({ p, yaw, face, pose, ...extra });
  const hide = () => ({ hide: true, p: [0, -50, 0], yaw: 0, face: 'calm', pose: {} });
  const sink = (a) => (a.sink ?? 0.12) * a.s;
  /** A route through ground points, travelled at `speed` from t0 (or eased over t0..t1): walking on land with a duck's
   *  rolling gait, swimming where it is wet. */
  const route = (who, pts, t0, t1, { face = 'calm', speed = null, endYaw = null, stride = 0.3, head = {}, faceFn = null, poseFn = null } = {}) => {
    const a = cast[who], Ls = [0]; for (let i = 1; i < pts.length; i++) Ls.push(Ls[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = Ls[Ls.length - 1];
    const ptAt = (d) => { let i = 1; while (i < pts.length - 1 && Ls[i] < d) i++; const k = clamp((d - Ls[i - 1]) / Math.max(1e-6, Ls[i] - Ls[i - 1])); return { x: lerp(pts[i - 1][0], pts[i][0], k), z: lerp(pts[i - 1][1], pts[i][1], k), dir: Math.atan2(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) }; };
    return (t) => {
      const d = speed ? clamp((t - t0) * speed, 0, total) : ease.io(clamp((t - t0) / (t1 - t0))) * total, q = ptAt(d), moving = d > 1e-4 && d < total - 1e-4;
      const wet = wetAt(q.x, q.z, t), ph = d / (stride * a.s), y = wet ? WATER_Y + 0.02 - sink(a) + 0.01 * Math.sin(t * 2.2) : groundAt(q.x, q.z, t) + (moving ? 0.02 * a.s * Math.abs(Math.sin(Math.PI * ph)) : 0);
      const yaw = moving || endYaw === null ? deg(q.dir) : endYaw;
      const base = { swim: wet, sway: moving && !wet ? 7 * Math.sin(Math.PI * ph) : 0, step: moving && !wet ? Math.sin(Math.PI * ph) : 0, lean: moving ? 4 : 0, ...head };
      return { p: [q.x, y, q.z], yaw: moving ? deg(q.dir) : lerpAngleDeg(deg(q.dir), yaw, clamp((t - (t0 + (speed ? total / speed : t1 - t0))) / 0.6)), face: faceFn ? faceFn(t) : face, pose: poseFn ? { ...base, ...poseFn(t, moving) } : base };
    };
  };
  const lerpAngleDeg = (a, b, k) => deg(lerpAngle(rad(a), rad(b), k));
  const standAt = (who, x, z, yaw, face = 'calm', poseFn = null, faceFn = null) => (t) => {
    const a = cast[who], wet = wetAt(x, z, t), y = wet ? WATER_Y + 0.02 - sink(a) + 0.012 * Math.sin(t * 2 + x) : groundAt(x, z, t);
    return { p: [x, y, z], yaw: typeof yaw === 'function' ? yaw(t) : yaw, face: faceFn ? faceFn(t) : face, pose: { swim: wet, ...(poseFn ? poseFn(t) : {}) } };
  };
  const breathe = (t, k = 1) => ({ headPitch: 2 * k * Math.sin(t * 1.3), headRoll: 1.5 * k * Math.sin(t * 0.7) });

  // =====================================================================================================================
  // R01 the nest
  const R1 = SC.R01_nest, NX = NEST[0], NZ = NEST[1];
  const EGG = [[-0.62, 0.12], [-0.2, 0.36], [0.24, 0.3], [0.64, 0.08]].map(([x, z]) => [NX + x, NZ + z]), BIG = [NX + 0.02, NZ - 0.32];
  const tHatch = at('R01_nest:3', 0, 0.25), tWob = at('R01_nest:4', 0, 0.1), tBig = at('R01_nest:5', 0, 0.2), tRoll = at('R01_nest:6', 0, 0.2);
  props.eggs.forEach((e, i) => { e.group.position.set(EGG[i][0], 0.03, EGG[i][1]); });
  props.bigEgg.group.position.set(BIG[0], 0.03, BIG[1]);
  const MOM_NEST = [NX + 0.05, -0.2, NZ - 0.05], MOM_SIDE = [NX + 2.1, 0, NZ + 0.55];
  const tUp = at('R01_nest:2', 0, -0.2);
  key('mom', 0, (t) => {
    if (t < tUp) return { p: MOM_NEST, yaw: 18, face: t > 4 && t < at('R01_nest:1', 1, 0) ? 'kind' : 'calm', pose: { swim: true, ...breathe(t), wingL: [4, 0], wingR: [4, 0] } };
    const k = ease.io(clamp((t - tUp) / 1.6)), p = mix3(MOM_NEST, MOM_SIDE, k), hopK = Math.sin(Math.PI * k);
    const pat = t > tUp + 1.8 && t < tHatch - 0.2 ? 1 : 0, sing = t > tUp + 1.6 && t < tHatch;
    return { p: [p[0], p[1] + 0.25 * hopK, p[2]], yaw: lerp(18, -78, k), face: sing ? 'happy' : 'calm', open: sing && Math.sin(t * 9) > 0.2,
      pose: { swim: k < 0.5, step: k > 0 && k < 1 ? Math.sin(t * 14) : 0, wingR: [18 + 30 * pat * Math.abs(Math.sin(t * 5)), 40 * pat], wingL: [6, 0], headPitch: 14 * pat, headRoll: 6 * Math.sin(t * 2.5) * pat, sway: sing ? 5 * Math.sin(t * 2.5) : 0 } };
  });
  key('mom', tHatch + 0.4, (t) => {
    const speaking = t > L('R01_nest:7').segs[1].t0 - 0.4, look = speaking ? -40 : t < tBig ? -78 : -70;
    return { p: MOM_SIDE, yaw: look, face: t > tBig + 0.6 && t < tBig + 2.2 ? 'surprised' : 'happy', pose: { ...breathe(t), headYaw: speaking ? 22 : 0, wingL: [speaking ? 30 : 6, 0], wingR: [speaking ? 30 : 6, 0], headPitch: speaking ? -6 : 10 } };
  });
  // the four ducklings hatch one after another; the big egg wobbles; the grey one comes out with the cap on his head
  const DK = ['d1', 'd2', 'd3', 'd4'];
  DK.forEach((n, i) => {
    const th = tHatch + i * 0.42;
    key(n, 0, (t) => {
      if (t < th) return { p: [EGG[i][0], -0.5, EGG[i][1]], yaw: 0, face: 'sleep', pose: {}, hide: true };
      const k = ease.back(clamp((t - th) / 0.45)), y = lerp(-0.25, 0.04, k), lookBig = t > tWob ? 1 : 0;
      const peep = t < at('R01_nest:3', 1, 0) && Math.sin((t - th) * 11) > 0.3;
      return { p: [EGG[i][0], y, EGG[i][1]], yaw: lerp(10 - i * 6, (EGG[i][0] < BIG[0] ? 140 : -140) * 0.55, ease.io(clamp((t - tWob) / 0.8)) * lookBig) + 8 * Math.sin(t * 1.7 + i), face: t < tBig + 0.4 ? 'joy' : t < tRoll + 0.8 ? 'surprised' : 'happy', open: peep,
        pose: { swim: true, headPitch: -8 + 4 * Math.sin(t * 2 + i), wingL: [10 + 18 * Math.abs(Math.sin(t * 6 + i)) * (t < th + 1.2 ? 1 : 0), 0], wingR: [10 + 18 * Math.abs(Math.sin(t * 6 + i)) * (t < th + 1.2 ? 1 : 0), 0], y: 0.04 * Math.abs(Math.sin((t - th) * 5)) * (t < th + 1.5 ? 1 : 0) } };
    });
  });
  key('heroB', 0, (t) => {
    if (t < tBig) return { hide: true, p: [BIG[0], -0.6, BIG[1]], yaw: 0, face: 'calm', pose: {} };
    const k = ease.back(clamp((t - tBig) / 0.6)), y = lerp(-0.32, 0.04, k);
    return { p: [BIG[0], y, BIG[1]], yaw: 8 + 6 * Math.sin(t * 1.1), face: t < tRoll ? 'wonder' : t < tRoll + 1.2 ? 'surprised' : 'happy', pose: { swim: true, headRoll: t < tRoll ? 8 : 0, headPitch: -6, wingL: [8, 0], wingR: [8, 0] } };
  });
  // the shell cap: on his head until "또르르", then it rolls down the nest's front and lies on the bank
  const CAP0 = [BIG[0], 0.0, BIG[1]], CAP1 = [NX + 0.9, 0.0, NZ + 1.75];

  // =====================================================================================================================
  // R02 the pond: in a line, the mother first, the grey one last and alone
  const R2 = SC.R02_pond, tGo = R2.tIn + 1.0;
  const SWIM = [[-5.0, 3.0], [-3.8, 1.6], [-1.0, 0.7], [2.6, 0.2], [6.0, -1.2], [7.6, -3.3], [5.5, -5.2], [1.4, -5.9], [-3.2, -5.1], [-6.1, -3.0], [-5.4, -0.8], [-1.6, 0.0], [2.5, -0.9], [5.6, -2.2]];
  const nestSpot = { mom: [MOM_SIDE[0], MOM_SIDE[2]], d1: EGG[0], d2: EGG[1], d3: EGG[2], d4: EGG[3], heroB: BIG };
  const LINE = ['mom', 'd1', 'd2', 'd3', 'd4', 'heroB'], SPEED = 0.62;
  const tDive = at('R02_pond:4', 0, 2.75), tPopUp = at('R02_pond:4', 0, 3.95), tSplash0 = at('R02_pond:3', 0, 0.05), tSplash1 = at('R02_pond:3', 1, 0.2);
  LINE.forEach((n, i) => {
    const start = tGo + i * 1.45 + (n === 'heroB' ? 2.2 : 0), sp = nestSpot[n];
    const r = route(n, [sp, ...SWIM], start, null, { speed: SPEED, face: n === 'heroB' ? 'calm' : 'happy' });
    key(n, R2.tIn, (t) => {
      const o = r(t);
      const splash = n !== 'mom' && n !== 'heroB' && t > tSplash0 && t < tSplash1 ? 1 : 0;
      if (splash) { o.face = 'joy'; o.open = Math.sin(t * 10 + i) > 0.4; o.pose.wingL = [30 + 50 * Math.abs(Math.sin(t * 9 + i)), 0]; o.pose.wingR = [30 + 50 * Math.abs(Math.sin(t * 9 + i + 1)), 0]; o.p[1] += 0.04 * Math.abs(Math.sin(t * 9 + i)); }
      if (n === 'heroB') {
        o.face = t > at('R02_pond:4', 0, 0) && t < at('R02_pond:4', 1, 0) ? (t > tPopUp ? 'joy' : 'happy') : t > at('R02_pond:5', 0, -0.2) ? 'sad' : 'calm';
        const dive = t > tDive && t < tPopUp + 0.6 ? (t < tPopUp ? -ease.in(clamp((t - tDive) / 0.35)) * 1.2 : -1.2 + 1.2 * ease.back(clamp((t - tPopUp) / 0.45))) : 0;
        o.p[1] += dive; o.pose.lean = (o.pose.lean || 0) + (t > tDive - 0.25 && t < tDive + 0.35 ? 40 : 0);
        if (t > at('R02_pond:5', 0, -0.2)) o.pose.headPitch = 16;
      }
      if (n === 'mom') o.pose.headYaw = 25 * Math.sin(t * 0.6);
      return o;
    });
  });

  // =====================================================================================================================
  // R03 the farm yard
  const R3 = SC.R03_yard, [fx, fz] = FARM, swap3 = mid('R03_yard');
  const HEN_Y = [fx - 5.2, fz + 0.4], ROO = [fx - 3.4, fz - 0.6], DKY = [[fx + 3.0, fz + 1.0], [fx + 4.0, fz + 1.8], [fx + 4.8, fz + 0.6], [fx + 5.7, fz + 1.5]], MOMY = [fx + 6.8, fz - 0.2];
  const HERO_IN = [[fx - 11.5, fz + 6.0], [fx - 5.5, fz + 4.4], [fx - 0.6, fz + 3.4]], HERO_Y = HERO_IN[2];
  const t32 = L('R03_yard:2'), t33 = L('R03_yard:3'), t34 = L('R03_yard:4'), t35 = L('R03_yard:5'), t36 = L('R03_yard:6'), t37 = L('R03_yard:7'), t38 = L('R03_yard:8'), t39 = L('R03_yard:9');
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[1] - a[1]));
  const tease = (t) => (t > t33.segs[1].t0 - 0.3 && t < t35.t0 ? 1 : 0);
  key('rooster', 0, hide);
  key('rooster', swap3, standAt('rooster', ROO[0], ROO[1], (t) => (t < t32.t0 + 1 ? 30 : lerpAngleDeg(30, yawTo(ROO, HERO_Y) - 25, clamp((t - t32.t0 - 1) / 1)) ), 'calm', (t) => ({ ...breathe(t), plume: 6 * Math.sin(t * 1.4), wingL: [tease(t) ? 30 : 6, 0], wingR: [tease(t) ? 30 : 6, 0], headPitch: tease(t) ? -14 : t > t38.t0 ? 18 : 0, lean: t > t38.t0 && t < t39.t0 ? 8 : 0 }),
    (t) => (t > t38.t0 && t < t39.t0 ? 'sorry' : t > t36.t0 ? 'surprised' : tease(t) ? 'smug' : 'calm')));
  key('rooster', SC.R04_reeds.tIn + 2.5, hide);
  key('hen', 0, hide);
  key('hen', swap3, standAt('hen', HEN_Y[0], HEN_Y[1], 30, 'calm', (t) => ({ ...breathe(t), headPitch: 18 * Math.max(0, Math.sin(t * 1.9)) * (t < t33.t0 ? 1 : 0) }), (t) => (t > t35.t0 && t < t36.t0 ? 'sad' : t > t37.t0 && t < t38.t0 ? 'surprised' : 'calm')));
  key('hen', SC.R04_reeds.tIn + 2.5, hide);
  DK.forEach((n, i) => {
    key(n, swap3, standAt(n, DKY[i][0], DKY[i][1], (t) => (t < t32.t0 + 1.2 ? -20 : yawTo(DKY[i], HERO_Y) + 10 * Math.sin(t + i)), 'happy', (t) => ({ ...breathe(t), wingL: [tease(t) ? 24 : 6, 0], wingR: [tease(t) ? 24 : 6, 0], headPitch: t > t38.t0 && t < t39.t0 ? 16 : tease(t) ? -10 : 0 }),
      (t) => (t > t38.t0 && t < t39.t0 ? 'sorry' : t > t37.t0 && t < t38.t0 ? 'surprised' : tease(t) ? 'smug' : 'calm')));
    key(n, SC.R04_reeds.tIn + 2.5, hide);
  });
  // the mother: watches, then waddles over and hugs him (her wing round him), speaks up for him
  const MOM_HUG = [HERO_Y[0] + 1.05, HERO_Y[1] - 0.2];
  const mWalk = route('mom', [MOMY, [fx + 3.5, fz + 3.2], MOM_HUG], t36.t0 + 0.6, t36.t0 + 4.0, { face: 'kind', endYaw: -84 });
  key('mom', swap3, (t) => {
    if (t < t36.t0 + 0.6) return standAt('mom', MOMY[0], MOMY[1], -50, t > t35.t0 ? 'sad' : 'calm', (tt) => breathe(tt))(t);
    const o = mWalk(t), hug = ease.io(clamp((t - t36.t0 - 4.0) / 0.8)), speak = t > t37.segs[1].t0 - 0.3 && t < t37.t1 + 0.3;
    if (hug > 0) { o.pose.wingR = [lerp(6, 62, hug), lerp(0, 70, hug)]; o.pose.wingL = [speak ? 30 : 6, 0]; o.pose.headYaw = speak ? 60 : -10; o.face = speak ? 'happy' : 'kind'; o.pose.headPitch = speak ? -10 : 12; }
    return o;
  });
  key('mom', SC.R04_reeds.tIn + 2.5, hide);
  const tTear = at('R03_yard:5', 0, 2.6), tLeave = at('R03_yard:9', 0, 2.6);
  const heroIn = route('heroB', HERO_IN, t32.t0 + 0.2, t32.t1 + 0.3, { face: 'calm', endYaw: 12 });
  const heroOut = route('heroB', [HERO_Y, [fx - 5.5, fz + 4.8], [fx - 12.5, fz + 6.6]], tLeave, tLeave + 4.6, { face: 'sad' });
  key('heroB', swap3, (t) => {
    if (t < t32.t0 + 0.2) return { ...heroIn(t), hide: true };
    if (t >= tLeave) { const o = heroOut(t); o.pose.headPitch = 14; return o; }
    const o = heroIn(t), droop = ease.io(clamp((t - t35.t0 - 0.6) / 0.8)) * (1 - ease.io(clamp((t - t37.t0) / 1.0)) * 0.6);
    o.face = t > t39.t0 ? 'sad' : t > t37.t0 ? 'kind' : t > t35.t0 ? 'cry' : t > t33.t0 ? 'sad' : 'calm';
    o.yaw = t > t33.t0 && t < t35.t0 ? lerpAngleDeg(12, -38, ease.io(clamp((t - t33.t0) / 0.8))) : t > t36.t0 + 3.4 ? lerpAngleDeg(12, 40, ease.io(clamp((t - t36.t0 - 3.4) / 0.8))) : o.yaw;
    o.pose.headPitch = 34 * droop; o.pose.lean = 6 * droop;
    return o;
  });
  key('heroB', tLeave + 4.6, hide);

  // =====================================================================================================================
  // R04 the reeds, R05 the swamp
  const R4 = SC.R04_reeds, swap4 = mid('R04_reeds'), t41 = L('R04_reeds:1'), t45 = L('R04_reeds:5');
  const lanePts = Array.from({ length: 12 }, (_, i) => world.laneAt(i / 11));
  const tLook = at('R04_reeds:2', 0, 0.2), tLookE = at('R04_reeds:3', 1, 0);
  const reedWalk1 = route('heroB', lanePts.slice(0, 5), t41.t0 - 0.6, tLook, { face: 'calm' });
  const reedWalk2 = route('heroB', lanePts.slice(4), tLookE, t45.t1 + 0.2, { face: 'calm', endYaw: -60 });
  key('heroB', swap4, (t) => {
    if (t < tLook) return reedWalk1(t);
    if (t < tLookE) { const p = lanePts[4]; const k = pulse(t, tLook, tLookE, 0.6, 0.6); return { p: [p[0], 0, p[1]], yaw: lerpAngleDeg(-100, 10, ease.io(clamp((t - tLook) / 0.8))), face: 'wonder', pose: { headPitch: -32 * k, headYaw: 30 * Math.sin((t - tLook) * 0.9) * k } }; }
    const o = reedWalk2(t); o.face = t > at('R04_reeds:4', 0, 0) ? 'calm' : 'happy'; return o;
  });
  // R05: he stops by the swamp; the geese
  const R5 = SC.R05_swamp, t51 = L('R05_swamp:1'), t53 = L('R05_swamp:3'), t54 = L('R05_swamp:4'), t55 = L('R05_swamp:5'), t56 = L('R05_swamp:6'), t57 = L('R05_swamp:7'), t58 = L('R05_swamp:8');
  const HS = [-31.6, -1.6], HIDE = [-30.0, 0.2];
  const GS = [[-33.8, -2.9], [-35.6, -2.5], [-37.2, -3.2]];
  const tBang = at('R05_swamp:6', 0, 0.35), tFly = at('R05_swamp:6', 0, 3.0);
  const lanEnd = lanePts[11];
  const swampIn = route('heroB', [lanEnd, HS], t51.t0 + 0.4, t51.t0 + 2.6, { face: 'calm', endYaw: -70 });
  const toHide = route('heroB', [HS, HIDE], t57.t0 + 0.1, t57.t0 + 1.4, { face: 'scared', endYaw: -40 });
  key('heroB', R5.tIn, (t) => {
    if (t < t51.t0 + 2.6) return swampIn(t);
    if (t < t57.t0 + 0.1) {
      const hopK = t > t54.t0 && t < t54.t1 ? Math.abs(Math.sin((t - t54.t0) * 4.2)) : 0, play = t > t55.t0 && t < t55.t1 + 0.5 ? 1 : 0, startle = t > tBang ? 1 : 0;
      return { p: [HS[0], 0.32 * hopK, HS[1]], yaw: -70 + (play ? 25 * Math.sin((t - t55.t0) * 2.4) : 0), face: startle ? 'scared' : hopK > 0 || play ? 'joy' : t > t53.t0 ? 'happy' : 'calm', open: hopK > 0.5,
        pose: { wingL: [20 + 80 * hopK + 40 * play * Math.abs(Math.sin(t * 6)), 0], wingR: [20 + 80 * hopK + 40 * play * Math.abs(Math.sin(t * 6)), 0], tuck: hopK, headPitch: startle ? -14 : -4, lean: startle ? -10 : 0 } };
    }
    if (t < t58.t0) { const o = toHide(t); o.pose.shake = [0.02 * Math.sin(t * 57), 0.012 * Math.sin(t * 49)]; o.pose.lean = 18; o.pose.headPitch = 12; o.p[1] -= 0.06; return o; }
    return { p: [HIDE[0], -0.06, HIDE[1]], yaw: -40, face: 'sleep', pose: { lean: 18, headPitch: 22 + 2 * Math.sin(t * 1.2), wingL: [0, 30], wingR: [0, 30] } };
  });
  key('heroB', SC.R06_autumn.tIn + 2.0, hide);
  ['g1', 'g2', 'g3'].forEach((n, i) => {
    key(n, 0, hide);
    const g = GS[i], flyK = (t) => ease.in(clamp((t - tFly - i * 0.25) / 3.2));
    key(n, R5.tIn + 0.5, (t) => {
      const f = flyK(t), startle = t > tBang + 0.15, talk = t > t53.segs[1].t0 - 0.2 && t < t53.t1 + 0.3, play = t > t55.t0 && t < t55.t1 + 0.4;
      if (f >= 1) return hide();
      const base = [g[0] + Math.sin(t * 0.5 + i) * 0.25 * (1 - f) + (play ? 0.8 * Math.sin((t - t55.t0) * 1.5 + i * 2) : 0), WATER_Y + 0.02 - sink(cast[n]) + 0.012 * Math.sin(t * 2 + i), g[1] + (play ? 0.6 * Math.cos((t - t55.t0) * 1.5 + i * 2) : 0)];
      const p = [base[0] - 14 * f, base[1] + 11 * f, base[2] - 6 * f];
      return { p, yaw: f > 0 ? -120 : 62 + 12 * Math.sin(t * 0.8 + i) + (play ? 60 * Math.sin((t - t55.t0) * 1.5 + i) : 0), face: startle ? 'surprised' : talk || play ? 'joy' : 'happy',
        pose: { swim: f < 0.02, wingL: [f > 0 ? 40 + 90 * Math.abs(Math.sin(t * 9 + i)) : startle ? 60 : 6, 0], wingR: [f > 0 ? 40 + 90 * Math.abs(Math.sin(t * 9 + i)) : startle ? 60 : 6, 0], headPitch: startle ? -16 : 0, neckPitch: f > 0 ? 30 : 0, lean: f > 0 ? -10 : 0 } };
    });
    key(n, SC.R06_autumn.tIn + 2.0, hide);
  });

  // =====================================================================================================================
  // R06 autumn at the pond: the young bird; swans fly over
  const R6 = SC.R06_autumn, swap6 = mid('R06_autumn'), t62 = L('R06_autumn:2'), t64 = L('R06_autumn:4'), t65 = L('R06_autumn:5'), t66 = L('R06_autumn:6');
  const SHORE = [[-9.2, 7.6], [-5.6, 7.3], [-2.2, 6.9], [0.4, 6.4]], YSPOT = SHORE[3];
  const shoreWalk = route('heroY', SHORE, t62.t0 - 0.6, t62.t1 + 1.2, { face: 'calm', endYaw: -16 });
  const tUpLook = at('R06_autumn:4', 0, 0.3);
  key('heroY', 0, hide);
  key('heroY', swap6, (t) => {
    const o = shoreWalk(t), look = ease.io(clamp((t - tUpLook) / 1.0));
    o.pose.headPitch = -52 * look; o.pose.neckPitch = -24 * look; o.pose.lean = -8 * look; o.pose.headYaw = look * (t < t66.t0 ? 14 * Math.sin((t - tUpLook) * 0.5) : 0);
    o.face = t > t66.segs[1].t0 - 0.2 ? 'sad' : t > at('R06_autumn:5', 0, 0) ? 'wonder' : look > 0.5 ? 'happy' : 'calm';
    return o;
  });
  const swanFly = (n, dz, dy, lag) => (t) => {
    const k = clamp((t - t64.t0 + 0.4 - lag) / (t65.t1 - t64.t0 + 1.2)), x = lerp(19, -21, k);
    if (k <= 0 || k >= 1) return hide();
    return { p: [x, 5.6 + dy + 0.25 * Math.sin(t * 2 + lag), -6.5 + dz], yaw: -90, face: 'happy', open: t > at('R06_autumn:5', 0, 0) && t < at('R06_autumn:5', 0, 1.2) && n === 'swanA', pose: { swim: true, wingL: [55 + 55 * Math.sin(t * 5 + lag * 3), 0], wingR: [55 + 55 * Math.sin(t * 5 + lag * 3), 0], neckPitch: 55, headPitch: -40, lean: 0 } };
  };
  key('swanA', 0, hide); key('swanB', 0, hide);
  key('swanA', t64.t0 - 1, swanFly('swanA', 0, 0, 0)); key('swanB', t64.t0 - 1, swanFly('swanB', -1.2, 0.6, 0.7));
  key('swanA', t65.t1 + 1.5, hide); key('swanB', t65.t1 + 1.5, hide);

  // =====================================================================================================================
  // R07 winter: the ice holds his feet; the farmer
  const R7 = SC.R07_winter, t71 = L('R07_winter:1'), t72 = L('R07_winter:2'), t73 = L('R07_winter:3'), t74 = L('R07_winter:4'), t75 = L('R07_winter:5'), t76 = L('R07_winter:6'), t77 = L('R07_winter:7'), t78 = L('R07_winter:8'), t79 = L('R07_winter:9');
  const ICE = [1.4, 1.6], FARM_IN = [[16.5, 7.6], [9.5, 5.4], [3.1, 2.7]], FSPOT = FARM_IN[2];
  const tTap = [at('R07_winter:6', 0, 1.2), at('R07_winter:6', 0, 1.9)], tCrack = at('R07_winter:7', 0, 0.1), tOut = at('R07_winter:7', 0, 2.6), tPick = at('R07_winter:8', 0, 1.2);
  const onIce = route('heroY', [YSPOT, [1.0, 4.2], ICE], t71.t0 + 0.3, t71.t1 + 0.4, { face: 'calm', endYaw: 20 });
  key('heroY', R7.tIn, (t) => {
    if (t < t71.t1 + 0.4) { const o = onIce(t); o.p[1] = Math.max(o.p[1], t >= snowOn ? SNOW_Y : 0); o.pose.swim = false; return o; }
    const p = [ICE[0], SNOW_Y, ICE[1]];
    if (t >= tPick) return null;                                  // in the farmer's arms (placed below)
    const tug = t > t72.t0 + 2.2 && t < t73.t0 ? Math.max(0, Math.sin((t - t72.t0) * 7)) : 0, shiver = t > t73.t0 && t < t74.t0 + 1.5 ? 1 : t > t74.t0 + 1.5 && t < tCrack ? 0.35 : 0, wrap = ease.io(clamp((t - t74.t0 - 0.2) / 1.0)) * (1 - ease.io(clamp((t - tCrack) / 0.5)));
    const free = t > tOut ? ease.back(clamp((t - tOut) / 0.5)) : 0;
    return { p: [p[0], p[1] + 0.25 * Math.sin(Math.PI * clamp((t - tOut) / 0.5)) * (t > tOut ? 1 : 0), p[2]], yaw: t > t75.t0 + 2 ? lerpAngleDeg(20, 60, ease.io(clamp((t - t75.t0 - 2) / 0.8))) : 20,
      face: t > tOut ? 'joy' : t > tCrack ? 'surprised' : t > t75.t0 + 2 ? 'wonder' : wrap > 0.5 ? 'calm' : t > t73.t0 ? 'scared' : t > t72.t0 + 2 ? 'sad' : 'calm',
      pose: { lean: 8 * tug, step: tug, headPitch: 10 * tug - (t > t75.t0 + 2 ? 14 : 0), shake: shiver ? [0.02 * shiver * Math.sin(t * 61), 0.014 * shiver * Math.sin(t * 53)] : undefined, wingL: [lerp(4, 30, wrap) + 40 * free * Math.abs(Math.sin(t * 8)), lerp(0, 75, wrap)], wingR: [lerp(4, 30, wrap) + 40 * free * Math.abs(Math.sin(t * 8)), lerp(0, 75, wrap)] } };
  });
  const tCarry = at('R07_winter:9', 0, 1.0);
  const farmerIn = route('farmer', FARM_IN, t75.t0 - 0.2, t75.t0 + 3.2, { face: 'kind', endYaw: -62, stride: 0.6 });
  const farmerOut = route('farmer', [FSPOT, [7.5, 4.6], [13.5, 6.8]], tCarry, tCarry + 7.5, { face: 'happy', stride: 0.6 });
  key('farmer', 0, hide);
  key('farmer', t75.t0 - 0.3, (t) => {
    const o = t < tCarry ? farmerIn(t) : farmerOut(t);
    const walking = (t > t75.t0 - 0.2 && t < t75.t0 + 3.2) || (t > tCarry && t < tCarry + 7.5), ph = t * 3.2;
    let tap = 0; for (const tt of tTap) tap = Math.max(tap, pulse(t, tt - 0.3, tt + 0.25, 0.25, 0.2));
    const crouch = pulse(t, t76.t0 + 0.4, tOut + 0.4, 0.5, 0.5), lift = pulse(t, tPick - 0.9, tPick + 0.3, 0.4, 0.3), carry = t > tPick ? 1 : 0;
    o.pose = { ...o.pose, sway: 0, step: walking ? Math.sin(ph) : 0, lean: 26 * crouch + 22 * lift + (carry ? 4 : 0), armR: [carry ? 62 : 10 + 50 * crouch + 40 * tap + 50 * lift, carry ? 26 : 0], armL: [carry ? 62 : 10 + 50 * lift, carry ? 26 : 0], headPitch: 16 * crouch + (carry ? 22 : 0), headYaw: carry ? 0 : 0 };
    o.face = t > t79.t0 ? 'happy' : t > tOut ? 'happy' : t > t76.t0 ? 'effort' : t > t75.segs[1].t0 - 0.4 ? 'worried' : 'kind';
    return o;
  });
  key('farmer', SC.R08_cabin.tIn + 1.2, hide);

  // =====================================================================================================================
  // R08 grandma's room
  const R8 = SC.R08_cabin, swap8 = mid('R08_cabin'), [cx, cz] = CABIN;
  const t81 = L('R08_cabin:1'), t84 = L('R08_cabin:4'), t85 = L('R08_cabin:5'), t86 = L('R08_cabin:6'), t87 = L('R08_cabin:7'), t88 = L('R08_cabin:8'), t89 = L('R08_cabin:9');
  const FR = [cx - 6.4, cz + 2.6], HERO8 = [cx - 3.6, cz + 3.0], CAT8 = [cx - 0.5, cz + 2.4], HEN8 = [cx + 3.0, cz + 0.6], GMA = [cx + 4.9, cz - 2.1];
  const tSet = at('R08_cabin:1', 0, 2.2), tQuack = at('R08_cabin:6', 0, 1.15), tLaugh = at('R08_cabin:6', 0, 2.3), tShake = at('R08_cabin:7', 's2', 0.2);
  key('farmer', swap8, (t) => {
    const set = pulse(t, tSet - 1.2, tSet + 0.8, 0.7, 0.6), carry = t < tSet ? 1 : 0;
    return { p: [FR[0], 0.0, FR[1]], yaw: 58, face: t > tLaugh && t < t87.t0 ? 'laugh' : 'kind', open: t > tLaugh && t < t87.t0 && Math.sin(t * 10) > 0, pose: { lean: 24 * set, armR: [carry ? 62 : 8, carry ? 26 : 0], armL: [carry ? 62 : 8, carry ? 26 : 0], headPitch: carry ? 18 : 6, ...breathe(t) } };
  });
  key('farmer', SC.R09_spring.tIn + 1.0, hide);
  key('grandma', 0, hide);
  key('grandma', swap8, (t) => ({ p: [GMA[0], 0.0, GMA[1]], yaw: -42, face: t > tLaugh && t < t87.t0 ? 'laugh' : 'happy', open: t > tLaugh && t < t87.t0 && Math.sin(t * 9 + 1) > 0, pose: { ...breathe(t), lean: t > tLaugh && t < t87.t0 ? 6 * Math.abs(Math.sin(t * 6)) : 0, armL: [30, 10], armR: [36, 14] } }));
  key('grandma', SC.R09_spring.tIn + 1.0, hide);
  key('cat', 0, hide);
  const laughing = (t) => t > tLaugh && t < t87.t0 - 0.3;
  key('cat', swap8, (t) => ({ p: [CAT8[0], 0.0, CAT8[1]], yaw: -48, face: laughing(t) ? 'laugh' : t > t84.t0 && t < t85.t0 ? 'sly' : 'calm', open: laughing(t) && Math.sin(t * 11) > 0,
    pose: { tail: 20 * Math.sin(t * 1.6), headPitch: t > t89.t0 && t < t89.segs[1].t0 ? 14 * Math.max(0, Math.sin((t - t89.t0) * 5)) : 4 * Math.sin(t * 0.9), headRoll: t > t84.t0 && t < t85.t0 ? 10 : 0, y: laughing(t) ? 0.04 * Math.abs(Math.sin(t * 7)) : 0 } }));
  key('cat', SC.R09_spring.tIn + 1.0, hide);
  key('hen', swap8, (t) => ({ p: [HEN8[0], 0.78, HEN8[1]], yaw: -56, face: laughing(t) ? 'laugh' : 'calm', open: laughing(t) && Math.sin(t * 10 + 2) > 0,
    pose: { swim: true, ...breathe(t), headPitch: t > t89.t0 && t < t89.segs[1].t0 ? 16 * Math.max(0, Math.sin((t - t89.t0) * 5 + 1)) : 0, wingL: [laughing(t) ? 30 : 4, 0], wingR: [laughing(t) ? 30 : 4, 0] } }));
  key('hen', SC.R09_spring.tIn + 1.0, hide);
  key('heroY', swap8, (t) => {
    if (t < tSet) { const f = cast.farmer; const p = v3(f.chestPoint(0, 0.62, 0.66)); return { p: [p[0], p[1] - 0.5, p[2]], yaw: 58, face: 'sleep', pose: { swim: true, wingL: [0, 40], wingR: [0, 40] } }; }
    const quack = t > tQuack - 0.1 && t < tQuack + 0.7, proud = t > t88.t0 && t < t88.segs[0].t1 + 0.2, shake = t > tShake && t < tShake + 1.8;
    const k = ease.io(clamp((t - tSet) / 0.5));
    return { p: [HERO8[0], 0.0, HERO8[1]], yaw: 52, face: quack ? 'surprised' : laughing(t) ? 'laugh' : proud ? 'joy' : shake ? 'calm' : t > t85.t0 ? 'calm' : t < tSet + 1.2 ? 'sleep' : 'happy', open: quack || (laughing(t) && Math.sin(t * 10 + 1) > 0),
      pose: { headYaw: shake ? 28 * Math.sin((t - tShake) * 9) : 0, wingL: [proud ? 30 + 40 * Math.abs(Math.sin(t * 7)) : 6, 0], wingR: [proud ? 30 + 40 * Math.abs(Math.sin(t * 7)) : 6, 0], lean: quack ? -12 : 0, headPitch: quack ? -18 : 0, y: laughing(t) ? 0.04 * Math.abs(Math.sin(t * 8)) : 0 } };
  });

  // =====================================================================================================================
  // R09 spring: he stretches, flaps and flies
  const R9 = SC.R09_spring, swap9 = mid('R09_spring'), t92 = L('R09_spring:2'), t93 = L('R09_spring:3'), t94 = L('R09_spring:4'), t95 = L('R09_spring:5'), t96 = L('R09_spring:6');
  const SPOT9 = [-1.4, 6.2], tFlyUp = at('R09_spring:6', 0, 0.2);
  const outWalk = route('heroY', [[-9.6, 5.9], [-6.0, 6.5], SPOT9], t92.t0 - 0.4, t92.t1 + 0.4, { face: 'happy', endYaw: 14 });
  key('heroY', swap9, (t) => {
    if (t < t93.t0) return outWalk(t);
    const stretch = ease.io(clamp((t - t93.t0 - 0.4) / 1.4)), wide = ease.io(clamp((t - t93.t0 - 1.6) / 1.2)), flap = t > t95.t0 + 0.2 ? 1 : 0, rise = ease.io(clamp((t - t95.t0 - 1.6) / 2.4));
    const fly = clamp((t - tFlyUp) / 4.2), fe = ease.in(fly);
    if (fly >= 1) return hide();
    const fw = flap ? 72 + 48 * Math.sin(t * (fly > 0 ? 11 : 13)) : lerp(6, 110, wide);
    return { p: [SPOT9[0] + 12 * fe, 0.32 * rise + 10 * fe, SPOT9[1] - 9 * fe], yaw: fly > 0 ? lerpAngleDeg(14, 120, clamp(fly * 3)) : 14, face: t > t94.t0 ? 'joy' : stretch > 0.3 ? 'happy' : 'calm', open: t > t94.t0 && t < t94.t1 && Math.sin(t * 8) > 0.3,
      pose: { lean: -14 * stretch * (1 - flap) + (fly > 0 ? 20 : 0), headPitch: -20 * stretch, neckPitch: -10 * stretch, wingL: [fw, 0], wingR: [fw, 0], tuck: rise } };
  });
  key('heroY', SC.R10_reflect.tIn, hide);

  // =====================================================================================================================
  // R10 the reflection, R11 the swans
  const R10 = SC.R10_reflect, t101 = L('R10_reflect:1'), t102 = L('R10_reflect:2'), t103 = L('R10_reflect:3'), t104 = L('R10_reflect:4');
  const SWAN = [-1.0, 0.5], tLand = t101.t0 + 2.4, tSee = at('R10_reflect:2', 0, 2.7), tWings = at('R10_reflect:3', 0, 1.6);
  key('heroS', 0, hide);
  key('heroS', R10.tIn + 0.6, (t) => {
    const k = clamp((t - R10.tIn - 0.6) / (tLand - R10.tIn - 0.6)), e = ease.out(k), swimY = WATER_Y + 0.02 - sink(cast.heroS);
    const p = [lerp(-9, SWAN[0], e), lerp(7.5, swimY, ease.io(k)) + 0.012 * Math.sin(t * 2), lerp(-4, SWAN[1], e)];
    const look = ease.io(clamp((t - tLand - 0.6) / 1.2)) * (1 - ease.io(clamp((t - t104.t0 + 0.3) / 0.6)) * 0.7), wide = pulse(t, tWings, t104.t0 + 0.2, 1.2, 0.8);
    return { p, yaw: k < 1 ? 70 : lerpAngleDeg(70, 12, ease.io(clamp((t - tLand) / 1.4))), face: t > at('R10_reflect:4', 's1', 0) ? 'joy' : t > t104.t0 - 0.3 ? 'surprised' : t > tSee ? 'wonder' : 'calm',
      pose: { swim: k >= 1, wingL: [k < 1 ? 70 + 20 * Math.sin(t * 3) : lerp(6, 95, wide), 0], wingR: [k < 1 ? 70 + 20 * Math.sin(t * 3) : lerp(6, 95, wide), 0], neckPitch: 26 * look, headPitch: 34 * look, lean: k < 1 ? -8 : 0 } };
  });
  const R11 = SC.R11_family, t111 = L('R11_family:1'), t112 = L('R11_family:2'), t113 = L('R11_family:3'), t114 = L('R11_family:4'), t115 = L('R11_family:5'), t116 = L('R11_family:6');
  const DANCE = [0.9, 0.2], dance = (i, t) => { const a = (t - t115.t0) * 0.42 + i * TAU / 3; return [DANCE[0] + Math.cos(a) * 2.1, DANCE[1] + Math.sin(a) * 1.5, a]; };
  key('heroS', t111.t0, (t) => {
    const swimY = WATER_Y + 0.02 - sink(cast.heroS) + 0.012 * Math.sin(t * 2), joy = t > t113.t0 && t < t113.t1 + 0.3, danceK = ease.io(clamp((t - t115.t0 + 0.6) / 1.2));
    let x = SWAN[0], z = SWAN[1], yaw = t > t112.t0 ? 60 : 12;
    if (danceK > 0) { const [dx, dz, a] = dance(0, t); x = lerp(x, dx, danceK); z = lerp(z, dz, danceK); yaw = lerp(yaw, deg(a) + 180, danceK); }
    return { p: [x, swimY, z], yaw, face: joy ? 'joy' : t > t114.t0 ? 'happy' : 'happy', open: joy && Math.sin(t * 9) > 0.4,
      pose: { swim: true, wingL: [joy ? 40 + 60 * Math.abs(Math.sin(t * 8)) : 8, 0], wingR: [joy ? 40 + 60 * Math.abs(Math.sin(t * 8)) : 8, 0], neckPitch: joy ? -16 : 6 * Math.sin(t * 1.4), headPitch: joy ? -16 : 0 } };
  });
  ['swanA', 'swanB'].forEach((n, i) => {
    const IN = i ? [[14, 1.4], [4.4, 1.8]] : [[13, -2.6], [2.6, -0.4]];
    const swimIn = route(n, IN, t111.t0 + 0.8, t112.t0 + 2.4, { face: 'happy', endYaw: -110 + i * 20 });
    key(n, t111.t0, (t) => {
      const danceK = ease.io(clamp((t - t115.t0 + 0.6) / 1.2)), o = swimIn(t);
      if (danceK > 0) { const [dx, dz, a] = dance(i + 1, t); o.p[0] = lerp(o.p[0], dx, danceK); o.p[2] = lerp(o.p[2], dz, danceK); o.yaw = lerp(o.yaw, deg(a) + 180, danceK); }
      o.pose.neckPitch = 6 * Math.sin(t * 1.3 + i); o.pose.wingL = [danceK > 0 ? 20 + 20 * Math.sin(t * 2 + i) : 6, 0]; o.pose.wingR = o.pose.wingL;
      o.face = t > t114.t0 ? 'happy' : 'kind';
      return o;
    });
  });
  // the mother and the ducklings far off on the far bank, waving their wings
  const FB = [[-8.2, 6.0], [-7.0, 6.7], [-6.0, 6.1], [-9.1, 6.9], [-5.1, 6.9]];
  ['mom', ...DK].forEach((n, i) => {
    key(n, mid('R11_family'), (t) => {
      const wave = t > t114.t0 - 0.2 ? 1 : 0, sp = FB[i];
      return { p: [sp[0], 0.0, sp[1]], yaw: 40 + (n === 'mom' ? 0 : 10 * Math.sin(t + i)), face: wave ? (n === 'mom' && t > t114.segs[1].t0 - 0.3 ? 'joy' : 'happy') : 'calm', pose: { wingL: [wave ? 40 + 60 * Math.abs(Math.sin(t * 5 + i)) : 6, 0], wingR: [wave ? 40 + 60 * Math.abs(Math.sin(t * 5 + i + 0.5)) : 6, 0], ...breathe(t) } };
    });
  });

  // ---- sort the keys; one moment of one actor --------------------------------------------------------------------------
  for (const k of Object.keys(ACT)) ACT[k].sort((a, b) => a[0] - b[0]);
  const actorAt = (who, t) => { const Lk = ACT[who]; if (!Lk) return hide(); let f = null; for (const [t0, fn] of Lk) { if (t0 <= t) f = fn; else break; } return f ? f(t) : hide(); };
  const smooth = (who, t, w = 0.5) => { const o = [0, 0, 0]; let n = 0; for (let i = 0; i < 5; i++) { const s = actorAt(who, t - w * i / 4); if (!s || s.hide) continue; o[0] += s.p[0]; o[1] += s.p[1]; o[2] += s.p[2]; n++; } return n ? o.map((v) => v / n) : [0, 0, 0]; };

  // ---- who speaks: group voices go to every member; the face follows the seg's emotion unless the staging says ------------
  const HERO_OF = (t) => (t < SC.R06_autumn.tIn + 2 ? 'heroB' : t < SC.R10_reflect.tIn + 0.5 ? 'heroY' : 'heroS');
  const VOICE = { mom: ['mom'], rooster: ['rooster'], ducks: DK, geese: ['g1', 'g2', 'g3'], farmer: ['farmer'], cat: ['cat'], hen: ['hen'], swan: ['swanA'] };
  const SAY = { 'R01_nest:7:1': 'happy', 'R03_yard:3:1': 'smug', 'R03_yard:4:1': 'smug', 'R03_yard:7:1': 'happy', 'R03_yard:8:1': 'sorry', 'R05_swamp:3:1': 'joy', 'R06_autumn:6:1': 'sad', 'R07_winter:5:1': 'worried',
    'R08_cabin:4:1': 'sly', 'R08_cabin:7:1': 'calm', 'R08_cabin:8:0': 'joy', 'R08_cabin:9:1': 'happy', 'R10_reflect:4:0': 'surprised', 'R11_family:2:1': 'happy', 'R11_family:4:1': 'joy' };
  const voiced = (who, t) => { const sp = D.speaking(t); if (!sp || sp.who === 'nar') return null; const list = sp.who === 'hero' ? [HERO_OF(t)] : VOICE[sp.who] || []; return list.includes(who) ? sp : null; };

  // ---- the sets --------------------------------------------------------------------------------------------------------------
  stage.wave('pond', 0.3, true); stage.wave('summer', 0.5, true);
  stage.wave('farm', SC.R03_yard.tIn + 1.2, true);
  stage.wave('marsh', SC.R04_reeds.tIn + 1.6, true);
  stage.wave('summer', SC.R06_autumn.tIn + 0.4, false); stage.wave('autumn', SC.R06_autumn.tIn + 2.0, true);
  stage.wave('autumn', SC.R07_winter.tIn + 0.2, false); stage.wave('winter', snowOn + 0.3, true);
  stage.wave('cabin', SC.R08_cabin.tIn + 1.0, true);
  stage.wave('winter', SC.R09_spring.tIn + 0.2, false); stage.wave('spring', snowOff + 0.3, true);
  stage.wave('farm', SC.R04_reeds.tIn + 4.0, false); stage.wave('marsh', SC.R06_autumn.tIn + 2.4, false); stage.wave('cabin', SC.R09_spring.tIn + 2.4, false);

  // ---- props each moment ------------------------------------------------------------------------------------------------------
  const _p = new THREE.Vector3();
  const propsAt = (t) => {
    props.eggs.forEach((e, i) => { const th = tHatch + i * 0.42; e.open(ease.out(clamp((t - th) / 0.35))); e.wobble(t < th ? 0.04 * Math.sin(t * 3 + i) * (t > tUp ? 1 : 0) : 0); e.group.visible = t < SC.R02_pond.tIn + 6; });
    const big = props.bigEgg, wob = t > tWob && t < tBig ? 0.22 * Math.sin((t - tWob) * 9) * (0.6 + 0.4 * Math.sin((t - tWob) * 1.3)) : 0;
    big.wobble(wob); big.capF.visible = big.capS.visible = t < tBig; big.group.visible = t < SC.R02_pond.tIn + 6;
    const hb = cast.heroB; if (hb.cap) hb.cap.visible = t >= tBig && t < tRoll;
    const cp = props.cap; cp.group.visible = t >= tRoll && t < SC.R03_yard.tIn + 2;
    if (cp.group.visible) {
      const k = clamp((t - tRoll) / 1.5), e = ease.out(k);
      const start = [CAP0[0], 0.75, CAP0[2]];
      cp.group.position.set(lerp(start[0], CAP1[0], e), Math.max(0.0, lerp(start[1], 0, ease.in(clamp(k * 1.6))) + 0.18 * Math.abs(Math.sin(k * Math.PI * 2.5)) * (1 - k)), lerp(start[2], CAP1[2], e));
      cp.roll.rotation.z = -e * 9.5; cp.group.rotation.y = 0.4;
    }
    // the tear
    const tr = props.tear, tk = clamp((t - tTear) / 0.9);
    tr.group.visible = t > tTear && t < tTear + 0.9;
    if (tr.group.visible) { const h = cast.heroB; h.headPoint(0.07, 0.23, 0.13, _p); tr.group.position.set(_p.x, lerp(_p.y, 0.02, ease.in(tk)), _p.z + 0.05); }
    // ice shards round his feet: they tip up when the ice cracks
    props.shards.forEach((s, i) => { s.group.visible = t >= snowOn && t < SC.R08_cabin.tIn + 2; const a = i / props.shards.length * TAU; s.group.position.set(ICE[0] + Math.cos(a) * 0.28, SNOW_Y + 0.004, ICE[1] + Math.sin(a) * 0.22); s.group.rotation.y = -a; s.tip.rotation.z = t > tCrack ? 0.35 * ease.back(clamp((t - tCrack) / 0.3)) : 0; });
    // the snow and the reflection
    world.snow.visible = t >= snowOn && t < snowOff;
    world.reflection.visible = t > tSee && t < at('R11_family:1', 0, 2.0);
    world.reflection.position.set(SWAN[0], WATER_Y + 0.004, SWAN[1] + 2.75);   // card y runs away from the lens: head near, body under him
    // ripples under the swimmers
    let r = 0;
    for (const n of ['mom', 'd1', 'd2', 'd3', 'd4', 'heroB', 'heroS', 'swanA', 'swanB', 'g1', 'g2', 'g3']) {
      const a = cast[n]; if (r >= world.ripples.length) break;
      if (!a.group.visible || a.group.position.y > WATER_Y + 0.05 || !wetAt(a.group.position.x, a.group.position.z, t)) continue;
      const m = world.ripples[r++], ph = (t * 0.5 + r * 0.37) % 1; m.visible = true; m.position.set(a.group.position.x, WATER_Y + 0.006, a.group.position.z); m.scale.setScalar(a.s * (0.9 + 0.5 * ph) * (n.startsWith('d') ? 0.9 : 1.2));
    }
    for (; r < world.ripples.length; r++) world.ripples[r].visible = false;
    // the seasons' air
    life.autumn.group.visible = t > SC.R06_autumn.tIn + 1.5 && t < SC.R07_winter.tIn + 1.0;
    life.snow.group.visible = t > SC.R07_winter.tIn + 0.4 && t < SC.R08_cabin.tIn + 1.5;
    life.spring.group.visible = t > SC.R09_spring.tIn + 2.0;
    // a set folded flat leaves no pale cards lying on the meadow: a piece shows only while it stands even a little
    for (const nm of ['summer', 'autumn', 'winter', 'spring', 'farm', 'marsh', 'cabin']) for (const h of stage.sets[nm] || []) h.group.visible = (h.p ?? 1) > 0.003;
    life.summer.group.visible = t < SC.R06_autumn.tIn + 1.0;
  };

  // ---- one moment ----------------------------------------------------------------------------------------------------------
  const update = (t) => {
    // the farmer first (the hero may ride in his arms)
    const order = ['farmer', ...Object.keys(cast).filter((n) => n !== 'farmer')];
    for (const n of order) {
      const a = cast[n]; let s = actorAt(n, t);
      if (s === null && n === 'heroY') {                               // in the farmer's arms
        const f = cast.farmer; f.group.updateMatrixWorld(true); const p = v3(f.chestPoint(0, 0.62, 0.66));
        s = { p: [p[0], p[1] - 0.5, p[2]], yaw: deg(f.group.rotation.y) + 0, face: t > at('R07_winter:9', 0, 1.6) ? 'sleep' : 'happy', pose: { swim: true, wingL: [0, 40], wingR: [0, 40], headRoll: 6 } };
      }
      if (!s || s.hide) { a.group.visible = false; continue; }
      a.group.visible = true;
      a.group.position.set(s.p[0], s.p[1], s.p[2]); a.group.rotation.y = rad(s.yaw);
      const sp = voiced(n, t);
      let face = s.face, open = !!s.open;
      if (sp) { const k = `${sp.line.id}:${sp.seg.k}`; face = SAY[k] || face; open = sp.open; }
      a.setFace(face, open); a.pose(s.pose || {});
    }
    propsAt(t);
    // the reeds part where he walks through them (R04)
    if (t > SC.R04_reeds.tIn && t < SC.R05_swamp.tIn + 6) {
      const h = cast.heroB.group.position;
      for (const hg of stage.sets.marsh) { const d = Math.hypot(hg.x - h.x, hg.z - h.z); if (d < 2.6) hg.sway += 0.035 * (1 - d / 2.6) * Math.sin(t * 7 + hg.id); }
    }
  };

  // ---- the lens ---------------------------------------------------------------------------------------------------------
  const aAt = (who, dy, dx = 0, w = 0.6) => (t) => up(smooth(who, t, w), dy, dx);
  const between = (a, b, dy, k = 0.5) => (t) => { const p = mix3(smooth(a, t, 0.6), smooth(b, t, 0.6), k); return up(p, dy); };
  const NESTP = [NX, 0.4, NZ];
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const F = [FARM[0], 0, FARM[1]], C8 = [CABIN[0], 0, CABIN[1]];
  const shots = [
    { name: 'wide: the pond rises', t: 0, move: 0, at: [0.0, 1.0, 0.6], yaw: -4, pitch: 40, dist: 42, drift: { dist: -0.25, yaw: 0.15 } },
    { name: 'the nest', t: at('R01_nest:1', 0, -0.6), move: 3.0, at: up(NESTP, 0.4, 0.4), yaw: 14, pitch: 30, dist: 12, drift: { dist: -0.12, yaw: 0.2 } },
    { name: 'she pats the eggs', t: at('R01_nest:2', 0, 0.4), move: 2.2, at: up(NESTP, 0.2, 0.9, 0.3), yaw: 8, pitch: 32, dist: 9.5, drift: { dist: -0.08, yaw: 0.25 } },
    { name: 'the eggs hatch', t: at('R01_nest:3', 0, -0.6), move: 1.4, at: up(NESTP, -0.05, 0.05, 0.2), yaw: 4, pitch: 30, dist: 7.0, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the big egg', t: at('R01_nest:4', 0, -0.3), move: 1.6, at: [BIG[0], 0.42, BIG[1]], yaw: -6, pitch: 26, dist: 5.6, band: 0.44, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'the cap rolls', t: at('R01_nest:6', 0, -0.2), move: 1.4, at: [NX + 0.5, 0.35, NZ + 0.9], yaw: 10, pitch: 30, dist: 6.4, band: 0.44, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'all my babies', t: at('R01_nest:7', 0, -0.4), move: 1.8, at: [NX + 1.0, 0.6, NZ + 0.3], yaw: 18, pitch: 26, dist: 8.6, band: 0.46, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'wide: down to the pond', t: SC.R02_pond.tIn + 0.2, move: 3.0, at: [-1.5, 0.8, 0.8], yaw: 4, pitch: 38, dist: 26, drift: { dist: -0.15, yaw: 0.2 } },
    { name: 'the line on the water', t: at('R02_pond:2', 0, -0.5), move: 2.2, at: between('mom', 'd4', 0.4), yaw: 10, pitch: 30, dist: 13, band: 0.42, drift: { dist: -0.05, yaw: 0.25 } },
    { name: 'splashing', t: at('R02_pond:3', 0, -0.4), move: 1.6, at: between('d1', 'd4', 0.3), yaw: -6, pitch: 28, dist: 9, band: 0.44, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'he dives', t: at('R02_pond:4', 0, -0.4), move: 1.6, at: aAt('heroB', 0.35, 0, 0.8), yaw: 12, pitch: 27, dist: 7.0, band: 0.44, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'last in the line', t: at('R02_pond:5', 0, -0.4), move: 2.0, at: between('d4', 'heroB', 0.4, 0.75), yaw: -14, pitch: 30, dist: 11, band: 0.42, drift: { dist: -0.06, yaw: -0.2 } },
    { name: 'wide: the farm yard', t: SC.R03_yard.tIn + 0.3, move: 3.6, at: up(F, 1.2, 0, -1), yaw: 2, pitch: 36, dist: 30, drift: { dist: -0.2, yaw: 0.15 } },
    { name: 'he waddles in', t: at('R03_yard:2', 0, -0.2), move: 2.0, at: aAt('heroB', 0.8, 1.5, 1.0), yaw: -4, pitch: 30, dist: 14, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the rooster', t: at('R03_yard:3', 0, -0.3), move: 1.6, at: [ROO[0] + 0.8, 0.9, ROO[1] + 0.8], yaw: 12, pitch: 24, dist: 7.6, band: 0.44, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the ducklings', t: at('R03_yard:4', 0, -0.3), move: 1.6, at: [DKY[1][0] + 0.2, 0.55, DKY[1][1]], yaw: -10, pitch: 26, dist: 7.6, band: 0.44, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'his tear', t: at('R03_yard:5', 0, -0.3), move: 1.6, at: [HERO_Y[0], 0.45, HERO_Y[1]], yaw: 6, pitch: 22, dist: 5.2, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the mother comes', t: at('R03_yard:6', 0, -0.3), move: 2.0, at: [HERO_Y[0] + 2.4, 0.8, HERO_Y[1] - 0.2], yaw: 8, pitch: 28, dist: 11, band: 0.44, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'she speaks up for him', t: at('R03_yard:7', 0, 0.2), move: 1.8, at: [HERO_Y[0] + 0.6, 0.7, HERO_Y[1]], yaw: -6, pitch: 24, dist: 7.0, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'sorry', t: at('R03_yard:8', 0, -0.3), move: 2.0, at: [fx - 0.2, 0.9, fz + 0.6], yaw: 2, pitch: 30, dist: 15, band: 0.4, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'he goes', t: at('R03_yard:9', 0, 1.0), move: 2.4, at: aAt('heroB', 0.6, -1.0, 1.0), yaw: -12, pitch: 30, dist: 12, band: 0.42, drift: { dist: 0.1, yaw: -0.2 } },
    { name: 'wide: into the reeds', t: SC.R04_reeds.tIn + 0.2, move: 4.2, at: [-23, 1.4, 2.4], yaw: 8, pitch: 34, dist: 22, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'among the reeds', t: at('R04_reeds:1', 0, 1.0), move: 2.4, at: aAt('heroB', 0.5, 0, 1.0), yaw: 20, pitch: 22, dist: 7.5, band: 0.44, drift: { dist: -0.03, yaw: 0.3 } },
    { name: 'reeds over his head', t: at('R04_reeds:2', 0, -0.2), move: 1.8, at: aAt('heroB', 1.2, 0, 0.6), yaw: 14, pitch: 14, dist: 6.4, band: 0.46, focus: aAt('heroB', 0.4, 0, 0.6), drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'pushing through', t: at('R04_reeds:4', 0, -0.4), move: 2.0, at: aAt('heroB', 0.5, 0, 1.2), yaw: 24, pitch: 24, dist: 8.5, band: 0.44, drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'wide: the swamp', t: at('R04_reeds:5', 0, 1.6), move: 3.0, at: [-33, 1.0, -2.2], yaw: 12, pitch: 33, dist: 19, drift: { dist: -0.12, yaw: 0.15 } },
    { name: 'the geese', t: at('R05_swamp:2', 0, -0.4), move: 2.0, at: [-34.4, 0.6, -2.4], yaw: 18, pitch: 26, dist: 11, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'let us play', t: at('R05_swamp:3', 0, -0.2), move: 1.6, at: [-35.2, 0.6, -2.6], yaw: 24, pitch: 24, dist: 7.6, band: 0.44, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'he jumps for joy', t: at('R05_swamp:4', 0, -0.3), move: 1.6, at: [HS[0] - 0.2, 0.55, HS[1]], yaw: 14, pitch: 24, dist: 6.4, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'they play', t: at('R05_swamp:5', 0, -0.2), move: 1.8, at: [-33.6, 0.6, -2.0], yaw: 16, pitch: 30, dist: 11, band: 0.42, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the bang: they fly', t: at('R05_swamp:6', 0, 1.0), move: 2.4, at: [-36, 2.6, -4], yaw: 10, pitch: 20, dist: 18, band: 0.42, drift: { dist: 0.15, yaw: 0.1 } },
    { name: 'he hides', t: at('R05_swamp:7', 0, -0.2), move: 1.8, at: [HIDE[0] - 0.3, 0.4, HIDE[1]], yaw: 16, pitch: 26, dist: 6.0, band: 0.46, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'hush, he rests', t: at('R05_swamp:8', 0, -0.2), move: 2.4, at: [HIDE[0] - 0.4, 0.35, HIDE[1]], yaw: 6, pitch: 30, dist: 8.0, band: 0.46, drift: { dist: 0.08, yaw: 0.1 } },
    { name: 'wide: autumn at the pond', t: SC.R06_autumn.tIn + 0.3, move: 4.4, at: [-0.5, 1.4, -0.5], yaw: -2, pitch: 36, dist: 36, drift: { dist: -0.2, yaw: 0.15 } },
    { name: 'he walks the shore', t: at('R06_autumn:2', 0, -0.4), move: 2.4, at: aAt('heroY', 0.9, 1.0, 1.0), yaw: 10, pitch: 26, dist: 11, band: 0.42, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'falling leaves', t: at('R06_autumn:3', 0, -0.2), move: 2.2, at: [-3, 2.2, -2], yaw: -4, pitch: 26, dist: 19, band: 0.4, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the swans fly over', t: at('R06_autumn:4', 0, -0.2), move: 2.0, at: [0.0, 4.6, -1.5], yaw: 4, pitch: 9, dist: 21, band: 0.44, focus: [0, 5.6, -6.5], drift: { dist: -0.05, yaw: -0.15 } },
    { name: 'he looks up', t: at('R06_autumn:6', 0, -0.4), move: 1.8, at: [YSPOT[0], 1.0, YSPOT[1]], yaw: 8, pitch: 16, dist: 6.8, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'wide: winter comes', t: SC.R07_winter.tIn + 0.2, move: 3.6, at: [0.5, 1.2, 1.0], yaw: 4, pitch: 40, dist: 32, drift: { dist: -0.25, yaw: 0.15 } },
    { name: 'on the ice', t: at('R07_winter:1', 0, 1.4), move: 2.4, at: [ICE[0], 0.7, ICE[1] + 1.0], yaw: 8, pitch: 28, dist: 10, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'stuck', t: at('R07_winter:2', 0, 1.6), move: 1.8, at: [ICE[0], 0.5, ICE[1]], yaw: -6, pitch: 26, dist: 6.0, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the farmer', t: at('R07_winter:5', 0, 0.6), move: 2.2, at: [2.3, 1.3, 2.2], yaw: -20, pitch: 20, dist: 10.5, band: 0.44, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'tap tap: crack', t: at('R07_winter:6', 0, -0.3), move: 1.6, at: [2.1, 1.15, 2.3], yaw: -40, pitch: 22, dist: 9.4, band: 0.46, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'in his arms', t: at('R07_winter:8', 0, 0.2), move: 1.8, at: aAt('farmer', 2.1, 0, 1.0), yaw: 14, pitch: 20, dist: 8.5, band: 0.46, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'asleep, home', t: at('R07_winter:9', 0, 0.4), move: 2.6, at: aAt('farmer', 1.8, -1.0, 1.4), yaw: 18, pitch: 26, dist: 12, band: 0.44, drift: { dist: 0.05, yaw: 0.1 } },
    { name: 'wide: grandma\'s room', t: SC.R08_cabin.tIn + 0.2, move: 4.6, at: up(C8, 1.6, 0, 0.6), yaw: 0, pitch: 38, dist: 28, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'by the stove', t: at('R08_cabin:2', 0, 0.2), move: 2.4, at: up(C8, 1.2, -1.4, 1.4), yaw: 6, pitch: 30, dist: 14, band: 0.42, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'dry feathers', t: at('R08_cabin:3', 0, 0.2), move: 1.8, at: [HERO8[0], 0.5, HERO8[1]], yaw: -8, pitch: 26, dist: 6.0, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the cat', t: at('R08_cabin:4', 0, -0.3), move: 1.6, at: [CAT8[0] - 0.6, 0.7, CAT8[1]], yaw: 6, pitch: 24, dist: 6.4, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'quack!', t: at('R08_cabin:5', 0, -0.2), move: 1.6, at: [HERO8[0] + 0.3, 0.55, HERO8[1]], yaw: 10, pitch: 24, dist: 6.0, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'everyone laughs', t: at('R08_cabin:6', 0, 1.8), move: 2.0, at: up(C8, 1.3, 0.2, 1.2), yaw: 2, pitch: 30, dist: 15, band: 0.42, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'the hen', t: at('R08_cabin:7', 0, -0.3), move: 1.6, at: [HEN8[0] - 0.4, 1.4, HEN8[1]], yaw: 0, pitch: 22, dist: 6.4, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'he shakes his head', t: at('R08_cabin:7', 's2', -0.3), move: 1.4, at: [HERO8[0], 0.5, HERO8[1]], yaw: -6, pitch: 24, dist: 5.6, band: 0.46, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'the best swimmer', t: at('R08_cabin:8', 0, -0.2), move: 1.6, at: [HERO8[0] + 0.2, 0.55, HERO8[1]], yaw: 12, pitch: 22, dist: 6.6, band: 0.46, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'they nod', t: at('R08_cabin:9', 0, -0.3), move: 2.0, at: [(CAT8[0] + HEN8[0]) / 2, 0.9, (CAT8[1] + HEN8[1]) / 2 + 0.3], yaw: 0, pitch: 26, dist: 9.6, band: 0.44, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'wide: spring at the pond', t: SC.R09_spring.tIn + 0.3, move: 4.4, at: [-1, 1.2, 0.4], yaw: -4, pitch: 36, dist: 34, drift: { dist: -0.2, yaw: 0.15 } },
    { name: 'out in the spring wind', t: at('R09_spring:2', 0, -0.4), move: 2.4, at: aAt('heroY', 0.9, 0.6, 1.0), yaw: 12, pitch: 24, dist: 10, band: 0.44, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'his wings', t: at('R09_spring:3', 0, -0.2), move: 1.8, at: [SPOT9[0], 0.9, SPOT9[1]], yaw: 4, pitch: 20, dist: 7.6, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'lift off', t: at('R09_spring:5', 0, -0.2), move: 1.8, at: [SPOT9[0], 1.1, SPOT9[1]], yaw: 8, pitch: 18, dist: 8.6, band: 0.46, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'he flies', t: at('R09_spring:6', 0, -0.1), move: 2.6, at: (t) => { const p = smooth('heroY', t, 0.8); return [lerp(p[0], 2, 0.4), lerp(p[1], 2.5, 0.5) + 0.6, lerp(p[2], 1, 0.4)]; }, yaw: 6, pitch: 16, dist: 18, band: 0.46, focus: aAt('heroY', 0.5, 0, 0.8), drift: { dist: 0.15, yaw: 0.1 } },
    { name: 'he comes down to the water', t: SC.R10_reflect.tIn + 0.2, move: 2.6, at: [-2.5, 1.6, 0.2], yaw: 10, pitch: 26, dist: 15, band: 0.44, focus: aAt('heroS', 0.6, 0, 0.6), drift: { dist: -0.1, yaw: 0.15 } },
    { name: 'who is in the water?', t: at('R10_reflect:1', 0, 3.0), move: 2.2, at: [SWAN[0], 0.5, SWAN[1] + 1.3], yaw: 64, pitch: 30, dist: 8.2, band: 0.5, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'long white neck', t: at('R10_reflect:3', 0, -0.3), move: 1.8, at: [SWAN[0], 1.6, SWAN[1]], yaw: 14, pitch: 20, dist: 6.8, band: 0.48, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'is this me?', t: at('R10_reflect:4', 0, -0.3), move: 1.6, at: [SWAN[0], 0.9, SWAN[1] + 0.8], yaw: 56, pitch: 26, dist: 7.2, band: 0.48, drift: { dist: -0.03, yaw: 0.15 } },
    { name: 'the swans come', t: at('R11_family:1', 0, 0.4), move: 2.4, at: [2.2, 1.2, 0.4], yaw: 6, pitch: 28, dist: 15, band: 0.42, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'be our friend', t: at('R11_family:2', 's1', -0.4), move: 1.8, at: between('heroS', 'swanA', 1.4), yaw: 10, pitch: 22, dist: 9.0, band: 0.46, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'he flaps for joy', t: at('R11_family:3', 0, -0.2), move: 1.6, at: aAt('heroS', 1.5, 0, 0.6), yaw: 4, pitch: 20, dist: 7.0, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'far off: the mother waves', t: at('R11_family:4', 0, 0.4), move: 2.2, at: [-7.2, 0.8, 6.3], yaw: 10, pitch: 24, dist: 9.0, band: 0.46, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'the dance', t: at('R11_family:5', 0, -0.3), move: 2.4, at: [DANCE[0], 1.2, DANCE[1]], yaw: 4, pitch: 30, dist: 13, band: 0.44, drift: { dist: -0.05, yaw: 0.25 } },
    { name: 'wide: the swans on the pond', t: at('R11_family:6', 0, 0.2), move: 3.6, at: [-0.5, 1.4, -0.4], yaw: -6, pitch: 36, dist: 30, band: 0.4, drift: { dist: 0.3, yaw: -0.15 } },
  ];

  // ---- the sound --------------------------------------------------------------------------------------------------------------
  D.loop('amb.birds_day', 0, SC.R07_winter.tIn + 1, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -5, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', SC.R09_spring.tIn + 1, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, SC.R03_yard.tIn + 1, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', SC.R03_yard.tIn + 1.5, at('R03_yard:3', 0, 0), { gain_db: -6, fadeIn: 1.5, fadeOut: 1.0 });
  D.loop('music.home', at('R03_yard:6', 0, 0), SC.R04_reeds.tIn + 1, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', SC.R04_reeds.tIn + 1, tBang - 0.3, { gain_db: -6, fadeIn: 1.5, fadeOut: 0.6 });
  D.loop('music.wolf', tBang + 0.6, at('R05_swamp:8', 0, 0), { gain_db: -7, fadeIn: 1.2, fadeOut: 2.0 });
  D.loop('music.home', SC.R06_autumn.tIn + 0.5, SC.R07_winter.tIn + 1, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('amb.gust', SC.R07_winter.tIn + 1, at('R07_winter:5', 0, 0), { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', at('R07_winter:8', 0, 0), SC.R09_spring.tIn + 1, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', at('R09_spring:3', 0, 0), at('R09_spring:6', 1, 1), { gain_db: -5, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.home', SC.R10_reflect.tIn + 1, END - 0.6, { gain_db: -5, fadeIn: 2.5, fadeOut: 3.0 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(SC.R03_yard.tIn + 1.2, 3); flaps(SC.R04_reeds.tIn + 1.6, 3); flaps(SC.R06_autumn.tIn + 0.4, 2, 'paper.fold_down'); flaps(SC.R06_autumn.tIn + 2.0, 3);
  flaps(SC.R07_winter.tIn + 0.2, 2, 'paper.fold_down'); D.sound('sm.paper_rustle', snowOn, { gain_db: 0 }); flaps(snowOn + 0.3, 3); flaps(SC.R08_cabin.tIn + 1.0, 3); flaps(SC.R09_spring.tIn + 0.2, 2, 'paper.fold_down'); D.sound('sm.paper_rustle', snowOff, { gain_db: 0 }); flaps(snowOff + 0.3, 3);
  for (let i = 0; i < 4; i++) D.sound('ui.pop', tHatch + i * 0.42, { gain_db: -4 });
  D.sound('tn.squeak', tHatch + 0.5, { gain_db: -6 }); D.sound('tn.squeak', tHatch + 1.3, { gain_db: -7 });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', tWob + 0.2 + k * 0.5, { gain_db: -4 });
  D.sound('wg.pop', tBig, { gain_db: -2 }); D.sound('rp.slide', tRoll + 0.1, { gain_db: -4 }); D.sound('paper.pat', tRoll + 1.5, { gain_db: -3 });
  for (let k = 0; k < 6; k++) D.sound('wc.bubble', tSplash0 + 0.2 + k * 0.45, { gain_db: -7 });
  D.sound('wc.bubble', tDive, { gain_db: -2 }); D.sound('wg.pop', tPopUp, { gain_db: -1 });
  for (let k = 0; k < 7; k++) D.sound('foot.pig.grass', t32.t0 + 0.3 + k * 0.5, { gain_db: -4 });
  D.sound('wc.boing', tTear, { gain_db: -12 });
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', t36.t0 + 0.7 + k * 0.5, { gain_db: -5 });
  for (let k = 0; k < 4; k++) D.sound('tn.rustle', at('R04_reeds:4', 0, 0.2 + k * 1.0), { gain_db: -4 });
  D.sound('sm.paper_rustle', at('R04_reeds:1', 0, 1.0), { gain_db: -4 });
  for (let k = 0; k < 3; k++) D.sound('wc.boing', at('R05_swamp:4', 0, 0.6 + k * 0.75), { gain_db: -6 });
  D.sound('wolf.flop', tBang, { gain_db: 3 }); D.sound('build.brick', tBang + 0.05, { gain_db: -2 });
  for (let k = 0; k < 4; k++) D.sound('paper.flap_up', tFly + k * 0.3, { gain_db: -4 });
  D.sound('wg.tiptoe', at('R05_swamp:7', 0, 0.1), { gain_db: -4 });
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', at('R07_winter:5', 0, 0.2 + k * 0.55), { gain_db: -5 });
  for (const tt of tTap) D.sound('build.brick', tt, { gain_db: -1 });
  D.sound('house.brick_hold', tCrack, { gain_db: 0 }); D.sound('wolf.flop', tCrack + 0.04, { gain_db: -6 }); D.sound('ui.pop', tOut, { gain_db: -3 });
  D.sound('paper.pat', tSet, { gain_db: -3 }); D.sound('wc.boing', tQuack, { gain_db: -8 });
  for (let k = 0; k < 6; k++) D.sound('paper.flap_up', at('R09_spring:5', 0, 0.3 + k * 0.4), { gain_db: -5 - k });
  for (let k = 0; k < 4; k++) D.sound('paper.flap_up', tFlyUp + k * 0.42, { gain_db: -5 - k });
  D.sound('wc.bubble', tLand, { gain_db: -4 });
  for (let k = 0; k < 4; k++) D.sound('wc.bubble', at('R11_family:3', 0, 0.3 + k * 0.5), { gain_db: -8 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -5 }); D.sound('spk.bird_robin', SC.R02_pond.tIn + 2.0, { gain_db: -5 }); D.sound('spk.bird_finch', SC.R09_spring.tIn + 3, { gain_db: -4 }); D.sound('spk.bird_robin', SC.R11_family.tIn + 2, { gain_db: -5 });

  const repOf = (who, t) => (who === 'hero' ? HERO_OF(t) : (VOICE[who] || [who])[who === 'ducks' || who === 'geese' ? 1 : 0]);
  /** The speaker's face through the lens: its centre, then points round it (world units). */
  const speakerPoint = (who, t) => {
    const a = cast[repOf(who, t)]; if (!a) return [[0, 0, 0]];
    const c = a.headPoint(undefined, undefined, undefined, new THREE.Vector3()), e = a.height * 0.06;
    return [[c.x, c.y, c.z], [c.x - e, c.y + e * 0.2, c.z], [c.x + e, c.y + e * 0.2, c.z], [c.x, c.y - e, c.z + e * 0.3]];
  };
  return { update, shots, base, shake: null, actorAt, repOf, HERO_OF, VOICE, speakerPoint, spots: { nest: NESTP, farm: F, cabin: C8, swan: SWAN, ice: ICE } };
}
