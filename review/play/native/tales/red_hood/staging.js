// 빨간 모자 / staging: where the five figures are, what they do and how they look, what the sets and the lens do, as
// pure functions of the tale time. Every time comes from the timeline (the measured clips).
//   R01-R02 home      mama at her open door, hood before her; the basket, the red hood put on, a spin; off she goes
//   R03-R05 forest    the path; a tail behind the big tree; the wolf steps out; hood goes into the meadow, picks flowers
//   R06     shortcut  the wolf runs the low track to granny's cottage, knocks, goes in (the door shuts: nothing shown);
//                     the cottage folds flat and the room rises: the wolf in granny's cap and gown gets into her bed
//   R07-R10 room      hood knocks at the room's door, the bed dialogue, the roar; the wardrobe; the hunter at the
//                     window, the tickle, granny pops out, the wolf leaps out of the window; tea at the round table
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.6,
  leads: { R02_promise: 2.0, R03_path: 3.0, R04_wolf: 1.6, R05_flowers: 2.6, R06_shortcut: 2.4, R07_granny: 2.4, R08_wardrobe: 0.8, R09_hunter: 2.0, R10_tea: 2.6 },
  pads: { 'R01_errand:4': { post: 0.6 }, 'R02_promise:5': { post: 1.0 }, 'R06_shortcut:4': { post: 0.8 }, 'R06_shortcut:5': { pre: 1.6 }, 'R07_granny:2': { post: 0.6 }, 'R07_granny:11': { post: 0.4 }, 'R08_wardrobe:2': { post: 0.4 }, 'R09_hunter:5': { post: 0.4 }, 'R09_hunter:6': { post: 0.6 } },
  tail: 4.0,
};

/** A figure's way through the film: from its start, segments { t0, t1, to: [x, z], yaw, y, vis, run, hop, facing, via: [[x, z], ..] } (move from where
 *  it is to `to` between t0 and t1, then face `yaw`); at(t) -> { p: [x, y, z], yaw, moving, phase, vis }. */
function way(start) {
  const S = [];
  const api = {
    go(t0, t1, x, z, yaw = null, o = {}) { S.push({ t0, t1: Math.max(t1, t0 + 1e-3), to: [x, z], yaw, ...o }); return api; },
    put(t, x, z, yaw, o = {}) { S.push({ t0: t, t1: t + 1e-3, to: [x, z], yaw, jump: true, ...o }); return api; },
    at(t) {
      let p = start.at.slice(), yaw = start.yaw ?? 0, y = start.y ?? 0, vis = start.vis ?? true, moving = false, phase = 0, run = false, arrived = -9, head = yaw, jump = false;
      for (const s of S) {
        if (t < s.t0) break;
        const pts = [p.slice(), ...(s.via || []), s.to], legs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), d = legs.reduce((a, b) => a + b, 0), n = legs.length;
        const hdOf = (i) => (legs[i] > 0.01 ? deg(Math.atan2(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1])) : yaw);
        if (t >= s.t1) { const hd = hdOf(n - 1); p = s.to.slice(); head = s.jump || s.facing ? (s.yaw ?? yaw) : hd; yaw = s.yaw ?? hd; y = s.y ?? y; vis = s.vis ?? vis; arrived = s.t1; jump = !!s.jump; continue; }
        const k = clamp((t - s.t0) / (s.t1 - s.t0)), e = s.jump ? 1 : k < 0.08 ? k * k / 0.16 : k > 0.92 ? 1 - (1 - k) * (1 - k) / 0.16 : (k - 0.04) / 0.92;
        let a = e * d, i = 0; while (i < n - 1 && a > legs[i]) { a -= legs[i]; i++; }
        const f = legs[i] > 1e-6 ? a / legs[i] : 0; let hd = hdOf(i);
        if (i < n - 1 && legs[i] - a < 0.5) hd = deg(lerpAngle(rad(hd), rad(hdOf(i + 1)), 0.5 - (legs[i] - a)));      // round a corner (via): it turns through it
        else if (i > 0 && a < 0.5) hd = deg(lerpAngle(rad(hdOf(i - 1)), rad(hd), 0.5 + a));
        p = [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; y = s.y !== undefined ? lerp(y, s.y, e) : y; vis = s.vis ?? vis;
        moving = !s.jump && d > 0.05; run = !!s.run; phase = e * d / (s.run ? 0.95 : 0.62); head = hd;
        yaw = s.jump ? hd : s.facing ? deg(lerpAngle(rad(yaw), rad(s.yaw ?? yaw), ease.io(clamp(k / 0.7)))) : i > 0 ? hd : deg(lerpAngle(rad(yaw), rad(hd), ease.io(clamp((t - s.t0) / 0.35)))); arrived = -9;      // it turns into its way, then goes (facing: a hop back or sideways: it turns to its new facing as it goes)
        return { p: [p[0], y, p[1]], yaw, moving, run, phase, vis, hop: s.hop ? Math.sin(Math.PI * k) * s.hop : 0, dist: e * d, total: d, T: s.t1 - s.t0, leap: s.hop ? k : 0 };
      }
      const turn = arrived > -9 && !jump ? ease.io(clamp((t - arrived) / 0.5)) : 1;
      return { p: [p[0], y, p[1]], yaw: deg(lerpAngle(rad(head), rad(yaw), turn)), moving, run, phase, vis, hop: 0, dist: 0, total: 0, T: 1, leap: 0 };
    },
  };
  return api;
}

