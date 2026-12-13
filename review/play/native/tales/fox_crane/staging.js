// 여우와 두루미 / staging: what the fox, the crane, the guests, the props, the sets, the lens and the sound do at every
// moment, as pure functions of the tale time (a capture at T, a seek to T and live play show the same picture). Every
// time is read from the timeline (the measured clips), so a re-timed line moves its action with it.
//   R01 meadow      the fox brings the letter; the crane hops for joy
//   R02 kitchen     the fox cooks: the pot steams, the ladle stirs, the tail wags; "납작 접시에 담아야지~"
//   R03 kitchen     the crane comes in; the flat plate; peck, peck, tap tap; the fox licks his clean; she goes home
//   R04 meadow      the crane calls from her hut; the tall jar; the fox hops and runs over
//   R05 crane room  the jar towers; he turns it, sniffs, his nose goes in and sticks; pop! a pratfall; she sips
//   R06 crane room  the plate and the jar side by side; the beak on the plate, the snout at the jar's neck
//   R07 meadow      the feast rises; the duck waddles in, the butterfly flutters in; a dish for each
//   R08 meadow      night, lanterns lit; sorry, sorry, it's all right; everyone eats
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { KX, CX, DEN, HUT } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.4,
  leads: { R02_kitchen: 4.0, R03_plate: 2.2, R04_cranehouse: 4.0, R05_bottle: 4.0, R06_why: 2.2, R07_guests: 4.2, R08_together: 3.8 },
  pads: { 'R01_invite:5': { post: 0.3 }, 'R03_plate:4': { post: 0.4 }, 'R04_cranehouse:5': { post: 0.4 }, 'R05_bottle:5': { post: 0.5 }, 'R05_bottle:6': { post: 0.3 }, 'R07_guests:3': { post: 0.5 } },
  tail: 4.2,
};

