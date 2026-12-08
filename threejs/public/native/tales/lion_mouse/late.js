// 사자와 생쥐 / staging, R06-R08 (the second half): the night falls and the net springs over the lion; the mouse
// hears him from her grass, runs to the net, climbs it and gnaws the lashings through one by one; the net falls open;
// at sunrise he takes her on his back and they run two laps round the clearing. Pure functions of the tale time, like
// staging.js (which calls stageLate and merges its keys into the same tracks, shots and sounds).
//
//   R06 밤 숲     night light; the grass folds; the forest edge and the moonflowers rise; the net lies flat round him and
//                springs shut ("앗"); he struggles, slumps, roars twice; the grass rises round the mouse ("쫑긋!"), folds
//                as she runs to him; "사자님, 제가 도와 드릴게요!"
//   R07 사각사각   up the net; four lashings, back to front, each cut on its "툭"; she jumps clear; the net opens; joy;
//                his thanks and hers at the far paw (R03's talking place)
//   R08 아침 초원  dawn light; the night set folds, the morning flowers rise; onto his back; "꽉 잡아!"; two laps round the
//                clearing at a gallop (each bound a hop, the front legs pumping), the mouse holding on; they rest
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;
const wrap = (a) => ((a + 540) % 360) - 180;

// the night and the dawn as light (H.mixMood objects): a pale-blue moon from the front right (from the left, as the day's
// key, the acacia's crown would shade the net and the mouse on it), navy far away; a low warm sun from the right at dawn
export const NIGHT = { key: '#c4d2f4', ki: 2.1, dir: [0.35, 0.78, 0.68], fill: '#8094cc', fi: 0.95, sky: '#5468b0', skyG: '#2c3048', si: 0.95, leak: '#2c3c8c', wrap: 0.4,
  post: { tint: [0.97, 0.99, 1.05], saturation: 1.06, haze: '#1c2752', hazeStart: 24, hazeEnd: 85, hazeAmount: 0.62, vignette: 0.14, vignetteColor: '#0a0c24', shadowTint: '#141c48', shadowLift: 0.04 } };
export const DAWN = { key: '#ffc694', ki: 3.0, dir: [0.82, 0.46, 0.4], fill: '#d6c2d8', fi: 0.86, sky: '#ffe0c8', skyG: '#8c7468', si: 0.46, leak: '#9c5c46',
  post: { tint: [1.035, 0.985, 0.97], haze: '#f0caa6' } };

