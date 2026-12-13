// 브레멘 음악대 / staging: where the cast stands, what it does, the lens and the light at every moment, as pure functions
// of the tale time (every time is read from the timeline, so a re-timed line moves its action with it).
//   R01 mill · R02 bush · R03 wall · R04 cottage roof · R05 meadow · R06 woods at nightfall · R07 the tower ·
//   R08 the window / the robbers' room · R09 the song and the crash · R10 the dark room · R11 morning
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { filmCamera } from '../../lib/camera.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.2,
  leads: { R02_dog: 5.6, R03_cat: 5.6, R04_rooster: 5.2, R05_practice: 4.6, R06_forest: 4.8, R07_tower: 5.4, R08_window: 2.6, R09_blast: 2.4, R10_night: 3.0, R11_home: 3.4 },
  pads: { 'R07_tower:5': { post: 1.0 }, 'R07_tower:6': { post: 0.8 }, 'R09_blast:3': { post: 1.4 }, 'R09_blast:5': { post: 1.0 }, 'R10_night:7': { post: 0.4 }, 'R10_night:9': { post: 0.3 }, 'R10_night:11': { post: 0.4 }, 'R10_night:14': { post: 0.8 }, 'R11_home:3': { post: 0.6 } },
  tail: 4.0,
};
// the face each 톡톡 emotion asks for, per speaker
const EMO = { happy: 'happy', sad: 'sad', toneup: 'wow', whisper: 'look', tonedown: 'look' };

