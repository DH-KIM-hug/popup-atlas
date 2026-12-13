// 백설공주 / staging: what everyone, the sets, the light, the lens and the sound do at every moment, as pure functions
// of the tale time (keys read from the timeline, so a re-timed line moves its action with it).
//   R01 거울 앞의 왕비  castle   snow by the window; the queen asks the mirror; stamps; the hunter leads snow away
//   R02 깊은 숲       forest   the hunter cannot do it; snow runs alone through the brambles; an owl
//   R03 작은 집       forest   dusk: the little house; she peeks in, knocks, the door creaks open, she tiptoes in
//   R04 작은 식탁     room     seven plates, seven cups; she eats a bite from each, sits on a little chair, nods off
//   R05 작은 침대     room     she tries the beds, rolls, curls up on the last one and sleeps; stars
//   R06 일곱 난쟁이   room     night: the dwarfs come home with lanterns, ask in turn, find her, whisper
//   R07 아침          room     morning: she wakes among them; the promise; they march off with picks
//   R08 큰 침대       room     sweeping, cooking; they come back, build a big bed ("짠!"); all asleep
//   R09 사과 할머니   castle > forest   the mirror tells; the queen turns into a granny; the apple at the window
//   R10 유리관        forest > room > hill   the dwarfs come home, find her, the glass coffin, the prince, "덜컹!"
//   R11 깨어나요      hill     the lid opens, she wakes, the prince, hurrah, hopping and clapping
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { AREA } from './world.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.2,
  leads: { R02_forest: 3.8, R03_house: 3.6, R04_table: 3.8, R05_beds: 2.6, R06_dwarfs: 3.2, R07_morning: 2.8, R08_bigbed: 2.6, R09_apple: 3.8, R10_coffin: 3.4, R11_awake: 2.8 },
  pads: {
    'R01_mirror:8': { post: 0.4 }, 'R01_mirror:11': { post: 1.0 }, 'R02_forest:6': { post: 0.6 }, 'R03_house:5': { post: 0.4 }, 'R03_house:7': { post: 0.8 },
    'R04_table:6': { post: 0.4 }, 'R05_beds:5': { post: 0.6 }, 'R06_dwarfs:2': { post: 1.2 }, 'R06_dwarfs:10': { post: 0.8 }, 'R06_dwarfs:11': { pre: 1.6 }, 'R07_morning:6': { post: 0.4 }, 'R07_morning:7': { post: 1.0 },
    'R08_bigbed:5': { post: 0.6 }, 'R09_apple:5': { post: 1.2 }, 'R09_apple:13': { post: 0.4 }, 'R10_coffin:1': { post: 0.8 }, 'R10_coffin:4': { post: 1.0 }, 'R10_coffin:10': { post: 0.6 }, 'R11_awake:7': { post: 0.6 },
  },
  tail: 4.0,
};

const FACE_O = { 'R05_beds:4': 'worried' };
const EMO = (who, seg) => {
  const e = seg.emotion, d = (seg.direction || '').toLowerCase();
  if (/sleepy|yawn|drowsy/.test(d)) return 'sleepy';
  if (e === 'angry') return 'angry';
  if (e === 'happy') return 'happy';
  if (e === 'sad') return 'sad';
  if (e === 'whisper') return 'whisper';
  if (e === 'tonedown') return 'worried';
  if (e === 'toneup') return /cheer|joyful/.test(d) ? 'cheer' : /amused|giggl/.test(d) ? 'happy' : 'surprised';
  if (who === 'queen' || who === 'granny') return 'sly';
  if (/startled/.test(d)) return 'surprised';
  if (/firm|warning/.test(d)) return 'look';
  return 'look';
};

