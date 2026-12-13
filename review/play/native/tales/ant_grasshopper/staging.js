// 개미와 베짱이 / staging: what the ants, the grasshopper, the friends, the sets, the light, the lens and the sound do at
// every moment of R01-R10, as pure functions of the tale time. Every time is read from the timeline (the measured
// clips), so a re-timed line moves its action with it.
//
//   R01 여름        the meadow rises; the ants carry grain along the trail; the grasshopper lies on his leaf, sits up, sings
//   R02 먹이 나르기  down to an ant's eye: grass like trees, grains like boulders; each ant lifts one and marches off
//   R03 풀잎 무대    he sings on the leaf; the passing ants stop: "우린 겨울 준비해야 해!"; they shake their heads, go on
//   R04 소나기       clouds dim the light, rain; the ants lift leaf umbrellas; he is soaked on his leaf, sneezes, smiles
//   R05 가을        the autumn set rises, golden light, falling leaves; the ants roll acorns home, put on jackets
//   R06 첫눈        the meadow folds, the snow set rises, snow spreads on the page and the roof; the ants shiver, huddle,
//                  get scarves and hats, and go inside
//   R07 똑똑        he trudges to the door, knocks; the lead ant opens; the talk at the door; the baby ant; "어서 들어와요!"
//   R08 창고 가득    the front wall swings down: the store inside, full; scarf and hat for him; soup; four friends arrive
//   R09 겨울 음악회   he plays, the firefly lights up, the friends bob, the ants clap; snow outside
//   R10 봄          the wall closes, the snow melts, the meadow rises again; they come out and carry grain together
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { HOUSE, LEAF, GRAIN } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.4,
  leads: { R02_carry: 3.6, R03_leaf: 3.4, R04_rain: 3.6, R05_autumn: 3.8, R06_snow: 4.2, R07_knock: 3.4, R08_store: 4.4, R09_concert: 2.0, R10_spring: 5.0 },
  pads: { 'R01_summer:3': { post: 0.6 }, 'R02_carry:4': { post: 0.8 }, 'R04_rain:2': { post: 0.5 }, 'R06_snow:5': { post: 1.2 }, 'R07_knock:2': { post: 0.8 }, 'R07_knock:3': { post: 0.3 }, 'R08_store:6': { post: 0.6 } },
  tail: 4.0,
};

const STORM = { key: '#c4ccdc', ki: 1.5, dir: [-0.5, 0.75, 0.4], fill: '#8a98b4', fi: 1.05, sky: '#9aa6bc', skyG: '#4a5040', si: 0.75, leak: '#3a4a6a', post: { exposure: 0.8, tint: [0.96, 0.98, 1.04], saturation: 0.82, haze: '#8a96aa' } };
const SNOW = { key: '#eef2ff', ki: 2.5, dir: [-0.6, 0.62, 0.5], fill: '#a8b8d8', fi: 1.0, sky: '#e2eaf6', skyG: '#8a94a8', si: 0.75, leak: '#4a5a8a', post: { exposure: 0.9, tint: [0.98, 0.99, 1.03], saturation: 0.95, haze: '#dfe6f0' } };
const AUTUMN = { key: '#ffcf98', ki: 3.1, dir: [-0.5, 0.62, 0.62], fill: '#cdbfd0', fi: 0.95, sky: '#ffe6c8', skyG: '#8a7a70', si: 0.5, leak: '#8f5034', post: { exposure: 0.86, tint: [1.02, 0.99, 0.97], saturation: 1.0, haze: '#e6c08a' } };
const INSIDE = { key: '#ffd2a0', ki: 2.0, dir: [-0.55, 0.65, 0.55], fill: '#b89a88', fi: 0.95, sky: '#ffdcb0', skyG: '#5a3a28', si: 0.6, leak: '#8f5034', post: { exposure: 0.9, tint: [1.04, 0.99, 0.95], saturation: 1.0, haze: '#d8c0a8' } };

