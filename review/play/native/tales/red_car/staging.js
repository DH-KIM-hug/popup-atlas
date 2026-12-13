// 나의 빨간 자동차 / staging: where every car, the child and the small folk are, what face they wear, what the sets
// and the lens do, as pure functions of the tale time (keys read at t; nothing integrated frame by frame).
//   R01 room       이현 plays with the red car on the floor; it is always in her hand
//   R02 yard       outside with the car; a butterfly; she runs after it, drops the car, looks round, cries
//   R03 yard/gate  the car alone: it trembles, sets off; the gate of the toy world rises and opens; it rolls through
//   R04 police     the police car chases two toy thieves; hands up; the red car meets it; they go on together
//   R05 fire       the fire engine sprays the burning block house (the flames fold away); it joins them
//   R06 amb        the ambulance opens its door, two dolls tiptoe into the hospital; it joins them
//   R07 long road  four in a row along the long road
//   R08 hill       the red car stops, worn out; the tow truck comes, turns, hooks it: 영차 영차
//   R09 long road  a train: the tow truck in front, the red car on the hook, the others behind
//   R10 playground 이현 at the playground; the cars arrive; she hugs them; they all hop
//   R_bed room     the friends park at the garage by the bed; the red car in her hand; lights out
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { PLACES, ROAD_Z } from './world.js';

const rad = (d) => d * Math.PI / 180;
const SCRIPT = await (await fetch(new URL('./script.json', import.meta.url))).json();

// a line that starts with a recorded sound (the car's 부릉부릉, a siren, 찰칵, the cheer) gets room for it before the words
const VO_PAD = {};
for (const sc of SCRIPT.scenes) for (const ln of sc.lines) {
  const vos = (ln.before || []).filter((b) => b.startsWith('vo:')).map((b) => SCRIPT.vo[b.slice(3)]).filter(Boolean);
  if (vos.length) VO_PAD[ln.id] = { list: vos, pre: Math.max(...vos.map((v, i) => i * 0.9 + v.dur)) + 0.2 };
}
export const STAGING = {
  opening: 3.2,
  leads: { R02_butterfly: 3.6, R03_toyland: 2.4, R04_police: 3.8, R05_fire: 3.4, R06_amb: 3.4, R07_sidebyside: 3.0, R08_tired: 2.8, R09_train: 2.8, R10_hello: 3.6, R_bed: 4.0 },
  pads: Object.fromEntries(Object.entries(VO_PAD).map(([id, v]) => [id, { pre: v.pre }])),
  tail: 4.0,
};

