// 토끼와 거북이 / staging: what the cast, the sets, the lens and the sound do at every moment, as pure functions of the
// tale time (every time is taken from the timeline, so a re-timed line moves its action with it).
//   R01-R02  the village path: the turtle strolls in, the rabbit hops in; the challenge
//   R03      the owl postman calls house to house, friends look out of their doors; the course rises; the stands fill
//   R04      the start line: ears up, neck out, the referee's drum, off they go
//   R05-R07  the rabbit dashes over the stone and the stream up the hill, naps under the tree, dreams of a carrot
//   R08-R09  the turtle: the stone, the stream, the hill; tiptoes past the sleeper; dusk; the rooster; the rabbit wakes
//   R10-R11  the finish (a photo finish), the prize-giving on the podium, the party at night
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { X, TRACK_Z, HILL_H, hillY, groundY } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.4,
  leads: { R02_challenge: 2.4, R03_stands: 3.0, R04_start: 3.6, R05_dash: 3.0, R06_shade: 2.6, R07_dream: 3.4, R08_turtle: 3.4, R09_tiptoe: 3.0, R10_finish: 3.0, R11_party: 3.8 },
  pads: { 'R04_start:8': { post: 0.4 }, 'R05_dash:3': { post: 0.4 }, 'R08_turtle:5': { pre: 0.3 }, 'R10_finish:5': { post: 0.5 }, 'R11_party:7': { post: 0.6 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, rabbit, turtle, crit, owl, raccoon, props, world }) {
  const tl = D.timeline, L = (id) => tl.byId[id], at = D.at, END = tl.duration, Sc = (k) => tl.byId[k];
  const t0 = (id) => L(id).t0, t1 = (id) => L(id).t1;
  const TZ = TRACK_Z;

  // ---- the sets ----------------------------------------------------------------------------------------------------------
  stage.wave('village', 0.3, true);
  stage.wave('course', at('R03_stands:5', 0, 0.6), true, { spread: 0.6 });
  stage.wave('drum', at('R04_start:6', 0, 0.3), true);
  stage.wave('dream', Sc('R07_dream').tIn + 0.4, true);
  stage.wave('dream', at('R07_dream:4', 0, 0.2), false);
  stage.wave('podium', Sc('R11_party').tIn + 0.4, true);
  stage.wave('party', at('R11_party:8', 0, -0.4), true);

  // ---- paths: [t, [x, z]] keys; y from the ground (the hill) plus a hop ------------------------------------------------------
  const path = (keys) => track(keys, 'io');
  const S = 1 / 30, N = Math.ceil(END / S) + 2;
  /** Sample a path once: position, distance walked (for the gait), heading. */
  const sampled = (P, { yawHold = 0 } = {}) => {
    const pos = new Float32Array(N * 2), dist = new Float32Array(N), head = new Float32Array(N);
    let d = 0, hd = yawHold;
    for (let i = 0; i < N; i++) {
      const p = P(i * S); pos[i * 2] = p[0]; pos[i * 2 + 1] = p[1];
      if (i) { const dx = p[0] - pos[i * 2 - 2], dz = p[1] - pos[i * 2 - 1], m = Math.hypot(dx, dz); d += m; if (m > 0.004) hd = Math.atan2(dx, dz); }
      dist[i] = d; head[i] = hd;
    }
    const get = (t) => { const f = clamp(t / S, 0, N - 1.001), i = Math.floor(f), k = f - i; return { x: lerp(pos[i * 2], pos[i * 2 + 2], k), z: lerp(pos[i * 2 + 1], pos[i * 2 + 3], k), d: lerp(dist[i], dist[i + 1], k), yaw: head[i], v: (dist[Math.min(N - 1, i + 3)] - dist[Math.max(0, i - 3)]) / (6 * S) }; };
    return get;
  };

  // the rabbit
  const VR = [-56.6, 3.7], VT = [-60.0, 3.9];
  const ST_R = [X.start - 1.2, TZ - 1.0], ST_T = [X.start - 1.2, TZ + 1.0];
  const NAP = [X.tree - 0.9, -1.1];                                      // under the tree, on the hill top
  const DR = [world.DREAM[0], world.DREAM[1] + 1.2 - 0.65];               // on the dream podium's top step
  const RK = [
    [0, [-47, 3.2]], [t0('R01_morning:5') - 0.2, [-47, 3.2]], [t1('R01_morning:5') + 0.2, VR],
    [Sc('R04_start').tIn, VR], [Sc('R04_start').tIn + 0.01, ST_R], [t0('R04_start:9') + 0.3, ST_R], [t0('R04_start:9') + 2.0, [X.start + 18, TZ - 0.6]],
    [Sc('R05_dash').tIn, [X.start + 4, TZ - 0.6]], [t0('R05_dash:1'), [X.start + 6, TZ - 0.6]], [t0('R05_dash:2') + 0.2, [X.stone - 4, TZ - 0.6]],
    [t0('R05_dash:2') + 3.2, [X.stream + 4, TZ - 0.6]], [t0('R05_dash:3') + 0.4, [X.top0 - 1, TZ - 0.6]], [t1('R05_dash:3') - 0.3, [NAP[0] - 0.4, NAP[1] + 0.6]],
    [t0('R06_shade:1') + 1.2, [NAP[0] - 0.4, NAP[1] + 0.6]], [t0('R06_shade:1') + 2.6, NAP],
    [t1('R09_tiptoe:7'), NAP], [Sc('R10_finish').tIn, [X.tree + 1, TZ - 0.9]], [t0('R10_finish:3') + 0.2, [X.tree + 1.5, TZ - 0.9]], [t1('R10_finish:3'), [X.finish - 4.5, TZ - 0.9]],
    [t1('R10_finish:4'), [X.finish - 2.6, TZ - 0.9]], [t1('R10_finish:5'), [X.finish - 0.6, TZ - 0.9]],
    [Sc('R11_party').tIn, [X.finish + 0.8, TZ - 0.6]], [t0('R11_party:5') - 0.3, [X.finish + 0.8, TZ - 0.6]], [t1('R11_party:5') + 0.8, [X.podium - 2.4, 0.9]],
    [t0('R11_party:8') - 0.3, [X.podium - 2.4, 0.9]], [t0('R11_party:8') + 1.6, [X.finish + 0.4, 1.0]],
  ];
  const rP = sampled(path(RK), { yawHold: -Math.PI / 2 });
  // the turtle
  const TK = [
    [0, [-67, 4.4]], [t0('R01_morning:1') - 0.4, [-67, 4.4]], [t1('R01_morning:3'), VT],
    [Sc('R04_start').tIn, VT], [Sc('R04_start').tIn + 0.01, ST_T], [t0('R04_start:9') + 1.2, ST_T], [t0('R04_start:9') + 3.6, [ST_T[0] + 0.5, ST_T[1]]],
    [Sc('R08_turtle').tIn, [X.stone - 9, TZ + 0.4]], [t1('R08_turtle:3'), [X.stone - 2.6, TZ + 0.4]], [t0('R08_turtle:5'), [X.stone - 2.4, TZ + 0.4]], [t1('R08_turtle:5'), [X.stone + 2.4, TZ + 0.4]],
    [t0('R08_turtle:6') + 1.0, [X.stream - 3.0, TZ + 0.5]], [t1('R08_turtle:7'), [X.stream + 2.4, TZ + 0.5]], [t1('R08_turtle:8'), [X.stream + 4.2, TZ + 0.5]],
    [t1('R08_turtle:9'), [X.hill0 - 0.5, TZ + 0.5]], [t1('R08_turtle:10'), [X.top0 - 1.4, TZ + 0.5]], [t1('R08_turtle:11'), [X.top0 + 0.4, TZ + 0.5]],
    [Sc('R09_tiptoe').tIn, [X.top0 + 0.4, TZ + 0.5]], [t1('R09_tiptoe:1'), [X.tree - 3.2, TZ + 0.5]], [t1('R09_tiptoe:2'), [X.tree - 2.8, TZ + 0.5]], [t1('R09_tiptoe:3'), [X.tree + 0.6, TZ + 0.5]],
    [t1('R09_tiptoe:4'), [X.tree + 2.6, TZ + 0.5]], [t1('R09_tiptoe:7'), [X.top1 + 1.6, TZ + 0.5]],
    [Sc('R10_finish').tIn, [X.finish - 4.4, TZ + 0.6]], [t1('R10_finish:3'), [X.finish - 2.3, TZ + 0.6]], [t0('R10_finish:5') + 0.6, [X.finish - 2.3, TZ + 0.6]], [t1('R10_finish:5') - 0.4, [X.finish - 1.0, TZ + 0.6]],
    [Sc('R11_party').tIn, [X.finish - 0.6, TZ + 0.6]], [t0('R11_party:1') + 0.2, [X.finish - 0.6, TZ + 0.6]], [t1('R11_party:1') - 0.6, [X.podium, 0.2]], [t1('R11_party:1'), [X.podium, -1.85]],
    [t0('R11_party:8') - 0.2, [X.podium, -1.85]], [t0('R11_party:8') + 0.5, [X.podium, 0.3]], [t0('R11_party:8') + 2.2, [X.finish + 3.0, 1.0]],
  ];
  const tP = sampled(path(TK), { yawHold: Math.PI / 2 });
  const tOnPodium = (t) => t >= t1('R11_party:1') - 0.05 && t < t0('R11_party:8') + 0.2;

  // ---- the rabbit's pose ----------------------------------------------------------------------------------------------------
  const sp = (t, who) => { const s = D.speaking(t); return s && s.who === who ? s : null; };
  const tLie = t0('R06_shade:1') + 1.2, tWake = at('R09_tiptoe:7', 0, 0.6), tDream0 = Sc('R07_dream').tIn + 0.4, tDream1 = at('R07_dream:4', 0, 0.2);
  const asleep = (t) => (t >= tLie + 1.4 && t < tWake) && !(t >= tDream0 && t < tDream1);
  const RFACE = steps([
    [0, 'happy'], [t0('R02_challenge:2'), 'laugh'], [t0('R02_challenge:3'), 'smug'], [t0('R02_challenge:4'), 'happy'], [t0('R02_challenge:7'), 'happy'],
    [Sc('R04_start').tIn, 'happy'], [t0('R04_start:3'), 'laugh'], [t1('R04_start:3') + 0.4, 'happy'], [t0('R04_start:7'), 'run'], [t0('R04_start:9'), 'run'],
    [t0('R05_dash:3'), 'happy'], [t0('R05_dash:4'), 'happy'], [t0('R05_dash:5'), 'smug'], [t0('R05_dash:6'), 'drowsy'], [at('R05_dash:6', 0, 0.06), 'yawn'], [at('R05_dash:6', 0, 0.3), 'drowsy'],
    [Sc('R06_shade').tIn, 'drowsy'], [at('R06_shade:1', 0, 0.45), 'yawn'], [at('R06_shade:1', 0, 0.8), 'drowsy'], [t0('R06_shade:4'), 'sleep'],
    [tDream0, 'laugh'], [t0('R07_dream:3'), 'dream'], [tDream1, 'sleep'],
    [tWake, 'startled'], [Sc('R10_finish').tIn, 'run'], [Sc('R11_party').tIn, 'sheepish'], [t0('R11_party:7'), 'laugh'], [t0('R11_party:8'), 'laugh'],
  ]);
  const rabbitAt = (t) => {
    const p = rP(t), s = sp(t, 'rabbit'), dream = t >= tDream0 && t < tDream1;
    let x = p.x, z = p.z, y = groundY(x, z), yaw = deg(p.yaw), face = RFACE(t), open = s ? s.open : false;
    const moving = p.v > 0.25, fast = p.v > 1.6, ph = p.d / (fast ? 1.25 : 0.55);
    let pose = { tail: 8 * Math.sin(t * 3) };
    if (moving) {
      const hopH = fast ? 0.55 : 0.32, a = Math.abs(Math.sin(Math.PI * ph));
      const leap = (cx, w, h) => { const d = Math.abs(x - cx) / w; return d < 1 ? h * Math.cos(Math.PI / 2 * d) : 0; };   // "돌멩이도 개울도 폴짝폴짝": one big leap over each
      const over = fast && Math.abs(z - TZ) < 2.5 ? Math.max(leap(X.stone, 2.2, 1.9), leap(X.stream, 3.0, 1.3)) : 0;
      y += Math.max(hopH * a, over); pose = { ...pose, lean: fast ? 18 : 8, tuck: a, step: Math.sin(Math.PI * ph), armL: [fast ? 60 * a : 25 * a, 0], armR: [fast ? 60 * a : 25 * a, 0], ear: fast ? -26 : -8, headYaw: clamp(-yaw, -60, 60) * 0.6 };
    } else {
      // standing: cheat out to the lens; in a talk, turned to the other
      const talkYaw = t < Sc('R03_stands').tIn ? -50 : t > Sc('R11_party').tIn ? -40 : null;
      if (talkYaw !== null) yaw = talkYaw;
      else if (t >= t0('R05_dash:4') && t < t1('R05_dash:4')) yaw = lerp(-90, -150, pulse(t, t0('R05_dash:4'), t1('R05_dash:4'), 0.5, 0.6));
      else if (Math.abs(yaw) > 60) yaw = yaw > 0 ? 40 : -40;
      pose = { ...pose, headYaw: clamp(-yaw, -70, 70) * 0.8 + (s ? 4 * Math.sin(t * 2.3) : 0), headPitch: -4 + (s ? -3 * s.level : 0) };
      if (s) pose.lean = -2 * s.level;
    }
    // story beats
    const hopNow = (a, b) => { const k = pulse(t, a, b, 0.05, 0.05); return k; };
    if (t >= t0('R01_morning:6') && t < t1('R01_morning:6')) { const k = Math.abs(Math.sin((t - t0('R01_morning:6')) * 5.5)); y += 0.35 * k; pose.armL = [130, -10]; pose.armR = [20, 0]; pose.tuck = k; }
    if (t >= t0('R02_challenge:2') && t < t1('R02_challenge:2')) { pose.armL = [70, 50]; pose.headRoll = 6 * Math.sin(t * 9); pose.lean = 4 * Math.sin(t * 9); }
    if (t >= at('R02_challenge:3', 's1') && t < at('R02_challenge:3', 'e1')) { pose.armR = [95, 0]; }
    if (t >= t0('R02_challenge:7') && t < t1('R02_challenge:7') + 0.3) { const k = Math.abs(Math.sin((t - t0('R02_challenge:7')) * 5)); y += 0.3 * k; pose.armL = [150, -5]; pose.armR = [150, -5]; }
    const stretch = pulse(t, t0('R04_start:3') + 0.4, t1('R04_start:3') + 0.6, 0.4, 0.4);
    if (stretch > 0.02) { pose.long = stretch > 0.5; pose.armL = [165 * stretch, -10]; pose.armR = [165 * stretch, -10]; pose.ear = 8 * stretch; pose.lean = -6 * stretch; }
    const warm = pulse(t, t0('R04_start:2'), t1('R04_start:2'), 0.3, 0.3); if (warm > 0.02) { pose.sway = 10 * warm * Math.sin(t * 6); pose.armL = [60 * warm, 30]; pose.armR = [60 * warm, 30]; }
    if (t >= t0('R04_start:7') && t < t0('R04_start:9') + 0.3) { yaw = 90; pose = { ...pose, lean: 16, armL: [-3, 0], armR: [40, 0], headYaw: -35, ear: -10 }; }
    if (t >= t0('R05_dash:6') && t < t1('R05_dash:6')) { const y1 = pulse(t, t0('R05_dash:6'), t0('R05_dash:6') + 3.4, 0.6, 0.8); pose.armL = [150 * y1, -20]; pose.armR = [150 * y1, -20]; pose.lean = -8 * y1; pose.headPitch = -14 * y1 + 6 * (1 - y1); pose.ear = -18; }
    let lie = 0;
    if (t >= tLie && t < tWake && !dream) lie = ease.io(clamp((t - tLie) / 1.2));
    if (t >= tWake && t < Sc('R10_finish').tIn) { const k = clamp((t - tWake) / 0.35); lie = 1 - ease.out(k); if (k < 1) y += 0.6 * Math.sin(Math.PI * k); yaw = 12; pose = { ...pose, armL: [120, -20], armR: [120, -20], ear: 16, headYaw: -8, headPitch: -6 }; }
    if (t >= Sc('R10_finish').tIn) {
      if (t >= t1('R10_finish:5') - 0.1) { pose = { ...pose, lean: 0, armL: [40, 20], armR: [40, 20], ear: -6 }; }
    }
    if (dream) {
      x = DR[0]; z = DR[1]; y = 1.6; yaw = 0; lie = 0;
      const cheer = Math.abs(Math.sin((t - tDream0) * 3));
      pose = { armL: [150, -10], armR: [150, -10], ear: 10, y: 0, headYaw: 0, headPitch: -6, tail: 10 * Math.sin(t * 4) };
      if (t >= t0('R07_dream:2')) { pose.armR = [80, 30]; pose.armL = [150, -10]; }
      if (t >= t0('R07_dream:3')) { pose.armL = [70, 40]; pose.armR = [70, 40]; pose.headPitch = 6; }
      y += 0.08 * cheer * (t < t0('R07_dream:2') ? 1 : 0);
    }
    if (t >= t0('R11_party:6') && t < t1('R11_party:6')) { pose.headPitch = 8; pose.armL = [30, 40]; pose.armR = [30, 40]; pose.headRoll = 5; }
    if (t >= t0('R11_party:8')) { const k = Math.abs(Math.sin(t * 4)); pose.armL = [140, -10]; pose.armR = [140 * k, -10]; if (t > t0('R11_party:9')) y += 0.2 * k; }
    // lying down under the tree: on his side, his face to the lens
    const vis = t >= t0('R01_morning:5') - 0.25 && !(t >= Sc('R03_stands').tIn && t < Sc('R04_start').tIn);
    return { x, y, z, yaw, face, open, pose, lie, vis };
  };
  // ---- the turtle's pose -----------------------------------------------------------------------------------------------------
  const TFACE = steps([
    [0, 'happy'], [t0('R02_challenge:2'), 'calm'], [t0('R02_challenge:4'), 'happy'], [t0('R02_challenge:5'), 'calm'],
    [Sc('R04_start').tIn, 'happy'], [t0('R04_start:4'), 'effort'], [t1('R04_start:4') + 0.3, 'joy'], [t0('R04_start:6'), 'happy'], [t0('R04_start:9'), 'effort'],
    [Sc('R08_turtle').tIn, 'calm'], [t0('R08_turtle:4'), 'wow'], [t0('R08_turtle:5'), 'effort'], [at('R08_turtle:5', 's1'), 'joy'], [t0('R08_turtle:6'), 'wow'], [t0('R08_turtle:7'), 'joy'], [t0('R08_turtle:9'), 'calm'], [t0('R08_turtle:10'), 'effort'], [at('R08_turtle:11', 's1'), 'joy'],
    [Sc('R09_tiptoe').tIn, 'calm'], [t0('R09_tiptoe:2'), 'hush'], [t0('R09_tiptoe:4'), 'happy'], [t0('R09_tiptoe:5'), 'calm'],
    [Sc('R10_finish').tIn, 'effort'], [t1('R10_finish:5') - 0.3, 'wow'], [t0('R10_finish:8'), 'joy'], [Sc('R11_party').tIn, 'happy'], [t0('R11_party:3'), 'joy'], [t0('R11_party:6'), 'calm'], [t0('R11_party:7'), 'joy'],
  ]);
  const swimming = (t) => t >= t0('R08_turtle:6') + 1.0 && t < t1('R08_turtle:7') + 0.1;
  const turtleAt = (t) => {
    const p = tP(t), s = sp(t, 'turtle');
    let x = p.x, z = p.z, y = groundY(x, z), yaw = deg(p.yaw), face = TFACE(t), open = s ? s.open : false;
    const moving = p.v > 0.05, ph = p.d / 0.32;
    const pose = { neck: 0.35, crawl: ph, stride: moving ? 1 : 0, headYaw: 0, headPitch: 0, medal: t >= at('R11_party:3', 0, 0.5) };
    if (!moving) {
      const talkYaw = t < Sc('R03_stands').tIn ? 50 : null;
      if (talkYaw !== null) yaw = talkYaw;
      pose.headYaw = clamp(-yaw, -75, 75) * 0.8; pose.headPitch = s ? -3 * s.level : 0;
    } else pose.headYaw = clamp(-yaw, -60, 60) * 0.35;
    // over the stone: up and down its back
    if (t >= t0('R08_turtle:5') && t < t1('R08_turtle:5')) { const u = clamp((x - (X.stone - 1.6)) / 3.2); y += 1.05 * Math.sin(Math.PI * u); pose.lean = 22 * Math.cos(Math.PI * u); pose.neck = 0.7; }
    if (swimming(t)) { const k = Math.min(clamp((t - t0('R08_turtle:6') - 1.0) / 0.6), clamp((t1('R08_turtle:7') + 0.1 - t) / 0.4)); y -= 0.42 * k; pose.swim = true; pose.bob = 0.05 * Math.sin(t * 3); pose.neck = 0.6; pose.lean = 6; }
    if (x > X.hill0 && x < X.hill1 && moving) pose.lean = (hillY(x + 0.5) - hillY(x - 0.5)) * 18;
    const neckK = pulse(t, t0('R04_start:4') + 0.3, t1('R04_start:5') + 0.3, 0.6, 0.6); if (neckK > 0.01) { pose.neck = 0.35 + 0.65 * neckK; pose.headPitch = -14 * neckK; }
    if (t >= t0('R09_tiptoe:3') && t < t1('R09_tiptoe:3')) { pose.stride = 0.5; pose.headYaw = -50; pose.neck = 0.15; }
    if (t >= t0('R10_finish:4') && t < t1('R10_finish:5')) { pose.neck = 0.65; pose.headPitch = -6; }
    if (t >= t1('R10_finish:5') - 0.4 && t < Sc('R11_party').tIn) pose.neck = 0.9;
    if (tOnPodium(t)) { y = 1.6; if (t < t1('R11_party:1') + 0.4) { const k = clamp((t - t1('R11_party:1') + 0.6) / 0.6); y = 1.6 * ease.out(k); } yaw = 0; pose.headYaw = 0; }
    if (t >= t0('R11_party:3') && t < t1('R11_party:4')) { pose.neck = 0.6; pose.headPitch = -10; y += 0.1 * Math.abs(Math.sin((t - t0('R11_party:3')) * 5)) * (t < t1('R11_party:3') ? 1 : 0); }
    if (t >= t0('R11_party:8') + 2.2) { yaw = -30; pose.headYaw = 20; y += 0.12 * Math.abs(Math.sin(t * 4)) * (t > t0('R11_party:9') ? 1 : 0); }
    const vis = !(t >= Sc('R03_stands').tIn && t < Sc('R04_start').tIn) && !(t >= Sc('R05_dash').tIn && t < Sc('R08_turtle').tIn);
    return { x, y, z, yaw, face, open, pose, vis };
  };

  // ---- the friends -------------------------------------------------------------------------------------------------------------
  const seat = (stands, k, dx) => [stands[0] + dx, 0.7 * (k + 1), stands[1] - 1.4 * k - 0.7];
  const SEATS = { duck: [0, -3.4], pig: [0, 0], dog: [0, 3.4], cow: [1, -2.2], sheep: [1, 1.8], chicken: [2, -1.6], cat: [2, 2.0] };
  const ORDER = Object.keys(SEATS);
  const DOORS = { duck: 0, cow: 1, pig: 2, dog: 3 }, SQUARE = { chicken: [-46.5, -1.6], sheep: [-44.8, -0.8], cat: [-43.2, -1.8] };
  const tVillage = at('R03_stands:3', 0, 1.6), tToA = at('R03_stands:5', 0, 1.8), tToB = Sc('R05_dash').tIn;
  const critAt = (kind, i, t) => {
    let p, vis = true, yaw = 0, pose = { y: 0 };
    if (t < tToA) {
      const tShow = DOORS[kind] !== undefined ? tVillage + DOORS[kind] * 0.9 : t0('R03_stands:4') + 0.3 + ORDER.indexOf(kind) * 0.35 - 1.6;
      if (t < tShow || t < Sc('R03_stands').tIn) return { vis: false };
      const pop = clamp((t - tShow) / 0.35);
      if (DOORS[kind] !== undefined) { const [hx, hz] = world.HOUSES[DOORS[kind]]; p = [hx + (DOORS[kind] % 2 ? 0.0 : 0.0), 0, hz + 0.45]; } else { const q = SQUARE[kind]; p = [q[0], 0, q[1]]; }
      pose = { y: 0.25 * Math.sin(Math.PI * pop), arms: 40 * pop, cheer: pop < 1 || t < tShow + 1.2 };
    } else {
      const st = t < tToB ? world.STANDS.a : world.STANDS.b, [k, dx] = SEATS[kind]; p = seat(st, k, dx);
      if (t >= tToB && t < Sc('R09_tiptoe').tIn) vis = false;
      const wave = (a, b, lag) => pulse(t, a + lag, b + lag, 0.25, 0.35);
      const lagX = (dx + 4) * 0.18;
      let stand = 0, cheer = false, lean = 0, arms = 0;
      const win = (a, b) => t >= a && t < b;
      if (win(t0('R03_stands:7'), t1('R03_stands:8') + 0.4)) { stand = wave(t0('R03_stands:7'), t1('R03_stands:8') + 0.4, lagX * 0.5); cheer = true; arms = 150 * stand; }
      if (win(t0('R04_start:5'), t1('R04_start:5'))) { cheer = true; arms = 90 * Math.abs(Math.sin(t * 5)); }
      if (win(t0('R04_start:7'), t0('R04_start:8') + 0.3)) lean = 18;
      if (win(t0('R04_start:8') + 0.4, t1('R04_start:9') + 0.4)) { stand = 1; cheer = true; arms = 150 * Math.abs(Math.sin(t * 4 + i)); }
      if (win(t0('R10_finish:1'), t0('R10_finish:2'))) lean = 22;
      if (win(t0('R10_finish:2'), Sc('R11_party').tIn)) { stand = 1; cheer = t < t0('R10_finish:6') || t >= t0('R10_finish:8'); arms = 150 * Math.abs(Math.sin(t * 4 + i)); lean = t < t0('R10_finish:6') ? 10 : 0; }
      if (win(t0('R11_party:2'), t1('R11_party:2') + 1)) { stand = wave(t0('R11_party:2'), t0('R11_party:2') + 1.6, lagX * 0.45) + wave(t0('R11_party:2') + 2.4, t0('R11_party:2') + 4.0, lagX * 0.45); cheer = stand > 0.3; arms = 170 * stand; }
      if (t >= t0('R11_party:8')) { cheer = true; arms = 120 + 40 * Math.sin(t * 9 + i); stand = 0.4; }
      if (kind === 'chicken' && win(t0('R09_tiptoe:6'), t1('R09_tiptoe:6'))) { stand = 1; cheer = t > at('R09_tiptoe:6', 0.7); arms = 120 * Math.abs(Math.sin(t * 10)); }
      pose = { y: 0.28 * stand, lean, arms, cheer, headRoll: cheer ? 6 * Math.sin(t * 7 + i) : 0, headYaw: 0 };
    }
    return { p, vis, yaw, pose };
  };
  // the owl postman: house to house with the letters (R03), on the stands, then the blanket and the lullaby (R06)
  const OWL = (() => {
    const H0 = world.HOUSES, keys = [[Sc('R03_stands').tIn, [-80, 6.5, -2]]];
    const tA = t0('R03_stands:1'), tB = t1('R03_stands:3');
    H0.slice(0, 4).forEach(([hx, hz], k) => { const tk = lerp(tA, tB - 1.2, (k + 0.5) / 4); keys.push([tk - 0.6, [hx - 1.4, 3.6, hz + 1.6]], [tk + 0.4, [hx - 0.9, 2.0, hz + 1.1]]); });
    keys.push([tToA - 0.1, [-41, 5, -1]], [tToA, [...seat(world.STANDS.a, 2, 4.4)]]);
    keys.push([tToB - 0.05, [...seat(world.STANDS.a, 2, 4.4)]], [tToB, [X.tree - 14, 7, -6]], [t0('R06_shade:2'), [X.tree - 12, 7.5, -6]], [at('R06_shade:2', 0, 1.6), [NAP[0] + 0.3, HILL_H + 1.7, NAP[1] + 0.2]], [at('R06_shade:2', 0, 2.6), [X.tree + 1.4, HILL_H + 0.05, -2.2]]);
    keys.push([Sc('R09_tiptoe').tIn - 0.1, [X.tree + 1.4, HILL_H + 0.05, -2.2]], [Sc('R09_tiptoe').tIn, [...seat(world.STANDS.b, 2, 4.4)]]);
    return track(keys, 'io');
  })();
  const owlAt = (t) => {
    if (t < Sc('R03_stands').tIn) return { vis: false };
    const p = OWL(t), q = OWL(t + 0.1), flying = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) > 0.02 && p[1] > 0.5 + groundY(p[0], p[2]) * 0;
    const sing = t >= t0('R06_shade:3') && t < t1('R06_shade:4');
    const flap = flying ? Math.sin(t * 16) : 0, yaw = flying ? deg(Math.atan2(q[0] - p[0], q[2] - p[2])) * 0.5 : sing ? -30 : 0;
    const knock = pulse(t, t0('R03_stands:3') + 0.1, t0('R03_stands:3') + 1.0, 0.1, 0.2);
    return { vis: !(t >= tToB && t < tToB + 0.01), p, yaw, pose: { armL: flying ? 60 + 60 * flap : sing ? 40 + 30 * Math.sin(t * 2) : 10, armR: flying ? 60 + 60 * flap : sing ? 40 + 30 * Math.sin(t * 2 + 1) : 60 * knock * Math.abs(Math.sin(t * 14)), spread: flying ? 40 : 0, cheer: sing && Math.sin(t * 3) > -0.2, headRoll: sing ? 10 * Math.sin(t * 1.6) : 0, lean: flying ? 20 : 0 } };
  };
  // the raccoon referee: brings the drum and beats it (R04), at the finish line (R10), brings the medal (R11)
  const RAC = track([[0, [X.start - 9, -1.0]], [t0('R04_start:6') - 0.2, [X.start - 9, -1.0]], [t1('R04_start:6'), [X.start - 4.0, -1.2]], [Sc('R05_dash').tIn, [X.start - 4.0, -1.2]], [Sc('R05_dash').tIn + 0.01, [X.finish + 1.2, TZ + 3.9]],
    [t0('R11_party:3') - 0.8, [X.finish + 1.2, TZ + 3.9]], [t0('R11_party:3') + 0.3, [X.podium + 1.6, 0.3]], [t0('R11_party:8') - 0.2, [X.podium + 1.6, 0.3]], [t0('R11_party:8') + 1.4, [X.finish - 1.75, 0.7]]], 'io');
  const racAt = (t) => {
    const p = RAC(t), q = RAC(t + 0.1), moving = Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.01;
    const vis = t >= t0('R04_start:6') - 0.2 && !(t >= Sc('R05_dash').tIn && t < Sc('R10_finish').tIn);
    const beat = t >= at('R04_start:8', 0, -0.1) && t < at('R04_start:8', 0, 2.2) || (t >= t0('R11_party:9') && t < t1('R11_party:9'));
    const b = beat ? Math.abs(Math.sin(t * 9)) : 0;
    return { vis, p: [p[0], 0, p[1]], yaw: moving ? deg(Math.atan2(q[0] - p[0], q[1] - p[1])) : t < Sc('R05_dash').tIn || t >= t0('R11_party:8') ? -60 : -20,
      pose: { y: moving ? 0.08 * Math.abs(Math.sin(t * 10)) : 0, armL: beat ? 40 + 90 * b : moving ? 20 * Math.sin(t * 10) : 10, armR: beat ? 40 + 90 * (1 - b) : t >= t0('R11_party:3') - 0.8 && t < t1('R11_party:3') ? 100 : 10, cheer: beat || (t >= t0('R10_finish:8') && t < Sc('R11_party').tIn) } };
  };

  // ---- props --------------------------------------------------------------------------------------------------------------------
  const letter = props.letter(), blanket = props.blanket(), photo = props.photo(), flash = props.flash();
  const fish = ['#f09a5b', '#f2c84e', '#e36b5c'].map((c) => props.fish(c));
  const conf = props.confetti(70);
  const tBlanket = at('R06_shade:2', 0, 1.7);
  const sun = props.sun(14), cloud = props.cloud(14);
  // the sun: rises over the village (R01:2), stands over the course, sets at dusk (R09:5); the cloud covers it (R06:5)
  const SUN = (t) => {
    if (t < Sc('R03_stands').tIn + 1) { const k = ease.io(clamp((t - t0('R01_morning:2')) / 3.5)); return [-61, 2.5 + 7 * k, -24]; }
    if (t < t0('R09_tiptoe:5')) return [X.tree - 5, 10, -17];
    const k = ease.io(clamp((t - t0('R09_tiptoe:5')) / 4)); return [X.tree - 5 + 10 * k, 10 - 7.5 * k, -17];
  };
  const CLOUD = (t) => { const k = ease.io(clamp((t - t0('R06_shade:5')) / 4.5)) - ease.io(clamp((t - Sc('R08_turtle').tIn) / 3)); return [X.tree - 16 + 11 * k, 10.4, -15.6]; };

  // ---- one moment ---------------------------------------------------------------------------------------------------------------
  let moodKey = '';
  const LATE = ['drum', 'dream', 'podium', 'party'].map((n) => stage.sets[n]).flat();   // sets that wait folded: off the page until they rise
  const update = (t) => {
    for (const h of LATE) h.group.visible = (h.p ?? 0) > 0.002;
    const r = rabbitAt(t);
    rabbit.group.visible = r.vis;
    rabbit.group.position.set(r.x, r.y, r.z);
    rabbit.group.rotation.set(0, rad(r.yaw), 0);
    if (r.lie > 0) {                                                   // on his side, the face to the lens, the head to the left
      rabbit.group.rotation.set(0, 0, rad(-82 * r.lie), 'ZYX');
      rabbit.group.position.y = r.y + 0.42 * r.lie;
      r.pose = { ...r.pose, headYaw: 0, headPitch: 0, armL: [4, 0], armR: [4, 0], ear: -30 * r.lie, lean: 0, y: 0, breath: 0 };
      if (asleep(t)) { r.pose.tail = 0; rabbit.inner.position.y = 0.02 * Math.sin(t * 2.2); }
    } else rabbit.inner.position.y = 0;
    rabbit.setFace(r.face, r.open); rabbit.pose(r.pose);
    const tu = turtleAt(t);
    turtle.group.visible = tu.vis; turtle.group.position.set(tu.x, tu.y, tu.z); turtle.group.rotation.y = rad(tu.yaw);
    turtle.setFace(tu.face, tu.open); turtle.pose(tu.pose);
    ORDER.forEach((k, i) => { const c = critAt(k, i, t), m = crit[k]; m.group.visible = c.vis !== false; if (c.vis === false) return; m.group.position.set(...c.p); m.group.rotation.y = rad(c.yaw || 0); m.pose(c.pose); });
    const o = owlAt(t); owl.group.visible = o.vis !== false; if (o.vis !== false) { owl.group.position.set(...o.p); owl.group.rotation.y = rad(o.yaw); owl.pose(o.pose); }
    const ra = racAt(t); raccoon.group.visible = ra.vis; if (ra.vis) { raccoon.group.position.set(...ra.p); raccoon.group.rotation.y = rad(ra.yaw); raccoon.pose(ra.pose); }
    // the letter in the owl's feet, until the friends have theirs
    letter.visible = t >= Sc('R03_stands').tIn && t < t1('R03_stands:4'); if (letter.visible) { letter.position.set(o.p[0], o.p[1] - 0.15, o.p[2] + 0.25); letter.rotation.set(0, 0, 0.2 * Math.sin(t * 3)); }
    // the blanket on the sleeper
    blanket.visible = t >= tBlanket - 1.0 && t < tWake && !(t >= tDream0 && t < tDream1);
    if (blanket.visible) {
      const k = clamp((t - (tBlanket - 1.0)) / 1.0), hp = rabbit.headPoint(0, 0.2, 0.15);
      if (k < 1) blanket.position.set(o.p[0], o.p[1] - 0.25, o.p[2] + 0.3); else blanket.position.set(NAP[0] + 0.5, HILL_H + 0.05, NAP[1] + 0.32);
      blanket.rotation.set(0, 0, 0); blanket.scale.setScalar(0.62);
      if (k >= 1) blanket.position.y += 0.015 * Math.sin(t * 2.2);
    }
    { const sp_ = SUN(t); sun.visible = t < at('R11_party:8', 0, -0.5); sun.position.set(sp_[0], sp_[1] - 14, sp_[2]); const cp = CLOUD(t); cloud.visible = t >= t0('R06_shade:5') - 0.2 && t < Sc('R08_turtle').tIn + 3.2; cloud.position.set(cp[0], cp[1] - 14, cp[2]); }   // the dowels go down into the page
    // fish in the stream
    fish.forEach((f, i) => {
      const tj = t0('R08_turtle:7') + i * 1.3, d = (t - tj) % 2.6, on = t >= tj && t < t1('R08_turtle:8');
      f.visible = on && d < 0.9; if (!f.visible) return; const u = d / 0.9;
      f.position.set(X.stream - 1.2 + i * 1.1 + u * 0.8, 0.06 + 0.9 * Math.sin(Math.PI * u), TZ + 1.8 + i * 0.5); f.rotation.set(0, 0, 0.9 - 1.8 * u);
    });
    // the photo finish
    flash.visible = t >= at('R10_finish:6', 0, 0.02) && t < at('R10_finish:6', 0, 0.3); if (flash.visible) flash.position.set(X.finish + 2.2, 3.4, TZ + 2.4);
    photo.visible = t >= at('R10_finish:7', 0, 0.35) && t < Sc('R11_party').tIn; if (photo.visible) { const k = ease.back(clamp((t - at('R10_finish:7', 0, 0.35)) / 0.5)); photo.position.set(X.finish + 0.4, 2.6 + 0.4 * k, TZ - 1.6); photo.rotation.set(0, 0, rad(4 * Math.sin(t * 1.5)) + (1 - k) * 0.8); photo.scale.setScalar(Math.max(0.01, k)); }
    if (t >= at('R10_finish:8', 0, 0) && t < at('R10_finish:8', 0, 7)) conf.at(t, at('R10_finish:8', 0, 0), X.finish, 0, TZ - 1);
    else if (t >= at('R11_party:10', 0, -0.3)) conf.at(t, at('R11_party:10', 0, -0.3), X.finish + 2, 0, 1);
    else if (t >= tDream0 + 1 && t < tDream1) conf.at(t, tDream0 + 1, world.DREAM[0], 1.5, world.DREAM[1] + 1);
    else conf.group.visible = false;
    // the light: day; dusk from "해가 뉘엿뉘엿"; night for the party
    const k1 = clamp((t - t0('R09_tiptoe:5')) / 3.5), k2 = clamp((t - at('R11_party:8', 0, -0.6)) / 3.0);
    const key = k2 > 0 ? `n${k2.toFixed(2)}` : `d${(k1 * 0.85).toFixed(2)}`;
    if (key !== moodKey) { moodKey = key; if (k2 > 0) H.mixMood('golden', 'night', k2); else H.mixMood('day', 'golden', k1 * 0.85); }
  };

  // ---- the lens: one continuous path --------------------------------------------------------------------------------------------
  const hr = (t) => { const r = rabbitAt(t); return [r.x, r.y + 1.3, r.z]; };
  const ht = (t) => { const u = turtleAt(t); return [u.x, u.y + 0.85, u.z]; };
  const avg = (f, t, w = 0.6) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = f(t - w * i / 4); o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };
  const R_ = (dy = 0) => (t) => { const p = avg(hr, t); return [p[0], p[1] + dy - 0.4, p[2]]; };
  const T_ = (dy = 0) => (t) => { const p = avg(ht, t); return [p[0], p[1] + dy - 0.3, p[2]]; };
  const BOTH = (dy = 0) => (t) => { const a = avg(hr, t), b = avg(ht, t); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + dy - 0.4, (a[2] + b[2]) / 2]; };
  const SA = [world.STANDS.a[0], 1.6, world.STANDS.a[1] - 1.2], SB = [world.STANDS.b[0], 1.6, world.STANDS.b[1] - 1.2];
  const shot = (name, t, at_, { yaw = 0, pitch = 22, dist = 12, move = 2.0, band = 0.42, focus = null, drift = { dist: -0.06, yaw: 0.15 } } = {}) => ({ name, t, move, at: at_, yaw, pitch, dist, band, focus, drift });
  const W = (x, y, z) => [x, y, z];
  const shots = [
    shot('wide: the village rises', 0, W(-60, 2.0, -2), { yaw: -6, pitch: 34, dist: 40, move: 0, band: 0.36, drift: { dist: -0.25, yaw: 0.1 } }),
    shot('the turtle strolls in', t0('R01_morning:2') - 0.4, T_(0.2), { yaw: 10, pitch: 22, dist: 13, band: 0.44 }),
    shot('hello, turtle', t0('R01_morning:4') - 0.8, T_(0.1), { yaw: 6, pitch: 18, dist: 8.5, band: 0.46 }),
    shot('the rabbit hops in', t0('R01_morning:5') - 0.2, BOTH(0.3), { yaw: -4, pitch: 22, dist: 17, band: 0.44 }),
    shot('hello, rabbit', t0('R01_morning:6') - 0.5, R_(0.2), { yaw: -8, pitch: 18, dist: 9, band: 0.46 }),
    shot('face to face', Sc('R02_challenge').tIn + 0.3, BOTH(0.3), { yaw: 4, pitch: 22, dist: 17, band: 0.44 }),
    shot('the rabbit giggles', t0('R02_challenge:2') + 0.2, R_(0.2), { yaw: -12, pitch: 20, dist: 9.5, band: 0.46 }),
    shot('a race?', at('R02_challenge:3', 's1', -0.6), R_(0.1), { yaw: -6, pitch: 16, dist: 8, band: 0.46 }),
    shot('fine by me', t0('R02_challenge:4') - 0.3, T_(0.1), { yaw: 10, pitch: 16, dist: 8, band: 0.46 }),
    shot('the two of them', t0('R02_challenge:6') - 0.2, BOTH(0.2), { yaw: 0, pitch: 20, dist: 17, band: 0.44 }),
    shot('let us ask the friends', t0('R02_challenge:7') - 0.4, R_(0.2), { yaw: -10, pitch: 18, dist: 9.5, band: 0.46 }),
    shot('wide: the owl over the village', Sc('R03_stands').tIn + 0.2, W(-60, 2.4, -5), { yaw: 4, pitch: 26, dist: 26, band: 0.4 }),
    shot('the owl calls', t0('R03_stands:2') - 0.2, (t) => { const p = OWL(t); return [lerp(p[0], -60, 0.3), 2.2, -6]; }, { yaw: 0, pitch: 22, dist: 17, band: 0.42 }),
    shot('knock knock: faces at the doors', t0('R03_stands:3') + 0.4, W(-60.5, 1.6, -6.5), { yaw: 0, pitch: 18, dist: 22, band: 0.42 }),
    shot('more friends in the square', t0('R03_stands:4') - 0.2, W(-47.5, 1.2, -3.5), { yaw: -10, pitch: 18, dist: 13, band: 0.44 }),
    shot('to the stands', t0('R03_stands:5') + 0.3, W(-30, 1.6, -3), { yaw: 4, pitch: 26, dist: 30, move: 3.4, band: 0.38 }),
    shot('the stands fill', t0('R03_stands:6') - 0.2, SA, { yaw: -4, pitch: 20, dist: 17, band: 0.44 }),
    shot('they cheer', t0('R03_stands:8') - 0.4, SA, { yaw: 10, pitch: 16, dist: 13.5, band: 0.46 }),
    shot('waiting for the race', t0('R03_stands:9') - 0.3, W(X.start - 1, 1.4, -3), { yaw: 0, pitch: 22, dist: 22, band: 0.42 }),
    shot('wide: the start line', Sc('R04_start').tIn + 0.2, W(X.start, 1.4, -1), { yaw: -6, pitch: 24, dist: 24, move: 2.6, band: 0.42 }),
    shot('side by side', t0('R04_start:2') - 0.3, BOTH(0.2), { yaw: 8, pitch: 18, dist: 17, band: 0.44 }),
    shot('ears up', t0('R04_start:3') - 0.3, R_(0.6), { yaw: -10, pitch: 16, dist: 9.5, band: 0.46 }),
    shot('neck out', t0('R04_start:4') - 0.2, T_(0.2), { yaw: 14, pitch: 16, dist: 8.5, band: 0.46 }),
    shot('everyone laughs', t0('R04_start:5') + 0.6, W(X.start - 1, 1.3, -2.5), { yaw: -4, pitch: 20, dist: 17, band: 0.44 }),
    shot('the referee and the drum', t0('R04_start:6') - 0.2, W(X.start - 4.5, 1.0, -1.2), { yaw: -8, pitch: 18, dist: 10, band: 0.46 }),
    shot('breath held', t0('R04_start:7') - 0.2, W(X.start - 2, 1.2, -1.4), { yaw: 6, pitch: 18, dist: 15, band: 0.44 }),
    shot('drum: go!', t0('R04_start:8') + 1.2, W(X.start + 1, 1.1, 0), { yaw: -2, pitch: 20, dist: 17, band: 0.44 }),
    shot('off he goes', t0('R04_start:9') + 0.4, W(X.start + 4, 1.0, TZ), { yaw: 8, pitch: 18, dist: 15, band: 0.44 }),
    shot('the rabbit dashes', Sc('R05_dash').tIn + 0.4, R_(0.0), { yaw: 4, pitch: 18, dist: 14, band: 0.46, move: 2.4, drift: { dist: 0, yaw: 0 } }),
    shot('up the hill', t0('R05_dash:3') - 0.5, R_(0.0), { yaw: 6, pitch: 20, dist: 15, band: 0.46, drift: { dist: 0, yaw: 0.2 } }),
    shot('he looks back', t0('R05_dash:4') - 0.2, R_(0.2), { yaw: -14, pitch: 18, dist: 11, band: 0.46 }),
    shot('the smug rabbit', t0('R05_dash:5') - 0.4, R_(0.2), { yaw: -6, pitch: 16, dist: 8, band: 0.46 }),
    shot('a nap, then', t0('R05_dash:6') + 1.6, R_(0.1), { yaw: 6, pitch: 18, dist: 10, band: 0.46 }),
    shot('wide: the shady tree', Sc('R06_shade').tIn + 0.2, W(X.tree, HILL_H + 1.8, -2), { yaw: 0, pitch: 22, dist: 21, band: 0.42 }),
    shot('the blanket', t0('R06_shade:2') - 0.2, W(NAP[0] + 0.2, HILL_H + 0.8, NAP[1] + 0.2), { yaw: 6, pitch: 22, dist: 10, band: 0.46 }),
    shot('the owl sings', t0('R06_shade:3') - 0.2, W(X.tree + 0.4, HILL_H + 0.9, -1.6), { yaw: 10, pitch: 18, dist: 9.5, band: 0.46 }),
    shot('the cloud and the sun', t0('R06_shade:5') - 0.2, W(X.tree - 7, 9.0, -15.5), { yaw: -4, pitch: 5, dist: 22, band: 0.44 }),
    shot('fast asleep', t0('R06_shade:6') - 0.3, W(NAP[0], HILL_H + 0.6, NAP[1]), { yaw: 2, pitch: 24, dist: 8.5, band: 0.46 }),
    shot('the dream', Sc('R07_dream').tIn + 0.6, W(world.DREAM[0], 2.6, world.DREAM[1] + 0.5), { yaw: 0, pitch: 18, dist: 17, move: 3.0, band: 0.44 }),
    shot('the carrot', t0('R07_dream:2') - 0.2, W(world.DREAM[0] + 1.4, 2.6, world.DREAM[1] + 1), { yaw: 4, pitch: 16, dist: 11, band: 0.46 }),
    shot('crunch', t0('R07_dream:3') - 0.4, (t) => { const p = avg(hr, t); return [p[0], p[1] - 0.3, p[2]]; }, { yaw: -4, pitch: 12, dist: 8, band: 0.46 }),
    shot('the real rabbit snores', t0('R07_dream:4') + 0.2, W(NAP[0], HILL_H + 0.7, NAP[1]), { yaw: -4, pitch: 22, dist: 11, move: 2.6, band: 0.46 }),
    shot('wide: the turtle on the course', Sc('R08_turtle').tIn + 0.2, T_(0.6), { yaw: -6, pitch: 24, dist: 22, band: 0.42 }),
    shot('step by step', t0('R08_turtle:2') - 0.2, T_(0.2), { yaw: 10, pitch: 18, dist: 11, band: 0.46, drift: { dist: 0, yaw: 0.1 } }),
    shot('the big stone', t0('R08_turtle:4') - 0.3, W(X.stone - 1.2, 1.0, TZ), { yaw: 8, pitch: 18, dist: 11, band: 0.46 }),
    shot('heave-ho', t0('R08_turtle:5') - 0.2, T_(0.2), { yaw: 4, pitch: 16, dist: 9, band: 0.46 }),
    shot('the stream', t0('R08_turtle:6') - 0.2, W(X.stream, 0.6, TZ + 0.6), { yaw: -8, pitch: 22, dist: 12, band: 0.46 }),
    shot('swimming with the fish', t0('R08_turtle:7') - 0.2, T_(0.0), { yaw: 6, pitch: 20, dist: 9.5, band: 0.46 }),
    shot('the high hill', t0('R08_turtle:9') - 0.3, W(X.hill0 + 3, 1.6, 0), { yaw: -10, pitch: 18, dist: 17, band: 0.44 }),
    shot('climbing', t0('R08_turtle:10') + 0.5, T_(0.2), { yaw: 8, pitch: 16, dist: 10.5, band: 0.46 }),
    shot('on top', t0('R08_turtle:11') - 0.3, T_(0.2), { yaw: 4, pitch: 14, dist: 8.5, band: 0.46 }),
    shot('wide: by the tree', Sc('R09_tiptoe').tIn + 0.2, W(X.tree - 1, HILL_H + 1.2, -0.5), { yaw: 4, pitch: 22, dist: 16, band: 0.44 }),
    shot('above and below', t0('R09_tiptoe:2') - 0.2, W(X.tree - 1.6, HILL_H + 0.7, 0.4), { yaw: 10, pitch: 18, dist: 10.5, band: 0.46 }),
    shot('tiptoe', t0('R09_tiptoe:3') - 0.2, T_(0.2), { yaw: 4, pitch: 18, dist: 9.5, band: 0.46 }),
    shot('she overtakes', t0('R09_tiptoe:4') - 0.2, W(X.tree + 0.8, HILL_H + 0.8, 0), { yaw: -4, pitch: 20, dist: 12, band: 0.46 }),
    shot('the sun sets', t0('R09_tiptoe:5') - 0.2, W(X.tree + 6, HILL_H + 0.6, 0), { yaw: 0, pitch: 18, dist: 22, band: 0.4 }),
    shot('the rooster', t0('R09_tiptoe:6') - 0.2, W(world.STANDS.b[0] - 1.6, 2.8, world.STANDS.b[1] - 2.8), { yaw: 0, pitch: 14, dist: 9.5, band: 0.46 }),
    shot('he wakes', t0('R09_tiptoe:7') - 0.4, R_(0.2), { yaw: -6, pitch: 16, dist: 9.5, band: 0.46 }),
    shot('wide: the finish', Sc('R10_finish').tIn + 0.2, W(X.finish - 1, 1.3, -1.5), { yaw: -8, pitch: 22, dist: 20, band: 0.42 }),
    shot('they stand up', t0('R10_finish:2') - 0.2, SB, { yaw: 6, pitch: 18, dist: 15, band: 0.44 }),
    shot('the rabbit comes running', t0('R10_finish:3') - 0.2, (t) => { const a = avg(hr, t), b = avg(ht, t); return [lerp(a[0], b[0], 0.55), 1.0, TZ]; }, { yaw: 2, pitch: 18, dist: 16, band: 0.46 }),
    shot('just a little more', t0('R10_finish:4') - 0.3, T_(0.1), { yaw: 10, pitch: 14, dist: 8, band: 0.46 }),
    shot('the last step', t0('R10_finish:5') - 0.2, W(X.finish - 1, 0.9, TZ), { yaw: 4, pitch: 16, dist: 10.5, band: 0.46 }),
    shot('click', t0('R10_finish:6') - 0.2, W(X.finish + 0.2, 1.4, TZ - 0.6), { yaw: -6, pitch: 16, dist: 12, band: 0.46 }),
    shot('the photo', t0('R10_finish:7') + 0.2, W(X.finish + 0.4, 3.75, TZ - 1.6), { yaw: 0, pitch: 8, dist: 9, band: 0.5 }),
    shot('the turtle wins', t0('R10_finish:8') - 0.2, W(X.finish, 1.6, -1.5), { yaw: 4, pitch: 20, dist: 17, band: 0.44 }),
    shot('wide: the prize-giving', Sc('R11_party').tIn + 0.3, W(X.podium - 2, 1.6, -1.5), { yaw: -6, pitch: 22, dist: 19, band: 0.42 }),
    shot('the wave', t0('R11_party:2') - 0.2, SB, { yaw: 0, pitch: 18, dist: 17, band: 0.44 }),
    shot('the gold medal', t0('R11_party:3') - 0.3, T_(0.3), { yaw: 4, pitch: 14, dist: 8.5, band: 0.46 }),
    shot('the rabbit comes over', t0('R11_party:5') - 0.2, (t) => { const a = avg(hr, t), b = avg(ht, t); return [lerp(a[0], b[0], 0.5), 1.7, lerp(a[2], b[2], 0.5)]; }, { yaw: -4, pitch: 16, dist: 12, band: 0.46 }),
    shot('congratulations', t0('R11_party:6') - 0.4, R_(0.2), { yaw: -12, pitch: 14, dist: 9, band: 0.46 }),
    shot('thank you', t0('R11_party:7') + 0.6, T_(0.3), { yaw: 10, pitch: 14, dist: 9, band: 0.46 }),
    shot('wide: the party at night', t0('R11_party:8') + 0.3, W(X.finish + 2, 1.6, -1.5), { yaw: 0, pitch: 22, dist: 20, move: 2.6, band: 0.42 }),
    shot('drums and bells', t0('R11_party:9') - 0.2, W(X.finish + 1.6, 1.3, -1.6), { yaw: 8, pitch: 18, dist: 18, band: 0.42 }),
    shot('everyone together', t0('R11_party:10') - 0.3, W(X.finish + 2, 1.6, -0.5), { yaw: 0, pitch: 22, dist: 24, band: 0.42, drift: { dist: 0.3, yaw: -0.1 } }),
  ];
  const base = { band: 0.42, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };

  // ---- the sound ---------------------------------------------------------------------------------------------------------------
  D.loop('amb.birds_day', 0, t0('R09_tiptoe:5') + 2, { gain_db: -5, fadeIn: 2, fadeOut: 3 });
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.4 });
  D.loop('music.home', 0.4, Sc('R04_start').tIn + 1, { gain_db: -5, fadeIn: 1.5, fadeOut: 2 });
  D.loop('music.build', t0('R04_start:9'), Sc('R06_shade').tIn + 0.5, { gain_db: -5, fadeIn: 0.6, fadeOut: 2 });
  D.loop('music.home', Sc('R08_turtle').tIn, t0('R09_tiptoe:5'), { gain_db: -6, fadeIn: 2, fadeOut: 2 });
  D.loop('music.wolf', Sc('R10_finish').tIn, t0('R10_finish:6'), { gain_db: -7, fadeIn: 1.5, fadeOut: 1 });
  D.loop('music.home', t0('R10_finish:8'), END - 0.5, { gain_db: -4, fadeIn: 1.5, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(at('R03_stands:5', 0, 0.6), 4); flaps(at('R04_start:6', 0, 0.3), 1); flaps(Sc('R07_dream').tIn + 0.4, 3); flaps(at('R07_dream:4', 0, 0.2), 2, 'paper.fold_down'); flaps(Sc('R11_party').tIn + 0.4, 2); flaps(at('R11_party:8', 0, -0.4), 3);
  for (let k = 0; k < 6; k++) D.sound('wc.boing', t0('R01_morning:5') + 0.2 + k * 0.42, { gain_db: -12 - k });
  D.sound('spk.bird_finch', t0('R01_morning:2') + 1.4, { gain_db: -2 }); D.sound('spk.bird_robin', t0('R01_morning:2') + 2.6, { gain_db: -3 });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', t0('R03_stands:3') + 0.1 + k * 0.22, { gain_db: -2 });
  D.sound('ui.pop', tVillage, { gain_db: -4 }); D.sound('ui.pop', tVillage + 0.9, { gain_db: -5 }); D.sound('ui.pop', tVillage + 1.8, { gain_db: -5 }); D.sound('ui.pop', tVillage + 2.7, { gain_db: -6 });
  D.sound('ui.pop', t0('R04_start:3') + 0.5, { gain_db: -4 }); D.sound('rp.slide', t0('R04_start:4') + 0.3, { gain_db: -4 });
  for (let k = 0; k < 4; k++) D.sound('build.brick', at('R04_start:8', 0, 0.05) + k * 0.36, { gain_db: -2 - k });
  D.sound('sm.scurry', t0('R04_start:9') + 0.3, { gain_db: 0 }); D.sound('sm.scurry', t0('R05_dash:1'), { gain_db: -2 }); D.sound('sm.scurry', t0('R05_dash:2') + 0.5, { gain_db: -3 });
  D.sound('wc.boing', t0('R05_dash:2') + 0.3, { gain_db: -6 }); D.sound('wc.boing', t0('R05_dash:2') + 2.6, { gain_db: -6 });
  D.sound('sm.paper_rustle', at('R06_shade:2', 0, 1.6), { gain_db: -2 });
  for (const tt of [t0('R06_shade:6') + 0.8, t0('R06_shade:6') + 4.0, at('R07_dream:4', 0, 0.55), at('R07_dream:4', 0, 0.85), t0('R09_tiptoe:2') + 1]) D.sound('wg.snore', tt, { gain_db: -5 });
  D.sound('wg.pop', t0('R07_dream:3') + 0.1, { gain_db: -3 });
  D.sound('paper.pat', at('R08_turtle:5', 0, 0.3), { gain_db: 0 }); D.sound('wolf.flop', at('R08_turtle:5', 's1', -0.1), { gain_db: -4 });
  D.sound('wc.bubble', t0('R08_turtle:6') + 1.2, { gain_db: -2 }); D.sound('wc.bubble', t0('R08_turtle:7') + 0.8, { gain_db: -3 }); D.sound('wc.bubble', t0('R08_turtle:7') + 2.4, { gain_db: -4 });
  D.sound('wg.tiptoe', t0('R09_tiptoe:3') + 0.2, { gain_db: -2 });
  D.sound('tn.squeak', at('R09_tiptoe:6', 0, 0.7), { gain_db: 0 });
  D.sound('wc.boing', tWake, { gain_db: -4 });
  D.sound('sm.scurry', t0('R10_finish:3') + 0.2, { gain_db: 0 }); D.sound('sm.scurry', t0('R10_finish:3') + 1.6, { gain_db: -2 });
  D.sound('build.brick', at('R10_finish:5', 0, 0.85), { gain_db: -3 });
  D.sound('ui.pop', at('R10_finish:6', 0, 0.02), { gain_db: 0 }); D.sound('ui.pop', at('R10_finish:7', 0, 0.35), { gain_db: -3 });
  D.sound('wg.pop', t0('R10_finish:8') + 0.1, { gain_db: -2 }); D.sound('sm.paper_rustle', t0('R10_finish:8') + 0.3, { gain_db: -2 });
  D.sound('ui.pop', at('R11_party:3', 0, 0.5), { gain_db: -2 });
  for (let k = 0; k < 6; k++) D.sound('build.brick', t0('R11_party:9') + 0.2 + k * 0.5, { gain_db: -6 - (k % 2) * 3 });
  D.sound('wg.pop', t0('R11_party:10'), { gain_db: -3 });

  const _h = new THREE.Vector3();
  const v3 = (v) => [v.x, v.y, v.z];
  const speakerPoint = (who) => (who === 'rabbit'
    ? [[0, 0.28, 0.2], [-0.17, 0.3, 0.2], [0.17, 0.3, 0.2], [0, 0.14, 0.45]].map((p) => v3(rabbit.headPoint(p[0], p[1], p[2], _h)))
    : [[0, 0.12, 0.2], [-0.15, 0.2, 0.2], [0.15, 0.2, 0.2], [0, 0.0, 0.3]].map((p) => v3(turtle.headPoint(p[0], p[1], p[2], _h))));
  return { update, shots, base, shake: null, speakerPoint, rabbitAt, turtleAt, spots: { VR, VT, ST_R, ST_T, NAP, DR } };
}
