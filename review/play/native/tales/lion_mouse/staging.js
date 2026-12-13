// 사자와 생쥐 / staging: what the lion, the mouse, the sets, the lens and the sound do at every moment of scenes
// R01-R04, as pure functions of the tale time. Every time is taken from the timeline (the measured clips), so a
// re-timed line moves its action with it. R06-R08 (the night, the net, the morning ride) are staged in late.js, whose
// keys join the same tracks, shots and sounds here.
//
//   R01 나무 그늘   the lion sleeps: snores, a nose bubble grows and pops, the mane stirs in a gust
//   R02 생쥐의 산책  the grass rises; the mouse strolls in, hops along the track, hops onto the paw, climbs the mane,
//                   slides down it; the lion opens an eye
//   R03 잡혔다!     the grass folds flat; the paw comes down on her tail; the lion yawns and threatens; she pleads
//   R04 하하하!     the lion laughs till the ground thumps, lifts the paw; she thanks him and runs home to the grass
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { PATCH_Y } from './world.js';
import { TAIL_LEN } from './mouse.js';
import { stageLate } from './late.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

/** Timing the tale adds to the measured clips: the opening, the pop-up folds between scenes, room for an action. */
export const STAGING = {
  opening: 3.4,
  leads: { R02_walk: 3.8, R03_caught: 3.4, R04_laugh: 0.4, R06_night: 4.2, R07_gnaw: 0.8, R08_morning: 4.4 },
  pads: { 'R02_walk:3': { post: 0.5 }, 'R02_walk:5': { post: 0.2 }, 'R03_caught:1': { post: 0.5 }, 'R04_laugh:3': { post: 0.4 },
    'R06_night:7': { post: 0.4 }, 'R07_gnaw:1': { post: 0.3 }, 'R07_gnaw:3': { post: 0.6 }, 'R07_gnaw:4': { post: 0.4 }, 'R08_morning:2': { pre: 0.2 }, 'R08_morning:5': { post: 0.6 } },
  tail: 4.2,
};

