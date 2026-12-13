// 흥부와 놀부 / staging: what the people, the props, the sets, the lens and the sound do at every moment of R01-R10, as
// pure functions of the tale time (every time from the timeline, so a re-timed line moves its action with it).
//
//   R01 두 형제      both houses rise; Heungbu waves by his cottage, Nolbu sniffs before his big house
//   R02 형의 집      Heungbu at Nolbu's door; the wife swings the rice paddle; grains on his cheek; he trudges home
//   R03 흥부네 집    the swallow family under the eaves; a chick falls; he runs, cups it, binds its leg; it is well
//   R04 가을        golden light; the swallows circle the roof and fly south; he waves
//   R05 이듬해 봄    a swallow brings a seed to his palm; he plants it, waters it, pats the soil
//   R06 박이 열렸어요 gourds on the roof; the couple saws them: rice, treasure, fairies; the cottage folds, a new house rises
//   R07 놀부네 집    Nolbu shakes the nest; a chick falls; he binds it roughly; the swallow flies off
//   R08 놀부네 마당  Nolbu saws his gourds: mud, a dokkaebi, and his house falls flat
//   R09 흥부네 기와집 muddy Nolbu at the new house; he bows; Heungbu forgives; a rice sack; tears
//   R10 함께        the brothers hand in hand; dinner at dusk
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { HOUSES } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02_nolhouse: 3.6, R03_swallows: 3.8, R04_autumn: 3.2, R05_spring: 3.2, R06_gourds: 3.4, R07_nolbu: 3.6, R08_nolyard: 3.2, R09_sorry: 3.8, R10_end: 3.0 },
  pads: { 'R02_nolhouse:6': { post: 1.4 }, 'R03_swallows:4': { post: 0.4 }, 'R03_swallows:5': { post: 0.6 }, 'R04_autumn:2': { post: 0.8 }, 'R05_spring:3': { post: 0.4 },
    'R06_gourds:2': { post: 0.6 }, 'R06_gourds:7': { post: 3.6 }, 'R07_nolbu:4': { post: 0.5 }, 'R08_nolyard:4': { post: 0.5 }, 'R08_nolyard:7': { post: 1.6 }, 'R09_sorry:1': { post: 0.6 } },
  tail: 3.8,
};

// a face for a direction ('[greedy, grumbling, comically envious]'): the speaker's expression on that seg
const FACE_RULES = [[/irritated|snappy|shouting|booming|gruff/, 'angry'], [/greedy|giddy|bossy|fake|eager/, 'greedy'], [/envious|grumbling/, 'grumpy'], [/ashamed|sad/, 'ashamed'],
  [/humble|hungry/, 'sad'], [/worried/, 'worried'], [/cheerful|forgiving|bursting|joy/, 'joy'], [/warm|kind|sweet|gentle/, 'smile']];
export const faceOf = (dir = '') => { for (const [re, f] of FACE_RULES) if (re.test(dir)) return f; return 'smile'; };

