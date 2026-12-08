// 콩쥐팥쥐 / staging: who stands where, what they do, the faces, the lens and the sound at every moment, as pure
// functions of the tale time (every time is read from the timeline, so a re-timed line moves its action with it).
//   R01 마당    콩쥐 sweeps the yard; 팥쥐 lolls on the house's base eating rice cake; 새엄마 gives the order
//   R02 밭      the field: 콩쥐 hoes; the black ox walks in and ploughs (the furrows rise behind it)
//   R03 우물가  between the well and the onggi jar with her pail; the hole: the jar leaks
//   R04 독 안   the toad hops in and plugs the hole; the jar fills to the brim
//   R05 멍석    the straw mat and the grain; the sparrows fly in and peck; the grain turns white
//   R06 베틀    night: 콩쥐 at the loom in the room behind the open door; the fairy comes down from the sky
//   R07 개울    stepping stones; one flower shoe falls in and floats away
//   R08 잔치    the court: drums, janggu and gong; 새엄마 and 팥쥐 hide behind fans
//   R09 원님 댁  the magistrate finds the shoe at the stream, waits at the court, puts it on 콩쥐's foot
//   R10 혼례    the wedding: 콩쥐 the bride beside the magistrate; 새엄마 and 팥쥐 bow; rice cakes for everyone
// NEXT (state 2026-12-08, second pass: 10/10 scenes, check_lines passes; stills + lines sheet looked at):
//   - more of the actions the lines describe: the step-mother bringing the grain sack (R05:2), the maidens trying
//     the shoe (R09:3 is narration over an empty court), the shoe itself on 콩쥐's foot (R09:5), the plough behind the ox
//   - houses are rigid volumes standing from the start (a hinged box would sink through the page); only the set dressing
//     and the props rise on hinges
//   - wished-for sounds (not in sound/manifest.json): splash, moo, frog croak, chirps, loom clack, drums, water pour
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.2,
  leads: { R02_field: 3.6, R03_well: 3.6, R04_jar: 2.4, R05_mat: 3.0, R06_loom: 3.6, R07_stream: 4.0, R08_feast: 4.0, R09_office: 3.6, R10_wedding: 3.6 },
  pads: { 'R02_field:6': { pre: 1.2 }, 'R04_jar:3': { pre: 0.6 }, 'R07_stream:3': { post: 0.6 }, 'R06_loom:4': { pre: 0.4 } },
  tail: 4.0,
};