export function stageLate(X) {
  const { D, H, stage, lion, mouse, world, life, at, L, Y0, PAW_N, LOOK, TALK, YAW_TALK, HEAD_A, F, lane, hop, hopPose, walkOn, stg, up, mix3 } = X;
  const R6 = L('R06_night'), R7 = L('R07_gnaw'), R8 = L('R08_morning');
  const t6 = (k) => L(`R06_night:${k}`), t7 = (k) => L(`R07_gnaw:${k}`), t8 = (k) => L(`R08_morning:${k}`);
  const net = world.net, NETY = net.root.position.y;
  const HOME = { x: lion.group.position.x, y: lion.group.position.y, z: lion.group.position.z, yaw: lion.group.rotation.y };
  const _v = new THREE.Vector3();
  const W3 = (x, y, z) => { _v.set(x, y, z).applyAxisAngle(_v.clone().set(0, 1, 0), HOME.yaw); return [HOME.x + _v.x, HOME.y + _v.y, HOME.z + _v.z]; };   // lion-local -> world, at his resting place
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));

  // ---- the times the action lands on ------------------------------------------------------------------------------------
  const tNight = R6.tIn, tSpring = at('R06_night:1', 0.5), tStr0 = t6(3).t0 - 0.1, tStr1 = t6(3).t1 + 0.3;
  const ROARS = [at('R06_night:5', 0, 0.12), at('R06_night:5', 0, 1.0)];       // 어흥, 어흥
  const tHear = at('R06_night:6', 0, 0.15);
  const CUTS = [at('R07_gnaw:2', 0.92), at('R07_gnaw:3', 0.66), at('R07_gnaw:3', 0.8), at('R07_gnaw:4', 0.27)];   // lashings 3, 2, 1, 0 (back to front)
  const ORDER = [3, 2, 1, 0];
  const tOpen = at('R07_gnaw:4', 0.42), tFree = t7(5).t0;
  const tDawn = R8.tIn, tRun0 = t8(3).t0 - 0.15, tRun1 = at('R08_morning:5', 1, 0.5);

  // ---- the sets ------------------------------------------------------------------------------------------------------------
  stage.wave('grass', tNight + 0.3, false);
  stage.wave('night_net', tNight + 1.3, true);
  stage.wave('grass', at('R06_night:6', 0, -1.5), true);
  stage.wave('grass', at('R06_night:7', 0, 0.25), false);
  stage.wave('night_net', tDawn + 0.4, false);
  stage.wave('morning', tDawn + 1.6, true);
  const NETP = (t) => {
    if (t < tSpring) return 0;
    if (t < tOpen) { const d = t - tSpring; return d < 0.42 ? ease.out(d / 0.42) : 1 - 0.06 * Math.exp(-5 * (d - 0.42)) * Math.abs(Math.sin(10 * (d - 0.42))); }
    return 1 - ease.io(clamp((t - tOpen) / 1.9));
  };

  // ---- the light -------------------------------------------------------------------------------------------------------------
  const light = (t) => {
    if (t < tNight) return;
    if (t < tDawn) { const k = ease.io(clamp((t - tNight) / 3.4)); H.mixMood('day', NIGHT, k); life.setNight(k); return; }
    const tDay = t8(2).t0;
    if (t < tDay) { const k = ease.io(clamp((t - tDawn) / 3.6)); H.mixMood(NIGHT, DAWN, k); life.setNight(1 - k); return; }
    H.mixMood(DAWN, 'day', ease.io(clamp((t - tDay) / 9))); life.setNight(0);
  };

  // ---- the run: two laps of an ellipse round the clearing, clockwise seen from above (his near side to the lens on the
  // near arc), from the point where his heading at rest meets it, and he lies down where he set out --------------------------
  const RC = [1.3, 0.9], RX = 4.4, RZ = 3.6, home = deg(HOME.yaw);
  const PHI0 = (() => { const d = [Math.sin(HOME.yaw), Math.cos(HOME.yaw)]; return Math.atan2(d[0] * RZ, -d[1] * RX); })();   // where the ellipse's clockwise heading = his heading
  const ell = (phi) => [RC[0] + RX * Math.cos(phi), RC[1] + RZ * Math.sin(phi)];
  const ellYaw = (phi) => Math.atan2(RX * Math.sin(phi), -RZ * Math.cos(phi));
  // the angle round the ring at t: two laps, keyed so that while she shouts "신난다!" he is side on to the lens on the near
  // arc (a little slower there), with a cubic (Hermite) ease through the keys so the gallop never jerks
  const tSh0 = t8(4).segs[1].t0, tSh1 = t8(4).segs[1].t1, PHI1 = PHI0 - 4 * Math.PI;
  const KEYS = [[tRun0, PHI0, 0], [tSh0, rad(122) - TAU, -rad(30)], [tSh1, rad(38) - TAU, -rad(26)], [tRun1, PHI1, 0]];
  const phiAt = (t) => {
    if (t <= KEYS[0][0]) return PHI0; if (t >= KEYS[3][0]) return PHI1;
    let i = 0; while (t > KEYS[i + 1][0]) i++;
    const [t0, p0, m0] = KEYS[i], [t1, p1, m1] = KEYS[i + 1], h = t1 - t0, u = (t - t0) / h, u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * h * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * h * m1;
  };
  const START = ell(PHI0);
  /** The lion's place at t: { x, z, yaw (rad), bound 0..1 (height share), s (strides) } */
  const lionPath = (t) => {
    if (t < tRun0) return { x: HOME.x, z: HOME.z, yaw: HOME.yaw, bound: 0, s: 0, run: 0 };
    const phi = phiAt(t), p = ell(phi), dist = (PHI0 - phi) / TAU * 25.3;
    const k0 = ease.io(clamp((t - tRun0) / 1.3));                       // he leaps from his bed into the ring
    const x = lerp(HOME.x, p[0], k0), z = lerp(HOME.z, p[1], k0), yaw = lerpAngle(HOME.yaw, ellYaw(phi), k0);
    const s = dist / 2.4, run = t < tRun1 ? Math.min(1, (t - tRun0) / 0.4, (tRun1 - t) / 0.6) : 0;
    return { x, z, yaw, bound: run * Math.abs(Math.sin(Math.PI * s)), s, run };
  };
  const BACK = [0, 3.54, 1.6];                                           // where she rides: on his back behind the mane (lion frame)
  const riderAt = (t) => { const P = lionPath(t), c = Math.cos(P.yaw), s = Math.sin(P.yaw), y = HOME.y + 0.55 * P.bound; return { p: [P.x + BACK[0] * c + BACK[2] * s, y + BACK[1], P.z - BACK[0] * s + BACK[2] * c], yaw: deg(P.yaw), P }; };

  // ---- the lion ------------------------------------------------------------------------------------------------------------
  const FACE = steps([[tNight, 'kind'], [tNight + 1.2, 'look'], [tSpring + 0.05, 'sad'], [tStr0 + 0.2, 'strain'], [tStr1, 'sad'], [ROARS[0] - 0.12, 'roar'], [ROARS[0] + 0.7, 'sad'], [ROARS[1] - 0.12, 'roar'], [ROARS[1] + 0.8, 'sad'],
    [at('R06_night:8', 0, -0.4), 'look'], [CUTS[0] + 0.2, 'sad'], [CUTS[3] + 0.3, 'look'], [tFree, 'laugh'], [t7(6).t0, 'kind'],
    [tDawn, 'sleep'], [at('R08_morning:1', 0.55), 'waking'], [at('R08_morning:1', 0.85), 'look'], [t8(2).t0, 'cheer'], [tRun0, 'laugh'], [at('R08_morning:5', 1, 0.3), 'cheer']]);
  const lookAt = (p) => { const yw = wrap(yawTo(HEAD_A, p) - (home - 32)); return clamp(yw, -62, 40); };
  const YAW_LOOK = lookAt(LOOK);
  const HY = track([[tNight, -16], [tNight + 1.6, 12], [tSpring, 12], [tSpring + 0.5, -4], [t6(4).t0, 2], [tHear, 2], [t6(7).t0 + 1.0, 2], [t6(7).t1, YAW_LOOK], [CUTS[0] - 2.5, YAW_LOOK], [CUTS[0], -18], [tOpen + 0.6, -14], [tFree + 0.6, 6], [t7(6).t0 + 0.4, 22], [tDawn, 22], [tDawn + 0.8, 4]], 'io2');
  const HP = track([[tNight, 7], [tNight + 1.6, 8], [tSpring, 8], [tSpring + 0.3, -6], [t6(2).t0, 12], [t6(4).t0 + 0.8, 22], [tHear, 18], [t6(7).t1, 24], [CUTS[0] - 2.5, 24], [CUTS[0], 18], [tOpen + 0.6, 12], [tFree + 0.3, -10], [tFree + 2.0, 8], [t7(6).t0 + 0.4, 14],
    [tDawn, 14], [tDawn + 0.8, 0], [at('R08_morning:1', 0.85), 0], [at('R08_morning:1', 1, 0.5), 8], [t8(2).t0 + 1.0, 4]], 'io2');
  const SLP = track([[tNight, 0], [t6(4).t0, 0], [t6(4).t0 + 1.0, 0.22], [ROARS[0] - 0.4, 0.22], [ROARS[0] - 0.1, 0], [ROARS[1] + 1.2, 0], [ROARS[1] + 2.0, 0.18], [t6(8).t0 - 0.5, 0.18], [t6(8).t0, 0],
    [tDawn, 0], [tDawn + 1.2, 1], [at('R08_morning:1', 0.55), 1], [at('R08_morning:1', 0.95), 0]], 'io2');
  const lionLate = (t) => {
    const sp = D.speaking(t), speaks = sp && sp.who === 'lion', P = lionPath(t), asleep = SLP(t) > 0.99;
    let face = FACE(t), open = speaks ? sp.open : false;
    if (face === 'roar') open = true;
    const laughing = t >= at('R08_morning:5', 0, 0.2) && t < at('R08_morning:5', 1, 0.2), lph = t * 3.4;
    if (laughing) open = (lph % 1) < 0.55;
    const str = pulse(t, tStr0, tStr1, 0.3, 0.4), roar = ROARS.reduce((a, r) => a + pulse(t, r - 0.18, r + 0.85, 0.2, 0.35), 0);
    const joy = pulse(t, tFree - 0.1, tFree + 2.6, 0.3, 0.6);
    let headYaw = HY(t), headPitch = HP(t) - 24 * roar + (speaks ? 2.2 * sp.level : 0), legN = 0, legF = 0, tail = 5 * Math.sin(t * 0.9), lift = 0;
    if (P.run > 0 || (t >= tRun0 && t < tRun1 + 1)) {                       // the gallop: the head to the lens, the legs pumping
      const rel = clamp(wrap(0 - deg(P.yaw)), -60, 60);
      headYaw = lerp(headYaw, rel + 32, clamp((t - tRun0) / 0.8) * (1 - clamp((t - tRun1) / 1.0)));
      const ph = Math.PI * P.s;
      legN = P.run * (34 * Math.max(0, Math.sin(ph)) + 6); legF = P.run * (34 * Math.max(0, Math.sin(ph + 1.2)) + 6);
      tail = 18 * P.run + 10 * Math.sin(t * 7); headPitch += P.run * (-6 + 4 * Math.cos(ph));
    }
    legN += str * 22 * Math.max(0, Math.sin(t * 8)); legF += str * 22 * Math.max(0, Math.sin(t * 8 + 2));
    lift += str * 0.07 * Math.abs(Math.sin(t * 9));
    const gale = P.run, flick = quiver(t, tSpring + 0.05, 18, 2.4, 2.6) + str * 16 * Math.sin(t * 11);
    return { face, open, pose: {
      sleep: SLP(t), headYaw, headPitch, headRoll: str * 9 * Math.sin(t * 13) + joy * 6 * Math.sin(t * 9) + (asleep ? 0 : 1.2 * Math.sin(t * 0.7)),
      breath: asleep ? Math.cos(TAU * t / 3.4) : 0.6 * Math.sin(TAU * t / 3.1), lift, legNear: legN, legFar: legF, tail: tail + flick, tailCurl: asleep ? 0 : 4 * Math.sin(t * 1.3),
      ear: quiver(t, tSpring, 22, 5, 5) + quiver(t, CUTS[3], 16, 5, 5) + 10 * gale,
      flutter: (q) => (1.1 + 7 * gale + 5 * joy) * Math.sin(t * (1.7 + 4 * gale + 3 * joy) + q.i * 1.9 + (q.tag === 'b' ? 0.9 : 0)) + (q.tag === 'f' ? 0 : 6 * gale),
    } };
  };

  // ---- placing the lion, the net, the light: once a step, before the mouse ------------------------------------------------------
  const place = (t, pose) => {
    const P = lionPath(t);
    lion.group.position.set(P.x, HOME.y + 0.55 * P.bound, P.z); lion.group.rotation.set(0, P.yaw, 0);
    net.root.visible = t >= tNight + 1.3;
    net.set(NETP(t));
    for (let i = 0; i < 4; i++) net.cut(ORDER[i], t >= CUTS[i]);
    net.root.position.y = NETY + (pose ? pose.lift || 0 : 0);
    light(t);
  };

  // ---- the mouse ---------------------------------------------------------------------------------------------------------------
  const NF = LOOK;                                                    // before the net: beside his near paw (R02's look-out)
  const YAW_NF = yawTo(NF, HEAD_A);
  const HOMEG = lane(0.31);
  // R06: home in her grass; "쫑긋!"; she runs to him
  stg(tNight, (t) => {
    const ear = t > tHear ? 1 : 0, turn = ease.io(clamp((t - tHear - 0.4) / 0.8)), k = pulse(t, tHear, tHear + 0.5, 0.08, 0.3);
    return { p: [HOMEG[0], HOMEG[1] + 0.12 * k, HOMEG[2]], yaw: lerp(72, 118, turn), face: ear ? 'startled' : 'happy',
      pose: { ear: ear ? 16 : 0, tailUp: 24 * ear, armL: [30 * ear, -10], armR: [30 * ear, -10], headYaw: lerp(-40, -20, turn), headPitch: -10 * ear, lean: -4 * ear, tail: 8 * Math.sin(t * 2.5) } };
  });
  const RUN = [HOMEG, lane(0.42), lane(0.55), lane(0.7), lane(0.84), [PAW_N[0] - 0.2, Y0, PAW_N[2] + 1.55], NF];
  const runLen = [0]; for (let i = 1; i < RUN.length; i++) runLen.push(runLen[i - 1] + Math.hypot(RUN[i][0] - RUN[i - 1][0], RUN[i][2] - RUN[i - 1][2]));
  const runAt = (d) => { let i = 1; while (i < RUN.length - 1 && runLen[i] < d) i++; const k = clamp((d - runLen[i - 1]) / (runLen[i] - runLen[i - 1])); return { p: mix3(RUN[i - 1], RUN[i], k), dir: Math.atan2(RUN[i][0] - RUN[i - 1][0], RUN[i][2] - RUN[i - 1][2]) }; };
  const tGo = at('R06_night:7', 0, 0.1), tAt = at('R06_night:7', 1, 0.15), total = runLen[runLen.length - 1];
  stg(tGo, (t) => {
    const k = clamp((t - tGo) / (tAt - tGo)), e = ease.io(k), d = e * total, a = runAt(d), b = runAt(Math.min(total, d + 0.5)), s = d / 0.3, mv = k < 1 ? 1 : 0, stop = ease.io(clamp((t - tAt) / 0.6));
    return { p: [a.p[0], a.p[1] + mv * 0.05 * Math.abs(Math.sin(Math.PI * s)), a.p[2]], yaw: deg(lerpAngle(lerpAngle(a.dir, b.dir, 0.5), rad(YAW_NF), stop)), face: mv ? 'run' : 'brave', open: false,
      pose: { lean: 20 * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 50 * Math.sin(Math.PI * s), 0], armR: [-mv * 50 * Math.sin(Math.PI * s), 0], tail: 26 * Math.sin(t * 19) * mv, tailUp: 22 * mv, ear: -10 * mv, headYaw: -30 * mv - 20 * stop, headPitch: -6 * mv - 22 * stop } };
  });
  // "사자님, 제가 도와 드릴게요!": brave, a fist up
  stg(tAt + 0.6, (t) => {
    const sp = D.speaking(t), me = sp && sp.who === 'mouse' ? sp : null, fist = pulse(t, t6(8).t0 + 0.2, t6(8).t1 + 0.4, 0.3, 0.4);
    return { p: NF, yaw: lerp(YAW_NF, 104, ease.io(clamp((t - tAt - 0.6) / 0.6))), face: 'brave', pose: { lean: -6 - (me ? 2 * me.level : 0), armR: [100 * fist + 10, 28 * fist], armL: [14, 2], headYaw: -46, headPitch: -20 + (me ? -3 * me.level : 0), ear: 6, tail: 10 * Math.sin(t * 3) } };
  });
  // R07: back along the net to its last lashing; up onto it; gnaw each lashing and move on; jump clear
  const CLING = (i) => { const z = net.bands[i] - 0.45, q = net.nearPoint(0.78, z, 0.4); return W3(q[0], q[1], q[2]); };
  const GROUND = (i) => W3(-net.ground - 0.75, 0, net.bands[i] - 0.42).map((v, k) => (k === 1 ? Y0 : v));
  const YAW_NET = home + 38;                                          // on the net: side on to the lens, her snout to the lashing ahead
  const tWalk = t7(1).t0 - 0.2, tUp = at('R07_gnaw:1', 0, 2.7);
  stg(tWalk, walkOn(NF, GROUND(3), tWalk, tUp - 0.15, { stepLen: 0.3, face: 'brave', head: { headYaw: -30 } }));
  stg(tUp, (t) => { const h = hop(GROUND(3), CLING(3), tUp, tUp + 0.6, 0.45, t); return { p: h.p, yaw: lerp(yawTo(NF, GROUND(3)), YAW_NET, clamp((t - tUp) / 0.5)), face: 'brave', pose: hopPose(h, { armL: [150, 8], armR: [150, 8] }) }; });
  const cling = (i, t0, t1) => (t) => {                               // clinging beside lashing i, gnawing it until t1
    const g = t < t1 - 0.05 ? 1 : 0, chew = g * Math.sin(t * 26);
    return { p: CLING(i), yaw: YAW_NET, face: g ? 'brave' : 'joy', open: g ? chew > 0 : false,
      pose: { armL: [120, 20], armR: [120, 20], tuck: 1, headYaw: g ? 18 : -40, headPitch: -6 + 4 * chew, headRoll: 6 * chew, ear: -6, tail: 14 * Math.sin(t * 5), lean: 4 } };
  };
  const hopAlong = (i, j, t0, t1) => (t) => { const h = hop(CLING(i), CLING(j), t0, t1, 0.32, t); return { p: h.p, yaw: YAW_NET, face: 'brave', pose: hopPose(h, { armL: [150, 8], armR: [150, 8], headYaw: -40 }) }; };
  stg(tUp + 0.6, cling(3, tUp + 0.6, CUTS[0]));
  stg(CUTS[0] + 0.35, hopAlong(3, 2, CUTS[0] + 0.35, CUTS[0] + 1.1));
  stg(CUTS[0] + 1.1, cling(2, CUTS[0] + 1.1, CUTS[1]));
  stg(CUTS[1] + 0.05, hopAlong(2, 1, CUTS[1] + 0.05, CUTS[1] + 0.5));
  stg(CUTS[1] + 0.5, cling(1, CUTS[1] + 0.5, CUTS[2]));
  stg(CUTS[2] + 0.3, hopAlong(1, 0, CUTS[2] + 0.3, CUTS[2] + 1.15));
  stg(CUTS[2] + 1.15, cling(0, CUTS[2] + 1.15, CUTS[3]));
  const CLEAR = W3(-net.ground - 1.0, 0, net.z1 + 1.3).map((v, k) => (k === 1 ? Y0 : v));
  const tJump = CUTS[3] + 0.25;
  stg(tJump, (t) => { const h = hop(CLING(0), CLEAR, tJump, tJump + 0.6, 0.35, t); return { p: h.p, yaw: lerp(YAW_NET, YAW_NF, clamp((t - tJump) / 0.6)), face: 'startled', pose: hopPose(h, { headYaw: -30 }) }; });
  // "와아!": joy; then round his paws to the far paw (R03's talking place)
  const tRound = at('R07_gnaw:5', 1, -0.6), tTalk = at('R07_gnaw:6', 1, 0.2);
  stg(tJump + 0.6, (t) => {
    const up2 = pulse(t, tFree - 0.1, tRound, 0.25, 0.3);
    return { p: [CLEAR[0], Y0 + 0.05 * up2 * Math.abs(Math.sin(t * 7)), CLEAR[2]], yaw: lerp(YAW_NF, YAW_NF - 30, up2), face: up2 > 0.2 ? 'joy' : 'curious',
      pose: { armL: [150 * up2 + 10, -8], armR: [150 * up2 + 10, -8], headPitch: -16 - 6 * up2, headYaw: -10, ear: 8 * up2, tailUp: 20 * up2, tail: 12 * Math.sin(t * 4) } };
  });
  const RND = [CLEAR, W3(-2.6, 0, 7.4), W3(0.2, 0, 8.0), W3(2.6, 0, 7.4), TALK].map((p) => [p[0], Y0, p[2]]);
  const rl = [0]; for (let i = 1; i < RND.length; i++) rl.push(rl[i - 1] + Math.hypot(RND[i][0] - RND[i - 1][0], RND[i][2] - RND[i - 1][2]));
  const rndAt = (d) => { let i = 1; while (i < RND.length - 1 && rl[i] < d) i++; const k = clamp((d - rl[i - 1]) / (rl[i] - rl[i - 1])); return { p: mix3(RND[i - 1], RND[i], k), dir: Math.atan2(RND[i][0] - RND[i - 1][0], RND[i][2] - RND[i - 1][2]) }; };
  stg(tRound, (t) => {
    const k = clamp((t - tRound) / (tTalk - tRound)), d = ease.io(k) * rl[rl.length - 1], a = rndAt(d), b = rndAt(Math.min(rl[rl.length - 1], d + 0.5)), s = d / 0.3, mv = k < 1 ? 1 : 0, stop = ease.io(clamp((t - tTalk) / 0.5));
    return { p: [a.p[0], a.p[1] + mv * 0.05 * Math.abs(Math.sin(Math.PI * s)), a.p[2]], yaw: deg(lerpAngle(lerpAngle(a.dir, b.dir, 0.5), rad(YAW_TALK), stop)), face: mv ? 'run' : 'happy',
      pose: { lean: 20 * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 50 * Math.sin(Math.PI * s), 0], armR: [-mv * 50 * Math.sin(Math.PI * s), 0], tail: 26 * Math.sin(t * 19) * mv, tailUp: 22 * mv, headYaw: -30 * mv + 4 * stop, headPitch: -6 * mv - 26 * stop } };
  });
  // his thanks (she listens, glad); hers: proud, paws on her hips
  stg(tTalk + 0.5, (t) => {
    const sp = D.speaking(t), me = sp && sp.who === 'mouse' ? sp : null, proud = pulse(t, t7(8).t0 - 0.3, tDawn - 0.5, 0.4, 0.5);
    return { p: TALK, yaw: YAW_TALK, face: proud > 0.3 ? 'joy' : 'relieved', pose: { lean: -4 - 6 * proud, armL: [12 - 4 * proud, -46 * proud], armR: [12 - 4 * proud, -46 * proud], headYaw: 4, headPitch: -28 + 6 * proud + (me ? -3 * me.level : 0), headRoll: 8 * proud, ear: 8, tail: 10 * Math.sin(t * 3) } };
  });
  // R08: asleep at his paw at dawn; awake; onto his back; the ride
  const PAW_F = (() => { lion.pose({}); const v = lion.point(lion.far, 0, 0.4, 3.3); return [v.x, v.y + 0.02, v.z]; })();
  const BACK_H = W3(...BACK);
  stg(tDawn, (t) => { const wake = ease.io(clamp((t - at('R08_morning:1', 0.7)) / 0.8)); return { p: TALK, yaw: YAW_TALK, face: wake > 0.5 ? 'happy' : 'relieved', pose: { lean: 12 * (1 - wake), headPitch: lerp(10, -24, wake), headYaw: 4, armL: [20, 30 * (1 - wake)], armR: [20, 30 * (1 - wake)], ear: -14 * (1 - wake) + 6 * wake, tail: 6 * Math.sin(t * 1.5) } }; });
  const tH1 = t8(2).t0 + 0.6, tH2 = tH1 + 1.0;
  stg(tH1, (t) => { const h = hop(TALK, PAW_F, tH1, tH1 + 0.8, 0.7, t); return { p: h.p, yaw: h.yaw, face: 'joy', pose: hopPose(h, { headYaw: -40 }) }; });
  stg(tH2, (t) => { const h = hop(PAW_F, BACK_H, tH2, tH2 + 0.9, 1.0, t); return { p: h.p, yaw: lerp(yawTo(PAW_F, BACK_H), home, clamp((t - tH2) / 0.9)), face: 'joy', pose: hopPose(h, { headYaw: -40 }) }; });
  stg(tH2 + 0.9, (t) => {
    const R = riderAt(t), sp = D.speaking(t), me = sp && sp.who === 'mouse' ? sp : null, b = R.P.bound, run = R.P.run, cheer = pulse(t, at('R08_morning:5', 1, 0.6), 1e9, 0.5, 0.5);
    return { p: R.p, yaw: R.yaw, face: run ? (me ? 'joy' : 'run') : 'joy', open: me ? me.open : false,
      pose: { lean: 14 * run - 4, armL: [80 * run + 150 * cheer + 20, 24 * run], armR: [80 * run + (150 + 16 * Math.sin(t * 12)) * cheer + 20, 24 * run], tuck: 0.6 * b, ear: -22 * run + 6 * cheer, tail: 30 * Math.sin(t * 9) * run + 8 * Math.sin(t * 3), tailUp: 30 * run,
        headYaw: clamp(wrap(0 - R.yaw), -70, 70) * 0.8, headPitch: -10 - 6 * run + (me ? -3 * me.level : 0), y: 0.05 * b } };
  });

  // ---- the lens ------------------------------------------------------------------------------------------------------------------
  const mAt = X.mAt, smoothRide = (t, w = 0.8) => { const o = [0, 0, 0]; for (let i = 0; i < 6; i++) { const P = lionPath(t - w * i / 5); o[0] += P.x / 6; o[2] += P.z / 6; } return o; };
  const NET_C = W3(-0.8, 2.0, -1.2), NEAR_C = W3(-1.8, 1.6, -0.9);
  const tSh = tSh0;
  const shots = [
    { name: 'night falls: wide', t: tNight + 0.2, move: 3.2, at: [0.4, 2.2, 0.6], yaw: -6, pitch: 42, dist: 40, exposure: 1.06, drift: { dist: -0.25, yaw: 0.1 } },
    { name: 'the net springs', t: at('R06_night:1', 0.2), move: 2.0, at: NET_C, yaw: -18, pitch: 35, dist: 22, band: 0.42, exposure: 1.06, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'wrapped tight', t: at('R06_night:2', 0, -0.4), move: 2.2, at: NEAR_C, yaw: -34, pitch: 29, dist: 15.5, band: 0.46, exposure: 1.06, drift: { dist: -0.08, yaw: 0.25 } },
    { name: 'he struggles', t: t6(3).t0 - 0.4, move: 1.8, at: W3(-0.6, 2.4, 0.4), yaw: -14, pitch: 33, dist: 19, band: 0.44, exposure: 1.06, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'he cannot move', t: t6(4).t0, move: 2.2, at: up(HEAD_A, -1.5, 0.4), yaw: 4, pitch: 28, dist: 15.5, band: 0.5, exposure: 1.06, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'the sad roar', t: t6(5).t0 - 0.5, move: 1.6, at: up(HEAD_A, -0.9, 0.5), yaw: 12, pitch: 22, dist: 14, band: 0.5, exposure: 1.06, drift: { dist: -0.12, yaw: 0.1 } },
    { name: 'she hears him', t: at('R06_night:6', 0, -1.7), move: 2.4, at: up(HOMEG, 0.75, 0.5), yaw: 20, pitch: 25, dist: 8.6, band: 0.46, exposure: 1.06, drift: { dist: -0.04, yaw: 0.3 } },
    { name: 'she runs to him', t: tGo - 0.2, move: 1.8, at: (t) => { const m = X.smooth(t, 0.8); return [lerp(m[0], 1.5, 0.3), 1.3, lerp(m[2], 4.6, 0.3)]; }, yaw: 2, pitch: 32, dist: 16, band: 0.5, exposure: 1.06, focus: (t) => up(X.smooth(t, 0.8), 0.6), drift: { dist: 0, yaw: -0.1 } },
    { name: 'I will help you', t: t6(8).t0 - 0.7, move: 1.8, at: up(NF, 1.15, 0.5), yaw: -2, pitch: 24, dist: 9.8, focus: up(NF, 0.75), band: 0.5, exposure: 1.06, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'along the net', t: tWalk + 0.2, move: 2.2, at: (t) => up(X.smooth(t, 0.8), 0.9, -0.3), yaw: -30, pitch: 28, dist: 11, band: 0.48, exposure: 1.16, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'gnawing', t: t7(2).t0 - 0.3, move: 1.8, at: (t) => up(X.smooth(t, 0.9), 0.5, -0.4), yaw: -40, pitch: 22, dist: 8.2, band: 0.48, exposure: 1.16, drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'one by one', t: t7(3).t0 - 0.2, move: 1.8, at: (t) => up(X.smooth(t, 1.0), 0.6, -0.4), yaw: -28, pitch: 26, dist: 10, band: 0.5, exposure: 1.16, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the last one', t: t7(4).t0 - 0.6, move: 1.4, at: (t) => up(X.smooth(t, 0.9), 0.6, -0.3), yaw: -22, pitch: 24, dist: 9, band: 0.5, exposure: 1.16, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'the net falls open', t: tOpen - 0.3, move: 2.2, at: W3(-0.8, 1.8, 0.4), yaw: -10, pitch: 37, dist: 25, band: 0.42, exposure: 1.06, drift: { dist: -0.1, yaw: 0.15 } },
    { name: 'free!', t: tFree - 0.2, move: 1.8, at: up(HEAD_A, -1.2, 0.2), yaw: 6, pitch: 28, dist: 19, band: 0.46, exposure: 1.06, drift: { dist: -0.12, yaw: 0.1 } },
    { name: 'she runs round to him', t: tRound - 0.2, move: 1.6, at: (t) => { const m = X.smooth(t, 0.7); return [lerp(m[0], HEAD_A[0], 0.35), 1.5, lerp(m[2], HEAD_A[2], 0.2)]; }, yaw: 6, pitch: 30, dist: 15, focus: (t) => up(X.smooth(t, 0.7), 0.6), band: 0.5, exposure: 1.06, drift: { dist: 0, yaw: 0 } },
    { name: 'thank you, little friend', t: t7(7).t0 - 0.6, move: 1.7, at: up(HEAD_A, -1.3, 0.7), yaw: 15, pitch: 27, dist: 15.6, band: 0.5, exposure: 1.06, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'I said I would', t: t7(8).t0 - 0.5, move: 1.5, at: up(TALK, 0.75, -0.15), yaw: -7, pitch: 25, dist: 7.4, band: 0.46, exposure: 1.06, drift: { dist: -0.03, yaw: 0.3 } },
    { name: 'dawn: wide', t: tDawn + 0.2, move: 3.2, at: [0.8, 2.2, 0.8], yaw: 5, pitch: 43, dist: 42, band: 0.4, drift: { dist: -0.25, yaw: -0.1 } },
    { name: 'onto his back', t: t8(2).t0 - 0.3, move: 2.0, at: mix3(up(HEAD_A, -2.0), up(BACK_H, -1.6), 0.5), yaw: -30, pitch: 30, dist: 17, band: 0.5, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'hold on tight', t: at('R08_morning:2', 's1', -0.7), move: 1.2, at: mix3(up(HEAD_A, -1.4), up(BACK_H, -1.0), 0.3), yaw: -14, pitch: 27, dist: 15.5, band: 0.5, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'the run: wide', t: tRun0 + 0.2, move: 2.0, at: (t) => { const m = smoothRide(t); return [lerp(m[0], 1.3, 0.55), 2.4, lerp(m[2], 0.9, 0.55)]; }, focus: (t) => { const m = smoothRide(t, 0.4); return [m[0], 2.4, m[2]]; }, yaw: 4, pitch: 36, dist: 30, band: 0.46, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'the run: alongside', t: t8(4).t0 - 0.6, move: 1.6, at: (t) => { const m = smoothRide(t, 0.6); return [m[0], 2.6, m[2] + 0.5]; }, yaw: 2, pitch: 30, dist: 21, band: 0.5, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'she is thrilled', t: tSh - 1.3, move: 1.0, at: (t) => { const m = riderAt(t - 0.25).p; return [m[0], m[1] + 0.3, m[2]]; }, yaw: 4, pitch: 26, dist: 11, band: 0.55, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'round and round', t: t8(5).t0 - 0.3, move: 1.8, at: (t) => { const m = smoothRide(t); return [lerp(m[0], 1.3, 0.5), 2.4, lerp(m[2], 0.9, 0.5)]; }, yaw: -3, pitch: 35, dist: 27, band: 0.46, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'friends: wide', t: t8(6).t0 - 0.6, move: 3.0, at: (t) => { const m = lionPath(t); return [lerp(m.x, 0.6, 0.4), 2.6, lerp(m.z, 0.8, 0.4)]; }, yaw: -4, pitch: 42, dist: 25, band: 0.42, drift: { dist: 0.35, yaw: -0.15 } },
  ];

  // ---- the sound -----------------------------------------------------------------------------------------------------------------
  const sounds = () => {
    const END = D.timeline.duration;
    D.loop('amb.breeze', tNight, tDawn + 2, { gain_db: -9, fadeIn: 2.0, fadeOut: 2.0 });
    D.loop('music.wolf', tNight + 1.0, at('R06_night:6', 0, -0.6), { gain_db: -8, fadeIn: 2.0, fadeOut: 1.6 });
    D.loop('music.build', at('R06_night:7', 0, -0.2), tOpen + 0.4, { gain_db: -6, fadeIn: 1.2, fadeOut: 1.4 });
    D.loop('music.home', tFree - 0.3, tDawn - 0.6, { gain_db: -6, fadeIn: 1.2, fadeOut: 1.6 });
    D.loop('amb.birds_day', tDawn + 1.2, END - 0.4, { gain_db: -5, fadeIn: 3.0, fadeOut: 2.4 });
    D.loop('music.home', tDawn + 1.6, END - 0.6, { gain_db: -4, fadeIn: 2.5, fadeOut: 2.6 });
    const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
    flaps(tNight + 0.3, 2, 'paper.fold_down'); flaps(tNight + 1.3, 3); flaps(at('R06_night:6', 0, -1.5), 2, 'paper.flap_up', -6); flaps(at('R06_night:7', 0, 0.25), 2, 'paper.fold_down', -6);
    flaps(tDawn + 0.4, 3, 'paper.fold_down'); flaps(tDawn + 1.6, 3);
    D.sound('sm.paper_rustle', tSpring - 0.05, { gain_db: 2 }); D.sound('wolf.flop', tSpring + 0.35, { gain_db: -2 });
    for (let k = 0; k < 4; k++) D.sound('sm.paper_rustle', tStr0 + 0.4 + k * 0.95, { gain_db: -3 - k });
    D.sound('tn.squeak', tHear + 0.05, { gain_db: -4 });
    D.sound('sm.scurry', tGo + 0.1, { gain_db: -1 }); D.sound('sm.scurry', tGo + 1.3, { gain_db: -3 });
    D.sound('paper.pat', tUp + 0.6, { gain_db: -2 });
    for (const [a, b] of [[tUp + 0.6, CUTS[0]], [CUTS[0] + 1.1, CUTS[1]], [CUTS[1] + 0.5, CUTS[2]], [CUTS[2] + 1.15, CUTS[3]]]) for (let s = a + 0.2; s < b - 0.2; s += 0.42) D.sound('tn.rustle', s, { gain_db: -12, rate: 1.4 });
    CUTS.forEach((c) => D.sound('wg.pop', c, { gain_db: -4, rate: 0.8 }));
    D.sound('paper.pat', tJump + 0.6, { gain_db: -2 }); D.sound('sm.paper_rustle', tOpen + 0.1, { gain_db: 0 }); D.sound('paper.fold_down', tOpen + 0.6, { gain_db: -2 });
    D.sound('sm.scurry', tRound + 0.1, { gain_db: -3 });
    D.sound('spk.bird_robin', tDawn + 2.4, { gain_db: -4 }); D.sound('spk.bird_finch', tDawn + 4.0, { gain_db: -5 });
    D.sound('wc.boing', tH1, { gain_db: -7 }); D.sound('paper.pat', tH1 + 0.8, { gain_db: -2 }); D.sound('wc.boing', tH2, { gain_db: -6 }); D.sound('paper.pat', tH2 + 0.9, { gain_db: -1 });
    for (let t = tRun0 + 0.4; t < tRun1 - 0.3; t += 0.36) { const P = lionPath(t), P2 = lionPath(t + 0.18); if (P2.bound < 0.25 && P.bound >= P2.bound) D.sound('paper.pat', t, { gain_db: -4 }); }
    D.sound('amb.gust', tRun0 + 1.5, { gain_db: -4 }); D.sound('amb.gust', t8(4).t0, { gain_db: -5 });
  };

  const isLate = (t) => t >= tNight;
  return { lionLate, place, shots, sounds, isLate, lionPath, riderAt, spots: { netFront: NF, cling0: CLING(0), back: BACK_H, start: START } };
}
