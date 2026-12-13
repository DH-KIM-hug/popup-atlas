// 완두콩 공주 / staging: what the cast, the props, the sets, the light, the lens and the sound do at every moment, as
// pure functions of the tale time (times are read from the timeline, so a re-timed line moves its action with it).
//   R01 the sea      the prince on the quay hops onto the ship; it sails past the islands; he sighs on deck
//   R02 the storm    the castle rises at dusk; the prince walks in at the gate; night, rain, lightning; a girl knocks
//   R03 the gate     the doors swing open, the king and the queen come out with lanterns; she is soaked, drips fall;
//                    she goes in; the queen turns to the lens and winks
//   R04 the pea      the guest room; the pea, a pillow, a mattress pop up on the table; the queen sneaks to the bed
//                    and the pea goes "톡" onto the board
//   R05 twenty       mattresses arc in from the queen's hands and land one by one; the quilt and the pillow on top;
//                    the ladder swings up
//   R06 the tall bed the queen brings the princess; she climbs the ladder rung by rung; good night from the top
//   R07 the night    night; she lies on top and tosses; the lens goes down the stack to the pea
//   R08 the morning  she climbs down, yawns; the queen and the prince wait; the answer; a hug; the prince hops
//   R09 the yard     the castle by day; hand in hand; petals; the pea in a glass case; goodbye
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { SEA, ROOM } from './world.js';
import { buildPea, buildMattress, buildBed, buildQuilt, buildPillow, buildLadder, buildShip, buildCase, buildLantern, buildDrop, buildSparkle, card as pcard, QUILT_PAINT } from './props.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.2,
  leads: { R02_storm: 4.2, R03_gate: 0.8, R04_pea: 4.4, R05_mattress: 1.0, R06_tall: 1.2, R07_night: 2.6, R08_morning: 2.6, R09_true: 4.4 },
  pads: {
    'R01_search:2': { post: 0.6 }, 'R02_storm:1': { post: 0.8 }, 'R02_storm:4': { post: 0.6 }, 'R03_gate:1': { post: 0.6 }, 'R03_gate:6': { post: 0.4 },
    'R04_pea:1': { post: 0.5 }, 'R04_pea:4': { post: 0.5 }, 'R05_mattress:4': { post: 0.8 }, 'R05_mattress:7': { post: 1.0 },
    'R06_tall:1': { post: 0.6 }, 'R06_tall:3': { post: 1.2 }, 'R07_night:1': { post: 0.4 }, 'R07_night:4': { post: 0.4 },
    'R08_morning:1': { post: 1.4 }, 'R08_morning:9': { post: 0.6 }, 'R08_morning:10': { post: 0.6 }, 'R09_true:2': { post: 0.4 }, 'R09_true:5': { post: 0.8 },
  },
  tail: 3.8,
};

const FACE_BY_LINE = { 'R03_gate:2': 'surprised', 'R03_gate:5': 'happy', 'R05_mattress:2': 'happy', 'R06_tall:2': 'calm', 'R07_night:3': 'puzzled', 'R08_morning:5': 'calm', 'R08_morning:6': 'sleepy', 'R03_gate:7': 'whisper' };
const EMO = { happy: 'happy', sad: 'sad', whisper: 'whisper' };