export function stageTale({ D, H, stage, cars, kid, thieves, dolls, fly, world }) {
  const at = D.at, tl = D.timeline, Sc = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const sc = Object.fromEntries(tl.scenes.map((s) => [s.key, s]));
  const t0 = (id, k = 0) => at(id, k), t1 = (id) => L(id).t1;
  const R = PLACES, ref = world.refs;

  // ---- keyed paths: [t, x, z, yaw (deg; 0 = facing the lens side +z, 90 = driving +x)] -----------------------------------
  const PATH = {}, VIS = {}, FACE = {}, HOPS = {}, WIGGLE = {};
  const key = (n, t, x, z, yaw, how = 'io') => (PATH[n] ||= []).push([t, [x, z, yaw], how]);
  const show = (n, t, v = true) => (VIS[n] ||= []).push([t, v]);
  const face = (n, t, f) => (FACE[n] ||= []).push([t, f]);
  const hop = (n, t) => (HOPS[n] ||= []).push(t);
  const wig = (n, ta, tb) => (WIGGLE[n] ||= []).push([ta, tb]);
  /** A new place for a new scene: the actor holds where it was until t, then is there (no slide across the page). */
  const jump = (n, t, x, z, yaw) => { const K = PATH[n]; if (K && K.length) { const last = K.reduce((a, b) => (b[0] > a[0] ? b : a)); if (last[0] < t - 0.02) K.push([t - 0.02, last[1].slice(), 'io']); } key(n, t, x, z, yaw); };
  const names = ['red', 'police', 'fire', 'amb', 'tow', 'kid', 'thief0', 'thief1', 'doll0', 'doll1', 'fly'];
  for (const n of names) show(n, 0, false);
  const RZ = R.room[1], RX = R.room[0];

  // R01: the room
  const s1 = sc.R01_room;
  show('kid', 0); key('kid', 0, RX + 1.2, RZ + 1.2, 18);
  show('red', 0); key('red', 0, RX + 3.0, RZ + 2.4, 55);
  const r14 = t0('R01_room:4'), r15 = t0('R01_room:5');
  key('red', r14 - 0.2, RX + 3.0, RZ + 2.4, 55); key('red', r14 + 1.6, RX + 4.8, RZ + 3.2, 70); key('red', r14 + 3.2, RX + 3.2, RZ + 3.6, 70); key('red', r14 + 4.8, RX + 4.6, RZ + 2.6, 60);
  const HELD = [[r15 - 0.2, t0('R02_butterfly:5') + 0.1]];   // in her hand from 밥 먹을 때도 until she drops it
  // R02: the garden
  const s2 = sc.R02_butterfly, YX = R.yard[0];
  jump('kid', s2.tIn, YX - 4.5, 1.0, 20); key('kid', s2.tFirst, YX - 4.5, 1.0, 20);
  show('fly', s2.tIn); key('fly', s2.tIn, YX - 1.5, -0.5, 0); key('fly', t0('R02_butterfly:3'), YX - 2.4, 0.4, 0);
  const r24 = t0('R02_butterfly:4'), r25 = t0('R02_butterfly:5'), r26 = t0('R02_butterfly:6'), r27 = t0('R02_butterfly:7');
  key('kid', r24, YX - 4.5, 1.0, 48); key('kid', r24 + 4.6, YX + 2.5, 0.6, 50);
  key('fly', r24, YX - 2.4, 0.4, 0); key('fly', r24 + 4.6, YX + 4.0, 0.0, 0); key('fly', r26 + 0.2, YX + 4.0, 0.0, 0); key('fly', r26 + 4.8, YX + 13, -6, 0);
  show('fly', r26 + 5.0, false);
  const DROP = [YX - 1.4, 1.5];
  key('kid', r27, YX + 2.5, 0.6, 50); key('kid', r27 + 1.2, YX + 2.5, 0.6, 20);
  // R03: the car alone; the gate; through it
  const s3 = sc.R03_toyland;
  show('kid', s3.tIn, false);
  key('red', r25 + 0.6, DROP[0], DROP[1], 40);
  const r32 = t0('R03_toyland:2'), r34 = t0('R03_toyland:4'), r35 = t0('R03_toyland:5'), r36 = t0('R03_toyland:6');
  hop('red', r32 + 0.4); wig('red', t0('R03_toyland:3'), t1('R03_toyland:3'));
  key('red', s3.tFirst, DROP[0], DROP[1], 40); key('red', r32 + 2.0, DROP[0], DROP[1], 80);
  key('red', t0('R03_toyland:3') + 0.5, DROP[0] + 3.5, 0.4, 92);
  key('red', r34 - 0.5, DROP[0] + 4.5, 0.2, 75); key('red', t1('R03_toyland:4') + 0.3, R.gate[0] - 2.2, 0.0, 90);
  key('red', r36 + 0.3, R.gate[0] - 2.2, 0.0, 90); key('red', r36 + 3.4, R.gate[0] + 2.8, 0.0, 90);
  const tGate = t1('R03_toyland:4') + 0.1, tDoors = r35 + 0.3;
  // R04: the police car and the thieves
  const s4 = sc.R04_police, PX = R.police[0];
  show('red', s4.tIn, false); show('police', s4.tIn); show('thief0', s4.tIn); show('thief1', s4.tIn);
  jump('police', s4.tIn, PX - 4, 0.2, 90); jump('thief0', s4.tIn, PX - 1.0, -0.3, 90); jump('thief1', s4.tIn, PX - 0.4, 0.5, 90);
  const r45 = t0('R04_police:5'), r46 = t0('R04_police:6'), r47 = t0('R04_police:7'), r49 = t0('R04_police:9'), r410 = t0('R04_police:10');
  key('police', r45 + 4.5, PX + 1.6, 0.2, 90); key('thief0', r45 + 4.2, PX + 3.6, -0.4, 90); key('thief1', r45 + 4.3, PX + 4.3, 0.4, 90);
  key('thief0', r46 + 0.6, PX + 3.6, -0.4, 10); key('thief1', r46 + 0.6, PX + 4.3, 0.4, 0);
  key('police', r47 - 0.2, PX + 1.6, 0.2, 90); key('police', r47 + 1.0, PX + 1.6, 0.2, 40);
  show('red', r47 - 0.1); jump('red', r47 - 0.1, PX - 4.5, 0.3, 90); key('red', r47 + 2.4, PX - 0.4, 0.3, 70);
  hop('red', t0('R04_police:8') + 0.2); hop('police', r49 + 0.2);
  key('police', r410 - 0.3, PX + 1.6, 0.2, 40); key('police', r410 + 0.5, PX + 1.6, 0.2, 90); key('police', t1('R04_police:10') + 1.6, PX + 6.5, 0.2, 90, 'in');
  key('red', r410 - 0.1, PX - 0.4, 0.3, 70); key('red', r410 + 0.7, PX - 0.4, 0.3, 90); key('red', t1('R04_police:10') + 1.6, PX + 4.6, 0.3, 90, 'in');
  // R05: the fire
  const s5 = sc.R05_fire, FX = R.fire[0];
  for (const n of ['red', 'police', 'thief0', 'thief1']) show(n, s5.tIn, false);
  show('fire', s5.tIn); jump('fire', s5.tIn, FX - 1.4, 0.4, 125);
  const r54 = t0('R05_fire:4'), r57 = t0('R05_fire:7'), r58 = t0('R05_fire:8');
  key('fire', r54 - 0.2, FX - 1.4, 0.4, 125); key('fire', r54 + 0.6, FX - 1.4, 0.4, 70);
  key('fire', t1('R05_fire:5') + 0.3, FX - 1.4, 0.4, 70); key('fire', r57, FX - 1.4, 0.4, 45);
  const tOut = t1('R05_fire:5') - 0.6;
  show('police', r57 - 0.2); show('red', r57 - 0.2);
  jump('police', r57 - 0.2, FX - 9, 0.5, 90); key('police', r57 + 2.6, FX - 5.0, 0.5, 70);
  jump('red', r57 - 0.2, FX - 7.6, -0.2, 90); key('red', r57 + 2.6, FX - 3.4, -0.2, 65);
  hop('fire', r58 + 0.2);
  // R06: the ambulance and the dolls
  const s6 = sc.R06_amb, AX = R.hospital[0];
  for (const n of ['red', 'police', 'fire']) show(n, s6.tIn, false);
  show('amb', s6.tIn); jump('amb', s6.tIn, AX - 6, 0.3, 90); key('amb', t0('R06_amb:3') + 3.0, AX + 0.8, 0.3, 90);
  const r64 = t0('R06_amb:4'), r65 = t0('R06_amb:5'), r66 = t0('R06_amb:6');
  const DOOR = ref.hospitalDoor;
  show('doll0', r64); show('doll1', r64);
  key('doll0', r64, AX - 0.3, 0.3, -90); key('doll1', r64, AX - 0.3, 0.6, -90);
  key('doll0', r64 + 0.9, AX - 0.9, 0.2, -30); key('doll1', r64 + 1.3, AX - 0.9, 0.7, -30);
  key('doll0', r64 + 4.6, DOOR[0] - 0.15, DOOR[1] + 0.15, 170); key('doll1', r64 + 5.2, DOOR[0] + 0.25, DOOR[1] + 0.3, 170);
  show('doll0', r64 + 5.0, false); show('doll1', r64 + 5.6, false);
  key('amb', r65 - 0.3, AX + 0.8, 0.3, 90); key('amb', r65 + 1.0, AX + 0.8, 0.3, 55);
  for (const [n, x0, x1, z] of [['police', AX - 10, AX - 3.6, 0.5], ['red', AX - 8.8, AX - 2.2, -0.3], ['fire', AX - 12.5, AX - 5.4, -0.2]]) { show(n, r65 - 0.2); jump(n, r65 - 0.2, x0, z, 90); key(n, r65 + 2.8, x1, z, 70); }
  hop('amb', r66 + 0.2);
  // R07: four along the long road
  const s7 = sc.R07_sidebyside, LX = R.long[0];
  const ROW = { red: [0, -0.35], police: [-1.6, 0.4], fire: [-3.3, -0.35], amb: [-5.0, 0.4] };
  const r72 = t0('R07_sidebyside:2'), r75 = t0('R07_sidebyside:5');
  for (const [n, [dx, z]] of Object.entries(ROW)) {
    show(n, s7.tIn); jump(n, s7.tIn, LX - 6 + dx, z, 90); key(n, r72 - 0.3, LX - 6 + dx, z, 90);
    key(n, t1('R07_sidebyside:3') + 0.4, LX - 1 + dx, z, 90); key(n, r75 - 0.2, LX - 0.4 + dx, z, 90); key(n, s7.tOut - 0.2, LX + 3 + dx, z, 90);
  }
  hop('red', t0('R07_sidebyside:4') + 0.2);
  // R08: the hill: the red car gives out; the tow truck
  const s8 = sc.R08_tired, HX = R.hill[0];
  const r82 = t0('R08_tired:2'), r86 = t0('R08_tired:6'), r89 = t0('R08_tired:9'), r810 = t0('R08_tired:10');
  for (const [n, [dx, z]] of Object.entries(ROW)) { jump(n, s8.tIn, HX - 8 + dx, z, 90); key(n, r82 + 1.2, HX - 1.6 + dx * 0.8, z, 90, 'out'); }
  wig('red', r82 + 1.2, r82 + 3.0);
  show('tow', r86 - 0.3); jump('tow', s8.tIn, HX + 12, 0.2, -90); key('tow', r86 + 0.2, HX + 12, 0.2, -90);
  key('tow', r86 + 3.6, HX + 1.4, 0.0, -90, 'out'); key('tow', t1('R08_tired:6') + 0.4, HX + 1.4, 0.0, -50);
  key('tow', r89 - 1.6, HX + 1.4, 0.0, -50); key('tow', r89 + 0.6, HX + 0.7, -0.35, 90);     // turns round in front of her, its hook to her nose
  key('red', r89 - 1.6, HX - 1.6, -0.35, 90); key('red', r89 + 0.6, HX - 1.6, -0.35, 90);
  const tHook = r89 + 2.4;
  key('tow', r810, HX + 0.7, -0.35, 90); key('red', r810, HX - 1.6, -0.35, 90);
  key('tow', t1('R08_tired:10') + 0.3, HX + 2.1, -0.35, 90); key('red', t1('R08_tired:10') + 0.3, HX - 0.2, -0.35, 90);
  for (const n of ['police', 'fire', 'amb']) key(n, t1('R08_tired:10') + 0.3, HX - 1.6 + ROW[n][0] * 0.8, ROW[n][1], 90);
  // R09: the train
  const s9 = sc.R09_train, TX = R.hill[0] + 2.1;
  const TRAIN = { tow: 0, red: -2.3, police: -3.9, fire: -5.6, amb: -7.3 };
  for (const [n, dx] of Object.entries(TRAIN)) { jump(n, s9.tIn, TX + dx, n === 'tow' || n === 'red' ? -0.35 : 0.0, 90); key(n, s9.tFirst, TX + dx, n === 'tow' || n === 'red' ? -0.35 : 0.0, 90); key(n, s9.tOut - 0.2, TX + 3.5 + dx, n === 'tow' || n === 'red' ? -0.35 : 0.0, 90, 'lin'); }
  // R10: the playground
  const s10 = sc.R10_hello, GX = R.play[0];
  show('kid', s10.tIn); jump('kid', s10.tIn, GX + 1.8, -0.8, -20);
  for (const [n, dx] of Object.entries(TRAIN)) { const z = n === 'tow' || n === 'red' ? -0.35 : 0.0; jump(n, s10.tIn, GX - 6 + dx, z, 90); key(n, t0('R10_hello:1') + 3.0, GX - 1.0 + dx, z, 90, 'out'); key(n, t0('R10_hello:2'), GX - 1.0 + dx, z, 90); key(n, t0('R10_hello:2') + 1.0, GX - 1.0 + dx, z, 55); }
  key('kid', t0('R10_hello:1'), GX + 1.8, -0.8, -20); key('kid', t0('R10_hello:1') + 1.2, GX + 1.8, -0.8, -55);
  const r104 = t0('R10_hello:4'), r105 = t0('R10_hello:5');
  key('kid', r104, GX + 1.8, -0.8, -55); key('kid', r104 + 1.6, GX + 0.2, -0.6, -40);
  HELD.push([r104 + 1.6, s10.tOut + 1.0]);
  for (const n of ['red', 'police', 'fire', 'amb', 'tow']) { hop(n, r105 + 0.3 + Math.random() * 0); hop(n, r105 + 1.4); }
  for (let i = 0; i < 3; i++) hop('kid', r104 + 1.8 + i * 0.7);
  // R_bed: the room again
  const sb = sc.R_bed, B = ref.bedTop, G = ref.garage;
  show('kid', sb.tIn); jump('kid', sb.tIn, B[0], B[2] + 3.3, 0);
  ['police', 'fire', 'amb', 'tow'].forEach((n, i) => { show(n, sb.tIn); jump(n, sb.tIn, G[0] - 1.65 + i * 1.1, G[1] + 0.25, 0); });
  HELD.push([sb.tIn, END + 1]);
  const lightsOff = t0('R_bed:5');
  ['tow', 'amb', 'fire', 'police', 'red'].forEach((n, i) => face(n, lightsOff + 0.4 + i * 0.5, 'sleep'));
  face('kid', t0('R_bed:6') + 1.2, 'sleep');

  // faces between lines
  face('red', r25, 'wow'); face('red', s3.tFirst, 'sad'); face('red', r32, 'look'); face('red', r82 + 1.0, 'tired'); face('red', tHook + 0.3, 'look'); face('red', t0('R08_tired:11') + 2.5, 'happy'); face('red', s9.tIn, 'happy'); face('red', sb.tIn, 'look');
  face('police', s4.tIn, 'firm'); face('police', r47 + 0.4, 'wow'); face('police', r49, 'happy');
  face('fire', s5.tIn, 'firm'); face('fire', r58, 'happy'); face('amb', s6.tIn, 'look'); face('amb', r66, 'happy');
  face('tow', s8.tIn, 'look'); face('tow', r89, 'firm'); face('tow', t0('R08_tired:11'), 'happy');
  face('kid', 0, 'happy'); face('kid', t0('R02_butterfly:3'), 'wow'); face('kid', r24, 'happy'); face('kid', r27, 'wow'); face('kid', t0('R02_butterfly:8'), 'sad'); face('kid', s10.tIn, 'look'); face('kid', t0('R10_hello:2'), 'happy'); face('kid', sb.tIn, 'happy');

  // ---- build the readers ---------------------------------------------------------------------------------------------------
  const RD = {};
  for (const n of names) {
    const K = (PATH[n] || [[0, [0, -30, 0]]]).slice().sort((a, b) => a[0] - b[0]);
    const tr = track(K.map(([t, v, h]) => [t, v, h]));
    const cum = [0]; for (let i = 1; i < K.length; i++) cum.push(cum[i - 1] + Math.hypot(K[i][1][0] - K[i - 1][1][0], K[i][1][1] - K[i - 1][1][1]));
    const dist = (t) => { let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++; if (i >= K.length - 1 || t <= K[0][0]) return cum[Math.min(i, K.length - 1)]; const p = tr(t); return cum[i] + Math.hypot(p[0] - K[i][1][0], p[1] - K[i][1][1]); };
    RD[n] = { pos: tr, dist, vis: steps(VIS[n]), face: FACE[n] ? steps([[0, n === 'kid' ? 'happy' : 'look'], ...FACE[n]]) : () => 'look', hops: HOPS[n] || [], wig: WIGGLE[n] || [] };
  }
  const hopY = (n, t) => { let y = 0; for (const h of RD[n].hops) y += 0.22 * Math.sin(Math.PI * clamp((t - h) / 0.45)); return y; };
  const EMO = { happy: 'happy', toneup: 'wow', sad: 'sad' };
  const LINE_FACE = { 'R04_police:4': 'firm', 'R05_fire:4': 'firm', 'R08_tired:10': 'firm', 'R08_tired:3': 'tired', 'R_bed:4': 'tired', 'R_bed:3': 'look' };
  const held = (t) => HELD.some(([a, b]) => t >= a && t < b);
  const tDrop = r25 + 0.1;

  // ---- one moment -------------------------------------------------------------------------------------------------------------
  const _v = new THREE.Vector3();
  const update = (t) => {
    const sp = D.speaking(t);
    // the cars
    for (const [n, car] of Object.entries(cars)) {
      const r = RD[n], p = r.pos(t), vis = r.vis(t);
      car.group.visible = vis;
      if (!vis) continue;
      const me = sp && sp.who === n;
      let f = r.face(t); if (me) f = LINE_FACE[sp.line.id] || EMO[sp.seg.emotion] || f;
      car.setFace(f, me ? sp.open : false);
      let wig = 0; for (const [a, b] of r.wig) wig += pulse(t, a, b, 0.2, 0.3) * Math.sin(t * 38) * 2.2;
      const speed = Math.hypot(...[0, 1].map((i) => r.pos(t + 0.05)[i] - r.pos(t - 0.05)[i])) / 0.1;
      const y = hopY(n, t);
      car.group.position.set(p[0], 0, p[1]); car.group.rotation.set(0, rad(p[2]), 0);
      car.pose({ roll: r.dist(t), y, rock: wig + (me ? 1.2 * Math.sin(t * 9) * sp.level : 0), pitch: -1.5 * clamp(speed / 3) + (y > 0.01 ? -4 : 0) + (n === 'red' && f === 'tired' ? 3 : 0),
        door: n === 'amb' ? 100 * clamp((t - r64 + 0.3) / 0.8) * (1 - clamp((t - r66) / 1.0)) : 0,
        ladder: n === 'fire' ? 24 * (1 - clamp((t - tOut - 1.0) / 1.2)) : 0, water: n === 'fire' && t < tOut + 0.4,
        hook: n === 'tow' ? (t < tHook ? 0 : 0) + 6 * Math.sin(t * 2.2) * (t < tHook ? 1 : 0.3) : 0 });
    }
    // the red car in her hand, dropped, hooked behind the tow truck
    const red = cars.red;
    if (t >= sb.tIn) {                                   // in bed: the car lies by her hand on the blanket, clear of her face
      red.group.visible = true; red.group.position.set(B[0] + 1.0, B[1] + 0.02, B[2] + 1.9); red.group.rotation.set(0, rad(20), 0); red.pose({ roll: 0 });
    } else if (held(t) && RD.kid.vis(t)) {
      const hp = kid.hand(1, _v); red.group.visible = true;
      red.group.position.set(hp.x, Math.max(0, hp.y - 0.35), hp.z); red.group.rotation.set(0, rad(RD.kid.pos(t)[2] + 90), 0); red.pose({ roll: 0 });
    } else if (t >= tDrop && t < s3.tIn) {
      const k = clamp((t - tDrop) / 0.45); red.group.visible = true;
      red.group.position.set(DROP[0], 1.2 * (1 - ease.in(k)) + quiver(t, tDrop + 0.45, 0.08, 4, 6), DROP[1]); red.group.rotation.set(0, rad(40), rad(10 * (1 - k)));
    }
    // the kid
    {
      const r = RD.kid, p = r.pos(t), vis = r.vis(t); kid.group.visible = vis;
      if (vis) {
        const me = sp && sp.who === 'child';
        let f = r.face(t); if (me) f = EMO[sp.seg.emotion] || f;
        kid.setFace(f, me ? sp.open : false);
        const sp2 = Math.hypot(...[0, 1].map((i) => r.pos(t + 0.05)[i] - r.pos(t - 0.05)[i])) / 0.1, mv = clamp(sp2 / 1.2), ph = r.dist(t) / 0.55;
        const point = pulse(t, t0('R02_butterfly:3') - 0.2, t1('R02_butterfly:3') + 0.6, 0.3, 0.4) + pulse(t, t0('R10_hello:2') - 0.2, t1('R10_hello:2') + 0.4, 0.3, 0.4);
        const cry = pulse(t, t0('R02_butterfly:9') - 0.3, s2.tOut + 1, 0.4, 0.4), hug = pulse(t, r104 + 1.0, s10.tOut + 2, 0.5, 0.5);
        const hold = held(t) ? 1 : 0, bed = t >= sb.tIn;
        kid.group.position.set(p[0], bed ? B[1] + 0.15 : hopY('kid', t) * 1.2, p[2] ?? p[1]);
        kid.group.position.z = p[1]; kid.group.rotation.set(0, rad(p[2]), 0);
        kid.pose({ step: mv * Math.sin(Math.PI * ph), lean: 6 * mv - 8 * cry, headPitch: -6 + 14 * cry - (me ? 3 * sp.level : 0), headYaw: 0,
          armR: hold ? [55 + 30 * hug, 6] : [mv * 30 * Math.sin(Math.PI * ph) + 120 * point, 4], armL: [-mv * 30 * Math.sin(Math.PI * ph) + 70 * cry + 60 * hug, 10 * hug + 20 * cry], lie: bed ? 90 : 0 });
        if (bed) { kid.group.rotation.set(-rad(90), 0, 0, 'YXZ'); kid.group.position.set(p[0], B[1] + 0.3, p[1]); }
      }
    }
    // the small folk
    for (const [n, fig] of [['thief0', thieves[0]], ['thief1', thieves[1]], ['doll0', dolls[0]], ['doll1', dolls[1]]]) {
      const r = RD[n], p = r.pos(t), vis = r.vis(t); fig.group.visible = vis; if (!vis) continue;
      const sp2 = Math.hypot(...[0, 1].map((i) => r.pos(t + 0.05)[i] - r.pos(t - 0.05)[i])) / 0.1, mv = clamp(sp2 / 0.6);
      fig.group.position.set(p[0], 0.06 * mv * Math.abs(Math.sin(t * 14)), p[1]); fig.group.rotation.y = rad(p[2]);
      fig.pose({ up: n.startsWith('thief') ? clamp((t - r46) / 0.3) : 0, step: mv * Math.sin(t * 14), lean: 8 * mv });
    }
    { const r = RD.fly, p = r.pos(t), vis = r.vis(t); fly.group.visible = vis; if (vis) { fly.group.position.set(p[0] + 0.3 * Math.sin(t * 1.7), 1.6 + 0.4 * Math.sin(t * 2.3), p[1] + 0.3 * Math.cos(t * 1.3)); fly.group.rotation.y = 0.6 * Math.sin(t * 0.9); fly.flap(55 * Math.abs(Math.sin(t * 9))); } }
    // the gate's doors and the flames
    const dk = ease.io(clamp((t - tDoors) / 1.6));
    world.refs.gateDoors?.forEach((d, i) => { d.rotation.y = (i ? 1 : -1) * rad(100) * dk; });
    world.refs.flames.forEach((f, i) => { const k = clamp((t - tOut - i * 0.25) / 0.5); f.rotation.x = -rad(88) * ease.io(k); f.rotation.z = 0.08 * Math.sin(t * 7 + i * 2) * (1 - k); });
  };

  // ---- the sets ----------------------------------------------------------------------------------------------------------------
  stage.wave('room', 0.3, true);
  stage.wave('room', sc.R02_butterfly.tIn + 0.1, false);
  stage.wave('yard', sc.R02_butterfly.tIn + 0.8, true);
  stage.wave('gate', tGate, true);
  stage.wave('yard', s4.tIn + 0.2, false); stage.wave('gate', s4.tIn + 0.2, false);
  stage.wave('town', s4.tIn + 0.6, true);
  stage.wave('playground', s10.tIn + 0.6, true);
  stage.wave('room', sb.tIn + 0.4, true);
  stage.wave('garage', sb.tIn + 1.2, true);

  // ---- the lens -------------------------------------------------------------------------------------------------------------
  const posOf = (n, t) => { const p = RD[n].pos(t); return [p[0], 0, p[1]]; };
  const SCALE = (who) => (who === 'kid' ? 'big' : 'small');
  const speakerAt = (who) => (t) => { if (who === 'kid') { const v = kid.headPoint(0, 0.4, 0.1, new THREE.Vector3()); return [v.x, v.y - 0.3, v.z]; } const p = posOf(who, t); return [p[0], 0.45, p[2]]; };
  const PLACE = { R01_room: [RX + 2.2, 1.6, RZ + 1.6], R02_butterfly: [YX - 1.5, 1.6, 0.5], R03_toyland: [YX + 3, 0.6, 0.6], R04_police: [PX + 0.5, 0.5, 0], R05_fire: [FX - 0.5, 0.8, -1.0],
    R06_amb: [AX - 0.5, 0.7, -0.8], R07_sidebyside: [LX - 8, 0.5, 0], R08_tired: [HX - 4, 0.6, 0], R09_train: [TX - 2.5, 0.5, 0], R10_hello: [GX - 0.5, 1.4, -0.4], R_bed: [B[0] + 2.4, 1.2, B[2] + 1.8] };
  const YAW = { R01_room: 8, R02_butterfly: 6, R03_toyland: 14, R04_police: 26, R05_fire: 20, R06_amb: 24, R07_sidebyside: 34, R08_tired: 28, R09_train: 36, R10_hello: -12, R_bed: 10 };
  const WIDE = { R01_room: 26, R02_butterfly: 26, R03_toyland: 18, R04_police: 15, R05_fire: 15, R06_amb: 15, R07_sidebyside: 15, R08_tired: 16, R09_train: 16, R10_hello: 22, R_bed: 24 };
  const CAST = { R01_room: ['kid', 'red'], R02_butterfly: ['kid'], R03_toyland: ['red'], R04_police: ['police', 'red'], R05_fire: ['fire', 'red', 'police'], R06_amb: ['amb', 'red'], R07_sidebyside: ['red', 'police', 'fire', 'amb'],
    R08_tired: ['red', 'tow'], R09_train: ['tow', 'red', 'police'], R10_hello: ['kid', 'red'], R_bed: ['kid'] };
  const focusOf = (key) => (t) => { const ns = CAST[key].filter((n) => RD[n].vis(t) || (n === 'red' && held(t))); if (!ns.length) return PLACE[key]; const ps = ns.map((n) => (n === 'red' && held(t) ? [kid.group.position.x, 0, kid.group.position.z] : posOf(n, t))); const m = [0, 1, 2].map((i) => ps.reduce((s, p) => s + p[i], 0) / ps.length); return [m[0], key === 'R01_room' || key === 'R02_butterfly' || key === 'R10_hello' || key === 'R_bed' ? 1.6 : 0.5, m[2]]; };
  const shots = [{ name: 'wide: the room', t: 0, move: 0, at: PLACE.R01_room, yaw: YAW.R01_room, pitch: 40, dist: 34, drift: { dist: -0.25 } }];
  for (const S of tl.scenes) {
    const k = S.key, yaw = YAW[k], kidScene = ['R01_room', 'R02_butterfly', 'R10_hello', 'R_bed'].includes(k);
    if (S.index > 0) shots.push({ name: `wide: ${k}`, t: S.tIn - 0.2, move: Math.max(1.6, S.lead * 0.85), at: PLACE[k], yaw, pitch: 38, dist: WIDE[k], drift: { dist: -0.12, yaw: 0.15 } });
    S.lines.forEach((Ln, i) => {
      const who0 = Ln.segs[0].who, who = who0 === 'child' ? 'kid' : who0;
      if (who !== 'nar') {
        const big = who === 'kid' || (who === 'red' && held(Ln.t0 + 0.1));
        const atF = who === 'red' && Ln.t0 >= sb.tIn ? [B[0] + 1.0, B[1] + 0.45, B[2] + 1.9] : who === 'red' && held(Ln.t0 + 0.1) ? (t) => { const hp = kid.hand(1, new THREE.Vector3()); return [hp.x, hp.y, hp.z]; } : speakerAt(who);
        shots.push({ name: `${who}: ${Ln.id}`, t: Ln.t0 - 0.9, move: 1.3, at: atF, yaw: yaw + (i % 2 ? 10 : -6), pitch: big ? 24 : 26, dist: big ? (k === 'R_bed' ? 9 : 10.5) : 5.4, band: 0.48, drift: { dist: -0.06, yaw: 0.25 } });
      } else if (i > 0 && i % 2 === 0) {
        shots.push({ name: `medium: ${Ln.id}`, t: Ln.t0 - 0.8, move: 1.8, at: focusOf(k), yaw: yaw - 8, pitch: 32, dist: kidScene ? 15 : 8.5, band: 0.42, drift: { dist: -0.1, yaw: 0.2 } });
      } else if (i > 0) {
        shots.push({ name: `wide: ${Ln.id}`, t: Ln.t0 - 0.8, move: 2.0, at: focusOf(k), yaw: yaw + 6, pitch: 36, dist: kidScene ? 20 : 11, band: 0.4, drift: { dist: -0.1, yaw: -0.15 } });
      }
    });
  }
  // the gate of the toy world, from inside it (the car rolls through toward the lens)
  shots.push({ name: 'the gate opens', t: r35 - 0.8, move: 2.0, at: [R.gate[0] - 0.4, 1.3, 0], yaw: 64, pitch: 30, dist: 13, band: 0.46, drift: { dist: -0.15, yaw: 0.2 } });
  shots.push({ name: 'through the gate', t: r36 + 0.6, move: 2.2, at: (t) => { const p = posOf('red', t); return [p[0], 0.6, p[2]]; }, yaw: 58, pitch: 28, dist: 8, band: 0.46, drift: { dist: -0.1 } });
  shots.push({ name: 'hands up', t: r46 - 0.4, move: 1.4, at: [PX + 3.9, 0.45, 0.05], yaw: 22, pitch: 24, dist: 4.6, band: 0.5, drift: { dist: -0.05, yaw: 0.2 } });
  shots.push({ name: 'the dolls tiptoe in', t: r64 + 0.6, move: 1.6, at: (t) => { const p = posOf('doll0', t); return [lerp(p[0], AX + 0.3, 0.4), 0.5, lerp(p[2], 0, 0.3)]; }, yaw: 18, pitch: 28, dist: 6.0, band: 0.5, drift: { dist: -0.05 } });
  shots.sort((a, b) => a.t - b.t);
  shots.push({ name: 'wide: good night', t: END - 3.4, move: 3.0, at: PLACE.R_bed, yaw: 6, pitch: 42, dist: 30, drift: { dist: 0.2 } });
  const base = { band: 0.38, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  D.loop('amb.birds_day', s2.tIn, s4.tIn + 2, { gain_db: -6 });
  D.loop('amb.breeze', s2.tIn, END - 0.5, { gain_db: -8 });
  D.loop('music.home', 0.3, s2.tIn + 1, { gain_db: -5 });
  D.loop('music.build', s3.tIn + 0.5, s8.tIn + 1, { gain_db: -6 });
  D.loop('music.home', s9.tIn, END - 0.6, { gain_db: -5, fadeOut: 3 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 3); flaps(s2.tIn + 0.1, 2, 'paper.fold_down'); flaps(s2.tIn + 0.8, 3); flaps(tGate, 2); flaps(s4.tIn + 0.2, 2, 'paper.fold_down'); flaps(s4.tIn + 0.6, 4); flaps(s10.tIn + 0.6, 3); flaps(sb.tIn + 0.4, 3);
  for (const n of names) for (const h of RD[n].hops) D.sound('wc.boing', h, { gain_db: -9 });
  D.sound('paper.pat', tDrop + 0.45, { gain_db: 0 }); D.sound('tn.squeak', tDoors, { gain_db: -4 }); D.sound('sm.paper_rustle', tDoors + 0.4, { gain_db: -3 });
  D.sound('ui.pop', r46 + 0.1, { gain_db: -4 }); D.sound('wg.pop', tHook, { gain_db: -2 }); D.sound('wolf.flop', r82 + 1.2, { gain_db: -6 });
  D.sound('spk.bird_finch', s2.tIn + 2.2, { gain_db: -5 }); D.sound('spk.bird_robin', s3.tIn + 1.0, { gain_db: -6 });
  // the recorded sounds a line starts with (부릉부릉, the sirens, 찰칵, the cheer): before the words, room made by the pads
  for (const [id, v] of Object.entries(VO_PAD)) v.list.forEach((vo, i) => { const t = L(id).t0 - v.pre + 0.05 + i * 0.9; D.plan.push({ url: new URL(vo.clip, D.base || new URL('./', import.meta.url)).href, key: vo.clip, t, dur: vo.dur, gain: 0.8, bus: 'SFX' }); });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => {
    if (who === 'kid') return [[0, 0.5, 0.15], [-0.3, 0.5, 0.15], [0.3, 0.5, 0.15], [0, 0.2, 0.15]].map((p) => { const v = kid.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
    const car = cars[who]; const f = car.facePoint(_h); const c = [f.x, f.y, f.z];
    return [c, [c[0], c[1] - 0.2, c[2]], [c[0], c[1] + 0.05, c[2]], [c[0], c[1] - 0.12, c[2]]];
  };
  return { update, shots, base, speakerPoint, spots: { drop: DROP } };
}
