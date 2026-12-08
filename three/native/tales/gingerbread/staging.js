// 진저브레드맨 / staging: what everyone, the sets, the lens and the sound do at every moment, as pure functions of the
// tale time. Every time comes from the timeline (the measured clips), so a re-timed line moves its action with it.
//   R01-R03  inside the cottage (its front wall, window frames, roof and chimney lifted away while the lens is in)
//   R04-R11  the road: the man runs station to station; whoever he passes joins the chase at their own pace
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { roadZ, COTTAGE, FLOOR_Y } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 4.2,
  leads: { R04_yard: 2.6, R05_barn: 3.4, R11_evening: 3.4 },
  pads: { 'R05_barn:2': { seg: { 1: 0.45 } }, 'R06_field:2': { seg: { 1: 0.45 } }, 'R03_oven:4': { post: 0.4 }, 'R03_oven:8': { post: 0.6 }, 'R04_yard:2': { pre: 1.0 }, 'R10_caught:3': { post: 0.3 }, 'R10_caught:4': { post: 0.5 }, 'R11_evening:5': { post: 1.2 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, cast, world, life }) {
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], S = (k) => tl.byId[k], END = tl.duration;
  const Y0 = 0.03, YF = FLOOR_Y + 0.03, CT = COTTAGE;
  const { man, granny, grandpa, thresha, threshb, mowa, mowb, cow, pig, fox } = cast;
  const roadP = (x, dz = 0) => [x, Y0, roadZ(x) + dz];
  let camRef = null; const camPos = new THREE.Vector3();

  // ---- key times ------------------------------------------------------------------------------------------------------------
  const tCutIn = L('R01_kitchen:2').t0 - 0.35;                  // the lens goes in through the window (a cut)
  const tCutOut = S('R04_yard').tIn;                            // and out to the yard as he runs out of the side door
  const inside = (t) => t >= tCutIn && t < tCutOut;
  const tStamp = at('R01_kitchen:5', 0.72);                     // "꾹 찍었어요": the cookie is cut
  const tMouth = at('R02_decorate:2', 0.7), tEyes = at('R02_decorate:3', 0.2), tButtons = at('R02_decorate:3', 0.48), tShoes = at('R02_decorate:3', 0.76);
  const tTray0 = S('R03_oven').tIn + 0.4, tTrayIn = at('R03_oven:1', 0.42), tDoorShut = tTrayIn + 0.9;
  const tOpen = at('R03_oven:3', 0.35), tBang = L('R03_oven:4').t0 + 0.1, tJump = at('R03_oven:4', 0.62), tLand = tJump + 0.62;
  const tRunOut = L('R03_oven:8').t0 + 0.6, tGone = L('R03_oven:8').t1 + 0.3;

  // ---- the sets rise at the opening (the kitchen inside the cottage with them)
  stage.wave('road', 0.3, true, { spread: 0.5 });
  stage.wave('kitchen', 0.6, true);

  // ---- doors, the tray, the cottage's lifted walls ------------------------------------------------------------------------------
  const P = world.cottage.userData.parts, frames = world.cottage.children.filter((c) => c.isMesh && !Object.values(P).includes(c));
  const lifted = [P.front, P.roofF, P.roofB, P.chimney, ...frames];
  const DOOR = track([[tTrayIn - 1.6, 0], [tTrayIn - 0.9, 1.4], [tDoorShut - 0.2, 1.4], [tDoorShut, 0, 'in'], [tOpen - 0.3, 0], [tOpen + 0.5, 0.5], [tBang - 0.05, 0.5], [tBang + 0.18, 1.5, 'snap']]);

  // ---- the man's way: the tray, the oven, the floor, out of the door, then station to station ---------------------------------
  const TRAY = world.trayAt, OVEN_IN = [-39.4, 1.0, -5.9], FLOOR = [-39.8, YF, -2.7], DOOR_IN = [-37.2, YF, -1.8], DOOR_OUT = [-35.0, YF, -1.8];
  const ST = [
    { key: 'R05_barn', x: -18.0 }, { key: 'R06_field', x: -1.0 }, { key: 'R07_cow', x: 17.0 }, { key: 'R08_pig', x: 34.0 }, { key: 'R09_fox', x: 46.2 },
  ];
  const lineN = (k, n) => L(`${k}:${n}`);
  const CHASE_LINE = { R05_barn: 5, R06_field: 5, R07_cow: 5, R08_pig: 5 };
  const tLast = (k) => L(`${k}:${CHASE_LINE[k]}`).t0;
  const runKeys = [];                                            // [t, x] along the road (exterior)
  runKeys.push([tCutOut, -35.4], [tCutOut + 2.2, -29.5], [at('R04_yard:4', 0, 3.6), -29.5]);
  ST.forEach((s, i) => {
    runKeys.push([S(s.key).tFirst - 0.4, s.x]);
    if (i < ST.length - 1) runKeys.push([tLast(s.key) + 1.0, s.x]);
  });
  // R10: he runs on past the oak; the fox overtakes and blocks him
  const tR10 = L('R10_caught:1').t0, tBlock = at('R10_caught:3', 0, 0.55), tGrab = at('R10_caught:4', 0, 0.15);
  runKeys.push([tR10 + 1.0, 46.2], [tBlock, 53.0]);
  const manX = track(runKeys.map(([t, x]) => [t, x, 'lin']), 'lin');
  const CATCH = [53.0, Y0, roadZ(52) + 0.2];

  // ---- the chasers: each joins at a time from a place, then jogs at its own pace, never reaching him ---------------------------
  const CH = {
    granny: { join: L('R04_yard:1').t0 - 0.7, from: [-36.2, -1.8], v: 0.2, dz: 0.5, gap: 2.4, end: [40.0, 1.2] },
    grandpa: { join: L('R04_yard:1').t1 + 0.1, from: [-36.2, -1.8], v: 0.22, dz: 1.2, gap: 3.4, end: [42.4, -0.2] },
    thresha: { join: tLast('R05_barn') + 1.6, from: [-22.2, 0.3], v: 0.2, dz: 0.6, gap: 2.0, end: [44.2, 1.0] },
    threshb: { join: tLast('R05_barn') + 2.0, from: [-17.8, 0.1], v: 0.21, dz: -0.5, gap: 2.8, end: [45.8, -0.6] },
    mowa: { join: tLast('R06_field') + 1.6, from: [-5.6, 0.5], v: 0.2, dz: 0.4, gap: 2.2, end: [38.2, -0.4] },
    mowb: { join: tLast('R06_field') + 2.0, from: [-1.6, 0.1], v: 0.21, dz: -0.6, gap: 3.0, end: [47.6, 0.9] },
    cow: { join: tLast('R07_cow') + 1.4, from: [14.0, -1.6], v: 0.18, dz: -0.9, gap: 3.6, end: [36.0, 0.6] },
    pig: { join: tLast('R08_pig') + 1.4, from: [30.7, -1.2], v: 0.18, dz: 0.8, gap: 2.2, end: [49.8, 0.2] },
  };
  const tArr0 = S('R11_evening').tIn, tArr1 = at('R11_evening:2', 0, 1.2), tHome0 = at('R11_evening:5', 0, 0.9);
  const chase = (c, t) => {
    if (t < c.join) return null;
    const run = c.v * (t - c.join), x0 = c.from[0];
    let x = Math.min(Math.max(x0, roadEnter(c, x0)) + run, manX(Math.min(t, tBlock)) - c.gap);
    x = Math.max(x, x0);
    if (t > tArr0) x = lerp(x, c.end[0], ease.io(clamp((t - tArr0) / (tArr1 - tArr0))));
    if (t > tHome0) x -= 0.75 * (t - tHome0);
    const onRoad = clamp((t - c.join) / 1.4), z = lerp(c.from[1], roadZ(x) + (t > tArr0 ? lerp(c.dz, c.end[1] - roadZ(c.end[0]), ease.io(clamp((t - tArr0) / (tArr1 - tArr0)))) : c.dz), ease.io(onRoad));
    return [x, Y0, z];
  };
  const roadEnter = (c, x0) => x0;

  // ---- one actor's moment: where it is, which way it faces, how fast it goes -----------------------------------------------------
  const prevPos = {}, gaitPhase = {};
  const sample = (fn, t, dt = 0.08) => { const a = fn(t - dt), b = fn(t + dt); if (!a || !b) return { v: 0, dir: null }; const dx = b[0] - a[0], dz = b[2] - a[2], v = Math.hypot(dx, dz) / (2 * dt); return { v, dir: Math.atan2(dx, dz) }; };
  const lensYaw = (p) => Math.atan2(camPos.x - p[0], camPos.z - p[2]);

  // the man's position (interior and exterior)
  const manPos = (t) => {
    if (t < tStamp) return null;
    if (t < tTray0) return [TRAY[0], TRAY[1] + 0.04, TRAY[2] + 0.8];
    if (t < tTrayIn + 0.3) { const tp = trayPos(t); return [tp[0], tp[1] + 0.04, tp[2] + 0.8]; }
    if (t < tJump) return [OVEN_IN[0], OVEN_IN[1] + 0.05, OVEN_IN[2] + 0.8];
    if (t < tLand) { const u = (t - tJump) / (tLand - tJump), a = [OVEN_IN[0], OVEN_IN[1] + 0.05, OVEN_IN[2] + 1.0]; return [lerp(a[0], FLOOR[0], u), lerp(a[1], FLOOR[1], u) + 1.3 * 4 * u * (1 - u), lerp(a[2], FLOOR[2], u)]; }
    if (t < tRunOut) return FLOOR;
    if (t < tCutOut) { const u = clamp((t - tRunOut) / (tGone - tRunOut)); const k1 = clamp(u / 0.7), k2 = clamp((u - 0.7) / 0.3); return u < 0.7 ? [lerp(FLOOR[0], DOOR_IN[0], k1), YF, lerp(FLOOR[2], DOOR_IN[2], k1)] : [lerp(DOOR_IN[0], DOOR_OUT[0], k2), YF, DOOR_IN[2]]; }
    if (t < tBlock) { const x = manX(t); return x < -35 ? [x, Y0, lerp(-1.6, roadZ(-35), clamp((x + 35.6) / 1.2))] : roadP(x, -0.1); }
    return [CATCH[0], Y0, CATCH[2]];
  };
  // the tray: on the table, then in granny's hands, then into the oven
  const trayPos = (t) => {
    if (t < tTray0) return TRAY;
    if (t < tTrayIn - 1.0) { const g = grannyPos(t), yaw = grannyYaw(t); return [g[0] + Math.sin(yaw) * 0.85, 1.75, g[2] + Math.cos(yaw) * 0.85]; }
    const u = clamp((t - (tTrayIn - 1.0)) / 1.2), g = grannyPos(tTrayIn - 1.0), yaw = grannyYaw(tTrayIn - 1.0), a = [g[0] + Math.sin(yaw) * 0.85, 1.75, g[2] + Math.cos(yaw) * 0.85];
    return [lerp(a[0], OVEN_IN[0], u), lerp(a[1], OVEN_IN[1], u), lerp(a[2], OVEN_IN[2], u)];
  };
  // granny and grandpa in the kitchen (then the chase, then the window at the end)
  const GR_K = [-48.1, YF, -2.9], GP_K = [-41.6, YF, -2.3], GR_OVEN = [-41.3, YF, -3.1], GR_WIN = [CT.x - 4.2, 0.95, CT.z + CT.d - 1.1], GP_WIN = [CT.x + 3.6, 0.95, CT.z + CT.d - 1.1];
  const grannyK = track([[tTray0, GR_K], [tTray0 + 0.4, [GR_K[0] + 1.0, YF, GR_K[2] - 0.2]], [tTrayIn - 1.1, GR_OVEN]]);
  const grannyPos = (t) => (t < tCutOut ? grannyK(t) : null);
  const grannyYaw = (t) => (t < tTray0 + 0.4 ? rad(70) : t < tTrayIn - 1.1 ? Math.atan2(GR_OVEN[0] - GR_K[0], GR_OVEN[2] - GR_K[2]) : rad(150));
  const tWin = at('R11_evening:6', 0, -1.2);
  const posOf = {
    man: manPos,
    granny: (t) => (t >= tWin ? GR_WIN : t < tCutOut ? grannyPos(t) : chase(CH.granny, t) || [-36.6, Y0, -1.8]),
    grandpa: (t) => (t >= tWin ? GP_WIN : t < tCutOut ? GP_K : chase(CH.grandpa, t) || [-36.6, Y0, -1.8]),
    thresha: (t) => (t >= tWin ? null : chase(CH.thresha, t) || [CH.thresha.from[0], Y0, CH.thresha.from[1]]),
    threshb: (t) => (t >= tWin ? null : chase(CH.threshb, t) || [CH.threshb.from[0], Y0, CH.threshb.from[1]]),
    mowa: (t) => (t >= tWin ? null : chase(CH.mowa, t) || [CH.mowa.from[0], Y0, CH.mowa.from[1]]),
    mowb: (t) => (t >= tWin ? null : chase(CH.mowb, t) || [CH.mowb.from[0], Y0, CH.mowb.from[1]]),
    cow: (t) => (t >= tWin ? null : chase(CH.cow, t) || [CH.cow.from[0], Y0, CH.cow.from[1]]),
    pig: (t) => (t >= tWin ? null : chase(CH.pig, t) || [CH.pig.from[0], Y0, CH.pig.from[1]]),
    fox: (t) => foxPos(t),
  };
  // the fox: lying under the oak, up and stretching, then the run that overtakes him, the block, the walk into the forest
  const FOX_BED = [48.4, Y0, 0.4], tFoxUp = at('R09_fox:8', 0, 0.3), tFoxRun = tR10 + 2.4, tFoxGo = at('R11_evening:1', 0, 0.5);
  const foxRun = track([[tFoxRun, [FOX_BED[0], FOX_BED[2]]], [tBlock - 0.25, [55.4, roadZ(52) + 0.4]], [tBlock + 0.35, [54.9, roadZ(52) + 0.9]]], 'lin');
  const foxPos = (t) => {
    if (t < tFoxRun) return FOX_BED;
    if (t < tFoxGo) { const q = foxRun(t); return [q[0], Y0, q[1]]; }
    if (t > tFoxGo + 6) return null;
    const q = foxRun(tFoxGo), u = (t - tFoxGo) / 6; return [lerp(q[0], 60, u), Y0, lerp(q[1], -9, u)];
  };

  // ---- faces and poses ------------------------------------------------------------------------------------------------------------
  const EMO = { man: { null: 'none', happy: 'happy', toneup: 'toneup' }, fox: { null: 'tonedown', tonedown: 'tonedown', happy: 'happy' } };
  const speaking = (who, t) => { const sp = D.speaking(t); return sp && sp.who === who ? sp : null; };
  const faceFor = (who, sp, fallback) => {
    if (!sp) return fallback;
    const e = sp.seg.emotion ?? null;
    if (who === 'man') { if (/R10_caught:(2|5|6|7)/.test(sp.line.id)) return 'oops'; return EMO.man[e] || 'happy'; }
    if (who === 'fox') return EMO.fox[e] || 'tonedown';
    if (who === 'cow') return 'none';
    if (who === 'pig') return 'toneup';
    return e || 'none';
  };
  const personPose = (a, who, p, t, { run = 0, phase = 0, sp = null, extra = {}, face = 'none', yaw = 0, headYaw = 0 } = {}) => {
    const s = Math.sin(phase * Math.PI), lv = sp ? sp.level : 0, emo = sp ? (sp.seg.emotion || 'none') : face;
    const up = emo === 'toneup' ? 1 : 0, hap = emo === 'happy' ? 1 : 0;
    a.group.position.set(p[0], p[1], p[2]); a.group.rotation.y = yaw;
    a.setFace(sp ? faceFor(who, sp, face) : face, sp ? sp.open : (face === 'pant' && Math.sin(t * 9) > 0));
    a.pose({ y: run * 0.07 * Math.abs(s), lean: run * 12 + (sp ? -2 * lv : 0), legL: run * 34 * s, legR: -run * 34 * s,
      armL: [run * -30 * s + (1 - run) * (10 + 50 * up + 20 * hap * Math.max(0, Math.sin(t * 2.2))), 8 + 20 * up], armR: [run * 30 * s + (1 - run) * (10 + 70 * up + 40 * pulse(t, sp ? sp.seg.t0 : 0, sp ? sp.seg.t1 : 0, 0.3, 0.4) * hap), 8 + 18 * up],
      headYaw, headPitch: (sp ? -3 * lv : 0) + 1.5 * Math.sin(t * 1.3), headRoll: 2 * Math.sin(t * 0.9 + p[0]), tool: 20, ...extra });
  };
  const faceLens = (p, bodyYaw, k = 0.85, lim = 70) => clamp(deg(Math.atan2(Math.sin(lensYaw(p) - bodyYaw), Math.cos(lensYaw(p) - bodyYaw))) * k, -lim, lim);

  // ---- the lens: shots ------------------------------------------------------------------------------------------------------------
  const head = (who, t) => {
    const p = posOf[who](t); if (!p) return [0, 0, 0];
    const a = cast[who], hY = who === 'man' ? 1.32 : a.headY ?? (a.H * 0.8);
    if (who === 'man' && t < tJump) return [p[0], p[1] + 0.15, p[2] - 1.3];
    if (['cow', 'pig', 'fox'].includes(who)) { const yaw = a.group.rotation.y, f = a.L / 2; return [p[0] + Math.sin(yaw) * f, p[1] + a.H - 0.55 - (who === 'fox' && t < tFoxUp ? 0.55 : 0), p[2] + Math.cos(yaw) * f]; }
    return [p[0], p[1] + hY, p[2]];
  };
  const sm = (fn, w = 0.5) => (t) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = fn(t - w * i / 4); o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };
  const hs = {}; for (const w of Object.keys(posOf)) hs[w] = sm((t) => head(w, t), 0.4);
  const up = (p, dy = 0, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const shots = [], cuts = [tCutIn, tCutOut];
  const shot = (o) => shots.push(o);
  /** A shot on a speaker: the head followed and in focus. */
  const on = (who, t, o = {}) => shot({ name: `${who}`, t, move: o.move ?? 1.1, at: (tt) => up(hs[who](tt), o.dy ?? -0.2, o.dx ?? 0, o.dz ?? 0), focus: (tt) => hs[who](tt), yaw: o.yaw ?? 0, pitch: o.pitch ?? 20, dist: o.dist ?? 12, band: o.band ?? 0.5, drift: o.drift ?? { dist: -0.05, yaw: 0.15 } });
  // every character seg gets the lens on its speaker (consecutive segs of one speaker share a shot); narration lines get the
  // scene's own shots (below), which may be overridden by the speaker shots
  const SPK = { granny: { yaw: 14, dist: 9.5, pitch: 16 }, grandpa: { yaw: -12, dist: 9.5, pitch: 16 }, man: { yaw: 8, dist: 6.5, pitch: 14 }, thresha: { yaw: 10, dist: 10 }, threshb: { yaw: -10, dist: 10 }, mowa: { yaw: 10, dist: 10 }, mowb: { yaw: -10, dist: 10 }, cow: { yaw: 10, dist: 11 }, pig: { yaw: 6, dist: 8.5 }, fox: { yaw: -8, dist: 9 } };
  // the narration shots, scene by scene
  const kitchen = [CT.x, 1.6, CT.z + 4.2], tableC = [world.tableTop[0], world.tableTop[1], world.tableTop[2]];
  shot({ name: 'wide: the cottage in the snow', t: 0, move: 0, at: [-41.5, 3.2, -1.0], yaw: 16, pitch: 30, dist: 44, band: 0.4, drift: { dist: -0.9, yaw: -0.3 } });
  shot({ name: 'to the window', t: L('R01_kitchen:1').t0 + 2.2, move: 5.0, at: [CT.x - 4.2, 3.2, CT.z + CT.d], yaw: 4, pitch: 14, dist: 15, band: 0.4, drift: { dist: -0.6, yaw: 0 } });
  shot({ name: 'inside: the two of them', t: tCutIn, move: 0, at: up(kitchen, 0.6, -1.4), focus: tableC, yaw: 2, pitch: 22, dist: 17, band: 0.6, drift: { dist: -0.2, yaw: 0.2 } });
  shot({ name: 'the dough, the cutter', t: L('R01_kitchen:5').t0 - 0.4, move: 1.4, at: up(tableC, 0.2, -0.2), yaw: -6, pitch: 38, dist: 8.5, band: 0.6, drift: { dist: -0.05, yaw: 0.2 } });
  shot({ name: 'the cookie on the tray', t: S('R02_decorate').tIn + 0.3, move: 2.4, at: up(world.trayAt, 0.4, -0.6), focus: world.trayAt, yaw: 4, pitch: 40, dist: 9, band: 0.6, drift: { dist: -0.06, yaw: 0.1 } });
  shot({ name: 'eyes, buttons, shoes', t: L('R02_decorate:3').t0 - 0.5, move: 1.2, at: up(world.trayAt, 0.0, 0, 0), focus: up(world.trayAt, 0.1, 0, 0), yaw: 0, pitch: 62, dist: 5.4, band: 0.7, drift: { dist: -0.08, yaw: 0.6 } });
  shot({ name: 'to the oven', t: S('R03_oven').tIn + 0.3, move: 2.2, at: [-40.6, 1.9, -4.2], focus: (t) => hs.granny(t), yaw: -4, pitch: 20, dist: 12.5, band: 0.6, drift: { dist: -0.08, yaw: 0.2 } });
  shot({ name: 'the oven door opens', t: L('R03_oven:3').t0 - 0.4, move: 1.2, at: [-39.8, 1.6, -4.0], focus: [-39.4, 1.6, -4.6], yaw: -10, pitch: 16, dist: 9.5, band: 0.6, drift: { dist: -0.1, yaw: 0.2 } });
  shot({ name: 'out he jumps', t: tJump - 0.6, move: 0.8, at: [-39.7, 1.3, -3.2], focus: (t) => hs.man(t), yaw: -6, pitch: 14, dist: 8.5, band: 0.6, drift: { dist: -0.05, yaw: 0.1 } });
  shot({ name: 'out of the side door', t: L('R03_oven:8').t0 - 0.2, move: 1.2, at: (t) => up(hs.man(t), -0.3, 0.8), focus: (t) => hs.man(t), yaw: -18, pitch: 16, dist: 10, band: 0.6, drift: { dist: -0.05, yaw: 0.1 } });
  shot({ name: 'the yard: out of the door', t: tCutOut, move: 0, at: [-33.6, 1.4, 0.2], focus: (t) => hs.man(t), yaw: -10, pitch: 18, dist: 15, band: 0.55, drift: { dist: -0.1, yaw: 0.2 } });
  shot({ name: 'the chase begins', t: L('R04_yard:4').t0 - 0.2, move: 1.6, at: (t) => { const g = hs.granny(t), m = hs.man(t); return [lerp(g[0], m[0], 0.5), 1.2, lerp(g[2], m[2], 0.5)]; }, focus: (t) => hs.granny(t), yaw: 4, pitch: 22, dist: 17, band: 0.6, drift: { dist: 0, yaw: 0.1 } });
  // each station: he runs in (the lens tracks him), the wide of the place, then the speakers
  const stationShots = [
    { key: 'R05_barn', wide: [-20, 2.2, -2.0], yaw: 6, dist: 26 },
    { key: 'R06_field', wide: [-3.0, 1.8, -1.5], yaw: -6, dist: 24 },
    { key: 'R07_cow', wide: [15.0, 1.8, -1.5], yaw: 6, dist: 22 },
    { key: 'R08_pig', wide: [32.0, 1.4, -1.5], yaw: -4, dist: 20 },
    { key: 'R09_fox', wide: [48.0, 2.0, 0.0], yaw: 4, dist: 22 },
  ];
  stationShots.forEach((s) => {
    const sc = S(s.key);
    shot({ name: `${s.key}: running in`, t: sc.tIn - 0.2, move: 1.8, at: (t) => up(hs.man(t), 0.3, -1.0), focus: (t) => hs.man(t), yaw: 0, pitch: 18, dist: 14, band: 0.6, drift: { dist: 0, yaw: 0 } });
    shot({ name: `${s.key}: the place`, t: sc.tFirst - 0.2, move: 1.6, at: s.wide, focus: (t) => hs.man(t), yaw: s.yaw, pitch: 24, dist: s.dist, band: 0.5, drift: { dist: -0.15, yaw: 0.12 } });
    if (s.key !== 'R09_fox') shot({ name: `${s.key}: the chase goes on`, t: tLast(s.key) + 0.3, move: 1.6, at: (t) => up(hs.man(t), 0.6, -3.5), focus: (t) => hs.man(t), yaw: 4, pitch: 22, dist: 20, band: 0.6, drift: { dist: 0, yaw: 0.1 } });
  });
  // R08: the long line, from the head of it to granny at the back
  shot({ name: 'the long line', t: L('R08_pig:6').t0 - 0.3, move: 1.2, at: (t) => { const k = clamp((t - L('R08_pig:6').t0 + 0.3) / 4.8); return [lerp(hs.man(t)[0] - 4, hs.granny(t)[0] + 4, ease.io(k)), 1.6, 3.2]; }, focus: (t) => { const k = clamp((t - L('R08_pig:6').t0 + 0.3) / 4.8); return [lerp(hs.man(t)[0] - 4, hs.granny(t)[0] + 4, ease.io(k)), 2.0, 4.0]; }, yaw: 0, pitch: 26, dist: 30, band: 0.7, drift: { dist: 0, yaw: 0 } });
  // R09 / R10: the fox wakes, stretches; the race, the block, the bites
  shot({ name: 'the fox stretches', t: L('R09_fox:8').t0 - 0.3, move: 1.4, at: up(FOX_BED, 1.0, 0.6), focus: up(FOX_BED, 1.0), yaw: 10, pitch: 18, dist: 11, band: 0.6, drift: { dist: -0.06, yaw: 0.15 } });
  shot({ name: 'the race', t: tR10 - 0.2, move: 1.6, at: (t) => { const m = hs.man(t), f = hs.fox(t); return [lerp(m[0], f[0], 0.4), 1.3, lerp(m[2], f[2], 0.5)]; }, focus: (t) => hs.man(t), yaw: 0, pitch: 18, dist: 17, band: 0.6, drift: { dist: 0, yaw: 0.1 } });
  shot({ name: 'blocked', t: L('R10_caught:3').t0 - 0.3, move: 1.0, at: up(CATCH, 1.3, 0.8), focus: up(CATCH, 1.3, 0.8), yaw: 6, pitch: 16, dist: 10, band: 0.6, drift: { dist: -0.08, yaw: 0.1 } });
  shot({ name: 'the fox alone', t: L('R10_caught:8').t0 - 0.2, move: 1.4, at: (t) => up(hs.fox(t), -0.3), focus: (t) => hs.fox(t), yaw: 8, pitch: 16, dist: 9.5, band: 0.6, drift: { dist: -0.05, yaw: 0.1 } });
  // R11: the fox goes; the chasers arrive and pant; the sweep home; the cottage lit
  shot({ name: 'into the forest', t: S('R11_evening').tIn + 0.4, move: 2.2, at: [55, 2.0, -2.0], focus: (t) => hs.fox(t), yaw: 8, pitch: 20, dist: 18, band: 0.6, drift: { dist: -0.1, yaw: 0.1 } });
  shot({ name: 'they arrive, panting', t: L('R11_evening:2').t0 - 0.3, move: 1.8, at: [43.5, 2.0, 2.6], focus: [43, 2.6, 3.0], yaw: 0, pitch: 18, dist: 21, band: 0.7, drift: { dist: -0.1, yaw: 0.1 } });
  const t115 = L('R11_evening:5').t0;
  shot({ name: 'the sweep home', t: t115 + 0.4, move: 3.0, at: (t) => [lerp(40, -30, ease.io(clamp((t - t115 - 0.4) / 6.0))), 2.2, 1.0], yaw: 0, pitch: 30, dist: 40, band: 0.5, drift: { dist: 0, yaw: 0 } });
  shot({ name: 'the cottage window lit', t: tWin - 0.6, move: 2.6, at: [CT.x - 0.4, 3.2, CT.z + CT.d], focus: [CT.x - 0.4, 3.0, CT.z + CT.d], yaw: 8, pitch: 16, dist: 24, band: 0.6, drift: { dist: -0.25, yaw: -0.1 } });
  // speaker shots override narration shots for the time they speak
  let prevWho = null, prevEnd = -9;
  for (const ln of tl.lines) for (const g of ln.segs) {
    if (!cast[g.who]) { prevWho = null; prevEnd = g.t1; continue; }
    const pair = /^(thresh|mow)/.test(g.who), duo = /^R02_decorate:(1|2|4)$/.test(ln.id);
    if (pair && g.k === 1) { prevWho = g.who; prevEnd = g.t1; continue; }
    if (pair) {
      const a = g.who.replace(/b$/, 'a'), b = g.who.replace(/a$/, 'b'), tB = ln.segs[1].t0, t0 = Math.max(prevEnd + 0.05, g.t0 - 0.9);
      shot({ name: `${a} and ${b}`, t: t0, move: Math.min(0.9, g.t0 - t0 + 0.05), at: (tt) => { const p = hs[a](tt), q = hs[b](tt); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 0.4, (p[2] + q[2]) / 2]; }, focus: (tt) => (tt < tB - 0.2 ? hs[a](tt) : hs[b](tt)), yaw: 0, pitch: 18, dist: 13, band: 0.7, drift: { dist: -0.05, yaw: 0.1 } });
      prevWho = g.who; prevEnd = ln.segs[ln.segs.length - 1].t1; continue;
    }
    if (duo && g.who !== prevWho) {
      const t0 = Math.max(prevEnd + 0.05, g.t0 - 0.8), who = g.who;
      shot({ name: `${who} and the cookie`, t: t0, move: Math.min(0.9, g.t0 - t0 + 0.05), at: (tt) => { const p = hs[who](tt), q = world.trayAt; return [lerp(p[0], q[0], 0.45), lerp(p[1], q[1], 0.5), lerp(p[2], q[2], 0.4)]; }, focus: (tt) => hs[who](tt), yaw: who === 'granny' ? 6 : -6, pitch: 24, dist: 10.5, band: 0.7, drift: { dist: -0.04, yaw: 0.1 } });
      prevWho = g.who; prevEnd = g.t1; continue;
    }
    if (g.who !== prevWho || g.t0 - prevEnd > 2.5) {
      const o = { ...(SPK[g.who] || {}) }, inK = g.t0 < tCutOut;
      if (inK) { o.dist = Math.min(o.dist ?? 9, 9.5); o.pitch = 18; }
      if (g.who === 'man' && g.t0 > tGrab) { o.dist = 7.5; o.yaw = 10; }
      if (g.who === 'fox' && g.t0 > tBlock - 1) { o.yaw = 52; o.dist = 8.5; o.pitch = 18; }
      if (g.who === 'grandpa' && g.t0 >= tCutOut && g.t0 < S('R05_barn').tIn) { o.yaw = 16; }
      const t0 = Math.max(prevEnd + 0.05, g.t0 - 0.8);
      on(g.who, t0, { ...o, move: Math.min(0.75, g.t0 - t0 + 0.05) });
    }
    prevWho = g.who; prevEnd = g.t1;
  }
  shots.sort((a, b) => a.t - b.t);

  // ---- sound ----------------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.4 });
  D.loop('music.home', 0.4, S('R03_oven').tIn + 0.4, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.build', tJump - 0.4, S('R09_fox').tIn + 0.4, { gain_db: -6, fadeIn: 1.2, fadeOut: 2.0 });
  D.loop('music.wolf', S('R09_fox').tIn + 1.4, at('R10_caught:8', 0, 0.2), { gain_db: -7, fadeIn: 1.8, fadeOut: 1.6 });
  D.loop('music.home', S('R11_evening').tIn + 0.4, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  for (let k = 0; k < 5; k++) D.sound('paper.flap_up', 0.5 + k * 0.5, { gain_db: -3 - k * 2 });
  D.sound('paper.pat', tStamp, { gain_db: 0 });
  for (const tt of [tMouth, tEyes, tButtons, tShoes]) D.sound('ui.pop', tt, { gain_db: -4 });
  D.sound('house.brick_hold', tBang, { gain_db: -3 }); D.sound('wc.boing', tJump, { gain_db: -4 }); D.sound('paper.pat', tLand, { gain_db: 0 });
  D.sound('sm.scurry', tRunOut, { gain_db: -2 }); D.sound('sm.scurry', tCutOut + 0.2, { gain_db: -2 });
  for (const s of ST) D.sound('sm.scurry', S(s.key).tIn - 0.2, { gain_db: -5 });
  D.sound('sm.scurry', tFoxRun, { gain_db: -1 }); D.sound('wolf.flop', tBlock, { gain_db: -2 }); D.sound('wg.pop', tGrab + 0.2, { gain_db: -4 });
  for (const n of [5, 6, 7]) D.sound('paper.pat', L(`R10_caught:${n}`).t0 - 0.25, { gain_db: -3 });

  // ---- one moment ----------------------------------------------------------------------------------------------------------------
  const _v = new THREE.Vector3(), _w = new THREE.Vector3(); let lastDusk = -1;
  const update = (t, dt, still) => {
    if (camRef) { const p = camRef.held || camRef.pose(t); const q = camRef.place(p); camPos.set(q[0], q[1], q[2]); }
    const ins = inside(t);
    // the cottage: lifted walls while the lens is inside; no snow indoors; no shadow from the lifted roof
    for (const o of lifted) if (o) o.visible = !ins;
    for (const o of [P.left, P.right, P.back]) o.castShadow = !ins;
    if (life) life.group.visible = !ins;
    world.ovenDoor.rotation.x = DOOR(t);
    world.dough.visible = t >= L('R01_kitchen:5').t0 + 0.4 && t < S('R02_decorate').tIn + 1.0;
    world.cutter.visible = t >= L('R01_kitchen:5').t0 + 1.2 && t < S('R02_decorate').tIn + 1.0;
    world.pin.visible = t >= L('R01_kitchen:5').t0 - 0.2 && t < S('R02_decorate').tIn + 1.0;
    const tp = trayPos(t); world.tray.position.set(tp[0], tp[1], tp[2]);
    // the evening light
    const dusk = ease.io(clamp((t - (t115 - 1.0)) / 6.0));
    const dk = Math.round(dusk * 60) / 60; if (dk !== lastDusk && t > 0.05) { H.mixMood('day', 'dusk', dk * 0.85); lastDusk = dk; }

    // the man
    const mp = manPos(t), sp = speaking('man', t);
    man.group.visible = !!mp && man.bite < 4;
    if (mp) {
      const bite = t < L('R10_caught:5').t0 - 0.25 ? 0 : t < L('R10_caught:6').t0 - 0.25 ? 1 : t < L('R10_caught:7').t0 - 0.25 ? 2 : t < L('R10_caught:7').t1 + 0.35 ? 3 : 4;
      if (bite !== man.bite) man.setBite(bite);
      man.group.visible = bite < 4;
      const deco = { buttons: t >= tButtons, shoes: t >= tShoes }; if (bite < 1) man.deco(deco);
      let face = t < tMouth ? 'blank' : t < tEyes ? 'mouth' : 'happy';
      const lying = t < tJump;
      if (lying) {
        man.group.position.set(mp[0], mp[1], mp[2]); man.group.rotation.set(-Math.PI / 2, 0, 0); man.setFace(face); man.pose({});
      } else {
        const m = sample(manPos, t), run = clamp(m.v / 2.0), held = t >= tGrab;
        const ph = (gaitPhase.man = (t * 3.4));
        let yaw = run > 0.2 && m.dir !== null ? m.dir : lensYaw(mp) + rad(sp ? 0 : 10);
        if (run > 0.2) yaw = lerpAngle(yaw, lensYaw(mp), 0.45);
        let p = mp;
        if (held) { const fm = fox.headPoint(0, -0.35, 0.2, _w); const k = ease.io(clamp((t - tGrab) / 0.5)), hy = man.bite >= 2 ? 1.32 : 0.95; p = [lerp(mp[0], fm.x - 0.75, k), lerp(mp[1], fm.y - hy, k), lerp(mp[2], fm.z + 0.12, k)]; yaw = lensYaw(p); }
        man.group.position.set(p[0], p[1], p[2]); man.group.rotation.set(0, yaw, 0);
        const jump = t < tLand ? 1 : 0, s = Math.sin(ph * Math.PI);
        face = sp ? faceFor('man', sp, 'happy') : held ? 'oops' : run > 0.3 ? 'happy' : 'happy';
        man.setFace(face, sp ? sp.open : false);
        const lv = sp ? sp.level : 0, taunt = sp && /달려라/.test(sp.seg.text) ? 1 : 0;
        man.pose({ y: run * 0.1 * Math.abs(s) + (taunt ? 0.06 * Math.abs(Math.sin(t * 7)) : 0), lean: run * 14 - 4 * jump, legL: run * 40 * s + jump * 30, legR: -run * 40 * s - jump * 10,
          armL: [run * -40 * s + (1 - run) * (30 + 100 * taunt), 10 + 40 * taunt + 30 * jump], armR: [run * 40 * s + (1 - run) * (30 + 100 * taunt + 40 * lv), 10 + 40 * taunt + 30 * jump],
          headYaw: run > 0.2 ? faceLens(p, yaw, 0.6, 50) : 0, headRoll: 6 * Math.sin(t * 3) * (sp ? 1 : 0.3), headPitch: -2 * lv });
      }
    }
    // granny and grandpa, the threshers, the mowers
    for (const who of ['granny', 'grandpa', 'thresha', 'threshb', 'mowa', 'mowb']) {
      const a = cast[who], p = posOf[who](t); a.group.visible = !!p; if (!p) continue;
      const spk = speaking(who, t), m = sample(posOf[who], t), run = clamp(m.v / 0.35);
      const working = (who.startsWith('thresh') || who.startsWith('mow')) && t < CH[who].join;
      let yaw = run > 0.15 && m.dir !== null ? lerpAngle(m.dir, lensYaw(p), 0.4) : lensYaw(p);
      if (who === 'granny' && t < tCutOut && t >= tTray0) yaw = grannyYaw(t);
      if (who === 'granny' && t < tTray0 && t < tCutOut) yaw = lerpAngle(lensYaw(p), rad(70), 0.5);
      if (who === 'grandpa' && t < tCutOut) yaw = lerpAngle(lensYaw(p), rad(-60), 0.45);
      if (t >= tWin) yaw = lensYaw(p);
      const panting = !spk && t > tCutOut && (run > 0.1 || (t > tArr1 - 1 && t < tHome0));
      const extra = {};
      if (working) { const sw = Math.sin(t * (who.endsWith('a') ? 3.4 : 3.1)); extra.armR = [60 + 60 * sw, 10]; extra.tool = who.startsWith('thresh') ? 40 + 50 * sw : 70 + 20 * sw; extra.lean = 10 + 6 * sw; }
      if (who === 'granny' && t >= tTray0 && t < tTrayIn - 0.6) { extra.armL = [70, 20]; extra.armR = [70, 20]; }
      if (who === 'granny' && t >= L('R01_kitchen:5').t0 && t < tStamp + 0.3) { const r = Math.sin((t - L('R01_kitchen:5').t0) * 6); extra.armL = [55 + 12 * r, 18]; extra.armR = [55 + 12 * r, 18]; extra.lean = 14; }
      if (who === 'granny' && t >= tOpen - 0.5 && t < tBang + 0.3) { extra.armR = [60, 10]; extra.lean = 12; }
      if (who === 'grandpa' && t >= L('R03_oven:2').t0 - 0.3 && t < L('R03_oven:2').t1) { extra.headPitch = -10 + 4 * Math.sin(t * 9); }
      const bob = run > 0.1 ? 1 : 0, ph = t * 2.6 + p[0] * 0.3;
      personPose(a, who, p, t, { run: Math.min(1, run) * 0.75, phase: ph, sp: spk, extra, face: panting ? 'pant' : spk ? 'none' : who === 'granny' || who === 'grandpa' ? (t < tCutOut ? 'happy' : 'look') : 'look', yaw, headYaw: bob ? faceLens(p, yaw, 0.6, 55) : faceLens(p, yaw, 0.3, 30) });
    }
    // the beasts
    const beast = (a, who, p, { lie = 0, stretch = 0, face = 'none', run = 0, head = 0, yaw = null } = {}) => {
      a.group.visible = !!p; if (!p) return;
      const spk = speaking(who, t), m = sample(posOf[who], t), r = run || clamp(m.v / 0.4);
      let y = yaw ?? (r > 0.15 && m.dir !== null ? m.dir : rad(90));
      a.group.position.set(p[0], p[1], p[2]); a.group.rotation.y = y;
      a.setFace(spk ? faceFor(who, spk, face) : face, spk ? spk.open : false);
      const s = Math.sin(t * (who === 'fox' && r > 0.5 ? 9 : 5.5) + p[0]), k = Math.min(1, r);
      a.pose({ lie, stretch, y: k * 0.06 * Math.abs(s), legs: [32 * k * s, -32 * k * s, -32 * k * s, 32 * k * s], tail: 12 * Math.sin(t * 2.4) + 20 * k * s, tailUp: who === 'fox' ? 20 + 10 * k : 10, headYaw: clamp(deg(Math.atan2(Math.sin(lensYaw(p) - y), Math.cos(lensYaw(p) - y))) * 0.7, -70, 70) + head, headPitch: spk ? -3 * spk.level : 0 });
    };
    beast(cow, 'cow', posOf.cow(t), { face: t < CH.cow.join ? 'chew' : 'none', head: 0 });
    { const p = posOf.pig(t); const peek = t < CH.pig.join; beast(pig, 'pig', p, { face: 'toneup', yaw: peek ? rad(0) : null }); }
    {
      const p = posOf.fox(t), lie = t < tFoxUp ? 1 : 1 - ease.io(clamp((t - tFoxUp) / 1.0)), st = pulse(t, tFoxUp + 0.9, L('R09_fox:8').t1 + 0.6, 0.6, 0.6);
      const blocking = t >= tBlock - 0.25 && t < tFoxGo;
      beast(fox, 'fox', p, { lie, stretch: st, face: t >= tGrab && t < tFoxGo ? 'happy' : 'tonedown', run: t >= tFoxRun && t < tBlock ? 1.2 : t > tFoxGo && t < tFoxGo + 6 ? 0.5 : 0, yaw: blocking ? rad(-90) : t < tFoxRun ? rad(-70) : null });
    }
    // the side door swings open as he runs out
    world.doorLeaf.rotation.y = t < tGone - 0.6 ? 0.04 : 1.9;
  };

  const speakerPoint = (who) => {
    const a = cast[who];
    if (who === 'man') return [[0, 0, 0.08], [-0.18, 0.05, 0.08], [0.18, 0.05, 0.08], [0, -0.15, 0.1]].map((q) => { const v = a.headPoint(q[0], q[1], q[2], _v); return [v.x, v.y, v.z]; });
    if (a.headPoint && !a.L) return [[0, 0, 0.1], [-0.25, 0.05, 0.1], [0.25, 0.05, 0.1], [0, -0.25, 0.15]].map((q) => { const v = a.headPoint(q[0], q[1], q[2], _v); return [v.x, v.y, v.z]; });
    return [[0, -0.2, 0.1], [-0.25, -0.1, 0.1], [0.25, -0.1, 0.1], [0, -0.4, 0.12]].map((q) => { const v = a.headPoint(q[0], q[1], q[2], _v); return [v.x, v.y, v.z]; });
  };
  const speakerGroup = (who) => cast[who]?.group;
  return { update, shots, base, cuts, speakerPoint, speakerGroup, attachCamera: (c) => { camRef = c; } };
}