export function stageTale({ D, H, stage, world, cast }) {
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], SC = (k) => tl.byId[k], END = tl.duration;
  const { donkey, dog, cat, rooster, miller, boss, robber, robber3 } = cast;
  const room = world.room, roadZ = (x, dz = 0) => world.roadAt(x) + dz;
  const R = (k) => SC(k).tIn, F = (k) => SC(k).tFirst, O = (k) => SC(k).tOut;
  const G = (x, dz = 0, y = 0) => [x, y, roadZ(x, dz)];          // a place on the road
  const tw = world.tower, TX = tw[0], TZ = tw[2];
  const yD = donkey.backY, yG = yD + dog.backY, yC = yG + cat.backY;

  // ---- blocking: per actor, keys [t, [x, y, z], yaw (deg; 0 = toward the lens, 90 = walking right)] --------------------
  const B = {
    donkey: [[0, G(-32.6, 0.4), 90], [at('R01_mill:6', 1, 0.6), G(-32.6, 0.4), 90], [F('R02_dog') - 0.4, G(-22.6, 0.4), 90],
      [at('R02_dog:6', 1, 0.8), G(-22.6, 0.4), 90], [F('R03_cat') - 0.4, G(-12.3, 0.5), 90],
      [at('R03_cat:6', 1, 0.8), G(-12.3, 0.5), 90], [F('R04_rooster') - 0.4, G(-1.4, 0.7), 90],
      [at('R04_rooster:7', 1, 0.6), G(-1.4, 0.7), 90], [F('R05_practice') - 0.3, G(9.6, 0.3), 20],
      [O('R05_practice'), G(9.6, 0.3), 20], [F('R06_forest') + 1.0, G(21.5, 0.6), 90], [at('R06_forest:4', 1), G(24.2, 0.6), 90],
      [at('R06_forest:7', 0), G(24.2, 0.6), 90], [F('R07_tower') - 0.2, G(37.6, 1.6), 90], [at('R07_tower:3', 1), G(38.6, 1.6), 90],
      [at('R07_tower:4', 0, 0.2), [TX + 0.4, 0, TZ + 2.6], 150], [at('R07_tower:4', 0.8), [TX, 0, TZ], -90],
      [at('R09_blast:3', 0.55), [TX, 0, TZ], -90], [at('R09_blast:3', 0.72), [room.windowIn[0] - 1.4, 0, room.windowIn[2] + 0.4], -100],
      [at('R09_blast:5', 0, -0.3), [room.table[0] + 1.9, 0, room.table[2] + 1.2], -40],
      [O('R09_blast') + 0.4, room.straw, 200], [at('R10_night:11', 0, 0.8), room.straw, 200], [at('R10_night:11', 0, 1.1), room.straw, 140], [at('R10_night:12', 1, 0.5), room.straw, 200],
      [R('R11_home'), [room.centre[0] - 0.4, 0, room.centre[2] + 0.4], 20]],
    dog: [[0, [-19.6, 0, -2.4], 0], [at('R02_dog:3', 0, 0.2), [-19.6, 0, -2.4], 0], [at('R02_dog:3', 0.9), G(-20.6, 0.9), -90],
      [at('R02_dog:6', 1, 0.8), G(-20.6, 0.9), -90], [at('R02_dog:6', 1, 1.6), G(-20.6, 0.9), 90], [F('R03_cat') - 0.2, G(-10.4, 0.9), 90],
      [at('R03_cat:6', 1, 0.8), G(-10.4, 0.9), 90], [F('R04_rooster') - 0.2, G(0.6, 1.0), 90],
      [at('R04_rooster:7', 1, 0.6), G(0.6, 1.0), 90], [F('R05_practice') - 0.2, G(11.3, 0.7), 10],
      [O('R05_practice'), G(11.3, 0.7), 10], [F('R06_forest') + 1.2, G(23.4, 0.9), 90], [at('R06_forest:7', 0), G(25.6, 0.9), 90],
      [F('R07_tower') - 0.1, G(39.6, 1.9), 90], [at('R07_tower:5', 0, 0.2), G(39.8, 1.9), 90], [at('R07_tower:5', 0.3), [TX + 0.6, 0, TZ + 1.8], 200],
      [at('R07_tower:5', 0.42), [TX, yD, TZ], -90], [at('R09_blast:3', 0.55), [TX, yD, TZ], -90], [at('R09_blast:3', 0.72), [room.windowIn[0] - 0.7, 0, room.windowIn[2] - 0.7], -110],
      [at('R09_blast:5', 0, -0.3), [room.table[0] + 1.6, 0, room.table[2] + 0.9], -60],
      [O('R09_blast') + 0.4, [room.door[0] + 0.3, 0, room.door[2]], 90], [at('R10_night:9', 0, 0.6), [room.door[0] + 0.3, 0, room.door[2]], 90],
      [R('R11_home'), [room.centre[0] + 0.8, 0, room.centre[2] + 0.9], -10]],
    cat: [[0, [-7.6, world.wallTop, -3.2], -40], [at('R03_cat:6', 0, 0.6), [-7.6, world.wallTop, -3.2], -40], [at('R03_cat:6', 0.5), G(-8.9, 1.0), -90],
      [at('R03_cat:6', 1, 0.8), G(-8.9, 1.0), -90], [at('R03_cat:6', 1, 1.4), G(-8.9, 1.0), 90], [F('R04_rooster') - 0.1, G(1.9, 1.2), 90],
      [at('R04_rooster:7', 1, 0.6), G(1.9, 1.2), 90], [F('R05_practice') - 0.1, G(12.7, 0.9), 0],
      [O('R05_practice'), G(12.7, 0.9), 0], [F('R06_forest') + 1.4, G(24.9, 1.1), 90], [at('R06_forest:7', 0), G(26.6, 1.1), 90],
      [F('R07_tower'), G(41.2, 2.1), 90], [at('R07_tower:5', 0.5), G(41.4, 2.1), 90], [at('R07_tower:5', 0.75), [TX + 0.5, 0, TZ + 1.4], 200],
      [at('R07_tower:5', 0.9), [TX, yG, TZ], -90], [at('R09_blast:3', 0.55), [TX, yG, TZ], -90], [at('R09_blast:3', 0.72), [room.windowIn[0] - 0.4, 0, room.windowIn[2] + 1.1], -120],
      [at('R09_blast:5', 0, -0.3), [room.table[0] + 0.9, room.tableTop, room.table[2] + 0.2], 0],
      [O('R09_blast') + 0.4, room.hearth, 30], [R('R11_home'), [room.centre[0] + 1.9, 0, room.centre[2] + 0.6], -20]],
    rooster: [[0, [world.ridge.x - 0.8, world.ridge.y, world.ridge.z], 0], [at('R04_rooster:6', 0, 0.8), [world.ridge.x - 0.8, world.ridge.y, world.ridge.z], 0], [at('R04_rooster:6', 0.7), G(3.4, 1.3), -90],
      [at('R04_rooster:7', 1, 0.6), G(3.4, 1.3), -90], [F('R05_practice') - 0.1, G(14.0, 0.8), -10],
      [O('R05_practice'), G(14.0, 0.8), -10], [F('R06_forest') + 1.6, G(26.4, 1.2), 90], [at('R06_forest:5', 0, 0.6), G(27.8, 1.2), 90], [at('R06_forest:5', 0.85), world.treeTop, 20],
      [at('R06_forest:7', 0, 0.2), world.treeTop, 20], [at('R06_forest:7', 0.6), G(27.6, 1.2), 90],
      [F('R07_tower') + 0.2, G(42.6, 2.2), 90], [at('R07_tower:6', 0, 0.4), G(42.8, 2.2), 90], [at('R07_tower:6', 0.3), [TX + 0.6, 2.4, TZ + 1.0], 200],
      [at('R07_tower:6', 0.5), [TX, yC, TZ], -90], [at('R09_blast:3', 0.55), [TX, yC, TZ], -90], [at('R09_blast:3', 0.72), [room.windowIn[0] - 0.2, 0, room.windowIn[2] - 0.2], -120],
      [at('R09_blast:5', 0, -0.3), [room.table[0] + 1.3, room.tableTop, room.table[2] - 0.2], -30],
      [O('R09_blast') + 0.4, room.beam, 10], [R('R11_home'), [room.centre[0] + 3.0, 0, room.centre[2] + 0.3], -30]],
    miller: [[0, G(-30.0, 0.0), -35]],
    boss: [[0, [room.table[0], 0, room.table[2] - 1.2], 0], [at('R09_blast:4', 0, 0.4), [room.table[0], 0, room.table[2] - 1.2], 0], [at('R09_blast:4', 's1', 1.0), [room.door[0], 0, room.door[2]], -90], [at('R09_blast:4', 's2', 1.0), [room.doorOut[0] - 4, 0, room.doorOut[2] + 1.5], -90],
      [at('R10_night:15', 0, 0.2), [room.doorOut[0] - 10.5, 0, room.doorOut[2] + 3.6], 60]],
    robber: [[0, [room.table[0] - 2.0, 0, room.table[2] - 0.2], 45], [at('R09_blast:4', 0, 0.6), [room.table[0] - 2.0, 0, room.table[2] - 0.2], 45], [at('R09_blast:4', 's1', 0.6), [room.door[0], 0, room.door[2]], -90], [at('R09_blast:4', 's2', 0.8), [room.doorOut[0] - 4.5, 0, room.doorOut[2] + 0.5], -90],
      [at('R10_night:4', 0, 0.2), [room.doorOut[0] - 3, 0, room.doorOut[2]], 90], [at('R10_night:4', 0.7), [room.door[0] - 0.2, 0, room.door[2]], 90], [at('R10_night:5', 0.5), [room.hearth[0] + 0.6, 0, room.hearth[2] + 0.9], 210],
      [at('R10_night:7', 0, 0.9), [room.hearth[0] + 0.6, 0, room.hearth[2] + 0.9], 210], [at('R10_night:8', 0.6), [room.door[0] + 1.6, 0, room.door[2] - 0.2], 260],
      [at('R10_night:9', 0, 0.8), [room.door[0] + 1.6, 0, room.door[2] - 0.2], 260], [at('R10_night:10', 0.7), [room.straw[0] - 1.6, 0, room.straw[2] + 0.4], 110],
      [at('R10_night:11', 0, 1.1), [room.straw[0] - 1.6, 0, room.straw[2] + 0.4], 110], [at('R10_night:12', 0.6), [room.centre[0] - 1.0, 0, room.centre[2] + 0.6], 250],
      [at('R10_night:14', 0, 0.2), [room.centre[0] - 1.0, 0, room.centre[2] + 0.6], 250], [at('R10_night:14', 1, 0.3), [room.door[0], 0, room.door[2]], 270], [at('R10_night:15', 0, 0.4), [room.doorOut[0] - 9, 0, room.doorOut[2] + 2.4], 250],
      [at('R10_night:15', 1), [room.doorOut[0] - 9.3, 0, room.doorOut[2] + 2.6], 100]],
    robber3: [[0, [room.table[0] + 2.0, 0, room.table[2] - 0.3], -45], [at('R09_blast:4', 0, 0.8), [room.table[0] + 2.0, 0, room.table[2] - 0.3], -45], [at('R09_blast:4', 's2', 0.2), [room.door[0], 0, room.door[2]], -90], [at('R09_blast:4', 's2', 1.4), [room.doorOut[0] - 5, 0, room.doorOut[2] + 2.5], -90],
      [at('R10_night:15', 0, 0.2), [room.doorOut[0] - 11.2, 0, room.doorOut[2] + 1.6], 80]],
  };
  // who is on the page when (hidden otherwise)
  const SHOW = {
    donkey: [[0, 1]], dog: [[0, 0], [at('R02_dog:2', 0, 0.2), 1]], cat: [[0, 0], [R('R03_cat'), 1]], rooster: [[0, 0], [R('R04_rooster'), 1]],
    miller: [[0, 1], [R('R02_dog') + 3.5, 0]], boss: [[0, 0], [R('R08_window'), 1], [at('R09_blast:4', 1, 0.5), 0], [R('R10_night') + 1, 0], [at('R10_night:15', 0), 1]],
    robber: [[0, 0], [R('R08_window'), 1], [at('R09_blast:4', 1, 0.5), 0], [at('R10_night:4', 0), 1]], robber3: [[0, 0], [R('R08_window'), 1], [at('R09_blast:4', 1, 0.5), 0], [at('R10_night:15', 0), 1]],
  };
  const tracks = {}, dist = {};
  for (const [id, keys0] of Object.entries(B)) {
    keys0.sort((a, b) => a[0] - b[0]);
    const keys = [keys0[0]];
    for (let i = 1; i < keys0.length; i++) {
      const a = keys[keys.length - 1], b = keys0[i], d = Math.hypot(b[1][0] - a[1][0], b[1][2] - a[1][2]) + Math.abs(b[1][1] - a[1][1]), go = Math.max(1.2, d / 1.4);
      if (b[0] - a[0] > go + 0.6) keys.push([b[0] - go, a[1], a[2]]);
      keys.push(b);
    }
    B[id] = keys;
    for (let i = 1; i < keys.length; i++) if (keys[i][0] <= keys[i - 1][0]) keys[i][0] = keys[i - 1][0] + 0.05;
    tracks[id] = track(keys.map(([t, p, y]) => [t, [p[0], p[1], p[2], y]]), 'io');
    // distance walked so far (a table every 1/20 s): the gait's phase
    const tb = [0]; let prev = tracks[id](0), acc = 0;
    for (let k = 1; k <= Math.ceil(END * 20); k++) { const p = tracks[id](k / 20); acc += Math.hypot(p[0] - prev[0], p[2] - prev[2]); tb.push(acc); prev = p; }
    dist[id] = (t) => { const f = clamp(t * 20, 0, tb.length - 1), i = Math.floor(f); return tb[i] + ((tb[Math.min(tb.length - 1, i + 1)] ?? tb[i]) - tb[i]) * (f - i); };
  }
  const show = Object.fromEntries(Object.entries(SHOW).map(([k, v]) => [k, steps(v)]));
  const posAt = (id, t) => tracks[id](t);
  const speedAt = (id, t) => { const a = tracks[id](t - 0.06), b = tracks[id](t + 0.06); return Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.12; };
  const climbAt = (id, t) => { const a = tracks[id](t - 0.06), b = tracks[id](t + 0.06); return (b[1] - a[1]) / 0.12; };

  // ---- the sets and the light -------------------------------------------------------------------------------------------
  stage.wave('village', 0.3, true);
  stage.wave('woods', R('R06_forest') + 0.6, true);
  stage.wave('house', R('R07_tower') + 0.4, true, { spread: 1 });
  const NIGHT = track([[F('R06_forest') + 2, 0], [at('R06_forest:2', 0.2), 0.5], [at('R06_forest:2', 1), 1], [R('R11_home') + 0.2, 1], [R('R11_home') + 3.0, 0]], 'io');
  const tOut = at('R09_blast:5', 0.78);                                       // "불을 끄고"
  const LAMP = track([[R('R07_tower'), 0], [R('R07_tower') + 2, 1], [tOut - 0.1, 1], [tOut + 0.3, 0]], 'io');
  const EMB = track([[R('R07_tower'), 0], [R('R07_tower') + 2, 0.6], [R('R11_home'), 0.6], [R('R11_home') + 2, 0]], 'io');
  const MOON = track([[tOut, 0], [tOut + 1.0, 1], [R('R11_home'), 1], [R('R11_home') + 1.5, 0]], 'io');
  const DOOR = track([[at('R09_blast:4', 0, 0.2), 0], [at('R09_blast:4', 0, 0.8), 1, 'back'], [at('R09_blast:5', 0), 1], [at('R09_blast:5', 0.6), 0], [at('R10_night:4', 0.3), 0], [at('R10_night:4', 0.6), 0.8],
    [at('R10_night:5', 0), 0.8], [at('R10_night:5', 0.6), 0.3], [at('R10_night:14', 0.6), 0.3], [at('R10_night:14', 1), 1, 'back'], [at('R10_night:15', 1), 1], [at('R10_night:16', 0.5), 0], [R('R11_home') + 2, 0], [at('R11_home:2', 0.5), 1]], 'io');

  // ---- the lens -----------------------------------------------------------------------------------------------------------
  const HEAD = { donkey: 3.0, dog: 1.8, cat: 1.4, rooster: 1.45, miller: 2.4, boss: 2.7, robber: 2.4, robber3: 2.3 };
  const SIZE = { donkey: 9.5, dog: 7.0, cat: 6.4, rooster: 6.4, miller: 9.0, boss: 9.0, robber: 8.6, robber3: 8.6 };
  const headOf = (id) => (t) => { const p = posAt(id, t); return [p[0], p[1] + HEAD[id] * 0.82, p[2]]; };
  const mid = (ids, dy = 1.0) => (t) => { const s = [0, 0, 0]; for (const id of ids) { const p = posAt(id, t); s[0] += p[0] / ids.length; s[1] += (p[1] + dy) / ids.length; s[2] += p[2] / ids.length; } return s; };
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const NIGHT_EXP = 1.32, IN_EXP = 1.08;
  const shots = [];
  const shot = (t, o) => shots.push({ t, move: 1.6, drift: { dist: -0.08, yaw: 0.15 }, ...o });
  const wideOf = { R01_mill: { at: [-32.5, 2.0, -0.5], yaw: 6, pitch: 30, dist: 26 }, R02_dog: { at: [-21, 1.4, 1.0], yaw: -4, pitch: 26, dist: 19 }, R03_cat: { at: [-10, 1.8, -0.8], yaw: 4, pitch: 24, dist: 19 },
    R04_rooster: { at: [1.8, 2.6, -1.5], yaw: 3, pitch: 24, dist: 22 }, R05_practice: { at: [12, 1.2, 2.2], yaw: 0, pitch: 22, dist: 15 }, R06_forest: { at: [25, 2.4, 0], yaw: 0, pitch: 26, dist: 26 },
    R07_tower: { at: [42, 2.6, -3], yaw: 18, pitch: 26, dist: 28 } };
  const exterior = (k) => ['R08_window', 'R09_blast'].includes(k) ? NIGHT_EXP : null;
  // the tower and the window, from the front right
  const towerShot = (dy = 2.6, dist = 12, yaw = 42, pitch = 18) => ({ at: [TX - 0.6, dy, TZ + 0.3], yaw, pitch, dist, exposure: NIGHT_EXP });
  // inside: the lens looks in from where the front wall stands (wild)
  const inside = (atp, dist = 10, yaw = 0, pitch = 12, o = {}) => ({ at: atp, yaw, pitch, dist, wild: true, exposure: IN_EXP, ...o });

  // per line: a shot on the speaker, or the scene's framing for the narrator
  const lineShot = {};
  const inRoom = (t) => (t >= at('R08_window:2', 0, -0.3) && t < at('R08_window:5', 0, -0.5)) || (t >= at('R09_blast:3', 0.72) && t < at('R10_night:15', 0, -0.2)) || (t >= at('R11_home:2', 0, -0.6) && t < at('R11_home:7', 0, -0.4));
  let prevEnd = -1;                                    // the end of the last character's seg: the lens never leaves a speaker early
  for (const S of tl.scenes) {
    const k = S.key;
    if (wideOf[k]) shot(S.tIn + 0.2, { name: `wide: ${k}`, move: Math.max(2.4, S.lead * 0.85), ...wideOf[k], ...(k === 'R06_forest' || k === 'R07_tower' ? { exposure: k === 'R07_tower' ? NIGHT_EXP : 0.82 } : {}) });
    for (const Ln of S.lines) for (const g of Ln.segs) {
      const id = g.who === 'robber' ? 'robber' : g.who, body = !!B[id];
      const t0 = Math.max(g.t0 - 1.45, prevEnd - 0.1), mv = Math.max(0.5, g.t0 + 0.06 - t0), night = t0 > at('R06_forest:2', 0.6) && t0 < R('R11_home') + 2;
      const interior = inRoom(g.t0 + 0.2);
      if (body) {
        const s = SIZE[id], side = (Ln.index % 3) - 1;
        if (id === 'rooster' && k === 'R08_window') shot(t0, { name: `${id}: ${Ln.id}`, move: mv, ...towerShot(yC + 0.9, 7.5, 36, 12) });
        else if (interior) shot(t0, { name: `${id}: ${Ln.id}`, move: mv, ...inside(headOf(id), s * 1.05, side * 10, 10) });
        else shot(t0, { name: `${id}: ${Ln.id}`, move: mv, at: headOf(id), yaw: side * 12, pitch: 14 + (id === 'rooster' && k === 'R04_rooster' ? -6 : 0), dist: s, band: 0.42, ...(night ? { exposure: NIGHT_EXP } : {}) });
        lineShot[Ln.id] = true; prevEnd = g.t1;
      }
    }
  }
  // the narrator's framings: what each line is about
  const N = (id, o, k = 0, off = -0.4) => shot(at(id, k, off), { name: `nar ${id}`, ...o });
  N('R01_mill:2', { at: headOf('donkey'), yaw: 14, pitch: 16, dist: 10 });
  N('R01_mill:3', { at: (t) => { const p = posAt('donkey', t); return [p[0], 1.3, p[2]]; }, yaw: -10, pitch: 12, dist: 9 });
  N('R01_mill:5', { at: mid(['donkey', 'miller'], 1.6), yaw: 4, pitch: 18, dist: 13 });
  N('R02_dog:1', { at: [-20.2, 1.2, 0.2], yaw: 6, pitch: 20, dist: 12 });
  N('R02_dog:3', { at: mid(['donkey', 'dog'], 1.0), yaw: -6, pitch: 18, dist: 11 });
  N('R02_dog:4', { at: headOf('dog'), yaw: 10, pitch: 14, dist: 6.5 });
  N('R03_cat:1', { at: mid(['donkey', 'dog'], 1.2), yaw: 8, pitch: 18, dist: 14 });
  N('R03_cat:2', { at: [-7.6, 2.6, -3.0], yaw: -6, pitch: 12, dist: 9 });
  N('R03_cat:6', { at: mid(['donkey', 'dog', 'cat'], 1.0), yaw: 4, pitch: 18, dist: 13 });
  N('R04_rooster:1', { at: mid(['donkey', 'dog', 'cat'], 1.2), yaw: -6, pitch: 18, dist: 15 });
  N('R04_rooster:2', { at: [world.ridge.x - 0.6, world.ridge.y + 0.5, world.ridge.z], yaw: 4, pitch: 8, dist: 10 });
  N('R04_rooster:6', { at: (t) => { const p = posAt('rooster', t); return [p[0], p[1] + 0.8, p[2]]; }, yaw: 4, pitch: 14, dist: 12 });
  N('R04_rooster:7', { at: mid(['donkey', 'dog', 'cat', 'rooster'], 1.0), yaw: 0, pitch: 18, dist: 14 });
  N('R05_practice:2', { at: mid(['donkey', 'dog', 'cat', 'rooster'], 1.35), yaw: -8, pitch: 14, dist: 13 });
  N('R05_practice:3', { at: mid(['donkey', 'dog', 'cat', 'rooster'], 1.1), yaw: 6, pitch: 20, dist: 14 });
  N('R06_forest:2', { at: [22, 3.6, -4], yaw: -6, pitch: 14, dist: 16, exposure: 0.9 });
  N('R06_forest:3', { at: mid(['donkey', 'dog', 'cat', 'rooster'], 1.0), yaw: 10, pitch: 16, dist: 12, exposure: NIGHT_EXP });
  N('R06_forest:4', { at: mid(['donkey', 'dog', 'cat', 'rooster'], 0.9), yaw: -8, pitch: 14, dist: 10, exposure: NIGHT_EXP });
  N('R06_forest:5', { at: [27.4, 5.0, -1.6], yaw: 8, pitch: 8, dist: 17, exposure: NIGHT_EXP });
  N('R06_forest:7', { at: [33, 2.2, -1.5], yaw: 10, pitch: 20, dist: 22, exposure: NIGHT_EXP }, 0, -0.2);
  N('R07_tower:2', { at: [world.room.window[0] - 0.4, 3.4, world.room.window[2]], yaw: 40, pitch: 10, dist: 13, exposure: NIGHT_EXP });
  N('R07_tower:3', { ...towerShot(1.6, 13, 30, 16) });
  N('R07_tower:4', { ...towerShot(1.4, 11, 38, 14) });
  N('R07_tower:5', { ...towerShot(2.2, 12, 40, 14) });
  N('R07_tower:6', { ...towerShot(2.8, 13, 44, 12) });
  N('R08_window:1', { ...towerShot(yC + 0.8, 8, 34, 10) });
  N('R08_window:2', { ...inside([room.table[0], 1.6, room.table[2]], 9.5, 0, 12) }, 0, -0.2);
  N('R08_window:5', { ...towerShot(yC + 0.2, 9, 46, 14) });
  N('R09_blast:1', { ...towerShot(2.4, 13, 40, 14) });
  N('R09_blast:2', { ...towerShot(2.6, 11, 30, 10) });
  N('R09_blast:3', { ...towerShot(2.6, 12, 46, 12) });
  shots.push({ t: at('R09_blast:3', 0.72), move: 0, name: 'crash: inside', ...inside([room.table[0] + 1.2, 1.3, room.table[2] + 0.4], 11.5, 6, 12), drift: { dist: -0.1, yaw: -0.2 } });
  N('R09_blast:4', { ...inside([room.table[0] - 1.6, 1.4, room.table[2] + 0.3], 11.5, -4, 12) }, 0, -0.2);
  N('R09_blast:5', { ...inside([room.table[0] + 0.6, 1.4, room.table[2] + 0.4], 9.5, 0, 14) });
  N('R10_night:1', { ...inside([room.centre[0], 1.6, room.centre[2] - 0.6], 12.5, 0, 12) }, 0, -0.6);
  N('R10_night:2', { ...inside([room.hearth[0] + 0.4, 0.8, room.hearth[2]], 8.5, -12, 12) });
  N('R10_night:3', { ...inside([room.straw[0] - 0.8, 1.9, room.straw[2]], 10, 10, 10) });
  N('R10_night:4', { ...inside((t) => { const p = posAt('robber', t); return [p[0] + 0.8, 1.6, p[2]]; }, 10, -6, 10) });
  N('R10_night:5', { ...inside([room.hearth[0] + 0.3, 0.9, room.hearth[2] + 0.4], 7.5, -8, 10) });
  N('R10_night:6', { ...inside([room.hearth[0], 0.6, room.hearth[2]], 5.5, -4, 8) });
  N('R10_night:7', { ...inside([room.hearth[0] + 0.4, 1.0, room.hearth[2] + 0.5], 8, 8, 10) });
  N('R10_night:9', { ...inside([room.door[0] + 1.0, 0.9, room.door[2]], 8, -16, 10) });
  N('R10_night:11', { ...inside([room.straw[0] - 1.0, 1.0, room.straw[2]], 8.5, 14, 10) });
  N('R10_night:13', { ...inside([room.beam[0] - 0.6, 3.4, room.beam[2]], 9, 6, 2) });
  N('R10_night:15', { at: [room.doorOut[0] - 7, 1.8, room.doorOut[2] + 2], yaw: -10, pitch: 18, dist: 15, exposure: NIGHT_EXP }, 0, -0.3);
  N('R10_night:18', { at: [world.HOUSE.x - 3, 2.6, world.HOUSE.z + 2], yaw: -8, pitch: 22, dist: 28, exposure: NIGHT_EXP });
  N('R11_home:1', { at: [world.HOUSE.x, 3.0, world.HOUSE.z + 1], yaw: 14, pitch: 22, dist: 30 }, 0, -2.6);
  N('R11_home:2', { ...inside([room.centre[0] + 1.0, 1.3, room.centre[2] + 0.6], 11, 0, 12, { exposure: 0.85 }) }, 0, -0.6);
  N('R11_home:3', { ...inside([room.centre[0] + 1.0, 1.2, room.centre[2] + 0.6], 10, -6, 12, { exposure: 0.85 }) });
  N('R11_home:7', { at: [world.HOUSE.x - 1, 3.0, world.HOUSE.z + 2], yaw: 10, pitch: 26, dist: 34, drift: { dist: 0.35, yaw: -0.2 } });
  shots.push({ t: 0, move: 0, name: 'opening: the mill', at: [-33, 2.2, -1], yaw: 0, pitch: 34, dist: 34, drift: { dist: -0.4, yaw: 0.2 } });
  // interior shots set their own exposure; others in the night get the night exposure
  for (const s of shots) if (s.wild) { s.move = s.move ?? 1.6; }
  // a cut whenever the lens passes through the wall (exterior <-> interior)
  shots.sort((a, b) => a.t - b.t);
  for (let i = 1; i < shots.length; i++) if (!!shots[i].wild !== !!shots[i - 1].wild) shots[i].move = 0;
  const cam = filmCamera(shots, { base });
  const wildAt = steps(shots.map((s) => [s.t, !!s.wild]));

  // ---- one moment ----------------------------------------------------------------------------------------------------------
  const camPos = new THREE.Vector3();
  const beasts = { donkey, dog, cat };
  const lookYaw = (id, p, yaw, t, target) => {        // the head turns toward a point (the lens or the speaker), within reach
    const dx = target[0] - p[0], dz = target[2] - p[2], want = deg(Math.atan2(dx, dz)) - yaw;
    const a = ((want + 540) % 360) - 180; return clamp(a, -80, 80);
  };
  const update = (t) => {
    // the light
    const k = NIGHT(t), dusk = Math.min(1, k * 2), deep = Math.max(0, k * 2 - 1);
    if (k <= 0) H.mixMood('day'); else if (k < 0.5) H.mixMood('day', 'dusk', dusk); else H.mixMood('dusk', 'night', deep);
    world.lamp.intensity = 7 * LAMP(t); world.lanMat.color.setRGB(0.25 + 0.75 * LAMP(t), 0.2 + 0.62 * LAMP(t), 0.12 + 0.36 * LAMP(t));
    const e = EMB(t); world.emberLight.intensity = 2.2 * e * (0.85 + 0.15 * Math.sin(t * 7.3) * Math.sin(t * 3.1)); world.emberMat.color.setRGB(0.4 + 0.6 * e, 0.2 + 0.34 * e, 0.1 + 0.12 * e);
    world.door.rotation.y = -Math.PI / 2 - DOOR(t) * 1.6;
    world.moon.intensity = 5.5 * MOON(t);
    const wild = wildAt(t); for (const m of world.wild) m.visible = !wild;
    for (const s of Object.values(stage.sets)) for (const h of s) h.group.visible = (h.p ?? 0) > 0.015;
    if (world.millWheel) world.millWheel.rotation.z = -t * 0.5;
    world.owl.group.visible = stage.up('woods') > 0.9;
    world.owl.open.visible = !(world.owl.shut.visible = (t % 4.2) > 3.95);
    // the bush shakes before the dog comes out
    if (world.bush) world.bush.sway += 0.06 * pulse(t, at('R02_dog:1', 0.3), at('R02_dog:3', 0.2), 0.2, 0.3) * Math.sin(t * 22);
    // the cast
    cam.place(cam.pose(t)).forEach((v, i) => camPos.setComponent(i, v));
    const sp = D.speaking(t), spk = sp && B[sp.who] ? sp.who : null;
    for (const [id, m] of Object.entries(cast.all)) {
      const vis = show[id](t) ? true : false; m.group.visible = vis; if (!vis) continue;
      const p = posAt(id, t), yaw = p[3], v = speedAt(id, t), vy = climbAt(id, t), d = dist[id](t);
      const air = Math.abs(vy) > 0.4 && p[1] > 0.05 || (Math.abs(vy) > 0.4);
      m.group.position.set(p[0], p[1], p[2]); m.group.rotation.y = rad(yaw);
      const me = spk === id || (id === 'robber' && sp && sp.who === 'robber');
      const target = me || !spk ? [camPos.x, 0, camPos.z] : posAt(spk, t);
      const hy = me || !spk ? lookYaw(id, p, yaw, t, target) : 0.45 * lookYaw(id, p, yaw, t, target) + 0.55 * lookYaw(id, p, yaw, t, [camPos.x, 0, camPos.z]);
      // the face: the line's emotion while speaking, the scene's mood otherwise
      let face = 'look';
      if (me) face = EMO[(sp.seg.emotion || '').split(':')[0]] || 'look';
      face = moodFace(id, t, face, me);
      const open = me ? sp.open : singing(id, t);
      m.setFace(face, open);
      const stride = clamp(v / 1.4), lie = lieAt(id, t);
      if (beasts[id]) {
        const kick = id === 'donkey' ? pulse(t, at('R10_night:11', 0, 0.9), at('R10_night:11', 0, 1.9), 0.15, 0.5) : 0;
        const pounce = id === 'cat' ? pulse(t, at('R10_night:7', 0, 0.2), at('R10_night:7', 0, 1.6), 0.2, 0.6) : id === 'dog' ? pulse(t, at('R10_night:9', 0, 0.3), at('R10_night:9', 0, 1.8), 0.2, 0.6) : 0;
        const hopY = (id !== 'donkey' && air ? 0 : 0) + happyHop(t, id);
        m.pose({ y: hopY + (air ? 0.0 : 0), walk: d * (id === 'donkey' ? 2.6 : id === 'dog' ? 3.6 : 4.4), stride: air ? 0 : stride, lie: lie * (1 - pounce), kick, reach: air ? 30 : pounce * 40,
          headYaw: hy * (lie > 0.5 ? 0.3 : 1), headPitch: (face === 'sad' ? 14 : face === 'sleep' ? 18 : 0) + (me ? 2.5 * sp.level : 0), lean: air ? -12 : 0,
          ear: face === 'sad' || face === 'sleep' ? 34 : face === 'wow' ? -12 : 0, tail: 8 * Math.sin(t * (id === 'dog' ? 9 : 2.2)), tailUp: id === 'dog' && face === 'happy' ? 20 : 0 });
        if (id === 'cat') m.glow.visible = glowEyes(t);
      } else if (id === 'rooster') {
        const flap = air ? 0.5 + 0.5 * Math.sin(t * 26) : (face === 'happy' && me ? 0.25 * (0.5 + 0.5 * Math.sin(t * 9)) : 0) + crowFlap(t);
        m.pose({ y: happyHop(t, id), walk: d * 6, stride: air ? 0 : stride, flap, headYaw: hy, headPitch: (face === 'sad' ? 22 : face === 'sleep' ? 16 : -4) + (me ? 3 * sp.level : 0), crouch: lie * 0.6 });
        if (crowing(t)) m.setFace('happy', true), m.beak.show('crow');
      } else {
        const runK = clamp(v / 2.5);
        m.pose({ walk: d * 3.2, stride: Math.min(1, stride * 1.2), headYaw: hy, headPitch: (face === 'sad' ? 12 : 0) + (me ? 2 * sp.level : 0), lean: runK * 14 + (sneak(id, t) ? 16 : 0),
          armL: armsOf(id, t, 0, runK), armR: armsOf(id, t, 1, runK), y: 0 });
      }
    }
  };
  // ---- the moods of the faces, the songs, the hops ---------------------------------------------------------------------------
  const sadUntil = { donkey: at('R01_mill:5', 0.5), dog: at('R02_dog:6', 0.2), cat: at('R03_cat:4', 0.3), rooster: at('R04_rooster:5', 0.4), miller: END };
  const sleepFrom = at('R09_blast:5', 0.85), wakeAt = { cat: at('R10_night:6', 0.6), dog: at('R10_night:9', 0, 0.2), donkey: at('R10_night:11', 0, 0.6), rooster: at('R10_night:13', 0, 0.8) };
  const moodFace = (id, t, face, me) => {
    if (id in wakeAt && t >= sleepFrom && t < R('R11_home')) {
      if (t < wakeAt[id]) return id === 'cat' && t > at('R10_night:5', 0.3) ? 'look' : 'sleep';
      return t < wakeAt[id] + 2.4 ? 'fierce' : 'look';
    }
    if (me) return face;
    if (sadUntil[id] && t < sadUntil[id] && t > 0) return 'sad';
    if (id === 'dog' && t > at('R02_dog:4', 0) && t < at('R02_dog:4', 1, 0.6)) return 'pant';
    if (['boss', 'robber', 'robber3'].includes(id)) {
      if (t > at('R09_blast:3', 0.7) && t < R('R10_night')) return 'scared';
      if (t > at('R10_night:7', 0) && t < R('R11_home')) return 'scared';
      if (t > at('R10_night:4', 0) && t < at('R10_night:7', 0)) return 'sly';
      return t < at('R08_window:4', 1) ? 'sly' : 'chew';
    }
    if (t > at('R09_blast:5', 0) && t < sleepFrom) return 'chew';
    if (t > at('R06_forest:4', 0) && t < at('R06_forest:5', 0)) return 'sad';
    return t > at('R01_mill:5', 0.5) ? 'happy' : 'look';
  };
  const SING = [[at('R05_practice:2', 0), at('R05_practice:2', 1)], [at('R05_practice:3', 0), at('R05_practice:3', 1)], [at('R09_blast:2', 0), at('R09_blast:3', 0.6)], [at('R11_home:6', 1, 0.2), at('R11_home:7', 1)]];
  const ORDER = { donkey: 0, dog: 1, cat: 2, rooster: 3 };
  const singing = (id, t) => {
    if (!(id in ORDER)) return false;
    for (const [a, b] of SING) if (t >= a && t < b) { const u = (t - a) / (b - a), turn = Math.floor(u * 8) % 4; return (u > 0.5 || turn === ORDER[id]) && (Math.sin(t * 11 + ORDER[id]) > -0.2); }
    return false;
  };
  const crowing = (t) => (t > at('R10_night:13', 0, 1.6) && t < at('R10_night:13', 1)) || (t > at('R11_home:6', 0.75) && t < at('R11_home:6', 1, 0.4)) || (t > at('R04_rooster:2', 0.3) && t < at('R04_rooster:2', 1));
  const crowFlap = (t) => (crowing(t) ? 0.4 + 0.3 * Math.sin(t * 14) : 0);
  const happyHop = (t, id) => { const a = at('R11_home:3', 0), b = at('R11_home:3', 1, 0.5); if (!(id in ORDER) || t < a || t > b) return 0; const ph = (t - a) * 2.4 + ORDER[id] * 0.25; return 0.35 * Math.abs(Math.sin(Math.PI * ph)); };
  const lieAt = (id, t) => { if (!(id in wakeAt)) return 0; if (t < sleepFrom || t >= R('R11_home')) return 0; const k = clamp((t - sleepFrom) / 0.8); return t < wakeAt[id] ? k : t < wakeAt[id] + 2.6 ? 0 : 1 - clamp((t - wakeAt[id] - 2.6) / 0.6) * 0 ; };
  const glowEyes = (t) => t > at('R10_night:5', 0.3) && t < at('R10_night:7', 0, 0.3);
  const sneak = (id, t) => id === 'robber' && t > at('R10_night:4', 0) && t < at('R10_night:7', 0);
  const armsOf = (id, t, i, runK) => {
    if (id === 'robber' && t > at('R10_night:5', 0.5) && t < at('R10_night:7', 0, 0.9)) return i ? [70, 0] : [10, 0];
    // Duck the leader's arms as he bolts past the speaking robber.
    if (id === 'boss' && t > at('R09_blast:4', 0) && t < at('R09_blast:5', 0)) {
      const lower = Math.min(1, (t - at('R09_blast:4', 0)) / 0.25, (at('R09_blast:5', 0) - t) / 0.25);
      return [150 - 117 * lower, 10];
    }
    if (['boss', 'robber', 'robber3'].includes(id) && t > at('R09_blast:3', 0.72) && t < R('R10_night')) return [150, 10];
    if (id === 'boss' && t < at('R08_window:4', 1)) return i ? [40 + 20 * Math.sin(t * 6), 0] : [30, 0];
    if (id === 'miller') return [20, 0];
    return [runK * 40, 0];
  };

  // ---- the sound ---------------------------------------------------------------------------------------------------------------
  const tNight = at('R06_forest:2', 0);
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -4, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, tNight, { gain_db: -7, fadeIn: 2.0, fadeOut: 3.0 });
  D.loop('amb.birds_day', R('R11_home') + 1, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', 0.4, R('R02_dog') + 2, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', R('R02_dog') + 2.5, O('R05_practice'), { gain_db: -6, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.wolf', at('R06_forest:2', 0.5), R('R09_blast') + 1, { gain_db: -9, fadeIn: 2.5, fadeOut: 2.0 });
  D.loop('music.wolf', at('R10_night:4', 0), at('R10_night:15', 0), { gain_db: -9, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', R('R11_home'), END - 0.6, { gain_db: -4, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(R('R06_forest') + 0.6, 3); flaps(R('R07_tower') + 0.4, 2);
  D.sound('tn.rustle', at('R02_dog:1', 0.4), { gain_db: -2 }); D.sound('tn.rustle', at('R02_dog:3', 0.1), { gain_db: -3 });
  for (const k of ['R02_dog', 'R03_cat', 'R04_rooster', 'R05_practice', 'R07_tower']) for (let i = 0; i < 6; i++) D.sound('foot.pig.grass', R(k) + 0.6 + i * 0.5, { gain_db: -6 - i * 0.5 });
  D.sound('wc.boing', at('R03_cat:6', 0.45), { gain_db: -6 }); D.sound('sm.paper_rustle', at('R04_rooster:6', 0.4), { gain_db: -2 }); D.sound('sm.paper_rustle', at('R06_forest:5', 0.6), { gain_db: -3 });
  D.sound('wc.boing', at('R07_tower:5', 0.4), { gain_db: -5 }); D.sound('wc.boing', at('R07_tower:5', 0.88), { gain_db: -6 }); D.sound('sm.paper_rustle', at('R07_tower:6', 0.45), { gain_db: -3 });
  D.sound('build.brick', at('R09_blast:3', 0.7), { gain_db: 2 }); D.sound('house.brick_hold', at('R09_blast:3', 0.73), { gain_db: -1 }); D.sound('wolf.flop', at('R09_blast:3', 0.76), { gain_db: 0 });
  D.sound('sm.scurry', at('R09_blast:4', 's1', 0.2), { gain_db: -1 }); D.sound('sm.scurry', at('R09_blast:4', 's2', 0.5), { gain_db: -3 });
  D.sound('wg.tiptoe', at('R10_night:4', 0.3), { gain_db: -2 }); D.sound('tn.squeak', at('R10_night:7', 0, 0.3), { gain_db: -2 });
  D.sound('wolf.flop', at('R10_night:11', 0, 1.0), { gain_db: 1 }); D.sound('sm.scurry', at('R10_night:14', 0.4), { gain_db: -1 }); D.sound('sm.scurry', at('R10_night:15', 0.3), { gain_db: -4 });
  for (let i = 0; i < 6; i++) D.sound('wc.boing', at('R11_home:3', 0) + i * 0.42, { gain_db: -8 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -5 }); D.sound('spk.bird_robin', R('R11_home') + 1.2, { gain_db: -4 });

  // ---- for the checks ---------------------------------------------------------------------------------------------------------
  const _h = new THREE.Vector3();
  const groupOf = (who) => cast.all[who === 'robber' ? 'robber' : who]?.group || null;
  const speakerPoint = (who) => {
    const m = cast.all[who]; if (!m) return [[0, 0, 0]];
    return [[0, 0, 0], [-0.12, 0.05, 0], [0.12, 0.05, 0], [0, -0.1, 0.08]].map(([x, y, z]) => { const v = m.headPoint(undefined, undefined, undefined, _h); return [v.x + x, v.y + y, v.z + z]; });
  };
  return { update, cam, shots, speakerPoint, groupOf };
}