export function stageTale({ D, H, stage, cast, world, life }) {
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], Sc = (k) => tl.byId[k], END = tl.duration;
  const R = {}; for (const k of ['R01_search', 'R02_storm', 'R03_gate', 'R04_pea', 'R05_mattress', 'R06_tall', 'R07_night', 'R08_morning', 'R09_true']) R[k.slice(0, 3)] = Sc(k);
  const Y0 = 0.05, mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];
  const v3 = (v) => [v.x, v.y, v.z];

  // ---- props --------------------------------------------------------------------------------------------------------------
  const SX = SEA, RX = ROOM, BEDX = RX + 1, BEDZ = -3.5, MZ = BEDZ - 0.15, BTOP = 1.1, MH = 0.43, NM = 20, TOP = BTOP + 0.02 + NM * MH;
  let bed = null;
  stage.build('room', () => { const b = buildBed(H, {}); bed = H.popup(null, null, { node: b, height: 3.2, x: BEDX, z: BEDZ, yaw: 0, sway: 0, level: true }); });
  const ship = buildShip(H, {}); H.scene.add(ship);
  const bean = buildPea(H, { r: 0.17 }); H.scene.add(bean);
  const mats = Array.from({ length: NM }, (_, k) => { const m = buildMattress(H, { w: 6, h: 0.42, d: 3.6, k }); H.scene.add(m); return m; });
  const quilt = buildQuilt(H, { w: 6.3, d: 3.9 }); H.scene.add(quilt);
  const pillow = buildPillow(H, {}); H.scene.add(pillow);
  const ladder = buildLadder(H, { L: 10.4 }); H.scene.add(ladder);
  const glass = buildCase(H, {}); H.scene.add(glass);
  const caseBean = buildPea(H, { r: 0.17 }); glass.add(caseBean); caseBean.position.set(0, glass.userData.podY, 0);
  const sparks = Array.from({ length: 5 }, (_, i) => { const s = buildSparkle(H, { r: 0.12 + 0.05 * (i % 2) }); glass.add(s); return s; });
  const lanterns = ['king', 'queen'].map((w) => { const l = buildLantern(H); cast[w].arms[1].add(l); l.position.set(0, -1.52, 0.08); return l; });
  const drops = Array.from({ length: 4 }, () => { const d = buildDrop(H); H.scene.add(d); return d; });
  // her blanket in the tall bed: a patchwork card in front of her, pulled up to the chest (it lies and rolls with her)
  const blanket = pcard(H, [[-0.98, 0], [0.98, 0], [1.02, 1.62], [-1.02, 1.62]], QUILT_PAINT, { ppu: 60, edge: 0.012, name: 'blanket' }); cast.pea.tilt.add(blanket); blanket.position.set(0, -0.1, 0.4); blanket.visible = false;
  // the lamps of the night: the lanterns at the gate, the candle by the bed (lit by the night mood only)
  H.lamp(-1.6, 1.5, -2.0, 1.0, 9); H.lamp(0.5, 1.5, -1.5, 1.0, 9); H.lamp(ROOM + 7.6, 2.8, -3.6, 1.3, 14);

  // ---- the times the action lands on ----------------------------------------------------------------------------------------
  const tHop = at('R01_search:2', 0, 1.5);
  const tSail0 = L('R01_search:3').t0 - 0.2, tSail1 = L('R01_search:4').t1 + 0.4;
  const tPrinceIn = L('R02_storm:1').t0 + 0.2, tGate = L('R02_storm:1').t1 + 0.5;
  const tFlash = [at('R02_storm:2', 0.72), at('R02_storm:3', 0.12), at('R02_storm:4', 0, -0.2)];
  const tKnock = at('R02_storm:4', 0.5);
  const tOpen = at('R03_gate:1', 0.12);
  const tGoIn = L('R03_gate:6').t0 + 0.2;
  const tPop = [at('R04_pea:1', 0.4), at('R04_pea:1', 0.62), at('R04_pea:1', 0.88)];
  const tPick = L('R04_pea:3').t0 - 0.2, tToc = at('R04_pea:4', 0.58);
  const tM0 = L('R05_mattress:2').t1 + 0.1, tM1 = L('R05_mattress:3').t0 + 0.5, tM2 = L('R05_mattress:5').t0 - 0.4;
  const tQuilt = at('R05_mattress:6', 0.25), tLadder = at('R05_mattress:7', 0.62);
  const tClimb0 = L('R06_tall:3').t0 + 0.2, tClimb1 = L('R06_tall:3').t1 + 0.9;
  const tDown0 = L('R08_morning:1').t0 + 1.4, tDown1 = L('R08_morning:1').t1 + 1.2;
  const tHug = L('R08_morning:9').t0 + 0.3, tJump = L('R08_morning:10').t0 + 0.4;
  const tCase = L('R09_true:5').t0 + 0.2;
  const landAt = (k) => (k === 0 ? tM0 + 0.7 : tM1 + (tM2 - tM1) * (k - 1) / (NM - 2) + 0.55);

  // ---- the sets --------------------------------------------------------------------------------------------------------------
  const castleUp = R.R02.tIn + 1.4, castleDown = R.R04.tIn + 0.2, roomUp = R.R04.tIn + 1.6, roomDown = R.R09.tIn + 0.2, castleUp2 = R.R09.tIn + 1.6;
  stage.wave('sea', 0.3, true);
  stage.wave('sea', R.R02.tIn + 0.2, false);
  stage.wave('castle', castleUp, true);
  stage.wave('castle', castleDown, false);
  stage.wave('room', roomUp, true);
  stage.wave('room', roomDown, false);
  stage.wave('castle', castleUp2, true);
  const shown = (t, a, b) => t >= a && t < b;

  // ---- the cast: each a list of stages [t0, fn(t) -> { p, yaw, face, pose, hide, lie }] -----------------------------------------------
  const A = { king: [], queen: [], prince: [], pea: [] };
  const stg = (who, t0, fn) => A[who].push([t0, fn]);
  const HIDE = () => ({ hide: true, p: [0, -50, 0], yaw: 0 });
  for (const w of Object.keys(A)) stg(w, -1, HIDE);
  const idle = (t, ph = 0) => ({ sway: 1.0 * Math.sin(t * 0.9 + ph), headRoll: 1.5 * Math.sin(t * 0.7 + ph * 2) });
  const stand = (p, yaw, o = {}) => (t) => ({ p, yaw: typeof yaw === 'function' ? yaw(t) : yaw, face: o.face, pose: { ...idle(t, o.ph || 0), ...(typeof o.pose === 'function' ? o.pose(t) : o.pose || {}) } });
  const walk = (a, b, t0, t1, { face, head = {}, yaw = null, bob = 0.07, stepLen = 0.75 } = {}) => (t) => {
    const k = ease.io(clamp((t - t0) / (t1 - t0))), p = mix3(a, b, k), dist = Math.hypot(b[0] - a[0], b[2] - a[2]), s = k * dist / stepLen, mv = t > t0 && t < t1 ? 1 : 0;
    return { p: [p[0], p[1] + mv * bob * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw: yaw ?? deg(Math.atan2(b[0] - a[0], b[2] - a[2])), face,
      pose: { lean: 5 * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 26 * Math.sin(Math.PI * s), 0], armR: [-mv * 26 * Math.sin(Math.PI * s), 0], ...head } };
  };
  const turn = (fn, yaw0, yaw1, t0, dur = 0.6) => (t) => { const s = fn(t); return { ...s, yaw: deg(lerpAngle(rad(yaw0), rad(yaw1), ease.io(clamp((t - t0) / dur)))) }; };
  const hopArc = (a, b, t0, t1, h) => (t) => { const u = clamp((t - t0) / (t1 - t0)), e = ease.io(u); return [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + h * 4 * u * (1 - u), lerp(a[2], b[2], e)]; };
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));

  // R01: the prince on the quay, the hop, on deck while the ship sails
  const SHIP0 = [SX - 8.4, 0, 2.3], SHIP1 = [SX + 9.5, 0, 2.3];
  const shipX = track([[tSail0, SHIP0[0]], [tSail1, SHIP1[0], 'io2']]);
  const shipAt = (t) => [shipX(t), 0.06 * Math.sin(t * 2.1), SHIP0[2]];
  const DECK = [-1.7, 1.37, 0.35];
  const deckAt = (t) => { const s = shipAt(t), roll = 0.035 * Math.sin(t * 1.7); return [s[0] + DECK[0] * Math.cos(roll) - DECK[1] * Math.sin(roll), s[1] + DECK[1] * Math.cos(roll) + DECK[0] * Math.sin(roll), s[2] + DECK[2]]; };
  const QUAY = [SX - 15.2, 1.26, 3.0];
  stg('prince', 0, stand(QUAY, 20, { pose: { headPitch: -4 } }));
  stg('prince', tHop - 0.5, (t) => { const crouch = pulse(t, tHop - 0.5, tHop, 0.25, 0.2), air = clamp((t - tHop) / 0.8); const p = hopArc(QUAY, deckAt(tHop + 0.8), tHop, tHop + 0.8, 1.6)(t);
    return { p, yaw: lerp(20, 70, air), face: air > 0 && air < 1 ? 'happy' : 'calm', pose: { lean: -10 * crouch + 8 * Math.sin(Math.PI * air), armL: [90 * Math.sin(Math.PI * air), 10], armR: [90 * Math.sin(Math.PI * air), 10], y: -0.12 * crouch } }; });
  stg('prince', tHop + 0.8, (t) => ({ p: deckAt(t), yaw: t < tSail0 ? lerp(70, 30, clamp((t - tHop - 0.8) / 0.8)) : 30, face: t > L('R01_search:5').t0 - 0.6 ? 'sad' : 'calm',
    pose: { ...idle(t), armR: t > L('R01_search:3').t0 && t < L('R01_search:4').t0 ? [110, 0] : [6, 0], headYaw: t > L('R01_search:4').t0 && t < L('R01_search:5').t0 ? -20 * Math.sin(t * 0.8) : 0, headPitch: t > L('R01_search:5').t0 - 0.6 ? 10 : -6 } }));   // a hand over his eyes, looking out
  stg('prince', R.R02.tIn + 0.3, HIDE);
  // R02: the prince comes home and goes in at the gate
  const GATE_IN = [0, Y0, -5.4], GATE = [0, Y0, -3.6];
  stg('prince', tPrinceIn, (t) => {
    if (t < tGate) return walk([9.5, Y0, 7.5], GATE, tPrinceIn, tGate, {})(t);
    return walk(GATE, GATE_IN, tGate + 0.5, tGate + 1.6, {})(t);
  });
  stg('prince', tGate + 1.55, HIDE);
  // R02-R03: the girl comes out of the rain to the gate, knocks; steps back when the doors open; goes in
  const PEA_GATE = [0.9, Y0, -3.3], PEA_SPOT = [2.9, Y0, -1.3];
  const tPeaIn = L('R02_storm:3').t0 + 0.6;
  stg('pea', tPeaIn, (t) => { if (t < L('R02_storm:4').t0 - 0.2) return walk([10, Y0, 5], PEA_GATE, tPeaIn, L('R02_storm:4').t0 - 0.3, { face: 'calm' })(t);
    const k = pulse(t, tKnock - 0.15, tKnock + 0.25, 0.08, 0.08) + pulse(t, tKnock + 0.3, tKnock + 0.7, 0.08, 0.08);
    return { p: PEA_GATE, yaw: 180, face: 'calm', pose: { ...idle(t), armR: [70 + 22 * k, 0], lean: 3 * k } }; });
  stg('pea', tOpen + 0.3, (t) => { if (t < tOpen + 1.6) return turn(walk(PEA_GATE, PEA_SPOT, tOpen + 0.3, tOpen + 1.6, { face: 'surprised' }), 180, -55, tOpen + 1.1)(t);
    const sp = D.speaking(t), me = sp && sp.who === 'pea';
    return { p: PEA_SPOT, yaw: -55, face: t < L('R03_gate:4').t0 ? 'calm' : 'happy', pose: { ...idle(t, 1), armL: me ? [30, 10] : [4, 0], armR: me ? [60, 0] : [4, 0], shake: t < L('R03_gate:4').t0 ? [0.01 * Math.sin(t * 47), 0.006 * Math.sin(t * 39)] : null } }; });
  stg('pea', tGoIn, (t) => walk(PEA_SPOT, GATE_IN, tGoIn, tGoIn + 2.4, { face: 'happy' })(t));
  stg('pea', tGoIn + 2.35, HIDE);
  // the king and the queen come out with lanterns
  const KING_SPOT = [-1.7, Y0, -2.7], QUEEN_SPOT = [0.3, Y0, -2.2];
  const tOut0 = tOpen + 0.5;
  stg('king', tOut0, (t) => (t < tOut0 + 1.8 ? turn(walk([-0.5, Y0, -5.6], KING_SPOT, tOut0, tOut0 + 1.8, { head: { armR: [24, 0] } }), 160, 55, tOut0 + 1.2) : stand(KING_SPOT, 55, { pose: { armR: [24, 0] }, ph: 2 }))(t));
  stg('king', tGoIn + 0.6, (t) => walk(KING_SPOT, GATE_IN, tGoIn + 0.6, tGoIn + 2.6, { head: { armR: [24, 0] } })(t));
  stg('king', tGoIn + 2.55, HIDE);
  stg('queen', tOut0 + 0.3, (t) => (t < tOut0 + 2.0 ? turn(walk([0.5, Y0, -5.6], QUEEN_SPOT, tOut0 + 0.3, tOut0 + 2.0, { head: { armR: [24, 0] } }), 180, 60, tOut0 + 1.4) : stand(QUEEN_SPOT, (t) => (t < L('R03_gate:6').t0 + 0.6 ? 60 : t < L('R03_gate:7').t0 - 0.8 ? 30 : lerp(30, 0, clamp((t - L('R03_gate:7').t0 + 0.8) / 0.6))),
    { pose: (t) => (t > L('R03_gate:6').t0 + 0.8 ? { armR: [24, 0], armL: [130, 40], headRoll: 8 * Math.sin(t * 0.6), headPitch: -6 } : { armR: [24, 0] }) }))(t));
  stg('queen', R.R04.tIn + 0.5, HIDE);
  // R04-R06: the queen in the guest room
  const Q_TABLE = [RX - 7.6, Y0, -0.1], Q_BED = [BEDX - 4.4, Y0, -0.5], Q_STACK = [BEDX - 4.8, Y0, 0.3], TABLE = world.TABLE;
  stg('queen', R.R04.tIn + 1.2, (t) => { const look = t > L('R04_pea:3').t0 && t < L('R04_pea:3').t1 ? 40 * Math.sin((t - L('R04_pea:3').t0) * 2.6) : 0;
    if (t < tPick) return stand(Q_TABLE, -40, { pose: { headYaw: 0 } })(t);
    if (t < L('R04_pea:4').t0) return walk(Q_TABLE, Q_BED, tPick + 0.4, L('R04_pea:3').t1, { face: 'whisper', head: { headYaw: look, armR: [50, 0] } })(t);
    const toc = pulse(t, tToc - 0.4, tToc + 0.3, 0.2, 0.2);
    return { p: Q_BED, yaw: lerp(70, 20, clamp((t - L('R04_pea:4').t0) / 2)), face: 'whisper', pose: { ...idle(t), armR: [50 + 30 * toc, 0], lean: 6 * toc } }; });
  stg('queen', R.R05.tIn, (t) => { if (t < L('R05_mattress:2').t1) return walk(Q_BED, Q_STACK, R.R05.tIn + 0.2, R.R05.tIn + 1.6, {})(t);
    let lift = 0; for (let k = 0; k < NM; k++) lift = Math.max(lift, pulse(t, landAt(k) - 0.85, landAt(k) - 0.25, 0.18, 0.2));
    const after = t > L('R05_mattress:5').t0;
    return { p: Q_STACK, yaw: after ? 25 : 55, face: after ? 'happy' : lift > 0.1 ? 'happy' : 'calm', pose: { ...idle(t), armL: [40 + 120 * lift, 10], armR: [40 + 120 * lift, 10], lean: -8 * lift, headPitch: -18 * lift - (after ? 4 : 0), y: 0.05 * lift } }; });
  const Q_R6 = [BEDX - 3.6, Y0, 0.9];
  stg('queen', R.R06.tIn, (t) => (t < L('R06_tall:1').t1 ? turn(walk([RX - 14.5, Y0, -2.0], Q_R6, L('R06_tall:1').t0, L('R06_tall:1').t1 - 0.3, {}), 110, 40, L('R06_tall:1').t1 - 0.6) : stand(Q_R6, (t) => (t < L('R06_tall:3').t0 ? 40 : 55), { pose: (t) => ({ headPitch: t > L('R06_tall:3').t0 ? -14 : 0 }) }))(t));
  stg('queen', R.R07.tIn + 0.4, HIDE);
  // R06-R08: the princess climbs, lies, tosses, climbs down
  const LAD_B = [BEDX + 2.2, Y0, 0.45], LAD_T = [BEDX + 2.2, TOP - 0.1, MZ + 1.8 + 0.06], LAD_TH = Math.atan2(LAD_B[2] - LAD_T[2], LAD_T[1] - LAD_B[1]);
  const ladAt = (u) => { const p = mix3(LAD_B, LAD_T, u); return [p[0], p[1], p[2] + 0.42]; };
  const P_R6 = [BEDX + 1.4, Y0, 1.9], ON_TOP = [BEDX + 1.0, TOP + 0.05, MZ + 0.5];
  const RUNGS = 12;
  stg('pea', R.R06.tIn, (t) => { if (t < L('R06_tall:1').t1) return turn(walk([RX - 14.5, Y0, -1.0], P_R6, L('R06_tall:1').t0 + 0.4, L('R06_tall:1').t1, {}), 105, 0, L('R06_tall:1').t1 - 0.4)(t);
    if (t < tClimb0) return walk(P_R6, ladAt(0), L('R06_tall:2').t1 + 0.1, tClimb0, {})(t);
    if (t < tClimb1) { const v = clamp((t - tClimb0) / (tClimb1 - tClimb0)) * RUNGS, k = Math.floor(v), f = v - k, u = (k + ease.io(clamp(f * 1.6))) / RUNGS, sw = Math.sin(Math.PI * v);
      return { p: ladAt(Math.min(1, u)), yaw: 180, face: 'calm', pose: { armL: [150 + 18 * sw, 8], armR: [150 - 18 * sw, 8], step: sw, lean: -4 } }; }
    const k = clamp((t - tClimb1) / 1.0);
    return { p: mix3(ladAt(1), ON_TOP, ease.io(k)), yaw: lerp(180, 360, ease.io(clamp((t - tClimb1 - 0.4) / 0.8))), face: t > L('R06_tall:4').t0 ? 'happy' : 'calm',
      pose: { ...idle(t), armL: t > L('R06_tall:4').t0 ? [70 + 30 * Math.sin(t * 5), 30] : [8, 0], armR: t > L('R06_tall:4').t0 ? [70 + 30 * Math.sin(t * 5 + 1), 30] : [8, 0], headPitch: 4 } }; });
  // R07: lying on top (on her side, face to the lens, head toward the headboard), tossing
  const LIE = [BEDX + 1.7, TOP + 0.72, MZ + 0.55];
  const tossAt = (t) => { let r = 0; const n2 = L('R07_night:2'), n5 = L('R07_night:5'); r += 0.6 * Math.sin(clamp((t - n2.t0 - 1.4) / 3.6) * TAU * 1.0) * (t > n2.t0 + 1.4 && t < n2.t0 + 5 ? 1 : 0); if (t > n5.t0) r += 0.55 * Math.sin((t - n5.t0) * 2.2) * Math.min(1, (t - n5.t0) / 0.6, Math.max(0, (R.R08.tIn - t) / 0.8)); return r; };
  stg('pea', R.R07.tIn, (t) => ({ p: mix3(ON_TOP, LIE, ease.io(clamp((t - R.R07.tIn - 0.2) / 1.4))), yaw: 0, lie: { roll: tossAt(t), k: ease.io(clamp((t - R.R07.tIn - 0.2) / 1.4)) }, face: t < L('R07_night:2').t0 ? 'sleepy' : t > L('R07_night:3').t0 - 0.3 && t < L('R07_night:3').t1 + 0.5 ? 'puzzled' : 'sleepy', pose: { armL: [44, 8], armR: [52, 14] } }));
  // R08: climbing down; the answer; the hug
  const P_R8 = [BEDX + 3.5, Y0, 2.0], Q_R8 = [BEDX + 0.2, Y0, 2.0], PR_R8 = [BEDX - 2.4, Y0, 1.7];
  stg('pea', R.R08.tIn, (t) => {
    if (t < R.R08.tIn + 1.3) { const k = 1 - ease.io(clamp((t - R.R08.tIn - 0.1) / 1.1)); return { p: mix3(ON_TOP, LIE, k), yaw: 0, lie: { roll: 0, k }, face: 'sleepy', pose: { armL: [44 * k, 8], armR: [52 * k, 14] } }; }
    if (t < tDown0) return { p: mix3(ON_TOP, ladAt(1), ease.io(clamp((t - R.R08.tIn - 1.5) / 1.0))), yaw: lerp(0, 180, ease.io(clamp((t - R.R08.tIn - 1.3) / 0.7))), face: 'sleepy', pose: { armL: [40, 0], armR: [40, 0] } };
    if (t < tDown1) { const v = clamp((t - tDown0) / (tDown1 - tDown0)) * RUNGS, k = Math.floor(v), f = v - k, u = 1 - (k + ease.io(clamp(f * 1.6))) / RUNGS, sw = Math.sin(Math.PI * v);
      return { p: ladAt(Math.max(0, u)), yaw: 180, face: 'sleepy', pose: { armL: [150 + 18 * sw, 8], armR: [150 - 18 * sw, 8], step: sw, lean: -4 } }; }
    if (t < tDown1 + 1.4) return turn(walk(ladAt(0), P_R8, tDown1, tDown1 + 1.4, { face: 'sleepy' }), 180, -70, tDown1 + 0.6)(t);
    const yawn = pulse(t, at('R08_morning:2', 0.45), at('R08_morning:2', 0.95), 0.3, 0.3), hug = clamp((t - tHug) / 0.8);
    const p = mix3(P_R8, [Q_R8[0] + 2.0, Y0, Q_R8[2] + 0.1], ease.io(hug) * 0.7);
    return { p, yaw: lerp(-70, -90, ease.io(hug)), face: yawn > 0.3 ? 'surprised' : t > tHug ? 'happy' : 'sleepy', pose: { ...idle(t, 2), armL: [yawn * 120 + hug * 40, hug * 48], armR: [yawn * 30 + hug * 40, hug * 48], headPitch: -10 * yawn, lean: -4 * yawn + 6 * hug, headRoll: 8 * hug } };
  });
  stg('queen', R.R08.tIn + 0.6, (t) => { const hug = clamp((t - tHug) / 0.8), surprise = t > L('R08_morning:7').t0 && t < L('R08_morning:8').t0;
    return { p: mix3(Q_R8, [Q_R8[0] + 0.55, Y0, Q_R8[2] + 0.1], ease.io(hug)), yaw: lerp(42, 90, ease.io(hug)), face: surprise ? 'surprised' : t > tHug ? 'happy' : 'calm', pose: { ...idle(t, 1), lean: 6 * hug, headRoll: -8 * hug, armL: [hug * 42 + (surprise ? 40 : 0), hug * 52], armR: [hug * 42 + (surprise ? 40 : 0), hug * 52], y: surprise ? 0.05 * pulse(t, L('R08_morning:7').t0 + 0.4, L('R08_morning:7').t0 + 1.2, 0.2, 0.3) : 0 } }; });
  stg('prince', R.R08.tIn + 0.6, (t) => { let y = 0, joy = 0; if (t > tJump) { const u = (t - tJump) / 0.62, n = Math.floor(u); if (n < 4) { const f = u - n; y = 0.7 * 4 * f * (1 - f); joy = 1; } }
    return { p: [PR_R8[0], Y0 + y, PR_R8[2]], yaw: 38, face: t > L('R08_morning:8').t0 ? 'happy' : t > L('R08_morning:7').t0 ? 'surprised' : 'calm', pose: { ...idle(t, 3), armL: [joy * 150, 20 * joy], armR: [joy * 150, 20 * joy] } }; });
  stg('prince', R.R09.tIn + 0.4, HIDE); stg('queen', R.R09.tIn + 0.4, HIDE); stg('pea', R.R09.tIn + 0.4, HIDE);
  // R09: the castle yard by day
  const PR9 = [-0.85, Y0, 3.2], PE9 = [0.85, Y0, 3.2], K9 = [-3.6, Y0, 0.6], Q9 = [3.4, Y0, 0.4];
  const hands = (t) => clamp((t - L('R09_true:2').t0 - 0.3) / 0.8), wave = (t) => (t > L('R09_true:7').t0 - 0.4 ? Math.sin((t - L('R09_true:7').t0) * 7) : null);
  stg('prince', R.R09.tIn + 1.6, (t) => { const w = wave(t); return { p: PR9, yaw: lerp(0, 18, hands(t)), face: 'happy', pose: { ...idle(t, 1), armR: [10 * hands(t), 34 * hands(t)], armL: w !== null ? [150, 18 + 14 * w] : [4, 0] } }; });
  stg('pea', R.R09.tIn + 1.6, (t) => { const w = wave(t); return { p: PE9, yaw: lerp(0, -18, hands(t)), face: 'happy', pose: { ...idle(t, 2), armL: [10 * hands(t), 34 * hands(t)], armR: w !== null ? [150, 18 + 14 * w] : [4, 0] } }; });
  stg('king', R.R09.tIn + 1.6, (t) => { const w = wave(t); return { p: K9, yaw: 20, face: t > L('R09_true:4').t0 ? 'happy' : 'calm', pose: { ...idle(t, 3), armR: w !== null ? [140, 20 + 12 * w] : [6, 0] } }; });
  stg('queen', R.R09.tIn + 1.6, (t) => { const w = wave(t); return { p: Q9, yaw: -20, face: t > L('R09_true:4').t0 ? 'happy' : 'calm', pose: { ...idle(t, 4), armL: w !== null ? [140, 20 + 12 * w] : [6, 0] } }; });
  for (const w of Object.keys(A)) A[w].sort((a, b) => a[0] - b[0]);
  const stateAt = (who, t) => { let fn = A[who][0][1]; for (const [t0, f] of A[who]) { if (t0 <= t) fn = f; else break; } return fn(t); };
  // where the lens finds someone: their last place on stage when they are hidden (a shot keeps being read while the lens leaves it)
  const posAt = (who, t) => { for (let k = 0; k < 60; k++) { const s = stateAt(who, t - k * 0.25); if (!s.hide) return s.p; } for (let k = 1; k < 60; k++) { const s = stateAt(who, t + k * 0.25); if (!s.hide) return s.p; } return [0, 0, 0]; };
  const smooth = (who, t, w = 0.5) => { const o = [0, 0, 0]; for (let i = 0; i < 5; i++) { const p = posAt(who, t - w * i / 4); o[0] += p[0] / 5; o[1] += p[1] / 5; o[2] += p[2] / 5; } return o; };

  // ---- props over time ------------------------------------------------------------------------------------------------------------
  const rise = (t, t0, dur = 0.7) => ease.back(clamp((t - t0) / dur));        // a pop-up from flat (0) to standing (1)
  const BEAN_BOARD = [BEDX - 1.8, BTOP + 0.01, -1.65];
  const _h = new THREE.Vector3();
  const handOf = (who, i = 1) => { const p = cast[who]; p.group.updateMatrixWorld(true); return v3(p.arms[i].localToWorld(_h.set(0, -0.98, 0.12))); };
  const matSlot = (k) => [BEDX, BTOP + 0.02 + k * MH, MZ];
  const M0_FLOOR = [RX - 12.9, Y0, 0.4];
  const props = (t) => {
    const roomOn = shown(t, R.R04.tIn + 1.0, R.R09.tIn + 1.2), seaOn = t < R.R02.tIn + 1.6;
    // the ship rises with the sea, then sails
    ship.visible = seaOn; if (seaOn) { const s = shipAt(t), k = rise(t, 0.9, 1.0) * (1 - clamp((t - R.R02.tIn - 0.3) / 0.9)); ship.position.set(...s); ship.rotation.set(-(1 - k) * Math.PI / 2, 0, 0.035 * Math.sin(t * 1.7)); ship.userData.flag.rotation.y = 0.25 * Math.sin(t * 4.1); }
    // the pea: on the table (R04), in the queen's hand, onto the board
    bean.visible = roomOn && t > tPop[0] - 0.05;
    if (bean.visible) {
      let p = [TABLE[0] - 0.62, TABLE[1], TABLE[2] + 0.3];
      if (t > tPick + 0.4 && t < tToc) p = up(handOf('queen'), -0.18);
      else if (t >= tToc) { const a = up(handOf('queen'), -0.18); p = t < tToc + 0.45 ? hopArc(a, BEAN_BOARD, tToc, tToc + 0.45, 0.5)(t) : BEAN_BOARD; }
      bean.position.set(...p); bean.rotation.set(t < tPop[0] + 0.6 ? -(1 - rise(t, tPop[0], 0.6)) * Math.PI / 2 : 0, 0, 0);
    }
    // the mattresses: the first on the floor by the table (R04), then all of them arcing onto the bed (R05)
    mats.forEach((m, k) => {
      const tl0 = landAt(k), flyT = 0.7, from = k === 0 ? M0_FLOOR : up(stateAt('queen', tl0 - flyT).p, 4.2, 0.6, -0.8);
      m.visible = roomOn && (k === 0 ? t > tPop[2] - 0.05 : t > tl0 - flyT);
      if (!m.visible) return;
      if (t < tl0 - flyT) { m.position.set(...M0_FLOOR); m.rotation.set(-(1 - rise(t, tPop[2], 0.7)) * Math.PI / 2, 0.3, 0); return; }
      const u = clamp((t - (tl0 - flyT)) / flyT), slot = matSlot(k), p = hopArc(from, slot, tl0 - flyT, tl0, 1.4 + k * 0.05)(t);
      m.position.set(...p); m.rotation.set(0, (1 - ease.io(u)) * (k === 0 ? 0.3 : 0.5 * Math.sin(k * 2.3)), quiver(t, tl0, 0.05, 3.5, 6));
    });
    quilt.visible = roomOn && t > tQuilt - 0.8;
    if (quilt.visible) { const u = clamp((t - tQuilt + 0.8) / 0.8); quilt.position.set(BEDX, lerp(TOP + 4, TOP, ease.out(u)), MZ); quilt.rotation.set(0, 0, quiver(t, tQuilt, 0.04, 3, 5)); }
    pillow.visible = roomOn && t > tPop[1] - 0.05;
    if (pillow.visible) {
      const P0 = [TABLE[0] + 0.3, TABLE[1], TABLE[2] - 0.1], P1 = [BEDX - 2.25, TOP + 0.06, MZ - 0.6];
      if (t < tQuilt) { pillow.position.set(...P0); pillow.rotation.set(-(1 - rise(t, tPop[1], 0.6)) * Math.PI / 2, 0.2, 0); }
      else { pillow.position.set(...hopArc(up(P1, 3), P1, tQuilt, tQuilt + 0.6, 0.2)(t)); pillow.rotation.set(0, 0.1, 0); }
    }
    ladder.visible = roomOn && t > tLadder - 0.05;
    if (ladder.visible) { const u = clamp((t - tLadder) / 0.9); ladder.position.set(...LAD_B); ladder.rotation.set(lerp(Math.PI / 2 - 0.05, -LAD_TH, ease.back(u)), 0, 0); }
    // the glass case in the yard (R09), its sparkles
    glass.visible = t > tCase - 0.05 && t > R.R09.tIn;
    if (glass.visible) {
      glass.position.set(6.6, Y0, 4.8); glass.rotation.set(-(1 - rise(t, tCase, 0.8)) * Math.PI / 2, -0.35, 0);
      sparks.forEach((s, i) => { const a = i * 1.26 + t * 0.6, tw = 0.5 + 0.5 * Math.sin(t * 5 + i * 2.1); s.position.set(Math.cos(a) * 0.55, glass.userData.podY + 0.1 + 0.35 * (i % 3) + 0.1 * Math.sin(t * 2 + i), 0.5 + Math.sin(a) * 0.15); s.rotation.z = t * 1.5 + i; s.visible = t > L('R09_true:6').t0 - 0.3 && tw > 0.35; });
      caseBean.rotation.y = t * 0.4;
    }
    // lanterns in the storm; drops from her hair
    lanterns.forEach((l) => { l.visible = shown(t, tOut0 - 0.5, R.R04.tIn); l.rotation.z = 0.12 * Math.sin(t * 2.3); });
    const wet = shown(t, L('R02_storm:4').t0, L('R03_gate:6').t0);
    drops.forEach((d, i) => {
      d.visible = wet && cast.pea.group.visible; if (!d.visible) return;
      const per = 0.9, ph = ((t + i * per / drops.length) % per) / per, hp = cast.pea.headPoint([-0.56, 0.56, -0.62, 0.62][i], [0.62, 0.5, 0.3, 0.2][i], 0.06);
      d.position.set(hp.x, hp.y - ph * 1.6, hp.z + 0.05); d.visible = ph < 0.9;
    });
    // the doors
    let open = 0;
    open = Math.max(open, pulse(t, tGate - 0.6, tGate + 2.6, 0.7, 0.8));
    if (t > tOpen) open = Math.max(open, ease.io(clamp((t - tOpen) / 1.2)) * (t < R.R04.tIn ? 1 : 0));
    if (world.doors) world.doors.forEach((pv, i) => { const sd = i ? 1 : -1; pv.rotation.y = -sd * open * 1.45; });
    if (world.candle) world.candle.flame.rotation.z = 0.08 * Math.sin(t * 9) + 0.05 * Math.sin(t * 13.7);
  };

  // ---- the light ---------------------------------------------------------------------------------------------------------------
  // n: 0 day, 1 dusk, 2 night
  const N = track([[R.R02.tIn + 1.5, 0], [L('R02_storm:1').t0 + 2.4, 1], [L('R02_storm:2').t0 - 1.2, 1], [L('R02_storm:2').t0 + 0.4, 2], [R.R04.tIn + 0.6, 2], [R.R04.tIn + 2.6, 0],
    [R.R07.tIn + 0.2, 0], [R.R07.tIn + 2.4, 2], [R.R08.tIn + 0.2, 2], [R.R08.tIn + 2.4, 0]], 'io');
  let lastLight = '';
  const light = (t) => {
    const n = N(t), fl = Math.max(...tFlash.map((f) => pulse(t, f, f + 0.42, 0.05, 0.3) * (1 - 0.4 * Math.max(0, Math.sin((t - f) * 30)))));
    const key = `${n.toFixed(3)}|${fl.toFixed(3)}`; if (key === lastLight) return; lastLight = key;
    if (fl > 0.01 && n > 1.5) H.mixMood('night', 'day', fl * 0.75);
    else if (n <= 1) H.mixMood('day', 'dusk', n); else H.mixMood('dusk', 'night', n - 1);
  };
  const rainOn = (t) => shown(t, L('R02_storm:2').t0 - 0.6, R.R04.tIn + 1.0);

  // ---- one moment ----------------------------------------------------------------------------------------------------------------
  const update = (t) => {
    light(t); props(t);
    life.rain.mesh.visible = rainOn(t); life.petals.mesh.visible = t > L('R09_true:4').t0 - 0.4;
    const sp = D.speaking(t);
    for (const [who, P] of Object.entries(cast)) {
      const s = stateAt(who, t), g = P.group;
      g.visible = !s.hide; if (s.hide) { g.position.set(0, -50, 0); continue; }
      g.position.set(s.p[0], s.p[1], s.p[2]);
      if (s.lie) { const k = s.lie.k ?? 1; g.rotation.set(s.lie.roll * k, 0, Math.PI / 2 * k); } else g.rotation.set(0, rad(s.yaw), 0);
      if (who === 'pea') blanket.visible = !!s.lie && (s.lie.k ?? 1) > 0.85;
      const me = sp && sp.who === who;
      let face = s.face || 'calm';
      if (me) face = FACE_BY_LINE[sp.line.id] || EMO[sp.seg.emotion] || face;
      P.setFace(face, me ? sp.open : false);
      const pose = { ...(s.pose || {}) }; if (me) pose.headPitch = (pose.headPitch || 0) + 3 * sp.level;
      P.pose(pose);
    }
  };

  // ---- the lens: one continuous path ------------------------------------------------------------------------------------------------
  const headAt = (who, dy = 0, dx = 0) => (t) => { const p = smooth(who, t, 0.4), h = cast[who].height; return [p[0] + dx, p[1] + h * 0.82 + dy, p[2]]; };
  const pinned = (who, tt, dy = 0, dx = 0) => { const p = posAt(who, tt), h = cast[who].height; return [p[0] + dx, p[1] + h * 0.82 + dy, p[2]]; };
  const base = { band: 0.42, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const S = [];
  const shot = (name, t, atp, o = {}) => S.push({ name, t, at: atp, move: 1.8, yaw: 0, pitch: 24, dist: 16, drift: { dist: -0.08, yaw: 0.12 }, ...o });
  const l = (id, k = 0, off = 0) => at(id, k, off);
  // R01
  shot('wide: the sea rises', 0, [SX - 2, 1.5, -1], { move: 0, pitch: 36, dist: 46, drift: { dist: -0.2, yaw: 0.1 } });
  shot('the prince on the quay', l('R01_search:1', 0, -0.8), pinned('prince', l('R01_search:1', 0.5), -0.7, 1.2), { move: 2.6, yaw: 14, pitch: 18, dist: 14, band: 0.46 });
  shot('he hops aboard', l('R01_search:2', 0, -0.4), [SX - 12.5, 2.6, 2.6], { move: 1.8, yaw: 8, pitch: 20, dist: 17 });
  shot('the ship sails', l('R01_search:3', 0, -0.6), (t) => { const s = shipAt(t); return [s[0] + 0.5, 2.4, 1.8]; }, { move: 2.2, yaw: -6, pitch: 24, dist: 25, band: 0.4, drift: { dist: -0.1, yaw: 0.3 } });
  shot('waves and islands', l('R01_search:4', 0, -0.2), (t) => { const s = shipAt(t); return [s[0] - 1, 2.2, -2]; }, { move: 2.4, yaw: 10, pitch: 30, dist: 32, band: 0.38, drift: { dist: -0.1, yaw: -0.3 } });
  shot('the prince sighs', l('R01_search:5', 0, -0.9), headAt('prince', -0.55, 0.3), { move: 1.8, yaw: 22, pitch: 14, dist: 10, band: 0.46, drift: { dist: -0.06, yaw: 0.2 } });
  // R02
  shot('to the castle', R.R02.tIn + 0.3, [0, 4.2, -3], { move: 3.6, yaw: 0, pitch: 30, dist: 44, band: 0.36, drift: { dist: -0.25, yaw: 0.1 } });
  shot('the prince comes home', l('R02_storm:1', 0, -0.2), (t) => mix3([1.0, 4.4, -3.0], headAt('prince', -1.4)(t), 0.25), { move: 2.0, yaw: 8, pitch: 24, dist: 33, band: 0.38 });
  shot('night and thunder', l('R02_storm:2', 0, -0.6), [0, 5.4, -5], { move: 2.4, yaw: -6, pitch: 18, dist: 36, band: 0.36, drift: { dist: -0.2, yaw: 0.15 } });
  shot('rain on the gate', l('R02_storm:3', 0, -0.3), [1.6, 2.8, -2.8], { move: 2.0, yaw: 14, pitch: 18, dist: 21, band: 0.4 });
  shot('a knock', l('R02_storm:4', 0, -0.6), [0.9, 2.6, -3.2], { move: 1.8, yaw: 22, pitch: 16, dist: 13, band: 0.46 });
  // R03
  shot('the doors open', l('R03_gate:1', 0, -0.2), [0.5, 2.6, -2.6], { move: 1.8, yaw: 6, pitch: 20, dist: 18, band: 0.42 });
  shot('the king', l('R03_gate:2', 0, -0.7), pinned('king', l('R03_gate:2', 0.5), -0.55, 0.2), { move: 1.6, yaw: 26, pitch: 14, dist: 10, band: 0.46 });
  shot('a soaked girl', l('R03_gate:3', 0, -0.5), pinned('pea', l('R03_gate:3', 0.5), -0.9, -0.2), { move: 1.8, yaw: -18, pitch: 14, dist: 11, band: 0.46 });
  shot('I am a real princess', l('R03_gate:4', 0, -0.4), pinned('pea', l('R03_gate:4', 0.5), -0.55, -0.1), { move: 1.4, yaw: -24, pitch: 12, dist: 8.6, band: 0.48 });
  shot('come in, dry off', l('R03_gate:5', 0, -0.5), pinned('queen', l('R03_gate:5', 0.5), -0.55, 0.2), { move: 1.6, yaw: 24, pitch: 13, dist: 9.6, band: 0.46 });
  shot('in she goes', l('R03_gate:6', 0, -0.2), [0.4, 2.6, -2.4], { move: 1.8, yaw: 4, pitch: 20, dist: 17, band: 0.42 });
  shot('the queen winks', l('R03_gate:7', 0, -0.9), pinned('queen', l('R03_gate:7', 0.5), -0.5), { move: 1.6, yaw: 2, pitch: 12, dist: 7.6, band: 0.5, drift: { dist: -0.05, yaw: 0.1 } });
  // R04
  shot('to the guest room', R.R04.tIn + 0.3, [RX, 5.2, -3], { move: 3.8, yaw: 0, pitch: 28, dist: 44, band: 0.36, drift: { dist: -0.25, yaw: 0.08 } });
  shot('three things', l('R04_pea:1', 0, -0.4), [RX - 9.0, 2.0, 0.0], { move: 2.0, yaw: 8, pitch: 22, dist: 15, band: 0.46 });
  shot('a tiny pea', l('R04_pea:2', 0, -0.3), [TABLE[0] - 0.5, TABLE[1] + 0.3, TABLE[2] + 0.3], { move: 1.6, yaw: 6, pitch: 22, dist: 6.6, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } });
  shot('a big soft mattress', l('R04_pea:2', 0.55), [M0_FLOOR[0], 1.0, M0_FLOOR[2]], { move: 1.5, yaw: 10, pitch: 24, dist: 12, band: 0.46 });
  shot('the queen looks round', l('R04_pea:3', 0, -0.3), headAt('queen', -1.0), { move: 1.8, yaw: 10, pitch: 18, dist: 14, band: 0.44 });
  shot('tock: on the board', l('R04_pea:4', 0, -0.3), [BEDX - 2.6, 2.2, -1.2], { move: 1.6, yaw: 14, pitch: 18, dist: 10.5, band: 0.46, focus: BEAN_BOARD });
  // R05
  const stackTop = (t) => { let n = 0; for (let k = 0; k < NM; k++) if (t > landAt(k)) n = k + 1; return BTOP + n * MH; };
  const stackH = track(Array.from({ length: NM + 1 }, (_, k) => [k === 0 ? tM0 - 0.5 : landAt(k - 1), BTOP + k * MH]).sort((a, b) => a[0] - b[0]), 'io');
  shot('before the bed', R.R05.tIn + 0.1, [BEDX - 2.5, 2.8, -1.6], { move: 1.8, yaw: 6, pitch: 22, dist: 21, band: 0.4 });
  shot('shall we stack them?', l('R05_mattress:2', 0, -0.5), pinned('queen', l('R05_mattress:2', 0.5), -0.6, 0.6), { move: 1.6, yaw: 22, pitch: 14, dist: 10.5, band: 0.46 });
  shot('one by one', l('R05_mattress:3', 0, -0.5), (t) => [BEDX - 1.4, 1.2 + stackH(t) * 0.62, -2.2], { move: 1.8, yaw: 4, pitch: 18, dist: 24, band: 0.4, drift: { dist: 0.12, yaw: 0.15 } });
  shot('twenty!', l('R05_mattress:5', 0, -0.5), [BEDX - 2.4, 5.6, -1.8], { move: 1.8, yaw: 14, pitch: 14, dist: 31, band: 0.44, focus: pinned('queen', l('R05_mattress:5', 0.5), -0.5) });
  shot('the quilt', l('R05_mattress:6', 0, -0.6), [BEDX, TOP + 0.5, MZ], { move: 1.8, yaw: 6, pitch: 30, dist: 15, band: 0.44 });
  shot('as high as the roof: a ladder', l('R05_mattress:7', 0, -0.4), [BEDX + 0.6, 5.4, -2.4], { move: 2.2, yaw: 4, pitch: 14, dist: 36, band: 0.36, drift: { dist: -0.1, yaw: 0.1 } });
  // R06
  shot('bedtime: they come in', R.R06.tIn + 0.2, [RX - 4.5, 3.6, -1.5], { move: 2.0, yaw: 0, pitch: 22, dist: 31, band: 0.38 });
  shot('pea at the bottom, you at the top', l('R06_tall:2', 0, -0.5), [BEDX - 1.2, 2.8, 1.0], { move: 1.8, yaw: 6, pitch: 14, dist: 14, band: 0.44 });
  shot('up the ladder', l('R06_tall:3', 0, -0.2), (t) => { const p = smooth('pea', t, 0.8); return [p[0] - 1.6, p[1] + 2.0, p[2] - 0.4]; }, { move: 1.6, yaw: 8, pitch: 12, dist: 17, band: 0.44, drift: { dist: 0, yaw: 0.1 } });
  shot('so high! good night', l('R06_tall:4', 0, -0.9), pinned('pea', l('R06_tall:4', 0.5), -0.6), { move: 1.8, yaw: 10, pitch: 14, dist: 10, band: 0.46 });
  // R07
  shot('night on the tall bed', R.R07.tIn + 0.2, [BEDX + 0.2, TOP + 0.8, MZ + 0.6], { move: 2.2, yaw: 4, pitch: 24, dist: 15, band: 0.44, drift: { dist: -0.1, yaw: 0.1 } });
  shot('tossing and turning', l('R07_night:2', 0, -0.4), [BEDX - 0.2, TOP + 1.0, MZ + 0.7], { move: 1.8, yaw: 10, pitch: 20, dist: 12, band: 0.44 });
  shot('something hard', l('R07_night:3', 0, -0.6), [BEDX - 0.8, TOP + 1.0, MZ + 0.7], { move: 1.6, yaw: 6, pitch: 16, dist: 8.6, band: 0.48 });
  shot('down to the pea', l('R07_night:4', 0, -0.2), [BEAN_BOARD[0] + 0.3, BEAN_BOARD[1] + 0.5, BEAN_BOARD[2]], { move: 2.8, yaw: 6, pitch: 16, dist: 7.6, band: 0.48, drift: { dist: -0.05, yaw: 0.15 } });
  shot('awake all night', l('R07_night:5', 0, -0.3), [BEDX + 0.4, 5.6, -2.4], { move: 2.4, yaw: -4, pitch: 14, dist: 32, band: 0.38, focus: [BEDX, TOP + 0.6, MZ + 0.6] });
  // R08
  shot('morning: down the ladder', R.R08.tIn + 0.2, (t) => { const p = smooth('pea', t, 0.9); return [p[0] - 2.0, p[1] + 1.8, p[2] - 0.6]; }, { move: 2.2, yaw: 4, pitch: 12, dist: 18, band: 0.42, drift: { dist: 0, yaw: 0.1 } });
  shot('a yawn', l('R08_morning:2', 0, -0.4), pinned('pea', l('R08_morning:2', 0.5), -0.6), { move: 1.6, yaw: -12, pitch: 12, dist: 9.6, band: 0.46 });
  shot('the queen and the prince waited', l('R08_morning:3', 0, -0.3), [BEDX + 0.4, 2.4, 1.2], { move: 1.8, yaw: 2, pitch: 14, dist: 17, band: 0.42 });
  shot('slept well?', l('R08_morning:5', 0, -0.8), pinned('queen', l('R08_morning:5', 0.5), -0.55, 0.4), { move: 1.4, yaw: 22, pitch: 12, dist: 9.4, band: 0.46 });
  shot('no, not a wink', l('R08_morning:6', 0, -0.5), pinned('pea', l('R08_morning:6', 0.5), -0.55, -0.2), { move: 1.4, yaw: -22, pitch: 12, dist: 9.0, band: 0.46, drift: { dist: -0.05, yaw: -0.1 } });
  shot('the queen is amazed', l('R08_morning:7', 0, -0.4), pinned('queen', l('R08_morning:7', 0.5), -0.6, 0.4), { move: 1.5, yaw: 20, pitch: 12, dist: 10.5, band: 0.46 });
  shot('a real princess!', l('R08_morning:8', 0, -0.5), pinned('queen', l('R08_morning:8', 0.5), -0.7, 0.9), { move: 1.5, yaw: 16, pitch: 12, dist: 12.5, band: 0.46 });
  shot('a big hug', l('R08_morning:9', 0, -0.4), [BEDX + 1.6, 2.4, 2.0], { move: 1.6, yaw: 4, pitch: 12, dist: 12, band: 0.44 });
  shot('the prince hops', l('R08_morning:10', 0, -0.4), [BEDX, 2.4, 1.6], { move: 1.6, yaw: -2, pitch: 14, dist: 17, band: 0.42 });
  // R09
  shot('to the castle yard', R.R09.tIn + 0.3, [0, 4.0, -1], { move: 3.8, yaw: 0, pitch: 28, dist: 40, band: 0.36, drift: { dist: -0.25, yaw: 0.1 } });
  shot('side by side', l('R09_true:1', 0, -0.2), [0, 2.4, 2.6], { move: 2.0, yaw: 2, pitch: 16, dist: 16, band: 0.42 });
  shot('hand in hand', l('R09_true:2', 0, -0.3), [0, 2.0, 3.2], { move: 1.6, yaw: 4, pitch: 14, dist: 11, band: 0.46 });
  shot('found her at last', l('R09_true:3', 0, -0.6), pinned('prince', l('R09_true:3', 0.5), -0.55, 0.3), { move: 1.5, yaw: -14, pitch: 12, dist: 9.4, band: 0.46 });
  shot('petals and smiles', l('R09_true:4', 0, -0.3), [0.4, 3.0, 1.2], { move: 2.0, yaw: 0, pitch: 20, dist: 25, band: 0.4, drift: { dist: -0.12, yaw: 0.12 } });
  shot('the pea went to a museum', l('R09_true:5', 0, -0.3), [6.6, 2.2, 4.8], { move: 1.8, yaw: -16, pitch: 16, dist: 11, band: 0.46 });
  shot('it sparkles', l('R09_true:6', 0, -0.3), [6.6, 2.6, 4.8], { move: 1.6, yaw: -18, pitch: 14, dist: 6.4, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } });
  shot('goodbye', l('R09_true:7', 0, -0.8), [1.2, 3.0, 1.6], { move: 2.0, yaw: 0, pitch: 22, dist: 28, band: 0.4, drift: { dist: 0.2, yaw: 0.05 } });

  // a shot is read only until the next one has fully arrived (the lib camera evaluates every earlier shot each step):
  // past that, a moving aim is held, computed once, so a long film stays cheap to step and seek
  S.sort((a, b) => a.t - b.t);
  S.forEach((s, i) => {
    const nx = S[i + 1]; if (!nx) return; const tEnd = nx.t + (nx.move ?? 1.8) + 0.02;
    for (const key of ['at', 'focus']) { const f = s[key]; if (typeof f !== 'function') continue; let held = null; s[key] = (t) => (t > tEnd ? (held ||= f(tEnd)) : f(t)); }
  });

  // ---- the sound -------------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, R.R02.tIn + 2.5, { gain_db: -3, fadeIn: 1.2, fadeOut: 2.0 });
  D.loop('music.home', 0.4, R.R02.tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.wolf', L('R02_storm:2').t0 - 0.8, L('R03_gate:5').t0, { gain_db: -9, fadeIn: 1.8, fadeOut: 2.0 });
  D.loop('amb.birds_day', R.R04.tIn + 1.0, R.R07.tIn + 0.5, { gain_db: -9, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', L('R05_mattress:3').t0 - 0.4, L('R05_mattress:5').t1 + 0.6, { gain_db: -6, fadeIn: 1.0, fadeOut: 1.4 });
  D.loop('amb.birds_day', R.R08.tIn + 1.0, END - 0.3, { gain_db: -8, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', L('R08_morning:8').t0 + 0.4, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(R.R02.tIn + 0.2, 3, 'paper.fold_down'); flaps(castleUp, 3); flaps(castleDown, 3, 'paper.fold_down'); flaps(roomUp, 3); flaps(roomDown, 3, 'paper.fold_down'); flaps(castleUp2, 3);
  D.sound('wc.boing', tHop + 0.05, { gain_db: -6 }); D.sound('paper.pat', tHop + 0.8, { gain_db: 0 });
  for (let k = 0; k < 7; k++) D.sound('foot.pig.grass', tPrinceIn + 0.4 + k * 0.62, { gain_db: -6 });
  tFlash.forEach((f) => D.sound('amb.gust', f - 0.1, { gain_db: -4 }));
  for (let k = 0; k < 6; k++) D.sound('foot.pig.grass', tPeaIn + 0.4 + k * 0.6, { gain_db: -7 });
  D.sound('build.brick', tKnock, { gain_db: -6 }); D.sound('build.brick', tKnock + 0.45, { gain_db: -7 });
  D.sound('tn.squeak', tOpen + 0.05, { gain_db: -4, rate: 0.7 });
  tPop.forEach((tp) => D.sound('ui.pop', tp, { gain_db: -4 }));
  D.sound('wg.tiptoe', L('R04_pea:3').t0 + 0.2, { gain_db: -3 });
  D.sound('ui.pop', tToc + 0.42, { gain_db: -1 });
  for (let k = 0; k < NM; k++) D.sound('paper.pat', landAt(k), { gain_db: -2 - (k % 3) });
  D.sound('sm.paper_rustle', tQuilt, { gain_db: -1 });
  D.sound('wolf.flop', tLadder + 0.75, { gain_db: -4 });
  for (let k = 0; k < RUNGS; k += 2) D.sound('paper.pat', tClimb0 + (tClimb1 - tClimb0) * (k + 0.6) / RUNGS, { gain_db: -8 });
  D.sound('tn.rustle', L('R07_night:2').t0 + 1.4, { gain_db: -4 }); D.sound('tn.rustle', L('R07_night:2').t0 + 3.2, { gain_db: -5 }); D.sound('tn.rustle', L('R07_night:5').t0 + 0.6, { gain_db: -5 });
  D.sound('spk.bird_finch', R.R08.tIn + 1.0, { gain_db: -5 }); D.sound('spk.bird_robin', R.R08.tIn + 3.0, { gain_db: -6 });
  for (let k = 0; k < 4; k++) D.sound('wc.boing', tJump + k * 0.62 + 0.05, { gain_db: -9 - k });
  D.sound('ui.pop', tCase + 0.1, { gain_db: -3 }); D.sound('spk.bird_finch', R.R09.tIn + 2.2, { gain_db: -5 });

  const speakerPoint = (who) => { const P = cast[who]; return [[0, 0.56, 0.2], [-0.3, 0.66, 0.2], [0.3, 0.66, 0.2], [0, 0.3, 0.26]].map((p) => v3(P.headPoint(p[0], p[1], p[2], new THREE.Vector3()))); };
  return { update, shots: S, base, shake: null, speakerPoint, stateAt, spots: { gate: GATE, ladderBase: LAD_B, top: ON_TOP, bean: BEAN_BOARD } };
}