export function stageTale({ D, H, stage, fox, crane, duck, fly, world, props }) {
  const at = D.at, tl = D.timeline, S = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const v3 = (v) => [v.x, v.y, v.z], yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  const sc = ['R01_invite', 'R02_kitchen', 'R03_plate', 'R04_cranehouse', 'R05_bottle', 'R06_why', 'R07_guests', 'R08_together'].map(S);
  const [S1, S2, S3, S4, S5, S6, S7, S8] = sc;
  const _w = new THREE.Vector3();

  // ---- places ---------------------------------------------------------------------------------------------------------
  const P = {
    fDen: [-9.2, 0, -4.0], cHut: [10.0, 0, -4.0], f0: [-6.6, 0, -2.4], c0: [7.2, 0, -2.4], f1: [-1.0, 0, 1.7], c1: [1.8, 0, 1.3],
    fStove: [KX - 1.95, 0, -0.75], fTable: [KX + 0.7 - 1.75, 0, 0.75], cTable: [KX + 0.7 + 2.15, 0, 0.75], kDoor: [KX + 5.5, 0, 0.2],
    rDoor: [CX - 5.6, 0, 0.3], cRoom: [CX + 2.3, 0, 0.7], fRoom: [CX - 1.9, 0, 0.8], jarF: [CX - 0.5, 0, 0.1], jarC: [CX + 3.3, 0, -0.5], jarOut: [9.05, 0, -3.25],
    fFeast: [-2.9, 0, -0.3], cFeast: [3.0, 0, 0.3], dFeast: [-1.3, 0, 2.55], jarX: [4.25, 0, -0.45], bowl: [-0.15, 0, 2.3], fArrive: [7.0, 0, -3.2],
  };
  const fJar = [P.jarF[0] - 0.8, 0, P.jarF[2] - 0.5], cJar = [P.jarC[0] - 1.05, 0, P.jarC[2] + 0.5], cJarX = [P.jarX[0] - 1.0, 0, P.jarX[2] + 0.55];
  props.jarF.position.set(...P.jarF); props.jarC.position.set(...P.jarC); props.jarOut.position.set(...P.jarOut); props.jarX.position.set(...P.jarX); props.bowl.position.set(...P.bowl);
  const tableW = (tbl, lx, ly, lz) => { tbl.updateMatrixWorld(true); return v3(tbl.localToWorld(_w.set(lx, ly, lz))); };

  // ---- reach: the pose that puts a beak tip / a nose on a point (a small grid search at build time) -------------------
  const solve = (actor, pos, yaw, base, keys, ranges, tip, target, tip2 = null, target2 = null) => {
    actor.group.position.set(...pos); actor.group.rotation.y = rad(yaw);
    let best = null, bd = 1e9;
    const evalP = (vals) => { const p = { ...base }; keys.forEach((k, i) => { p[k] = vals[i]; }); actor.pose(p); const q = tip(); let d = Math.hypot(q.x - target[0], q.y - target[1], q.z - target[2]); if (tip2) { const r = tip2(); d += 0.4 * Math.hypot(r.x - target2[0], r.y - target2[1], r.z - target2[2]); } if (d < bd) { bd = d; best = p; } };
    const rec = (i, vals, rg) => { if (i === keys.length) return evalP(vals); const [a, b, s] = rg[i]; for (let v = a; v <= b + 1e-6; v += s) rec(i + 1, [...vals, v], rg); };
    rec(0, [], ranges);
    const fine = keys.map((k, i) => [best[k] - ranges[i][2], best[k] + ranges[i][2], ranges[i][2] / 4]);
    rec(0, [], fine);
    actor.pose({}); const q = (() => { actor.pose(best); const v = tip(); const e = Math.hypot(v.x - target[0], v.y - target[1], v.z - target[2]); actor.pose({}); return e; })();
    REACH.push(q.toFixed(2));
    return { pose: best, err: q };
  };
  const REACH = [];
  const beak = () => crane.beakTip(_w), nose = () => fox.nose(_w), _r = new THREE.Vector3(), root = () => crane.beakRoot(_r);
  // the crane's beak goes in point first (its root held above the tip), except when she carries the jug
  const CR = (pos, yaw, target, vert = true) => solve(crane, pos, yaw, {}, ['lean', 'neck', 'headPitch'], [[0, 70, 7], [0, 110, 10], [-20, 90, 10]], beak, target, vert ? root : null, vert ? [target[0], target[1] + 0.5, target[2]] : null);
  const FR = (pos, yaw, target, up = false) => solve(fox, pos, yaw, {}, up ? ['y', 'headPitch', 'lean'] : ['lean', 'headPitch'], up ? [[0, 0.6, 0.05], [-60, 10, 5], [-10, 15, 5]] : [[-5, 55, 5], [-20, 50, 5]], nose, target);

  // plate and jar targets
  const plateFw = tableW(props.kTable, -0.95, props.kTable.userData.h + 0.03, 0.1), plateCw = tableW(props.kTable, 0.95, props.kTable.userData.h + 0.03, 0.1);
  const plateRw = tableW(props.lowTable, -0.5, props.lowTable.userData.h + 0.03, 0.1), plateXw = tableW(props.fTable, -1.85, props.fTable.userData.h + 0.03, 0.2);
  const mouthOf = (p, h = props.jarF.userData.h) => [p[0], h + 0.04, p[2]];
  const yC_T = -90, yF_T = 90;
  const peckK = CR(P.cTable, yC_T, plateCw), peckR = CR(P.cTable, yC_T, add(plateCw, [0, 0.5, 0]));
  const lickK = FR(P.fTable, yF_T, add(plateFw, [0, 0.06, 0]));
  const sniffJ = FR(fJar, yawTo(fJar, P.jarF), add(mouthOf(P.jarF), [0, 0.02, 0]), true);
  const sipJ = CR(cJar, yawTo(cJar, P.jarC), add(mouthOf(P.jarC), [0, -0.12, 0])), sipJR = CR(cJar, yawTo(cJar, P.jarC), add(mouthOf(P.jarC), [0, 0.35, 0]));
  const tapR = CR(P.cRoom, yawTo(P.cRoom, plateRw), plateRw), tapRR = CR(P.cRoom, yawTo(P.cRoom, plateRw), add(plateRw, [0, 0.45, 0]));
  const snoutJ = FR(fJar, yawTo(fJar, P.jarF), add(mouthOf(P.jarF), [0, 0.12, 0]), true);
  const sipX = CR(cJarX, yawTo(cJarX, P.jarX), add(mouthOf(P.jarX), [0, -0.12, 0])), sipXR = CR(cJarX, yawTo(cJarX, P.jarX), add(mouthOf(P.jarX), [0, 0.35, 0]));
  const lickX = FR(P.fFeast, yawTo(P.fFeast, plateXw), add(plateXw, [0, 0.06, 0]));
  const yPour = yawTo(P.cHut, P.jarOut), pourAt = add(mouthOf(P.jarOut), [(P.cHut[0] - P.jarOut[0]) * 0.12, 0.8, (P.cHut[2] - P.jarOut[2]) * 0.12]), pourK = CR(P.cHut, yPour, pourAt, false);
  const mixPose = (a, b, k) => { const o = { ...a }; for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) o[key] = lerp(a[key] ?? 0, b[key] ?? 0, k); return o; };

  // ---- the sets -----------------------------------------------------------------------------------------------------------
  stage.wave('meadow', 0.3, true);
  stage.wave('kitchen', S2.tIn + 0.6, true);
  stage.wave('kitchen', S4.tIn + 0.3, false);
  stage.wave('craneroom', S5.tIn + 0.6, true);
  stage.wave('craneroom', S7.tIn + 0.3, false);
  stage.wave('feast', S7.tIn + 1.6, true);

  // ---- walking ------------------------------------------------------------------------------------------------------------
  /** a path through points between t0 and t1 -> { p, yaw, mv (0..1 moving), s (steps walked) } */
  const path = (pts, t0, t1, stepLen = 0.5, how = 'io') => {
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const total = len[len.length - 1] || 1e-6;
    return (t) => {
      const k = ease[how](clamp((t - t0) / (t1 - t0))), d = k * total;
      let i = 1; while (i < pts.length - 1 && len[i] < d) i++;
      const u = clamp((d - len[i - 1]) / ((len[i] - len[i - 1]) || 1e-6)), p = mix3(pts[i - 1], pts[i], u);
      return { p, yaw: yawTo(pts[i - 1], pts[i]), mv: t > t0 && t < t1 ? 1 : 0, s: d / stepLen, done: t >= t1 };
    };
  };
  const foxWalk = (w, o = {}) => ({ p: [w.p[0], w.p[1] + w.mv * 0.05 * Math.abs(Math.sin(Math.PI * w.s)), w.p[2]], yaw: w.yaw,
    pose: { lean: 8 * w.mv, step: w.mv * Math.sin(Math.PI * w.s), armL: [w.mv * 26 * Math.sin(Math.PI * w.s), 0], armR: [-w.mv * 26 * Math.sin(Math.PI * w.s), 0], tail: 18 * Math.sin(w.s * 2.2), ...o } });
  const craneWalk = (w, o = {}) => ({ p: [w.p[0], w.p[1] + w.mv * 0.04 * Math.abs(Math.sin(Math.PI * w.s)), w.p[2]], yaw: w.yaw,
    pose: { lean: 6 * w.mv, step: w.mv * Math.sin(Math.PI * w.s), neck: 4 * w.mv * Math.sin(TAU * w.s), wingL: [4, 0], wingR: [4, 0], ...o } });
  const hopY = (t, t0, dur, h) => { const u = (t - t0) / dur; return u > 0 && u < 1 ? h * 4 * u * (1 - u) : 0; };

  // ---- actor stages: from t0 on, fn(t) -> { p, yaw, face, pose, hide } ------------------------------------------------------
  const mk = () => { const M = []; return { M, at: (t0, fn) => M.push([t0, fn]), get(t) { let f = M[0][1]; for (const [t0, g] of M) { if (t0 <= t) f = g; else break; } return f(t); }, sort() { M.sort((a, b) => a[0] - b[0]); } }; };
  const F = mk(), Cr = mk(), Du = mk(), Fl = mk();

  // R01: the meadow. Each by their house; the fox brings the letter; the crane hops
  const l13 = L('R01_invite:3'), l14 = L('R01_invite:4'), l15 = L('R01_invite:5'), l16 = L('R01_invite:6');
  F.at(0, (t) => ({ p: P.f0, yaw: 30, face: 'happy', pose: { tail: 22 * Math.sin(t * 2.6), headYaw: -10, armR: [10, 0] } }));
  const fw1 = path([P.f0, [-3.6, 0, 0.6], P.f1], l13.t0 - 0.4, l13.t1 + 0.5, 0.42);
  F.at(l13.t0 - 0.4, (t) => { const w = fw1(t), o = foxWalk(w, { armR: [24 + 20 * (1 - w.mv), 0] }); if (w.done) { o.yaw = lerp(w.yaw, 64, ease.io(clamp((t - l13.t1 - 0.5) / 0.6))); o.pose = { ...o.pose, armR: [30, 0], tail: 16 * Math.sin(t * 2.4) }; } o.face = 'happy'; return o; });
  F.at(l14.t0, (t) => ({ p: P.f1, yaw: 64, face: 'happy', pose: { armR: [lerp(30, 72, ease.io(clamp((t - l14.t0) / 0.6))), 8], headYaw: -26, tail: 20 * Math.sin(t * 2.8), lean: 4 } }));
  const tGive = at('R01_invite:5', 's0', 0.45);
  F.at(l15.t0, (t) => ({ p: P.f1, yaw: 64, face: 'happy', pose: { armR: [t < tGive ? 72 : lerp(72, 14, ease.io(clamp((t - tGive) / 0.6))), 8], headYaw: -20, tail: 24 * Math.sin(t * 3.2) } }));
  F.at(l16.t0, (t) => ({ p: P.f1, yaw: 64, face: 'happy', pose: { armR: [14, 0], armL: [10, 0], headYaw: -18, tail: 24 * Math.sin(t * 3.0) } }));
  Cr.at(0, (t) => ({ p: P.c0, yaw: -30, face: 'happy', pose: { neck: 3 * Math.sin(t * 0.8), step: 0 } }));
  const cw1 = path([P.c0, [4.6, 0, -0.2], P.c1], l13.t0 + 0.2, l13.t1 + 0.4, 0.55);
  Cr.at(l13.t0 + 0.2, (t) => { const w = cw1(t), o = craneWalk(w); if (w.done) o.yaw = lerp(w.yaw, -64, ease.io(clamp((t - l13.t1 - 0.4) / 0.6))); o.face = 'happy'; return o; });
  const tHop1 = at('R01_invite:5', 's1', 1.3);
  Cr.at(l14.t0, (t) => { const y = hopY(t, tHop1, 0.75, 0.9), air = y > 0.01 ? 1 : 0, got = t >= tGive;
    return { p: [P.c1[0], y, P.c1[2]], yaw: -64, face: t >= l15.t0 ? 'joy' : 'happy', pose: { wingR: got ? [26, 50] : [4, 0], wingL: [air ? 60 : 4, 0], tuck: air * 0.8, neck: -6 * air, headPitch: -4 } }; });
  Cr.at(l16.t0, (t) => ({ p: P.c1, yaw: -60, face: 'joy', pose: { wingR: [30, 60], wingL: [10, 0], neck: 2 * Math.sin(t * 3), headRoll: 6 * Math.sin(t * 2.2) } }));

  // R02: the fox cooks; the crane is at home (not drawn)
  const l21 = L('R02_kitchen:1'), l23 = L('R02_kitchen:3'), l25 = L('R02_kitchen:5'), l26 = L('R02_kitchen:6');
  Cr.at(S2.tIn + 1.0, () => ({ p: P.kDoor, yaw: -90, face: 'happy', pose: {}, hide: true }));
  F.at(S2.tIn + 1.0, (t) => {
    const hum = pulse(t, l23.t0, l23.t1 + 0.3, 0.4, 0.4), stir = pulse(t, l25.t0, l25.t1 + 0.4, 0.4, 0.4), turn = ease.io(clamp((t - l26.t0 - 0.2) / 0.8)), sly = t >= l26.t0;
    const giggle = sly ? pulse(t, l26.t0 + 0.3, l26.t1, 0.3, 0.3) : 0, show = t >= at('R02_kitchen:6', 's1', -0.2);
    return { p: P.fStove, yaw: lerp(-78, 18, turn), face: sly ? 'sly' : hum > 0.3 ? 'eager' : 'happy',
      pose: { headYaw: lerp(34, -8, turn) + 10 * hum * Math.sin(t * 3.1), headRoll: 8 * hum * Math.sin(t * 3.1) + 5 * giggle * Math.sin(t * 9), armR: show ? [70, 10] : [42 + 26 * stir * Math.sin(t * 5.2), 14 + 18 * stir * Math.cos(t * 5.2)], armL: [18, 0], tail: (14 + 26 * hum) * Math.sin(t * (2 + 4 * hum)), y: 0.03 * giggle * Math.abs(Math.sin(t * 9)), lean: 4 } };
  });
  // R03: the crane comes in; the plates; pecks; the fox licks; she goes home
  const l31 = L('R03_plate:1'), l32 = L('R03_plate:2'), l33 = L('R03_plate:3'), l34 = L('R03_plate:4'), l35 = L('R03_plate:5'), l36 = L('R03_plate:6'), l37 = L('R03_plate:7');
  F.at(S3.tIn + 0.5, (t) => { const k = ease.io(clamp((t - S3.tIn - 0.5) / 1.4)); return { p: mix3(P.fStove, P.fTable, k), yaw: lerp(18, yF_T, k), face: 'happy', pose: { headYaw: -40 * k, step: k > 0 && k < 1 ? Math.sin(t * 9) : 0, tail: 16 * Math.sin(t * 2.4) } }; });
  const PUSH0 = at('R03_plate:3', 0.35), PUSH1 = at('R03_plate:3', 0.7);
  F.at(l33.t0, (t) => { const push = pulse(t, PUSH0 - 0.3, PUSH1 + 0.4, 0.3, 0.4); return { p: P.fTable, yaw: yF_T, face: t < l34.t0 ? 'happy' : 'sly', pose: { headYaw: -44, armR: [20 + 60 * push, 10], lean: 14 * push, tail: 14 * Math.sin(t * 2.4) } }; });
  const LICK0 = at('R03_plate:6', 0.04), LICK1 = at('R03_plate:6', 0.42);
  F.at(l36.t0, (t) => { const k = pulse(t, LICK0, LICK1 + 0.6, 0.45, 0.6), bob = Math.max(0, Math.sin(t * 13)); const po = mixPose({ headYaw: -44 }, lickK.pose, k); po.headPitch = (po.headPitch ?? 0) + 6 * bob * k; po.tail = 22 * Math.sin(t * 3); return { p: P.fTable, yaw: yF_T, face: k > 0.4 ? 'lick' : 'happy', open: k > 0.4 && bob > 0.5, pose: po }; });
  F.at(l37.t0, (t) => ({ p: P.fTable, yaw: lerp(yF_T, 40, ease.io(clamp((t - l37.t0) / 1.0))), face: 'happy', pose: { headYaw: -20, armL: [30, 30], armR: [30, 30], tail: 14 * Math.sin(t * 2) } }));
  const cw3 = path([P.kDoor, [KX + 4.0, 0, 1.0], P.cTable], l31.t0 + 0.2, l31.t1 + 0.6, 0.55);
  Cr.at(l31.t0 + 0.2, (t) => { const w = cw3(t), o = craneWalk(w); if (w.done) o.yaw = lerp(w.yaw, yC_T, ease.io(clamp((t - l31.t1 - 0.6) / 0.6))); o.face = 'happy'; return o; });
  Cr.at(l32.t0, (t) => { const look = ease.io(clamp((t - at('R03_plate:2', 0.45)) / 0.8)); return { p: P.cTable, yaw: yC_T, face: look > 0.5 ? 'worried' : 'happy', pose: { neck: 22 * look, headPitch: 10 * look, headYaw: 26 * (1 - look) } }; });
  Cr.at(l33.t0, (t) => ({ p: P.cTable, yaw: yC_T, face: t > PUSH1 ? 'hopeful' : 'worried', pose: { neck: 18, headPitch: 8, wingL: [6, 0] } }));
  const PECKS = [0.36, 0.48, 0.63, 0.73].map((f) => at('R03_plate:4', f)).concat([0.12, 0.25].map((f) => at('R03_plate:5', f)));
  const peckAt = (t) => { let k = 0; for (const p0 of PECKS) k = Math.max(k, pulse(t, p0 - 0.16, p0 + 0.14, 0.15, 0.13)); return k; };
  Cr.at(l34.t0, (t) => { const ready = ease.io(clamp((t - l34.t0) / 1.0)) * (1 - ease.io(clamp((t - at('R03_plate:5', 0.42)) / 0.9))), k = peckAt(t);
    const po = mixPose(mixPose({ neck: 18, headPitch: 8 }, peckR.pose, ready), peckK.pose, k * ready);
    return { p: P.cTable, yaw: yC_T, face: t < l35.t0 ? 'hopeful' : t < at('R03_plate:5', 0.42) ? 'worried' : 'sad', pose: po }; });
  Cr.at(l36.t0, (t) => ({ p: P.cTable, yaw: yC_T, face: 'sad', pose: { neck: 16, headPitch: 18, wingL: [2, 0], wingR: [2, 0], y: -0.02 * pulse(t, at('R03_plate:6', 0.75), at('R03_plate:6', 0.95), 0.1, 0.1) * Math.sin(t * 40) } }));
  const cw3b = path([P.cTable, [KX + 4.2, 0, 1.1], P.kDoor, [KX + 6.6, 0, 0.0]], l37.t0 + 0.4, l37.t1 + 1.0, 0.4);
  Cr.at(l37.t0 + 0.4, (t) => { const w = cw3b(t), o = craneWalk(w, { neck: 30, headPitch: 26 }); o.face = 'sad'; o.hide = w.done; return o; });

  // R04: the meadow again. The crane calls from her hut; the tall jar; the fox hops and runs over
  const l42 = L('R04_cranehouse:2'), l43 = L('R04_cranehouse:3'), l44 = L('R04_cranehouse:4'), l45 = L('R04_cranehouse:5');
  const POUR0 = at('R04_cranehouse:3', 0.12), POUR1 = at('R04_cranehouse:3', 0.92);
  Cr.at(S4.tIn + 0.5, (t) => {
    const wave = pulse(t, l42.t0 - 0.2, l42.t1 + 0.4, 0.3, 0.4), pour = pulse(t, POUR0, POUR1, 0.7, 0.6);
    const po = mixPose({ wingR: [20 + 60 * wave + 10 * wave * Math.sin(t * 8), 30 * wave], headPitch: -6 * wave }, pourK.pose, pour);
    return { p: P.cHut, yaw: lerp(-40, yPour, ease.io(clamp((t - POUR0 + 0.6) / 0.6)) * (1 - ease.io(clamp((t - POUR1) / 0.8)))), face: pour > 0.5 ? 'joy' : 'happy', pose: po };
  });
  const tFoxHop = [at('R04_cranehouse:4', 's0', 0.4), at('R04_cranehouse:4', 's0', 1.1)];
  F.at(S4.tIn + 0.5, (t) => { let y = 0; for (const h of tFoxHop) y = Math.max(y, hopY(t, h, 0.6, 0.55)); const air = y > 0.01 ? 1 : 0;
    return { p: [P.fDen[0], y, P.fDen[2]], yaw: 40, face: t >= l44.t0 ? 'eager' : 'happy', pose: { tuck: air, armL: [air ? 120 : 10, 0], armR: [air ? 120 : 10, 0], tail: 26 * Math.sin(t * 3.4), headYaw: -20 } }; });
  const fw4 = path([P.fDen, [-6.8, 0, -1.3], [-3, 0, 1.2], [1, 0, 1.6], [4.8, 0, 0.0], P.fArrive], l45.t0 + 0.1, l45.t1 + 0.4, 0.42, 'lin');
  F.at(l45.t0 + 0.1, (t) => { const w = fw4(t), o = foxWalk(w, { tail: 30 * Math.sin(t * 7), lean: 14 * w.mv, armL: [w.mv * 40 * Math.sin(Math.PI * w.s), 0], armR: [-w.mv * 40 * Math.sin(Math.PI * w.s), 0], headYaw: -30 * w.mv }); o.face = 'eager'; o.p[1] += w.mv * 0.05 * Math.abs(Math.sin(Math.PI * w.s)); return o; });

  // R05: the crane's room. In they come; the jar towers; he turns it; sniff; the nose sticks; pop!; she sips
  const l51 = L('R05_bottle:1'), l52 = L('R05_bottle:2'), l53 = L('R05_bottle:3'), l54 = L('R05_bottle:4'), l55 = L('R05_bottle:5'), l56 = L('R05_bottle:6'), l57 = L('R05_bottle:7');
  const cw5 = path([P.rDoor, [CX - 2, 0, 1.4], P.cRoom], l51.t0 - 0.6, l51.t1 + 0.2, 0.55), fw5 = path([[P.rDoor[0] - 0.4, 0, P.rDoor[2] + 0.6], [CX - 3.8, 0, 1.4], P.fRoom], l51.t0 + 0.4, l51.t1 + 0.9, 0.42);
  Cr.at(S5.tIn + 0.5, (t) => { const w = cw5(t), o = craneWalk(w); o.hide = t < l51.t0 - 0.6; if (w.done) o.yaw = lerp(w.yaw, -70, ease.io(clamp((t - l51.t1 - 0.2) / 0.6))); o.face = 'happy'; return o; });
  F.at(S5.tIn + 0.5, (t) => { const w = fw5(t), o = foxWalk(w); o.hide = t < l51.t0 + 0.4; if (w.done) o.yaw = lerp(w.yaw, 20, ease.io(clamp((t - l51.t1 - 0.9) / 0.6))); o.face = 'happy'; return o; });
  F.at(l52.t0, (t) => { const up = ease.io(clamp((t - l52.t0) / 0.6)); return { p: P.fRoom, yaw: lerp(20, 50, up), face: t < at('R05_bottle:2', 'e0', 0.3) ? 'amazed' : 'curious', pose: { headPitch: -34 * up, headYaw: -10, armL: [70 * up, -10], armR: [70 * up, -10], lean: -6 * up, tail: 12 * Math.sin(t * 2) } }; });
  const fw5b = path([P.fRoom, fJar], l53.t0, l53.t0 + 1.0, 0.4);
  F.at(l53.t0, (t) => { const w = fw5b(t); if (!w.done) { const o = foxWalk(w); o.face = 'curious'; return o; } const twirl = Math.sin((t - l53.t0) * 3.2);
    return { p: [fJar[0] + 0.08 * twirl, 0, fJar[2]], yaw: yawTo(fJar, P.jarF) + 12 * twirl, face: 'curious', pose: { armL: [64, 24], armR: [64, 24], headPitch: -14, lean: 10, headRoll: 8 * twirl, tail: 18 * Math.sin(t * 3) } }; });
  const tNoseIn = at('R05_bottle:4', 0.55), tPop = at('R05_bottle:6', 0.07), tThud = at('R05_bottle:6', 0.72);
  F.at(l54.t0, (t) => { const sn = pulse(t, l54.t0, tNoseIn, 0.3, 0.2), k = ease.io(clamp((t - tNoseIn + 0.2) / 0.9));
    const po = mixPose({ armL: [40, 20], armR: [40, 20], headPitch: -10 + 8 * sn * Math.max(0, Math.sin(t * 16)), lean: 6 }, sniffJ.pose, k); po.tail = 16 * Math.sin(t * 3);
    return { p: fJar, yaw: yawTo(fJar, P.jarF), face: k > 0.5 ? 'sniff' : 'sniff', pose: po }; });
  F.at(l55.t0, (t) => { const wob = Math.sin((t - l55.t0) * 5.5); const po = { ...sniffJ.pose, armL: [130 + 30 * Math.sin(t * 11), -10], armR: [130 + 30 * Math.sin(t * 11 + 2), -10], sway: 10 * wob, step: Math.sin(t * 9), tail: 40 * Math.sin(t * 8) };
    po.y = (sniffJ.pose.y || 0) + 0.3 * Math.abs(Math.sin((t - l55.t0) * 4.2));      // he hops, and the jar rides his nose off the floor
    return { p: [fJar[0] + 0.25 * wob, 0, fJar[2] + 0.1 * Math.sin(t * 3)], yaw: yawTo(fJar, P.jarF) + 10 * wob, face: 'stuck', pose: po }; });
  F.at(l56.t0, (t) => { if (t < tPop) { const po = { ...sniffJ.pose, armL: [150, -10], armR: [150, -10], lean: -6, tail: 30 * Math.sin(t * 9) }; return { p: fJar, yaw: yawTo(fJar, P.jarF), face: 'stuck', pose: po }; }
    const fall = ease.in(clamp((t - tPop) / (tThud - tPop))), back = mix3(fJar, [fJar[0] - 0.5, 0, fJar[2] + 0.5], fall), q = quiver(t, tThud, 0.06, 5, 6);
    return { p: [back[0], Math.max(0, q), back[2]], yaw: yawTo(fJar, P.jarF) - 20 * fall, face: t < tThud + 0.4 ? 'amazed' : 'happy', pose: { sit: fall, armL: [90 * (1 - fall) + 40, 30], armR: [90 * (1 - fall) + 40, 30], headPitch: -20 + 30 * fall, tail: 20 * Math.sin(t * 4), headRoll: 10 * quiver(t, tThud, 1, 3, 3) } }; });
  F.at(l57.t0, (t) => { const gr = pulse(t, at('R05_bottle:7', 0.72), at('R05_bottle:7', 0.92), 0.1, 0.1); return { p: [fJar[0] - 0.5, 0, fJar[2] + 0.5], yaw: yawTo(fJar, P.jarF) - 50 * ease.io(clamp((t - l57.t0) / 1.2)), face: t < at('R05_bottle:7', 0.5) ? 'curious' : 'sad', pose: { sit: 1, armL: [40, 40], armR: [40, 40], headPitch: 14, headYaw: 20, ear: -20, shake: [0.02 * gr * Math.sin(t * 50), 0], tail: 6 * Math.sin(t * 1.5) } }; });
  Cr.at(l52.t0, (t) => ({ p: P.cRoom, yaw: -70, face: t > tThud && t < tThud + 2 ? 'joy' : 'happy', pose: { headYaw: 10, neck: 4 * Math.sin(t * 0.9), wingL: [6 + 30 * pulse(t, tThud, tThud + 1.6, 0.2, 0.4), 30 * pulse(t, tThud, tThud + 1.6, 0.2, 0.4)] } }));
  const cw5b = path([P.cRoom, cJar], l57.t0 - 0.6, l57.t0 + 0.6, 0.55);
  const SIP0 = at('R05_bottle:7', 0.06), SIP1 = at('R05_bottle:7', 0.48);
  Cr.at(l57.t0 - 0.6, (t) => { const w = cw5b(t); if (!w.done) { const o = craneWalk(w); o.face = 'happy'; return o; }
    const k = pulse(t, SIP0, SIP1 + 0.6, 0.5, 0.6), bob = 0.5 + 0.5 * Math.sin(t * 9), po = mixPose({ neck: 0 }, mixPose(sipJR.pose, sipJ.pose, bob * k), k);
    return { p: cJar, yaw: lerp(w.yaw, yawTo(cJar, P.jarC), ease.io(clamp((t - l57.t0 - 0.6) / 0.4))), face: k > 0.4 ? 'sip' : 'happy', pose: po }; });

  // R06: the plate and the jar side by side
  const l63 = L('R06_why:2'), l64 = L('R06_why:3'), l65 = L('R06_why:4');
  const yC6 = yawTo(P.cRoom, plateRw);
  Cr.at(S6.tIn + 0.4, (t) => { const k = ease.io(clamp((t - S6.tIn - 0.4) / 1.2)); return { p: mix3(cJar, P.cRoom, k), yaw: lerp(yawTo(cJar, P.jarC), yC6, k), face: 'worried', pose: { neck: 14, headPitch: 10, step: k > 0 && k < 1 ? Math.sin(t * 8) : 0 } }; });
  const TAPS = [0.42, 0.58, 0.72].map((f) => at('R06_why:2', f));
  Cr.at(l63.t0, (t) => { const ready = pulse(t, l63.t0 + 0.2, l63.t1 + 0.4, 0.8, 0.8); let k = 0; for (const p0 of TAPS) k = Math.max(k, pulse(t, p0 - 0.16, p0 + 0.14, 0.15, 0.13));
    return { p: P.cRoom, yaw: yC6, face: 'worried', pose: mixPose(mixPose({ neck: 14, headPitch: 10 }, tapRR.pose, ready), tapR.pose, k * ready) }; });
  Cr.at(l64.t0, (t) => ({ p: P.cRoom, yaw: lerp(yC6, -100, ease.io(clamp((t - l64.t0) / 1.0))), face: 'hopeful', pose: { neck: 8, headPitch: 8, headYaw: 10 } }));
  Cr.at(l65.t0, (t) => ({ p: P.cRoom, yaw: -100, face: t > at('R06_why:4', 0.6) ? 'happy' : 'hopeful', pose: { neck: 12, headPitch: 6, headRoll: 10 * Math.sin((t - l65.t0) * 0.9) } }));
  F.at(S6.tIn + 0.4, (t) => ({ p: [fJar[0] - 0.5, 0, fJar[2] + 0.5], yaw: lerp(-30, yawTo(fJar, P.jarF), ease.io(clamp((t - S6.tIn - 0.4) / 1.6))), face: 'sad', pose: { sit: 1 - ease.io(clamp((t - S6.tIn - 0.4) / 1.4)), headPitch: 6, tail: 8 * Math.sin(t * 1.5) } }));
  F.at(L('R06_why:1').t1 - 0.2, (t) => { const k = ease.io(clamp((t - L('R06_why:1').t1 + 0.2) / 1.0)); return { p: mix3([fJar[0] - 0.5, 0, fJar[2] + 0.5], fJar, k), yaw: yawTo(fJar, P.jarF), face: 'curious', pose: { headPitch: -8, step: k > 0 && k < 1 ? Math.sin(t * 9) : 0, tail: 10 * Math.sin(t * 2) } }; });
  F.at(l64.t0, (t) => { const k = pulse(t, at('R06_why:3', 0.3), l64.t1 + 0.3, 0.8, 0.6); const po = mixPose({ headPitch: -8 }, snoutJ.pose, k); po.headRoll = 8 * k * Math.sin(t * 5); po.tail = 10 * Math.sin(t * 2); return { p: fJar, yaw: yawTo(fJar, P.jarF), face: k > 0.5 ? 'sniff' : 'curious', pose: po }; });
  F.at(l65.t0, (t) => ({ p: fJar, yaw: lerp(yawTo(fJar, P.jarF), 80, ease.io(clamp((t - l65.t0) / 1.0))), face: t > at('R06_why:4', 0.6) ? 'happy' : 'curious', pose: { headRoll: -10 * Math.sin((t - l65.t0) * 0.9), headPitch: -6, tail: 14 * Math.sin(t * 2.4) } }));

  // R07: the feast. The table rises; the duck waddles in, the butterfly flutters in; the dishes, one by one
  const l73 = L('R07_guests:3'), l74 = L('R07_guests:4'), l75 = L('R07_guests:5');
  F.at(S7.tIn + 0.5, (t) => ({ p: P.fFeast, yaw: 40, face: 'happy', pose: { headYaw: -16, tail: 18 * Math.sin(t * 2.4), armL: [10, 0], armR: [10, 0] } }));
  Cr.at(S7.tIn + 0.5, (t) => ({ p: P.cFeast, yaw: -40, face: 'happy', pose: { headYaw: 12, neck: 3 * Math.sin(t * 0.9) } }));
  F.at(l75.t0, (t) => ({ p: [P.fFeast[0], 0.04 * Math.abs(Math.sin(t * 6)), P.fFeast[2]], yaw: 30, face: 'eager', pose: { armL: [60, 0], armR: [60, 0], tail: 28 * Math.sin(t * 4), headYaw: -10 } }));
  Cr.at(l75.t0, (t) => ({ p: P.cFeast, yaw: -30, face: 'joy', pose: { wingL: [40, 20], wingR: [40, 20], neck: 3 * Math.sin(t * 3), y: 0.04 * Math.abs(Math.sin(t * 5)) } }));
  const dw = path([[-13.5, 0, -3.5], [-5, 0, 1.0], P.dFeast], l73.t0 - 0.2, at('R07_guests:3', 0.55), 0.3, 'lin');
  Du.at(0, () => ({ p: [-13.5, 0, -3.5], yaw: 60, hide: true, face: 'happy', pose: {} }));
  Du.at(l73.t0 - 0.2, (t) => { const w = dw(t); return { p: w.p, yaw: w.done ? lerp(w.yaw, 30, ease.io(clamp((t - at('R07_guests:3', 0.55)) / 0.6))) : w.yaw, face: t < at('R07_guests:3', 0.2) ? 'quack' : 'happy', pose: { sway: 12 * w.mv * Math.sin(Math.PI * w.s), step: w.mv * Math.sin(Math.PI * w.s), flap: w.mv ? 10 : 0 } }; });
  // the butterfly: in along a curve, then to the flower
  const flowerTop = () => { props.fTable.updateMatrixWorld(true); return v3(props.flower.localToWorld(_w.set(0, props.flower.userData.top + 0.12, 0.02))); };
  Fl.at(0, () => ({ p: [12, 3.5, 5], yaw: -90, hide: true }));
  Fl.at(at('R07_guests:3', 0.45), (t) => { const k = clamp((t - at('R07_guests:3', 0.45)) / (at('R07_guests:3', 1.0) + 0.6 - at('R07_guests:3', 0.45))), e = ease.io(k), ft = flowerTop(); const p = [lerp(12, ft[0], e) + 1.2 * Math.sin(k * 7) * (1 - e), lerp(3.6, ft[1], e) + 0.5 * Math.sin(k * 11) * (1 - e), lerp(5, ft[2], e)];
    return { p, yaw: -90 + 40 * Math.sin(k * 5), flap: k < 1 ? 35 + 35 * Math.sin(t * 22) : 30 + 20 * Math.sin(t * 3) }; });
  const DISH = { jar: at('R07_guests:4', 0.02), plate: at('R07_guests:4', 0.27), bowl: at('R07_guests:4', 0.52), flower: at('R07_guests:4', 0.77) };
  // R08: night. Sorry, sorry, it's all right; everyone eats
  const l83 = L('R08_together:3'), l84 = L('R08_together:4'), l85 = L('R08_together:5'), l86 = L('R08_together:6'), l87 = L('R08_together:7');
  const tOk1 = at('R08_together:5', 's0', 0.2), tOk2 = at('R08_together:5', 's1', 0.2);
  F.at(S8.tIn + 0.4, (t) => ({ p: P.fFeast, yaw: 40, face: 'happy', pose: { headYaw: -14, tail: 16 * Math.sin(t * 2) } }));
  F.at(l83.t0, (t) => { const k = ease.io(clamp((t - l83.t0) / 0.8)); return { p: P.fFeast, yaw: lerp(40, 52, k), face: t >= at('R08_together:3', 's1', -0.1) ? 'sorry' : 'happy', pose: { headPitch: 14 * k, ear: -18 * k, armL: [30 * k, 40 * k], armR: [30 * k, 40 * k], tail: 6 * Math.sin(t * 1.5) } }; });
  F.at(l85.t0, (t) => { const y = hopY(t, tOk1, 0.6, 0.5) + hopY(t, tOk2 + 0.6, 0.6, 0.4), air = y > 0.01 ? 1 : 0; return { p: [P.fFeast[0], y, P.fFeast[2]], yaw: 70, face: 'eager', pose: { tuck: air, armL: [air ? 140 : 40, 0], armR: [air ? 140 : 40, 0], tail: 30 * Math.sin(t * 5), headYaw: -20 } }; });
  F.at(l86.t0, (t) => { const k = pulse(t, at('R08_together:6', 0.1), l86.t1 + 0.6, 0.5, 0.6), bob = Math.max(0, Math.sin(t * 13)); const po = mixPose({ headYaw: -20 }, lickX.pose, k); po.headPitch = (po.headPitch ?? 0) + 6 * bob * k; po.tail = 24 * Math.sin(t * 3); return { p: P.fFeast, yaw: yawTo(P.fFeast, plateXw), face: k > 0.4 ? 'lick' : 'eager', open: k > 0.4 && bob > 0.5, pose: po }; });
  F.at(l87.t0, (t) => ({ p: P.fFeast, yaw: lerp(yawTo(P.fFeast, plateXw), 30, ease.io(clamp((t - l87.t0) / 1.0))), face: 'eager', pose: { armL: [40, 0], armR: [40, 0], tail: 26 * Math.sin(t * 3), headYaw: -10, y: 0.03 * Math.abs(Math.sin(t * 4)) } }));
  Cr.at(S8.tIn + 0.4, (t) => ({ p: P.cFeast, yaw: -40, face: 'happy', pose: { headYaw: 10, neck: 3 * Math.sin(t * 0.8) } }));
  Cr.at(l83.t0, (t) => ({ p: P.cFeast, yaw: lerp(-40, -80, ease.io(clamp((t - l83.t0) / 0.8))), face: t >= at('R08_together:4', 's1', -0.1) ? 'sorry' : 'hopeful', pose: { neck: 12, headPitch: 10, wingL: [6, 10], wingR: [6, 10] } }));
  Cr.at(l85.t0, (t) => { const y = hopY(t, tOk2, 0.7, 0.7) + hopY(t, tOk1 + 0.7, 0.6, 0.4), air = y > 0.01 ? 1 : 0; return { p: [P.cFeast[0], y, P.cFeast[2]], yaw: -70, face: 'joy', pose: { tuck: air * 0.8, wingL: [air ? 70 : 20, 0], wingR: [air ? 70 : 20, 0] } }; });
  const cwX = path([P.cFeast, cJarX], l86.t0 - 0.2, l86.t0 + 0.8, 0.55);
  Cr.at(l86.t0 - 0.2, (t) => { const w = cwX(t); if (!w.done) { const o = craneWalk(w); o.face = 'joy'; return o; }
    const k = pulse(t, at('R08_together:6', 0.12), l86.t1 + 0.8, 0.5, 0.6), bob = 0.5 + 0.5 * Math.sin(t * 9);
    return { p: cJarX, yaw: yawTo(cJarX, P.jarX), face: k > 0.4 ? 'sip' : 'joy', pose: mixPose({ neck: 0 }, mixPose(sipXR.pose, sipX.pose, bob * k), k) }; });
  Cr.at(l87.t0, (t) => { const k = ease.io(clamp((t - l87.t0) / 1.0)); return { p: mix3(cJarX, P.cFeast, k), yaw: lerp(yawTo(cJarX, P.jarX), -30, k), face: 'joy', pose: { wingL: [30, 10], wingR: [30, 10], step: k > 0 && k < 1 ? Math.sin(t * 8) : 0 } }; });
  const tQuack = [at('R08_together:8', 0.02), at('R08_together:8', 0.12)];
  Du.at(S8.tIn + 0.4, (t) => { const eat = pulse(t, at('R08_together:6', 0.1), l86.t1 + 0.4, 0.4, 0.4), dip = eat * Math.max(0, Math.sin(t * 7)), q = tQuack.some((x) => t > x && t < x + 0.4);
    return { p: P.dFeast, yaw: lerp(30, yawTo(P.dFeast, P.bowl), eat), face: q ? 'quack' : 'happy', pose: { lean: 40 * dip, headPitch: 30 * dip, flap: q || (t > l87.t0 && t < l87.t1) ? 30 + 20 * Math.sin(t * 14) : 0, y: q ? 0.06 : 0 } }; });
  Fl.at(l87.t0, (t) => { const ft = flowerTop(), k = t - l87.t0; return { p: [ft[0] + 0.9 * Math.sin(k * 1.3), ft[1] + 0.6 + 0.3 * Math.sin(k * 2.1), ft[2] + 0.7 * Math.cos(k * 1.3)], yaw: deg(k * 1.3) + 90, flap: 35 + 35 * Math.sin(t * 22) }; });
  for (const A of [F, Cr, Du, Fl]) A.sort();

  // ---- the mood and the props as functions of t -------------------------------------------------------------------------
  const NIGHT0 = S8.tIn - 0.5, NIGHT1 = L('R08_together:1').t1, NIGHT2 = L('R08_together:2').t0 + 1.0;
  let moodOn = false;
  const smoothF = (A, t, w = 0.5) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = A.get(t - w * i / 4).p; o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };
  const plateSlide = (t) => lerp(-0.15, 0.95, ease.io(clamp((t - PUSH0) / (PUSH1 - PUSH0))));

  const pose1 = (A, actor, t, sp) => {
    const m = A.get(t);
    actor.group.visible = !m.hide; actor.group.position.set(m.p[0], m.p[1], m.p[2]); actor.group.rotation.y = rad(m.yaw);
    const me = sp && sp.who === (actor === fox ? 'fox' : 'crane');
    const po = { ...m.pose }; if (me) po.headPitch = (po.headPitch ?? 0) - 2.5 * sp.level;
    actor.setFace(m.face || 'happy', m.open ?? (me ? sp.open : false)); actor.pose(po);
    return m;
  };
  const update = (t) => {
    const sp = D.speaking(t);
    pose1(F, fox, t, sp); pose1(Cr, crane, t, sp);
    const d = Du.get(t); duck.group.visible = !d.hide; duck.group.position.set(...d.p); duck.group.rotation.y = rad(d.yaw); duck.setFace(d.face); duck.pose(d.pose);
    const b = Fl.get(t); fly.group.visible = !b.hide; fly.group.position.set(...b.p); fly.group.rotation.y = rad(b.yaw); fly.flap(b.flap ?? 30);
    // props
    props.letter.visible = t >= l13.t0 - 0.4 && t < tGive; props.letterC.visible = t >= tGive && t < S2.tIn;
    props.handPlate.visible = t >= at('R02_kitchen:6', 's1', -0.2) && t < S3.tIn + 0.5;
    props.pot.userData.update(t, t > S2.tIn + 1.5 && t < S4.tIn ? 1 : 0);
    props.pot.userData.ladle.rotation.y = t * (t > L('R02_kitchen:5').t0 && t < L('R02_kitchen:5').t1 + 0.4 ? 5.2 : 0.4);
    props.plateF.visible = t >= S3.tIn && t < S4.tIn; props.plateF.userData.soup.visible = t < at('R03_plate:6', 0.45);
    props.plateC.visible = t >= PUSH0 && t < S4.tIn; props.plateC.position.x = plateSlide(t);
    props.jarOut.visible = t >= at('R04_cranehouse:3', 0.05) && t < S5.tIn;
    // the jug in her beak: it tips over the jar's mouth and the soup pours (콸콸)
    { const on = t >= POUR0 && t < POUR1 + 0.2, jg = props.jug; jg.visible = on;
      if (on) { const b = crane.beakTip(_w); jg.position.set(b.x, b.y - 0.02, b.z); const tip = pulse(t, POUR0 + 0.5, POUR1 - 0.2, 0.5, 0.4); jg.rotation.set(0, rad(yPour - 90), 0); jg.userData.body.rotation.z = -rad(55) * tip;      // hanging from her beak by the bail, the jug tips toward the jar
        const st = jg.userData.stream; st.visible = tip > 0.6; if (st.visible) { jg.updateMatrixWorld(true); const sp = jg.userData.body.localToWorld(_w.set(0.35, 0.5, 0)); const top = sp.y, bot = props.jarOut.userData.h + 0.04; st.position.copy(jg.worldToLocal(_w.set(sp.x, top, sp.z))); st.scale.set(1, Math.max(0.05, top - bot), 1); st.rotation.set(0, 0, 0); } } }
    props.jarC.visible = props.jarF.visible = t >= S5.tIn + 1.2 && t < S7.tIn;
    // the jar on the nose: from the nose going in until the pop, it rides the fox's nose; after the pop it hops home
    const jf = props.jarF, h = jf.userData.h;
    if (t >= L('R05_bottle:5').t0 && t < tPop) { const n = fox.nose(_w); const lift = clamp((t - L('R05_bottle:5').t0) / 0.5); jf.position.set(n.x, n.y - h - 0.02 + 0.0 * lift, n.z); jf.rotation.set(0.12 * Math.sin(t * 5), 0, 0.14 * Math.sin(t * 5.5)); }
    else if (t >= tPop && t < tPop + 0.6) { const n0 = [fJar[0] + 0.3, 0.4, fJar[2]], k = (t - tPop) / 0.6; jf.position.set(lerp(n0[0], P.jarF[0], k), Math.max(0, lerp(n0[1], 0, k) + 1.2 * k * (1 - k)), lerp(n0[2], P.jarF[2], k)); jf.rotation.set(0, 0, 0.6 * (1 - k) * Math.sin(k * 9)); }
    else { jf.position.set(...P.jarF); const tw = t >= L('R05_bottle:3').t0 + 1.0 && t < L('R05_bottle:3').t1 + 0.4 ? Math.sin((t - L('R05_bottle:3').t0) * 3.2) : 0; jf.rotation.set(0, 1.2 * tw + (t > L('R05_bottle:3').t0 ? (t - L('R05_bottle:3').t0) * 0.6 : 0) * (t < L('R05_bottle:3').t1 + 0.4 ? 1 : 0), 0); }
    props.plateR.visible = t >= S6.tIn + 0.8 && t < S7.tIn;
    props.jarX.visible = t >= DISH.jar; props.plateX.visible = t >= DISH.plate; props.bowl.visible = t >= DISH.bowl; props.flower.visible = t >= DISH.flower;
    props.plateX.userData.soup.visible = t < at('R08_together:6', 0.6) || t < S8.tIn;
    for (const l of props.lanterns) l.visible = t >= S7.tIn + 2.6;
    for (const h of stage.sets.feast) h.group.visible = t >= S7.tIn + 1.2;      // the feast lies hidden under the page until its scene
    // night
    if (t >= NIGHT0) { moodOn = true; if (t < NIGHT1) H.mixMood('day', 'dusk', clamp((t - NIGHT0) / (NIGHT1 - NIGHT0))); else H.mixMood('dusk', 'night', 0.75 * clamp((t - NIGHT1) / (NIGHT2 - NIGHT1))); }
    else if (moodOn) { moodOn = false; H.mixMood('day'); }
  };

  // ---- the lens: one continuous path ------------------------------------------------------------------------------------
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const head = (A, dy = 1.9, w = 0.5) => (t) => up(smoothF(A, t, w), dy);
  const midOf = (a, b, dy = 1.6) => [(a[0] + b[0]) / 2, dy, (a[2] + b[2]) / 2];
  const base = { band: 0.36, ramp: 0.3, blur: 16, exposure: 0.82, near: 1 };
  const shots = [
    { name: 'wide: the meadow rises', t: 0, move: 0, at: [0, 2.2, -2.5], yaw: -2, pitch: 40, dist: 44, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'the fox at his cottage', t: at('R01_invite:2', 0, -0.6), move: 2.2, at: up(P.f0, 1.4, -0.4), yaw: 12, pitch: 26, dist: 11, band: 0.42, drift: { dist: -0.05, yaw: 0.25 } },
    { name: 'the crane by her hut', t: at('R01_invite:2', 0.5, -0.6), move: 2.4, at: up(P.c0, 1.8), yaw: -10, pitch: 24, dist: 13, band: 0.44, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'the letter: across the meadow', t: L('R01_invite:3').t0 - 0.6, move: 2.4, at: (t) => midOf(smoothF(F, t), smoothF(Cr, t), 1.6), yaw: 4, pitch: 30, dist: 21, band: 0.4, drift: { dist: -0.12, yaw: 0.1 } },
    { name: 'come to dinner', t: L('R01_invite:4').t0 - 0.5, move: 1.8, at: up(P.f1, 1.9, 1.2), yaw: 18, pitch: 20, dist: 12.5, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'thank you! the hop', t: L('R01_invite:5').t0 - 0.3, move: 1.8, at: midOf(P.f1, P.c1, 2.0), yaw: 6, pitch: 24, dist: 13.5, band: 0.46, drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'I will come', t: L('R01_invite:6').t0 - 0.3, move: 1.6, at: up(P.c1, 2.5, -0.4), yaw: -22, pitch: 18, dist: 10, band: 0.46, drift: { dist: -0.04, yaw: -0.2 } },
    { name: 'across the page to the kitchen', t: S2.tIn + 0.3, move: 3.4, at: [KX + 0.2, 2.4, -0.4], yaw: 0, pitch: 30, dist: 26, band: 0.4, drift: { dist: -0.12, yaw: 0.1 } },
    { name: 'the fox at the stove', t: L('R02_kitchen:2').t0 - 0.6, move: 2.0, at: up(P.fStove, 1.4, -0.7, -0.5), yaw: 8, pitch: 24, dist: 10.5, band: 0.44, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the pot steams', t: L('R02_kitchen:4').t0 - 0.5, move: 1.8, at: [KX - 3.3, 1.5, -1.5], yaw: 10, pitch: 30, dist: 7.0, band: 0.44, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'he stirs', t: L('R02_kitchen:5').t0 - 0.4, move: 1.8, at: up(P.fStove, 1.4, -0.6, -0.5), yaw: 14, pitch: 22, dist: 9.5, band: 0.46, drift: { dist: -0.04, yaw: -0.2 } },
    { name: 'a flat plate, he giggles', t: L('R02_kitchen:6').t0 - 0.2, move: 1.6, at: up(P.fStove, 1.85, 0.2), yaw: 6, pitch: 16, dist: 9.0, band: 0.48, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'the kitchen: she comes in', t: S3.tIn + 0.2, move: 2.2, at: [KX + 1.4, 1.8, 0.4], yaw: -4, pitch: 28, dist: 19, band: 0.4, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'the flat plate', t: at('R03_plate:2', 0.35, -0.6), move: 1.8, at: [plateFw[0] + 0.9, 1.25, plateFw[2]], yaw: 4, pitch: 30, dist: 6.4, band: 0.42, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'a plate for her too', t: L('R03_plate:3').t0 - 0.3, move: 1.8, at: midOf(P.fTable, P.cTable, 1.7), yaw: 2, pitch: 24, dist: 12.5, band: 0.44, drift: { dist: -0.05, yaw: 0.12 } },
    { name: 'peck, peck: the beak on the plate', t: L('R03_plate:4').t0 + 0.2, move: 1.8, at: [plateCw[0] + 0.1, 1.55, plateCw[2]], yaw: -30, pitch: 22, dist: 7.4, focus: [plateCw[0] + 0.2, 1.3, plateCw[2]], band: 0.46, drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'she cannot eat', t: L('R03_plate:5').t0 + 1.6, move: 1.8, at: up(P.cTable, 2.6, -0.2), yaw: -16, pitch: 20, dist: 9.5, band: 0.46, drift: { dist: -0.04, yaw: -0.15 } },
    { name: 'he licks it clean', t: L('R03_plate:6').t0 - 0.3, move: 1.6, at: [plateFw[0] - 0.2, 1.5, plateFw[2]], yaw: 30, pitch: 22, dist: 7.6, band: 0.46, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'her empty plate, her sad face', t: at('R03_plate:6', 0.55), move: 1.8, at: up(P.cTable, 2.2, -0.7), yaw: -26, pitch: 22, dist: 9.5, band: 0.46, drift: { dist: -0.04, yaw: -0.2 } },
    { name: 'she trudges home', t: L('R03_plate:7').t0, move: 2.2, at: [KX + 2.6, 1.8, 0.6], yaw: -8, pitch: 26, dist: 17, band: 0.42, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'across the page: the meadow', t: S4.tIn + 0.3, move: 3.6, at: [0.4, 2.2, -3.0], yaw: 0, pitch: 38, dist: 40, band: 0.36, drift: { dist: -0.2, yaw: 0.1 } },
    { name: 'the crane calls', t: L('R04_cranehouse:2').t0 - 0.6, move: 2.0, at: up(P.cHut, 2.4, 0.0), yaw: -24, pitch: 20, dist: 12, band: 0.44, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the tall jar at her door', t: L('R04_cranehouse:3').t0 + 0.3, move: 2.0, at: [P.jarOut[0] + 0.45, 2.0, P.jarOut[2] - 0.2], yaw: -24, pitch: 12, dist: 9.4, band: 0.46, drift: { dist: -0.04, yaw: 0.25 } },
    { name: 'the fox hops', t: L('R04_cranehouse:4').t0 - 0.4, move: 2.0, at: up(P.fDen, 1.6, 0.6), yaw: 24, pitch: 22, dist: 10, band: 0.46, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'he runs over', t: L('R04_cranehouse:5').t0, move: 2.0, at: (t) => up(smoothF(F, t, 0.9), 1.2), yaw: 4, pitch: 28, dist: 16, band: 0.44, focus: head(F, 1.3, 0.9), drift: { dist: 0, yaw: -0.1 } },
    { name: 'across the page: the crane room', t: S5.tIn + 0.3, move: 3.4, at: [CX + 0.2, 2.4, -0.2], yaw: 0, pitch: 28, dist: 24, band: 0.4, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'the jar is a tower', t: L('R05_bottle:2').t0 - 0.4, move: 2.0, at: [P.jarF[0] - 0.9, 1.7, P.jarF[2] + 0.3], yaw: 28, pitch: 8, dist: 9.5, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'round and round', t: L('R05_bottle:3').t0 - 0.2, move: 1.8, at: [P.jarF[0] - 0.45, 1.6, P.jarF[2] - 0.2], yaw: 20, pitch: 14, dist: 8.4, band: 0.48, drift: { dist: -0.03, yaw: 0.25 } },
    { name: 'sniff: the nose goes in', t: L('R05_bottle:4').t0, move: 1.8, at: [P.jarF[0] - 0.4, 2.2, P.jarF[2] - 0.25], yaw: 20, pitch: 10, dist: 7.4, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'stuck!', t: L('R05_bottle:5').t0 - 0.2, move: 1.4, at: [fJar[0] + 0.4, 1.9, fJar[2] + 0.25], yaw: 20, pitch: 12, dist: 8.8, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'pop! bump!', t: L('R05_bottle:6').t0 + 0.2, move: 1.6, at: [fJar[0] + 0.3, 1.3, fJar[2] + 0.3], yaw: 18, pitch: 20, dist: 10.5, band: 0.48, drift: { dist: -0.04, yaw: -0.1 } },
    { name: 'she sips; he is hungry', t: L('R05_bottle:7').t0 - 0.2, move: 2.0, at: [CX + 1.6, 1.8, 0.2], yaw: 0, pitch: 22, dist: 13, band: 0.44, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'the beak in the jar', t: at('R05_bottle:7', 0.15), move: 1.6, at: [P.jarC[0] - 0.4, 2.3, P.jarC[2]], yaw: 30, pitch: 14, dist: 8.0, band: 0.48, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'his empty tummy', t: at('R05_bottle:7', 0.55), move: 1.6, at: up(fJar, 1.1, -0.4, 0.5), yaw: 22, pitch: 18, dist: 7.6, band: 0.48, drift: { dist: -0.03, yaw: 0.15 } },
    { name: 'the plate and the jar', t: S6.tIn + 0.4, move: 2.2, at: [CX + 0.6, 1.6, -0.2], yaw: 0, pitch: 24, dist: 14, band: 0.42, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'a long beak, a flat plate', t: L('R06_why:2').t0 - 0.4, move: 1.8, at: [plateRw[0] + 0.6, 1.25, plateRw[2] + 0.2], yaw: -8, pitch: 34, dist: 8.4, band: 0.46, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'a short snout, a narrow neck', t: L('R06_why:3').t0 - 0.4, move: 1.8, at: [P.jarF[0] - 0.4, 2.2, P.jarF[2] - 0.25], yaw: 20, pitch: 10, dist: 7.4, band: 0.48, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'they look at each other', t: L('R06_why:4').t0 - 0.3, move: 1.8, at: midOf(fJar, P.cRoom, 2.0), yaw: 2, pitch: 20, dist: 11, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'across the page: the feast rises', t: S7.tIn + 0.3, move: 3.6, at: [0, 2.0, 0.4], yaw: 0, pitch: 34, dist: 26, band: 0.4, drift: { dist: -0.12, yaw: 0.1 } },
    { name: 'the guests come', t: L('R07_guests:3').t0 - 0.3, move: 2.2, at: [-2.8, 1.4, 2.8], yaw: 22, pitch: 26, dist: 17, band: 0.44, focus: head(Du, 0.8, 0.6), drift: { dist: -0.05, yaw: 0.15 } },
    { name: 'a dish for each', t: L('R07_guests:4').t0 - 0.3, move: 2.0, at: [0.6, 1.4, 0.2], yaw: 0, pitch: 28, dist: 13, band: 0.44, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'everyone smiles', t: L('R07_guests:5').t0 - 0.3, move: 2.0, at: [0.2, 1.8, 0.6], yaw: -4, pitch: 30, dist: 18, band: 0.42, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'night falls on the feast', t: S8.tIn + 0.2, move: 3.0, at: [0, 2.2, -0.2], yaw: 2, pitch: 32, dist: 24, band: 0.4, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'sorry', t: L('R08_together:3').t0 - 0.3, move: 1.8, at: up(P.fFeast, 1.7, 0.6), yaw: 50, pitch: 16, dist: 9.0, band: 0.46, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'sorry too', t: L('R08_together:4').t0 - 0.3, move: 1.8, at: up(P.cFeast, 2.5, -0.6), yaw: -26, pitch: 18, dist: 10, band: 0.46, drift: { dist: -0.03, yaw: -0.2 } },
    { name: 'it is all right', t: L('R08_together:4').t1 - 0.5, move: 1.2, at: midOf(P.fFeast, P.cFeast, 1.9), yaw: 0, pitch: 22, dist: 13, band: 0.46, drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'everyone eats', t: L('R08_together:6').t0 - 0.2, move: 2.0, at: [0.6, 1.4, 0.6], yaw: 6, pitch: 26, dist: 14, band: 0.44, drift: { dist: -0.05, yaw: 0.12 } },
    { name: 'wide: the feast goes on', t: L('R08_together:7').t0, move: 3.4, at: [0, 2.2, -1.0], yaw: -4, pitch: 36, dist: 32, band: 0.38, drift: { dist: 0.2, yaw: -0.1 } },
  ];

  // ---- the sound ------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -4, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, S8.tIn + 2, { gain_db: -6, fadeIn: 2.0, fadeOut: 3.0 });
  D.loop('music.home', 0.4, S3.tIn + 8, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.4 });
  D.loop('music.build', S4.tIn + 1.0, S6.tIn + 1.0, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.home', S7.tIn + 0.6, END - 0.6, { gain_db: -4, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(S2.tIn + 0.6, 3); flaps(S4.tIn + 0.3, 2, 'paper.fold_down'); flaps(S5.tIn + 0.6, 3); flaps(S7.tIn + 0.3, 2, 'paper.fold_down'); flaps(S7.tIn + 1.6, 3);
  for (let k = 0; k < 7; k++) D.sound('foot.pig.grass', l13.t0 + k * 0.5, { gain_db: -6 });
  D.sound('sm.paper_rustle', tGive, { gain_db: -2 }); D.sound('wc.boing', tHop1, { gain_db: -6 });
  for (let k = 0; k < 4; k++) D.sound('wc.bubble', L('R02_kitchen:2').t0 + 0.3 + k * 0.7, { gain_db: -8 - k });
  for (let k = 0; k < 4; k++) D.sound('wc.bubble', L('R02_kitchen:4').t0 + 0.1 + k * 0.5, { gain_db: -7 - k });
  for (const p0 of PECKS) D.sound('paper.pat', p0, { gain_db: 2 });
  for (const p0 of TAPS) D.sound('paper.pat', p0, { gain_db: 0 });
  D.sound('wg.tiptoe', l37.t0 + 0.4, { gain_db: -4 });
  D.sound('ui.pop', at('R04_cranehouse:3', 0.05), { gain_db: -4 });
  D.sound('wc.boing', tFoxHop[0], { gain_db: -6 }); D.sound('wc.boing', tFoxHop[1], { gain_db: -8 });
  D.sound('sm.scurry', l45.t0 + 0.2, { gain_db: -2 }); D.sound('sm.scurry', l45.t0 + 1.6, { gain_db: -4 });
  D.sound('wg.tiptoe', at('R05_bottle:4', 0.05), { gain_db: -5 });
  D.sound('tn.squeak', L('R05_bottle:5').t0 + 0.2, { gain_db: -4 });
  D.sound('wg.pop', tPop, { gain_db: 1 }); D.sound('wolf.flop', tThud, { gain_db: 0 });
  for (const k of Object.keys(DISH)) D.sound('ui.pop', DISH[k], { gain_db: -5 });
  D.sound('wc.boing', tOk1, { gain_db: -7 }); D.sound('wc.boing', tOk2, { gain_db: -7 });
  D.sound('spk.bird_finch', 2.2, { gain_db: -4 }); D.sound('spk.bird_robin', S4.tIn + 2.4, { gain_db: -5 }); D.sound('spk.bird_finch', S7.tIn + 3.0, { gain_db: -5 });
  const shake = (t) => { const y = quiver(t, tThud, 0.05, 7, 9); return y ? [0, y, 0] : null; };

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => (who === 'fox'
    ? [[0, 0.26, 0.2], [-0.16, 0.28, 0.2], [0.16, 0.28, 0.2], [0, 0.12, 0.4]].map((p) => v3(fox.headPoint(p[0], p[1], p[2], _h)))
    : [[0, 0.12, 0.1], [-0.07, 0.12, 0.1], [0.07, 0.12, 0.1], [0, 0.18, 0.08]].map((p) => v3(crane.headPoint(p[0], p[1], p[2], _h))));
  const expressions = () => {
    const out = [];
    for (const f of Object.keys(fox.constructor === Object ? {} : {})) out.push(f);
    return out;
  };
  return { update, shots, base, shake, speakerPoint, expressions, spots: P, F, Cr };
}