export function stageTale({ D, H, stage, cast, world, props }) {
  const at = D.at, L = D.L, tl = D.timeline, END = tl.duration, Sc = (k) => tl.byId[k];
  const { hood, mama, granny, hunter, wolf } = cast, { ROOM, roomParts, pathAt, shortAt, MEADOW, TREE_W, home, cottage } = world;
  const R = ['R01_errand', 'R02_promise', 'R03_path', 'R04_wolf', 'R05_flowers', 'R06_shortcut', 'R07_granny', 'R08_wardrobe', 'R09_hunter', 'R10_tea'].map(Sc);
  const s0 = (i, k = 1) => L(`${R[i].key}:${k}`);
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const xz = (a) => [a[0], 0, a[1]];

  // ---- the sets ----------------------------------------------------------------------------------------------------------------
  stage.wave('forest', 0.3, true);
  stage.wave('cottage', 0.6, true);
  const tSwap = at('R06_shortcut:5', 0, -1.6);                // the cottage folds flat, the room rises in its place
  stage.wave('cottage', tSwap - 0.2, false, { spread: 0.6 });
  stage.wave('room', tSwap + 1.2, true, { spread: 0.8 });

  // ---- places -----------------------------------------------------------------------------------------------------------------
  const HD = home.doorAt, CD = cottage.doorAt;                // the doorsteps
  const MAMA = [HD[0] - 0.6, HD[1] + 0.3], HOOD0 = [HD[0] + 1.5, HD[1] + 1.5];
  const P1 = pathAt(0.1), P2_ = pathAt(0.26), P3 = pathAt(0.405);
  const WOLF_HIDE = [TREE_W[0] - 0.1, TREE_W[1] - 1.1], WOLF_OUT = [TREE_W[0] - 0.4, TREE_W[1] + 2.6], HOOD_W = [TREE_W[0] + 2.4, TREE_W[1] + 4.4];
  const PICK = [MEADOW[0] - 0.4, MEADOW[1] + 1.2];
  const BED = [ROOM.bed[0], ROOM.bed[1] - 0.8], BESIDE = [ROOM.bed[0] + 2.5, ROOM.bed[1] + 0.9], DOOR_OUT = [ROOM.left - 1.6, ROOM.door[1]], DOOR_IN = [ROOM.left + 1.4, ROOM.door[1]];
  const WARD = ROOM.wardrobe, WARD_FRONT = [WARD[0], WARD[1] + 2.2], WARD_IN = [WARD[0], WARD[1] - 0.1];
  const WIN = ROOM.window, OUT_WIN = [WIN[0], ROOM.back - 1.3];
  const TBL = ROOM.table, AT_G = [TBL[0] - 2.4, TBL[1] - 0.4], AT_H = [TBL[0], TBL[1] - 2.3], AT_U = [TBL[0] + 2.4, TBL[1] - 0.4];
  const backOf = (p, yaw, d) => [p[0] - Math.sin(rad(yaw)) * d, p[1] - Math.cos(rad(yaw)) * d];
  const SEAT_H = { at: backOf(AT_H, 0, 0.55), h: 0.74, back: 0.55 }, SEAT_U = { at: backOf(AT_U, -80, 0.5), h: 0.56, back: 0.5 };      // the stools at the tea table: hood's high one behind it, the hunter's at its side
  const BED_Y = 1.0 - 0.56 * 2.55 / 2 + 0.05;
  const TICKLE = [ROOM.bed[0] + 1.9, ROOM.bed[1] - 0.95];        // at the bedside, by the wolf's tummy
  const FOOT = [ROOM.bed[0] + 2.1, ROOM.bed[1] + 3.1];            // round the foot of the bed (not through its corner)
  const HUG = [ROOM.bed[0] + 4.6, ROOM.bed[1] + 2.4];            // where granny and hood meet                 // the wolf's hips on the mattress

  // ---- the times of the actions -----------------------------------------------------------------------------------------------------
  const tHand = at('R01_errand:1', 0.62), tHoodOn = at('R01_errand:4', 0.3), tSpin0 = at('R01_errand:4', 0.62), tSpin1 = at('R01_errand:4', 0.95);
  const tLeave = at('R02_promise:5', 0.15), tPinky = s0(1, 4);
  const tPeek = at('R03_path:3', 0.35), tOut = at('R04_wolf:1', 0.25), tOutEnd = at('R04_wolf:1', 's0', 2.6);
  const tMeadow = at('R05_flowers:1', 0.1);
  const tRun0 = at('R06_shortcut:1', 0.35), tRun1 = at('R06_shortcut:3', 0.45);
  const tKnock = at('R06_shortcut:4', 0.05), tIn = at('R06_shortcut:4', 0.55), tShut = at('R06_shortcut:4', 0.8);
  const tGown = at('R06_shortcut:6', 0.15), tBed = at('R06_shortcut:6', 0.43), tPull = at('R06_shortcut:7', 's1', 0.4);
  const tKnock2 = at('R07_granny:2', 0.55), tOpen2 = at('R07_granny:4', 0.05), tRoar = at('R07_granny:11', 0.55);
  const tJump = at('R08_wardrobe:1', 0.05), tDash = at('R08_wardrobe:2', 0.1), tHide = at('R08_wardrobe:3', 0.2), tShutW = at('R08_wardrobe:3', 0.32), tSleepy = at('R08_wardrobe:5', 0.2), tBed2 = tSleepy + 1.4;
  const tHunter = at('R09_hunter:1', 0.0), tEnter = at('R09_hunter:2', 's1', 0.0), tTickle = at('R09_hunter:4', 0.05), tHic = at('R09_hunter:5', 0.08), tPop = at('R09_hunter:5', 0.28);
  const tFlee = at('R09_hunter:6', 0.0), tOutW = at('R09_hunter:7', 0.1), tHug = at('R09_hunter:8', 's1', 0.0);
  const tTable = at('R10_tea:1', 0.15), tTreat = (k) => at('R10_tea:3', 0.15 + k * 0.3), tSit = at('R10_tea:1', 0.85) + 0.45;

  // ---- the ways ------------------------------------------------------------------------------------------------------------------------
  const W = {
    mama: way({ at: MAMA, yaw: 30 }).put(R[2].tIn, MAMA[0], MAMA[1], 30, { vis: false }),
    hood: way({ at: HOOD0, yaw: -55 })
      .go(tLeave, s0(1, 5).t1 + 0.9, P1[0], P1[1])
      .put(R[2].tIn + 0.5, P1[0], P1[1], 60).go(R[2].tFirst - 0.6, at('R03_path:3', 0.25), P3[0], P3[1]).go(at('R03_path:3', 0.3), at('R03_path:3', 0.5), P3[0] + 0.01, P3[1], -10)
      .go(at('R04_wolf:1', 0.0), at('R04_wolf:1', 's0', 2.4), HOOD_W[0], HOOD_W[1], -62)
      .go(tMeadow, at('R05_flowers:1', 0.95), PICK[0], PICK[1], 10).go(at('R05_flowers:4', 0.2), at('R05_flowers:4', 0.6), PICK[0] + 1.4, PICK[1] - 0.4, -14)
      .put(at('R06_shortcut:2', 0.0), PICK[0] + 1.0, PICK[1] - 0.2, 20)
      .put(R[6].tIn + 0.4, ...pathAt(0.8), 70).go(R[6].tFirst - 0.3, at('R07_granny:1', 0.98), ...pathAt(0.93))
      .put(at('R07_granny:2', 0.0), DOOR_OUT[0] - 3.2, DOOR_OUT[1] + 0.6, 90).go(at('R07_granny:2', 0.02), at('R07_granny:2', 0.5), DOOR_OUT[0], DOOR_OUT[1], 90)
      .go(at('R07_granny:4', 0.2), at('R07_granny:4', 0.95), BESIDE[0], BESIDE[1], -58, { via: [FOOT] })
      .go(tDash, at('R08_wardrobe:2', 0.9), WARD_FRONT[0], WARD_FRONT[1], 180, { run: true }).go(tHide - 0.5, tHide, WARD_IN[0], WARD_IN[1], 180, { hop: 0.35 })
      .put(tShutW + 0.4, WARD_IN[0], WARD_IN[1], 0, { vis: false })
      .put(tOutW - 0.05, WARD_IN[0], WARD_IN[1], 0, { vis: true }).go(tOutW + 0.4, at('R09_hunter:7', 0.95), WARD_FRONT[0] - 1.2, WARD_FRONT[1], -60, { hop: 0.2 })
      .go(at('R09_hunter:7', 's1', 0.0), at('R09_hunter:8', 0.02), HUG[0] + 0.55, HUG[1], -80, { run: true })
      .go(tTable, at('R10_tea:1', 0.85), AT_H[0], AT_H[1], 0),
    wolf: way({ at: WOLF_HIDE, yaw: -100, vis: false })
      .put(tPeek - 0.05, WOLF_HIDE[0], WOLF_HIDE[1], 100, { vis: true })
      .go(tOut, at('R04_wolf:1', 's0', 2.6), WOLF_OUT[0], WOLF_OUT[1], 62)
      .go(at('R04_wolf:5', 's1', 1.6), at('R04_wolf:5', 's1', 3.8), WOLF_OUT[0] - 1.2, WOLF_OUT[1] - 1.8, -120)
      .put(R[5].tIn + 0.4, ...shortAt(0), 80)
      .go(tRun0, tRun1, ...shortAt(1), 180, { run: true })
      .go(tIn, tIn + 0.9, CD[0], CD[1] - 1.2, 180).put(tShut, CD[0], CD[1] - 1.2, 180, { vis: false })
      .put(tSwap + 1.3, BED[0] + 2.2, BED[1] + 2.6, -20, { vis: true })
      .go(tBed - 0.5, tBed, BED[0], BED[1], 0, { y: BED_Y, hop: 1.1, facing: true })                             // up and back onto the bed, over its side
      .go(tJump, tJump + 0.5, BED[0] + 1.6, BED[1] + 2.8, 20, { y: 0, hop: 1.0 })
      .go(at('R08_wardrobe:3', 0.45), at('R08_wardrobe:3', 0.75), BED[0] + 3.2, BED[1] + 3.6, 40)
      .go(tSleepy, tSleepy + 0.85, BED[0] + 2.3, BED[1] + 1.8).go(tSleepy + 0.85, tBed2, BED[0], BED[1], 0, { y: BED_Y, hop: 1.1, facing: true })      // back to the bedside, and in
      .go(tFlee + 0.3, tFlee + 0.75, BED[0] + 2.2, BED[1] + 0.2, 100, { y: 0, hop: 0.75, facing: true }).go(tFlee + 0.75, tFlee + 2.4, WIN[0], WIN[1] + 1.4, 180, { run: true })      // out of the bed, and he runs
      .go(at('R09_hunter:6', 's2', 0.2), at('R09_hunter:6', 's2', 1.4), WIN[0] - 0.3, ROOM.back - 2.5, 180, { y: 0, hop: 1.9 })                                           // a dive through the window's hole
      .put(at('R09_hunter:6', 's2', 1.5), WIN[0], ROOM.back - 6, 180, { vis: false }),
    hunter: way({ at: [OUT_WIN[0] + 7, OUT_WIN[1]], yaw: -90, vis: false })
      .put(tHunter - 0.2, OUT_WIN[0] + 6, OUT_WIN[1], -90, { vis: true })
      .go(tHunter, at('R09_hunter:1', 0.95), OUT_WIN[0] + 0.3, OUT_WIN[1], 0)
      .put(tEnter, DOOR_OUT[0], DOOR_OUT[1], 90).go(tEnter + 0.1, at('R09_hunter:2', 'e1', 0.2), BESIDE[0] + 0.4, BESIDE[1] - 0.2, -70, { via: [[FOOT[0] + 0.3, FOOT[1]]] })
      .go(tTickle - 0.8, tTickle - 0.05, TICKLE[0], TICKLE[1], -92).go(tHic + 0.12, tHic + 0.55, BESIDE[0] + 0.4, BESIDE[1] - 0.2, -70, { hop: 0.4, facing: true })      // to the bedside to tickle; a start back at the hiccup
      .go(tTable, at('R10_tea:1', 0.85), AT_U[0], AT_U[1], -80, { via: [[TBL[0], TBL[1] - 3.7], [TBL[0] + 2.3, TBL[1] - 2.8]] }),      // behind hood's stool, round the table
    granny: way({ at: BED, yaw: 0, vis: false, y: 1.2 })
      .put(tPop - 0.02, BED[0] + 0.3, BED[1] + 0.6, 10, { vis: true, y: 1.2 }).go(tPop, tPop + 0.8, BED[0] + 2.2, BED[1] + 3.6, 20, { y: 0, hop: 1.4 })
      .go(at('R09_hunter:7', 's1', 0.0), at('R09_hunter:8', 0.02), HUG[0] - 0.55, HUG[1], 80)
      .go(tTable, at('R10_tea:1', 0.85), AT_G[0], AT_G[1], 80),
  };

  // ---- faces: the line's feeling, the mouth on the envelope ---------------------------------------------------------------------------
  const F = {
    mama: steps([[0, 'kind'], [at('R02_promise:2', -0.02), 'worry'], [at('R02_promise:3', 0.3), 'kind']]),
    hood: steps([[0, 'happy'], [tHoodOn, 'joy'], [tSpin1 + 0.4, 'happy'], [at('R02_promise:2', 0.2), 'curious'], [at('R02_promise:3', -0.02), 'joy'], [at('R02_promise:4', 0.5), 'happy'],
      [tPeek + 0.4, 'curious'], [at('R04_wolf:1', 0.4), 'surprised'], [at('R04_wolf:2', -0.02), 'happy'], [at('R04_wolf:4', 0.6), 'curious'], [at('R04_wolf:5', -0.02), 'joy'],
      [at('R05_flowers:2', 0.0), 'joy'], [at('R05_flowers:3', 0.2), 'happy'], [at('R05_flowers:5', 0.0), 'joy'], [at('R07_granny:1', 0.0), 'happy'],
      [at('R07_granny:5', 's1', 0.4), 'curious'], [at('R07_granny:11', 0.0), 'curious'], [tRoar, 'surprised'], [at('R07_granny:12', 0.4), 'scared'], [at('R08_wardrobe:4', 0.0), 'scared'],
      [tOutW, 'curious'], [at('R09_hunter:7', 's1', -0.05), 'joy'], [at('R10_tea:1', 0.0), 'happy'], [at('R10_tea:3', 0.3), 'joy'], [at('R10_tea:5', -0.02), 'sad'], [at('R10_tea:6', 0.0), 'kind'], [at('R10_tea:7', 0.2), 'joy']]),
    wolf: steps([[0, 'sly'], [at('R04_wolf:1', 's1', -0.05), 'normal'], [at('R04_wolf:3', 0.0), 'lick'], [at('R04_wolf:4', -0.02), 'sly'], [at('R04_wolf:5', 0.3), 'grin'],
      [R[5].tIn, 'grin'], [at('R06_shortcut:7', -0.02), 'grin'], [at('R07_granny:3', -0.02), 'normal'], [at('R07_granny:7', -0.02), 'sly'], [tRoar - 0.05, 'roar'], [at('R07_granny:12', 0.2), 'grin'], [tJump - 0.05, 'roar'], [at('R08_wardrobe:2', 0.3), 'grin'],
      [at('R08_wardrobe:3', 0.4), 'surprised'], [tSleepy + 1.4, 'sleep'], [tHic, 'surprised'], [at('R09_hunter:6', 's1', -0.05), 'scared']]),
    granny: steps([[0, 'joy'], [at('R09_hunter:8', 0.0), 'joy'], [at('R10_tea:1', 0.0), 'happy'], [at('R10_tea:4', -0.02), 'joy']]),
    hunter: steps([[0, 'curious'], [at('R09_hunter:3', 0.0), 'surprised'], [at('R09_hunter:3', 0.4), 'joy'], [at('R10_tea:1', 0.0), 'happy'], [at('R10_tea:3', 0.6), 'joy']]),
  };

  // ---- one moment ------------------------------------------------------------------------------------------------------------------------
  const basketHome = { cur: null };
  // the quilt comes up out of the bed when the wolf is in it and drops when he leaves; he pulls it up to his nose
  const quiltPull = (t) => ease.io(clamp((t - tPull) / 0.8)) * (1 - ease.io(clamp((t - tRoar + 0.3) / 0.3)));
  const quiltUp = (t) => Math.max(ease.io(clamp((t - tBed + 0.05) / 0.3)) * (1 - ease.io(clamp((t - tJump + 0.1) / 0.25))), ease.io(clamp((t - tBed2 + 0.05) / 0.3)) * (1 - ease.io(clamp((t - tHic) / 0.25))));
  const mixA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  /** An arm eased towards a pose: k = 0 leaves it as it is (null = the rig's own, swinging with the walk), 1 = the pose. No arm ever jumps. */
  const armTo = (fig, a, b, k) => (k <= 0 ? a : mixA(a ?? [0, fig.rig.M.armOut ?? 10, 8], b, Math.min(1, k)));
  const knocks = (t, t0) => (t > t0 - 0.32 && t < t0 + 0.64 ? Math.abs(Math.sin((t - t0) * Math.PI / 0.32)) : 0);      // three knocks: the fist back (1) and on the door (0) at t0, t0 + 0.32, t0 + 0.64 (where the sounds are)
  const on = (t, t0, t1, rise = 0.25, fall = rise) => ease.io(clamp((t - t0) / rise)) * (1 - ease.io(clamp((t - t1) / fall)));      // 0..1 between t0 and t1, eased in after t0 and out after t1
  const hugK = (t) => pulse(t, at('R09_hunter:8', 0.02) - 0.1, at('R09_hunter:8', 'e1', 0.4), 0.6, 0.5);
  const holdAt = (fig, i) => fig.hands[i];
  const roomSets = ['cottage', 'room'];
  const update = (t) => {
    const sp = D.speaking(t);
    // the sets that lie folded flat hide (granny's cottage and room stand in the same clearing)
    for (const n of roomSets) for (const h of stage.sets[n]) h.group.visible = h.open > 0.5 || h.p > 0.015;
    const roomUp = stage.sets.room.some((h) => h.group.visible);
    roomParts.floor.visible = roomUp;
    // doors
    home.door.rotation.y = -1.6 * ease.io(clamp((t - 0.8) / 1.2)) * (1 - ease.io(clamp((t - (tLeave + 3)) / 1.0)));
    cottage.door.rotation.y = -1.5 * pulse(t, tIn - 0.4, tShut + 0.2, 0.5, 0.35);
    roomParts.door.rotation.y = 1.4 * (pulse(t, tOpen2 - 0.1, at('R07_granny:4', 0.95), 0.5, 0.6) + pulse(t, tEnter - 0.3, tEnter + 1.8, 0.4, 0.5));
    const wOpen = Math.max(pulse(t, tHide - 1.0, tShutW, 0.5, 0.35), pulse(t, tOutW - 0.4, at('R09_hunter:7', 0.98), 0.4, 0.5));
    roomParts.wardrobeDoors[0].rotation.y = -1.8 * wOpen; roomParts.wardrobeDoors[1].rotation.y = 1.8 * wOpen;
    // the figures
    const pose = (name, fig) => {
      const w = W[name].at(t), me = sp && sp.who === name;
      fig.group.visible = w.vis; if (!w.vis) return;
      fig.group.position.set(w.p[0], w.p[1] + w.hop, w.p[2]); fig.group.rotation.y = rad(w.yaw);
      // walking is the figure's own (cast/rig.js): steps from the distance gone along the way, a leap on a hop
      const p = { gait: w.moving && !w.leap ? { s: w.dist, total: w.total, T: w.T, run: w.run } : null, leap: w.leap, headPitch: me ? -2 + 3 * sp.level : 0, headYaw: 0, tail: 8 * Math.sin(t * 2.2) };
      return { w, p, me };
    };
    const set = (fig, o, face) => { if (!o) return; fig.setFace(face, o.me ? sp.open : false, o.me ? sp.level : 0); fig.pose(o.p); };
    // mama
    { const o = pose('mama', mama); if (o) {
      o.p.headYaw = -8;
      let aL = null, aR = armTo(mama, null, [22, 7, 76], 1 - ease.io(clamp((t - tHand + 1.4) / 0.4)));                 // the basket on her arm
      aR = armTo(mama, aR, [58, 6, 24], on(t, tHand - 1.4, tHand + 0.1, 0.4, 0.4));                                       // she holds it out to her
      { const k = on(t, tHoodOn - 0.8, tHoodOn + 0.4, 0.4, 0.4); aL = armTo(mama, aL, [112, 14, 34], k); aR = armTo(mama, aR, [112, 14, 34], k); }      // the hood goes on
      { const pk = pulse(t, tPinky.t0, tPinky.t1, 0.4, 0.4); aR = armTo(mama, aR, [64 * pk, lerp(12, -6, pk ** 3), 30 * pk], Math.min(1, pk * 4)); }                    // the promise
      if (aL) o.p.armL = aL; if (aR) o.p.armR = aR;
      set(mama, o, F.mama(t)); } }
    // hood
    {
      const o = pose('hood', hood);
      if (o) {
        hood.wear('hood', t >= tHoodOn);
        if (t >= tSpin0 && t < tSpin1) hood.group.rotation.y += rad(360 * ease.io((t - tSpin0) / (tSpin1 - tSpin0)));
        let aL = null, aR = null;
        aR = armTo(hood, aR, [60, 15, 20], on(t, tHand - 0.6, tHand + 0.05, 0.3, 0.3));                                  // she reaches for the basket
        aR = armTo(hood, aR, [26, 26, 72], on(t, tHand, at('R07_granny:4', 0.8), 0.3, 0.3));                            // the basket arm
        aL = armTo(hood, aL, [40, 24, 22], on(t, at('R05_flowers:3', 0.1), tDash, 0.3, 0.2));                            // the flowers held out in front of her
        { const pk = pulse(t, tPinky.t0, tPinky.t1, 0.4, 0.4) + pulse(t, at('R10_tea:7', 0.1), at('R10_tea:7', 0.95), 0.4, 0.4); aL = armTo(hood, aL, [64 * pk, lerp(16, -6, pk ** 3), 30 * pk], Math.min(1, pk * 4)); }      // the little finger: the hand comes in only once it is up (her skirt is in the way)
        { const wk = o.w.moving ? ease.io(clamp(Math.min(o.w.dist, o.w.total - o.w.dist) / 0.25)) : 0;                        // she bends and reaches down for each flower (and stands up to step on to the next)
          const k = on(t, at('R05_flowers:3', 0.0), at('R05_flowers:5', 0.6), 0.3, 0.3), c = k * (1 - wk) * (0.5 - 0.5 * Math.cos((t - at('R05_flowers:3', 0)) * 2.4));
          if (c > 0) { o.p.lean = 14 * c; o.p.crouch = 0.15 * c; o.p.headPitch = 12 * c; aL = armTo(hood, aL, [36, 20, 10], c); } }      // (as deep as the basket on her other arm lets her: it comes down to just above the grass)
        { const k = on(t, tRoar, tDash, 0.12, 0.15); if (k) { o.p.lean = -9 * k; aL = armTo(hood, aL, [46, 64, 24], k); aR = armTo(hood, aR, [72, 24, 74], k); o.p.y = 0.12 * pulse(t, tRoar, tRoar + 0.5, 0.1, 0.3); } }      // the roar: she starts back, her hands up
        { const k = hugK(t); if (k) { Object.assign(o.p, { dz: 0.14 * k, dx: -0.24 * k, lean: 8 * k, headYaw: 34 * k, headPitch: -6 * k }); aL = armTo(hood, aL, [80 * k, lerp(16, 2, k * k), lerp(8, 14, k)], 1); aR = armTo(hood, aR, [80 * k, lerp(16, 2, k * k), lerp(8, 14, k)], 1); } }      // the hug: in close, her cheek on granny, her arms round her
        { const bow = pulse(t, at('R10_tea:5', 's1', -0.3), at('R10_tea:6', 0.12), 0.5, 0.6); if (bow) o.p.headPitch = 22 * bow; }                    // she hangs her head
        { const k = on(t, tKnock2 - 0.6, tKnock2 + 0.7, 0.25, 0.3); aL = armTo(hood, aL, [42, 42, 20 + 24 * knocks(t, tKnock2)], k); }      // knock, knock, knock (the flowers are in that hand: it stays below her hood and out past her braid)
        if (aL) o.p.armL = aL; if (aR) o.p.armR = aR;
        { const k = ease.io(clamp((t - tSit) / 0.6)); if (k > 0) Object.assign(o.p, { sit: k, seat: SEAT_H.h, dz: -SEAT_H.back * k, y: 0.1 * Math.sin(Math.PI * k) }); }      // up onto her stool
        set(hood, o, F.hood(t));
      }
      const bk = props.basket.group, own = t < tHand ? holdAt(mama, 1) : t < at('R07_granny:4', 0.8) ? holdAt(hood, 1) : null;
      if (own !== basketHome.cur) { if (own) own.add(bk); else bk.removeFromParent(); basketHome.cur = own; bk.rotation.y = own === holdAt(hood, 1) ? rad(20) : 0; }      // at her side it hangs turned a little more fore and aft, clear of her skirt and her feet
      bk.visible = !!own && (own !== holdAt(mama, 1) || mama.group.visible);
      const r3 = L('R01_errand:3'); props.basket.items.bread.visible = t > at('R01_errand:3', 0.3); props.basket.items.milk.visible = t > at('R01_errand:3', 0.5); props.basket.items.apple.visible = t > at('R01_errand:3', 0.72); void r3;
      const bq = props.bouquet; bq.group.visible = hood.group.visible && t > at('R05_flowers:3', 0.1) && t < tDash;
      bq.show(t < at('R05_flowers:3', 0.4) ? 1 : t < at('R05_flowers:3', 0.75) ? 2 : t < at('R05_flowers:4', 0.5) ? 3 : t < at('R05_flowers:5', 0.3) ? 4 : 5);
    }
    // the wolf
    {
      wolf.wear('gown', t >= tGown); wolf.wear('cap', t >= tGown && t < tFlee + 1.2);
      const o = pose('wolf', wolf);
      if (o) {
        // in granny's bed he LIES: the hips on the mattress, the body back, the knees up behind the quilt, the paws at its edge; he sits up to talk and for the roar
        const stay = t < tJump + 0.3 ? [tBed, tJump] : [tBed2, tFlee + 0.3], bed = ease.io(clamp((t - stay[0] + 0.2) / 0.2)) * (1 - ease.io(clamp((t - stay[1]) / 0.15)));
        if (bed > 0) {
          const up = t < tJump + 0.3 ? Math.max(0.7 * pulse(t, at('R07_granny:3', 0, -0.5), at('R07_granny:3', 'e0', 0.4), 0.4, 0.5), ease.io(clamp((t - at('R07_granny:6', 0, -0.6)) / 0.6))) : 0.4 * ease.io(clamp((t - tHic) / 0.15));
          const roar = pulse(t, tRoar - 0.05, tRoar + 1.6, 0.12, 0.4), bare = t > tJump ? ease.io(clamp((t - tHic - 0.1) / 0.3)) : 0,      // the quilt gone: his legs out in front of him
            arms = mixA(mixA([76, 24, 22], mixA([52 + 30 * quiltPull(t), 8, 22], [34, 16, 86], up), bed), [122, 22, 40], roar);
          Object.assign(o.p, { sit: bed, seat: 1.0 - wolf.group.position.y + 0.45 * up, lean: bed * lerp(lerp(-58, -20, up), -8, roar), dz: -0.25 * bed * (1 - up), legs: [mixA(mixA([135, 93, 24], [88, 83, 0], up), [97, 8, -8], bare), mixA(mixA([128, 88, 24], [84, 80, 0], up), [93, 6, -8], bare)], legsK: bed,
            tucked: quiltPull(t) > 0.02 ? true : bed > 0.5 ? 'tail' : false, armL: arms, armR: arms, headPitch: lerp(6, -4, up) * bed });
          if (F.wolf(t) === 'sleep') { const br = 0.5 - 0.5 * Math.cos(t * 2.4); o.p.jaw = 0.05 + 0.3 * br; o.p.lean += 1.5 * br; }      // asleep: a slow snore
        }
        if (t > tPeek - 0.1 && t < tOut) { o.p.tail = 30 * Math.sin(t * 3); o.p.tailUp = 30; o.p.sneak = 1; }
        if (t >= tOut && t < tOutEnd + 0.5) o.p.sneak = 1 - ease.io(clamp((t - tOutEnd + 0.1) / 0.5));                   // he comes out on tiptoe (슬그머니), then stands up
        if (F.wolf(t) === 'lick') o.p.lick = Math.sin((t - at('R04_wolf:3', 0)) * 5.2);                             // the tongue goes round his lips
        { const k = on(t, tKnock - 0.5, tKnock + 0.9, 0.25, 0.3); if (k) o.p.armR = armTo(wolf, o.p.armR ?? null, [104, 46, 50 + 32 * knocks(t, tKnock + 0.1)], k); }      // knock, knock, knock: the fist up beside his head (the lens is behind him)
        if (t > tJump && t < tSleepy) { o.p.headYaw = 40 * Math.sin((t - tJump) * 1.3); }
        if (t > tTickle && t < tHic) { o.p.lean = (o.p.lean ?? 0) + 0.6 * Math.sin(t * 17); o.p.headYaw = 9 * Math.sin(t * 11); o.p.dx = 0.03 * Math.sin(t * 23); o.p.jaw = Math.min(o.p.jaw ?? 0, 0.1); }      // he squirms in his sleep
        if (t > tHic && t < tHic + 0.5) o.p.y = 0.25 * pulse(t, tHic, tHic + 0.5, 0.1, 0.3);
        { const back = pulse(t, at('R09_hunter:6', 's1', -0.3), at('R09_hunter:6', 's2', 0.25), 0.35, 0.25); if (back) { o.p.twist = 26 * back; o.p.headYaw = 96 * back; } }      // at the window he looks back at them: "걸음아 날 살려라~"
        if (o.w.leap > 0 && t > tFlee + 2.4) { const dive = Math.sin(Math.PI * clamp(o.w.leap / 0.9)) ** 0.5; Object.assign(o.p, { lean: 58 * dive, tailUp: -29 * dive, legs: [[-30, 20, 30], [-46, 36, 30]], legsK: dive }); }      // head first through the window, his legs trailing
        set(wolf, o, F.wolf(t));
      }
    }
    // the hunter, granny
    { const o = pose('hunter', hunter); if (o) {
      { const k = ease.io(clamp((t - tSit - 0.2) / 0.6)); if (k > 0) Object.assign(o.p, { sit: k, seat: SEAT_U.h, dz: -SEAT_U.back * k }); }
      { const k = pulse(t, tTickle - 0.15, tHic + 0.1, 0.35, 0.2);      // over the bed, his fingers at the wolf's side
        if (k) { o.p.lean = 22 * k; o.p.armL = [k * (70 + 10 * Math.sin(t * 16)), 4, k * (26 + 20 * Math.sin(t * 16 + 0.8))]; o.p.armR = [k * (70 + 10 * Math.sin(t * 16 + 1.5)), 4, k * (26 + 20 * Math.sin(t * 16 + 2.3))]; } }
      set(hunter, o, F.hunter(t)); } }
    { const o = pose('granny', granny); if (o) {
      const k = hugK(t), open = pulse(t, at('R09_hunter:7', 's1', 0.4), at('R09_hunter:8', 0.02) + 0.3, 0.5, 0.3), arm = mixA(mixA([0, 10, 8], [40, 46, 24], open), [72, -2, 24], k);      // her arms wide as she comes, then round the child
      if (k || open) Object.assign(o.p, { dz: 0.14 * k, dx: -0.24 * k, lean: 12 * k, armL: arm, armR: arm, headYaw: -30 * k, headPitch: 8 * k });
      set(granny, o, F.granny(t)); } }
    // the quilt on the bed (to his nose at "이불을 코까지")
    { const qu = quiltUp(t); props.quilt.group.visible = roomUp && qu > 0.01; props.quilt.group.position.set(ROOM.bed[0], 1.0 - 0.96 * (1 - qu) + 0.32 * quiltPull(t), ROOM.bed[1] + 0.05); }
    // the tea things
    props.tea.group.visible = roomUp && t > R[9].tIn;
    [SEAT_H, SEAT_U].forEach((s, i) => { const g = props.stools[i].group; g.visible = roomUp && t > R[9].tIn; g.position.set(s.at[0], 0, s.at[1]); }); props.tea.treats.bread.visible = t > tTreat(0); props.tea.treats.milk.visible = t > tTreat(1); props.tea.treats.apple.visible = t > tTreat(2);
  };

  // ---- the lens: one continuous path ------------------------------------------------------------------------------------------------------
  const head = (name) => (t) => { const w = W[name].at(t); return [w.p[0], w.p[1] + w.hop + (name === 'hood' ? 1.1 : name === 'wolf' ? 1.75 : 1.6), w.p[2]]; };
  const mid = (a, b, k = 0.5) => (t) => { const A = a(t), B = b(t); return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; };
  const fixed = (p) => () => p;
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const shot = (t, name, at, yaw, pitch, dist, o = {}) => { const s = { t, name, at, yaw, pitch, dist, move: o.move ?? 2.0, drift: o.drift ?? { dist: -0.1, yaw: 0.15 } }; if (o.focus) s.focus = o.focus; if (o.band != null) s.band = o.band; return s; };
  const HOME_C = [HD[0] + 0.4, 1.3, HD[1] + 0.6], RM = [ROOM.x, 1.6, ROOM.back + 5];
  const shots = [
    shot(0, 'wide: the forest rises, hood\'s home', [HD[0] + 6, 1.5, HD[1] + 2], -6, 38, 40, { move: 0, drift: { dist: -0.5, yaw: 0.2 } }),
    shot(at('R01_errand:1', -1.6), 'home: mama and hood at the door', HOME_C, 8, 22, 15, { band: 0.5 }),
    shot(at('R01_errand:2', 's1', -0.8), 'mama speaks', head('mama'), 14, 16, 8.5, { focus: head('mama'), band: 0.46 }),
    shot(at('R01_errand:3', -0.6), 'the basket fills', mid(head('hood'), head('mama'), 0.3), -6, 24, 9.5, { band: 0.5 }),
    shot(at('R01_errand:4', -0.4), 'the red hood', head('hood'), -10, 18, 7.0, { focus: head('hood'), band: 0.46 }),
    shot(at('R01_errand:5', -0.6), 'the path over the forest', [-6, 1.0, 1.0], -8, 34, 46, { move: 3.0, drift: { dist: -0.2, yaw: 0.25 } }),
    shot(R[1].tIn + 0.3, 'promise at the door', HOME_C, -10, 22, 13, { band: 0.5 }),
    shot(at('R02_promise:2', -0.5), 'mama: stay on the path', head('mama'), 16, 14, 8.0, { focus: head('mama'), band: 0.46 }),
    shot(at('R02_promise:3', -0.4), 'hood: I promise', head('hood'), -16, 14, 6.8, { focus: head('hood'), band: 0.46 }),
    shot(at('R02_promise:4', -0.3), 'the pinky promise', mid(head('hood'), head('mama')), 2, 18, 8.0, { band: 0.5 }),
    shot(at('R02_promise:5', 0.0), 'off she goes', (t) => up(head('hood')(t), -0.4), 10, 26, 13, { focus: head('hood'), band: 0.5, move: 2.4 }),
    shot(R[2].tIn + 0.4, 'the forest path', (t) => up(head('hood')(t), -0.3, 1.2), 14, 22, 15, { focus: head('hood'), band: 0.5, move: 2.6 }),
    shot(at('R03_path:2', -0.2), 'birds and squirrels', (t) => up(head('hood')(t), 0.4, 1.6), 22, 18, 13, { focus: head('hood'), band: 0.5 }),
    shot(at('R03_path:3', 0.1), 'a tail behind the tree', [TREE_W[0] + 0.6, 1.2, TREE_W[1] + 0.8], 8, 16, 11, { band: 0.5 }),
    shot(at('R04_wolf:1', -0.2), 'the wolf steps out', mid(head('wolf'), head('hood')), 4, 18, 11, { band: 0.56 }),
    shot(at('R04_wolf:1', 's1', -0.4), 'the wolf: where to?', head('wolf'), 22, 14, 7.5, { focus: head('wolf'), band: 0.46 }),
    shot(at('R04_wolf:2', -0.3), 'hood: to granny\'s', head('hood'), -20, 12, 6.6, { focus: head('hood'), band: 0.46 }),
    shot(at('R04_wolf:3', -0.3), 'licking his lips', head('wolf'), 14, 12, 6.2, { focus: head('wolf'), band: 0.46 }),
    shot(at('R04_wolf:4', -0.3), 'pick some flowers', mid(head('wolf'), head('hood'), 0.35), 10, 16, 9.0, { focus: head('wolf'), band: 0.52 }),
    shot(at('R04_wolf:5', -0.3), 'a good idea!', head('hood'), -18, 14, 7.0, { focus: head('hood'), band: 0.46 }),
    shot(R[4].tIn + 0.2, 'into the meadow', [MEADOW[0], 1.0, MEADOW[1] + 2.5], 4, 30, 22, { move: 2.6, band: 0.46 }),
    shot(at('R05_flowers:3', -0.3), 'picking flowers', head('hood'), -8, 22, 8.0, { focus: head('hood'), band: 0.5 }),
    shot(at('R05_flowers:4', -0.3), 'butterflies and bees', (t) => up(head('hood')(t), 0.3), 12, 18, 10, { focus: head('hood'), band: 0.5 }),
    shot(at('R05_flowers:5', -0.2), 'a whole bunch', head('hood'), -4, 16, 6.6, { focus: head('hood'), band: 0.46 }),
    shot(R[5].tIn + 0.2, 'the wolf on the low track', (t) => up(head('wolf')(t), -0.6, 2.0), 8, 24, 16, { focus: head('wolf'), band: 0.5, move: 2.4 }),
    shot(at('R06_shortcut:2', -0.1), 'above and below', [8, 1.0, 0.2], 0, 46, 48, { move: 2.6, band: 0.6, drift: { dist: -0.2, yaw: 0.1 } }),
    shot(at('R06_shortcut:3', -0.4), 'at granny\'s door', [CD[0] - 0.4, 1.8, CD[1] + 0.4], 18, 20, 13, { band: 0.5 }),
    shot(at('R06_shortcut:4', 0.6), 'the door shuts', [CD[0], 2.4, CD[1] - 0.6], 4, 24, 15, { band: 0.5, move: 1.6 }),
    shot(tSwap + 0.2, 'the room rises', RM, 0, 30, 26, { move: 2.6, band: 0.5 }),
    shot(at('R06_shortcut:6', -0.3), 'in granny\'s gown', (t) => up(head('wolf')(t), -0.3), 16, 20, 10, { focus: head('wolf'), band: 0.5 }),
    shot(at('R06_shortcut:7', -0.3), 'waiting in bed', head('wolf'), 12, 18, 7.5, { focus: head('wolf'), band: 0.46 }),
    shot(R[6].tIn + 0.2, 'hood on the path again', (t) => up(head('hood')(t), -0.2, -1.0), -14, 20, 14, { focus: head('hood'), band: 0.5, move: 2.6 }),
    shot(at('R07_granny:2', 0.1), 'knock knock', [ROOM.left - 0.4, 1.6, ROOM.door[1] - 0.6], -32, 22, 15, { band: 0.5, move: 2.4 }),
    shot(at('R07_granny:3', -0.3), 'come in (the room)', [ROOM.x - 3.2, 1.6, ROOM.back + 5.2], -10, 26, 21, { band: 0.62 }),
    shot(at('R07_granny:4', 0.3), 'to the bed', mid(head('wolf'), head('hood')), 6, 20, 11, { band: 0.56 }),
    shot(at('R07_granny:6', -0.6), 'what big ears', mid(head('wolf'), head('hood'), 0.45), 10, 16, 9.0, { band: 0.6 }),
    shot(at('R07_granny:7', -0.6), 'to hear you', mid(head('wolf'), head('hood'), 0.3), 16, 14, 8.2, { focus: head('wolf'), band: 0.6, move: 1.4 }),
    shot(at('R07_granny:8', -0.6), 'what big eyes', mid(head('wolf'), head('hood'), 0.6), -4, 14, 8.0, { focus: head('hood'), band: 0.6, move: 1.4 }),
    shot(at('R07_granny:9', -0.6), 'to see you', mid(head('wolf'), head('hood'), 0.3), 12, 12, 7.8, { focus: head('wolf'), band: 0.6, move: 1.4 }),
    shot(at('R07_granny:10', -0.6), 'what a long mouth', mid(head('wolf'), head('hood'), 0.5), 4, 16, 8.4, { band: 0.6, move: 1.4 }),
    shot(at('R07_granny:11', 0.3), 'roar!', head('wolf'), 10, 16, 8.4, { focus: head('wolf'), band: 0.5, move: 0.9 }),
    shot(at('R07_granny:12', 0.0), 'not granny!', mid(head('wolf'), head('hood'), 0.5), 4, 22, 12, { band: 0.6 }),
    shot(R[7].tIn + 0.1, 'the room: up he jumps', RM, 0, 26, 21, { band: 0.62, move: 1.4 }),
    shot(at('R08_wardrobe:4', -0.3), 'dark in the wardrobe', [WARD[0], 2.2, WARD[1] + 1.4], -6, 14, 10, { band: 0.5 }),
    shot(at('R08_wardrobe:5', -0.2), 'sleepy wolf', (t) => up(head('wolf')(t), -0.2), 10, 22, 11, { focus: head('wolf'), band: 0.5 }),
    shot(R[8].tIn + 0.2, 'the hunter at the window', [WIN[0] + 0.6, 2.6, ROOM.back + 0.4], 4, 10, 12, { band: 0.6 }),
    shot(at('R09_hunter:2', -0.3), 'a strange snore', [WIN[0] + 0.2, 2.5, ROOM.back], 2, 8, 8.5, { focus: head('hunter'), band: 0.5 }),
    shot(at('R09_hunter:2', 's1', 0.3), 'the hunter comes in', RM, -4, 24, 20, { band: 0.62 }),
    shot(at('R09_hunter:3', -0.2), 'a wolf! tickle him', mid(head('hunter'), head('wolf'), 0.4), 10, 16, 9.0, { focus: head('hunter'), band: 0.56 }),
    shot(at('R09_hunter:5', -0.2), 'hic! granny pops out', mid(head('wolf'), head('granny'), 0.5), 4, 20, 11, { band: 0.6 }),
    shot(at('R09_hunter:6', -0.1), 'out of the window', [ROOM.x - 2.4, 1.8, ROOM.back + 3.4], 2, 18, 15, { focus: head('wolf'), band: 0.6 }),
    shot(at('R09_hunter:7', -0.1), 'out of the wardrobe', head('hood'), -10, 16, 8.0, { focus: head('hood'), band: 0.5 }),
    shot(at('R09_hunter:8', -0.2), 'my puppy!', mid(head('granny'), head('hood')), 6, 16, 8.0, { focus: head('granny'), band: 0.56 }),
    shot(R[9].tIn + 0.3, 'to the table', [TBL[0], 1.5, TBL[1] - 1.0], 0, 24, 16, { band: 0.6, move: 2.6 }),
    shot(at('R10_tea:3', -0.2), 'bread, milk, apple', [TBL[0], 1.4, TBL[1] - 0.9], -2, 32, 12, { band: 0.62 }),
    shot(at('R10_tea:4', -0.2), 'thank you all', head('granny'), 24, 14, 7.5, { focus: head('granny'), band: 0.46 }),
    shot(at('R10_tea:5', -0.3), 'hood: I nearly...', head('hood'), -10, 22, 7.0, { focus: head('hood'), band: 0.46 }),
    shot(at('R10_tea:6', 0.2), 'the promise', (t) => up(head('hood')(t), -0.1), -8, 26, 8.5, { focus: head('hood'), band: 0.56 }),
    shot(at('R10_tea:7', 0.2), 'wide: the house in the forest', [ROOM.x, 1.6, ROOM.back + 4], -6, 32, 34, { move: 3.2, band: 0.5, drift: { dist: 0.3, yaw: -0.15 } }),
  ];

  // ---- the sound ----------------------------------------------------------------------------------------------------------------------
  D.loop('amb.birds_day', 0, tSwap + 1, { gain_db: -5, fadeIn: 2, fadeOut: 2 });
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -8, fadeIn: 2, fadeOut: 2.4 });
  D.loop('music.home', 0.4, R[3].tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 2 });
  D.loop('music.wolf', R[3].tIn + 1.0, R[4].tIn + 0.5, { gain_db: -8, fadeIn: 1.5, fadeOut: 1.8 });
  D.loop('music.build', R[4].tIn + 0.8, R[5].tIn + 0.5, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('music.wolf', R[5].tIn + 0.8, at('R08_wardrobe:5', 0.3), { gain_db: -8, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.home', at('R09_hunter:5', 0.4), END - 0.6, { gain_db: -5, fadeIn: 2, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(tSwap - 0.2, 2, 'paper.fold_down'); flaps(tSwap + 1.2, 3);
  for (const [t0, t1, n] of [[tLeave, s0(1, 5).t1 + 0.9, 7], [R[2].tFirst - 0.6, at('R03_path:3', 0.25), 12], [tMeadow, at('R05_flowers:1', 0.95), 5], [R[6].tFirst - 0.3, at('R07_granny:1', 0.98), 6]]) for (let k = 0; k < n; k++) D.sound('foot.pig.grass', t0 + (t1 - t0) * (k + 0.5) / n, { gain_db: -6 });
  D.sound('spk.bird_finch', at('R03_path:2', 0.1), { gain_db: -2 }); D.sound('spk.bird_robin', at('R03_path:2', 0.3), { gain_db: -3 }); D.sound('sm.scurry', at('R03_path:2', 0.55), { gain_db: -3 });
  D.sound('tn.rustle', tPeek, { gain_db: -2 }); D.sound('sm.paper_rustle', tOut, { gain_db: -2 });
  D.sound('sm.scurry', tRun0 + 0.2, { gain_db: -2 }); D.sound('sm.scurry', tRun0 + 2.6, { gain_db: -4 }); D.sound('sm.scurry', tRun0 + 5.2, { gain_db: -5 });
  for (let k = 0; k < 3; k++) { D.sound('paper.pat', tKnock + 0.1 + k * 0.32, { gain_db: 3 }); D.sound('paper.pat', tKnock2 + k * 0.32, { gain_db: 3 }); }
  D.sound('wolf.flop', tShut, { gain_db: -4 }); D.sound('wc.bubble', at('R06_shortcut:4', 0.85), { gain_db: -4 });
  D.sound('wc.boing', tBed - 0.5, { gain_db: -8 }); D.sound('sm.paper_rustle', tPull, { gain_db: -2 });
  D.sound('wolf.flop', tJump + 0.4, { gain_db: -2 }); D.sound('sm.scurry', tDash + 0.1, { gain_db: -2 }); D.sound('paper.pat', tShutW, { gain_db: 1 });
  for (const s of [tSleepy + 2.6, tSleepy + 5.0, tHunter + 0.6, tHunter + 3.0, at('R09_hunter:2', 's1', 0.5), at('R09_hunter:3', 0.3)]) D.sound('wg.snore', s, { gain_db: -4 });
  D.sound('tn.squeak', tTickle + 0.5, { gain_db: -6 }); D.sound('wc.boing', tHic, { gain_db: -3 }); D.sound('wg.pop', tPop, { gain_db: 0 });
  D.sound('sm.scurry', tFlee + 0.3, { gain_db: -1 }); D.sound('wc.boing', at('R09_hunter:6', 's2', 0.2), { gain_db: -6 });
  D.sound('paper.pat', at('R10_tea:3', 0.2), { gain_db: -4 }); D.sound('ui.pop', tTreat(0), { gain_db: -6 }); D.sound('ui.pop', tTreat(1), { gain_db: -6 }); D.sound('ui.pop', tTreat(2), { gain_db: -6 });

  const FIG = { hood, mama, granny, hunter, wolf };
  const speakerPoint = (who) => FIG[who].speakerPoints();
  return { update, shots, base, speakerPoint, spots: { HD, CD, BED, BESIDE, TBL, MEADOW }, ways: W };
}