export function stageTale({ D, H, stage, hop, hopRoot, lead, workers, baby, crew, guests, world, life }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const S1 = Sc('R01_summer'), S2 = Sc('R02_carry'), S3 = Sc('R03_leaf'), S4 = Sc('R04_rain'), S5 = Sc('R05_autumn'), S6 = Sc('R06_snow'), S7 = Sc('R07_knock'), S8 = Sc('R08_store'), S9 = Sc('R09_concert'), S10 = Sc('R10_spring');
  const HX = HOUSE.x, HZ = HOUSE.z, FRONT = HZ + HOUSE.d / 2, Y0 = 0.045;
  const trail = (u, dz = 0) => { const [x, z] = world.trailAt(u); return [x, Y0, z + dz]; };
  const ants = [lead, ...workers];                                       // the line: the lead ant walks first
  const W = (i) => (i < 0 ? baby : ants[i]);

  // ---- the sets, the snow, the light -------------------------------------------------------------------------------------
  stage.wave('home', 0.3, true);
  stage.wave('meadow', 0.45, true);
  stage.wave('storm', S4.tIn + 0.4, true, { spread: 1.6 });
  stage.wave('storm', S5.tIn + 0.2, false);
  stage.wave('autumn', S5.tIn + 0.6, true);
  stage.wave('meadow', S6.tIn + 0.2, false);
  stage.wave('autumn', S6.tIn + 0.3, false);
  stage.wave('winter', S6.tIn + 1.4, true);
  stage.wave('winter', S10.tIn + 0.8, false);
  stage.wave('meadow', at('R10_spring:1', 0, 0.3), true, { spread: 1.3 });
  const tSnow0 = S6.tIn + 1.0, tSnow1 = L('R06_snow:2').t1 + 0.5, tMelt0 = S10.tIn + 0.4, tMelt1 = S10.tIn + 4.6;
  const SNOWK = track([[tSnow0, 0], [tSnow1, 1, 'io'], [tMelt0, 1], [tMelt1, 0, 'io']]);
  const tFlapDown = S8.tIn + 0.6, tFlapUp = S10.tIn + 0.2;
  const FLAP = track([[tFlapDown, 0], [tFlapDown + 2.4, 1, 'back'], [tFlapUp, 1], [tFlapUp + 2.2, 0, 'io2']]);
  const MOODS = [[0, 'day'], [S4.tIn + 0.5, STORM], [S5.tIn + 0.6, AUTUMN], [S6.tIn + 0.6, SNOW], [S8.tIn + 0.4, INSIDE], [S10.tIn + 0.4, 'day']];
  const moodAt = (t) => { let i = 0; while (i < MOODS.length - 1 && t >= MOODS[i + 1][0]) i++; const [t0, m] = MOODS[i], prev = i ? MOODS[i - 1][1] : m; return [prev, m, ease.io(clamp((t - t0) / 2.6))]; };
  // the door: R06 the ants go in; R07 the lead ant opens it; R10 they come out
  const tIn0 = at('R06_snow:5', 0, 0.2);
  const tOpen7 = at('R07_knock:4', 0, 0.35), tOpen10 = at('R10_spring:2', 0, 0.2);
  const DOORK = track([[tIn0 - 0.6, 0], [tIn0, 1], [tIn0 + 4.4, 1], [tIn0 + 5.2, 0], [tOpen7 - 0.1, 0], [tOpen7 + 0.9, 1, 'back'], [S8.tIn - 0.2, 1], [S8.tIn + 0.5, 0], [tOpen10 - 0.1, 0], [tOpen10 + 0.8, 1, 'back']]);

  // ---- helpers: walks, shivers, carrying -------------------------------------------------------------------------------
  const pathLen = (P) => { const c = [0]; for (let i = 1; i < P.length; i++) c.push(c[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][2] - P[i - 1][2])); return c; };
  const along = (P, c, d) => { let i = 1; while (i < P.length - 1 && c[i] < d) i++; const k = clamp((d - c[i - 1]) / Math.max(1e-6, c[i] - c[i - 1])); return { p: [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k), lerp(P[i - 1][2], P[i][2], k)], yaw: deg(Math.atan2(P[i][0] - P[i - 1][0], P[i][2] - P[i - 1][2])) }; };
  /** Walk a path of ground points between t0 and t1 (eased at both ends); extra = what the rest of the pose does. */
  const walk = (P, t0, t1, { stepLen = 0.3, face = 'busy', carry = null, extra = {}, how = 'io', yaw = null } = {}) => {
    const c = pathLen(P), total = c[c.length - 1];
    return (t) => {
      const k = (ease[how] || ease.io)(clamp((t - t0) / Math.max(0.01, t1 - t0))), d = k * total, a = along(P, c, d), mv = k > 0.001 && k < 0.999 ? 1 : 0, s = d / stepLen;
      const arms = carry ? { armL: [160, 8], armR: [160, 8] } : { armL: [mv * 24 * Math.sin(Math.PI * s), 0], armR: [-mv * 24 * Math.sin(Math.PI * s), 0] };
      return { p: [a.p[0], a.p[1] + mv * 0.025 * Math.abs(Math.sin(Math.PI * s)), a.p[2]], yaw: yaw ?? a.yaw, face, carry, pose: { lean: 5 * mv, step: mv * Math.sin(Math.PI * s), ...arms, antenna: 6 * Math.sin(t * 5), ...extra } };
    };
  };
  const stand = (p, yaw, face = 'happy', pose = {}, more = {}) => (t) => ({ p, yaw, face, pose: { antenna: 5 * Math.sin(t * 2.2 + p[0]), ...pose }, ...more });
  const shiver = (t, a = 0.012) => [a * Math.sin(t * 47), a * 0.5 * Math.cos(t * 39)];

  // ---- the actors' stages: from t0 on, fn(t) -> { p, yaw (deg), face, open?, pose, wear, carry, hide, lie } ---------------
  const A = new Map(); const stg = (who, t0, fn) => { if (!A.has(who)) A.set(who, []); A.get(who).push([t0, fn]); };
  const stateOf = (who, t) => { const list = A.get(who) || []; let f = null; for (const [t0, fn] of list) if (t >= t0) f = fn; return f ? f(t) : { hide: true }; };
  for (const who of ['hop', 'baby', 0, 1, 2, 3, 4, 5, 'g0', 'g1', 'g2', 'g3']) A.set(who, []);

  // R01: the line walks the trail toward the store; he lies on the leaf, sits up at "여름은 신나!" and strums
  const lineAt = (i, u0, t0, t1, du = 0.2, o = {}, gap = 0.065) => walk([trail(u0 - i * gap), trail(u0 - i * gap + du * 0.5), trail(u0 - i * gap + du)], t0, t1, { how: 'lin', ...o });
  ants.forEach((_, i) => stg(i, 0, lineAt(i, 0.62, 0.4, S2.tIn + 0.5, 0.26, { carry: 'grain', face: 'busy' })));
  const LEAFTOP = [LEAF.x + 0.15, LEAF.y + 0.035, LEAF.z];
  const t14 = L('R01_summer:4'), tUp = t14.t0 - 0.9;
  const play = (t, face = 'sing') => ({ p: LEAFTOP, yaw: 12, face, pose: { guitar: true, strum: Math.abs(Math.sin(t * 7.5)), headRoll: 6 * Math.sin(t * 2.4), headYaw: 6, sway: 3 * Math.sin(t * 2.4), antenna: 10 * Math.sin(t * 3) } });
  stg('hop', 0, (t) => ({ p: [LEAF.x + 0.95, LEAF.y + 0.06, LEAF.z + 0.15], yaw: 90, face: 'lazy', lie: 1, pose: { armL: [150, 40], armR: [150, 40], headPitch: -6, antenna: 8 * Math.sin(t * 1.6) } }));
  stg('hop', tUp, (t) => { const k = ease.io(clamp((t - tUp) / 0.8)); if (k < 1) return { p: [lerp(LEAF.x + 0.95, LEAFTOP[0], k), LEAF.y + lerp(0.06, 0.035, k), lerp(LEAF.z + 0.15, LEAFTOP[2], k)], yaw: lerp(90, 12, k), face: 'happy', lie: 1 - k, pose: { armL: [lerp(150, 0, k), 20], armR: [lerp(150, 0, k), 20] } }; return play(t); });

  // R02: an ant's eye: the ants at the wheat; at "번쩍 들어" each lifts a grain and marches off
  const t24 = L('R02_carry:4'), tLift = t24.t0 + 1.4;
  const WH = [GRAIN[0] + 0.9, Y0, GRAIN[1] + 0.9];
  const SPOT2 = [[0.3, 0.2], [1.1, 0.5], [1.8, 0.9], [2.6, 1.1], [-0.4, 0.8], [0.6, 1.3]];
  ants.forEach((_, i) => {
    const p = [WH[0] + SPOT2[i][0], Y0, WH[2] + SPOT2[i][1]];
    stg(i, S2.tIn + 0.6, (t) => { const lift = clamp((t - tLift - i * 0.25) / 0.45); return { p, yaw: -70 + i * 8, face: lift > 0 ? 'joy' : 'happy', carry: lift > 0 ? 'grain' : null, pose: { armL: [lerp(40, 160, ease.back(lift)), 8], armR: [lerp(40, 160, ease.back(lift)), 8], lean: 8 * (1 - lift), headPitch: -10 * lift, antenna: 7 * Math.sin(t * 4 + i) } }; });
    stg(i, tLift + 1.0 + i * 0.25, walk([p, trail(0.14 + i * 0.01), trail(0.3 - i * 0.03)], tLift + 1.0 + i * 0.25, S3.tIn + 0.4, { carry: 'grain', how: 'lin' }));
  });

  // R03: he sings on the leaf; the line passes on the trail below, stops, speaks, shakes heads, goes on
  stg('hop', S3.tIn, (t) => play(t));
  const t34 = L('R03_leaf:4'), t35 = L('R03_leaf:5'), t36 = L('R03_leaf:6');
  const tStop = t34.t0 - 0.3, tGo = t36.t0 + 1.0;
  const U3 = 0.3;
  ants.forEach((_, i) => {
    const u = U3 - i * 0.05, P0 = trail(u - 0.12), P1 = trail(u), P2 = trail(u + 0.22);
    stg(i, S3.tIn + 0.2, walk([P0, P1], S3.tIn + 0.2, tStop, { carry: 'grain', how: 'lin' }));
    stg(i, tStop, (t) => { const sp = D.speaking(t), talk = sp && sp.who === 'ants', shake = t > t36.t0 && t < tGo ? 14 * Math.sin((t - t36.t0) * 9) : 0;
      return { p: P1, yaw: lerp(75, 18, ease.io(clamp((t - tStop) / 0.5))), face: talk ? 'busy' : t > t36.t0 ? 'think' : 'busy', carry: 'grain', pose: { armL: [160, 8], armR: [160, 8], headYaw: shake, headRoll: shake * 0.5, antenna: 8 * Math.sin(t * 4 + i) } }; });
    stg(i, tGo + i * 0.15, walk([P1, P2], tGo + i * 0.15, S4.tIn + 0.4, { carry: 'grain', how: 'lin' }));
  });

  // R04: rain. The line on the trail near the leaf lifts leaf umbrellas; he is soaked on his leaf
  const t43 = L('R04_rain:3'), t46 = L('R04_rain:6');
  const tUmb = t43.t0 + 1.2;
  ants.forEach((_, i) => {
    const P1 = trail(0.42 - i * 0.05), P0 = trail(0.34 - i * 0.05);
    stg(i, S4.tIn, walk([P0, P1], S4.tIn, t43.t0 + 0.4, { carry: 'grain', how: 'lin' }));
    stg(i, t43.t0 + 0.4, (t) => { const k = clamp((t - tUmb - i * 0.18) / 0.4); return { p: P1, yaw: 105 - i * 8, face: k > 0 ? 'joy' : 'busy', carry: k > 0 ? 'leaf' : 'grain', pose: { armL: [160, 8], armR: [160, 8], y: 0.03 * Math.abs(Math.sin(t * 3 + i)), headYaw: -20, antenna: 8 * Math.sin(t * 4 + i) } }; });
  });
  const tSneeze = at('R04_rain:6', 's1', 0.05), tOk = at('R04_rain:6', 's3', 0);
  stg('hop', S4.tIn + 0.6, (t) => {
    const sp = D.speaking(t), me = sp && sp.who === 'hop', sneeze = t >= tSneeze - 0.4 && t < tSneeze + 0.6, jolt = pulse(t, tSneeze - 0.05, tSneeze + 0.4, 0.06, 0.3);
    const face = sneeze ? 'sneeze' : t >= tOk ? 'happy' : 'wet';
    return { p: LEAFTOP, yaw: 18, face, pose: { armL: [20, 50], armR: [20, 50], headPitch: 10 - 18 * pulse(t, tSneeze - 0.5, tSneeze, 0.4, 0.05) + 26 * jolt, lean: 10 * jolt, shake: t < tOk ? shiver(t, 0.01) : null, antenna: -18 } };
  });

  // R05: autumn. The ants roll acorns along the trail; jackets at the end
  const t56 = L('R05_autumn:6'), tJacket = t56.t0 + 1.6;
  ants.forEach((_, i) => {
    const P0 = trail(0.5 - i * 0.06), P1 = trail(0.76 - i * 0.06);
    stg(i, S5.tIn + 0.5, (t) => { const w = walk([P0, P1], S5.tIn + 0.5, t56.t0 + 0.4, { how: 'lin', face: 'busy' })(t); w.carry = 'acorn'; w.roll = (t - S5.tIn) * 3.2; w.pose.armL = [70, 20]; w.pose.armR = [70, 20]; w.pose.lean = 14; w.wear = { jacket: t > tJacket + i * 0.2 }; return w; });
    stg(i, t56.t0 + 0.4, (t) => ({ p: P1, yaw: 40, face: t > tJacket + i * 0.2 ? 'happy' : 'busy', carry: 'acornDown', wear: { jacket: t > tJacket + i * 0.2 }, pose: { armL: [t > tJacket + i * 0.2 ? 30 : 10, 30], armR: [t > tJacket + i * 0.2 ? 30 : 10, 30], antenna: 6 * Math.sin(t * 3 + i) } }));
  });
  stg('hop', S5.tIn, (t) => play(t, 'sing'));

  // R06: snow. The ants outside the store shiver, huddle, get scarves and hats, and go in one by one
  stg('hop', S6.tIn + 0.2, () => ({ hide: true }));
  const t61 = L('R06_snow:1'), t63 = L('R06_snow:3'), t65 = L('R06_snow:4');
  const tHuddle = t63.t0 + 0.4, tHat = t65.t0 + 1.4;
  const OUT = [[-2.2, 2.4], [-0.9, 2.9], [0.5, 2.6], [1.8, 2.9], [-1.6, 3.9], [0.0, 4.0]];
  const HUD = [[-0.8, 2.3], [-0.2, 2.6], [0.45, 2.3], [1.05, 2.6], [-0.5, 3.1], [0.4, 3.1]];
  ants.forEach((_, i) => {
    const pOut = [HX + OUT[i][0], Y0, FRONT + OUT[i][1]], pHud = [HX + HUD[i][0], Y0, FRONT + HUD[i][1]];
    stg(i, S6.tIn + 0.5, (t) => {
      const k = ease.io(clamp((t - tHuddle - i * 0.08) / 1.2)), p = [lerp(pOut[0], pHud[0], k), Y0, lerp(pOut[2], pHud[2], k)];
      const sp = D.speaking(t), me = i === 0 && sp && sp.who === 'ant', hat = clamp((t - tHat - i * 0.22) / 0.5);
      const warm = hat > 0.6;
      return { p, yaw: i === 0 ? 10 : lerp(15 * (i % 2 ? -1 : 1), deg(Math.atan2(HX - p[0], FRONT + 2.7 - p[2])) * 0.5, k), face: warm ? 'joy' : me ? 'cold' : 'cold', wear: { jacket: true, scarf: hat > 0.2, hat: ease.out(hat) },
        pose: { armL: warm ? [20, 20] : [55, 70], armR: warm ? [20, 20] : [55, 70], shake: warm ? null : shiver(t + i, 0.012), headPitch: warm ? -8 : 6, antenna: warm ? 8 * Math.sin(t * 3 + i) : -14 } };
    });
    const tGoIn = tIn0 + 0.3 + i * 0.4, door = [HX, Y0, FRONT + 0.5], inside = [HX + (i % 2 ? 0.3 : -0.3), Y0, FRONT - 1.4];
    stg(i, tGoIn, (t) => { const w = walk([pHud, door, inside], tGoIn, tGoIn + 1.8, { face: 'joy', how: 'lin' })(t); w.wear = { jacket: true, scarf: true, hat: true }; if (w.p[2] < FRONT - 0.3) w.hide = true; return w; });
  });

  // R07: the knock. He trudges in from the left; the lead ant opens; the baby ant comes to the door
  const t71 = L('R07_knock:1'), t72 = L('R07_knock:2'), t74 = L('R07_knock:4'), t79 = L('R07_knock:9'), t710 = L('R07_knock:10'), t711 = L('R07_knock:11'), t713 = L('R07_knock:13'), t714 = L('R07_knock:14');
  const HOPD = [HX + 1.15, Y0, FRONT + 1.05], tKnock = at('R07_knock:2', 0, 3.1);
  stg('hop', S7.tIn + 0.2, (t) => { const w = walk([[HX - 7.5, Y0, FRONT + 3.4], [HX - 3.0, Y0, FRONT + 2.6], HOPD], S7.tIn + 0.2, t72.t0 + 1.6, { stepLen: 0.42, face: 'sad', how: 'lin', extra: { armL: [50, 62], armR: [50, 62], headPitch: 10 } })(t); w.pose.shake = shiver(t, 0.01); w.pose.lean = 10; return w; });
  stg('hop', t72.t0 + 1.6, (t) => {
    const sp = D.speaking(t), me = sp && sp.who === 'hop', knock = t > tKnock - 0.3 && t < tKnock + 1.0 ? Math.abs(Math.sin((t - tKnock + 0.3) * 8)) : 0;
    let face = 'sad'; if (t >= at('R07_knock:3', 0, -0.2)) face = 'plead'; if (t >= at('R07_knock:5', 's1', 0)) face = 'surprised'; if (t >= L('R07_knock:6').t0) face = 'sheepish';
    if (t >= L('R07_knock:8').t1) face = 'cry'; if (t >= t711.t1) face = 'surprised'; if (t >= t713.t0 + 0.5) face = 'joy';
    const happy = t >= t713.t0 + 0.5, down = t >= L('R07_knock:8').t1 && t < t711.t0 + 1.0;
    return { p: HOPD, yaw: -52, face, pose: { armL: happy ? [40, 10] : [50, 62], armR: happy ? [110 + 20 * Math.sin(t * 6), 10] : knock ? [95 - 25 * knock, 30] : [50, 62], headYaw: 22, headPitch: down ? 26 : 4, shake: happy ? null : shiver(t, 0.009), lean: down ? 12 : 6, antenna: happy ? 10 * Math.sin(t * 4) : -16, y: happy ? 0.05 * Math.abs(Math.sin(t * 5)) : 0 } };
  });
  const LEADD = [HX - 0.25, Y0, FRONT + 0.25], BABYD = [HX + 0.35, Y0, FRONT + 0.3], tEnter = t714.t1 + 0.3;
  stg(0, tOpen7 + 0.2, (t) => {
    const sp = D.speaking(t), me = sp && sp.who === 'ant', k = ease.io(clamp((t - tOpen7 - 0.2) / 0.8));
    let face = 'happy'; if (t >= at('R07_knock:5', 's1', -0.2)) face = 'stern'; if (t >= L('R07_knock:8').t1 + 0.2) face = 'think'; if (t >= at('R07_knock:11', 's1', 0.8)) face = 'kind';
    return { p: [LEADD[0], Y0, lerp(FRONT - 0.9, LEADD[2], k)], yaw: 22, face, wear: { jacket: true, scarf: true, hat: true }, pose: { headYaw: 18, armL: face === 'stern' ? [40, 70] : [10, 10], armR: face === 'stern' ? [40, 70] : face === 'kind' && t > t713.t0 ? [110, 0] : [10, 10], antenna: 6 * Math.sin(t * 3), headRoll: face === 'think' ? 10 : 0 } };
  });
  stg('baby', t710.t0 + 0.2, (t) => { const k = ease.io(clamp((t - t710.t0 - 0.2) / 0.9)); return { p: [BABYD[0], Y0, lerp(FRONT - 0.9, BABYD[2], k)], yaw: -10, face: t >= t713.t0 ? 'joy' : 'worried', wear: { scarf: true, hat: true }, pose: { headYaw: 20, headPitch: -8, armL: [30, 50], armR: [30, 50], antenna: 8 * Math.sin(t * 3) } }; });

  const goIn = (from, t0, dur, o = {}) => (t) => { const w = walk([from, [HX + 0.05, Y0, FRONT + 0.4], [HX + 0.05, Y0, FRONT - 1.2]], t0, t0 + dur, { how: 'lin', ...o })(t); if (w.p[2] < FRONT - 0.25) w.hide = true; return w; };
  stg(0, tEnter, (t) => { const w = goIn(LEADD, tEnter, 1.2, { face: 'kind' })(t); w.wear = { jacket: true, scarf: true, hat: true }; return w; });
  stg('baby', tEnter + 0.3, (t) => { const w = goIn(BABYD, tEnter + 0.3, 1.1, { face: 'joy' })(t); w.wear = { scarf: true, hat: true }; return w; });
  stg('hop', tEnter + 1.0, goIn(HOPD, tEnter + 1.0, 1.8, { face: 'joy', stepLen: 0.42 }));
  // R08-R09: inside the store (the front wall swings down); R08:3 scarf and hat for him; R08:4 soup; R08:6 the friends
  const IN = (dx, dz) => [HX + dx, 0.06, HZ + dz];
  const t83 = L('R08_store:3'), t84 = L('R08_store:4'), t86 = L('R08_store:6');
  const tGift = t83.t0 + 1.0, tSoup = t84.t0 + 0.2, tPat = at('R08_store:4', 0, 3.4);
  const POS8 = [IN(-1.35, 0.35), IN(1.45, 0.3), IN(2.25, -0.75), IN(-2.25, -0.75), IN(0.9, -1.35), IN(-1.0, -1.4)];
  ants.forEach((_, i) => stg(i, S8.tIn, (t) => { const sp = D.speaking(t); const clap = t > S9.tIn + 8 ? Math.abs(Math.sin(t * 6 + i)) : 0;
    return { p: POS8[i], yaw: deg(Math.atan2(HX - POS8[i][0], HZ + 0.6 - POS8[i][2])) * 0.6, face: t > S9.tIn ? 'joy' : 'happy', wear: { jacket: true, scarf: true, hat: true }, pose: { armL: [30 + 50 * clap, 40 * clap], armR: [30 + 50 * clap, 40 * clap], y: t > S9.tIn + 8 ? 0.05 * Math.abs(Math.sin(t * 5 + i)) : 0, antenna: 8 * Math.sin(t * 3 + i) } }; }));
  stg('baby', S8.tIn, (t) => ({ p: IN(-0.85, 0.95), yaw: 20, face: 'joy', wear: { scarf: true, hat: true }, pose: { y: t > S9.tIn + 8 ? 0.06 * Math.abs(Math.sin(t * 6)) : 0, armL: [40, 20], armR: [40, 20], antenna: 8 * Math.sin(t * 3) } }));
  const HOPIN = IN(0.15, 0.2);
  stg('hop', S8.tIn, (t) => {
    const soup = t >= tSoup && t < tPat, pat = t >= tPat && t < tPat + 1.8 ? Math.abs(Math.sin((t - tPat) * 9)) : 0, g = clamp((t - tGift) / 0.6);
    return { p: HOPIN, yaw: 0, face: soup ? 'sing' : 'joy', bowl: soup, wear: { scarf: g > 0.2, hat: ease.out(g) }, pose: { armL: soup ? [80, 55] : pat ? [20 + 30 * pat, 60] : [20, 10], armR: soup ? [80, 55] : pat ? [20 + 30 * pat, 60] : [20, 10], headPitch: soup ? -16 : 0, antenna: 8 * Math.sin(t * 3) } };
  });
  stg('hop', S9.tIn, (t) => ({ p: HOPIN, yaw: 0, face: D.lineAt(t) && D.lineAt(t).id === 'R09_concert:3' ? 'sing' : 'joy', wear: { scarf: true, hat: true }, pose: { guitar: t > S9.tIn + 1.2, strum: Math.abs(Math.sin(t * 7.5)), sway: 4 * Math.sin(t * 2.4), headRoll: 6 * Math.sin(t * 2.4), antenna: 10 * Math.sin(t * 3) } }));
  const GPOS = [IN(-2.5, 0.75), IN(2.55, 0.95), IN(1.75, 1.1), IN(-1.75, 1.15)];
  guests.forEach((gs, i) => {
    const t0 = t86.t0 + i * 1.1, from = [HX + (i % 2 ? 3.5 : -3.5), 0.06, FRONT + 4.0];
    stg('g' + i, t0, (t) => { const k = ease.io(clamp((t - t0) / 2.0)), p = [lerp(from[0], GPOS[i][0], k), 0.06 + (FLAP(t) > 0.5 ? 0.0 : 0), lerp(from[2], GPOS[i][2], k)]; const dance = t > S9.tIn + 8; return { p, yaw: k < 1 ? deg(Math.atan2(GPOS[i][0] - from[0], GPOS[i][2] - from[2])) : (i % 2 ? -25 : 25), gpose: { y: (k < 1 ? 0.04 : dance ? 0.08 : 0.02) * Math.abs(Math.sin(t * (dance ? 6 : 4) + i)), sway: dance ? 8 * Math.sin(t * 3 + i) : 0, glow: gs.kind === 'firefly' && t > at('R09_concert:2', 0, 0.6) ? 2.2 + 0.4 * Math.sin(t * 4) : 0 } }; });
    stg('g' + i, tFlapUp + 2.0, () => ({ hide: true }));
  });

  // R10: spring. They come out of the door; then the line carries grain on the trail, the grasshopper with them
  const t102 = L('R10_spring:2'), t103 = L('R10_spring:3'), t104 = L('R10_spring:4'), t106 = L('R10_spring:6');
  ants.forEach((_, i) => stg(i, tFlapUp + 2.0, () => ({ hide: true })));
  stg('baby', tFlapUp + 2.0, () => ({ hide: true }));
  stg('hop', tFlapUp + 2.0, () => ({ hide: true }));
  const OUT10 = (i) => [HX - 2.6 + (i % 3) * 1.1, Y0, FRONT + 1.6 + Math.floor(i / 3) * 0.9];
  ants.forEach((_, i) => { const t0 = tOpen10 + 0.4 + i * 0.4; stg(i, t0, walk([[HX, Y0, FRONT - 0.6], [HX, Y0, FRONT + 0.6], OUT10(i)], t0, t0 + 1.8, { face: 'joy', how: 'lin' })); stg(i, t0 + 1.8, stand(OUT10(i), 10, 'joy', { armL: [30, 10], armR: [30, 10] })); });
  const tH10 = tOpen10 + 0.4 + 6 * 0.4;
  stg('hop', tH10, walk([[HX, Y0, FRONT - 0.6], [HX, Y0, FRONT + 0.6], [HX + 1.2, Y0, FRONT + 1.9]], tH10, tH10 + 1.6, { face: 'joy', how: 'lin' }));
  stg('hop', tH10 + 1.6, stand([HX + 1.2, Y0, FRONT + 1.9], -10, 'joy'));
  // the line at work again, the grasshopper with a grain too
  const tLine = t103.t0 + 1.2;
  ants.forEach((_, i) => stg(i, tLine, lineAt(i, 0.4, tLine, END, 0.42, { carry: 'grain', face: 'joy' }, 0.055)));
  stg('hop', tLine, (t) => { const w = lineAt(6.2, 0.4, tLine, END, 0.42, { carry: null, face: 'joy', stepLen: 0.42 }, 0.055)(t); const sp = D.speaking(t); w.face = sp && sp.who === 'hop' ? 'joy' : 'happy'; w.grain = true; w.pose.armL = [165, 10]; w.pose.armR = [165, 10]; w.pose.headYaw = t > t106.t0 ? -30 : 0; return w; });
  ants.forEach((_, i) => { const base = A.get(i); const last = base[base.length - 1][1]; stg(i, t106.t0, (t) => { const s = last(t); s.pose.headYaw = 40; s.face = 'joy'; return s; }); });

  // ---- the update -------------------------------------------------------------------------------------------------------
  for (const list of A.values()) list.sort((a, b) => a[0] - b[0]);
  const _v = new THREE.Vector3();
  const applyAnt = (a, s, who, t) => {
    a.group.visible = !s.hide; if (s.hide) return;
    a.group.position.set(s.p[0], s.p[1], s.p[2]); a.group.rotation.y = rad(s.yaw ?? 0);
    const sp = D.speaking(t), speaks = sp && (sp.who === who || (sp.who === 'ants' && who !== 'baby' && a !== baby));
    a.setFace(s.face || 'happy', speaks ? sp.open : false);
    a.pose(s.pose || {}); a.wear(s.wear || {});
    const kind = s.carry === 'acornDown' ? 'acorn' : s.carry; a.carry(kind || null); a.carryP.scale.setScalar(kind === 'leaf' ? 1.8 : 1);
    if (s.carry === 'acorn' || s.carry === 'acornDown') { a.carryP.position.set(0, -0.08, 0.38); a.carryP.rotation.set(0, Math.PI / 2, -(s.roll || 0)); }
    else if (s.carry === 'leaf') { a.carryP.position.set(0, a.carryY - 0.2, 0.02); a.carryP.rotation.set(-rad(50), 0, 0); }
    else { a.carryP.position.set(0, a.carryY, 0.06); a.carryP.rotation.set(0, 0, 0); }
  };
  const SEASONAL = ['meadow', 'autumn', 'storm', 'winter'].map((n) => stage.sets[n]);
  const update = (t) => {
    const [ma, mb, mk] = moodAt(t); H.mixMood(ma, mb, mk);
    for (const hs of SEASONAL) for (const h of hs) h.group.visible = (h.p ?? 1) > 0.006;
    ants.forEach((a, i) => applyAnt(a, stateOf(i, t), i === 0 ? 'ant' : 'ants', t));
    applyAnt(baby, stateOf('baby', t), 'baby', t);
    const h = stateOf('hop', t), sp = D.speaking(t);
    hopRoot.visible = !h.hide;
    if (!h.hide) {
      hopRoot.position.set(h.p[0], h.p[1], h.p[2]); hopRoot.rotation.y = rad(h.yaw ?? 0);
      const lie = h.lie || 0; hop.group.rotation.set(-rad(78) * lie, -rad(40) * lie, 0); hop.group.position.y = 0.34 * lie;
      hop.setFace(h.face || 'happy', sp && sp.who === 'hop' ? sp.open : false); hop.pose(h.pose || {}); hop.wear(h.wear || {});
      world.props.bowl.visible = !!h.bowl; world.props.grain.visible = !!h.grain;
    }
    guests.forEach((gs, i) => { const s = stateOf('g' + i, t); gs.group.visible = !s.hide; if (s.hide) return; gs.group.position.set(...s.p); gs.group.rotation.y = rad(s.yaw || 0); gs.pose(s.gpose || {}); });
    // the store: the door, the front wall, the lamp; the snow on the page and the roof
    const hs = world.house; hs.door.rotation.y = -rad(100) * DOORK(t); hs.flap.rotation.x = rad(90) * FLAP(t); hs.lamp.intensity = 7 * clamp((t - S8.tIn) / 1.5) * (1 - clamp((t - tFlapUp) / 1.5));
    const sk = SNOWK(t);
    const swept = t < tFlapDown ? 1 : clamp(1 - (t - tFlapDown) / 0.6);
    world.snowSheets.forEach((g, i) => { const k = clamp(sk * 1.6 - i * 0.05) * (g.userData.porch ? swept : 1); g.visible = k > 0.002; g.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k)); });
    for (const c of hs.caps) c.scale.set(Math.max(0.001, sk), 1, 1);
    // weather
    const on = (k, v) => { k.day = k.night = v ? 1 : 0; };
    on(life.kinds.rain, t > S4.tIn + 1.4 && t < S5.tIn);
    on(life.kinds.leaves, t > S5.tIn + 0.6 && t < S6.tIn + 1.0);
    on(life.kinds.snow, (t > tSnow0 && t < S8.tIn + 0.5) || (t > S9.tIn + 2 && t < S10.tIn + 0.5));
    on(life.kinds.petals, t < S4.tIn + 1.0 || t > S10.tIn + 2);
    on(life.kinds.butterflies, t < S4.tIn + 1.0 || (t > S10.tIn + 3 && t < END));
  };

  // ---- the lens: one continuous path -------------------------------------------------------------------------------------------
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const headOf = (g, h = 1.5) => () => [g.position.x, g.position.y + h, g.position.z];
  const base = { band: 0.34, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const W0 = [-1.2, 1.0, 1.4];
  const DOORC = [HX + 0.4, 1.0, FRONT + 0.6];
  const INC = [HX, 1.05, HZ + 0.7];
  const shots = [
    { name: 'wide: the summer meadow rises', t: 0, move: 0, at: W0, yaw: -3, pitch: 40, dist: 44, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'the ants carry grain', t: at('R01_summer:2', 0, -0.8), move: 2.6, at: up(trail(0.66), 0.7), yaw: 14, pitch: 30, dist: 14, band: 0.4, drift: { dist: -0.06, yaw: 0.2, at: [0.25, 0, -0.06] } },
    { name: 'the grasshopper on his leaf', t: at('R01_summer:3', 0, -0.9), move: 2.6, at: up(LEAFTOP, 0.5, 0.2), yaw: 8, pitch: 34, dist: 9.5, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'he sings', t: t14.t0 - 0.2, move: 1.8, at: up(LEAFTOP, 1.05), yaw: 4, pitch: 24, dist: 7.6, band: 0.45, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'down to an ant\'s eye', t: S2.tIn + 0.2, move: 3.4, at: up(WH, 1.2, 1.2, 0.6), yaw: 16, pitch: 16, dist: 9.5, band: 0.42, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'grass like trees', t: at('R02_carry:2', 0, -0.4), move: 2.2, at: up(WH, 1.25, 0.9, 0.6), yaw: 10, pitch: 5, dist: 7.6, band: 0.5, drift: { dist: -0.04, yaw: 0.3 } },
    { name: 'a grain like a boulder', t: at('R02_carry:3', 0, -0.4), move: 2.0, at: up(WH, 0.6, -0.6, -0.2), yaw: 14, pitch: 14, dist: 6.2, band: 0.46, drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'they lift and march', t: t24.t0 - 0.3, move: 1.8, at: up(WH, 0.8, 1.2, 0.9), yaw: 18, pitch: 18, dist: 7.6, band: 0.46, drift: { dist: -0.04, yaw: 0.2, at: [0.3, 0, 0.05] } },
    { name: 'the leaf stage', t: S3.tIn + 0.2, move: 3.2, at: up(LEAFTOP, 0.8, 0.0, -0.6), yaw: -6, pitch: 28, dist: 11.5, band: 0.42, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'flowers and butterflies', t: at('R03_leaf:3', 0, -0.5), move: 2.2, at: up(LEAFTOP, 1.4, -1.2, -1.0), yaw: -14, pitch: 22, dist: 12, band: 0.4, drift: { dist: -0.06, yaw: 0.3 } },
    { name: 'the passing ants speak (and he hears)', t: t34.t0 - 0.6, move: 1.6, at: mixP(up(trail(U3 - 0.1), 0.9), up(LEAFTOP, 1.5)), yaw: 12, pitch: 22, dist: 10.5, band: 0.55, drift: { dist: -0.04, yaw: 0.15 } },
    { name: 'winter is far away', t: t35.t0 - 0.2, move: 1.6, at: up(LEAFTOP, 1.0), yaw: 2, pitch: 22, dist: 7.6, band: 0.45, drift: { dist: -0.04, yaw: -0.2 } },
    { name: 'they shake their heads', t: t36.t0 - 0.2, move: 1.8, at: up(trail(U3 - 0.1), 0.8, 0.9, 0.8), yaw: 8, pitch: 26, dist: 10, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'storm clouds over the meadow', t: S4.tIn + 0.2, move: 3.4, at: [-2.0, 3.0, -3.0], yaw: 3, pitch: 13, dist: 27, band: 0.4, drift: { dist: -0.12, yaw: 0.08 } },
    { name: 'leaf umbrellas', t: t43.t0 - 0.3, move: 2.0, at: up(trail(0.35), 0.9, 0.2, 0.8), yaw: 12, pitch: 22, dist: 9.0, band: 0.46, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'soaked on his leaf', t: at('R04_rain:5', 0, -0.4), move: 2.0, at: up(LEAFTOP, 1.0), yaw: 6, pitch: 22, dist: 7.0, band: 0.46, drift: { dist: -0.04, yaw: -0.15 } },
    { name: 'autumn: wide', t: S5.tIn + 0.3, move: 3.6, at: [0.5, 1.6, 1.6], yaw: 6, pitch: 34, dist: 30, band: 0.4, drift: { dist: -0.12, yaw: 0.15 } },
    { name: 'acorns rolling home', t: at('R05_autumn:3', 0, -0.6), move: 2.2, at: up(trail(0.62), 0.6, 0.2, 0.6), yaw: 18, pitch: 22, dist: 9.6, band: 0.46, drift: { dist: -0.05, yaw: 0.2, at: [0.25, 0, -0.05] } },
    { name: 'a cool wind; jackets', t: at('R05_autumn:5', 0, -0.4), move: 2.0, at: up(trail(0.72), 0.7, 0.0, 0.5), yaw: 10, pitch: 24, dist: 8.2, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'first snow: wide', t: S6.tIn + 0.3, move: 3.8, at: [HX - 3.0, 1.6, FRONT + 0.4], yaw: -4, pitch: 30, dist: 26, band: 0.4, drift: { dist: -0.12, yaw: 0.12 } },
    { name: 'cold ants at the door', t: t61.t0 + 1.4, move: 2.2, at: [HX, 1.0, FRONT + 2.9], yaw: 6, pitch: 22, dist: 9.4, band: 0.46, focus: [HX - 0.9, 0.85, FRONT + 2.6], drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'scarves and hats', t: t65.t0 - 0.3, move: 1.8, at: [HX, 0.95, FRONT + 2.9], yaw: -4, pitch: 20, dist: 7.2, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'into the warm store', t: tIn0 - 0.4, move: 2.0, at: [HX + 0.2, 1.4, FRONT + 1.4], yaw: 10, pitch: 24, dist: 12, band: 0.46, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'he trudges through the snow', t: S7.tIn + 0.2, move: 3.0, at: [HX - 2.6, 1.3, FRONT + 2.2], yaw: 4, pitch: 26, dist: 14, band: 0.44, focus: headOf(hopRoot), drift: { dist: -0.06, yaw: 0.2, at: [0.25, 0, 0] } },
    { name: 'the knock', t: t72.t0 + 1.0, move: 2.0, at: DOORC, yaw: 30, pitch: 20, dist: 8.6, band: 0.5, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'please', t: L('R07_knock:3').t0 - 0.3, move: 1.4, at: up(HOPD, 1.35, -0.3), yaw: 24, pitch: 16, dist: 6.0, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'the door opens', t: t74.t0 - 0.2, move: 1.6, at: DOORC, yaw: 18, pitch: 18, dist: 7.8, band: 0.55, drift: { dist: -0.03, yaw: 0.1 } },
    { name: 'what did you do?', t: at('R07_knock:5', 's1', -0.6), move: 1.4, at: up(LEADD, 0.8, 0.2), yaw: 22, pitch: 16, dist: 5.4, band: 0.5, drift: { dist: -0.02, yaw: 0.2 } },
    { name: 'i sang', t: L('R07_knock:6').t0 - 0.3, move: 1.4, at: up(HOPD, 1.3, -0.3), yaw: 26, pitch: 16, dist: 6.0, band: 0.5, drift: { dist: -0.02, yaw: -0.2 } },
    { name: 'then dance', t: L('R07_knock:8').t0 - 0.5, move: 1.4, at: up(LEADD, 0.8, 0.2), yaw: 12, pitch: 16, dist: 5.4, band: 0.5, drift: { dist: -0.02, yaw: 0.2 } },
    { name: 'he cries', t: t79.t0 - 0.2, move: 1.6, at: up(HOPD, 1.2, -0.3), yaw: 30, pitch: 18, dist: 6.4, band: 0.5, drift: { dist: -0.03, yaw: 0.1 } },
    { name: 'the baby ant', t: t710.t0 + 0.4, move: 1.6, at: up(BABYD, 0.6, -0.2), yaw: 14, pitch: 14, dist: 5.4, band: 0.55, drift: { dist: -0.02, yaw: 0.2 } },
    { name: 'the lead ant smiles', t: at('R07_knock:11', 's1', 0), move: 1.6, at: up(mixP(LEADD, BABYD), 0.75), yaw: 18, pitch: 16, dist: 6.0, band: 0.55, drift: { dist: -0.02, yaw: 0.15 } },
    { name: 'come in!', t: L('R07_knock:12').t0, move: 1.6, at: DOORC, yaw: 24, pitch: 18, dist: 8.0, band: 0.6, drift: { dist: -0.03, yaw: 0.1 } },
    { name: 'thank you!', t: t714.t0 - 0.3, move: 1.4, at: up(HOPD, 1.3, -0.3), yaw: 24, pitch: 16, dist: 6.4, band: 0.5, drift: { dist: -0.03, yaw: 0.15 } },
    { name: 'the wall opens: the store', t: S8.tIn + 0.2, move: 3.6, at: INC, yaw: 0, pitch: 20, dist: 14.5, band: 0.5, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'full of grain and acorns', t: at('R08_store:2', 0, -0.3), move: 2.2, at: up(INC, 0.6, 0, -1.0), yaw: -8, pitch: 16, dist: 10.5, band: 0.5, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'scarf and hat', t: t83.t0 - 0.3, move: 1.8, at: up(HOPIN, 1.3), yaw: 6, pitch: 14, dist: 6.6, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'the friends come', t: t86.t0 - 0.4, move: 2.2, at: [HX, 1.0, FRONT + 0.6], yaw: 2, pitch: 22, dist: 14, band: 0.5, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'everyone in the store', t: at('R08_store:7', 0, -0.3), move: 2.0, at: INC, yaw: -4, pitch: 18, dist: 12.5, band: 0.55, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'the concert', t: S9.tIn + 0.2, move: 2.4, at: up(HOPIN, 1.1), yaw: 8, pitch: 16, dist: 7.6, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the firefly lights up', t: at('R09_concert:2', 0, -0.2), move: 2.0, at: up(INC, 0.2, -0.4, 0.6), yaw: -12, pitch: 18, dist: 9.6, band: 0.5, drift: { dist: -0.05, yaw: 0.25 } },
    { name: 'listen', t: at('R09_concert:3', 0, -0.2), move: 2.0, at: up(HOPIN, 1.2), yaw: 4, pitch: 14, dist: 6.4, band: 0.5, drift: { dist: -0.02, yaw: -0.2 } },
    { name: 'shoulders and feet', t: at('R09_concert:4', 0, -0.3), move: 2.0, at: INC, yaw: 6, pitch: 18, dist: 11.5, band: 0.55, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'snow outside, warm inside', t: at('R09_concert:5', 0, -0.4), move: 3.0, at: [HX, 2.0, HZ + 1.0], yaw: -10, pitch: 24, dist: 22, band: 0.45, drift: { dist: -0.1, yaw: 0.15 } },
    { name: 'applause', t: at('R09_concert:6', 0, -0.2), move: 2.2, at: INC, yaw: 2, pitch: 18, dist: 12, band: 0.55, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'spring: wide', t: S10.tIn + 0.4, move: 4.0, at: [2.0, 1.4, 1.6], yaw: 4, pitch: 34, dist: 32, band: 0.4, drift: { dist: -0.12, yaw: 0.12 } },
    { name: 'out of the store', t: t102.t0 - 0.2, move: 2.2, at: DOORC, yaw: 4, pitch: 22, dist: 11, band: 0.5, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'the line at work again', t: t103.t0 - 0.4, move: 3.2, at: up(trail(0.3), 0.8, 0, 0.6), yaw: 14, pitch: 22, dist: 11, band: 0.46, drift: { dist: -0.04, yaw: 0.2, at: [0.32, 0, -0.03] } },
    { name: 'the grasshopper carries too', t: t104.t0 - 0.2, move: 1.8, at: () => up(hopRoot.position.toArray(), 1.1), yaw: 18, pitch: 18, dist: 7.0, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'the ants smile', t: t106.t0 - 0.2, move: 1.8, at: () => up(lead.group.position.toArray(), 0.8, -0.6), yaw: 10, pitch: 20, dist: 8.5, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'wide: the seasons turn', t: at('R10_spring:7', 0, -0.4), move: 4.0, at: W0, yaw: -4, pitch: 40, dist: 42, band: 0.4, drift: { dist: 0.2, yaw: -0.1 } },
  ];
  function mixP(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; }

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -5, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, S4.tIn + 1.0, { gain_db: -6, fadeIn: 2.0, fadeOut: 1.6 });
  D.loop('amb.birds_day', S10.tIn + 1.0, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, S4.tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.wolf', S4.tIn + 1.0, S5.tIn + 0.2, { gain_db: -9, fadeIn: 1.5, fadeOut: 1.6 });
  D.loop('music.build', S5.tIn + 0.8, S7.tIn + 0.3, { gain_db: -7, fadeIn: 1.5, fadeOut: 1.6 });
  D.loop('amb.gust', S6.tIn + 0.5, S8.tIn + 0.8, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.6 });
  D.loop('music.home', S8.tIn + 1.2, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(S5.tIn + 0.6, 2); flaps(S6.tIn + 0.2, 3, 'paper.fold_down'); flaps(S6.tIn + 1.4, 3); flaps(S10.tIn + 0.8, 2, 'paper.fold_down'); flaps(at('R10_spring:1', 0, 0.3), 3);
  for (let k = 0; k < 8; k++) D.sound('sm.scurry', L('R01_summer:2').t0 + k * 0.7, { gain_db: -9 - (k % 3) });
  D.sound('ui.pop', tLift, { gain_db: -4 }); D.sound('ui.pop', tLift + 0.5, { gain_db: -6 }); D.sound('ui.pop', tLift + 1.0, { gain_db: -7 });
  D.sound('tn.rustle', tUmb, { gain_db: -3 }); D.sound('sm.paper_rustle', tUmb + 0.4, { gain_db: -4 });
  D.sound('tn.rustle', at('R05_autumn:3', 0, 0.6), { gain_db: -6 });
  D.sound('sm.paper_rustle', tHat, { gain_db: -4 });
  for (let k = 0; k < 3; k++) D.sound('paper.pat', tKnock + k * 0.33, { gain_db: 2 - k });
  D.sound('tn.squeak', tOpen7, { gain_db: -3 }); D.sound('tn.squeak', tIn0 - 0.5, { gain_db: -6 }); D.sound('tn.squeak', tOpen10, { gain_db: -6 });
  D.sound('paper.fold_down', tFlapDown + 0.2, { gain_db: -1 }); D.sound('paper.pat', tFlapDown + 2.0, { gain_db: 0 }); D.sound('paper.flap_up', tFlapUp + 0.3, { gain_db: -2 });
  D.sound('wc.bubble', tSoup + 0.6, { gain_db: -6 }); D.sound('wc.bubble', tSoup + 1.2, { gain_db: -7 });
  for (let k = 0; k < 3; k++) D.sound('paper.pat', tPat + 0.1 + k * 0.35, { gain_db: -3 });
  for (let k = 0; k < 4; k++) D.sound('wg.tiptoe', t86.t0 + k * 1.1 + 0.4, { gain_db: -5 });
  D.sound('spk.bird_finch', 2.2, { gain_db: -4 }); D.sound('spk.bird_robin', S3.tIn + 2.6, { gain_db: -5 }); D.sound('spk.bird_finch', S10.tIn + 2.0, { gain_db: -4 });

  const _h = new THREE.Vector3();
  const ring = (a, r = 0.14) => [[0, 0.27, 0.12], [-r, 0.3, 0.12], [r, 0.3, 0.12], [0, 0.12, 0.2]].map((p) => { const v = a.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
  const speakerPoint = (who) => (who === 'hop' ? ring(hop, 0.16) : who === 'baby' ? ring(baby) : who === 'ants' ? ring(ants[2]) : ring(lead));
  return { update, shots, base, speakerPoint, spots: { leaf: LEAFTOP, door: DOORC, inside: INC, hopDoor: HOPD, leadDoor: LEADD } };
}