export function stageTale({ D, H, stage, cast, world, props }) {
  const tl = D.timeline, L = (id) => D.L(id), Sc = (k) => tl.byId[k], at = D.at, END = tl.duration;
  const { snow, queen, granny, hunter, prince, dwarfs, mirror } = cast;
  const DW = ['dwarfa', 'dwarfb', 'dwarfc', 'dwarfd', 'dwarfe', 'dwarff', 'dwarfg'];
  const actors = { snow, queen, granny, hunter, prince }; DW.forEach((id, i) => { actors[id] = dwarfs[i]; });
  const B = {}; for (const id of Object.keys(actors)) B[id] = [];
  const blk = (id, t0, fn) => B[id].push([t0, fn]);
  const v3 = (v) => [v.x, v.y, v.z], mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  // -- block makers ----------------------------------------------------------------------------------------------------
  const stand = (id, t0, p, yaw = 0, o = {}) => blk(id, t0, (t) => ({ p, yaw, ...(typeof o === 'function' ? o(t) : o) }));
  const hide = (id, t0) => blk(id, t0, () => ({ hide: true, p: [0, -50, 0], yaw: 0 }));
  /** walk through points between t0 and t1 (then stand at the last, facing `endYaw` or the way it went) */
  const walk = (id, t0, t1, pts, { stepLen = 0.42, bob = 0.04, face = null, endYaw = null, run = false, o = {} } = {}) => {
    const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const total = len[len.length - 1] || 1e-6, sl = run ? stepLen * 1.5 : stepLen;
    const posAt = (d) => { let i = 1; while (i < pts.length - 1 && len[i] < d) i++; const k = clamp((d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])); return { p: mix3(pts[i - 1], pts[i], k), yaw: yawTo(pts[i - 1], pts[i]) }; };
    blk(id, t0, (t) => {
      const k = clamp((t - t0) / (t1 - t0)), e = run ? k : ease.io(k), d = e * total, a = posAt(d), mv = k > 0.001 && k < 0.999 ? 1 : 0, s = d / sl;
      const yaw = k >= 0.999 && endYaw !== null ? lerp(a.yaw, endYaw, clamp((t - t1) / 0.5)) : a.yaw;
      const sw = Math.sin(Math.PI * s);
      return { p: [a.p[0], a.p[1] + mv * bob * Math.abs(sw), a.p[2]], yaw, face, pose: { step: mv * sw, lean: mv * (run ? 14 : 5), armL: [mv * (run ? 40 : 20) * sw, 4], armR: [-mv * (run ? 40 : 20) * sw, 4], ...(typeof o === 'function' ? o(t, mv) : o) } };
    });
  };
  const evalA = (id, t) => { const bs = B[id]; let fn = null; for (const [t0, f] of bs) { if (t0 <= t) fn = f; else break; } return fn ? fn(t) : { hide: true, p: [0, -50, 0], yaw: 0 }; };
  const headOf = (id, t) => {
    const s = evalA(id, t), m = actors[id], lie = s.pose?.lie ?? 0, Lh = m.headY * (1 - 0.2 * (lie > 0.01 ? 0 : (s.pose?.kneel ?? 0))), th = lie * Math.PI / 2, yw = rad(s.yaw || 0);
    return [s.p[0] - Lh * Math.sin(th) * Math.sin(yw), (s.p[1] || 0) + Lh * Math.cos(th) + lie * (s.pose?.lieY ?? 0.1) + (s.pose?.y ?? 0), s.p[2] - Lh * Math.sin(th) * Math.cos(yw)];
  };
  const smoothHead = (id, w = 0.5) => (t) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = headOf(id, t - w * i / 4); o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };

  // -- places ------------------------------------------------------------------------------------------------------------
  const [CX] = AREA.castle, CZW = -5, [HX, HZ] = AREA.house, [IX] = AREA.room, [GX, GZ] = AREA.hill;
  const house = world.house, room = world.room, coffin = world.coffin;
  const MIRROR_FACE = [CX - 3.5, 2.45, CZW + 0.2];
  const Q0 = [CX - 1.0, 0, CZW + 3.3], SN_C = [CX + 4.6, 0, CZW + 3.0], DOOR_C = [CX + 8.4, 0, -1.0], HU_C = [CX + 2.6, 0, CZW + 4.2];
  const W1 = [-15.5, 0, 5.0], W2 = [-13.9, 0, 5.1];
  const DOOR_H = [HX, 0, HZ + 0.7], WIN_L = [HX - HW2() + 1.1, 0, HZ + 0.55], WIN_R = [HX + HW2() - 1.1, 0, HZ + 0.55];
  function HW2() { return house.w / 2; }
  const INSIDE_R = [WIN_R[0], 0, HZ - 0.85];
  const DOOR_I = [IX - 9.2, 0, -0.5];
  const [TX, TZ, TW, TD] = room.table;
  const chairs = room.chairs, beds = room.beds;
  const bedFeet = (k, out = 0.25) => [beds[k].x, beds[k].top + 0.02, beds[k].z + beds[k].len / 2 + out];
  // the dwarfs' row in the room (in front of the table and the beds), and round bed 6
  const ROW = DW.map((_, i) => [IX - 6.8 + i * 1.75, 0, 2.2 + (i % 2) * 0.5]);
  const ARC6 = DW.map((_, i) => { const a = -1.15 + i * (2.3 / 6); return [beds[6].x - 2.4 + Math.sin(a) * 2.6, 0, beds[6].z + 1.4 + Math.cos(a) * 0.9 + 0.6]; });
  const ARCB = DW.map((_, i) => [IX - 3.6 + i * 1.25, 0, 3.6 + Math.abs(i - 3) * -0.25]);
  const LIE_I = [IX - 1.9, 0.0, 2.7];
  const COF_FEET = [GX + 1.0, 0.44, coffin.at[2]];
  const ARC_H = DW.map((_, i) => [GX - 3.0 + i * 1.0, 0, coffin.at[2] - 1.0 - 0.35 * (1 - Math.abs(i - 3) / 3)]);
  const PR_H = [GX + 4.6, 0, GZ + 1.3];

  // -- key times -----------------------------------------------------------------------------------------------------------
  const S = (k) => Sc(k);
  const R = {}; for (const sc of tl.scenes) R[sc.key.slice(0, 3)] = sc;
  const t = (id, k = 0, off = 0) => at(id, k, off);

  // ===================================================================================== R01 the castle
  stand('queen', 0, Q0, -30, { face: 'sly' });
  blk('queen', L('R01_mirror:5').t0 - 0.6, (tt) => ({ p: Q0, yaw: lerp(-30, -55, ease.io(clamp((tt - L('R01_mirror:5').t0 + 0.6) / 0.8))), face: 'sly', pose: { headYaw: -18, headPitch: -6 } }));
  blk('queen', L('R01_mirror:7').t0, (tt) => ({ p: Q0, yaw: -40, face: 'angry', pose: { headYaw: -10, armL: [20, 10], armR: [20, 10], sway: 3 * Math.sin(tt * 3) } }));
  { const t8 = L('R01_mirror:8'); blk('queen', t8.t0, (tt) => { const st = Math.abs(Math.sin((tt - t8.t0) * 5.2)); return { p: [Q0[0], 0.06 * st, Q0[2]], yaw: -48, face: 'angry', pose: { step: 0.4 * Math.sin((tt - t8.t0) * 5.2), headYaw: -14, headPitch: -8, armL: [10, 30], armR: [10, 30] } }; }); }
  blk('queen', L('R01_mirror:9').t0, (tt) => ({ p: Q0, yaw: 20, face: 'angry', pose: { armR: [70 + 10 * Math.sin(tt * 4), 20], headYaw: 15 } }));
  blk('queen', L('R01_mirror:10').t0, () => ({ p: Q0, yaw: 45, face: 'angry', pose: { armR: [55, 30], headYaw: 10, headPitch: 4 } }));
  blk('queen', L('R01_mirror:11').t0, () => ({ p: Q0, yaw: 30, face: 'sly', pose: { headYaw: 20 } }));
  hide('queen', R.R02.tIn + 1.0);
  // snow by the window; she leaves when the narration goes to the queen; comes back for the hunter
  stand('snow', 0, SN_C, -15, (tt) => ({ face: tt > t('R01_mirror:2', 0, 0.3) ? 'happy' : 'look', pose: { headRoll: 4 * Math.sin(tt * 1.2), armL: [15, 10], armR: [15, 10] } }));
  walk('snow', t('R01_mirror:3', 0, 0.2), t('R01_mirror:3', 1, 0.6), [SN_C, [CX + 7.0, 0, CZW + 4.0], DOOR_C]);
  hide('snow', t('R01_mirror:3', 1, 0.62));
  walk('snow', t('R01_mirror:11', 0, -0.3), t('R01_mirror:11', 0, 1.5), [DOOR_C, [CX + 4.6, 0, -1.4]], { endYaw: -40 });
  walk('snow', t('R01_mirror:11', 0, 2.0), t('R01_mirror:11', 1, 0.9), [[CX + 4.6, 0, -1.4], [CX + 7.4, 0, -0.6], DOOR_C], { o: { armL: [30, 0] } });
  hide('snow', t('R01_mirror:11', 1, 0.95));
  // the hunter comes in at "사냥꾼을 불러라!"
  walk('hunter', t('R01_mirror:9', 0, 1.2), t('R01_mirror:9', 1, 0.9), [DOOR_C, HU_C], { endYaw: -70 });
  stand('hunter', t('R01_mirror:9', 1, 0.95), HU_C, -70, (tt) => ({ face: 'worried', pose: { headPitch: 8, lean: 6 + 2 * Math.sin(tt) } }));
  walk('hunter', t('R01_mirror:11', 0, 0.4), t('R01_mirror:11', 0, 1.6), [HU_C, [CX + 5.4, 0, -1.0]], { endYaw: -90 });
  walk('hunter', t('R01_mirror:11', 0, 2.0), t('R01_mirror:11', 1, 0.9), [[CX + 5.4, 0, -1.0], [CX + 7.9, 0, -0.4], DOOR_C], { o: { armR: [30, 0] } });
  hide('hunter', t('R01_mirror:11', 1, 0.95));

  // ===================================================================================== R02 the deep woods
  const t2 = R.R02.tIn;
  walk('hunter', t2 + 0.6, t('R02_forest:1', 1, 0.2), [[-22, 0, 6.0], [-18, 0, 4.8], W2], { endYaw: -35 });
  walk('snow', t2 + 0.3, t('R02_forest:1', 1, 0.0), [[-23.3, 0, 6.2], [-19.2, 0, 4.8], W1], { endYaw: 35, o: { armR: [25, 0] } });
  stand('hunter', t('R02_forest:1', 1, 0.21), W2, -35, (tt) => { const tr = tt > t('R02_forest:3', 0, 0) ? 1 : 0.2; return { face: 'sad', pose: { shake: [0.012 * tr * Math.sin(tt * 47), 0], armL: [30 * tr, 10], armR: [30 * tr, 10], headPitch: 12, lean: 6 } }; });
  stand('snow', t('R02_forest:1', 1, 0.01), W1, 35, (tt) => ({ face: tt < t('R02_forest:4', 0) ? 'worried' : tt < t('R02_forest:5', 0) ? 'surprised' : 'happy', pose: { headPitch: -4, armL: [10, 6], armR: [10, 6] } }));
  { const t5 = L('R02_forest:5'); blk('snow', t5.t0, (tt) => ({ p: W1, yaw: 45, face: 'happy', pose: { lean: 18 * pulse(tt, t5.t0 + 0.6, t5.t1 + 0.3, 0.3, 0.4), armL: [20, 30], armR: [20, 30] } })); }
  walk('hunter', t('R02_forest:6', 0, 0.3), t('R02_forest:6', 1, 0.3), [W2, [-18.5, 0, 4.6], [-24, 0, 5.4]], { o: { headPitch: 14 } });
  hide('hunter', t('R02_forest:6', 1, 0.35));
  const BR = [-10.5, 0, 6.2];
  walk('snow', t('R02_forest:6', 0, 0.1), t('R02_forest:7', 0, 0.4), [W1, [-12.5, 0, 5.6], BR], { run: true, face: 'worried' });
  blk('snow', t('R02_forest:7', 0, 0.4), (tt) => { const tug = pulse(tt, t('R02_forest:7', 0, 0.4), t('R02_forest:7', 0.5), 0.2, 0.3); return { p: [BR[0] + 0.05 * Math.sin(tt * 30) * tug, 0, BR[2]], yaw: 95, face: 'surprised', pose: { lean: -10 * tug, armL: [40, 20], armR: [-20, 10], headYaw: -40 } }; });
  walk('snow', t('R02_forest:7', 0.55), t('R02_forest:7', 1, 1.2), [BR, [-7.5, 0, 4.8], [-4.5, 0, 3.6]], { run: true, face: 'worried' });
  hide('snow', t('R02_forest:7', 1, 1.25));

  // ===================================================================================== R03 the little house (dusk)
  walk('snow', R.R03.tIn + 0.8, t('R03_house:1', 1, -0.6), [[-6.5, 0, 4.2], [-3, 0, 2.8], [-0.6, 0, 1.5]], { endYaw: 15, face: 'surprised' });
  stand('snow', t('R03_house:1', 1, -0.55), [-0.6, 0, 1.5], 15, (tt) => ({ face: 'surprised', pose: { headPitch: -12, headYaw: 15 * Math.sin(tt * 0.9) } }));
  walk('snow', t('R03_house:3', 0, 0.0), t('R03_house:3', 0, 1.6), [[-0.6, 0, 1.5], WIN_L], { endYaw: 180, o: { headPitch: -4 } });
  blk('snow', t('R03_house:3', 0, 1.6), (tt) => ({ p: [WIN_L[0], 0.07 * ease.io(clamp((tt - t('R03_house:3', 0, 1.6)) / 0.5)), WIN_L[2]], yaw: lerp(180, 175, 0), face: 'surprised', pose: { lean: 8, headPitch: -6, armL: [60, 10], armR: [60, 10] } }));
  { const t4 = L('R03_house:4'); blk('snow', t4.t0 - 0.3, (tt) => ({ p: WIN_L, yaw: lerp(175, 25, ease.io(clamp((tt - t4.t0 + 0.3) / 0.6))), face: 'surprised', pose: { armR: [40 * pulse(tt, t4.t0 + 2.0, t4.t1, 0.3, 0.3), 30], headPitch: -6 } })); }
  walk('snow', t('R03_house:5', 0, -0.5), t('R03_house:5', 0, 0.9), [WIN_L, DOOR_H], { endYaw: 180 });
  { const t5 = L('R03_house:5'); blk('snow', t5.t0 + 0.9, (tt) => { const kn = Math.max(pulse(tt, t5.t0 + 1.1, t5.t0 + 1.45, 0.1, 0.12), pulse(tt, t5.t0 + 1.55, t5.t0 + 1.9, 0.1, 0.12)); return { p: DOOR_H, yaw: 180, face: 'look', pose: { armR: [80 + 25 * kn, 10], headPitch: -2, lean: 4 } }; }); }
  stand('snow', t('R03_house:6', 0, 0.0), DOOR_H, 180, (tt) => ({ face: 'surprised', pose: { lean: -6 * pulse(tt, t('R03_house:6', 0, 0.2), t('R03_house:6', 1), 0.3, 0.6), armL: [20, 20], armR: [20, 20] } }));
  walk('snow', t('R03_house:7', 0, 0.3), t('R03_house:7', 1, 0.6), [DOOR_H, [HX, 0, HZ + 0.1], [HX, 0, HZ - 1.0]], { stepLen: 0.26, o: { lean: 24, headPitch: -16, armL: [40, 10], armR: [40, 10] } });
  hide('snow', t('R03_house:7', 1, 0.65));
  const doorOpen = track([[t('R03_house:6', 0, 0.15), 0], [t('R03_house:6', 0, 1.6), 1, 'io2'], [R.R04.tIn + 0.1, 1], [R.R04.tIn + 0.4, 0],
    [t('R10_coffin:1', 0, 1.4), 0], [t('R10_coffin:1', 0, 2.4), 1], [R.R11.tIn, 1], [R.R11.tIn + 0.2, 0]]);

  // ===================================================================================== R04 the table of seven
  const CH2 = chairs[2], AT_T = [CH2[0] + 0.2, 0, CH2[1] + 0.75];
  walk('snow', R.R04.tIn + 0.9, t('R04_table:1', 1, -0.3), [DOOR_I, [IX - 7.6, 0, 1.6], AT_T], { endYaw: 180 });
  stand('snow', t('R04_table:1', 1, -0.25), AT_T, 180, (tt) => ({ face: 'surprised', pose: { headPitch: 14, headYaw: 25 * Math.sin((tt - t('R04_table:2', 0)) * 0.8), lean: 6 } }));
  blk('snow', t('R04_table:4', 0, -0.3), (tt) => ({ p: AT_T, yaw: lerp(180, 20, ease.io(clamp((tt - t('R04_table:4', 0, -0.3)) / 0.6))), face: 'look', pose: { armL: [40, 30], armR: [40, 30], headRoll: 6 } }));
  { const t5 = L('R04_table:5'); const pts = [AT_T, [TX - 1.4, 0, TZ + TD / 2 + 0.55], [TX, 0, TZ + TD / 2 + 0.55], [TX + 1.4, 0, TZ + TD / 2 + 0.55], AT_T];
    blk('snow', t5.t0, (tt) => { const k = clamp((tt - t5.t0) / (t5.t1 - t5.t0 + 0.5)), f = k * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i, e = ease.io(clamp(u / 0.5)), eat = pulse(u, 0.55, 0.98, 0.15, 0.15);
      return { p: mix3(pts[i], pts[i + 1], e), yaw: 180, face: eat > 0.3 ? 'happy' : 'look', pose: { armR: [100 * eat, 20], lean: 10 + 10 * eat, headPitch: 10, step: e > 0 && e < 1 ? Math.sin(u * 12) * 0.6 : 0 } }; }); }
  const SEAT = [CH2[0], 0.0, CH2[1] - 0.05];
  walk('snow', t('R04_table:6', 0, 0.0), t('R04_table:6', 0, 1.2), [AT_T, [CH2[0], 0, CH2[1] + 0.3]], { endYaw: 0 });
  { const t6 = L('R04_table:6'); blk('snow', t6.t0 + 1.2, (tt) => { const sit = ease.back(clamp((tt - t6.t0 - 3.6) / 0.7)); return { p: [lerp(CH2[0], SEAT[0], sit), -0.42 * sit, lerp(CH2[1] + 0.3, SEAT[2] + 0.12, sit)], yaw: 0, face: sit > 0.5 ? 'happy' : 'look', pose: { kneel: 1.0 * sit, armL: [30 * (1 - sit), 30], armR: [30 * (1 - sit), 30], lean: 10 * (1 - sit) } }; }); }
  { const t7 = L('R04_table:7'), t8 = L('R04_table:8'); blk('snow', t7.t0, (tt) => { const nod = tt > t8.t0 ? Math.max(0, Math.sin((tt - t8.t0) * 2.6)) : 0, rub = pulse(tt, t8.t0 - 0.2, t8.t0 + 1.6, 0.3, 0.3); return { p: [SEAT[0], -0.42, SEAT[2] + 0.12], yaw: 0, face: tt > t8.t0 + 1.6 ? 'sleep' : 'sleepy', pose: { kneel: 1, headPitch: 18 * nod, armL: [30 + 90 * rub, 25], armR: [30 + 90 * rub, 25], headRoll: 8 * nod } }; }); }

  // ===================================================================================== R05 the little beds
  const B0 = bedFeet(0), B1 = bedFeet(1), B6 = bedFeet(6);
  walk('snow', R.R05.tIn + 0.3, t('R05_beds:2', 0, 0.2), [[SEAT[0], 0, SEAT[2] + 0.5], [IX - 1.0, 0, 1.6], [beds[0].x, 0, 1.4]], { endYaw: 200 });
  stand('snow', t('R05_beds:2', 0, 0.21), [beds[0].x, 0, 1.4], 200, { face: 'surprised', pose: { headPitch: 10 } });
  const lieOn = (id, t0, t1, from, to, { yaw = 0, face = 'happy', y0 = 0 } = {}) => blk(id, t0, (tt) => { const k = ease.io(clamp((tt - t0) / (t1 - t0))); return { p: mix3(from, to, k), yaw, face, pose: { lie: k, lieY: 0.16 } }; });
  lieOn('snow', t('R05_beds:3', 0, -0.4), t('R05_beds:3', 0, 0.5), [beds[0].x, 0, 1.4], B0, { face: 'happy' });
  blk('snow', t('R05_beds:3', 0, 0.5), (tt) => ({ p: B0, yaw: 0, face: 'happy', pose: { lie: 1, lieY: 0.16, step: 0.4 * Math.sin(tt * 6) } }));
  blk('snow', t('R05_beds:4', 0, -0.4), (tt) => { const k = ease.io(clamp((tt - t('R05_beds:4', 0, -0.4)) / 0.8)); return { p: mix3(B0, B1, k), yaw: 0, face: 'happy', pose: { lie: 1, lieY: 0.16 } }; });
  { const t5 = L('R05_beds:5'); blk('snow', t5.t0, (tt) => { const k = clamp((tt - t5.t0) / (t5.t1 - t5.t0 + 0.6)), f = 1 + k * 5, i = Math.min(5, Math.floor(f)), u = f - i; const p = mix3(bedFeet(i), bedFeet(Math.min(6, i + 1)), ease.io(u)); return { p: [p[0], p[1] + 0.18 * Math.sin(Math.PI * u), p[2]], yaw: 0, face: 'happy', pose: { lie: 1, lieY: 0.16, headRoll: 30 * Math.sin(Math.PI * u * 2) } }; }); }
  stand('snow', t('R05_beds:6', 0, -0.2), B6, 0, (tt) => ({ face: tt > t('R05_beds:6', 1, -0.3) ? 'sleep' : 'sleepy', pose: { lie: 1, lieY: 0.16, kneel: 0.8 } }));

  // ===================================================================================== R06 the dwarfs come home (night)
  const t6 = R.R06; const SLEEP6 = (tt) => ({ p: B6, yaw: 0, face: 'sleep', pose: { lie: 1, lieY: 0.16, kneel: 0.8 } });
  blk('snow', t6.tIn, SLEEP6);
  DW.forEach((id, i) => {
    hide(id, 0);
    const t0 = t('R06_dwarfs:2', 0, -0.4) + i * 0.55, t1 = t('R06_dwarfs:2', 1, 1.0) + i * 0.15;
    walk(id, t0, t1, [[DOOR_I[0] - 0.4, 0, DOOR_I[2]], [IX - 8.2, 0, 1.6], ROW[i]], { endYaw: 0, o: { armR: [50, 10] } });
    // each one notices his own thing: turns to look at it while he asks
    const myLine = `R06_dwarfs:${4 + i}`, ml = L(myLine);
    blk(id, t1, (tt) => { const me = tt >= ml.t0 - 0.3 && tt < ml.t1 + 0.4; return { p: ROW[i], yaw: me ? (i % 2 ? 38 : -38) : 0, face: tt > ml.t1 + 0.4 ? 'surprised' : 'look', pose: { armR: [50, 10], headPitch: me ? 10 : 0, headYaw: me ? (i % 2 ? -20 : 20) : 6 * Math.sin(tt + i), y: me ? 0.05 * Math.abs(Math.sin((tt - ml.t0) * 6)) : 0 } }; });
    // all gather round bed 6 to whisper
    walk(id, t('R06_dwarfs:10', 1, 0.0) + i * 0.08, t('R06_dwarfs:11', 0, -0.2), [ROW[i], ARC6[i]], { endYaw: yawTo(ARC6[i], [beds[6].x, 0, beds[6].z]) * 0.4, o: { armR: [50, 10] } });
    blk(id, t('R06_dwarfs:11', 0, -0.2), (tt) => ({ p: ARC6[i], yaw: lerp(0, yawTo(ARC6[i], [beds[6].x, 0, beds[6].z]), 0.35), face: 'whisper', pose: { armR: [50, 10], armL: [70 * pulse(tt, L('R06_dwarfs:11').segs[i].t1 - 0.9, L('R06_dwarfs:11').segs[i].t1 + 0.2, 0.2, 0.3), 20], lean: 8 } }));
  });

  // ===================================================================================== R07 morning
  const t7 = R.R07;
  blk('snow', t7.tIn, (tt) => { const wake = ease.io(clamp((tt - t('R07_morning:2', 0, 0.8)) / 1.0)), sit = ease.io(clamp((tt - t('R07_morning:3', 0, 2.0)) / 1.2)), stand1 = ease.io(clamp((tt - t('R07_morning:4', 0, -0.6)) / 0.6));
    const p = mix3(B6, [beds[6].x - 0.2, 0, beds[6].z + beds[6].len / 2 + 0.6], stand1);
    return { p, yaw: lerp(0, -20, stand1), face: wake < 0.5 ? 'sleep' : tt < t('R07_morning:4', 0) ? 'surprised' : 'look', pose: { lie: (1 - 0.0 * sit) * (1 - stand1), lieY: 0.16, kneel: 0.8 * (1 - wake), headPitch: -20 * sit * (1 - stand1) } }; });
  const ARC7 = DW.map((_, i) => [beds[6].x - 1.4 - (6 - i) * 1.05, 0, 2.0 + (i % 2) * 0.55]);
  DW.forEach((id, i) => {
    blk(id, t7.tIn, () => ({ p: ARC7[i], yaw: 20 + i * 3, face: 'look', pose: {} }));
    blk(id, t('R07_morning:5', 0, -0.2), (tt) => ({ p: ARC7[i], yaw: 25, face: 'look', pose: { armR: [L('R07_morning:5').segs[i] && tt >= L('R07_morning:5').segs[i].t0 && tt < L('R07_morning:5').segs[i].t1 ? 85 : 10, 10], headYaw: 10 } }));
    const g0 = t('R07_morning:7', 0, 0.2) + (6 - i) * 0.35;
    walk(id, g0, g0 + 4.2, [ARC7[i], [IX - 7.5, 0, 1.6], [DOOR_I[0] - 0.6, 0, DOOR_I[2]]], { o: { armR: [130, 10] } });
    hide(id, g0 + 4.25);
  });
  // ===================================================================================== R08 the big bed
  const t8 = R.R08, HEARTH = [IX - 7.3, 0, -3.2];
  blk('snow', t8.tIn, (tt) => { const k = clamp((tt - t8.tIn - 0.2) / (t('R08_bigbed:1', 1) - t8.tIn)); const p = mix3([IX - 3, 0, 2.6], [IX + 2, 0, 2.6], 0.5 - 0.5 * Math.cos(k * Math.PI * 2)); return { p, yaw: 20, face: 'happy', pose: { armL: [50, 10], armR: [40, 10], lean: 10 + 5 * Math.sin(tt * 6), step: 0.3 * Math.sin(tt * 6) } }; });
  walk('snow', t('R08_bigbed:2', 0, -0.3), t('R08_bigbed:2', 0, 1.8), [[IX - 1, 0, 2.6], [HEARTH[0] + 1.0, 0, HEARTH[2] + 1.4]], { endYaw: 210 });
  blk('snow', t('R08_bigbed:2', 0, 1.8), (tt) => ({ p: [HEARTH[0] + 1.0, 0, HEARTH[2] + 1.4], yaw: 205, face: 'happy', pose: { armR: [70, 20 + 15 * Math.sin(tt * 5)], lean: 8 } }));
  walk('snow', t('R08_bigbed:3', 0, 0.2), t('R08_bigbed:3', 1, 0.3), [[HEARTH[0] + 1.0, 0, HEARTH[2] + 1.4], [IX + 1.4, 0, 2.2]], { endYaw: -10 });
  const ROW8 = DW.map((_, i) => [IX - 7.0 + i * 1.3, 0, 2.6 + (i % 2) * 0.5]);
  DW.forEach((id, i) => {
    walk(id, t('R08_bigbed:3', 0, -0.3) + i * 0.3, t('R08_bigbed:3', 1, 0.2) + i * 0.1, [[DOOR_I[0] - 0.6, 0, DOOR_I[2]], [IX - 8.4, 0, 1.6], ROW8[i]], { endYaw: 15 });
    blk(id, t('R08_bigbed:4', 0, -0.2), (tt) => ({ p: ROW8[i], yaw: 15, face: 'happy', pose: { armR: [L('R08_bigbed:4').segs[i] && tt >= L('R08_bigbed:4').segs[i].t0 && tt < L('R08_bigbed:4').segs[i].t1 ? 120 : 20, 10] } }));
    const hb = L('R08_bigbed:4').t1 + 1.25, BB = [IX + 3.6 + (i % 4) * 0.9, 0, 4.6 + Math.floor(i / 4) * 0.7];
    walk(id, L('R08_bigbed:4').t1 + 0.05, hb, [ROW8[i], BB], { endYaw: 180, run: true });
    blk(id, hb, (tt) => { const ham = Math.max(0, Math.sin((tt - hb) * 10 + i)); return { p: BB, yaw: 180, face: 'happy', pose: { armR: [60 + 70 * ham, 10], lean: 14 } }; });
    blk(id, t('R08_bigbed:6', 0, 0.8), () => ({ p: [BB[0] - 0.4 + (i % 2) * 0.8, 0, BB[2] + 1.0], yaw: -10, face: 'cheer', pose: { armL: [140, 10], armR: [140, 10] } }));
    // night: each in his own bed
    const bf = bedFeet(i, 0.1);
    blk(id, t('R08_bigbed:9', 0, -0.3), (tt) => ({ p: bf, yaw: 0, face: 'sleep', pose: { lie: 1, lieY: 0.14 } }));
  });
  blk('snow', t('R08_bigbed:6', 0, 0.8), () => ({ p: [IX + 1.6, 0, 5.4], yaw: 20, face: 'surprised', pose: { armL: [60, 20], armR: [60, 20] } }));
  blk('snow', t('R08_bigbed:7', 0, -0.2), (tt) => ({ p: [IX + 1.6, 0.05 * Math.abs(Math.sin(tt * 7)), 5.4], yaw: -14, face: 'happy', pose: { armL: [140, 10], armR: [140, 10] } }));
  blk('snow', t('R08_bigbed:9', 0, -0.3), () => ({ p: [room.bigbed?.x ?? IX + 5, 0.62, (room.bigbed?.z ?? 2.6) + 1.0], yaw: 0, face: 'sleep', pose: { lie: 1, lieY: 0.16 } }));

  // ===================================================================================== R09 the apple
  const t9 = R.R09;
  stand('queen', t9.tIn, Q0, -50, { face: 'sly', pose: { headYaw: -18 } });
  blk('queen', t('R09_apple:4', 0, 0), (tt) => ({ p: Q0, yaw: -20, face: 'angry', pose: { shake: [0.012 * Math.sin(tt * 45), 0], armL: [30, 10], armR: [30, 10] } }));
  { const tS = t('R09_apple:5', 0, 0.6); blk('queen', tS, (tt) => ({ p: Q0, yaw: -20 + 720 * ease.in(clamp((tt - tS) / 0.9)), face: 'sly', pose: {} })); hide('queen', tS + 0.9);
    stand('granny', 0, [0, -50, 0], 0, { hide: true });
    blk('granny', tS + 0.9, (tt) => ({ p: Q0, yaw: -20 + 720 - 360 * ease.out(clamp((tt - tS - 0.9) / 0.9)), face: 'sly', pose: { lean: 16 } }));
    walk('granny', t('R09_apple:5', 1, -0.6), t('R09_apple:5', 1, 1.0), [Q0, DOOR_C], { o: { lean: 16 } }); }
  const GR_W = [WIN_R[0] + 1.35, 0, WIN_R[2] + 0.75];
  walk('granny', t('R09_apple:6', 0, -0.4), t('R09_apple:6', 0, 2.6), [[HX + 7.5, 0, 2.6], [HX + 5.0, 0, 1.2], GR_W], { endYaw: -62, o: { lean: 16, headPitch: -10 } });
  blk('granny', t('R09_apple:6', 0, 2.65), (tt) => { const give = pulse(tt, t('R09_apple:12', 0, -0.3), t('R09_apple:12', 1, 0.2), 0.5, 0.4), show = pulse(tt, t('R09_apple:9', 0, 0), t('R09_apple:11', 1, 0), 0.5, 0.5);
    return { p: GR_W, yaw: -62, face: 'sly', pose: { lean: 14, armR: [50 + 40 * Math.max(show, give), 10], headYaw: 18, headPitch: -8 } }; });
  walk('granny', t('R09_apple:14', 0.5), t('R09_apple:14', 1, 1.0), [GR_W, [HX + 6, 0, 1.8], [HX + 12, 0, 1.5]], { o: { lean: 16 } });
  hide('granny', t('R09_apple:14', 1, 1.05));
  // snow inside, at the window
  stand('snow', t9.tIn, INSIDE_R, 0, { hide: true });
  blk('snow', t('R09_apple:6', 0, 0.8), (tt) => { const take = ease.io(clamp((tt - t('R09_apple:12', 0, 0.3)) / 0.8)), bite = pulse(tt, t('R09_apple:13', 0, 0.5), t('R09_apple:13', 0, 2.2), 0.3, 0.4), drowse = ease.io(clamp((tt - t('R09_apple:13', 0, 2.6)) / 1.6));
    return { p: INSIDE_R, yaw: 0, face: drowse > 0.3 ? 'sleep' : tt > t('R09_apple:12', 0) ? 'look' : tt > t('R09_apple:8', 1) ? 'worried' : 'look', pose: { armR: [70 * take + 40 * bite, 10], headPitch: 10 * drowse, headRoll: 18 * drowse, lean: -4 * drowse } }; });
  blk('snow', t('R09_apple:14', 0, 0.0), (tt) => { const fall = ease.in(clamp((tt - t('R09_apple:14', 0, 0)) / 0.8)); return { p: [INSIDE_R[0], -1.3 * fall, INSIDE_R[2] - 0.3 * fall], yaw: 0, face: 'sleep', pose: { lean: -30 * fall } }; });
  hide('snow', t('R09_apple:14', 0, 0.85));

  // ===================================================================================== R10 the glass coffin
  const t10 = R.R10;
  const toLie = (tt) => ({ p: [LIE_I[0], 0.0, LIE_I[2]], yaw: -90, face: 'sleep', pose: { lie: 1, lieY: 0.12 } });
  blk('snow', t('R10_coffin:2', 0, -1.2), toLie);
  DW.forEach((id, i) => {
    const a0 = t10.tIn + 0.4 + i * 0.35, PATH = [[HX + 11 + i * 0.6, 0, 2.0], [HX + 4, 0, 1.6], [HX + 0.4 + (i - 3) * 0.55, 0, HZ + 2.2 + (i % 2) * 0.4]];
    walk(id, a0, t('R10_coffin:1', 1, 0.4) + i * 0.1, PATH, { endYaw: 180, face: 'surprised', o: { armR: [130, 10] } });
    // inside: round her
    const RING = [LIE_I[0] - 1.7 + i * 0.85, 0, LIE_I[2] - 1.15 - Math.abs(i - 3) * 0.12];
    stand(id, t('R10_coffin:2', 0, -1.2), RING, -(i - 3) * 9, (tt) => { const seg = L('R10_coffin:3').segs[i], me = seg && tt >= seg.t0 && tt < seg.t1, cry = tt > t('R10_coffin:4', 0); return { face: cry ? 'cry' : 'worried', pose: { lean: 18, headPitch: 14, armR: [me ? 60 : 30, 10], armL: [cry ? 100 : 20, 10], kneel: 0.4 } }; });
    // the hill: round the coffin
    stand(id, t('R10_coffin:4', 1, 0.9), ARC_H[i], -(i - 3) * 7, (tt) => ({ face: tt < t('R10_coffin:8', 0) ? 'sad' : 'surprised', pose: { headPitch: 12, lean: 6 } }));
  });
  blk('snow', t('R10_coffin:4', 1, 0.9), () => ({ p: COF_FEET, yaw: 90, face: 'sleep', pose: { lie: 1, lieY: 0.1 } }));
  walk('prince', t('R10_coffin:8', 0, 0.2), t('R10_coffin:8', 1, -0.4), [[GX + 9, 0, 2.6], [GX + 5.5, 0, 1.6], PR_H], { endYaw: -60 });
  stand('prince', t('R10_coffin:8', 1, -0.35), PR_H, -60, { face: 'look', pose: { armR: [30, 10], headPitch: 8 } });
  const tBump = t('R10_coffin:10', 0, 2.4);
  blk('snow', tBump, (tt) => ({ p: [COF_FEET[0], COF_FEET[1] + 0.08 * Math.max(0, quiver(tt, tBump, 1, 5, 6)), COF_FEET[2]], yaw: 90, face: 'sleep', pose: { lie: 1, lieY: 0.1 } }));
  // ===================================================================================== R11 she wakes
  const t11 = R.R11;
  blk('snow', t11.tIn, (tt) => { const wake = tt > t('R11_awake:3', 0, -0.3), sit = ease.io(clamp((tt - t('R11_awake:3', 0, -0.4)) / 1.0)), up = ease.io(clamp((tt - t('R11_awake:5', 1, 0.3)) / 1.0));
    const p = mix3(COF_FEET, [GX + 3.5, 0, GZ + 2.0], up);
    return { p, yaw: lerp(90, 0, up), face: wake ? 'happy' : 'sleep', pose: { lie: (1 - 0.45 * sit) * (1 - up), lieY: 0.1, armL: [20 * Math.sin(tt * 9) * pulse(tt, t('R11_awake:2', 0), t('R11_awake:2', 1), 0.2, 0.2), 10] } }; });
  DW.forEach((id, i) => {
    blk(id, t11.tIn, (tt) => { const seg = L('R11_awake:6').segs[i], me = seg && tt >= seg.t0 && tt < seg.t1, joy = tt > t('R11_awake:3', 0), hop7 = tt > t('R11_awake:7', 0) && tt < t('R11_awake:7', 1, 0.5);
      const hy = hop7 ? 0.35 * Math.abs(Math.sin((tt + i * 0.21) * 5.5)) : me ? 0.2 * Math.abs(Math.sin((tt - seg.t0) * 6)) : 0, clap = hop7 ? Math.abs(Math.sin((tt + i * 0.3) * 9)) : 0;
      return { p: [ARC_H[i][0], hy, ARC_H[i][2]], yaw: -(i - 3) * 7, face: joy ? (me || hop7 ? 'cheer' : 'happy') : 'surprised', pose: { armL: [me ? 150 : hop7 ? 70 + 20 * clap : 20, 10 + 30 * clap], armR: [me ? 150 : hop7 ? 70 + 20 * clap : 20, 10 + 30 * clap], headPitch: joy ? -6 : 10 } }; });
  });
  stand('prince', t11.tIn, PR_H, -60, (tt) => ({ face: tt > t('R11_awake:3', 0) ? 'happy' : 'look', pose: { armR: [tt > t('R11_awake:5', 0, -0.2) && tt < t('R11_awake:5', 1, 0.3) ? 60 : 20, 20], headPitch: 6 } }));
  for (const id of Object.keys(B)) B[id].sort((a, b) => a[0] - b[0]);

  // ---- the sets, the light ------------------------------------------------------------------------------------------------
  const RISE = { castle: 0.3, forest: R.R02.tIn + 0.3, room: R.R04.tIn + 0.3, bigbed: t('R08_bigbed:6', 0, 0.6), coffin: t('R10_coffin:5', 0, 0.2) };
  stage.wave('castle', RISE.castle, true);
  stage.wave('forest', RISE.forest, true, { spread: 0.6 });
  stage.wave('room', RISE.room, true);
  stage.wave('bigbed', RISE.bigbed, true, { spread: 0.5 });
  stage.wave('coffin', RISE.coffin, true);
  const showSets = (tt) => { for (const [name, t0] of Object.entries(RISE)) { const vis = tt >= t0 - 0.05; for (const h of stage.sets[name]) if (h.group.visible !== vis) h.group.visible = vis; } };
  const caseUp = track([[t('R10_coffin:5', 0, 0.2), 0], [t('R10_coffin:5', 0, 1.6), 1]]);
  const lidOpen = track([[t('R11_awake:1', 0, 0.5), 0], [t('R11_awake:1', 0, 2.8), 1, 'io2']]);
  // mood: [a, b, k] (H.mixMood): dusk at the little house, night when the dwarfs come home, day in the morning
  const MOOD = [
    [R.R03.tIn, 'day', 'dusk', 0], [t('R03_house:1', 0, 1.0), 'day', 'dusk', 0.55], [R.R04.tIn + 0.5, 'day', 'dusk', 0.55], [t('R05_beds:7', 0), 'day', 'night', 0.0], [t('R05_beds:9', 0), 'day', 'night', 0.5],
    [R.R07.tIn + 1.5, 'day', 'night', 0.5], [t('R07_morning:1', 0, 1.0), 'day', 'night', 0.0], [t('R08_bigbed:8', 0), 'day', 'night', 0.0], [t('R08_bigbed:9', 0, 0.8), 'day', 'night', 0.5],
    [R.R09.tIn + 0.2, 'day', 'night', 0.0], [R.R10.tIn + 0.2, 'day', 'dusk', 0.0], [t('R10_coffin:1', 0, 1.0), 'day', 'dusk', 0.5], [t('R10_coffin:4', 1, 0.6), 'day', 'dusk', 0.5], [t('R10_coffin:5', 0, 1.0), 'day', 'dusk', 0.0],
  ];
  let moodNow = '';
  const applyMood = (tt) => {
    let i = 0; while (i < MOOD.length - 1 && MOOD[i + 1][0] <= tt) i++;
    const a = MOOD[i], b = MOOD[Math.min(MOOD.length - 1, i + 1)];
    let mood = a[2], k = a[3];
    if (b !== a && tt < b[0] && tt > a[0]) { const u = ease.io(clamp((tt - a[0]) / Math.min(2.5, b[0] - a[0]))); if (b[2] === a[2]) k = lerp(a[3], b[3], u); else if (a[3] > 0.001 && b[3] < 0.001) k = a[3] * (1 - u); else { mood = b[2]; k = b[3] * u; } }
    if (tt < MOOD[0][0]) k = 0;
    const key = `${mood}:${k.toFixed(2)}`; if (key === moodNow) return; moodNow = key;
    try { H.mixMood('day', mood, k); } catch (e) { /* before start */ }
  };

  // ---- one moment ----------------------------------------------------------------------------------------------------------
  const idle = (id) => { let h = 0; for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997; return h / 997 * 6.28; };
  const update = (tt) => {
    const all = D.speakingAll ? D.speakingAll(tt) : [D.speaking(tt)].filter(Boolean), by = {};
    for (const q of all) by[q.who] = q;
    for (const [id, m] of Object.entries(actors)) {
      const s = evalA(id, tt);
      m.group.visible = !s.hide;
      if (s.hide) continue;
      m.group.position.set(s.p[0], s.p[1] || 0, s.p[2]); m.group.rotation.y = rad(s.yaw || 0);
      const sp = by[id], me = !!sp, pose = { ...(s.pose || {}) };
      const lieing = (pose.lie ?? 0) > 0.5;
      if (!lieing) { pose.lean = (pose.lean ?? 0) + 0.8 * Math.sin(tt * 1.6 + idle(id)); pose.headRoll = (pose.headRoll ?? 0) + 1.5 * Math.sin(tt * 0.7 + idle(id)); }
      if (me) pose.headPitch = (pose.headPitch ?? 0) - 3 * sp.level;
      m.setFace(me && !s.lockFace ? (FACE_O[sp.seg.line.id] || EMO(id, sp.seg)) : (s.face || 'look'), me ? sp.open : false);
      m.pose(pose);
    }
    // the mirror's face
    const mm = by.mirror; mirror.setFace('look', mm ? mm.open : false);
    // the door, the glass case
    if (house.doorPivot) house.doorPivot.rotation.y = -1.7 * doorOpen(tt);
    if (coffin.case) { const c = caseUp(tt); coffin.case.visible = c > 0.02; coffin.case.scale.set(1, Math.max(0.02, c), 1); coffin.lid.rotation.x = -1.9 * lidOpen(tt); }
    // props in hands
    props.apple.visible = tt > t('R09_apple:6', 0) && tt < t('R09_apple:14', 0, 0.6);
    props.basket.visible = tt > t('R09_apple:5', 0, 1.5) && tt < END;
    props.broom.visible = tt > R.R08.tIn && tt < t('R08_bigbed:2', 0, 0.6);
    for (const l of props.lanterns) l.visible = tt > R.R06.tIn && tt < R.R07.tIn;
    for (const p of props.picks) p.visible = tt > t('R07_morning:7', 0, 0.0) && tt < R.R08.tIn + 0.5;
    applyMood(tt); showSets(tt);
  };
  // the apple: in the granny's hand until snow takes it
  const appleGrab = t('R09_apple:12', 0, 0.9);
  const placeApple = (tt) => {
    const a = props.apple;
    const holder = tt < appleGrab ? granny : snow;
    if (a.parent !== holder.arms[1]) holder.hold(a, 1, { z: 0.06 });
  };

  // ---- the lens -------------------------------------------------------------------------------------------------------------
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const shots = [];
  const shot = (tt, o) => shots.push({ t: tt, move: 1.8, drift: { dist: -0.06, yaw: 0.12 }, ...o });
  const DIST = { snow: 6.4, queen: 6.6, granny: 6.2, hunter: 6.8, prince: 6.8 }; DW.forEach((id) => { DIST[id] = 5.0; });
  const speakerShot = (seg, o = {}) => { const st = evalA(seg.who, (seg.t0 + seg.t1) / 2), lying = (st.pose?.lie ?? 0) > 0.3; if (lying) o = { pitch: 36, dist: 5.6, yaw: 8, ...o }; return shot(seg.t0 - 0.85, { name: `${seg.who}: ${seg.text.slice(0, 12)}`, move: 0.85, at: smoothHead(seg.who, 0.4), focus: smoothHead(seg.who, 0.2), yaw: o.yaw ?? 6, pitch: o.pitch ?? 12, dist: o.dist ?? DIST[seg.who], band: o.band ?? 0.42, drift: { dist: -0.04, yaw: 0.1 } }); };
  const wide = (tt, at0, o = {}) => shot(tt, { name: o.name || 'wide', at: at0, yaw: o.yaw ?? 0, pitch: o.pitch ?? 24, dist: o.dist ?? 22, band: o.band ?? 0.34, move: o.move ?? 2.4, drift: o.drift || { dist: -0.12, yaw: 0.1 }, focus: o.focus });
  const on = (tt, id, o = {}) => shot(tt, { name: o.name || `on ${id}`, at: o.at || smoothHead(id, 0.6), focus: o.focus || smoothHead(id, 0.3), yaw: o.yaw ?? 6, pitch: o.pitch ?? 14, dist: o.dist ?? (DIST[id] + 2.5), band: o.band ?? 0.42, move: o.move ?? 1.6, drift: o.drift });
  const SKIP = new Set(['R06_dwarfs:11', 'R07_morning:5', 'R08_bigbed:4', 'R10_coffin:3', 'R11_awake:6']);   // chorus lines: a group shot
  // R01
  wide(0, [CX, 2.4, CZW + 2.5], { name: 'wide: the queen\'s room rises', dist: 30, pitch: 26, move: 0, drift: { dist: -0.2, yaw: 0.1 } });
  on(t('R01_mirror:1', 0, 0.5), 'snow', { name: 'snow by the window', dist: 9, yaw: -6 });
  wide(t('R01_mirror:3', 0, -0.3), [CX - 2.2, 2.2, CZW + 2.2], { name: 'the queen and the mirror', dist: 13, pitch: 14, yaw: 10, band: 0.5 });
  shot(t('R01_mirror:4', 0, 0), { name: 'the mirror', at: up(MIRROR_FACE, -0.3, 0.8, 0.5), focus: MIRROR_FACE, yaw: 8, pitch: 8, dist: 7.6, band: 0.5 });
  shot(t('R01_mirror:6', 0, -0.9), { name: 'the mirror speaks', move: 0.9, at: up(MIRROR_FACE, -0.2, 0.4, 0.3), focus: MIRROR_FACE, yaw: 4, pitch: 6, dist: 5.8, band: 0.46 });
  on(t('R01_mirror:7', 0, 0), 'queen', { name: 'the queen, jealous', dist: 7.4, yaw: -10 });
  wide(t('R01_mirror:8', 0, -0.2), [CX - 1.6, 1.8, CZW + 3.0], { name: 'stamping', dist: 11, pitch: 14, yaw: -6, band: 0.46 });
  wide(t('R01_mirror:11', 0, -0.2), [CX + 4.6, 1.8, -1.0], { name: 'the hunter takes her hand', dist: 13, pitch: 14, yaw: 8, band: 0.46 });
  // R02
  wide(R.R02.tIn + 0.2, [-15, 2.4, 3.0], { name: 'wide: the deep woods rise', dist: 24, pitch: 22, yaw: 4 });
  shot(t('R02_forest:1', 0, 0.2), { name: 'into the woods', at: (tt) => mix3(headOf('snow', tt), headOf('hunter', tt), 0.5), yaw: 6, pitch: 14, dist: 12, band: 0.46, move: 2.2 });
  wide(t('R02_forest:2', 0, 0), [-14.5, 3.4, 2.6], { name: 'spiky branches', dist: 15, pitch: 8, yaw: -8, band: 0.4 });
  on(t('R02_forest:3', 0, -0.3), 'hunter', { name: 'his hands tremble', dist: 7.6, yaw: -14 });
  on(t('R02_forest:6', 0, 0.2), 'snow', { name: 'she runs', dist: 11, yaw: 4, pitch: 16, move: 1.4, at: smoothHead('snow', 1.0) });
  shot(t('R02_forest:7', 0, 0.0), { name: 'the bramble, the owl', at: [-10.8, 2.2, 5.2], focus: [-10.6, 1.3, 6.2], yaw: 6, pitch: 12, dist: 9.5, band: 0.5 });
  shot(t('R02_forest:7', 0.55), { name: 'the owl hoots', at: [-12.9, 3.9, -0.6], focus: [-13.1, 4.4, -0.85], yaw: 8, pitch: 6, dist: 7.5, band: 0.5, move: 1.3 });
  // R03
  wide(R.R03.tIn + 0.2, [HX - 1, 2.6, 0.2], { name: 'wide: the little house at dusk', dist: 21, pitch: 18, yaw: -6 });
  shot(t('R03_house:2', 0, -0.2), { name: 'little chimney, little window, little door', at: [HX, 2.2, HZ + 0.5], yaw: 4, pitch: 10, dist: 13, band: 0.5 });
  on(t('R03_house:3', 0, 0.6), 'snow', { name: 'peeking in', dist: 7, yaw: 14, pitch: 10 });
  on(t('R03_house:5', 0, -0.2), 'snow', { name: 'knock knock', dist: 8, yaw: 10, pitch: 10 });
  shot(t('R03_house:6', 0, 0.0), { name: 'the door creaks open', at: [HX - 0.2, 1.4, HZ + 0.8], focus: [HX, 1.2, HZ + 0.2], yaw: 2, pitch: 10, dist: 8.5, band: 0.5 });
  // R04
  wide(R.R04.tIn + 0.2, [IX - 3.5, 1.6, 0.4], { name: 'wide: inside the little house', dist: 18, pitch: 22, yaw: -4 });
  shot(t('R04_table:2', 0, -0.3), { name: 'seven plates, seven cups', at: [TX, 0.9, TZ + 0.3], focus: [TX, 0.7, TZ], yaw: 0, pitch: 34, dist: 8.5, band: 0.5 });
  on(t('R04_table:5', 0, 0), 'snow', { name: 'a bite from each', dist: 8.6, pitch: 18 });
  on(t('R04_table:8', 0, 0), 'snow', { name: 'nodding off', dist: 6.6, pitch: 14 });
  // R05
  wide(R.R05.tIn + 0.2, [IX + 3.8, 1.2, 0.2], { name: 'the room with the little beds', dist: 16, pitch: 24, yaw: 4 });
  on(t('R05_beds:5', 0, 0), 'snow', { name: 'rolling from bed to bed', dist: 9, pitch: 30, yaw: 4 });
  on(t('R05_beds:7', 0, 0), 'snow', { name: 'cosy', dist: 6.2, pitch: 40, yaw: 6, band: 0.5 });
  wide(t('R05_beds:9', 0, 0), [IX + 2, 2.2, -1.5], { name: 'stars at the window', dist: 15, pitch: 16, yaw: -6 });
  // R06
  wide(R.R06.tIn + 0.2, [IX - 2, 1.4, 0.8], { name: 'night: the room', dist: 17, pitch: 20 });
  wide(t('R06_dwarfs:2', 0, 0), [IX - 6.5, 1.2, 1.6], { name: 'lanterns swinging, in they come', dist: 13, pitch: 16, yaw: -8, band: 0.5 });
  wide(t('R06_dwarfs:3', 0, 0), [IX - 1.6, 1.2, 2.4], { name: 'seven in a row', dist: 15, pitch: 14, band: 0.55 });
  shot(t('R06_dwarfs:11', 0, -1.7), { name: 'round the bed: whispers', at: [beds[6].x - 2.4, 1.1, beds[6].z + 1.6], focus: [beds[6].x - 2.4, 1.0, beds[6].z + 2.0], yaw: 0, pitch: 18, dist: 13.2, band: 0.66, move: 1.4 });
  // R07
  wide(R.R07.tIn + 0.2, [beds[6].x - 1.5, 1.2, 0.6], { name: 'morning light', dist: 13, pitch: 22 });
  on(t('R07_morning:2', 0, 0.2), 'snow', { name: 'she wakes', dist: 6.8, pitch: 34 });
  shot(t('R07_morning:5', 0, -1.0), { name: 'the dwarfs: never open the door', at: [beds[6].x - 4.5, 1.0, 2.2], focus: [beds[6].x - 4.5, 0.9, 2.3], yaw: 0, pitch: 14, dist: 14.6, band: 0.68, move: 0.95 });
  wide(t('R07_morning:7', 0, 0), [IX - 4.5, 1.2, 1.4], { name: 'off to work', dist: 15, pitch: 16, yaw: -10 });
  // R08
  on(R.R08.tIn + 0.2, 'snow', { name: 'sweeping', dist: 10, pitch: 18 });
  wide(t('R08_bigbed:2', 0, 0.4), [HEARTH[0] + 0.8, 1.4, HEARTH[2] + 1.2], { name: 'soup on the hearth', dist: 8, pitch: 14, yaw: -6, band: 0.5 });
  wide(t('R08_bigbed:3', 0, 0), [IX - 3.0, 1.2, 2.4], { name: 'they come home', dist: 14, pitch: 16 });
  shot(t('R08_bigbed:4', 0, -1.8), { name: 'let us make a big bed', at: [IX - 3.1, 0.9, 2.8], focus: [IX - 3.1, 0.9, 2.85], yaw: 0, pitch: 12, dist: 14.8, band: 0.7, move: 1.4 });
  wide(t('R08_bigbed:5', 0, -0.6), [IX + 5, 1.0, 4.2], { name: 'tap tap, bang bang', dist: 10, pitch: 22, band: 0.55 });
  wide(t('R08_bigbed:9', 0, -0.2), [IX + 3.5, 1.0, 1.4], { name: 'all asleep', dist: 15, pitch: 30, band: 0.5 });
  // R09
  wide(R.R09.tIn + 0.2, [CX - 2.2, 2.2, CZW + 2.4], { name: 'again the queen and the mirror', dist: 13, pitch: 14, yaw: 10, band: 0.5 });
  shot(t('R09_apple:3', 0, -0.9), { name: 'the mirror tells', move: 0.9, at: up(MIRROR_FACE, -0.2, 0.4, 0.3), focus: MIRROR_FACE, yaw: 4, pitch: 6, dist: 5.8, band: 0.46 });
  on(t('R09_apple:4', 0, 0), 'queen', { name: 'trembling with rage', dist: 7.6 });
  wide(t('R09_apple:5', 0, 0), [CX - 1, 1.5, CZW + 3.3], { name: 'the queen becomes a granny', dist: 9, pitch: 12, band: 0.5 });
  wide(t('R09_apple:6', 0, -0.4), [HX + 2.6, 1.6, HZ + 1.0], { name: 'at the cottage window', dist: 13, pitch: 12, yaw: 14 });
  shot(t('R09_apple:10', 0, 0), { name: 'the apple', at: (tt) => { const p = props.apple.getWorldPosition(new THREE.Vector3()); return [p.x, p.y, p.z]; }, yaw: 20, pitch: 10, dist: 4.6, band: 0.5, move: 1.6 });
  shot(t('R09_apple:12', 0, -0.4), { name: 'through the window', at: [WIN_R[0] + 0.4, 1.5, WIN_R[2]], focus: [WIN_R[0], 1.4, HZ - 0.6], yaw: 10, pitch: 8, dist: 7.4, band: 0.55 });
  wide(t('R09_apple:14', 0, 0.4), [HX + 3, 1.6, HZ + 1.6], { name: 'she falls; the granny goes', dist: 14, pitch: 14, yaw: 10 });
  // R10
  wide(R.R10.tIn + 0.2, [HX + 2, 1.6, 0.8], { name: 'evening: the dwarfs come home', dist: 16, pitch: 16, yaw: 8 });
  shot(t('R10_coffin:2', 0, -1.0), { name: 'she lies under the window', at: [LIE_I[0] + 0.9, 0.8, LIE_I[2] - 0.6], focus: [LIE_I[0] + 0.9, 0.8, LIE_I[2] - 0.9], yaw: 0, pitch: 20, dist: 10.5, band: 0.62, move: 1.4 });
  wide(t('R10_coffin:5', 0, -0.4), [GX, 1.2, GZ + 0.8], { name: 'the glass coffin on the hill', dist: 15, pitch: 18 });
  shot(t('R10_coffin:7', 0, 0), { name: 'it shines; birds come', at: [GX, 0.9, coffin.at[2] + 0.2], yaw: 6, pitch: 26, dist: 7.5, band: 0.55 });
  wide(t('R10_coffin:8', 0, 0), [GX + 1.6, 1.4, GZ + 1.4], { name: 'a prince passes by', dist: 15, pitch: 14, yaw: 10 });
  shot(tBump - 0.6, { name: 'clunk!', at: [GX, 0.9, coffin.at[2] + 0.4], yaw: 4, pitch: 22, dist: 8, band: 0.55, move: 0.8 });
  // R11
  wide(R.R11.tIn + 0.2, [GX, 1.0, GZ + 1.2], { name: 'the lid opens', dist: 13, pitch: 20 });
  on(t('R11_awake:2', 0, 0), 'snow', { name: 'her fingers move', dist: 6, pitch: 30 });
  shot(t('R11_awake:6', 0, -1.0), { name: 'hurrah!', at: [GX, 1.0, coffin.at[2] - 1.0], focus: [GX, 0.95, coffin.at[2] - 1.1], yaw: 0, pitch: 12, dist: 11.5, band: 0.66, move: 0.95 });
  wide(t('R11_awake:7', 0, 0), [GX - 0.5, 1.2, GZ + 1.4], { name: 'hopping and clapping', dist: 15, pitch: 16 });
  wide(t('R11_awake:8', 0, 0), [GX - 2, 2.6, GZ - 1], { name: 'the end: wide', dist: 30, pitch: 26, drift: { dist: 0.2, yaw: -0.1 } });
  // a medium on every character seg that is not a chorus line
  const SHOT_O = { 'R08_bigbed:7': { yaw: -24, dist: 8.6, band: 0.56 }, 'R08_bigbed:8': { yaw: -24, dist: 8.6, band: 0.56 } };
  for (const g of tl.segs) if (g.who !== 'nar' && g.who !== 'mirror' && !SKIP.has(g.line.id) && !g.line.together) speakerShot(g, SHOT_O[g.line.id]);
  shots.sort((a, b) => a.t - b.t);

  // ---- the sound ------------------------------------------------------------------------------------------------------------
  D.loop('music.home', 0.4, R.R01.tOut - 1.0, { gain_db: -6 });
  D.loop('music.wolf', t('R01_mirror:7', 0, -0.5), R.R02.tOut - 0.5, { gain_db: -8 });
  D.loop('amb.breeze', R.R02.tIn, R.R03.tOut, { gain_db: -6 });
  D.loop('music.home', R.R03.tIn + 1.0, R.R05.tOut, { gain_db: -9 });
  D.loop('music.build', R.R06.tIn + 1.0, R.R08.tOut - 1.0, { gain_db: -9 });
  D.loop('music.wolf', R.R09.tIn + 0.5, R.R09.tOut, { gain_db: -9 });
  D.loop('amb.birds_day', R.R10.tIn, END - 0.5, { gain_db: -9 });
  D.loop('music.home', R.R11.tIn + 0.5, END - 0.5, { gain_db: -6 });
  const flaps = (tt, n, id = 'paper.flap_up', gdb = -4) => { for (let k = 0; k < n; k++) D.sound(id, tt + 0.18 + k * 0.5, { gain_db: gdb - k * 2.5 }); };
  flaps(0.3, 4); flaps(R.R02.tIn + 0.3, 4); flaps(R.R04.tIn + 0.3, 4); flaps(t('R08_bigbed:6', 0, 0.6), 2, 'paper.flap_up', -2); flaps(t('R10_coffin:5', 0, 0.2), 2);
  for (let k = 0; k < 4; k++) D.sound('paper.pat', t('R01_mirror:8', 0, 0.3) + k * 0.6, { gain_db: -2 });
  for (let k = 0; k < 8; k++) D.sound('foot.pig.grass', t('R02_forest:6', 0, 0.2) + k * 0.4, { gain_db: -6 - k });
  D.sound('tn.rustle', t('R02_forest:7', 0, 0.4), { gain_db: -2 }); D.sound('sm.paper_rustle', t('R02_forest:7', 0, 1.0), { gain_db: -4 });
  D.sound('wg.tiptoe', t('R03_house:3', 0, 1.2), { gain_db: -4 });
  D.sound('paper.pat', t('R03_house:5', 0, 1.2), { gain_db: 3 }); D.sound('paper.pat', t('R03_house:5', 0, 1.65), { gain_db: 3 });
  D.sound('tn.squeak', t('R03_house:6', 0, 0.2), { gain_db: -2, rate: 0.7 });
  D.sound('wg.tiptoe', t('R03_house:7', 0, 0.3), { gain_db: -4 });
  D.sound('paper.pat', t('R04_table:6', 0, 3.7), { gain_db: 0 });
  D.sound('wc.boing', t('R05_beds:5', 0, 0.4), { gain_db: -10 }); D.sound('paper.pat', t('R05_beds:5', 0, 1.6), { gain_db: -4 }); D.sound('paper.pat', t('R05_beds:5', 0, 3.0), { gain_db: -4 });
  for (let k = 0; k < 10; k++) D.sound('foot.pig.grass', t('R06_dwarfs:2', 0, 0.2) + k * 0.45, { gain_db: -6 });
  for (let k = 0; k < 8; k++) D.sound('foot.pig.grass', t('R07_morning:7', 0, 0.4) + k * 0.45, { gain_db: -6 - k * 0.5 });
  for (let k = 0; k < 6; k++) D.sound('build.brick', t('R08_bigbed:5', 0, 0.1) + k * 0.33, { gain_db: -4 });
  D.sound('ui.pop', t('R08_bigbed:6', 0, 1.6), { gain_db: -2 });
  D.sound('wg.snore', t('R08_bigbed:9', 0, 0.6), { gain_db: -8 }); D.sound('wg.snore', t('R08_bigbed:9', 0, 3.2), { gain_db: -10 });
  D.sound('sm.paper_rustle', t('R09_apple:5', 0, 0.8), { gain_db: 0 });
  D.sound('wg.pop', t('R09_apple:13', 0, 0.9), { gain_db: -6 }); D.sound('wolf.flop', t('R09_apple:14', 0, 0.6), { gain_db: -6 });
  D.sound('house.brick_hold', tBump, { gain_db: -2 });
  D.sound('spk.bird_finch', t('R10_coffin:7', 0, 1.6), { gain_db: -4 }); D.sound('spk.bird_robin', t('R10_coffin:7', 0, 3.4), { gain_db: -5 });
  D.sound('sm.paper_rustle', t('R11_awake:1', 0, 0.6), { gain_db: -2 });
  for (let k = 0; k < 10; k++) D.sound('paper.pat', t('R11_awake:7', 0, 0.3) + k * 0.36, { gain_db: -3 - (k % 3) });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => {
    if (who === 'mirror') return [[0, 0, 0.1], [-0.25, 0.1, 0.1], [0.25, 0.1, 0.1], [0, -0.3, 0.1]].map((p) => v3(mirror.headPoint(p[0], p[1], p[2], _h)));
    const m = actors[who]; return [[0, 0.3, 0.12], [-0.18, 0.32, 0.12], [0.18, 0.32, 0.12], [0, 0.12, 0.18]].map((p) => v3(m.headPoint(p[0], p[1], p[2], _h)));
  };
  const speakerGroup = (who) => (who === 'mirror' ? mirror.group : actors[who].group);
  const shake = (tt) => { const y = quiver(tt, tBump, 0.06, 7, 8) + (tt > t('R01_mirror:8', 0) && tt < t('R01_mirror:8', 1) ? 0.015 * Math.sin(tt * 33) * 0 : 0); return y ? [0, y, 0] : null; };
  return { update: (tt) => { update(tt); placeApple(tt); }, shots, base, shake, speakerPoint, speakerGroup, evalA, actors };
}