export function stageTale({ D, H, stage, lion, mouse, world, life }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], Y0 = PATCH_Y + 0.012;
  const R2 = Sc('R02_walk'), R3 = Sc('R03_caught'), R4 = Sc('R04_laugh'), END = tl.duration;
  const L = (id) => tl.byId[id];
  const v3 = (v) => [v.x, v.y, v.z], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

  // ---- where things are (from the rig itself, so a change to the lion moves the staging with it) ---------------------
  lion.setFace('sleep'); lion.pose({ sleep: 1 });
  const INSET = 0.3, OFF = 0.42;                                   // on the mane she stands on the petals' faces, clear of their tips
  const RIM = {}; for (let p = -40; p <= 190; p += 2) RIM[p] = v3(lion.rim(p, INSET, OFF));
  const rimStill = (phi) => { const a = clamp(Math.floor(phi / 2) * 2, -40, 188), k = (phi - a) / 2; return mix3(RIM[a], RIM[a + 2], clamp(k)); };
  let live = false;                                                // true while the lion is posed for this very moment
  const _r = new THREE.Vector3();
  const rimAt = (phi) => (live ? v3(lion.rim(phi, INSET, OFF, _r)) : rimStill(phi));
  const HEAD_S = v3(lion.headPoint(0, 0, 0.2));                    // the head asleep
  const PAW_N = add(v3(lion.point(lion.near, 0, 0.4, 3.4)), [0, 0.02, 0]);   // on the near paw's toes
  lion.pose({});
  const HEAD_A = v3(lion.headPoint(0, 0, 0.2));                    // the head awake
  const F = v3(lion.pawTip(lion.far)), fwd = [Math.sin(lion.group.rotation.y), 0, Math.cos(lion.group.rotation.y)], right = [fwd[2], 0, -fwd[0]];
  const along = (a, r) => [F[0] + fwd[0] * a + right[0] * r, Y0, F[2] + fwd[2] * a + right[2] * r];
  const PIN = along(-0.3, 0);                                      // where the paw holds the tail
  const u0 = (() => { const d = [fwd[0] * 1.05 + right[0] * 0.55, 0, fwd[2] * 1.05 + right[2] * 0.55], n = Math.hypot(d[0], d[2]); return [d[0] / n, 0, d[2] / n]; })();
  const away = (d) => [PIN[0] + u0[0] * d, Y0, PIN[2] + u0[2] * d];
  const G0 = away(1.185), TALK = away(TAIL_LEN - 0.05), FREE = away(TAIL_LEN + 0.78);   // she lands; she is held; she is free
  const YAW_OUT = deg(Math.atan2(u0[0], u0[2]));                   // facing away from the paw
  const lane = (u) => { const [x, z] = world.laneAt(u); return [x, Y0, z]; };
  const LOOK = [PAW_N[0] - 1.25, Y0, PAW_N[2] + 0.85];             // where she stops to look at the paw
  lion.setFace('sleep'); lion.pose({ sleep: 1 });

  // ---- the times of the words the action lands on (seconds into the clip, read from its envelope) ----------------------
  const tPop = at('R01_nap:4', 0, 1.02);                           // "퐁!"
  const tHop = at('R02_walk:4', 0, 3.12);                          // "폴짝!"
  const tSlide = at('R02_walk:6', 's2', 0.05);                     // "쭈르륵~"
  const tEye = at('R02_walk:7', 0, 0.42);                          // after "어?"
  const tSlam = at('R03_caught:1', 0, 3.12);                       // "탁!"
  const tYawn0 = at('R03_caught:2', 0, 0.9), tYawn1 = at('R03_caught:2', 's1', 1.1);   // "하품하며 ... 하암~"
  const tLaugh0 = at('R04_laugh:3', 0, 1.0), tLaugh1 = at('R04_laugh:4', 0, 0.75);
  const THUMPS = [at('R04_laugh:3', 0, 3.0), at('R04_laugh:3', 0, 3.22), at('R04_laugh:3', 0, 3.62)];   // "쿵쿵"
  const tPaw = at('R04_laugh:4', 0, 2.2);                          // "번쩍"
  const tOut = at('R04_laugh:5', 0, 0.62);                         // "쏙"
  const tRun = at('R04_laugh:6', 0, 0.25);

  // ---- the sets ----------------------------------------------------------------------------------------------------------
  stage.wave('savanna', 0.3, true);
  stage.wave('grass', R2.tIn + 0.5, true);
  stage.wave('grass', R3.tIn + 0.2, false);
  stage.wave('grass', at('R04_laugh:6', 0, -0.75), true);

  // ---- the lion ------------------------------------------------------------------------------------------------------------
  // breathing as a phase: a whole number = an out-breath begins (a snore, the bubble grows)
  const t3 = L('R01_nap:3').t0, t4 = L('R01_nap:4').t0;
  const PH = track([[1.2, 0], [4.6, 1], [8.0, 2], [11.4, 3], [t3 + 1.8, 4], [t3 + 2.25, 4.5], [t3 + 2.8, 5], [t3 + 3.25, 5.5], [t3 + 3.7, 6], [t3 + 4.1, 6.5], [t4 + 0.3, 7], [tPop, 7.5], [tPop + 1.7, 8], [tPop + 3.5, 8.5]], 'lin');
  const phase = (t) => (t < 1.2 ? (t - 1.2) / 3.4 : t > tPop + 3.5 ? 8.5 + (t - tPop - 3.5) / 3.8 : PH(t));
  const SNORES = [1.2, 4.6, 8.0, 11.4, tPop + 1.7];                 // out-breaths he snores on
  const BUB = track([[t3 + 0.5, 0], [t3 + 1.1, 0.3, 'out'], [t3 + 1.8, 0.34], [t3 + 2.25, 1.0], [t3 + 2.75, 0.42], [t3 + 3.25, 1.0], [t3 + 3.65, 0.45], [t3 + 4.1, 1.06], [t3 + 4.9, 0.4], [t4 + 0.3, 0.42], [tPop, 1.22, 'in']]);
  const tWake = R3.tIn + 0.9, t32 = L('R03_caught:2');
  const SLEEP = track([[tWake, 1], [tWake + 1.5, 0.45], [tYawn0 - 0.5, 0.45], [tYawn0 + 0.7, 0]], 'io2');
  const HYAW = track([[tWake, 0], [tWake + 1.6, 12], [tYawn0 - 0.3, 14], [tYawn0 + 0.8, 4], [tYawn1, 6], [tYawn1 + 0.9, 24], [tLaugh0, 24], [tLaugh0 + 0.8, 8], [tLaugh1, 10], [tLaugh1 + 1.0, 22], [tRun + 0.4, 22], [tRun + 3.4, -16]], 'io2');
  const HPITCH = track([[tWake, 0], [tWake + 1.6, 9], [tYawn0 - 0.3, 9], [tYawn0 + 0.8, -15], [tYawn1 - 0.1, -13], [tYawn1 + 0.9, 13], [at('R04_laugh:1', 0, -0.3), 12], [at('R04_laugh:1', 0, 0.9), 17],
    [tLaugh0, 16], [tLaugh0 + 0.7, -13], [tLaugh1, -10], [tLaugh1 + 1.0, 13], [tRun + 0.4, 13], [tRun + 3.4, 7]], 'io2');
  const HROLL = track([[at('R03_caught:6', 0, 0.6), 0], [at('R03_caught:6', 0, 1.6), 6], [at('R04_laugh:2', 0, -0.2), 6], [at('R04_laugh:2', 0, 0.5), -5], [tLaugh0, -4], [tLaugh0 + 0.6, 0]], 'io2');
  const LEGF = track([[at('R03_caught:1', 0, 0.45), 0], [at('R03_caught:1', 0, 1.7), 17, 'io2'], [tSlam - 0.14, 17.5], [tSlam, 0, 'in'],
    [tPaw, 0], [tPaw + 0.42, 16, 'back'], [tRun + 1.3, 16], [tRun + 2.9, 0, 'io2']]);
  const FACE = steps([[0, 'sleep'], [tEye, 'waking'], [tWake + 1.9, 'grumpy'], [tYawn0, 'yawn'], [tYawn1, 'sly'], [at('R03_caught:5', 0, 0.3), 'look'], [at('R04_laugh:2', 0, -0.25), 'amused'],
    [tLaugh0, 'laugh'], [tLaugh1, 'kind']]);
  const gust = (t) => pulse(t, at('R01_nap:5', 0, -0.4), at('R01_nap:5', 1, 0.8), 0.9, 1.4);
  const LANDS = [];                                                // [time, phi, strength]: a mouse landing on the mane dips the petal under her
  const lionEarly = (t) => {
    const asleep = SLEEP(t) > 0.99, ph = phase(t), fr = ph - Math.floor(ph), sp = D.speaking(t), speaks = sp && sp.who === 'lion';
    let face = FACE(t), open = speaks ? sp.open : false;
    const breath = asleep ? Math.cos(TAU * ph) : 0.6 * Math.sin(TAU * t / 3.1);
    if (face === 'sleep' && SNORES.some((s) => t >= s + 0.05 && t < s + 1.5)) face = 'snore';
    const laughing = t >= tLaugh0 && t < tLaugh1, lk = laughing ? Math.min(1, (t - tLaugh0) / 0.5, (tLaugh1 - t) / 0.6) : 0, lph = (t - tLaugh0) * 3.4;
    if (laughing) open = (lph % 1) < 0.55;                          // ha - ha - ha
    let lift = lk * 0.07 * Math.abs(Math.sin(Math.PI * lph)), pitch = HPITCH(t) + lk * 3 * Math.sin(TAU * lph), neck = 0;
    for (const th of THUMPS) { lift += 0.16 * pulse(t, th - 0.16, th + 0.1, 0.13, 0.06); }
    if (speaks) pitch += 2.2 * sp.level;                            // a small nod on his own words
    const snort = quiver(t, tPop + 0.05, 2.2, 3.2, 4);              // the pop tickles
    const b = t < tPop ? BUB(t) : 0, popK = t >= tPop && t < tPop + 0.26 ? 0.95 + (t - tPop) * 1.6 : 0;
    const g = gust(t), flick = quiver(t, tSlam + 0.1, 16, 2.2, 2.4) + quiver(t, tEye + 0.2, 10, 2.4, 3);
    return { face, open, pose: {
      sleep: SLEEP(t), neck, headYaw: HYAW(t), headPitch: pitch + snort * 0.5, headRoll: HROLL(t) + (asleep ? 0 : 1.2 * Math.sin(t * 0.7)), breath, lift,
      legFar: LEGF(t), tail: 5 * Math.sin(t * 0.9) + flick, tailCurl: asleep ? 0 : 4 * Math.sin(t * 1.3),
      ear: quiver(t, tPop + 0.02, 22, 5, 5) + quiver(t, tEye - 0.5, 20, 5, 5) + quiver(t, tSlam + 0.05, 12, 5, 5),
      bubble: b, pop: popK || false,
      flutter: (q) => (1.1 + 5.5 * g) * Math.sin(t * (1.7 + 2.2 * g) + q.i * 1.9 + (q.tag === 'b' ? 0.9 : 0)) + (q.tag === 'f' ? 0 : 1.5 * g),
    } };
  };

  // ---- the mouse -------------------------------------------------------------------------------------------------------------
  // each stage: from its time on, fn(t) -> { p: [x, y, z] (her feet), yaw (deg, 0 = toward the lens), face, pose, tail: 'curl' | 'flat', hide }
  const M = [];
  const stg = (t0, fn) => M.push([t0, fn]);
  const walkOn = (a, b, t0, t1, { stepLen = 0.34, bob = 0.05, lean = 6, face = 'happy', yaw = null, head = {} } = {}) => (t) => {
    const k = ease.io(clamp((t - t0) / (t1 - t0))), p = mix3(a, b, k), dist = Math.hypot(b[0] - a[0], b[2] - a[2]), s = k * dist / stepLen, mv = k > 0.001 && k < 0.999 ? 1 : 0;
    return { p: [p[0], p[1] + mv * bob * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: yaw ?? deg(Math.atan2(b[0] - a[0], b[2] - a[2])), face,
      pose: { lean: lean * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 22 * Math.sin(Math.PI * s), 0], armR: [-mv * 22 * Math.sin(Math.PI * s), 0], tail: 6 * Math.sin(t * 3), ...head } };
  };
  /** One hop from a to b between t0 and t1 (a short crouch, then the arc `h` high). */
  const hop = (a, b, t0, t1, h, t) => {
    const u = clamp((t - t0) / (t1 - t0)), w = 0.2, v = u < w ? 0 : (u - w) / (1 - w), e = ease.io(v), pa = typeof a === 'function' ? a() : a, pb = typeof b === 'function' ? b() : b;
    return { p: [lerp(pa[0], pb[0], e), lerp(pa[1], pb[1], e) + h * 4 * v * (1 - v), lerp(pa[2], pb[2], e)], air: v > 0 && v < 1 ? Math.sin(Math.PI * v) : 0, crouch: u < w ? Math.sin(Math.PI * u / w) : 0, land: u >= 1 ? t - t1 : -1, yaw: deg(Math.atan2(pb[0] - pa[0], pb[2] - pa[2])) };
  };
  const hopPose = (h, extra = {}) => ({ y: 0, lean: 10 * h.air - 14 * h.crouch + (h.land >= 0 ? quiver(h.land + 0.001, 0, 9, 3.5, 7) : 0), tuck: h.air, armL: [80 * h.air, 0], armR: [80 * h.air, 0], tailUp: 28 * h.air, ear: -14 * h.air, ...extra });

  // R02: she strolls in along the track, stops to look up at the grass, goes on
  const t22 = L('R02_walk:2'), t23 = L('R02_walk:3'), t24 = L('R02_walk:4'), t25 = L('R02_walk:5'), t26 = L('R02_walk:6'), t27 = L('R02_walk:7');
  const A0 = lane(0.02), A1 = lane(0.2), A2 = lane(0.3), LENS = { headYaw: -56, headPitch: -5 };   // on the track her head is turned to the lens
  stg(0, () => ({ p: A0, yaw: 90, face: 'happy', pose: {}, hide: true }));
  stg(t22.t0 - 0.5, (t) => {
    const tS = t22.t0 + 2.9, w = walkOn(A0, A1, t22.t0 - 0.5, tS, { head: LENS })(t), lookUp = pulse(t, tS + 0.2, t22.t0 + 5.0, 0.45, 0.45), k = ease.io(clamp((t - tS) / 0.55));
    if (t < tS) return w;
    if (t < t22.t0 + 4.9) return { p: A1, yaw: lerp(w.yaw, 38, k), face: 'curious', pose: { headPitch: lerp(LENS.headPitch, -26 * lookUp, k), headYaw: lerp(LENS.headYaw, 30 * Math.sin((t - tS - 0.2) * 1.9) * lookUp, k), armL: [18 * lookUp, 0], armR: [18 * lookUp, 0], tail: 8 * Math.sin(t * 2.2), ear: 8 * lookUp } };
    return walkOn(A1, A2, t22.t0 + 4.9, t23.t0 - 0.1, { face: 'happy', head: LENS })(t);
  });
  // four hops down the track ("폴짝폴짝")
  const HP = [0.3, 0.425, 0.55, 0.675, 0.8].map(lane), hopT = (k) => t23.t0 - 0.05 + k * 1.06;
  HP.slice(1).forEach((b, k) => stg(hopT(k), (t) => { const h = hop(HP[k], b, hopT(k), hopT(k) + 0.98, 0.85, t); return { p: h.p, yaw: h.yaw, face: h.air > 0.05 ? 'joy' : 'happy', open: h.air > 0.3, pose: hopPose(h, { headYaw: -50 }) }; }));
  // she patters up to the paw and stops: what is this?
  const tPat = hopT(4) + 0.15;
  stg(tPat, (t) => walkOn(HP[4], LOOK, tPat, t24.t0 - 0.15, { stepLen: 0.26, face: 'happy', head: { headYaw: -40 } })(t));
  stg(t24.t0 - 0.15, (t) => {
    const k = ease.io(clamp((t - t24.t0 + 0.15) / 0.5)), tilt = pulse(t, t24.t0 + 0.7, tHop - 0.25, 0.4, 0.3);
    return { p: LOOK, yaw: lerp(deg(Math.atan2(LOOK[0] - HP[4][0], LOOK[2] - HP[4][2])), 62, k), face: 'curious',
      pose: { headPitch: -22 * k, headRoll: 13 * tilt, headYaw: -18 * k, lean: -5 * k, armR: [34 * tilt, 10], tail: 10 * Math.sin(t * 2.6), ear: 10 * k } };
  });
  // "폴짝!": onto the paw's toes, then up the mane in four hops
  stg(tHop, (t) => { const h = hop(LOOK, PAW_N, tHop, tHop + 0.62, 0.75, t); return { p: h.p, yaw: lerp(62, 30, h.air ? 1 : clamp((t - tHop) / 0.6)), face: h.air > 0.05 ? 'joy' : 'happy', pose: hopPose(h, { headPitch: -14 }) }; });
  const CL = [176, 148, 120, 93], clT = (k) => t25.t0 + 0.12 + k * 0.9;
  CL.forEach((phi, k) => {
    const from = k ? () => rimAt(CL[k - 1]) : () => PAW_N, to = () => rimAt(phi);
    stg(clT(k), (t) => { const h = hop(from, to, clT(k), clT(k) + 0.8, k ? 0.5 : 0.85, t); return { p: h.p, yaw: lerp(k ? 60 : 30, k === 3 ? 28 : 60, clamp((t - clT(k)) / 0.8)), face: 'happy', pose: hopPose(h, { headPitch: -10 + 10 * k / 3 }) }; });
    LANDS.push([clT(k) + 0.8, phi, 1]);
  });
  // on top: "와아!"; she sits down at the edge; "쭈르륵~" down the far rim; plop; "히히!"
  const TOP = 93, EDGE = 80, SL_END = -22, slideDur = 1.62, tSit = at('R02_walk:6', 's1', 0.5), tLand = tSlide + slideDur + 0.42;
  stg(clT(3) + 0.8, (t) => {
    const wow = D.speaking(t), up = pulse(t, t26.t0 + 0.05, at('R02_walk:6', 'e0', 0.1), 0.25, 0.4), sit = ease.io(clamp((t - tSit) / 1.2));
    return { p: rimAt(lerp(TOP, EDGE, sit)), yaw: lerp(28, 66, sit), face: up > 0.3 ? 'joy' : sit > 0.5 ? 'curious' : 'happy',
      pose: { armL: [150 * up + 20 * sit, -8 * up], armR: [150 * up + 20 * sit, -8 * up], headPitch: -12 * up + 16 * sit, lean: -4 * up - 12 * sit, y: 0.05 * up * Math.abs(Math.sin((t - t26.t0) * 5)), tailUp: 20 * up, tail: 12 * Math.sin(t * 3), headYaw: -30 * sit, ear: 6 * up } };
  });
  stg(tSlide, (t) => {
    const k = clamp((t - tSlide) / slideDur), e = k * k * (2.2 - 1.2 * k), phi = lerp(EDGE, SL_END, e);     // slow off the top, fast down the side
    return { p: rimAt(phi), yaw: lerp(66, 78, k), face: 'joy', pose: { lean: -24 + 6 * k, armL: [165, -12], armR: [165, -12], tuck: 0.6, tailUp: 34, headYaw: -42, headPitch: -6, ear: -16, sway: 3 * Math.sin(t * 9) } };
  });
  stg(tSlide + slideDur, (t) => { const h = hop(() => rimAt(SL_END), G0, tSlide + slideDur, tLand, 0.22, t); return { p: h.p, yaw: 78, face: 'joy', pose: hopPose(h, { armL: [150, -10], armR: [150, -10], headYaw: -42 }) }; });
  stg(tLand, (t) => {
    const gig = D.speaking(t), g = gig && gig.who === 'mouse' ? gig.level : 0, turn = ease.io(clamp((t - tLand - 0.1) / 0.7)), st = clamp((t - tEye - 0.25) / 0.2);   // she hears him, freezes
    return { p: G0, yaw: lerp(78, 24, turn), face: st > 0 ? 'startled' : 'joy',
      pose: st > 0 ? { ear: 16, tailUp: 30, lean: -6, armL: [40, -20], armR: [40, -20], headYaw: -52 * st, headPitch: -18 * st, y: 0.1 * pulse(t, tEye + 0.25, tEye + 0.6, 0.12, 0.2) }
        : { lean: quiver(t, tLand, 10, 3.5, 6) + 3 * g, y: 0.035 * g * Math.abs(Math.sin(t * 16)), armL: [60 + 20 * g, 46], armR: [60 + 20 * g, 46], headRoll: 6 * Math.sin(t * 5) * g, tail: 14 * Math.sin(t * 4), headYaw: -10 } };
  });
  // R03: she tiptoes away from the paw, her tail trailing; "탁!"; she pulls, turns, pleads
  const tTip = R3.tIn + 1.5, t31 = L('R03_caught:1'), t33 = L('R03_caught:3'), t34 = L('R03_caught:4'), t35 = L('R03_caught:5'), t36 = L('R03_caught:6');
  const tTurn = t32.t0 - 0.4, YAW_TALK = -32;
  stg(tTip, (t) => {
    const k = clamp((t - tTip) / (tSlam - 0.25 - tTip)), n = 6, s = k * n, lift = Math.abs(Math.sin(Math.PI * s));
    const p = mix3(G0, TALK, (Math.floor(s) + ease.io(clamp((s % 1) / 0.6))) / n);
    return { p: [p[0], p[1] + 0.07 * lift * (k < 1 ? 1 : 0), p[2]], yaw: lerp(24, YAW_OUT, ease.io(clamp((t - tTip) / 0.7))), face: 'scared', tail: 'flat',
      pose: { lean: 12, step: Math.sin(Math.PI * s), armL: [52, 26], armR: [52, 26], headYaw: -64, headPitch: -8, ear: -12, tuck: 0.3 * lift } };
  });
  stg(tSlam - 0.25, (t) => {                                      // held: she strains against the tail, then looks back
    const d = t - tSlam, jerk = d < 0 ? 0 : quiver(d + 0.001, 0, 1, 3.2, 4.5), pull = pulse(t, tSlam + 0.25, tTurn, 0.3, 0.5), turn = ease.io2(clamp((t - tTurn) / 1.1));
    const p = [TALK[0] + u0[0] * (0.07 * jerk + 0.05 * pull * Math.sin(t * 17)), Y0, TALK[2] + u0[2] * (0.07 * jerk + 0.05 * pull * Math.sin(t * 17))];
    return { p, yaw: lerp(YAW_OUT, YAW_TALK, turn), face: d < 0 ? 'scared' : d < 0.9 ? 'startled' : 'scared', tail: 'flat',
      pose: { lean: 12 + 16 * pull - 18 * turn, step: pull * Math.sin(t * 22), armL: [52 + 40 * pull, 20], armR: [52 + 40 * pull, 20], headYaw: lerp(-64, 4, turn), headPitch: lerp(-8, -30, turn), ear: -12 - 10 * turn, y: 0.12 * pulse(t, tSlam, tSlam + 0.3, 0.08, 0.2), tailUp: 0 } };
  });
  // before the lion: frightened and trembling, paws together, then brave; from "하암~" to the lion's question
  const tPlead = at('R03_caught:5', 0, 0.45), tBrave = t36.t0 - 0.15, tThump = THUMPS[0];
  const TREM = track([[tTurn + 1.0, 0], [tYawn1 + 0.6, 0.5], [t33.t0, 0.55], [t34.t0, 0.6], [t34.t0 + 0.6, 1], [t34.t1, 1], [tPlead, 0.5], [tBrave, 0.35], [tBrave + 0.8, 0], [tLaugh0, 0]]);
  const ARMS = track([[tTurn + 1.1, [52, 20]], [tYawn0 + 0.6, [84, 34]], [tYawn1 + 0.5, [84, 34]], [t33.t0 + 1.7, [58, 16]], [t34.t0, [50, 18]], [t34.t0 + 0.7, [70, 40]], [tPlead - 0.1, [40, 44]], [tPlead + 0.55, [7, 63]], [tBrave - 0.1, [7, 63]], [tBrave + 0.5, [14, 2]]]);   // paws together: the arms swing across the chest in its own plane
  stg(tTurn + 1.1, (t) => {
    const sp = D.speaking(t), me = sp && sp.who === 'mouse' ? sp : null, tr = TREM(t), a = ARMS(t), brave = ease.io(clamp((t - tBrave) / 0.5)), point = pulse(t, at('R03_caught:6', 0, 1.5), at('R03_caught:6', 1, 0.3), 0.3, 0.4);
    const nod = pulse(t, at('R04_laugh:2', 0, 1.5), at('R04_laugh:2', 1, 0.5), 0.2, 0.3) * Math.sin((t - at('R04_laugh:2', 0, 1.5)) * 9);
    const together = pulse(t, tPlead + 0.3, tBrave + 0.1, 0.3, 0.3);                 // one paw lies over the other
    const face = t < tPlead ? 'scared' : t < tBrave ? 'plead' : t < at('R04_laugh:1', 0, 0.2) ? 'brave' : t < tLaugh0 + 0.4 ? 'curious' : 'startled';
    return { p: TALK, yaw: YAW_TALK + 14 * pulse(t, t34.t0, t35.t0, 1.2, 1.2), face, tail: 'flat',
      pose: { shake: [0.016 * tr * Math.sin(t * 61), 0.012 * tr * Math.sin(t * 53 + 1)], lean: -6 + 4 * tr - 5 * brave + (me ? -2 * me.level : 0), step: 0.5 * tr * Math.sin(t * 40),
        armL: [a[0] + 5 * together, a[1]], armR: [a[0] - 5 * together + 86 * point, a[1] + 26 * point - 60 * point * together], headYaw: 4 - 8 * brave, headPitch: -30 + 5 * tr + 7 * nod + (me ? -3 * me.level : 0), headRoll: 9 * pulse(t, tPlead + 0.3, tBrave, 0.5, 0.4), ear: -22 * (1 - brave) + 6 * brave, tailUp: 0 } };
  });
  // R04: the laugh bounces her; the paw lifts; "쏙": she is out; thanks; home to the grass
  stg(tLaugh0 + 0.4, (t) => {
    let y = 0; for (const th of THUMPS) y += 0.2 * pulse(t, th + 0.04, th + 0.36, 0.1, 0.22);
    const calm = ease.io(clamp((t - tLaugh1) / 0.8)), watch = ease.io(clamp((t - tPaw + 0.1) / 0.5)), glad = t >= at('R04_laugh:4', 's1', 0.5);
    return { p: [TALK[0], Y0 + y, TALK[2]], yaw: YAW_TALK, face: glad ? 'relieved' : calm > 0.5 ? 'curious' : 'startled', tail: 'flat',
      pose: { lean: -8 * (1 - calm), armL: [70 * (1 - calm) + 12, 24 * (1 - calm)], armR: [70 * (1 - calm) + 12, 24 * (1 - calm)], headYaw: lerp(4, -46 * (glad ? 0.3 : 1), watch), headPitch: lerp(-30, -6, watch * (glad ? 0.2 : 1)), ear: -18 * (1 - calm) + 8 * calm, tuck: y > 0.02 ? 0.5 : 0, shake: [0.01 * (1 - calm) * Math.sin(t * 57), 0] } };
  });
  const tBow = at('R04_laugh:5', 's1', 0.1), t45 = L('R04_laugh:5');
  stg(tOut, (t) => {
    const h = hop(TALK, FREE, tOut, tOut + 0.5, 0.42, t), turn = ease.io2(clamp((t - tOut - 0.55) / 0.8)), sp = D.speaking(t), me = sp && sp.who === 'mouse' ? sp : null;
    const bow = pulse(t, tBow, tBow + 1.35, 0.35, 0.45), wave = pulse(t, tBow + 1.7, t45.t1 + 0.5, 0.3, 0.3);
    return { p: h.p, yaw: lerp(YAW_OUT, -38, turn), face: t < tOut + 0.5 ? 'startled' : t < tBow + 1.5 ? 'relieved' : 'joy', tail: t < tOut + 0.5 ? 'flat' : 'curl',
      pose: { ...hopPose(h), lean: (h.air ? 10 * h.air : 0) + 30 * bow, headPitch: lerp(-6, -24, turn) + 22 * bow + (me ? -3 * me.level : 0), headYaw: 6 * turn, armL: [20 + 60 * h.air, 10 + 30 * bow], armR: [20 + 60 * h.air + 120 * wave + 16 * wave * Math.sin(t * 13), 10 + 30 * bow - 20 * wave], tail: 16 * Math.sin(t * 5) * turn, tailUp: 14 * turn, ear: 8 * turn } };
  });
  // the run: round the paws, down the track, into the grass; she turns and waves
  const RUN = [FREE, [FREE[0] - 0.5, Y0, FREE[2] + 1.5], [PAW_N[0] + 1.5, Y0, PAW_N[2] + 1.15], [PAW_N[0] - 0.2, Y0, PAW_N[2] + 1.55], lane(0.84), lane(0.7), lane(0.55), lane(0.42), lane(0.31)];
  const runLen = [0]; for (let i = 1; i < RUN.length; i++) runLen.push(runLen[i - 1] + Math.hypot(RUN[i][0] - RUN[i - 1][0], RUN[i][2] - RUN[i - 1][2]));
  const runAt = (d) => { let i = 1; while (i < RUN.length - 1 && runLen[i] < d) i++; const k = clamp((d - runLen[i - 1]) / (runLen[i] - runLen[i - 1])); return { p: mix3(RUN[i - 1], RUN[i], k), dir: Math.atan2(RUN[i][0] - RUN[i - 1][0], RUN[i][2] - RUN[i - 1][2]) }; };
  const tHome = at('R04_laugh:6', 1, 0.15), runTotal = runLen[runLen.length - 1];
  stg(tRun, (t) => {
    const k = clamp((t - tRun) / (tHome - tRun)), e = k < 0.12 ? k * k / 0.24 : k > 0.9 ? 1 - (1 - k) * (1 - k) / 0.2 * 1.0 : (k - 0.06) / 0.89, d = clamp(e) * runTotal;
    const a = runAt(d), b = runAt(Math.min(runTotal, d + 0.5)), yawNow = lerpAngle(a.dir, b.dir, 0.5), s = d / 0.3, mv = k < 1 ? 1 : 0, home = ease.io(clamp((t - tHome) / 0.7));
    return { p: [a.p[0], a.p[1] + mv * 0.05 * Math.abs(Math.sin(Math.PI * s)), a.p[2]], yaw: deg(lerpAngle(lerpAngle(rad(-38), yawNow, clamp((t - tRun) / 0.35)), rad(72), home)), face: home > 0.5 ? 'joy' : 'run', open: mv > 0,
      pose: { lean: 20 * mv - 4 * home, step: mv * Math.sin(Math.PI * s), armL: [mv * 50 * Math.sin(Math.PI * s), 0], armR: [-mv * 50 * Math.sin(Math.PI * s) + 150 * home + 14 * home * Math.sin(t * 12), -16 * home], tail: 26 * Math.sin(t * 19) * mv + 10 * Math.sin(t * 4) * home, tailUp: 22 * mv + 10 * home, ear: -10 * mv, headYaw: -30 * mv + 10 * home, headPitch: -6 * mv - 14 * home } };
  });
  // R06-R08 (late.js): the night, the net, the morning ride; its mouse stages join M here
  const late = stageLate({ D, H, stage, lion, mouse, world, life, at, L, Y0, PAW_N, LOOK, TALK, YAW_TALK, HEAD_A, F, lane, hop, hopPose, walkOn, stg, mix3,
    up: (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz], smooth: (t, w) => smooth(t, w) });
  const lionAt = (t) => (late.isLate(t) ? late.lionLate(t) : lionEarly(t));
  M.sort((a, b) => a[0] - b[0]);
  const mouseAt = (t) => { let fn = M[0][1]; for (const [t0, f] of M) { if (t0 <= t) fn = f; else break; } return fn(t); };
  const smooth = (t, w = 0.5) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = mouseAt(t - w * i / 4).p; o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };

  // ---- one moment: pose the lion, then the mouse (she may stand on him) ---------------------------------------------------------
  const _d = new THREE.Vector3();
  const update = (t) => {
    const Ls = lionAt(t);
    late.place(t, Ls.pose);
    for (const q of lion.petals) q.extra = 0;
    for (const [tl0, phi, k] of LANDS) if (t > tl0 && t < tl0 + 1.6) lion.petalAt(phi).extra += k * quiver(t, tl0, 9, 3.4, 3.2) + 5 * k * Math.exp(-(t - tl0) * 2.5);
    if (t >= clT(3) + 0.8 && t < tSlide + slideDur) lion.petalAt(TOP).extra += 4;      // she sits on the top petal
    lion.setFace(Ls.face, Ls.open); lion.pose(Ls.pose);
    live = true; const m = mouseAt(t); live = false;
    const sp = D.speaking(t), me = sp && sp.who === 'mouse';
    mouse.group.visible = !m.hide;
    mouse.group.position.set(m.p[0], m.p[1], m.p[2]); mouse.group.rotation.y = rad(m.yaw);
    mouse.setFace(m.face, m.open ?? (me ? sp.open : false)); mouse.pose(m.pose);
    const flat = m.tail === 'flat';
    mouse.tail.visible = !flat; mouse.tailFlat.visible = flat && !m.hide;
    if (flat) { _d.set(PIN[0] - m.p[0], 0, PIN[2] - m.p[2]).normalize(); mouse.tailFlat.position.set(m.p[0] + _d.x * 0.1, Y0 + 0.004, m.p[2] + _d.z * 0.1); mouse.tailFlat.rotation.y = Math.atan2(-_d.x, -_d.z); }
    // the ground thumps: the pieces near the lion quiver on their folds
    for (const [te, amp] of QUAKES) { const d = t - te; if (d <= 0 || d > 1.3) continue; for (const h of H.hinges) { const r = Math.hypot(h.x - F[0], h.z - F[2]); if (r < 16) h.sway += amp * 0.05 * Math.exp(-d * 3.6) * Math.sin(TAU * 4.2 * d - r * 0.45) / (1 + r * 0.22); } }
  };
  const QUAKES = [[tSlam, 0.8], ...THUMPS.map((th) => [th, 1])];
  const shake = (t) => { let y = 0; for (const [te, amp] of QUAKES) y += quiver(t, te, 0.07 * amp, 7, 9); return y ? [0, y, 0] : null; };

  // ---- the lens: one continuous path -------------------------------------------------------------------------------------------
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const mAt = (dy, dx = 0, w = 0.5) => (t) => up(smooth(t, w), dy, dx);
  const base = { band: 0.34, ramp: 0.3, blur: 16, exposure: 0.82, near: 1 };
  const shots = [
    { name: 'wide: the savanna rises', t: 0, move: 0, at: [0.6, 2.2, 0.8], yaw: -4, pitch: 43, dist: 47, drift: { dist: -0.22, yaw: 0.12 } },
    { name: 'the sleeping lion', t: at('R01_nap:2', 0, -1.0), move: 2.6, at: [2.6, 2.3, 2.0], yaw: 6, pitch: 36, dist: 27, drift: { dist: -0.2, yaw: 0.25 } },
    { name: 'his nose and the bubble', t: at('R01_nap:3', 0, -0.9), move: 2.4, at: up(HEAD_S, -0.25, 0.35), yaw: 15, pitch: 27, dist: 13.5, band: 0.4, drift: { dist: -0.07, yaw: 0.2 } },
    { name: 'the mane in the wind', t: at('R01_nap:5', 0, -1.0), move: 2.6, at: [1.6, 2.6, 1.6], yaw: -12, pitch: 38, dist: 31, drift: { dist: -0.1, yaw: -0.5 } },
    { name: 'to the grass by the tree', t: R2.tIn + 0.2, move: 3.4, at: [-6.9, 1.5, 6.9], yaw: -5, pitch: 30, dist: 16, drift: { dist: -0.14, yaw: 0.1 } },
    { name: 'the mouse strolls in', t: t22.t0 - 0.4, move: 2.2, at: mAt(0.8, 0.9, 0.9), yaw: 24, pitch: 25, dist: 9.4, band: 0.44, drift: { dist: -0.05, yaw: 0.3 } },
    { name: 'hopping down the track', t: t23.t0 - 0.3, move: 1.8, at: mAt(1.0, 1.3, 1.0), yaw: 19, pitch: 27, dist: 12, band: 0.42, drift: { dist: 0, yaw: 0.3 } },
    { name: 'what is this? the paw', t: t24.t0 - 1.4, move: 1.6, at: mix3(up(LOOK, 0.9), up(PAW_N, 1.0), 0.5), yaw: 10, pitch: 29, dist: 10.5, band: 0.42, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'up the mane', t: t25.t0 - 0.4, move: 2.2, at: (t) => mix3(up(HEAD_S, 0.5), up(smooth(t, 0.6), 0.5), 0.45), yaw: 3, pitch: 29, dist: 16.5, band: 0.5, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'on top: wow', t: t26.t0 - 1.3, move: 1.6, at: (t) => up(smooth(t, 0.6), 0.45, 0.2), yaw: 9, pitch: 23, dist: 10, band: 0.46, drift: { dist: -0.05, yaw: 0.25 } },
    { name: 'the mane is a slide', t: at('R02_walk:6', 's1', 0.15), move: 2.4, at: up(HEAD_S, 1.75, 0.9), yaw: 16, pitch: 30, dist: 17, band: 0.5, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'down she goes', t: tSlide - 0.35, move: 1.5, at: (t) => mix3(up(HEAD_S, 0.1, 1.3), up(smooth(t, 0.35), 0.5), 0.7), yaw: 18, pitch: 28, dist: 12.5, band: 0.5, drift: { dist: -0.04, yaw: 0.1 } },
    { name: 'an eye opens', t: t27.t0 - 0.5, move: 1.6, at: up(HEAD_S, -0.35, 0.75, 0.2), yaw: 9, pitch: 27, dist: 13, band: 0.46, drift: { dist: -0.1, yaw: -0.1 } },
    { name: 'caught: the two of them', t: R3.tIn + 0.3, move: 2.8, at: [4.7, 2.0, 3.3], yaw: 7, pitch: 35, dist: 22, band: 0.4, drift: { dist: -0.08, yaw: 0.15 } },
    { name: 'the paw and the tail', t: t31.t0 + 0.3, move: 2.2, at: mix3(up(F, 0.9), up(TALK, 0.7), 0.6), yaw: 12, pitch: 33, dist: 11.5, band: 0.44, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'the lion yawns', t: t32.t0 - 0.3, move: 2.0, at: up(HEAD_A, -1.4, 0.7), yaw: 19, pitch: 25, dist: 17.6, band: 0.5, drift: { dist: -0.08, yaw: 0.12 } },
    { name: 'the mouse pleads', t: t33.t0 - 0.2, move: 1.8, at: up(TALK, 0.72, -0.25), yaw: -11, pitch: 26, dist: 7.4, band: 0.46, drift: { dist: -0.03, yaw: 0.35 } },
    { name: 'she trembles', t: t34.t0 + 0.1, move: 2.4, at: up(TALK, 0.78, 0.1), yaw: 9, pitch: 30, dist: 8.8, band: 0.46, drift: { dist: -0.04, yaw: 0.3 } },
    { name: 'paws together', t: t35.t0 - 0.3, move: 1.8, at: up(TALK, 0.8), yaw: 2, pitch: 24, dist: 6.3, band: 0.46, drift: { dist: -0.03, yaw: -0.3 } },
    { name: 'small but strong teeth', t: t36.t0 - 0.4, move: 2.0, at: mix3(up(TALK, 0.9), up(HEAD_A, -1.6), 0.2), yaw: 22, pitch: 22, dist: 8.6, focus: up(TALK, 0.8), band: 0.5, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the lion looks down', t: at('R04_laugh:1', 0, -0.5), move: 2.2, at: up(HEAD_A, -1.5, 0.8), yaw: 14, pitch: 30, dist: 16.2, band: 0.5, drift: { dist: -0.14, yaw: 0.1 } },
    { name: 'the belly laugh', t: tLaugh0 - 1.1, move: 2.0, at: [2.9, 2.6, 2.0], yaw: -1, pitch: 36, dist: 26, band: 0.4, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the paw lifts', t: at('R04_laugh:4', 0, 0.7), move: 2.2, at: mix3(up(F, 1.5), up(TALK, 0.9), 0.5), yaw: 13, pitch: 30, dist: 13.5, band: 0.5, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'go on, then', t: at('R04_laugh:4', 's1', -1.0), move: 1.7, at: up(HEAD_A, -1.3, 0.7), yaw: 15, pitch: 27, dist: 15.6, band: 0.5, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'thank you', t: tOut + 0.35, move: 1.7, at: mAt(0.75, -0.15, 0.4), yaw: -7, pitch: 25, dist: 7.2, band: 0.46, drift: { dist: -0.03, yaw: 0.3 } },
    { name: 'she runs for the grass', t: tRun - 0.3, move: 2.4, at: (t) => { const m = smooth(t, 0.8); return [lerp(m[0], 2.4, 0.3), 1.3, lerp(m[2], 3.6, 0.45)]; }, yaw: -4, pitch: 33, dist: 17, band: 0.5, focus: (t) => up(smooth(t, 0.8), 0.6), drift: { dist: 0, yaw: -0.1 } },
    { name: 'wide: the lion watches her go', t: tRun + 2.7, move: 3.2, at: [-1.2, 2.2, 1.9], yaw: -7, pitch: 41, dist: 38, band: 0.4, drift: { dist: 0.25, yaw: -0.1 } },
    ...late.shots,
  ];

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -3, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, R2.tIn + 0.4, { gain_db: -4, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', R2.tIn + 1.4, t27.t0 - 0.2, { gain_db: -4, fadeIn: 1.5, fadeOut: 0.9 });
  D.loop('music.wolf', R3.tIn + 1.6, tLaugh0 - 0.3, { gain_db: -6, fadeIn: 1.8, fadeOut: 1.4 });
  D.loop('music.home', tLaugh1 + 0.2, END - 0.6, { gain_db: -4, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(R2.tIn + 0.5, 3); flaps(R3.tIn + 0.2, 3, 'paper.fold_down'); flaps(at('R04_laugh:6', 0, -0.75), 2, 'paper.flap_up', -6);
  SNORES.forEach((s, i) => D.sound('wg.snore', s + 0.05, { gain_db: i === 0 ? 0 : i === 2 ? -1 : -5 }));
  D.sound('wc.bubble', t3 + 1.85, { gain_db: -6 }); D.sound('wc.bubble', t3 + 2.85, { gain_db: -6 }); D.sound('wc.bubble', t3 + 3.75, { gain_db: -7 });
  D.sound('wg.pop', tPop, { gain_db: 1 });
  D.sound('amb.gust', at('R01_nap:5', 0, -0.5), { gain_db: -3 });
  for (let k = 0; k < 4; k++) D.sound('foot.pig.grass', hopT(k) + 0.98, { gain_db: 3 });
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', t22.t0 - 0.2 + k * 0.42, { gain_db: -3 });
  D.sound('wc.boing', tHop, { gain_db: -5 }); D.sound('paper.pat', tHop + 0.62, { gain_db: 0 });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', clT(k) + 0.8, { gain_db: -1 });
  D.sound('sm.paper_rustle', clT(1) + 0.3, { gain_db: -2 });
  D.sound('rp.slide', tSlide + 0.1, { gain_db: -1 }); D.sound('rp.slide', tSlide + 0.85, { gain_db: -3, rate: 0.9 }); D.sound('paper.pat', tLand, { gain_db: 1 });
  D.sound('wg.tiptoe', tTip, { gain_db: -2 });
  D.sound('wolf.flop', tSlam - 0.02, { gain_db: 2 }); D.sound('house.brick_hold', tSlam, { gain_db: -2 }); D.sound('tn.squeak', tSlam + 0.22, { gain_db: -2 });
  THUMPS.forEach((th, i) => D.sound('build.brick', th, { gain_db: i === 2 ? -3 : 1 }));
  D.sound('sm.paper_rustle', tPaw, { gain_db: 1 });
  D.sound('ui.pop', tOut + 0.02, { gain_db: 0 });
  D.sound('sm.scurry', tRun + 0.1, { gain_db: -1 }); D.sound('sm.scurry', tRun + 1.3, { gain_db: -3 }); D.sound('sm.scurry', tRun + 2.5, { gain_db: -5 }); D.sound('tn.rustle', tHome - 1.4, { gain_db: -6 });
  D.sound('spk.bird_finch', 2.2, { gain_db: -4 }); D.sound('spk.bird_robin', R2.tIn + 2.6, { gain_db: -5 }); D.sound('spk.bird_finch', tHome + 0.6, { gain_db: -5 });

  late.sounds();

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => (who === 'lion'
    ? [[0, 0, 0.4], [-0.6, 0.27, 0.3], [0.6, 0.27, 0.3], [0, -0.7, 0.7]].map((p) => v3(lion.headPoint(p[0], p[1], p[2], _h)))
    : [[0, 0.28, 0.2], [-0.17, 0.3, 0.2], [0.17, 0.3, 0.2], [0, 0.14, 0.45]].map((p) => v3(mouse.headPoint(p[0], p[1], p[2], _h))));
  return { update, shots, base, shake, speakerPoint, lionAt, mouseAt, spots: { talk: TALK, free: FREE, land: G0, look: LOOK, pawNear: PAW_N, pin: PIN, headAsleep: HEAD_S, headAwake: HEAD_A, farPaw: F, ...late.spots } };
}