export function stageTale({ D, H, stage, cast, props, world }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const S1 = Sc('R01_brothers'), S2 = Sc('R02_nolhouse'), S3 = Sc('R03_swallows'), S4 = Sc('R04_autumn'), S5 = Sc('R05_spring'), S6 = Sc('R06_gourds'), S7 = Sc('R07_nolbu'), S8 = Sc('R08_nolyard'), S9 = Sc('R09_sorry'), S10 = Sc('R10_end');
  const HH = HOUSES.heung, HN = HOUSES.nol, HG = HOUSES.giwa;
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  const faceTo = (a, b, k = 0.55) => { let y = yawTo(a, b); if (y > 180) y -= 360; return Math.max(-80, Math.min(80, y * k)); };   // toward someone, but cheated to the lens
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

  // ---- the sets ------------------------------------------------------------------------------------------------------------
  const tBuild = at('R06_gourds:7', 0, 2.2), tFall = at('R08_nolyard:7', 0, 0.35);
  stage.wave('village', 0.2, true);
  stage.wave('heung', 0.7, true);
  stage.wave('nol', 1.2, true);
  stage.wave('heung', tBuild, false, { spread: 0.6 });
  stage.wave('giwa', tBuild + 1.1, true);
  stage.wave('nol', tFall, false, { spread: 0.5 });

  // ---- blocking: per person, from t0 on, fn(t) -> { p, yaw, face, pose, hide } ---------------------------------------------
  const B = {};
  const blk = (who, t0, fn) => (B[who] ||= []).push([t0, fn]);
  const idle = (t, k = 1) => ({ headRoll: 1.5 * k * Math.sin(t * 0.8), sway: 0.8 * k * Math.sin(t * 0.6 + 1) });
  const stand = (p, yaw, { face = null, pose = {} } = {}) => (t) => ({ p, yaw: typeof yaw === 'function' ? yaw(t) : yaw, face: typeof face === 'function' ? face(t) : face, pose: { ...idle(t), ...(typeof pose === 'function' ? pose(t) : pose) } });
  const walk = (pts, t0, t1, { face = null, stride = 0.5, lean = 4, run = false, pose = {} } = {}) => {
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const tot = len[len.length - 1];
    return (t) => {
      const k = clamp((t - t0) / (t1 - t0)), e = run ? k : ease.io(k), d = e * tot; let i = 1; while (i < pts.length - 1 && len[i] < d) i++;
      const u = clamp((d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])), p = mix3(pts[i - 1], pts[i], u), mv = k > 0.0001 && k < 0.9999 ? 1 : 0, s = d / stride;
      const yaw = yawTo(pts[i - 1], pts[i]);
      return { p: [p[0], mv * (run ? 0.07 : 0.035) * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw, face, pose: { lean: mv * (run ? 12 : lean), step: mv * Math.sin(Math.PI * s), armL: [mv * (run ? 40 : 20) * Math.sin(Math.PI * s), 0], armR: [-mv * (run ? 40 : 20) * Math.sin(Math.PI * s), 0], ...(typeof pose === 'function' ? pose(t) : pose) } };
    };
  };
  const hide = () => () => ({ p: [0, -9, 0], yaw: 0, hide: true, pose: {} });
  for (const n of Object.keys(cast)) blk(n, -1, hide());

  // where people stand
  const P = {
    heungR01: [HH.x + 1.8, 0, 2.6], nolR01: [HN.x - 1.6, 0, 1.0],
    heungAtNol: [HN.x - 2.6, 0, 1.4], nwifeDoor: [HN.x - 0.7, 0, 0.5],
    heungHome: [HH.x + 1.2, 0, 2.9], hwifeHome: [HH.x - 2.6, 0, 2.4], nestH: [HH.x + HH.w / 2 - 0.7, HH.plinth + HH.wallH - 0.38, HH.z + 0.06],
    underNest: [HH.x + HH.w / 2 - 0.3, 0, -0.1], chickGround: [HH.x + HH.w / 2 - 0.45, 0, 0.55],
    plant: [HH.x + HH.w / 2 + 1.2, 0, 1.4],
    nolEave: [HN.x - 3.0, 0, -1.1], nwifeEave: [HN.x - 0.6, 0, -0.9], nestN: [HN.x - HN.w / 2 + 1.0, HN.plinth + HN.wallH - 0.38, HN.z + 0.06],
    nolSaw: [HN.x - 1.0, 0, 3.4], nwifeBack: [HN.x + 3.0, 0, 1.2],
    heungGiwa: [HG.x + 0.6, 0, 2.6], hwifeGiwa: [HG.x - 2.2, 0, 2.3], nolGiwa: [HG.x + 3.1, 0, 3.0], nwifeGiwa: [HG.x + 4.4, 0, 3.6],
  };

  // R01: Heungbu waves by his cottage; Nolbu before his house, chin up
  const tWave1 = at('R01_brothers:2', 0, 0.2);
  blk('heung', 0, stand(P.heungR01, 8, { face: 'smile', pose: (t) => { const w = pulse(t, tWave1, tWave1 + 3.2, 0.4, 0.5); return { armR: [30 * w, 120 * w + 14 * w * Math.sin(t * 9)] }; } }));
  blk('nol', 0, stand(P.nolR01, -6, { face: 'grumpy', pose: (t) => { const h = pulse(t, at('R01_brothers:4', 0.55), at('R01_brothers:4', 1, 0.6), 0.25, 0.5); return { armL: [70, -40], armR: [70, -40], headPitch: -12 * h - 3, headYaw: -18 * h }; } }));
  blk('hwife', 0, stand([HH.x - 2.4, 0, 2.2], 20, { face: 'smile' }));
  blk('nwife', 0, stand([HN.x + 1.2, 0, 0.6], -10, { face: 'grumpy' }));
  // R02: Heungbu comes to the door; the paddle; the rice; home he goes
  const t21 = L('R02_nolhouse:1'), t24 = L('R02_nolhouse:4'), t26 = L('R02_nolhouse:6');
  const tSwing = at('R02_nolhouse:4', 0, 1.2), tEat = at('R02_nolhouse:4', 0.62);
  blk('hwife', S2.tIn + 1, hide());
  blk('nol', S2.tIn + 1, hide());
  blk('heung', S2.tIn + 0.5, walk([[HN.x - 8, 0, 5.5], [HN.x - 5, 0, 3.4], P.heungAtNol], t21.t0 - 0.6, t21.t1 + 0.4, { face: 'smile' }));
  blk('heung', t21.t1 + 0.4, stand(P.heungAtNol, faceTo(P.heungAtNol, P.nwifeDoor), { face: (t) => (t > tEat + 0.4 ? 'joy' : t > tSwing + 0.1 ? 'surprised' : 'sad'), pose: (t) => {
    const growl = pulse(t, at('R02_nolhouse:2', 0, 0.2), at('R02_nolhouse:2', 0, 2.8), 0.3, 0.3), ask = pulse(t, at('R02_nolhouse:2', 's1', -0.2), at('R02_nolhouse:2', 1, 0.2), 0.3, 0.3);
    const hit = quiver(t, tSwing + 0.15, 9, 4, 5), eat = pulse(t, tEat - 0.3, tEat + 1.6, 0.3, 0.4), cheek = t > tSwing + 0.1;
    return { armL: [55 * growl + 40 * ask, -20 * growl - 10 * ask], armR: [55 * growl + 40 * ask + 105 * eat, -20 * growl - 10 * ask - 40 * eat], lean: 6 * ask - 4 * pulse(t, tSwing, tSwing + 0.6, 0.1, 0.4), headRoll: hit, headPitch: 6 * growl + 4 * ask, rice: cheek && t < tEat + 0.9 };
  } }));
  const home2 = [P.heungAtNol, [HN.x - 6, 0, 4.2], [1, 0, 5.6], [-8, 0, 6.6]];
  const tWalk2 = at('R02_nolhouse:6', 0, 0.3), tHome2 = L('R02_nolhouse:6').t1 + 1.3;
  blk('heung', tWalk2, walk(home2, tWalk2, tHome2, { face: 'sad', stride: 0.42, lean: 8, pose: { headPitch: 12 } }));
  blk('nwife', S2.tIn + 0.5, stand(P.nwifeDoor, faceTo(P.nwifeDoor, P.heungAtNol), { face: 'grumpy', pose: (t) => {
    const sw = t > tSwing - 0.5 && t < tSwing + 0.8 ? (t < tSwing ? ease.io((t - tSwing + 0.5) / 0.5) : 1 - ease.io((t - tSwing) / 0.8)) : 0, up = t > tSwing - 0.5 && t < tSwing ? 1 : 0;
    return { armR: [60 + 90 * sw * up + 30 * sw * (1 - up), -20 + 30 * sw], armL: [30, 10], lean: -3 + 6 * sw };
  } }));
  // R03: home; the nest; the fall; he runs, cups, binds
  const t31 = L('R03_swallows:1'), tFallC = at('R03_swallows:4', 0, 0.35), tRun3 = at('R03_swallows:5', 0, 0.6), tCup = at('R03_swallows:6', 's1', 0.6), tBind = at('R03_swallows:7', 0, 0.8), tWell = at('R03_swallows:7', 0, 4.4);
  blk('heung', S3.tIn + 0.5, walk([[HH.x + 6, 0, 6.2], P.heungHome], S3.tIn + 0.6, t31.t0 + 1.8, { face: 'smile' }));
  blk('heung', t31.t0 + 1.8, stand(P.heungHome, (t) => lerp(38, 8, clamp((t - at('R03_swallows:3', 1)) / 1)), { face: 'smile', pose: (t) => { const up = 1 - clamp((t - at('R03_swallows:3', 1)) / 1); return { headPitch: -24 * up, headYaw: 22 * up }; } }));
  blk('heung', tFallC + 0.2, stand(P.heungHome, faceTo(P.heungHome, P.chickGround), { face: 'surprised', pose: { armL: [40, 30], armR: [40, 30], lean: -6 } }));
  blk('heung', tRun3, walk([P.heungHome, [HH.x + HH.w / 2 + 0.9, 0, 1.3], P.underNest], tRun3, tRun3 + 1.4, { face: 'worried', run: true }));
  blk('heung', tRun3 + 1.4, stand(P.underNest, 4, { face: 'worried', pose: (t) => {
    const cup = clamp((t - tCup + 0.6) / 0.6), dn = pulse(t, tRun3 + 1.4, tCup + 0.3, 0.4, 0.5);
    return { lean: 22 * dn + 6 * cup, headPitch: 18 * dn + 14 * cup, armL: [70 * cup + 30 * dn, -28 * cup], armR: [70 * cup + 30 * dn, -28 * cup] };
  } }));
  blk('heung', tWell, stand(P.underNest, (t) => lerp(4, 30, clamp((t - tWell) / 1.2)), { face: 'joy', pose: (t) => ({ headPitch: -30 * clamp((t - tWell) / 1), headYaw: 30 * clamp((t - tWell) / 1), armL: [20, 10], armR: [20, 10] }) }));
  blk('hwife', S3.tIn + 0.5, stand(P.hwifeHome, 25, { face: 'smile', pose: (t) => ({ headPitch: -10, headYaw: t > tFallC ? 30 : 0 }) }));
  blk('nwife', S3.tIn, hide());
  // R04: autumn; he waves the swallows away
  const tWave4 = at('R04_autumn:3', 0, 0.1);
  blk('heung', S4.tIn + 0.4, stand(P.heungHome, 10, { face: 'smile', pose: (t) => { const lookUp = clamp((t - L('R04_autumn:1').t0) / 1.5) * (1 - clamp((t - at('R04_autumn:3', 's1', 3)) / 1)), w = pulse(t, tWave4, at('R04_autumn:3', 's1', 3.0), 0.4, 0.5); return { headPitch: -26 * lookUp, armR: [30 * w, 130 * w + 18 * w * Math.sin(t * 9)], armL: [10 * w, 20 * w] }; } }));
  blk('heung', tWave4 - 0.2, stand(P.heungHome, 10, { face: 'joy', pose: (t) => { const w = pulse(t, tWave4, at('R04_autumn:3', 's1', 3.0), 0.4, 0.5); return { headPitch: -22, armR: [30 * w, 130 * w + 18 * w * Math.sin(t * 9)] }; } }));
  blk('hwife', S4.tIn + 0.4, stand(P.hwifeHome, 20, { face: 'smile', pose: { headPitch: -20 } }));
  // R05: spring; the seed in his palm; he plants it
  const tSeed = at('R05_spring:2', 0, 2.6), tPalm = at('R05_spring:3', 0, 2.2), tPlant = at('R05_spring:4', 0, 0.2), tWater = at('R05_spring:5', 0, 0.2);
  blk('heung', S5.tIn + 0.4, stand(P.heungHome, 8, { face: 'smile', pose: (t) => { const palm = clamp((t - tSeed + 1) / 0.8); return { headPitch: -20 * clamp((t - L('R05_spring:2').t0) / 1) + 30 * palm, armR: [60 * palm, -10 * palm] }; } }));
  blk('heung', tPalm + 0.5, stand(P.heungHome, 8, { face: 'joy', pose: { armR: [60, -10], headPitch: 22 } }));
  blk('heung', tPlant, walk([P.heungHome, P.plant], tPlant, tPlant + 1.6, { face: 'smile' }));
  blk('heung', tPlant + 1.6, stand(P.plant, -20, { face: 'smile', pose: (t) => { const water = clamp((t - tWater) / 0.5), pat = t > tWater + 3 ? Math.abs(Math.sin(t * 7)) : 0; return { lean: 28, headPitch: 18, armR: [55 + 25 * pat, -8], armL: [55 - 10 * water, 10] }; } }));
  // R06: gourds; the saw; rice, treasure, fairies; the new house
  const t63 = L('R06_gourds:3'), tOpen1 = at('R06_gourds:4', 0, 0.3), tOpen2 = at('R06_gourds:6', 0, 0.3), tOpen3 = at('R06_gourds:7', 0, 0.3);
  const G = [[HH.x - 1.6, 0, 3.4], [HH.x + 0.6, 0, 3.9], [HH.x + 2.8, 0, 3.4]];           // the gourds on the ground, once picked
  const sawAt = (t) => (t < tOpen1 - 0.1 ? 0 : t < tOpen2 - 1.6 ? 1 : 2);
  const sawTimes = [[t63.t0, tOpen1], [tOpen2 - 1.6, tOpen2], [tOpen3 - 1.6, tOpen3]];
  const sawing = (t) => sawTimes.some(([a, b]) => t > a && t < b) ? Math.sin(t * 9) : 0;
  const sideOf = (i, sd) => [G[i][0] + sd * 1.25, 0, G[i][2] + 0.2];
  const gIndex = (t) => (t < tOpen1 + 1.6 ? 0 : t < tOpen2 + 1.6 ? 1 : 2);
  blk('heung', S6.tIn + 0.3, stand(P.heungHome, 0, { face: 'smile', pose: (t) => ({ headPitch: -22 }) }));
  blk('hwife', S6.tIn + 0.3, stand(P.hwifeHome, 15, { face: 'smile', pose: { headPitch: -20 } }));
  const sawPose = (sd) => (t) => { const s = sawing(t); return { lean: 10 + 5 * s * sd, armL: [65 + 10 * s * sd, -25], armR: [65 + 10 * s * sd, -25] }; };
  for (const [tt, i] of [[t63.t0 - 0.4, 0], [tOpen1 + 1.6, 1], [tOpen2 + 1.6, 2]]) {
    const prevI = Math.max(0, i - 1);
    blk('heung', tt, (t) => { const k = clamp((t - tt) / 1.0); const w = walk([i ? sideOf(prevI, 1) : P.heungHome, sideOf(i, 1)], tt, tt + 1.0, { face: 'joy' })(t); return k < 1 ? w : { p: sideOf(i, 1), yaw: -58, face: t > [tOpen1, tOpen2, tOpen3][i] ? 'joy' : 'smile', pose: { ...idle(t), ...sawPose(1)(t) } }; });
    blk('hwife', tt, (t) => { const k = clamp((t - tt) / 1.0); const w = walk([i ? sideOf(prevI, -1) : P.hwifeHome, sideOf(i, -1)], tt, tt + 1.0, { face: 'joy' })(t); return k < 1 ? w : { p: sideOf(i, -1), yaw: 58, face: t > [tOpen1, tOpen2, tOpen3][i] ? 'joy' : 'smile', pose: { ...idle(t), ...sawPose(-1)(t) } }; });
  }
  blk('heung', tOpen3 + 1.2, stand([HH.x + 2.4, 0, 4.6], -20, { face: 'joy', pose: (t) => ({ headPitch: -12, armL: [60, 40 * pulse(t, tBuild + 1, tBuild + 4, 0.4, 0.6)], armR: [60, 40 * pulse(t, tBuild + 1, tBuild + 4, 0.4, 0.6)] }) }));
  blk('hwife', tOpen3 + 1.2, stand([HH.x - 2.4, 0, 4.4], 20, { face: 'joy', pose: { headPitch: -12, armL: [40, 20], armR: [40, 20] } }));
  // R07: Nolbu shakes the nest; binds the chick roughly
  const tShake = at('R07_nolbu:4', 0, 0.3), tDropN = at('R07_nolbu:4', 0, 2.8), tBindN = at('R07_nolbu:5', 0, 0.3), tFlyN = at('R07_nolbu:5', 's2', 0.2);
  blk('heung', S7.tIn + 0.5, hide()); blk('hwife', S7.tIn + 0.5, hide());
  blk('nol', S7.tIn + 0.5, stand(P.nolEave, 15, { face: 'grumpy', pose: (t) => ({ armL: [70, -40], armR: [70, -40], headPitch: -10 }) }));
  blk('nwife', S7.tIn + 0.5, stand(P.nwifeEave, -25, { face: 'greedy', pose: (t) => ({ headYaw: -20 }) }));
  blk('nol', tShake - 0.6, stand([P.nestN[0] + 0.3, 0, -1.0], 170, { face: 'greedy', pose: (t) => { const sh = t < tDropN + 0.4 ? 1 : 0; return { armR: [170 * sh, 0], armL: [150 * sh, 0], headPitch: -30 * sh, sway: 4 * sh * Math.sin(t * 22) }; } }));
  blk('nol', tBindN - 0.4, stand([P.nestN[0] + 0.3, 0, -0.6], 20, { face: 'greedy', pose: (t) => ({ lean: 18, headPitch: 14, armL: [70, -25], armR: [70 + 20 * Math.sin(t * 14) * (t < tBindN + 2 ? 1 : 0), -25] }) }));
  // R08: plant, saw, mud, dokkaebi, the fall
  const tSaw8 = at('R08_nolyard:3', 's1', 0.0), tMud = at('R08_nolyard:4', 0, 0.2), tDok = at('R08_nolyard:5', 0, 2.2), tDokGo = at('R08_nolyard:5', 's2', 1.2), tSaw3 = at('R08_nolyard:6', 0, 0.6);
  const NG = [[HN.x - 2.0, 0, 3.4], [HN.x + 0.6, 0, 3.9], [HN.x + 3.2, 0, 3.4]];
  const nolSide = (i) => [NG[i][0] - 1.3, 0, NG[i][2] + 0.3];
  const nolPose = (t) => { const s = (t > tSaw8 && t < tMud) || (t > tSaw3 && t < tFall) ? Math.sin(t * 10) : 0; return { lean: 10 + 6 * s, armL: [65 + 12 * s, -30], armR: [65 + 12 * s, -30] }; };
  blk('nol', S8.tIn + 0.3, stand([HN.x - 3.0, 0, 1.8], 30, { face: 'greedy', pose: (t) => { const pl = pulse(t, at('R08_nolyard:1', 0.3), at('R08_nolyard:1', 1, 0.2), 0.4, 0.4); return { lean: 30 * pl, headPitch: 18 * pl, armR: [50 * pl, 0] }; } }));
  blk('nol', at('R08_nolyard:3', 0, -0.6), walk([[HN.x - 3.0, 0, 1.8], nolSide(0)], at('R08_nolyard:3', 0, -0.6), at('R08_nolyard:3', 0, 0.4), { face: 'greedy' }));
  blk('nol', at('R08_nolyard:3', 0, 0.4), (t) => ({ p: nolSide(0), yaw: 90, face: t > tMud ? 'surprised' : 'greedy', pose: { ...idle(t), ...nolPose(t), mud: t > tMud + 0.3 } }));
  blk('nol', tMud + 0.3, (t) => ({ p: [nolSide(0)[0] - 0.4, 0, nolSide(0)[2] + 0.2], yaw: 60, face: t < tDok - 0.3 ? 'surprised' : 'scared', pose: { lean: -8, armL: [50, 30], armR: [50, 30], mud: true, shake: t > tDok ? [0.02 * Math.sin(t * 50), 0] : null } }));
  blk('nol', tSaw3 - 1.0, walk([[nolSide(0)[0] - 0.4, 0, nolSide(0)[2] + 0.2], nolSide(2)], tSaw3 - 1.0, tSaw3, { face: 'scared', pose: { mud: true } }));
  blk('nol', tSaw3, (t) => ({ p: nolSide(2), yaw: 90, face: t > tFall ? 'surprised' : 'scared', pose: { ...nolPose(t), mud: true, shake: [0.015 * Math.sin(t * 47), 0] } }));
  blk('nol', tFall + 0.4, stand([nolSide(2)[0] - 0.3, 0, nolSide(2)[2] + 0.6], -10, { face: 'surprised', pose: (t) => ({ mud: true, lean: -10, armL: [80, 40], armR: [80, 40], y: 0.12 * Math.abs(Math.sin(Math.min(t - tFall, 1.2) * 8)) * (1 - clamp((t - tFall) / 1.4)) }) }));
  blk('nwife', S8.tIn + 0.3, stand(P.nwifeBack, -60, { face: 'greedy', pose: (t) => (t > tMud ? { armL: [60, 30], armR: [60, 30], lean: -4 } : {}) }));
  blk('nwife', tMud, stand(P.nwifeBack, -60, { face: 'surprised', pose: { armL: [60, 30], armR: [60, 30], lean: -4 } }));
  blk('nwife', tFall + 0.4, stand([HN.x + 5.6, 0, 3.6], -30, { face: 'surprised', pose: { armL: [80, 40], armR: [80, 40] } }));
  blk('dok', tDok - 0.4, (t) => { const k = clamp((t - tDok + 0.4) / 0.5), back = clamp((t - tDokGo) / 0.6); return { p: [NG[1][0], -1.9 + 1.9 * ease.back(k) - 2.2 * ease.in(back), NG[1][2] + 0.1], yaw: -35, face: 'angry', pose: { armR: [10, 150 + 12 * Math.sin(t * 8)], armL: [30, 40], lean: -4 }, hide: back >= 1 }; });
  blk('dok', tDokGo + 0.7, hide());
  // R09: muddy Nolbu comes to the new house; bows; forgiveness; the sack; tears
  const t93 = L('R09_sorry:3'), t95 = L('R09_sorry:5'), t96 = L('R09_sorry:6');
  blk('nwife', S9.tIn, hide());
  blk('heung', S9.tIn + 0.4, stand(P.heungGiwa, 30, { face: 'smile' }));
  blk('hwife', S9.tIn + 0.4, stand(P.hwifeGiwa, 25, { face: 'smile' }));
  blk('nol', S9.tIn + 0.4, walk([[HG.x + 12, 0, 6.6], [HG.x + 6, 0, 4.6], P.nolGiwa], S9.tFirst - 0.6, L('R09_sorry:1').t1 + 0.4, { face: 'ashamed', stride: 0.4, pose: { mud: true, headPitch: 10 } }));
  blk('nol', L('R09_sorry:1').t1 + 0.4, stand(P.nolGiwa, faceTo(P.nolGiwa, P.heungGiwa), { face: 'ashamed', pose: (t) => {
    const scratch = pulse(t, L('R09_sorry:2').t0, L('R09_sorry:2').t1, 0.4, 0.4), bow = pulse(t, t93.t0 + 0.5, t93.t1 + 0.3, 0.6, 0.6), wipe = pulse(t, t96.t0 + 1.0, t96.t1 + 0.6, 0.4, 0.4);
    return { mud: true, armR: [150 * scratch + 120 * wipe + 8 * Math.sin(t * 12) * (scratch + wipe), -40 * scratch - 50 * wipe], lean: 26 * bow, headPitch: 22 * scratch + 16 * bow + 10 };
  } }));
  blk('nol', t96.t0, stand(P.nolGiwa, faceTo(P.nolGiwa, P.heungGiwa), { face: 'cry', pose: (t) => { const wipe = pulse(t, t96.t0 + 1.0, t96.t1 + 0.6, 0.4, 0.4); return { mud: true, armR: [120 * wipe + 8 * Math.sin(t * 12) * wipe, -50 * wipe], headPitch: 10 }; } }));
  blk('heung', L('R09_sorry:1').t1 + 0.4, stand(P.heungGiwa, faceTo(P.heungGiwa, P.nolGiwa), { face: 'smile', pose: (t) => ({ armR: [30 * pulse(t, L('R09_sorry:4').t0, L('R09_sorry:4').t1, 0.4, 0.4), 40 * pulse(t, L('R09_sorry:4').t0, L('R09_sorry:4').t1, 0.4, 0.4)] }) }));
  const sackTo = [P.nolGiwa[0] - 0.9, 0, P.nolGiwa[2] - 0.1];
  blk('heung', t95.t0 + 0.2, walk([P.heungGiwa, sackTo], t95.t0 + 0.2, t95.t0 + 2.6, { face: 'joy', pose: { armL: [75, -30], armR: [75, -30] } }));
  blk('heung', t95.t0 + 2.6, stand(sackTo, faceTo(sackTo, P.nolGiwa), { face: 'joy', pose: { armL: [30, 0], armR: [30, 0] } }));
  // R10: together; hand in hand; dinner
  const t102 = L('R10_end:2'), t103 = L('R10_end:3');
  const R10 = { heung: [HG.x + 0.9, 0, 3.0], nol: [HG.x + 2.3, 0, 3.0], hwife: [HG.x - 1.5, 0, 3.6], nwife: [HG.x + 3.9, 0, 3.7] };
  const TABLE = [HG.x + 1.1, 0, 4.9];
  const DIN = { heung: [TABLE[0] - 0.9, 0, TABLE[2] - 0.9], nol: [TABLE[0] + 0.9, 0, TABLE[2] - 0.9], hwife: [TABLE[0] - 1.5, 0, TABLE[2] + 0.2], nwife: [TABLE[0] + 1.5, 0, TABLE[2] + 0.2] };
  for (const n of ['heung', 'nol', 'hwife', 'nwife']) {
    blk(n, S10.tIn + 0.3, stand(R10[n], n === 'heung' ? 70 : n === 'nol' ? -70 : 10, { face: n === 'nol' ? 'smile' : 'joy', pose: (t) => {
      const hold = pulse(t, t102.t0 - 0.2, t103.t0 + 0.2, 0.6, 0.6), laugh = pulse(t, t102.t0 + 1.4, t102.t1 + 0.6, 0.3, 0.3);
      const p = { y: 0.03 * laugh * Math.abs(Math.sin(t * 9)), headPitch: -6 * laugh };
      if (n === 'heung') p.armL = [35 * hold, -10 * hold]; if (n === 'nol') p.armR = [35 * hold, -10 * hold];
      return p;
    } }));
    blk(n, t103.t0 - 0.2, walk([R10[n], DIN[n]], t103.t0 - 0.2, t103.t0 + 1.4, { face: 'joy' }));
    blk(n, t103.t0 + 1.4, stand(DIN[n], faceTo(DIN[n], TABLE), { face: 'joy', pose: (t) => ({ lean: 10, headPitch: 10, armR: [50 + 20 * Math.abs(Math.sin(t * 3 + n.length)), -10] }) }));
  }
  // Heungbu's children: laughter in R01, by their mother at home, cheering at the rice (R06), at the table (R10)
  const hopJoy = (t, t0, t1, ph = 0) => { const k = pulse(t, t0, t1, 0.2, 0.3); return { y: 0.12 * k * Math.abs(Math.sin(t * 7 + ph)), armL: [60 * k, 70 * k], armR: [60 * k, 70 * k] }; };
  const KIDS = { kid1: [HH.x - 0.6, 0, 3.9], kid2: [HH.x + 0.5, 0, 4.4] }, KIDS3 = { kid1: [HH.x - 3.9, 0, 3.6], kid2: [HH.x - 1.9, 0, 4.0] };
  for (const [n, ph] of [['kid1', 0], ['kid2', 1.3]]) {
    const laugh1 = [at('R01_brothers:3', 0.35), L('R01_brothers:3').t1 + 0.4], cheer = [at('R06_gourds:4', 0.5), L('R06_gourds:5').t1];
    blk(n, 0, stand(KIDS[n], n === 'kid1' ? 15 : -10, { face: 'joy', pose: (t) => hopJoy(t, laugh1[0], laugh1[1], ph) }));
    blk(n, S2.tIn + 1, hide());
    blk(n, S3.tIn + 0.4, stand(KIDS3[n], 20, { face: 'smile', pose: (t) => ({ ...hopJoy(t, at('R04_autumn:3', 0, 0.2), at('R04_autumn:3', 's1', 3.0), ph), headPitch: t > S4.tIn ? -20 : -6 }) }));
    blk(n, tFallC + 0.2, stand(KIDS3[n], 30, { face: 'surprised', pose: { armL: [40, 30], armR: [40, 30] } }));
    blk(n, tWell, stand(KIDS3[n], 20, { face: 'joy', pose: (t) => ({ headPitch: t > S4.tIn ? -20 : -6, ...hopJoy(t, at('R04_autumn:3', 0, 0.2), at('R04_autumn:3', 's1', 3.0), ph) }) }));
    blk(n, S6.tIn + 0.3, stand([n === 'kid1' ? G[0][0] - 2.6 : G[2][0] + 2.4, 0, G[0][2] - 0.9], n === 'kid1' ? 30 : -30, { face: 'joy', pose: (t) => ({ ...hopJoy(t, cheer[0], cheer[1], ph), ...(t > tOpen2 && t < tOpen2 + 3 ? hopJoy(t, tOpen2, tOpen2 + 3, ph) : {}) }) }));
    blk(n, S7.tIn + 0.5, hide());
    blk(n, S9.tIn + 0.4, stand([HG.x - 3.6 + (n === 'kid1' ? 0 : 0.9), 0, 3.4 + (n === 'kid1' ? 0 : 0.5)], 25, { face: 'smile' }));
    blk(n, S10.tIn + 0.3, stand([HG.x - 0.3 + (n === 'kid1' ? 0 : 0.8), 0, 3.9], 0, { face: 'joy', pose: (t) => hopJoy(t, t102.t0 + 1.4, t102.t1 + 0.6, ph) }));
    blk(n, t103.t0 - 0.2, walk([[HG.x - 0.3 + (n === 'kid1' ? 0 : 0.8), 0, 3.9], [TABLE[0] + (n === 'kid1' ? -0.35 : 0.35), 0, TABLE[2] - 1.35]], t103.t0 - 0.2, t103.t0 + 1.4, { face: 'joy' }));
    blk(n, t103.t0 + 1.4, stand([TABLE[0] + (n === 'kid1' ? -0.35 : 0.35), 0, TABLE[2] - 1.35], 0, { face: 'joy', pose: (t) => ({ armR: [50 + 25 * Math.abs(Math.sin(t * 4 + ph)), -10] }) }));
  }
  for (const n of Object.keys(B)) B[n].sort((a, b) => a[0] - b[0]);
  const stateAt = (who, t) => { let f = null; for (const [t0, fn] of B[who]) { if (t0 <= t) f = fn; else break; } return f(t); };

  // ---- props --------------------------------------------------------------------------------------------------------------
  const nestH = P.nestH, nestN = P.nestN;
  const chickHome = (i, n = nestH) => [n[0] - 0.22 + i * 0.22, n[1] + 0.02, n[2] + 0.14];
  const swallowPath = (t, c, r, h, w, ph) => [c[0] + Math.cos(t * w + ph) * r, h + 0.3 * Math.sin(t * 2 + ph), c[2] + Math.sin(t * w + ph) * r * 0.7];
  const SW = props.swallows;
  const placeSwallow = (s, p, yawRad, flap) => { s.group.visible = true; s.group.position.set(...p); s.group.rotation.set(0, yawRad, 0); s.flap(flap); };
  const propsAt = (t, nolHouseUp) => {
    for (const s of SW) s.group.visible = false;
    const heungUp = t > 0.9 && t < tBuild + 0.6, inS = (S, S2) => t >= S.tIn && (!S2 || t < S2.tIn);
    props.nest.visible = heungUp; props.nest.position.set(...nestH);
    props.nolNest.visible = t > 1.4 && t < tFall + 0.4; props.nolNest.position.set(...nestN);
    if (t > tShake && t < tDropN + 0.6) { props.nolNest.position.x += 0.04 * Math.sin(t * 30); props.nolNest.rotation.z = 0.08 * Math.sin(t * 26); } else props.nolNest.rotation.z = 0;
    // the chicks: in the nest, beaks open on the chirps (R03); one falls, is cupped, bound, and goes home
    const chirp = (i) => (Math.sin(t * 7 + i * 2.1) > 0.3 && t > S3.tIn && t < S4.tIn ? 'open' : 'shut');
    props.chicks.forEach((c, i) => {
      c.group.visible = heungUp && t < S4.tIn + 1 && t > S1.tIn; c.beak.show(chirp(i)); c.band.visible = false;
      let p = chickHome(i);
      if (i === 1 && t > tFallC) {
        const kf = clamp((t - tFallC) / 0.55), g0 = P.chickGround;
        p = kf < 1 ? [lerp(p[0], g0[0], kf), lerp(p[1], 0.02, ease.in(kf)), lerp(p[2], g0[2], kf)] : [g0[0], 0.02, g0[2]];
        if (t > tCup - 0.3) { const hp = cast.heung.handPoint(0), hq = cast.heung.handPoint(1); p = [(hp.x + hq.x) / 2, (hp.y + hq.y) / 2 - 0.05, (hp.z + hq.z) / 2 + 0.05]; }
        if (t > tBind) c.band.visible = true;
        if (t > tWell) { const kh = clamp((t - tWell) / 1.4), a = p, b = chickHome(i); p = [lerp(a[0], b[0], ease.io(kh)), lerp(a[1], b[1], ease.io(kh)) + 0.6 * Math.sin(Math.PI * kh), lerp(a[2], b[2], ease.io(kh))]; c.beak.show('open'); }
      }
      c.group.position.set(...p); c.group.rotation.set(0, 0, 0);
    });
    // the swallows: parents round the nest (R01, R03), circling then south (R04), the seed (R05)
    if (inS(S3, S4) || inS(S1, S2)) { for (let i = 0; i < 2; i++) { const p = swallowPath(t, [nestH[0] - 1.5, 0, nestH[2] + 3], 3.2, nestH[1] + 1.4, 0.9, i * 3.1); placeSwallow(SW[i], p, -t * 0.9 - i * 3.1, 50 * Math.sin(t * 16 + i)); } }
    if (inS(S4, S5)) {
      const tGo = at('R04_autumn:2', 0, 3.6);
      for (let i = 0; i < 4; i++) {
        let p = swallowPath(t, [HH.x, 0, HH.z - 1.5], 4.2, HH.plinth + HH.wallH + HH.roofH + 1.4, 1.1, i * 1.57), yaw = -t * 1.1 - i * 1.57;
        if (t > tGo) { const k = clamp((t - tGo - i * 0.25) / 3.5); p = [p[0] + 30 * ease.in(k), p[1] + 6 * k, p[2] - 18 * ease.in(k)]; yaw = lerpAngle(yaw, rad(120), clamp(k * 3)); }
        placeSwallow(SW[i], p, yaw, 55 * Math.sin(t * 15 + i * 1.3));
      }
    }
    props.seed.visible = false;
    if (inS(S5, S6)) {
      const tIn5 = L('R05_spring:2').t0, k = clamp((t - tIn5) / (tSeed - tIn5));
      const hp = cast.heung.handPoint(1);
      const p0 = [HH.x - 14, 7, 6], p1 = [hp.x, hp.y + 1.6, hp.z + 0.4];
      if (t < tSeed + 3) { const p = k < 1 ? mix3(p0, p1, ease.out(k)) : [p1[0] + 12 * ease.in(clamp((t - tSeed) / 3)), p1[1] + 5 * clamp((t - tSeed) / 3), p1[2] - 6 * clamp((t - tSeed) / 3)]; placeSwallow(SW[0], p, k < 1 ? rad(70) : rad(110), 50 * Math.sin(t * 16)); }
      if (t > tSeed && t < tPlant + 1.8) { const kf = clamp((t - tSeed) / 1.0); props.seed.visible = true; props.seed.position.set(hp.x, lerp(p1[1] - 0.1, hp.y + 0.02, ease.in(kf)), hp.z + 0.05); }
    }
    props.sprout.visible = t > tPlant + 2.2 && t < S6.tIn + 1; props.sprout.position.set(P.plant[0] - 0.4, 0.02, P.plant[2] + 0.5);
    // the vine (R06:1): it runs from the seedling, climbs the wall, spreads over the thatch
    { const v = props.vine, tv = at('R06_gourds:1', 0, 0.6), on = heungUp && t > tv && t < tBuild + 0.6;
      v.group.visible = on;
      if (on) {
        const k1 = ease.io(clamp((t - tv) / 0.6)), k2 = ease.back(clamp((t - tv - 0.6) / 0.9)), k3 = ease.out(clamp((t - tv - 1.6) / 1.2));
        const sp = [P.plant[0] - 0.4, 0.035, P.plant[2] + 0.5], cx = HH.x + HH.w / 2 - 0.45, eaveY = HH.plinth + HH.wallH - 0.04, phi = Math.atan2(HH.roofH, HH.d / 2 + HH.ov);
        v.run.position.set(sp[0], sp[1], sp[2]); v.run.rotation.set(0, 0, 0); v.run.visible = k1 > 0.02;
        v.run.rotation.y = -rad(4) * (1 - k1); v.run.children[0].position.z = 0; v.run.position.y = sp[1] - 0.03 * (1 - k1);
        v.climb.position.set(cx, 0.0, HH.z + 0.46 + 0.06); v.climb.rotation.set(rad(90) * (1 - k2), 0, 0); v.climb.visible = k2 > 0.01;
        v.spread.position.set(cx + 0.3, eaveY + 0.1, HH.z + HH.ov + 0.07); v.spread.rotation.set(-(Math.PI / 2 - phi) - 1.1 * (1 - k3), 0, 0); v.spread.visible = k3 > 0.01;
      } }
    // the gourds: on the roof (R06:2), picked (R06:3), sawn open one by one
    const tGrow = at('R06_gourds:2', 0, 0.6);
    props.gourds.forEach((g, i) => {
      g.group.visible = heungUp && t > tGrow && t < tBuild + 0.6;
      const onRoof = t < t63.t0 - 0.2;
      if (onRoof) { const kr = clamp((t - tGrow - i * 0.6) / 0.9); const dz = 0.95 + 0.2 * (i % 2), phi = Math.atan2(HH.roofH, HH.d / 2 + HH.ov); g.group.position.set(HH.x - 1.8 + i * 1.8, HH.plinth + HH.wallH - 0.04 + Math.tan(phi) * (HH.ov + dz) + 0.03, HH.z - dz); g.group.rotation.set(-rad(90) * (1 - ease.back(kr)), 0, 0); g.open(0); }
      else { g.group.position.set(...G[i]); g.group.rotation.set(0, 0, 0); const to = [tOpen1, tOpen2, tOpen3][i]; g.open(ease.back(clamp((t - to) / 0.6))); }
    });
    const showSaw = t > t63.t0 && t < tOpen3 + 0.6, gi = gIndex(t);
    props.saw.visible = showSaw && heungUp; if (showSaw) { props.saw.position.set(G[gi][0] + 0.4 * sawing(t), 0.95, G[gi][2] + 0.25); props.saw.rotation.set(0, 0, 0); }
    props.rice.group.visible = heungUp && t > tOpen1; props.rice.group.position.set(G[0][0], 0.02, G[0][2] + 0.9); props.rice.pivot.rotation.x = -rad(90) * (1 - ease.back(clamp((t - tOpen1 - 0.2) / 0.7)));
    props.gold.group.visible = heungUp && t > tOpen2; props.gold.group.position.set(G[1][0], 0.02, G[1][2] + 0.9); props.gold.pivot.rotation.x = -rad(90) * (1 - ease.back(clamp((t - tOpen2 - 0.2) / 0.7)));
    props.sacks.forEach((s, i) => { s.visible = (heungUp && t > at('R06_gourds:5', 0, 0.3 + i * 0.5)) || (t > S9.tIn && t < S10.tIn + 1 && i < 2); const k = clamp((t - at('R06_gourds:5', 0, 0.3 + i * 0.5)) / 0.5); s.position.set(t > S9.tIn ? HG.x - 3.2 + i * 0.9 : G[0][0] - 1.0 + i * 0.9, 0.02, t > S9.tIn ? HG.z + 1.6 : G[0][2] + 1.8); s.rotation.x = t > S9.tIn ? 0 : -rad(90) * (1 - ease.back(k)); });
    props.fairies.forEach((f, i) => { const t0 = tOpen3 + 0.4 + i * 0.3, on = t > t0 && t < tBuild + 4.8; f.visible = on; if (!on) return; const k = t - t0, ang = i * 2.1 + k * 1.2, r = Math.min(1, k / 1.2) * (1.2 + i * 0.4), c = t > tBuild ? [HG.x, 0, HG.z + 2.2] : G[2]; f.position.set(c[0] + Math.cos(ang) * r * 1.6, 0.25 * Math.abs(Math.sin(k * 6 + i)) + 0.02, c[2] + 0.6 + Math.sin(ang) * r * 0.6); });
    // Nolbu's: the nest chick, his gourds, the mud, the dokkaebi's gourd
    const nc = props.nolChick; nc.group.visible = t > S7.tIn && t < S8.tIn; nc.beak.show(t > tDropN && t < tFlyN ? 'open' : 'shut'); nc.band.visible = t > tBindN + 0.8;
    { let p = chickHome(1, nestN); if (t > tDropN) { const kf = clamp((t - tDropN) / 0.6), g0 = [nestN[0] + 0.4, 0.02, -0.2]; p = kf < 1 ? [lerp(p[0], g0[0], kf), lerp(p[1], 0.02, ease.in(kf)), lerp(p[2], g0[2], kf)] : g0; }
      if (t > tBindN - 0.2 && t < tFlyN) { const hp = cast.nol.handPoint(0), hq = cast.nol.handPoint(1); p = [(hp.x + hq.x) / 2, (hp.y + hq.y) / 2 - 0.05, (hp.z + hq.z) / 2 + 0.05]; }
      if (t > tFlyN) { const kf = clamp((t - tFlyN) / 2.5); p = [p[0] + 9 * kf, p[1] + 1.2 + 5 * kf, p[2] - 4 * kf]; nc.group.visible = false; if (kf < 1) placeSwallow(SW[2], [nestN[0] + 0.4 + 9 * kf, 1.6 + 5 * kf, -0.2 - 4 * kf], rad(100), 50 * Math.sin(t * 16)); }
      nc.group.position.set(...p); }
    const tNG = at('R08_nolyard:2', 0, 0.4);
    props.nolGourds.forEach((g, i) => { g.group.visible = t > tNG && t < S9.tIn; g.group.position.set(...NG[i]); const kr = clamp((t - tNG - i * 0.4) / 0.8); g.group.rotation.set(-rad(90) * (1 - ease.back(kr)), 0, 0); g.open(ease.back(clamp((t - [tMud, tDok - 0.5, tFall - 0.3][i]) / 0.5))); });
    const sawN = (t > tSaw8 && t < tMud + 0.3) || (t > tSaw3 && t < tFall + 0.3);
    if (sawN) { props.saw.visible = true; const gi2 = t < tSaw3 ? 0 : 2, s = Math.sin(t * 10); props.saw.position.set(NG[gi2][0] - 0.3 + 0.4 * s, 0.95, NG[gi2][2] + 0.25); }
    props.splash.group.visible = t > tMud - 0.05 && t < tMud + 1.6; props.splash.group.position.set(NG[0][0], 0.02, NG[0][2] + 0.1); props.splash.pivot.rotation.x = -rad(90) * (1 - Math.sin(Math.PI * clamp((t - tMud + 0.05) / 1.6)));
    props.mud.group.visible = t > tMud + 0.2 && t < S9.tIn; props.mud.group.position.set(NG[0][0] - 0.3, 0.02, NG[0][2] + 0.8); props.mud.pivot.rotation.x = -rad(78);
    // the rice paddle in the wife's hand (R02); the rice sack Heungbu carries (R09); dinner (R10)
    props.paddle.visible = t > S2.tIn && t < S3.tIn - 1; if (props.paddle.visible) { const hp = cast.nwife.handPoint(1); props.paddle.position.copy(hp); props.paddle.rotation.copy(cast.nwife.arms[1].rotation); }
    props.carrySack.visible = t > t95.t0 + 0.2 && t < S10.tIn; if (props.carrySack.visible) { const hp = cast.heung.handPoint(0), hq = cast.heung.handPoint(1); const placed = t > t95.t0 + 2.6; props.carrySack.position.set(placed ? sackTo[0] + 0.45 : (hp.x + hq.x) / 2, placed ? 0.02 : (hp.y + hq.y) / 2 - 0.35, placed ? sackTo[2] + 0.5 : (hp.z + hq.z) / 2 + 0.15); props.carrySack.rotation.y = rad(-30); }
    props.table.visible = t > t103.t0 + 0.4; props.table.position.set(...TABLE); props.table.rotation.y = 0; if (props.table.visible) { const kt = clamp((t - t103.t0 - 0.4) / 0.6); props.table.rotation.x = -rad(90) * (1 - ease.back(kt)); }
  };

  // ---- the light: autumn goes golden, the dinner goes to dusk ---------------------------------------------------------------------
  const moodAt = (t) => { const g = pulse(t, S4.tIn, S5.tIn + 0.8, 1.6, 1.6), d = clamp((t - t103.t0 + 0.8) / 2.2); return d > 0 ? ['day', 'dusk', d * 0.85] : g > 0 ? ['day', 'golden', g * 0.8] : null; };
  let lastMood = '';

  // ---- one moment ------------------------------------------------------------------------------------------------------------------
  const update = (t) => {
    for (const [n, a] of Object.entries(cast)) {
      const s = stateAt(n, t), sp = D.speaking(t), me = sp && sp.who === n;
      a.group.visible = !s.hide;
      if (s.hide) continue;
      a.group.position.set(s.p[0], s.p[1], s.p[2]); a.group.rotation.y = rad(s.yaw || 0);
      const face = me ? faceOf(sp.seg.direction) : (s.face || 'smile');
      a.setFace(face, me ? sp.open : false);
      const pose = { ...s.pose }; if (me) pose.headPitch = (pose.headPitch || 0) - 2.5 * sp.level;
      a.pose(pose);
    }
    propsAt(t);
    for (const hs of Object.values(world.houses)) if (hs && hs.hinge) hs.hinge.group.visible = hs.hinge.p > 0.015;   // folded into the page: no sliver of eave left on it
    const m = moodAt(t), key = m ? m.join(':') : 'day';
    if (key !== lastMood && H.mixMood) { try { if (m) H.mixMood(m[0], m[1], m[2]); else H.mixMood('day'); } catch (e) { /* before start */ } lastMood = key; }
    // the ground shakes when the house falls
    for (const [te, amp] of QUAKES) { const d = t - te; if (d <= 0 || d > 1.4) continue; for (const h of H.hinges) { const r = Math.hypot(h.x - HN.x, h.z - HN.z); if (r < 22) h.sway += amp * 0.05 * Math.exp(-d * 3.4) * Math.sin(TAU * 4 * d - r * 0.4) / (1 + r * 0.2); } }
  };
  const QUAKES = [[tFall, 1.2], [tFall + 0.5, 0.7]];
  const shake = (t) => { let y = 0; for (const [te, amp] of QUAKES) y += quiver(t, te, 0.09 * amp, 7, 6); y += quiver(t, tMud, 0.03, 8, 8); return y ? [0, y, 0] : null; };

  // ---- the lens ---------------------------------------------------------------------------------------------------------------------
  const headOf = (who, dy = 0) => (t) => { const s = stateAt(who, t); const p = s.p || [0, 0, 0]; const S = cast[who].height; return [p[0], (p[1] || 0) + S * 0.78 + dy, p[2]]; };
  const pair = (a, b, dy = 0) => (t) => { const A = headOf(a, dy)(t), Bp = headOf(b, dy)(t); return mix3(A, Bp, 0.5); };
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const sh = (name, t, o) => ({ name, t, move: 2.0, ...o });
  const on = (who, t, { dist = 8, yaw = 0, pitch = 18, dy = -0.3, band = 0.46, move = 1.8, name = `on ${who}` } = {}) => sh(name, t, { at: headOf(who, dy), focus: headOf(who, 0), dist, yaw, pitch, band, move, drift: { dist: -0.05, yaw: 0.15 } });
  const shots = [
    sh('wide: the village rises', 0, { move: 0, at: [0, 2.2, -1], yaw: 0, pitch: 40, dist: 62, band: 0.5, drift: { dist: -0.2, yaw: 0.1 } }),
    sh('Heungbu and his cottage', at('R01_brothers:2', 0, -0.8), { at: [HH.x + 0.8, 1.8, 1.0], focus: headOf('heung'), yaw: 8, pitch: 26, dist: 17, band: 0.5, drift: { dist: -0.1, yaw: 0.2 } }),
    sh('the cottage, laughter', at('R01_brothers:3', 0, -0.6), { at: [HH.x, 2.4, 0.5], yaw: -6, pitch: 30, dist: 22, band: 0.5 }),
    sh('Nolbu and his big house', at('R01_brothers:4', 0, -0.6), { at: [HN.x - 0.6, 2.6, 0.0], focus: headOf('nol'), yaw: -8, pitch: 26, dist: 22, band: 0.5, drift: { dist: -0.12, yaw: -0.2 } }),
    sh('Nolbu sniffs', at('R01_brothers:4', 0.55), { at: headOf('nol', -0.4), focus: headOf('nol'), yaw: -12, pitch: 16, dist: 9, band: 0.5 }),
    // R02
    sh('to the big house', S2.tIn + 0.2, { at: [HN.x - 3.5, 1.8, 2.0], focus: headOf('heung'), yaw: 4, pitch: 28, dist: 22, band: 0.5, move: 3.0 }),
    sh('at the door', at('R02_nolhouse:2', 0, -0.6), { at: pair('heung', 'nwife', -0.5), focus: pair('heung', 'nwife'), yaw: 6, pitch: 18, dist: 11, band: 0.5 }),
    on('heung', at('R02_nolhouse:2', 's1', -0.5), { dist: 7.5, yaw: 30, name: 'please, some rice' }),
    on('nwife', at('R02_nolhouse:3', 0, -0.2), { dist: 8, yaw: -30, name: 'the wife' }),
    sh('the paddle', at('R02_nolhouse:4', 0, -0.4), { at: pair('heung', 'nwife', -0.5), focus: pair('heung', 'nwife'), yaw: 2, pitch: 16, dist: 9.5, band: 0.55 }),
    on('heung', tEat - 1.2, { dist: 6.5, yaw: 20, name: 'rice on his cheek' }),
    on('heung', at('R02_nolhouse:5', 's1', -0.6), { dist: 7.0, yaw: 26, name: 'it tastes good' }),
    sh('home with empty hands', tWalk2 + 0.4, { at: headOf('heung', -0.6), focus: headOf('heung'), yaw: -4, pitch: 26, dist: 17, band: 0.5, move: 2.4 }),
    // R03
    sh('wide: the cottage', S3.tIn + 0.2, { at: [HH.x + 0.5, 2.0, 1.0], yaw: 4, pitch: 30, dist: 26, band: 0.5, move: 3.2 }),
    sh('the nest under the eaves', at('R03_swallows:2', 0, -0.5), { at: [P.nestH[0] - 0.3, P.nestH[1] - 0.2, P.nestH[2] + 0.3], focus: P.nestH, yaw: 10, pitch: 4, dist: 7, band: 0.5 }),
    sh('the chicks', at('R03_swallows:3', 0, -0.3), { at: [P.nestH[0], P.nestH[1], P.nestH[2] + 0.2], focus: P.nestH, yaw: 6, pitch: 2, dist: 4.6, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } }),
    sh('a chick falls', tFallC - 0.6, { at: [P.nestH[0], 1.3, 0.6], focus: [P.chickGround[0], 0.6, P.chickGround[2]], yaw: 8, pitch: 14, dist: 10, band: 0.6 }),
    sh('he runs', tRun3 - 0.3, { at: mix3(P.heungHome, P.underNest, 0.5).map((v, i) => (i === 1 ? 1.2 : v)), focus: headOf('heung'), yaw: 16, pitch: 20, dist: 12, band: 0.55 }),
    on('heung', at('R03_swallows:6', 0, -0.4), { dist: 6.5, yaw: -20, pitch: 22, dy: -0.5, name: 'oh, that must hurt' }),
    sh('cupped in his hands', tCup - 0.6, { at: headOf('heung', -0.6), focus: headOf('heung', -0.5), yaw: -14, pitch: 26, dist: 5.6, band: 0.55 }),
    sh('it is well', tWell - 0.6, { at: [P.nestH[0] - 0.6, 1.6, 1.2], focus: headOf('heung'), yaw: 6, pitch: 16, dist: 10, band: 0.55 }),
    // R04
    sh('autumn: the roof and the swallows', S4.tIn + 0.2, { at: [HH.x, 3.6, 0], yaw: -6, pitch: 22, dist: 26, band: 0.5, move: 3.0, drift: { dist: -0.1, yaw: -0.3 } }),
    sh('round the roof', at('R04_autumn:2', 0, -0.4), { at: [HH.x + 2, 4.0, 0], yaw: 4, pitch: 18, dist: 22, band: 0.5, drift: { dist: 0.1, yaw: 0.3 } }),
    on('heung', at('R04_autumn:3', 0, -0.5), { dist: 8.5, yaw: -10, pitch: 10, name: 'goodbye, see you next year' }),
    sh('he waves', at('R04_autumn:3', 's1', 0.2), { at: [HH.x + 3, 2.6, 2.0], focus: headOf('heung'), yaw: -20, pitch: 12, dist: 14, band: 0.5 }),
    // R05
    sh('spring in the yard', S5.tIn + 0.2, { at: [HH.x + 1, 2.0, 1.5], yaw: 6, pitch: 30, dist: 24, band: 0.5, move: 3.0 }),
    sh('the swallow returns', at('R05_spring:2', 0, -0.3), { at: headOf('heung', 0.6), focus: headOf('heung'), yaw: -16, pitch: 14, dist: 12, band: 0.55 }),
    sh('the seed in his palm', tSeed + 0.3, { at: headOf('heung', -0.5), focus: headOf('heung', -0.4), yaw: 18, pitch: 22, dist: 6, band: 0.55 }),
    sh('he plants it', tPlant + 0.6, { at: [P.plant[0] - 0.4, 0.9, P.plant[2] + 0.4], focus: headOf('heung', -0.4), yaw: 20, pitch: 26, dist: 9, band: 0.55 }),
    // R06
    sh('the vine and the gourds', S6.tIn + 0.2, { at: [HH.x, 3.2, 0], yaw: 4, pitch: 22, dist: 20, band: 0.5, move: 3.0 }),
    sh('three gourds', at('R06_gourds:2', 0, 0.2), { at: [HH.x, 3.4, -0.4], yaw: 0, pitch: 16, dist: 13, band: 0.55 }),
    sh('the saw', t63.t0 - 0.2, { at: [G[0][0], 1.1, G[0][2]], focus: pair('heung', 'hwife'), yaw: 6, pitch: 22, dist: 11, band: 0.55 }),
    sh('rice!', tOpen1 - 0.2, { at: [G[0][0], 0.9, G[0][2] + 0.6], yaw: 0, pitch: 24, dist: 9, band: 0.6 }),
    sh('treasure', tOpen2 - 1.2, { at: [G[1][0], 1.0, G[1][2] + 0.5], focus: [G[1][0], 0.6, G[1][2] + 0.6], yaw: -6, pitch: 22, dist: 9.5, band: 0.6 }),
    sh('the fairies', tOpen3 - 1.0, { at: [G[2][0], 1.0, G[2][2] + 0.5], yaw: 8, pitch: 22, dist: 10, band: 0.6 }),
    sh('a new house', tBuild - 0.4, { at: [HG.x, 2.4, 1.0], yaw: 0, pitch: 26, dist: 26, band: 0.5, move: 2.6, drift: { dist: -0.25, yaw: 0.2 } }),
    // R07
    sh("Nolbu's eaves", S7.tIn + 0.2, { at: [HN.x - 1.8, 2.6, 0.0], yaw: -4, pitch: 22, dist: 20, band: 0.5, move: 3.4 }),
    on('nol', at('R07_nolbu:2', 's1', -0.6), { dist: 8, yaw: -18, name: 'I will be rich too' }),
    on('nwife', at('R07_nolbu:3', 0, -0.4), { dist: 8, yaw: -24, name: 'find a swallow first' }),
    sh('he shakes the nest', tShake - 0.6, { at: [P.nestN[0] + 0.5, 2.5, -0.6], focus: [P.nestN[0], 2.4, P.nestN[2]], yaw: 18, pitch: 10, dist: 10, band: 0.6 }),
    on('nol', at('R07_nolbu:5', 's1', -0.5), { dist: 7.5, yaw: -26, pitch: 20, dy: -0.5, name: 'now bring me a seed' }),
    sh('the swallow flies off', tFlyN - 0.3, { at: [HN.x, 3.0, -0.5], yaw: -6, pitch: 16, dist: 18, band: 0.5 }),
    // R08
    sh("Nolbu's yard", S8.tIn + 0.2, { at: [HN.x, 1.8, 2.4], yaw: 0, pitch: 28, dist: 22, band: 0.5, move: 3.0 }),
    on('nol', at('R08_nolyard:3', 0, -0.5), { dist: 8.5, yaw: 26, name: 'treasure, come out' }),
    sh('the saw goes', tSaw8 - 0.3, { at: [NG[0][0] - 0.4, 1.1, NG[0][2]], focus: headOf('nol'), yaw: 10, pitch: 20, dist: 10, band: 0.55 }),
    sh('mud!', tMud - 0.5, { at: [NG[0][0] - 0.4, 1.0, NG[0][2] + 0.3], focus: headOf('nol'), yaw: 4, pitch: 18, dist: 9, band: 0.6 }),
    sh('a dokkaebi', tDok - 0.8, { at: [NG[1][0] - 0.6, 1.5, NG[1][2]], focus: [NG[1][0], 1.7, NG[1][2]], yaw: 6, pitch: 12, dist: 10, band: 0.6 }),
    on('dok', at('R08_nolyard:5', 's1', -0.5), { dist: 8.5, yaw: -10, pitch: 10, dy: -0.4, name: 'you greedy fellow' }),
    sh('the third gourd', tSaw3 - 1.2, { at: [HN.x, 1.8, 2.6], focus: headOf('nol'), yaw: -4, pitch: 24, dist: 15, band: 0.55 }),
    sh('the house falls', tFall - 0.8, { at: [HN.x, 2.0, 0.5], yaw: 0, pitch: 28, dist: 26, band: 0.5 }),
    // R09
    sh('the new tiled house', S9.tIn + 0.2, { at: [HG.x + 1.4, 2.2, 1.5], yaw: 6, pitch: 26, dist: 24, band: 0.5, move: 3.4 }),
    sh('he comes muddy', at('R09_sorry:1', 0, 0.6), { at: headOf('nol', -0.5), focus: headOf('nol'), yaw: -14, pitch: 18, dist: 11, band: 0.55, move: 2.2 }),
    sh('he looks at his toes', at('R09_sorry:2', 0, -0.3), { at: pair('heung', 'nol', -0.5), focus: headOf('nol'), yaw: -6, pitch: 16, dist: 9.5, band: 0.55 }),
    on('nol', at('R09_sorry:3', 's1', -0.5), { dist: 7.0, yaw: -28, pitch: 18, dy: -0.6, name: 'I was wrong' }),
    on('heung', at('R09_sorry:4', 's1', -0.5), { dist: 7.0, yaw: 26, pitch: 16, name: 'let us live together' }),
    sh('the rice sack', t95.t0 + 0.2, { at: pair('heung', 'nol', -0.6), focus: pair('heung', 'nol'), yaw: 4, pitch: 18, dist: 11, band: 0.55 }),
    sh('tears', t96.t0 - 0.2, { at: headOf('nol', -0.3), focus: headOf('nol'), yaw: -20, pitch: 12, dist: 6.5, band: 0.55 }),
    // R10
    sh('one family', S10.tIn + 0.2, { at: [HG.x + 1.4, 1.5, 3.2], yaw: 4, pitch: 20, dist: 15, band: 0.55, move: 2.6 }),
    sh('hand in hand', at('R10_end:2', 0, -0.4), { at: pair('heung', 'nol', -0.5), focus: pair('heung', 'nol'), yaw: 0, pitch: 14, dist: 8.5, band: 0.55 }),
    sh('dinner at dusk', at('R10_end:3', 0, 0.2), { at: [TABLE[0], 1.0, TABLE[2] - 0.2], yaw: -6, pitch: 30, dist: 13, band: 0.6, move: 2.6 }),
    sh('wide: the village at dusk', at('R10_end:3', 1, -0.5), { at: [-4, 2.2, 0], yaw: -4, pitch: 34, dist: 46, band: 0.5, move: 4.0, drift: { dist: 0.3, yaw: -0.1 } }),
  ];

  // ---- the sound -----------------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -4, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, t103.t0, { gain_db: -6, fadeIn: 2.0, fadeOut: 3.0 });
  D.loop('music.home', 0.4, S3.tIn + 0.4, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.home', S4.tIn + 0.4, S6.tIn + 0.6, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', S6.tIn + 1.0, S7.tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 1.6 });
  D.loop('music.wolf', S7.tIn + 1.0, S9.tIn + 0.4, { gain_db: -7, fadeIn: 1.8, fadeOut: 2.0 });
  D.loop('music.home', S9.tIn + 1.0, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.2, 4); flaps(tBuild, 3, 'paper.fold_down'); flaps(tBuild + 1.1, 4); flaps(tFall, 3, 'paper.fold_down', 0);
  for (const [tt, n] of [[t21.t0 - 0.6, 7], [tWalk2, 9], [S3.tIn + 0.6, 6], [tPlant, 3], [S9.tFirst - 0.6, 8]]) for (let k = 0; k < n; k++) D.sound('foot.pig.grass', tt + 0.2 + k * 0.48, { gain_db: -5 });
  D.sound('sm.scurry', tRun3 + 0.1, { gain_db: -2 });
  D.sound('wc.bubble', at('R02_nolhouse:2', 0, 1.6), { gain_db: -6, rate: 0.7 }); D.sound('wc.bubble', at('R02_nolhouse:2', 0, 2.3), { gain_db: -7, rate: 0.6 });   // the tummy
  D.sound('paper.pat', tSwing + 0.1, { gain_db: 0 });
  for (const tt of [at('R03_swallows:3', 0, 1.0), at('R03_swallows:3', 0, 3.2), S1.tFirst + 1.0, at('R05_spring:2', 0, 1.0), tWell + 0.5, at('R07_nolbu:4', 0, 3.2)]) D.sound('spk.bird_finch', tt, { gain_db: -4 });
  D.sound('spk.bird_robin', at('R04_autumn:2', 0, 1.0), { gain_db: -5 });
  D.sound('tn.squeak', tFallC + 0.1, { gain_db: -3 }); D.sound('paper.pat', tFallC + 0.55, { gain_db: -2 }); D.sound('tn.squeak', tDropN + 0.1, { gain_db: -3 });
  D.sound('ui.pop', tSeed + 0.9, { gain_db: -4 });
  for (let i = 0; i < 3; i++) D.sound('ui.pop', at('R06_gourds:2', 0, 0.6 + i * 0.6), { gain_db: -3 });
  for (const [a, b] of [...sawTimes, [tSaw8, tMud], [tSaw3, tFall]]) for (let tt = a + 0.2; tt < b - 0.2; tt += 0.7) D.sound('rp.slide', tt, { gain_db: -6, rate: 1.4 });
  D.sound('wg.pop', tOpen1, { gain_db: 0 }); D.sound('sm.paper_rustle', tOpen1 + 0.3, { gain_db: -1 });
  D.sound('wg.pop', tOpen2, { gain_db: 0 }); D.sound('wc.boing', tOpen2 + 0.3, { gain_db: -6 });
  D.sound('wg.pop', tOpen3, { gain_db: 0 }); for (let i = 0; i < 3; i++) D.sound('ui.pop', tOpen3 + 0.4 + i * 0.3, { gain_db: -4 });
  D.sound('wg.pop', tMud, { gain_db: 1 }); D.sound('wc.bubble', tMud + 0.1, { gain_db: 0 }); D.sound('wc.bubble', tMud + 0.5, { gain_db: -2 });
  D.sound('wg.pop', tDok - 0.5, { gain_db: 0 }); D.sound('wc.boing', tDok - 0.2, { gain_db: -2 }); D.sound('wc.boing', tDokGo + 0.1, { gain_db: -5, rate: 0.8 });
  D.sound('wg.pop', tFall - 0.3, { gain_db: -1 }); D.sound('wolf.flop', tFall, { gain_db: 2 }); D.sound('house.brick_hold', tFall + 0.15, { gain_db: 0 }); D.sound('build.brick', tFall + 0.45, { gain_db: 1 }); D.sound('build.brick', tFall + 0.8, { gain_db: -2 });
  D.sound('sm.paper_rustle', t95.t0 + 0.4, { gain_db: -2 });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', at('R06_gourds:4', 0.5, k * 0.45), { gain_db: -8 });
  D.sound('tn.rustle', at('R06_gourds:1', 0, 0.7), { gain_db: -4 }); D.sound('paper.flap_up', at('R06_gourds:1', 0, 1.3), { gain_db: -6 }); D.sound('tn.rustle', at('R06_gourds:1', 0, 2.2), { gain_db: -5 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => [[0, 0.38, 0.1], [-0.22, 0.45, 0.1], [0.22, 0.45, 0.1], [0, 0.18, 0.12]].map((p) => { const v = cast[who].headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
  return { update, shots, base, shake, speakerPoint, stateAt, spots: P };
}