export function stageTale({ D, H, stage, cast, world, props }) {
  const at = D.at, tl = D.timeline, S = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  const sc = Object.fromEntries(tl.scenes.map((s) => [s.key, s]));
  const sceneOf = (t) => { let cur = tl.scenes[0]; for (const s of tl.scenes) if (t >= s.tIn + s.lead * 0.5) cur = s; return cur.key; };
  const speaking = (t, who) => { const sp = D.speaking(t); return sp && sp.who === who ? sp : null; };

  // ---- places -----------------------------------------------------------------------------------------------------------
  const HOME = world.home, DOOR = HOME.doorAt, BASE = HOME.base;
  const WELL = [-6.4, 0, 0.6], JAR = [-3.4, 0, 1.4], MAT = [3.6, 0, 2.2];
  const SX = world.streamAt(2), STONES = world.STONES;
  const FEAST = [-50, 0, 1.5];
  // props placed in the world (the key ones stand on their own hinges so they rise when the story reaches them)
  const jar = props.jar(); jar.group.position.set(...JAR); H.scene.add(jar.group);
  const well = props.well(); well.group.position.set(...WELL); H.scene.add(well.group);
  const mat = props.mat(); mat.group.position.set(...MAT); H.scene.add(mat.group);
  const loom = props.loom(); loom.group.position.set(DOOR.x + 0.9, BASE, DOOR.z - 1.8);   // beside and behind her: nothing between her and the door H.scene.add(loom.group);
  const table = props.table(); table.group.position.set(-50, 0, -1.6); H.scene.add(table.group);
  const drums = [['buk', -55, 1.2], ['janggu', -50.5, 4.0], ['gong', -45.5, 1.0]].map(([k, x, z]) => { const [pts, paint] = props.drum({ kind: k }); return H.popup(pts, paint, { x, z, sway: 0, edge: 0.03, res: 2, yaw: 0 }); });
  stage.sets.music = drums;
  const floatShoe = props.hand('shoe', { scale: 1.0 }); H.scene.add(floatShoe);
  // hand props
  const { kong, kongGift, kongBride, step, pat, fairy, won, ox, toad, birds } = cast;
  const broom = props.hand('broom', { y: -1.0, rz: 0.3, x: 0.05 }); kong.hands[1].add(broom);
  const hoe = props.hand('hoe', { y: -0.5, rz: 0.4 }); kong.hands[1].add(hoe);
  const pail = props.hand('pail', { y: -0.35, z: 0.15 }); kong.hands[1].add(pail);
  const cake = props.hand('cake', { y: -0.12, z: 0.06 }); pat.hands[1].add(cake);
  const fanS = props.hand('fan', { y: -0.2, col: '#8a4f7d' }); step.hands[1].add(fanS);
  const fanP = props.hand('fan', { y: -0.2, col: '#ef9a4a' }); pat.hands[1].add(fanP);
  const wonShoe = props.hand('shoe', { y: -0.1, z: 0.1 }); won.hands[1].add(wonShoe);

  // ---- the sets ---------------------------------------------------------------------------------------------------------
  stage.wave('home', 0.3, true);
  stage.wave('field', sc.R02_field.tIn + 0.6, true);
  stage.wave('stream', sc.R07_stream.tIn + 0.6, true);
  stage.wave('court', sc.R08_feast.tIn + 0.6, true);
  stage.wave('music', at('R08_feast:2', 0, -0.4), true);
  // the furrows rise behind the ox
  const tPlow0 = L('R02_field:6').t0 - 0.8, tPlow1 = L('R02_field:6').t1 + 0.6;
  const PLOW = (t) => clamp((t - tPlow0) / (tPlow1 - tPlow0));
  const F = world.FIELD;
  for (const f of world.furrows) { const k = (f.r % 2 ? (F.x1 - f.x) : (f.x - F.x0)) / (F.x1 - F.x0), row = f.r / 5; H.cue(tPlow0 + (row + k / 5) * (tPlow1 - tPlow0), () => f.h.set(1, 0)); }

  // ---- the actors: [t0, fn(t) -> { show, p, yaw, face, pose, open }] per actor ------------------------------------------
  const A = {}; const on = (who, t0, fn) => (A[who] ||= []).push([t0, fn]);
  const hide = { show: false, p: [0, -50, 0], yaw: 0 };
  const stand = (p, yaw, face = 'calm', pose = {}) => () => ({ show: true, p, yaw, face, pose });
  const walk = (a, b, t0, t1, { face = 'calm', stepLen = 0.55, pose = {}, yaw = null } = {}) => (t) => {
    const k = ease.io(clamp((t - t0) / (t1 - t0))), p = mix3(a, b, k), dist = Math.hypot(b[0] - a[0], b[2] - a[2]), s = k * dist / stepLen, mv = k > 0.001 && k < 0.999 ? 1 : 0;
    return { show: true, p: [p[0], p[1] + mv * 0.05 * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: yaw ?? yawTo(a, b), face, pose: { step: mv * Math.sin(Math.PI * s), sway: mv * 2 * Math.sin(Math.PI * s), armL: [mv * 14 * Math.sin(Math.PI * s), 0], armR: [-mv * 14 * Math.sin(Math.PI * s), 0], ...pose } };
  };
  const hold = (fn, extra) => (t) => ({ ...fn(t), ...extra(t) });
  for (const w of ['kong', 'kongGift', 'kongBride', 'step', 'pat', 'fairy', 'won', 'ox', 'toad', 'birds']) on(w, -1, () => hide);

  // R01 yard
  const r1 = sc.R01_yard, K1 = [-1.6, 0, 1.8], ST1 = [2.8, 0, -1.6], PAT1 = [5.6, BASE, -5.9];
  on('kong', 0, (t) => { const sw = t > at('R01_yard:5', 0, 0.2) && t < at('R01_yard:5', 1, 0.4) ? 1 : 0, ph = Math.sin(t * 7); return { show: true, p: [K1[0] + sw * 0.6 * Math.sin(t * 1.2), 0, K1[2]], yaw: sw ? 60 + 20 * ph : 20, face: t > L('R01_yard:6').t0 ? 'happy' : t > L('R01_yard:4').t0 && t < L('R01_yard:5').t0 ? 'worried' : 'calm', pose: { armR: [30 + sw * 30 * ph, 30], armL: [20 + sw * 20 * ph, 40], lean: sw * 8 } }; });
  on('step', 0, (t) => ({ show: true, p: ST1, yaw: -40, face: t > L('R01_yard:4').t0 - 0.3 && t < L('R01_yard:5').t0 ? 'stern' : 'smug', pose: { armR: t > L('R01_yard:4').t0 && t < L('R01_yard:4').t1 ? [70, 10] : [10, 30], armL: [8, 30] } }));
  on('pat', 0, (t) => ({ show: true, p: PAT1, yaw: -15 + 10 * Math.sin(t * 0.8), face: 'eat', pose: { lean: -14, sway: 6 * Math.sin(t * 0.9), armR: [60 + 25 * Math.max(0, Math.sin(t * 2.4)), 30], armL: [10, 20] } }));
  on('pat', r1.tOut + 0.5, () => hide);
  on('step', r1.tOut + 0.2, () => hide);
  // R02 field
  const r2 = sc.R02_field, K2 = [21.6, 0, 3.4],   // at the field's edge: the ox ploughs every row, she must not stand in one
    ST2 = [30.5, 0, 1.2], OX0 = [44, 0, -2], OX1 = [36, 0, -3];
  on('kong', r2.tIn + r2.lead * 0.5, (t) => { const dig = t > L('R02_field:4').t0 && t < L('R02_field:5').t0 ? 1 : 0, ph = Math.abs(Math.sin(t * 4)); return { show: true, p: K2, yaw: t > L('R02_field:5').t0 ? 70 : 40, face: t > L('R02_field:6').t0 + 1.5 ? 'happy' : t > L('R02_field:3').t0 && t < L('R02_field:5').t0 ? 'worried' : t > L('R02_field:5').t0 ? 'surprised' : 'calm', pose: { lean: dig * (10 + 14 * ph), armR: [dig ? 30 + 60 * ph : 10, 20], armL: [10, 30] } }; });
  on('step', r2.tIn + r2.lead * 0.5, (t) => { const t0 = L('R02_field:3').t0 + 0.5; if (t > t0) return walk(ST2, [36, 0, 8], t0, t0 + 3.4)(t); return { show: true, p: ST2, yaw: -60, face: 'stern', pose: { armR: t > L('R02_field:2').t0 && t < L('R02_field:2').t1 ? [70, 10] : [10, 30] } }; });
  on('step', L('R02_field:3').t0 + 4.0, () => hide);
  const tOx = L('R02_field:5').t0;
  on('ox', tOx, (t) => { const k = clamp((t - tOx) / 2.6); const p = mix3(OX0, OX1, ease.io(k)); return { show: true, p, yaw: -90, face: speaking(t, 'ox') ? 'moo' : 'kind', pose: { walking: k < 1 ? 1 : 0, walk: t * 1.2, headYaw: k >= 1 ? 40 : 0 } }; });
  on('ox', tPlow0, (t) => { const k = PLOW(t), row = Math.min(4, Math.floor(k * 5)), u = k * 5 - row, x = row % 2 ? lerp(F.x1, F.x0, u) : lerp(F.x0, F.x1, u), z = F.z0 + 1.2 + row * 1.9; return { show: true, p: [x, 0, z - 0.3], yaw: row % 2 ? -90 : 90, face: 'happy', pose: { walking: k < 1 ? 1 : 0, walk: t * 1.4, tail: 10 * Math.sin(t * 3) } }; });
  on('ox', tPlow1, (t) => ({ show: true, p: [F.x1 + 1, 0, F.z0 + 1.2 + 4 * 1.9], yaw: -60, face: 'happy', pose: { headYaw: 20, tail: 10 * Math.sin(t * 2) } }));
  on('ox', r2.tOut + 0.4, () => hide);
  // R03 well: kong carries the pail between the well and the jar
  const r3 = sc.R03_well, KW = [WELL[0] + 1.3, 0, WELL[2] + 1.0], KJ = [JAR[0] + 1.25, 0, JAR[2] + 0.7], ST3 = [0.8, 0, -0.8];
  on('kong', r3.tIn + r3.lead * 0.5, (t) => ({ show: true, p: KJ, yaw: -60, face: 'calm', pose: { armR: [20, 20] } }));
  const t33 = L('R03_well:3'), trips = 2, per = (t33.t1 - t33.t0 + 0.6) / trips;
  for (let i = 0; i < trips; i++) {
    const a = t33.t0 + i * per;
    on('kong', a, (t) => { const u = (t - a) / per; if (u < 0.35) return walk(KJ, KW, a, a + per * 0.35, { face: 'calm' })(t); if (u < 0.5) return { show: true, p: KW, yaw: -120, face: 'calm', pose: { lean: 18, armR: [40, 10] } }; if (u < 0.85) return walk(KW, KJ, a + per * 0.5, a + per * 0.85, { face: 'happy', pose: { armR: [40, 20] } })(t); return { show: true, p: KJ, yaw: -70, face: 'happy', pose: { armR: [140, -24], lean: 10 } }; });
  }
  on('kong', L('R03_well:4').t0, (t) => ({ show: true, p: KJ, yaw: t < L('R03_well:5').t0 ? -40 : -20, face: t < L('R03_well:5').t0 ? 'surprised' : 'sad', pose: { armR: [t < L('R03_well:5').t0 + 2 ? 110 * (1 - clamp((t - L('R03_well:4').t0) / 0.6)) + 20 : 20, 30], headPitch: t > L('R03_well:5').t0 ? 14 : 4 } }));
  on('step', r3.tIn + r3.lead * 0.5, (t) => { const t0 = L('R03_well:2').t1 + 1.0, door = [DOOR.x, BASE, DOOR.z + 0.4]; if (t > t0) return walk(ST3, door, t0, t0 + 2.6)(t); return { show: true, p: ST3, yaw: yawTo(ST3, KJ), face: 'stern', pose: { armR: t > L('R03_well:2').t0 && t < L('R03_well:2').t1 ? [70, 10] : [10, 30] } }; });
  on('step', L('R03_well:2').t1 + 3.7, () => hide);
  // R04 jar: the toad hops in and plugs the hole
  const r4 = sc.R04_jar, HOLE = [JAR[0] + jar.holeAt.x, 0, JAR[2] + jar.holeAt.z + 0.05], tT = L('R04_jar:2').t1 + 0.15, tPlug = at('R04_jar:3', 0, 0.9), tIn4 = L('R04_jar:2').t0 + 0.6;
  on('kong', r4.tIn, (t) => ({ show: true, p: [JAR[0] + 1.6, 0, JAR[2] + 1.4], yaw: -60, face: t < tIn4 + 0.4 ? 'sad' : t < tPlug ? 'surprised' : 'happy', pose: { headPitch: 16, lean: 6 } }));
  on('kong', L('R04_jar:4').t0, (t) => { const ph = (t - L('R04_jar:4').t0) % 2.4 / 2.4; return { show: true, p: [JAR[0] + 1.25, 0, JAR[2] + 0.75], yaw: -70, face: 'happy', pose: { armR: ph < 0.5 ? [140, -24] : [30, 30], lean: ph < 0.5 ? 12 : 0 } }; });
  on('toad', tT, (t) => { const n = 4, T0 = tT, T1 = tPlug, u = clamp((t - T0) / (T1 - T0)), k = Math.min(n - 1, Math.floor(u * n)), v = u * n - k, a = [HOLE[0] - 3.2 + k * 0.8, 0, HOLE[2] + 1.6 - k * 0.4], b = [HOLE[0] - 3.2 + (k + 1) * 0.8, 0, HOLE[2] + 1.6 - (k + 1) * 0.4], e = ease.io(v);
    const p = u >= 1 ? HOLE : [lerp(a[0], b[0], e), 0.5 * 4 * v * (1 - v), lerp(a[2], b[2], e)];
    return { show: true, p: u >= 1 ? [HOLE[0], 0, HOLE[2] + 0.42] : p, yaw: u >= 1 ? 0 : 60, face: speaking(t, 'toad') ? 'joy' : 'happy', pose: { lean: u >= 1 ? 0 : -10 * Math.sin(Math.PI * v) } }; });
  on('toad', tIn4, (t) => { const v = clamp((t - tIn4) / 0.9), e = ease.io(v), a = [HOLE[0] - 5.4, 0, HOLE[2] + 2.0], b = [HOLE[0] - 3.2, 0, HOLE[2] + 1.6]; return { show: true, p: [lerp(a[0], b[0], e), 0.7 * 4 * v * (1 - v), lerp(a[2], b[2], e)], yaw: v < 1 ? 70 : 18, face: speaking(t, 'toad') ? 'joy' : 'happy', pose: { lean: v < 1 ? -10 * Math.sin(Math.PI * v) : 0, y: speaking(t, 'toad') ? 0.04 * Math.abs(Math.sin(t * 9)) : 0 } }; });
  on('toad', r4.tOut + 0.4, () => hide);
  // R05 mat: the grain, the sparrows
  const r5 = sc.R05_mat, K5 = [1.4, 0, 3.6], ST5 = [6.4, 0, 1.0];
  on('kong', r5.tIn, walk([JAR[0] + 1.25, 0, JAR[2] + 0.75], K5, r5.tIn + 0.2, r5.tIn + r5.lead, { face: 'calm' }));
  on('kong', r5.tIn + r5.lead, (t) => ({ show: true, p: K5, yaw: 60, face: t > L('R05_mat:4').t0 + 1.5 ? 'happy' : t > L('R05_mat:3').t0 ? 'worried' : 'calm', pose: { armR: t > L('R05_mat:7').t0 + 2 ? [150, 10 + 10 * Math.sin(t * 9)] : [10, 30] } }));
  on('step', r5.tIn, walk([DOOR.x + 2, BASE, DOOR.z + 0.4], ST5, r5.tIn + 0.2, r5.tIn + r5.lead, { face: 'smug' }));
  on('step', r5.tIn + r5.lead, (t) => { const t0 = L('R05_mat:2').t1 + 0.8; if (t > t0) return walk(ST5, [DOOR.x + 2, BASE, DOOR.z + 0.4], t0, t0 + 3.0)(t); return { show: true, p: ST5, yaw: yawTo(ST5, K5) + 12, face: 'stern', pose: { armR: t > L('R05_mat:2').t0 && t < L('R05_mat:2').t1 ? [70, 10] : [10, 30] } }; });
  on('step', L('R05_mat:2').t1 + 3.9, () => hide);
  const tB = L('R05_mat:4').t0 + 0.6;
  on('birds', tB, () => ({ show: true, p: MAT, yaw: 0 }));
  on('birds', r5.tOut + 0.2, () => hide);
  // R06 loom at night, inside behind the open door; the fairy comes down into the yard by the door
  const r6 = sc.R06_loom, KL = [DOOR.x - 0.55, BASE - 0.75, DOOR.z - 1.1],   // she sits on the floor at the loom (the floor card hides her hem)
    tF = at('R06_loom:4', 0, 0.3), FA = [DOOR.x + 2.0, 0, DOOR.z + 1.8];
  on('kong', r6.tIn + r6.lead * 0.5, (t) => { const wv = t < L('R06_loom:4').t0 ? Math.sin(t * 5) : 0; return { show: true, p: KL, yaw: t > L('R06_loom:4').t0 + 1.5 ? 25 : 55, face: t > L('R06_loom:5').t0 ? 'happy' : t > L('R06_loom:4').t0 ? 'surprised' : 'calm', pose: { armL: [60 + 10 * wv, 20], armR: [60 - 10 * wv, 20], headPitch: t < L('R06_loom:4').t0 ? 10 : -4 } }; });
  on('fairy', tF, (t) => { const k = ease.out(clamp((t - tF) / 3.0)); return { show: true, p: [FA[0], lerp(9, 0, k), FA[2]], yaw: -35, face: 'kind', pose: { scarf: 14 * Math.sin(t * 3), armL: [30, 30], armR: [t > L('R06_loom:5').t0 - 0.5 ? 80 : 30, 30] } }; });
  on('fairy', r6.tOut + 0.3, () => hide);
  // R07 stream: kong in her gift clothes hops the stones; a shoe falls in and floats away
  const r7 = sc.R07_stream, E7 = [SX + 4.2, 0, 2.6], W7 = [SX - 4.2, 0, 2.2], tH = L('R07_stream:3').t0 + 0.6, tSplash = L('R07_stream:4').t0;
  on('kong', r7.tIn + r7.lead * 0.5, () => hide);
  on('kongGift', r7.tIn + r7.lead * 0.5, (t) => ({ show: true, p: E7, yaw: -70, face: 'happy', pose: { armR: [12, 20] } }));
  const HOPS = [E7, ...STONES.slice().reverse().map(([x, z]) => [x, 0.3, z]), W7];
  const hopDur = (tSplash - tH) / (HOPS.length - 1);
  on('kongGift', tH, (t) => { const u = clamp((t - tH) / (tSplash - tH)), n = HOPS.length - 1, k = Math.min(n - 1, Math.floor(u * n)), v = u * n - k, e = ease.io(v), a = HOPS[k], b = HOPS[k + 1];
    return { show: true, p: [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + 0.6 * 4 * v * (1 - v), lerp(a[2], b[2], e)], yaw: -90, face: 'happy', pose: { armL: [40 * Math.sin(Math.PI * v), 40], armR: [40 * Math.sin(Math.PI * v), 40], lean: 6 } }; });
  on('kongGift', tSplash, (t) => ({ show: true, p: W7, yaw: t < L('R07_stream:5').t0 ? 150 : -80, face: t < L('R07_stream:5').t0 ? 'surprised' : t < L('R07_stream:5').t0 + 2 ? 'sad' : 'happy', pose: { armR: [t < L('R07_stream:5').t0 ? 70 : 10, 20], headPitch: 10 } }));
  on('kongGift', r7.tOut + 0.3, () => hide);
  // R08 feast
  const r8 = sc.R08_feast, ST8 = [-54, 0, 3.4], PA8 = [-52.2, 0, 4.0], K8 = [-46.5, 0, 4.4], tFan = at('R08_feast:5', 0, 1.2);
  const dance = (t, ph) => (t > L('R08_feast:3').t0 && t < L('R08_feast:5').t0 ? Math.sin(t * 6 + ph) : 0);
  on('step', r8.tIn + r8.lead * 0.5, (t) => { const d = dance(t, 0), fan = t > tFan && t < r8.tOut; return { show: true, p: [ST8[0], Math.abs(d) * 0.08, ST8[2]], yaw: 20, face: fan ? 'shy' : 'smug', pose: { armR: fan ? [118, -48] : [40 + 40 * d, 40], armL: [30 - 30 * d, 40], sway: 6 * d } }; });
  on('pat', r8.tIn + r8.lead * 0.5, (t) => { const d = dance(t, 1.5), fan = t > tFan && t < r8.tOut; return { show: true, p: [PA8[0], Math.abs(d) * 0.08, PA8[2]], yaw: 30, face: fan ? (t > L('R08_feast:6').t0 ? 'peek' : 'shy') : t > L('R08_feast:5').t0 ? 'surprised' : 'smug', pose: { armR: fan ? [t > L('R08_feast:6').t0 ? 100 : 118, -48] : [40 + 40 * d, 40], armL: [30 - 30 * d, 40], sway: 6 * d } }; });
  on('kongGift', r8.tIn, (t) => { const tA = r8.tIn + 0.6, tB2 = L('R08_feast:1').t1; if (t < tB2) return walk([-40, 0, 6], K8, tA, tB2, { face: 'happy' })(t); const d = dance(t, 3); return { show: true, p: [K8[0], Math.abs(d) * 0.08, K8[2]], yaw: -40, face: 'happy', pose: { armR: [50 + 40 * d, 40], armL: [50 - 40 * d, 40], sway: 6 * d } }; });
  on('kongGift', r8.tOut + 0.4, () => hide);
  on('step', r8.tOut + 0.4, () => hide); on('pat', r8.tOut + 0.4, () => hide);
  // R09: the magistrate finds the shoe at the stream, then the court
  const r9 = sc.R09_office, WS = [world.streamAt(14) + 3.0, 0, 14], W9 = [-50, BASE + 0.25, -5.6], tShoe = L('R09_office:4').t1, K9 = [-48.4, 0, -2.6];
  on('won', r9.tIn, (t) => ({ show: true, p: WS, yaw: -70, face: speaking(t, 'won') ? 'kind' : 'calm', pose: { armR: [t > at('R09_office:1', 0, 1.2) ? 70 : 10, 20], headPitch: 8 } }));
  on('won', L('R09_office:2').t0 + 0.3, (t) => ({ show: true, p: W9, yaw: 0, face: t > L('R09_office:4').t0 ? 'kind' : t > L('R09_office:3').t0 + 3 ? 'worried' : 'calm', pose: { armR: [t > L('R09_office:4').t0 ? 60 : 30, 20] } }));
  on('won', L('R09_office:4').t0 + 2.4, (t) => { const a = W9, b = [K9[0] - 1.8, 0, K9[2] + 0.9]; return walk(a, b, L('R09_office:4').t0 + 2.4, L('R09_office:4').t1 + 0.6, { face: 'kind', pose: { armR: [60, 20] } })(t); });
  on('won', L('R09_office:5').t0, (t) => ({ show: true, p: [K9[0] - 1.8, 0, K9[2] + 0.9], yaw: 35, face: 'happy', pose: { lean: 10 * pulse(t, L('R09_office:5').t0, L('R09_office:5').t1, 0.6, 0.6), armR: [40, 20] } }));
  on('kongGift', L('R09_office:4').t0, (t) => walk([-42, 0, 4], K9, L('R09_office:4').t0, L('R09_office:4').t0 + 2.6, { face: t > L('R09_office:5').t0 + 1.5 ? 'happy' : 'surprised' })(t));
  on('kongGift', L('R09_office:4').t0 + 2.6, (t) => ({ show: true, p: K9, yaw: -50, face: t > L('R09_office:5').t0 + 1.5 ? 'happy' : 'shy', pose: { armR: [10, 20] } }));
  on('kongGift', sc.R10_wedding.tIn + 1.6, () => hide);
  
  // R10 wedding
  const r10 = sc.R10_wedding, KB = [-49.0, 0, 0.6], WB = [-51.0, 0, 0.6], ST10 = [-46.2, 0, 2.6], PA10 = [-45.0, 0, 3.6];
  const eat = (t) => t > L('R10_wedding:5').t0;
  on('kongBride', r10.tIn + 1.6, (t) => ({ show: true, p: KB, yaw: t > L('R10_wedding:3').t0 ? 50 : 10, face: eat(t) ? 'happy' : speaking(t, 'kong') ? 'kind' : t > L('R10_wedding:3').t0 ? 'kind' : 'shy', pose: { armL: [40, 50], armR: [eat(t) ? 60 + 30 * Math.max(0, Math.sin(t * 2.6)) : 40, 50] } }));
  on('won', r10.tIn + 1.6, (t) => ({ show: true, p: WB, yaw: 10, face: eat(t) ? 'happy' : 'kind', pose: { armL: [20, 40], armR: [eat(t) ? 60 + 30 * Math.max(0, Math.sin(t * 2.6 + 1)) : 20, 40] } }));
  const bow = (t) => pulse(t, at('R10_wedding:3', 's1', -0.3), L('R10_wedding:4').t0 + 0.4, 0.6, 0.8);   // on '고개를 숙였어요', after her apology
  on('step', r10.tIn + 1.6, (t) => ({ show: true, p: ST10, yaw: -32, face: eat(t) ? 'happy' : t > L('R10_wedding:3').t0 - 0.4 ? 'sorry' : 'shy', pose: { lean: 16 * bow(t), armL: [30, 50], armR: [30, 50], headPitch: 10 * bow(t) } }));
  on('pat', r10.tIn + 1.6, (t) => ({ show: true, p: PA10, yaw: -40, face: eat(t) ? 'eat' : t > L('R10_wedding:3').t0 - 0.4 ? 'sorry' : 'shy', pose: { lean: 16 * bow(t), armL: [30, 50], armR: [eat(t) ? 60 + 30 * Math.max(0, Math.sin(t * 2.6 + 2)) : 30, 50], headPitch: 10 * bow(t) } }));
  for (const w of Object.keys(A)) A[w].sort((a, b) => a[0] - b[0]);
  const actorAt = (who, t) => { let fn = A[who][0][1]; for (const [t0, f] of A[who]) { if (t0 <= t) fn = f; else break; } return fn(t); };

  // ---- one moment ---------------------------------------------------------------------------------------------------------
  const MODELS = { kong, kongGift, kongBride, step, pat, fairy, won, ox, toad };
  const SPEAKER = { kong: () => (kongBride.group.visible ? kongBride : kongGift.group.visible ? kongGift : kong), step: () => step, pat: () => pat, fairy: () => fairy, won: () => won, ox: () => ox, toad: () => toad, sparrow: () => birds[0] };
  const BIRD_HOME = birds.map((_, i) => { const a = i / birds.length * TAU; return [Math.cos(a) * 1.1, Math.sin(a) * 0.7]; });
  let moodK = -1;
  const update = (t) => {
    for (const [who, m] of Object.entries(MODELS)) {
      const s = actorAt(who, t), sp = D.speaking(t), me = sp && SPEAKER[sp.who] && SPEAKER[sp.who]() === m;
      m.group.visible = !!s.show; if (!s.show) continue;
      m.group.position.set(s.p[0], s.p[1], s.p[2]); m.group.rotation.y = rad(s.yaw);
      m.setFace(s.face || 'calm', s.open ?? (me ? sp.open : false));
      const breathe = { headRoll: 1.5 * Math.sin(t * 0.9 + s.p[0]), ...(s.pose || {}) };
      if (me && breathe.headPitch == null) breathe.headPitch = -3 * sp.level;
      m.pose(breathe);
    }
    // sparrows: fly down onto the mat, peck, fly round
    const bs = actorAt('birds', t), sp = D.speaking(t), chirp = sp && sp.who === 'sparrow';
    birds.forEach((b, i) => {
      b.group.visible = !!bs.show; if (!bs.show) return;
      const k = ease.out(clamp((t - tB - i * 0.25) / 2.2)), [ox2, oz] = BIRD_HOME[i];
      const peck = t > L('R05_mat:5').t0 && t < L('R05_mat:7').t0 ? Math.max(0, Math.sin(t * 9 + i * 1.7)) : 0;
      b.group.position.set(MAT[0] + ox2 * (1 + 3 * (1 - k)), lerp(7 + i, 0.06, k) + (k >= 1 ? 0.12 * Math.max(0, Math.sin(t * 5 + i)) * (peck ? 0 : 1) : 0), MAT[2] + oz * (1 + 2 * (1 - k)));
      b.group.rotation.y = rad((i % 2 ? 90 : -90) + (i % 3 - 1) * 18 + (k < 1 ? 0 : 12 * Math.sin(t + i)));
      b.setFace('x', chirp && Math.sin(t * 14 + i) > 0); b.pose({ flap: k < 1 ? 0.5 + 0.5 * Math.sin(t * 30 + i) : 0, peck });
    });
    // props by the story
    const sk = sceneOf(t);
    broom.visible = sk === 'R01_yard' && t > at('R01_yard:5', 0, -0.4);
    hoe.visible = sk === 'R02_field';
    pail.visible = (sk === 'R03_well' && t > L('R03_well:3').t0 - 0.4) || (sk === 'R04_jar' && t > L('R04_jar:4').t0 - 0.3);
    cake.visible = sk === 'R01_yard';
    fanS.visible = fanP.visible = sk === 'R08_feast' && t > tFan - 0.4;
    wonShoe.visible = (sk === 'R09_office' && t > at('R09_office:1', 0, 1.0) && t < L('R09_office:5').t0 + 1.0);
    const leaking = (t > at('R03_well:4', 0, 0.5) && t < tPlug) ? 1 : 0;
    jar.set({ full: t > at('R04_jar:4', 0.6), leaking: !!leaking, puddle: t < at('R03_well:4', 0, 0.5) ? 0 : t < tPlug ? 1 + Math.min(2, Math.floor((t - at('R03_well:4', 0, 0.5)) / 3.5)) : t < r4.tOut ? 3 : 0 });
    mat.set(t < L('R05_mat:5').t0 ? 0 : t < L('R05_mat:6').t0 ? 1 : 2);
    loom.set(sk === 'R06_loom' ? 1 + Math.min(2, Math.floor((t - r6.tIn) / 6)) : 0); loom.shuttle.position.x = sk === 'R06_loom' && t < L('R06_loom:4').t0 ? 0.5 * Math.sin(t * 5) : 0;
    table.group.visible = sk === 'R10_wedding';
    // the floating shoe: from the stones down the stream to the magistrate
    const fs0 = tSplash + 0.3, fs1 = at('R09_office:1', 0, 1.0);
    floatShoe.visible = t > fs0 && t < fs1 && (sk === 'R07_stream' || sk === 'R08_feast' || sk === 'R09_office');
    if (floatShoe.visible) { const u = clamp((t - fs0) / (fs1 - fs0)), z = lerp(2.4, 13.6, u < 0.3 ? u / 0.3 * 0.6 : 0.6 + (u - 0.3) / 0.7 * 0.4); floatShoe.position.set(world.streamAt(z) + 0.4 * Math.sin(t * 1.3), 0.08 + 0.03 * Math.sin(t * 3), z); floatShoe.rotation.y = 0.4 * Math.sin(t * 0.7); }
    // music props jump on their beats
    for (const [i, h] of drums.entries()) h.sway = sk === 'R08_feast' && t > L('R08_feast:3').t0 && t < L('R08_feast:4').t1 ? 0.08 * Math.max(0, Math.sin(t * 8 + i * 2)) : 0;
    // night for the loom
    const mk = sk === 'R06_loom' ? clamp((t - r6.tIn) / 2.5) * (1 - clamp((t - (r6.tOut - 1.0)) / 2.0)) : 0, q = Math.round(mk * 30) / 30;
    if (q !== moodK) { moodK = q; H.mixMood('day', 'dusk', q * 0.9); }
  };

  // ---- the lens: a wide per scene, then whoever speaks ------------------------------------------------------------------
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const WIDE = { R01_yard: [[0, 1.6, -1], 4, 38, 30], R02_field: [[29.5, 1.4, -1.0], -6, 38, 30], R03_well: [[-3.6, 1.4, 0.6], 8, 34, 20], R04_jar: [[-3.0, 1.0, 1.6], 6, 30, 13],
    R05_mat: [[3.0, 1.2, 1.4], 2, 36, 20], R06_loom: [[DOOR.x + 0.6, 1.5, DOOR.z + 0.4], 8, 10, 13], R07_stream: [[SX, 1.0, 2.4], 0, 36, 24], R08_feast: [[-50, 1.6, 1.0], 0, 36, 28],
    R09_office: [[WS[0] - 1, 1.2, WS[2]], -4, 32, 16], R10_wedding: [[-48.6, 1.6, 1.0], 0, 34, 22] };
  const shots = [{ name: 'opening: the village', t: 0, move: 0, at: [0, 1.6, -2], yaw: 0, pitch: 42, dist: 46, drift: { dist: -0.3, yaw: 0.1 } }];
  for (const s of tl.scenes) {
    const [a, yaw, pitch, dist] = WIDE[s.key];
    shots.push({ name: `${s.key} wide`, t: s.key === 'R01_yard' ? 2.0 : s.key === 'R10_wedding' ? s.tIn + 1.8 : s.tIn, move: s.key === 'R01_yard' ? 3.0 : s.key === 'R10_wedding' ? 2.2 : Math.min(3.4, s.lead + 0.4), at: a, yaw, pitch, dist, drift: { dist: -0.12, yaw: 0.1 } });
  }
  // medium shots on a speaker with a body, a pull back for narration after a speaker
  const oxHead = (t) => { const s = actorAt('ox', t); const y = rad(s.yaw); return [s.p[0] + Math.sin(y) * 2.9, 2.6, s.p[2] + Math.cos(y) * 2.9]; };
  const headAt = (who, t) => { if (who === 'ox') return oxHead(t); const m = SPEAKER[who](); const s = actorAt(who === 'sparrow' ? 'birds' : (who === 'kong' ? (actorAt('kongBride', t).show ? 'kongBride' : actorAt('kongGift', t).show ? 'kongGift' : 'kong') : who), t); return s && s.show ? [s.p[0], s.p[1] + (who === 'ox' ? 2.6 : who === 'toad' ? 0.4 : who === 'sparrow' ? 0.4 : m.height ? m.height * 0.72 : 2), s.p[2]] : null; };
  let lastWho = null;
  for (const g of tl.segs) {
    if (g.who === 'nar') { if (lastWho && g.k === 0) { const s = g.line.scene, [a, yaw, pitch, dist] = s.key === 'R09_office' && g.line.index > L('R09_office:1').index ? [[-49.2, 1.6, -2.0], 0, 32, 20] : WIDE[s.key]; shots.push({ back: true, name: `${g.line.id} back`, t: g.t0 - 0.2, move: 1.6, at: a, yaw: yaw * 0.6, pitch: pitch - 4, dist: dist * 0.72, drift: { dist: -0.08, yaw: 0.1 } }); lastWho = null; } continue; }
    const p = headAt(g.who, g.t0 + 0.3); if (!p) continue;
    const close = g.who === 'toad' || g.who === 'sparrow';
    const inside = g.line.scene.key === 'R06_loom' && g.who === 'kong';   // through the open door, under the eave
    if (inside) { shots.push({ name: `${g.line.id} kong at the loom`, t: g.t0 - 1.5, move: 1.2, at: [p[0] + 0.3, p[1] - 0.2, p[2]], yaw: 12, pitch: 7, dist: 8.5, band: 0.42, drift: { dist: -0.04 } }); lastWho = g.who; continue; }
    shots.push({ name: `${g.line.id} ${g.who}`, t: g.t0 - 0.5, move: 1.2, at: [p[0] + (g.who === 'ox' ? 1.5 : 0), p[1] - (close ? 0.1 : 0.3), p[2]], yaw: g.who === 'sparrow' ? 10 : g.who === 'ox' ? -24 : 8, pitch: close ? 26 : 22, dist: close ? 6.5 : g.who === 'ox' ? 12 : 9.5, band: 0.42, drift: { dist: -0.05, yaw: 0.15 } });
    lastWho = g.who;
  }
  // action shots: the toad's hops and the plug, the fairy coming down, the stones, the shoe floating away
  const posOf = (who, dy, dx = 0) => (t) => { const a = actorAt(who, t); return [a.p[0] + dx, a.p[1] + dy, a.p[2]]; };
  shots.push({ action: true, name: 'the toad hops in', t: tIn4 - 0.3, move: 1.3, at: posOf('toad', 0.5, 0.6), yaw: 10, pitch: 26, dist: 8.5, band: 0.42, drift: { dist: -0.05 } });
  shots.push({ action: true, name: 'the toad in the hole', t: tPlug - 0.5, move: 1.2, at: [HOLE[0] + 0.5, 0.9, HOLE[2]], yaw: 8, pitch: 24, dist: 8, band: 0.42, drift: { dist: -0.05 } });
  shots.push({ action: true, name: 'the fairy comes down', t: tF - 0.4, move: 1.4, at: (t) => { const a = actorAt('fairy', t); return [a.p[0] - 0.6, Math.max(1.8, a.p[1] + 1.8), a.p[2]]; }, yaw: 6, pitch: 16, dist: 15, band: 0.45, drift: { dist: -0.08 } });
  shots.push({ action: true, name: 'over the stones', t: tH - 0.6, move: 1.4, at: posOf('kongGift', 1.4), yaw: 6, pitch: 28, dist: 12, band: 0.42, drift: { dist: -0.04 } });
  shots.push({ action: true, name: 'the shoe floats away', t: tSplash + 0.5, move: 1.4, at: (t) => [floatShoe.position.x, 0.6, floatShoe.position.z], yaw: 4, pitch: 30, dist: 11, band: 0.42, drift: { dist: -0.04 } });
  shots.push({ action: true, name: 'to the court: the magistrate waits', t: L('R09_office:2').t0 - 1.0, move: 2.6, at: [-49.5, 1.7, -3.0], yaw: 2, pitch: 30, dist: 19, band: 0.4, drift: { dist: -0.1, yaw: 0.1 } });
  shots.push({ action: true, name: 'a while later: the pine', t: r10.tIn - 0.2, move: 1.6, at: [-60, 3.6, -6], yaw: -10, pitch: 24, dist: 13, band: 0.4, drift: { dist: -0.05 } });
  shots.push({ action: true, name: 'one shoe on', t: L('R07_stream:5').t0 - 0.3, move: 1.6, at: [W7[0] + 1.0, 1.4, W7[2]], yaw: 10, pitch: 26, dist: 11, band: 0.42, drift: { dist: -0.05 } });
  { const act = shots.filter((q) => q.action).map((q) => q.t); for (let i = shots.length - 1; i >= 0; i--) if (shots[i].back && act.some((a) => Math.abs(a - shots[i].t) < 1.5)) shots.splice(i, 1); }
  shots.push({ name: 'the end: the court', t: END - 3.6, move: 3.0, at: [-49, 1.6, 0], yaw: -4, pitch: 40, dist: 34, drift: { dist: 0.2, yaw: -0.1 } });

  // ---- the sound ----------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -6, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, sc.R06_loom.tIn, { gain_db: -8, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('amb.birds_day', sc.R07_stream.tIn, END - 0.4, { gain_db: -8, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, sc.R03_well.tIn + 2, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', sc.R04_jar.tIn, sc.R06_loom.tIn, { gain_db: -7, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('music.home', sc.R07_stream.tIn, END - 0.6, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); for (const k of ['R02_field', 'R07_stream', 'R08_feast']) flaps(sc[k].tIn + 0.6, 3);
  for (let k = 0; k < 4; k++) D.sound('sm.paper_rustle', at('R01_yard:5', 0, 0.4) + k * 0.9, { gain_db: -6 });
  D.sound('wc.bubble', at('R03_well:3', 0, 2.0), { gain_db: -6 }); D.sound('wc.bubble', at('R04_jar:4', 0, 1.0), { gain_db: -6 });
  D.sound('wc.boing', tT, { gain_db: -6 }); D.sound('wg.pop', tPlug, { gain_db: -2 });
  D.sound('spk.bird_finch', tB, { gain_db: -3 }); D.sound('spk.bird_robin', tB + 2.0, { gain_db: -4 });
  for (let k = 0; k < HOPS.length - 1; k++) D.sound('paper.pat', tH + (k + 1) * hopDur, { gain_db: -2 });
  D.sound('wc.bubble', tSplash, { gain_db: 0 });
  for (let k = 0; k < 6; k++) D.sound('build.brick', L('R08_feast:3').t0 + 0.2 + k * 0.8, { gain_db: -8 });
  D.sound('ui.pop', at('R09_office:5', 0, 2.6), { gain_db: -3 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => { const m = SPEAKER[who](); const pts = who === 'sparrow' ? [[0, 0.42, 0.2]] : who === 'ox' ? [[0, 0, 0.2], [0, -0.6, 0.3]] : who === 'toad' ? [[0, 0.6, 0.3]] : [[0, 0, 0.1], [-0.15, 0, 0.1], [0.15, 0, 0.1], [0, -0.25, 0.12]]; return pts.map((p) => { const v = m.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; }); };
  const speakerGroup = (who) => SPEAKER[who]().group;
  return { update, shots, base, speakerPoint, speakerGroup, actorAt, spots: { well: WELL, jar: JAR, mat: MAT, door: [DOOR.x, DOOR.y, DOOR.z] } };
}
