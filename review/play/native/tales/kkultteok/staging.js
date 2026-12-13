// 구름 공장 / staging: where the children, 꿀떡이, the clouds, the sets, the lens and the sound are at every moment, as
// pure functions of the tale time (every time read from the timeline, so a re-timed line moves its action with it).
//   R01 산책      the road: they walk in, 꿀떡이 sniffs and runs ahead, they climb the hill
//   R02 굴뚝      the hilltop: the chimney beyond, steam puffs gather into a cloud, it turns rabbit, fish, car
//   R03 커다란 문  down to the factory: the dog's nose in the door, the door swings open, they tiptoe in
//   R04 벨트       the hall: drops fall on the belt and roll; 이현 touches one; 다현 blows; a cloud puffs up
//   R05 모양 틀    the press comes down: rabbit, whale, puppy clouds; the dog and the puppy cloud nose to nose
//   R06 빨간 단추  the corner: 은우 presses the button, the puppy cloud flies up the pipe
//   R07 먹구름 방  the dark room: dark clouds drink and swell, the bell rings, they file out and rise
//   R08 아기 먹구름 the baby dark cloud curled in the corner; 은우 pats it, the children cheer it up
//   R09 번쩍!      it goes up the pipe; outside the baby bumps a big dark cloud: lightning; it says sorry
//   R10 비와 새싹  rain, puddles, sprouts, flowers, strawberries; the baby looks down
//   R11 무지개     the rainbow, the baby turns white, home along the road, the chimney puffs
//   R_bed 잘 자요  the bedroom at night: the children in bed, the white baby cloud before the moon
import * as THREE from 'three';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { buildCloud } from './cast.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.6,
  leads: { R02_chimney: 2.6, R03_door: 2.4, R04_belt: 4.2, R05_press: 2.8, R06_button: 2.6, R07_tank: 4.0, R08_baby: 2.6, R09_storm: 3.6, R10_rain: 2.8, R11_rainbow: 3.0, R_bed: 4.6 },
  pads: { 'R01_walk:9': { post: 0.6 }, 'R02_chimney:3': { post: 0.8 }, 'R02_chimney:5': { post: 0.6 }, 'R03_door:6': { post: 0.8 }, 'R04_belt:7': { post: 0.6 }, 'R05_press:2': { post: 0.4 },
    'R06_button:6': { post: 0.8 }, 'R07_tank:10': { post: 0.8 }, 'R09_storm:3': { post: 0.6 }, 'R09_storm:4': { post: 1.0 }, 'R09_storm:8': { post: 0.8 }, 'R10_rain:5': { post: 0.6 }, 'R11_rainbow:2': { pre: 0.6 } },
  tail: 4.0,
};

export function stageTale({ D, H, world, cast }) {
  const tl = D.timeline, L = (id) => tl.byId[id], at = D.at, Sc = (k) => tl.byId[k], END = tl.duration;
  const { nuna, oppa, agi, dog, baby } = cast, KIDS = { nuna, oppa, agi };
  const { out, hall, dark, bed, roadAt, ZONE } = world;
  const S = {}; for (const s of tl.scenes) S[s.key] = s;
  const t0 = (id) => L(id).t0, t1 = (id) => L(id).t1;

  // ---- the sets rise when the tale reaches them ------------------------------------------------------------------------
  const stage = cast.stage;
  stage.wave('out', 0.3, true);
  stage.wave('hall', S.R04_belt.tIn + 0.9, true);
  stage.wave('dark', S.R07_tank.tIn + 0.8, true);
  stage.wave('bed', S.R_bed.tIn + 1.0, true);
  const tSprout = at('R10_rain:9', 0, 0.2), tBloom = at('R10_rain:10', 0, 0.2), tBerry = at('R10_rain:11', 0, 0.2), tBow = at('R11_rainbow:2', 0, 0.1);
  stage.wave('sprouts', tSprout, true, { spread: 0.4 }); stage.wave('flowers', tBloom, true, { spread: 0.4 }); stage.wave('berries', tBerry, true, { spread: 0.4 }); stage.wave('rainbow', tBow, true);
  const hideUntil = [[out.sprouts, tSprout - 0.05], [out.flowers, tBloom - 0.05], [out.berries, tBerry - 0.05], [stage.sets.rainbow, tBow - 0.05]];

  // ---- walking plans: legs [t0, t1, from, to] in time order (a leg with t0 = t1 is a jump: off stage, unseen) ------------
  const plan = (start) => {
    const legs = [{ t0: -1, t1: -1, a: start, b: start, dir: 0, len: 0 }];
    const api = {
      legs,
      walk(ta, tb, b) { const a = api.end(); legs.push({ t0: ta, t1: tb, a, b, dir: Math.atan2(b[0] - a[0], b[1] - a[1]), len: Math.hypot(b[0] - a[0], b[1] - a[1]) }); return api; },
      jump(t, b) { legs.push({ t0: t, t1: t, a: b, b, dir: api.legs[api.legs.length - 1].dir, len: 0 }); return api; },
      end() { return legs[legs.length - 1].b; },
      at(t) {
        let l = legs[0]; for (const x of legs) { if (x.t0 <= t) l = x; else break; }
        if (t >= l.t1) return { p: l.b, moving: 0, dir: l.dir, s: l.len, since: t - l.t1 };
        const k = ease.io(clamp((t - l.t0) / (l.t1 - l.t0)));
        return { p: [lerp(l.a[0], l.b[0], k), lerp(l.a[1], l.b[1], k)], moving: 1, dir: l.dir, s: k * l.len, since: 0 };
      },
    };
    return api;
  };
  const R = (u, side = 0) => { const [x, z] = roadAt(u), [x2, z2] = roadAt(Math.min(1, u + 0.01)), tx = x2 - x, tz = z2 - z, n = Math.hypot(tx, tz) || 1; return [x - tz / n * side, z + tx / n * side]; };

  // the key times
  const s1 = S.R01_walk, s2 = S.R02_chimney, s3 = S.R03_door, s4 = S.R04_belt, s5 = S.R05_press, s6 = S.R06_button, s7 = S.R07_tank, s8 = S.R08_baby, s9 = S.R09_storm, s10 = S.R10_rain, s11 = S.R11_rainbow, sb = S.R_bed;
  // ---- the children's and the dog's ways ---------------------------------------------------------------------------------
  const P = {
    nuna: plan(R(0.0, 0.5)), oppa: plan(R(-0.03, -0.6)), agi: plan(R(-0.07, 0.2)), dog: plan(R(0.03, -0.2)),
  };
  const offs = { nuna: [0, 0.5], oppa: [-0.03, -0.6], agi: [-0.065, 0.2], dog: [0.035, -0.3] };
  const along = (who, u) => R(u + offs[who][0], offs[who][1]);
  // R01: in along the road, stop, on to the hill's foot, the dog runs ahead, they climb to the top
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(0.6, t1('R01_walk:1') + 0.4, along(w, 0.18));
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(t0('R01_walk:6') - 0.2, t1('R01_walk:6') + 0.6, along(w, 0.43));
  P.dog.walk(t0('R01_walk:9') + 0.3, t1('R01_walk:9') + 0.3, R(0.72, -0.4));
  for (const w of ['nuna', 'oppa', 'agi']) P[w].walk(t0('R01_walk:11') - 0.3, t1('R01_walk:12') - 0.2 + (w === 'agi' ? 0.9 : 0), along(w, 0.69 + (w === 'agi' ? 0.015 : 0)));
  // R02 at the top. R03: down to the yard before the door; the dog to the door; then in through the doorway
  const DOOR = [ZONE.out.door[0], ZONE.out.door[1] + 0.4], YARD = { nuna: [-10.2, 2.4], oppa: [-8.4, 3.4], agi: [-6.6, 2.6], dog: [-5.8, -1.6] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(t0('R03_door:1') - 0.4, t1('R03_door:1') + 0.8, YARD[w]);
  P.dog.walk(t0('R03_door:4') - 0.2, t0('R03_door:4') + 1.2, [DOOR[0] + 0.2, DOOR[1] + 0.25]);
  const tIn = t0('R03_door:7');
  P.dog.walk(tIn + 0.1, tIn + 1.1, [DOOR[0] + 0.3, DOOR[1] - 1.6]);
  P.nuna.walk(tIn + 0.2, tIn + 2.0, [DOOR[0] - 0.4, DOOR[1] + 0.6]).walk(tIn + 2.0, tIn + 2.9, [DOOR[0] - 0.3, DOOR[1] - 1.6]);
  P.oppa.walk(tIn + 0.5, tIn + 2.4, [DOOR[0] + 0.3, DOOR[1] + 1.0]).walk(tIn + 2.4, tIn + 3.3, [DOOR[0] + 0.3, DOOR[1] - 1.6]);
  P.agi.walk(tIn + 0.8, tIn + 3.0, [DOOR[0], DOOR[1] + 1.4]).walk(tIn + 3.0, tIn + 3.9, [DOOR[0], DOOR[1] - 1.6]);
  // R04: in the hall, before the belt
  const HB = { nuna: [15.6, -7.6], oppa: [18.0, -8.0], agi: [20.0, -7.2], dog: [22.4, -6.6] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) { P[w].jump(s4.tIn + 0.2, [9.5, -2 - (w.length % 3)]); P[w].walk(s4.tIn + 1.6, s4.tFirst + 2.6, HB[w]); }
  // R05: to the press
  const HP = { nuna: [24.6, -9.2], oppa: [27.2, -9.6], agi: [30.0, -8.6], dog: [31.8, -9.4] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(s5.tIn + 0.4, t1('R05_press:1') + 0.2, HP[w]);
  // R06: to the corner with the red button; 은우 toddles to it
  const HC = { nuna: [26.6, -4.2], oppa: [28.4, -3.2], agi: [29.8, -2.4], dog: [25.4, -2.6] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(s6.tIn + 0.3, t1('R06_button:1') + 0.2, HC[w]);
  P.agi.walk(t0('R06_button:4') + 0.2, t1('R06_button:4') + 0.4, [ZONE.hall.button[0] - 0.4, ZONE.hall.button[1] + 1.25]);
  // R07: through the doorway into the dark room; then on to the bell
  const DK = { nuna: [38.6, -8.2], oppa: [40.4, -7.6], agi: [42.0, -7.0], dog: [39.6, -5.8] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) { const d = 0.3 * ['dog', 'nuna', 'oppa', 'agi'].indexOf(w); P[w].walk(s7.tIn - 0.4 + d, s7.tIn + 2.0 + d, [33.4, -10.2 + 0.4 * (d - 0.4)]); P[w].walk(s7.tIn + 2.0 + d, s7.tFirst + 1.8 + d, DK[w]); }
  const BL = { nuna: [47.6, -8.6], oppa: [49.4, -8.0], agi: [51.0, -7.4], dog: [46.4, -6.6] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(t0('R07_tank:7') - 0.1, t1('R07_tank:7') + 0.9, BL[w]);
  // R08: before the corner; the dog creeps up; 은우 goes to pat it
  const BB = { nuna: [50.6, -14.6], oppa: [52.4, -13.8], agi: [53.6, -13.0], dog: [51.6, -12.2] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(s8.tIn + 0.2, s8.tFirst + 1.6, BB[w]);
  P.dog.walk(t0('R08_baby:7') + 0.2, t1('R08_baby:7') + 0.3, [57.0, -18.4]);
  P.agi.walk(t0('R08_baby:8') - 0.2, t0('R08_baby:8') + 2.0, [53.9, -18.9]);
  // R09: in the hall by the pipe; then out of the door into the yard
  const H9 = { nuna: [27.2, -12.8], oppa: [28.8, -11.8], agi: [30.0, -10.8], dog: [26.4, -10.6] };
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) { P[w].jump(s9.tIn + 1.5, H9[w]); }
  const tOut = t0('R09_storm:4');
  const Y9 = { nuna: [-11.0, 2.6], oppa: [-8.6, 3.6], agi: [-6.4, 2.8], dog: [-3.8, 2.4] };
  for (const w of ['nuna', 'oppa', 'agi']) { P[w].jump(tOut + 0.9, [DOOR[0], DOOR[1] - 0.8]); P[w].walk(tOut + 1.0 + 0.35 * ['nuna', 'oppa', 'agi'].indexOf(w), t1('R09_storm:4') + 0.6, Y9[w]); }
  P.dog.jump(tOut + 0.9, [DOOR[0], DOOR[1] - 1.2]).walk(t0('R09_storm:5'), t1('R09_storm:5') + 0.3, Y9.dog);
  const HUG = { nuna: [-9.2, 2.9], oppa: [-8.3, 3.4], agi: [-7.4, 3.0] };
  for (const w of ['nuna', 'oppa', 'agi']) P[w].walk(at('R09_storm:10', 's1', -0.2), at('R09_storm:10', 's1', 0.8), HUG[w]);
  // R10: at the puddles
  const PUD = { nuna: [-10.6, 2.6], oppa: [-7.6, 3.8], agi: [-4.6, 2.4] };
  for (const w of ['nuna', 'oppa', 'agi']) P[w].walk(s10.tIn + 0.4, s10.tFirst + 1.2, PUD[w]);
  P.dog.walk(t0('R10_rain:13') - 0.3, t0('R10_rain:13') + 1.2, [-6.4, 6.8]);
  // R11: look up; home along the road (west); 은우 turns to wave
  P.dog.walk(s11.tIn + 0.3, s11.tFirst + 1.0, [-3.4, 3.2]);
  const tHome = t0('R11_rainbow:8');
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].walk(tHome + 0.2 + (w === 'agi' ? 0.4 : 0), t1('R11_rainbow:9') + 0.6, along(w, 0.6));
  P.dog.walk(t0('R11_rainbow:12') - 0.2, t0('R11_rainbow:12') + 0.8, R(0.65, -1.0));
  // R_bed: in bed (lying), the dog asleep on the rug
  const [bx, bz] = ZONE.bed.bed, PILLOW = bz - 1.65, tBed = sb.tIn + 1.8;
  for (const w of ['nuna', 'oppa', 'agi', 'dog']) P[w].jump(tBed, w === 'dog' ? [bx + 3.6, bz + 1.6] : [bx + { nuna: -1.7, oppa: 0, agi: 1.7 }[w], PILLOW]);

  // ---- faces: [time, face] per actor (the narration's beats; emotion from the lines) ----------------------------------------
  const FX = { nuna: [[0, 'happy']], oppa: [[0, 'happy']], agi: [[0, 'happy']], dog: [[0, 'happy']], baby: [[0, 'sad']] };
  const face = (who, t, f) => FX[who].push([t, f]);
  const all = (t, f) => { for (const w of ['nuna', 'oppa', 'agi']) face(w, t, f); };
  face('nuna', t0('R01_walk:4') - 0.3, 'curious'); face('nuna', t1('R01_walk:4') + 0.6, 'happy');
  face('dog', t0('R01_walk:5'), 'sniff'); face('dog', t1('R01_walk:5') + 0.3, 'happy'); face('dog', t0('R01_walk:7'), 'sniff'); face('dog', at('R01_walk:7', 0.6), 'wow'); face('dog', t0('R01_walk:9'), 'happy');
  face('nuna', t0('R01_walk:10'), 'joy'); face('nuna', t1('R01_walk:10') + 0.4, 'happy');
  all(t0('R02_chimney:3'), 'curious'); all(t0('R02_chimney:4'), 'wow'); all(at('R02_chimney:5', 0.75), 'joy'); face('nuna', t0('R02_chimney:6'), 'joy'); face('agi', t0('R02_chimney:7'), 'joy'); all(t0('R02_chimney:8'), 'wow'); all(at('R02_chimney:8', 0.7), 'joy');
  face('dog', t0('R02_chimney:9'), 'bark'); face('dog', t1('R02_chimney:9') + 0.3, 'happy');
  all(t0('R03_door:2'), 'curious'); face('dog', t0('R03_door:4'), 'sniff'); face('dog', t0('R03_door:6'), 'wow'); all(t0('R03_door:6'), 'wow'); all(t0('R03_door:7'), 'curious');
  all(s4.tIn, 'wow'); all(t0('R04_belt:2'), 'curious'); face('oppa', t0('R04_belt:5'), 'wow'); face('nuna', t0('R04_belt:6'), 'curious'); all(at('R04_belt:7', 0.5), 'wow'); all(t0('R04_belt:8'), 'joy'); face('dog', t0('R04_belt:8'), 'wow');
  all(t0('R05_press:2'), 'curious'); all(t0('R05_press:3'), 'joy'); face('dog', t0('R05_press:7'), 'sniff'); face('dog', t0('R05_press:8'), 'wow'); all(t0('R05_press:8'), 'joy');
  face('dog', t0('R06_button:1'), 'happy'); all(t0('R06_button:2'), 'curious'); face('agi', t0('R06_button:5'), 'joy'); all(t0('R06_button:6'), 'wow'); all(t0('R06_button:8'), 'joy');
  all(s7.tIn, 'curious'); all(t0('R07_tank:3'), 'wow'); face('nuna', t0('R07_tank:5'), 'curious'); face('dog', t0('R07_tank:6'), 'sniff'); face('dog', t1('R07_tank:6') + 0.3, 'happy'); all(t0('R07_tank:8'), 'wow'); all(t0('R07_tank:9'), 'curious');
  all(t0('R08_baby:2'), 'curious'); face('agi', t0('R08_baby:8'), 'happy'); face('nuna', t0('R08_baby:10'), 'joy'); face('oppa', t0('R08_baby:11'), 'joy'); face('dog', t0('R08_baby:12'), 'lick'); face('dog', t1('R08_baby:12') + 0.3, 'happy'); all(t0('R08_baby:12'), 'joy');
  face('baby', t0('R08_baby:6'), 'cry'); face('baby', at('R08_baby:9', 0.4), 'curious'); face('baby', t0('R08_baby:13'), 'wow');
  face('baby', s9.tIn, 'happy'); face('baby', t0('R09_storm:2'), 'joy'); face('baby', t0('R09_storm:7'), 'wow'); face('baby', t0('R09_storm:11'), 'sorry'); face('baby', t1('R09_storm:12') + 0.4, 'happy');
  all(s9.tIn, 'joy'); face('dog', t0('R09_storm:6'), 'bark'); face('dog', t1('R09_storm:6'), 'wow'); all(t0('R09_storm:7'), 'wow'); all(t0('R09_storm:8'), 'scared'); face('dog', t0('R09_storm:8'), 'wow'); all(t0('R09_storm:13'), 'joy'); face('dog', t0('R09_storm:14'), 'happy');
  all(s10.tIn, 'curious'); all(t0('R10_rain:4'), 'joy'); all(t0('R10_rain:9'), 'wow'); all(at('R10_rain:11', 0.5), 'joy'); face('dog', t0('R10_rain:13'), 'sniff'); face('dog', t1('R10_rain:13') + 0.3, 'happy');
  face('baby', s10.tIn, 'happy'); face('baby', t0('R10_rain:14'), 'curious'); face('baby', at('R10_rain:14', 's1', 0.5), 'joy');
  all(s11.tIn, 'curious'); all(at('R11_rainbow:2', 's1', -0.3), 'wow'); all(t1('R11_rainbow:2') + 0.3, 'joy'); face('baby', t0('R11_rainbow:4'), 'happy'); face('baby', t0('R11_rainbow:5'), 'joy'); face('dog', t0('R11_rainbow:7'), 'sniff'); face('dog', t1('R11_rainbow:7') + 0.3, 'happy'); face('dog', t0('R11_rainbow:12'), 'sniff');
  all(sb.tIn, 'happy'); face('baby', sb.tIn, 'sleep'); face('dog', sb.tIn, 'sleep'); all(at('R_bed:5', 0.4), 'sleep'); face('agi', at('R_bed:3', 0.6), 'sleep'); face('oppa', at('R_bed:4', 'e1', 0.3), 'sleep');
  for (const k of Object.keys(FX)) FX[k] = steps(FX[k]);

  // ---- where they look: [time, point | 'lens' ] per actor ---------------------------------------------------------------------
  const CH = out.CHIMNEY_TOP, LK = { nuna: [[0, 'lens']], oppa: [[0, 'lens']], agi: [[0, 'lens']], dog: [[0, 'lens']] };
  const look = (who, t, p) => (who === 'all' ? ['nuna', 'oppa', 'agi'] : [who]).forEach((w) => LK[w].push([t, p]));
  const SKY = [-30, 10, -4];
  look('nuna', t0('R01_walk:2'), SKY); look('nuna', t0('R01_walk:3'), 'lens'); look('nuna', t0('R01_walk:4'), SKY); look('nuna', t1('R01_walk:4') + 0.4, 'lens');
  look('all', t0('R02_chimney:2'), CH); look('all', t0('R02_chimney:6'), 'lens'); look('all', t0('R02_chimney:8'), [CH[0] - 2, CH[1] + 1.5, CH[2] + 2]); look('all', t1('R02_chimney:8') + 0.3, 'lens');
  look('all', t0('R03_door:2'), [DOOR[0], 2.4, DOOR[1] - 1]); look('all', t0('R03_door:3'), [CH[0], 8, CH[2]]); look('all', t0('R03_door:4'), [DOOR[0], 1, DOOR[1] - 1]);
  look('all', t0('R04_belt:2'), [19, 2, -11]); look('all', t0('R04_belt:8'), [19, 4.5, -11]); look('all', t0('R04_belt:9'), 'lens');
  look('all', t0('R05_press:2'), [29, 2.2, -12.5]); look('all', t0('R05_press:5'), [27, 3.4, -10]); look('all', t1('R05_press:6'), 'lens');
  look('all', t0('R06_button:2'), [ZONE.hall.button[0], 1.3, ZONE.hall.button[1]]); look('all', t0('R06_button:6'), [32, 6.5, -18]); look('all', t0('R06_button:8'), 'lens');
  look('all', s7.tIn, [43, 2.5, -14]); look('all', t0('R07_tank:7'), [52, 3.5, -13]); look('all', t0('R07_tank:9'), [50, 4, -18]); look('all', t1('R07_tank:10'), 'lens');
  look('all', t0('R08_baby:2'), [55.5, 1, -19.5]); look('all', t0('R08_baby:10'), 'lens');
  look('all', s9.tIn, [31, 2.5, -15]); look('all', t0('R09_storm:3'), [32, 8, -19]); look('all', tOut + 0.9, 'lens'); look('all', t0('R09_storm:7'), [-7.5, 9.5, -2]); look('all', t0('R09_storm:13'), 'lens');
  look('all', t0('R10_rain:1'), [-7, 9, -2]); look('all', t0('R10_rain:5'), 'lens'); look('all', t0('R10_rain:14'), [-7, 9, -2]);
  look('all', t0('R11_rainbow:1'), [-8, 9, -19]); look('all', t0('R11_rainbow:6'), 'lens'); look('agi', at('R11_rainbow:10', 0, 0.3), [CH[0], CH[1], CH[2]]);
  look('dog', t0('R02_chimney:9'), CH); look('dog', t1('R02_chimney:9') + 0.4, 'lens'); look('dog', t0('R09_storm:6'), [-7, 10, -2]); look('dog', t0('R09_storm:13'), 'lens'); look('dog', t0('R11_rainbow:12'), CH);
  for (const k of Object.keys(LK)) LK[k] = steps(LK[k]);

  // the yaw they stand at (deg, 0 = toward +z): mostly toward the lens of their scene
  const YW = { nuna: [[0, 60]], oppa: [[0, 60]], agi: [[0, 60]], dog: [[0, 60]] };
  const yawAt = (who, t, y) => (who === 'all' ? ['nuna', 'oppa', 'agi', 'dog'] : [who]).forEach((w) => YW[w].push([t, y]));
  yawAt('all', s1.tFirst - 1, 40); yawAt('all', s2.tIn, 58); yawAt('all', s3.tIn, 20); yawAt('dog', t0('R03_door:4'), 180); yawAt('all', s4.tIn, 10); yawAt('oppa', t0('R04_belt:4'), -10); yawAt('nuna', t0('R04_belt:6'), -6);
  yawAt('all', s5.tIn, 0); yawAt('all', s6.tIn, 18); yawAt('agi', t0('R06_button:4'), 150); yawAt('agi', t1('R06_button:5') + 0.3, 20); yawAt('all', s7.tIn, -10); yawAt('all', t0('R07_tank:7'), -14);
  yawAt('all', s8.tIn, 30); yawAt('agi', t0('R08_baby:8'), 95); yawAt('dog', t0('R08_baby:7'), -95); yawAt('all', s9.tIn, 20); yawAt('all', tOut + 0.9, 10); yawAt('all', s10.tIn, 6); yawAt('all', s11.tIn, 8); yawAt('agi', at('R11_rainbow:10', 0, 0.2), 120);
  for (const k of Object.keys(YW)) YW[k] = steps(YW[k]);

  // ---- the clouds ---------------------------------------------------------------------------------------------------------
  const mk = (o) => { const c = buildCloud(H, o); H.scene.add(c.group); c.group.visible = false; return c; };
  const sky = [mk({ name: 'sky cloud 1', w: 4.2 }), mk({ name: 'sky cloud 2', w: 3.4 }), mk({ name: 'sky cloud 3', w: 3.8 })];
  const steam = [0, 1, 2, 3].map((i) => mk({ name: `steam ${i}`, w: 0.9 + 0.15 * i }));
  const formed = { puff: mk({ name: 'new cloud', w: 2.2 }), rabbit: mk({ name: 'rabbit sky', kind: 'rabbit', w: 2.4, eye: true }), fish: mk({ name: 'fish sky', kind: 'fish', w: 2.4, eye: true }), car: mk({ name: 'car sky', kind: 'car', w: 2.4 }) };
  const beltCloud = mk({ name: 'belt cloud', w: 1.8 });
  const pressed = { rabbit: mk({ name: 'rabbit cloud', kind: 'rabbit', w: 1.5, eye: true }), whale: mk({ name: 'whale cloud', kind: 'whale', w: 1.9, eye: true }), puppy: mk({ name: 'puppy cloud', kind: 'puppy', w: 1.5, eye: true }) };
  const bits = [0, 1, 2].map((i) => mk({ name: `cloud bit ${i}`, w: 0.42 }));
  const darks = [0, 1, 2, 3].map((i) => mk({ name: `dark cloud ${i}`, w: 1.9 + 0.2 * (i % 2), col: INK.dark, lit: INK.darkLit, deep: INK.darkDeep, kind: 'puff' }));
  const big = mk({ name: 'big dark cloud', w: 5.2, col: INK.dark, lit: INK.darkLit, deep: INK.darkDeep });
  const homePuffs = [0, 1].map((i) => mk({ name: `small cloud ${i}`, w: 1.0 }));
  // drops, rain, a tear, lightning: one print each, cloned
  const dropMesh = makeCard([[0, 0], [0.12, 0.12], [0.1, 0.26], [0, 0.36], [-0.1, 0.26], [-0.12, 0.12]].map(([x, y]) => [x * 1.6, y * 1.6]), { paint: (Pp) => { Pp.gradient(INK.dropDeep, INK.drop, 0.3); Pp.layer((g) => D2e(g, -0.05, 0.25, 0.04, 0.08), INK.dropLit, { depth: 0.3 }); }, paper: H.paper, thickness: 0.02, edgeWidth: 0.008, pxPerUnit: 120, seed: 8801, back: 'mirror', folds: [], contact: null });
  function D2e(g, x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill(); }
  const drops = Array.from({ length: 7 }, () => { const m = dropMesh.clone(); m.visible = false; H.scene.add(m); return m; });
  const streak = makeCard([[-0.03, 0], [0.03, 0], [0.03, 0.55], [-0.03, 0.55]], { paint: (Pp) => Pp.gradient(INK.dropDeep, INK.drop, 0.5), paper: H.paper, thickness: 0.01, edgeWidth: 0, pxPerUnit: 60, seed: 8803, back: 'mirror', folds: [], contact: null });
  const RAIN = []; { const rr = P2.rng(77); for (let i = 0; i < 150; i++) { const m = streak.clone(); m.visible = false; H.scene.add(m); RAIN.push({ m, x: -17 + rr() * 19, z: -5 + rr() * 14, ph: rr(), sp: 0.8 + rr() * 0.4 }); } }
  const tear = dropMesh.clone(); tear.scale.setScalar(0.4); tear.visible = false; H.scene.add(tear);
  const bolt = makeCard([[0, 0], [0.5, 1.6], [0.15, 1.6], [0.7, 3.4], [0.35, 3.4], [0.9, 4.6], [-0.2, 2.6], [0.18, 2.6], [-0.35, 1.2], [0.05, 1.2]], { paint: (Pp) => { Pp.gradient('#f2c93e', '#fbe68a', 0.4); }, paper: H.paper, thickness: 0.03, edgeWidth: 0.02, pxPerUnit: 60, seed: 8805, back: 'mirror', folds: [], contact: null });
  bolt.visible = false; H.scene.add(bolt);
  const puddles = [[-10.5, 2.6, 1.3], [-7.6, 3.8, 1.5], [-4.6, 2.4, 1.2], [-12.8, 5.6, 0.9], [-2.6, 5.4, 1.0]].map(([x, z, r], i) => {
    const pts = Array.from({ length: 24 }, (_, k) => { const a = k / 24 * Math.PI * 2, w = 1 + 0.12 * Math.sin(a * 3 + i); return [Math.cos(a) * r * 1.4 * w, Math.sin(a) * r * 0.9 * w]; });
    const m = makeCard(pts, { paint: (Pp) => { Pp.gradient('#6f9fc8', '#a6cbe6', 0.3); Pp.layer((g) => { g.beginPath(); g.ellipse(-r * 0.3, r * 0.2, r * 0.5, r * 0.1, 0, 0, 7); g.fill(); }, '#d4ebf7', { depth: 0.3 }); }, paper: H.paper, thickness: 0.02, edgeWidth: 0, pxPerUnit: 70, seed: 8810 + i, back: false, folds: [], contact: null });
    m.rotation.x = -Math.PI / 2; const g = new THREE.Group(); g.position.set(x, 0.03, z); g.add(m); g.visible = false; H.scene.add(g); return g;
  });

  // ---- one moment ---------------------------------------------------------------------------------------------------------------
  const camYaw = { v: 0 };
  const headTo = (pos, yawDeg, target, hy) => {
    if (target === 'lens') { const d = lerpAngle(rad(yawDeg), rad(camYaw.v), 1) - rad(yawDeg); return { yaw: clamp(deg(Math.atan2(Math.sin(d), Math.cos(d))), -50, 50), pitch: 4 }; }
    const dx = target[0] - pos[0], dz = target[2] - pos[2], dy = target[1] - hy, a = Math.atan2(dx, dz) - rad(yawDeg), w = deg(Math.atan2(Math.sin(a), Math.cos(a)));
    return { yaw: clamp(w, -60, 60), pitch: clamp(-deg(Math.atan2(dy, Math.hypot(dx, dz))), -40, 30) };
  };
  const BOUNCE = { nuna: [], oppa: [], agi: [], dog: [] };       // [t0, t1, height, hz]: hops (첨벙첨벙, 폴짝, 퐁!)
  const hopFor = (who, ta, tb, hgt = 0.25, hz = 2.2) => (who === 'all' ? ['nuna', 'oppa', 'agi'] : [who]).forEach((w) => BOUNCE[w].push([ta, tb, hgt, hz]));
  hopFor('agi', t0('R02_chimney:7'), t0('R02_chimney:7') + 0.7, 0.3, 1.4);
  hopFor('oppa', at('R08_baby:11', 's1', 0), at('R08_baby:11', 's1', 1.0), 0.32, 1.5);
  hopFor('all', t0('R10_rain:6'), t1('R10_rain:6') + 0.3, 0.22, 1.8); hopFor('agi', t0('R10_rain:7'), t0('R10_rain:7') + 0.9, 0.5, 1.1); hopFor('all', t0('R10_rain:8'), t1('R10_rain:8'), 0.15, 2.0);
  hopFor('agi', t1('R06_button:8') - 1.5, t1('R06_button:8'), 0.12, 2.6); hopFor('dog', t0('R02_chimney:9'), t1('R02_chimney:9'), 0.12, 2.6); hopFor('dog', t0('R09_storm:6'), t1('R09_storm:6'), 0.12, 2.6);
  const bounce = (who, t) => { let y = 0; for (const [a, b, h, hz] of BOUNCE[who]) if (t > a && t < b) y = Math.max(y, h * Math.abs(Math.sin(Math.PI * (t - a) * hz))); return y; };
  const KH = { nuna: 1.72, oppa: 1.6, agi: 1.15 };
  const inBed = (t) => t >= tBed;

  const poseKid = (who, t) => {
    const k = KIDS[who], pl = P[who].at(t), sp = D.speaking(t), me = sp && sp.who === who;
    let yaw = pl.moving ? deg(pl.dir) : YW[who](t);
    if (!pl.moving && pl.since < 0.7) yaw = deg(lerpAngle(pl.dir, rad(YW[who](t)), ease.io(pl.since / 0.7)));
    const pos = [pl.p[0], 0, pl.p[1]], s = pl.s / 0.5;
    k.group.position.set(pos[0], bounce(who, t), pos[2]); k.group.rotation.set(0, rad(yaw), 0);
    let f = FX[who](t);
    const lt = LK[who](t), hd = headTo(pos, yaw, lt, KH[who] * k.scale);
    const p = { step: pl.moving ? Math.sin(Math.PI * s) : 0, armL: [pl.moving ? 22 * Math.sin(Math.PI * s) : 4, 0], armR: [pl.moving ? -22 * Math.sin(Math.PI * s) : 4, 0], lean: pl.moving ? 5 : 0,
      headYaw: hd.yaw + (me ? 3 * Math.sin(t * 3) : 0), headPitch: hd.pitch + (me ? -3 * sp.level : 0), headRoll: 2 * Math.sin(t * 0.8 + who.length), y: pl.moving ? 0.03 * Math.abs(Math.sin(Math.PI * s)) : 0 };
    // actions the lines describe
    if (who === 'oppa' && t > t0('R04_belt:4') && t < t1('R04_belt:5') + 0.5) { const r = pulse(t, t0('R04_belt:4') + 0.3, t1('R04_belt:5') + 0.4, 0.5, 0.4); p.armR = [70 * r, 10]; p.lean = 8 * r; }
    if (who === 'nuna' && t > t0('R04_belt:6') && t < t1('R04_belt:6') + 0.2) { const r = pulse(t, t0('R04_belt:6'), t1('R04_belt:6') + 0.1, 0.3, 0.3); p.lean = 14 * r; if (r > 0.5) f = 'curious'; }
    if (who === 'oppa' && t > t0('R05_press:2') && t < t1('R05_press:2') + 0.4) { const r = pulse(t, t0('R05_press:2'), t1('R05_press:2') + 0.3, 0.3, 0.3), dn = t > at('R05_press:2', 0, 1.6) ? 1 : 0; p.armR = [150 - 90 * dn, 0]; p.armL = [150 - 90 * dn, 0]; p.lean = 6 * dn * r; }
    if (who === 'agi' && t > t0('R06_button:5') - 0.2 && t < t1('R06_button:5') + 0.3) { const r = pulse(t, t0('R06_button:5') - 0.2, t1('R06_button:5') + 0.2, 0.3, 0.3); p.armR = [80 * r, 0]; p.armL = [80 * r, 0]; p.lean = 12 * r; }
    const clap = (a, b) => { if (t > a && t < b) { const c = Math.abs(Math.sin((t - a) * 9)); p.armL = [70, -20 - 30 * c]; p.armR = [70, -20 - 30 * c]; } };
    clap(t0('R06_button:8'), t1('R06_button:8') + 0.4); clap(at('R09_storm:13', 0.4), t1('R09_storm:13') + 0.3);
    if (who === 'agi' && t > t0('R08_baby:8') + 1.8 && t < t1('R08_baby:9')) { const r = pulse(t, t0('R08_baby:8') + 1.8, t1('R08_baby:9'), 0.4, 0.4); p.armR = [95 * r + 10 * Math.sin(t * 7) * r, 0]; }
    if (t > at('R09_storm:10', 's1', 0.2) && t < t0('R09_storm:13')) { p.armL = [60, -40]; p.armR = [60, -40]; }
    if (t > t0('R09_storm:8') && t < t0('R09_storm:13')) { p.headYaw += 3 * Math.sin(t * 40) * pulse(t, t0('R09_storm:8'), t0('R09_storm:10'), 0.2, 0.4); }
    const wave = (a, b) => { if (t > a && t < b) { p.armR = [150, -10 + 18 * Math.sin(t * 9)]; } };
    if (who === 'agi') wave(at('R11_rainbow:10', 0, 0.4), t1('R11_rainbow:10') + 0.5);
    if (who !== 'agi') wave(t0('R11_rainbow:11'), t1('R11_rainbow:11'));
    wave(t0('R09_storm:4'), t1('R09_storm:4'));
    if (t > t0('R03_door:7') && t < t0('R03_door:7') + 4.2) { p.lean = 10; p.armL = [30, 20]; p.armR = [30, 20]; }   // 살금살금
    k.setFace(f, me ? sp.open : false); k.pose(p);
    // in bed: lying on their backs under the blanket, the heads on the pillows
    if (inBed(t)) {
      const hx = pos[0], hz = PILLOW + 0.25;
      k.group.rotation.set(-Math.PI / 2 + 0.18, 0, 0); k.group.position.set(hx, bed.TOP + 0.16, hz + KH[who] * k.scale * 0.98);
      k.pose({ headYaw: (who === 'nuna' ? 18 : who === 'agi' ? -18 : 0) * (f === 'sleep' ? 0.3 : 1), headPitch: -6 });
    }
    // gone: inside the factory door (R03 end) until the hall
    const hidden = (t > tIn + 2.6 + 0.4 * ['nuna', 'oppa', 'agi'].indexOf(who) && t < s4.tIn + 0.2);
    k.group.visible = !hidden;
  };
  const poseDog = (t) => {
    const pl = P.dog.at(t), f = FX.dog(t), sp = pl.moving ? 0.42 : 0;
    let yaw = pl.moving ? deg(pl.dir) : YW.dog(t);
    if (!pl.moving && pl.since < 0.6) yaw = deg(lerpAngle(pl.dir, rad(YW.dog(t)), ease.io(pl.since / 0.6)));
    const pos = [pl.p[0], 0, pl.p[1]], s = pl.s / sp || 0, run = pl.moving;
    dog.group.position.set(pos[0], bounce('dog', t) + (run ? 0.06 * Math.abs(Math.sin(Math.PI * pl.s / 0.42)) : 0), pos[2]); dog.group.rotation.set(0, rad(yaw), 0);
    const lt = LK.dog(t), hd = headTo(pos, yaw, lt, 0.8);
    const sniff = f === 'sniff', bark = f === 'bark' && Math.sin(t * 11) > 0;
    dog.setFace(bark ? 'bark' : f === 'bark' ? 'happy' : f);
    dog.pose({ step: run ? Math.sin(Math.PI * pl.s / 0.42) : 0, lean: sniff ? 14 : 0, headPitch: sniff ? 28 + 6 * Math.sin(t * 9) : bark ? -14 : hd.pitch, headYaw: sniff ? 0 : hd.yaw, tail: (f === 'happy' || f === 'lick' ? 30 : 16) * Math.sin(t * (sniff ? 12 : 8)), tailUp: f === 'sleep' ? -30 : 10, ear: f === 'wow' ? 14 : 0 });
    if (inBed(t)) { dog.group.rotation.set(0, rad(-70), 0); dog.pose({ lean: 0, headPitch: 18, tail: 0, tailUp: -30 }); dog.group.position.y = -0.2; }
    dog.group.visible = !(t > tIn + 1.0 && t < s4.tIn + 0.2);
  };

  // the baby dark cloud: R08 curled in the corner; R09 floats to the pipe and up, then in the sky; R10 the sky; R11 white;
  // R_bed before the moon
  const CORNER = [ZONE.dark.corner[0], 0.15, ZONE.dark.corner[1]], SKYB = [-6.4, 9.2, -1.6];
  const BP = track([[s8.tIn - 0.1, CORNER], [s9.tIn - 0.2, CORNER], [s9.tIn + 1.5, [35.6, 1.8, -10]], [t1('R09_storm:1'), [31.2, 2.4, -15.6]], [t0('R09_storm:3'), [31.6, 2.4, -16.8]], [t1('R09_storm:3') + 0.6, [32, 12, -19]],
    [t0('R09_storm:7') - 1.6, [CH[0], CH[1] + 0.8, CH[2]]], [t0('R09_storm:7') + 0.2, [-5.4, 9.4, -2.0]], [at('R09_storm:7', 0.6), SKYB], [s11.tIn, SKYB], [t1('R11_rainbow:5'), [-6.8, 9.8, -2.6]], [END, [-6.8, 9.8, -2.6]]]);
  const babyAt = (t) => {
    const vis = t > s7.tIn && !(t > t1('R09_storm:3') + 0.5 && t < t0('R09_storm:7') - 1.6);
    baby.group.visible = vis && !(inBed(t) && false); if (!vis) return;
    let p = BP(t); const sp = D.speaking(t), me = sp && sp.who === 'dark';
    const lift = clamp((t - at('R08_baby:9', 0.3)) / 2.0), curl = t < s9.tIn ? 1 - 0.3 * (1 - lift) : 1;
    let sx = 1 / Math.sqrt(curl), sy = curl;
    if (t > t0('R09_storm:7') && t < t0('R09_storm:7') + 0.6) { const q = quiver(t, t0('R09_storm:7'), 0.18, 4, 5); sx += q; sy -= q; }
    if (inBed(t)) p = [bed.MOON[0] - 0.1, bed.MOON[1] - 1.05, bed.MOON[2] + 0.55];
    baby.group.position.set(p[0], p[1] + 0.12 * Math.sin(t * 1.3) + (me ? 0.04 * sp.level : 0), p[2]);
    baby.group.rotation.y = rad(t < s9.tIn ? -30 : 10);
    baby.group.scale.setScalar(inBed(t) ? 0.42 : 1);
    baby.setWhite(t > at('R11_rainbow:4', 0.5));
    baby.setFace(FX.baby(t));
    baby.pose({ sx, sy, roll: 4 * Math.sin(t * 0.9) });
    // the tear
    const tt = t - at('R08_baby:6', 0.3);
    tear.visible = tt > 0 && tt < 1.2; if (tear.visible) { const hp = baby.headPoint(0.18, 0.3, 0.2); tear.position.set(hp.x, hp.y - tt * tt * 1.2, hp.z); }
  };

  const cloudsAt = (t) => {
    // the sky over the meadow (R01-R03, R09-R11 outside)
    const outside = t < s4.tIn + 1.0 || (t > tOut + 0.5 && t < sb.tIn + 0.5);
    sky.forEach((c, i) => { c.group.visible = outside; const x = [-38, -24, -10][i] + 0.25 * t * (i % 2 ? 0.7 : 1) % 30; c.group.position.set(-44 + ((x + 44 + 0.18 * t) % 52), [10.5, 12, 11][i], [-8, -2, -12][i]); c.pose({ bob: 0.2 * Math.sin(t * 0.4 + i), roll: 2 * Math.sin(t * 0.3 + i) }); });
    // steam from the chimney: puffs rise and gather; "퐁!" one cloud
    const tS = t0('R02_chimney:3'), tP = at('R02_chimney:5', 0, 2.6);
    steam.forEach((c, i) => {
      const a = tS + i * 0.7, life = t - a, show = t > a && t < tP + 0.08; c.group.visible = show; if (!show) return;
      const gather = clamp((t - t0('R02_chimney:5')) / 2.4), up = Math.min(2.6, life * 0.9);
      c.group.position.set(CH[0] + lerp(Math.sin(i * 2.1) * 0.8, 0, gather), CH[1] + lerp(up, 2.0, gather), CH[2] + lerp(Math.cos(i * 1.7) * 0.5, 0, gather));
      c.pose({ sx: lerp(0.4 + Math.min(0.6, life * 0.4), 0.8, gather), sy: lerp(0.4 + Math.min(0.6, life * 0.4), 0.8, gather) });
    });
    const tM = t0('R02_chimney:8'), m1 = at('R02_chimney:8', 0.25), m2 = at('R02_chimney:8', 0.5), m3 = at('R02_chimney:8', 0.72), tGone = s3.tIn + 1.5;
    const which = t < tP || t > tGone ? null : t < m1 ? 'puff' : t < m2 ? 'rabbit' : t < m3 ? 'fish' : 'car';
    for (const [k, c] of Object.entries(formed)) {
      c.group.visible = which === k; if (!c.group.visible) continue;
      const drift = Math.max(0, t - tP), pop = quiver(t, tP, 0.25, 3, 4) + (k !== 'puff' ? quiver(t, { rabbit: m1, fish: m2, car: m3 }[k], 0.2, 3, 4) : 0);
      c.group.position.set(CH[0] - 0.1 * Math.min(6, drift), CH[1] + 2.0 + 0.12 * Math.min(6, drift), CH[2] + 0.08 * Math.min(6, drift)); c.group.rotation.y = rad(20);
      c.pose({ sx: 1 + pop, sy: 1 - pop * 0.6, bob: 0.1 * Math.sin(t * 1.2) });
    }
    void tM;
    // R04: drops fall from the nozzles, roll along the belt; 뭉게뭉게 퐁! a cloud
    const B = hall.BELT, NZ = hall.NOZZLES, tD = [at('R04_belt:2', 0, 1.6), at('R04_belt:2', 0, 2.2), at('R04_belt:2', 0, 2.8), at('R04_belt:2', 0, 3.6), at('R04_belt:3', 0, 0.3), at('R04_belt:3', 0, 1.0), at('R04_belt:3', 0, 1.8)];
    const tPuff = at('R04_belt:7', 0.75), tRise = t0('R04_belt:8');
    drops.forEach((m, i) => {
      const a = tD[i], show = t > a - 0.6 && t < tPuff && t > s4.tIn; m.visible = show; if (!show) return;
      const nz = NZ[i % 3], fall = clamp((t - (a - 0.6)) / 0.6), roll = Math.max(0, t - a) * 0.55, gather = clamp((t - t0('R04_belt:7')) / 1.4);
      const x = lerp(Math.min(B.x1, nz[0] + roll), B.x0 + (B.x1 - B.x0) * 0.55 + (i - 3) * 0.12, gather);
      m.position.set(x, lerp(nz[1], B.y, ease.in(fall)), B.z - 0.2 + (i % 3) * 0.25); m.rotation.set(0, 0, roll * -3 * (1 - gather));
    });
    beltCloud.group.visible = t > tPuff - 0.1 && t < s6.tIn + 1;
    if (beltCloud.group.visible) {
      const g = ease.back(clamp((t - tPuff + 0.1) / 0.5)), up = ease.io(clamp((t - tRise) / 2.5)), drift = Math.max(0, t - t1('R04_belt:9'));
      beltCloud.group.position.set(B.x0 + (B.x1 - B.x0) * 0.55 + drift * 0.3, B.y + up * 3.4 + 0.1 * Math.sin(t * 1.4), B.z + up * 0.6); beltCloud.pose({ sx: 0.3 + 0.7 * g, sy: 0.3 + 0.7 * g });
    }
    // R05: the press; rabbit, whale, puppy pop out; they bob; the dog meets the puppy; 에취!
    const PR = ZONE.hall.press, tStamp = at('R05_press:2', 0, 1.7);
    hall.stamp.visible = t > s4.tIn; hall.stamp.position.y = 3.7 - 1.3 * (t > tStamp - 0.15 && t < tStamp + 0.6 ? ease.snap(clamp((t - tStamp + 0.15) / 0.15)) * (1 - clamp((t - tStamp - 0.3) / 0.3)) : 0);
    const popT = { rabbit: at('R05_press:3', 0, 0.2), whale: at('R05_press:3', 0, 1.9), puppy: at('R05_press:4', 0, 0.2) };
    const HOME = { rabbit: [26.2, 2.2, -10.6], whale: [28.6, 3.4, -11.6], puppy: [31.2, 1.6, -10.6] };
    const tUp = at('R06_button:6', 0, 0.3), PM = hall.PIPE_MOUTH;
    for (const [k, c] of Object.entries(pressed)) {
      const a = popT[k], show = t > a && t < (k === 'puppy' ? tUp + 2.4 : s7.tIn + 0.5); c.group.visible = show; if (!show) continue;
      const out1 = ease.back(clamp((t - a) / 0.8)); let p = [lerp(PR[0], HOME[k][0], out1), lerp(2.6, HOME[k][1], out1), lerp(PR[1] + 0.8, HOME[k][2], out1)];
      const act = t > t0('R05_press:4') + 1.4 ? 1 : 0, idx = ['rabbit', 'whale', 'puppy'].indexOf(k);
      if (act) p = [p[0] + 0.6 * Math.sin((t - a) * 0.5 + idx), p[1] + (k === 'rabbit' ? 0.5 * Math.abs(Math.sin(t * 3)) * pulse(t, t0('R05_press:5'), at('R05_press:5', 0.4), 0.2, 0.2) : 0) + 0.2 * Math.sin(t * 1.1 + idx), p[2]];
      if (k === 'puppy') {
        const DOGN = [HP.dog[0] - 0.3, 1.0, HP.dog[1] + 0.9], meet = ease.io(clamp((t - t0('R05_press:7') + 0.3) / 1.4)) * (1 - ease.io(clamp((t - at('R05_press:8', 0.6)) / 1.0)));
        p = [lerp(p[0], DOGN[0], meet), lerp(p[1], DOGN[1], meet), lerp(p[2], DOGN[2], meet)];
        const toB = ease.io(clamp((t - s6.tIn - 0.3) / 2.2)); p = [lerp(p[0], ZONE.hall.button[0] - 1.6, toB), lerp(p[1], 2.2, toB), lerp(p[2], ZONE.hall.button[1] - 1.8, toB)];
        const go = ease.io(clamp((t - tUp) / 1.0)), rise = ease.in(clamp((t - tUp - 1.0) / 1.2));
        p = [lerp(p[0], PM[0], go), lerp(p[1], PM[1] + 0.4, go) + rise * 9, lerp(p[2], PM[2] + 0.3, go)];
      }
      c.group.position.set(...p); c.group.rotation.y = rad(k === 'puppy' && t > t0('R05_press:7') - 0.3 && t < s6.tIn ? -40 : 20);
      const sq = k === 'whale' ? 0.08 * Math.sin(t * 2.4) * act : 0; c.pose({ sx: 1 + sq, sy: 1 - sq });
    }
    const tSn = at('R05_press:8', 0, 0.2);
    bits.forEach((c, i) => { const d = t - tSn, show = d > 0 && d < 2.2; c.group.visible = show; if (!show) return; c.group.position.set(HP.dog[0] - 0.5 + (i - 1) * 0.9 * d, 1.3 + 0.6 * d + 0.3 * i, HP.dog[1] + 0.8 + 0.3 * d); c.pose({ sx: 1 - d * 0.35, sy: 1 - d * 0.35 }); });
    // R07: the dark clouds drink, swell, file out and rise
    const TK = dark.TANK, tLine = t0('R07_tank:9'), tRise7 = t0('R07_tank:10');
    darks.forEach((c, i) => {
      const show = t > s7.tIn - 0.5 && t < tRise7 + 4 + i * 0.5; c.group.visible = show; if (!show) return;
      const a = -Math.PI * 0.9 + i * Math.PI * 0.6, ring = [TK[0] + Math.cos(a) * (TK[3] + 0.6), TK[1] + 0.2, TK[2] + Math.sin(a) * (TK[3] + 0.4)];
      const lineP = [46.6 + i * 2.2, 2.2, -19.2], k1 = ease.io(clamp((t - tLine - i * 0.35) / 1.6)), up = ease.in(clamp((t - tRise7 - i * 0.6) / 2.4));
      const drink = t > t0('R07_tank:2') && t < t1('R07_tank:4') ? Math.max(0, Math.sin((t - i * 0.4) * 2.6)) : 0;
      const swell = clamp((t - t0('R07_tank:3')) / 3) * (1 + 0.06 * Math.sin(t * 3 + i) * (t < t1('R07_tank:4') ? 1 : 0));
      c.group.position.set(lerp(ring[0], lineP[0], k1), lerp(ring[1], lineP[1], k1) + up * 10 - drink * 0.3, lerp(ring[2], lineP[2], k1));
      c.group.rotation.y = lerp(-a - Math.PI / 2, 0, k1) * 0 + rad(lerp(deg(Math.atan2(TK[0] - ring[0], TK[2] - ring[2])), 0, k1));
      c.pose({ sx: 1 + 0.18 * swell, sy: 1 + 0.25 * swell, pitch: 18 * drink });
    });
    // R09-R10: the big dark cloud in the sky; bump; lightning; rain
    const tBump = at('R09_storm:7', 0.6), tFlash = t0('R09_storm:8');
    big.group.visible = t > t0('R09_storm:7') - 1.2 && t < s11.tIn + 3.5;
    if (big.group.visible) { const away = ease.io(clamp((t - s11.tIn) / 3.2)); big.group.position.set(-10.2 - away * 18, 10.2 + 0.1 * Math.sin(t * 0.7), -3.6 - away * 6); big.pose({ sx: 1 + quiver(t, tBump, 0.08, 3, 4), sy: 1 - quiver(t, tBump, 0.06, 3, 4) }); }
    const flashOn = (t > tFlash && t < tFlash + 0.25) || (t > tFlash + 0.42 && t < tFlash + 0.6);
    bolt.visible = flashOn; if (flashOn) { bolt.position.set(-8.6, 4.4, -2.6); bolt.rotation.set(0, rad(10), rad(-8)); }
    const rainK = t < s10.tIn ? 0 : t < t0('R10_rain:2') ? 0.04 : t < t0('R10_rain:3') ? 0.1 : t < t0('R10_rain:4') ? 0.2 : t < t0('R10_rain:5') ? 0.35 : t < s11.tIn + 0.5 ? 1 : 0;
    RAIN.forEach((r, i) => { const on = i < RAIN.length * rainK; r.m.visible = on; if (!on) return; const ph = (t * r.sp * 1.1 + r.ph) % 1; r.m.position.set(r.x - ph * 0.6, 10.5 * (1 - ph), r.z); r.m.rotation.set(0, rad(15), rad(-6)); });
    puddles.forEach((g, i) => { const k = clamp((t - t0('R10_rain:4') - i * 0.4) / 3); g.visible = k > 0 && t < sb.tIn; g.scale.setScalar(0.3 + 0.7 * k); });
    // R11: small clouds from the chimney "퐁! 퐁!"
    homePuffs.forEach((c, i) => { const a = at('R11_rainbow:9', 0, 1.6 + i * 0.9), d = t - a, show = d > 0 && t < sb.tIn; c.group.visible = show; if (!show) return; c.group.position.set(CH[0] - d * 0.3, CH[1] + 0.8 + d * 0.5, CH[2] + d * 0.2); const g = ease.back(clamp(d / 0.4)); c.pose({ sx: g, sy: g }); });
  };

  const update = (t) => {
    camYaw.v = cam.pose ? cam.pose(t).yaw : 0;
    for (const w of ['nuna', 'oppa', 'agi']) poseKid(w, t);
    poseDog(t); babyAt(t); cloudsAt(t);
    // props that move
    out.doorPivot.rotation.y = rad(95) * ease.io2(clamp((t - at('R03_door:6', 0.1)) / 2.6));
    hall.cap.visible = t > s4.tIn + 2.4; hall.cap.position.y = 1.22 - 0.12 * pulse(t, at('R06_button:5', 0, 0.3), at('R06_button:5', 0, 1.0), 0.08, 0.3);
    dark.water.visible = t > s7.tIn + 2.0; dark.water.position.y = dark.TANK[1] - 0.5 - 0.5 * clamp((t - t0('R07_tank:3')) / 3) + 0.06 * Math.sin(t * 3.2);
    dark.bell.visible = t > s7.tIn + 2.0; dark.bell.rotation.z = rad(22) * Math.sin((t - t0('R07_tank:8')) * 7) * pulse(t, t0('R07_tank:8'), t1('R07_tank:8') + 1.4, 0.2, 1.0);
    bed.blanket.visible = t > sb.tIn + 1.4;
    for (const [hs, ta] of hideUntil) for (const h of hs) h.group.visible = t >= ta;
  };

  // ---- the lens --------------------------------------------------------------------------------------------------------------
  const kidHead = (w, dy = 0) => (t) => { const pl = P[w].at(t); if (inBed(t)) { const h = KIDS[w].headPoint(0, 0.36, 0.16); return [h.x, h.y, h.z]; } return [pl.p[0], KH[w] * KIDS[w].scale + dy, pl.p[1]]; };
  const mid = (ws, dy = 1.0) => (t) => { const o = [0, 0, 0]; for (const w of ws) { const pl = P[w].at(t); o[0] += pl.p[0] / ws.length; o[2] += pl.p[1] / ws.length; } o[1] = dy; return o; };
  const ALL = ['nuna', 'oppa', 'agi', 'dog'], KD = ['nuna', 'oppa', 'agi'];
  const base = { band: 0.4, ramp: 0.3, blur: 14, exposure: 0.82, near: 1 };
  const shots = [];
  const sh = (name, t, a, yaw, pitch, dist, o = {}) => shots.push({ name, t, move: o.move ?? 2.2, at: a, yaw, pitch, dist, ...o });
  const DOORP = [DOOR[0], 1.6, DOOR[1]];
  // R01
  sh('wide: the meadow and the factory', 0, [-20, 1.5, 2], 8, 40, 52, { move: 0, drift: { dist: -0.25, yaw: 0.15 } });
  sh('the children walk in', t0('R01_walk:1') - 0.6, mid(ALL, 1.0), 30, 30, 20, { band: 0.45 });
  sh('clouds over the meadow', t0('R01_walk:2') - 0.3, [-25, 10.5, -6], 16, 22, 24, { band: 0.65 });
  sh('a fine day', t0('R01_walk:3') - 0.3, mid(ALL, 1.2), 34, 32, 17, { band: 0.45 });
  sh('the dog sniffs', t0('R01_walk:5') - 0.3, (t) => { const p = P.dog.at(t).p; return [p[0], 0.7, p[1]]; }, 40, 26, 8.5, { band: 0.5 });
  sh('to the foot of the hill', t0('R01_walk:6') - 0.4, mid(ALL, 1.0), 26, 34, 22, { band: 0.45 });
  sh('ears up', t0('R01_walk:7') - 0.3, (t) => { const p = P.dog.at(t).p; return [p[0], 0.7, p[1]]; }, 36, 24, 8.5, { band: 0.5 });
  sh('the dog runs ahead', t0('R01_walk:9') - 0.2, (t) => { const p = P.dog.at(t).p; return [p[0] - 2, 1.0, p[1]]; }, 24, 30, 16, { band: 0.5 });
  sh('up the hill', t0('R01_walk:11') - 0.4, mid(KD, 1.1), 30, 30, 18, { band: 0.45 });
  sh('step by step', t0('R01_walk:12'), mid(KD, 1.0), 44, 26, 13, { band: 0.5 });
  // R02
  const TOPM = mid(KD, 1.0);
  sh('at the top', s2.tIn + 0.3, TOPM, 50, 28, 15, { band: 0.45 });
  sh('the chimney beyond', t0('R02_chimney:2') - 0.3, [-6, 5, -6], 4, 26, 32, { band: 0.55, focus: [CH[0], 7, CH[2]] });
  sh('steam from the chimney', t0('R02_chimney:3') - 0.3, [CH[0], CH[1] + 0.8, CH[2]], 30, 30, 17, { band: 0.55 });
  sh('eyes round', t0('R02_chimney:4') - 0.3, TOPM, 62, 20, 11, { band: 0.5 });
  sh('the steam gathers: pop!', t0('R02_chimney:5') - 0.3, [CH[0], CH[1] + 1.6, CH[2]], 26, 28, 15, { band: 0.6 });
  sh('rabbit, fish, car', t0('R02_chimney:8') - 0.4, [CH[0] - 0.4, CH[1] + 2.4, CH[2] + 0.4], 30, 26, 13, { band: 0.6 });
  sh('the dog barks', t0('R02_chimney:9') - 0.3, (t) => { const p = P.dog.at(t).p; return [p[0], 0.8, p[1]]; }, 50, 22, 9, { band: 0.5 });
  // R03
  sh('down to the factory', s3.tIn + 0.2, [-8, 2.2, 0], 18, 30, 24, { band: 0.45 });
  sh('a big door', t0('R03_door:2') - 0.3, DOORP, 6, 18, 12, { band: 0.5 });
  sh('what factory?', t0('R03_door:3') - 0.3, [-3, 5, -6], 14, 24, 30, { band: 0.5 });
  sh('the nose in the gap', t0('R03_door:4') - 0.3, [DOOR[0], 0.9, DOOR[1] + 0.6], 26, 22, 8, { band: 0.5 });
  sh('the door opens', t0('R03_door:6') - 0.3, [DOOR[0] - 0.5, 1.8, DOOR[1] + 1.5], 14, 22, 13, { band: 0.5 });
  sh('tiptoe in', t0('R03_door:7') - 0.2, [DOOR[0] - 0.4, 1.5, DOOR[1] + 1.5], 22, 24, 12, { band: 0.5 });
  sh('a strange sound', t0('R03_door:8') - 0.2, [DOOR[0] - 0.3, 2.0, DOOR[1]], 8, 16, 9, { band: 0.5 });
  // R04
  sh('wide: the hall rises', s4.tIn + 0.2, [21, 2.0, -10], 14, 36, 34, { move: 3.2, band: 0.45 });
  sh('before the belt', s4.tFirst + 0.6, [18.5, 1.6, -9.4], 12, 28, 19, { band: 0.45 });
  sh('drip, drip, drip', t0('R04_belt:2') - 0.3, [19, 2.0, -11], 6, 22, 13, { band: 0.5 });
  sh('the drops roll', t0('R04_belt:3') - 0.2, [21, 1.3, -11], 14, 26, 10, { band: 0.5 });
  sh('he touches one', t0('R04_belt:4') - 0.3, mix3([18, 1.4, -8], [19.5, 1.2, -11], 0.5), 18, 24, 9, { band: 0.55 });
  sh('she blows', t0('R04_belt:6') - 0.3, mix3([15.6, 1.5, -7.6], [19.5, 1.2, -11], 0.4), 4, 22, 10, { band: 0.55 });
  sh('a cloud puffs up', t0('R04_belt:7') - 0.2, [B0(), 2.4, -10.4], 10, 20, 11, { band: 0.55 });
  sh('it floats up', t0('R04_belt:8') - 0.3, [19, 3.2, -10], 12, 22, 17, { band: 0.5 });
  // R05
  sh('to the press', s5.tIn + 0.2, [27.5, 2.0, -11], 4, 30, 21, { band: 0.45 });
  sh('down comes the stamp', t0('R05_press:2') - 0.3, [28.4, 2.0, -11], -8, 22, 12, { band: 0.5 });
  sh('rabbit, whale, puppy', t0('R05_press:3') - 0.3, [28.4, 2.4, -11], 2, 20, 13, { band: 0.55 });
  sh('the clouds float', t0('R05_press:5') - 0.3, [27.6, 2.4, -10.6], 8, 24, 17, { band: 0.5 });
  sh('nose to nose', t0('R05_press:7') - 0.3, [HP.dog[0] - 0.3, 0.9, HP.dog[1] + 0.6], 22, 20, 7.5, { band: 0.55 });
  // R06
  sh('to the corner', s6.tIn + 0.2, [29.5, 1.8, -6], 18, 30, 19, { band: 0.45 });
  sh('a big red button', t0('R06_button:2') - 0.3, [ZONE.hall.button[0], 1.2, ZONE.hall.button[1]], 22, 26, 8, { band: 0.55 });
  sh('he toddles over', t0('R06_button:4') - 0.3, [ZONE.hall.button[0] - 0.8, 1.0, ZONE.hall.button[1] + 1.2], 30, 24, 8.5, { band: 0.55 });
  sh('up the pipe', t0('R06_button:6') - 0.2, [31.5, 4.5, -18], -14, 18, 18, { band: 0.6 });
  sh('clap clap', t0('R06_button:8') - 0.4, mid(KD, 1.1), 18, 26, 13, { band: 0.5 });
  // R07 (dim)
  sh('wide: the dark-cloud room', s7.tIn + 0.2, [45, 2.0, -12], -6, 34, 28, { move: 3.2, band: 0.45, exposure: 0.7 });
  sh('they drink', t0('R07_tank:2') - 0.3, [43, 2.6, -14], -4, 26, 13, { band: 0.5, exposure: 0.72 });
  sh('bellies swell', t0('R07_tank:4') - 0.3, [43, 2.8, -14.5], 10, 22, 11, { band: 0.5, exposure: 0.72 });
  sh('the wet floor', t0('R07_tank:6') - 0.3, (t) => { const p = P.dog.at(t).p; return [p[0], 0.7, p[1]]; }, -10, 26, 8, { band: 0.5, exposure: 0.74 });
  sh('to the bell', t0('R07_tank:7') - 0.3, [50, 2.4, -11], -10, 28, 17, { band: 0.45, exposure: 0.72 });
  sh('ding ding', t0('R07_tank:8') - 0.2, [52, 3.0, -13], -16, 20, 10, { band: 0.55, exposure: 0.74 });
  sh('they file out and rise', t0('R07_tank:9') - 0.3, [50.5, 4.0, -17], -6, 20, 20, { band: 0.55, exposure: 0.72 });
  // R08
  sh('the empty room', s8.tIn + 0.2, [52, 2.0, -15], 18, 30, 19, { band: 0.45, exposure: 0.72 });
  sh('the baby in the corner', t0('R08_baby:2') - 0.3, [CORNER[0], 0.9, CORNER[2]], 20, 22, 8, { band: 0.55, exposure: 0.74 });
  sh('a tear', t0('R08_baby:5') - 0.3, [CORNER[0], 0.9, CORNER[2]], 6, 18, 6.5, { band: 0.55, exposure: 0.74 });
  sh('the dog creeps up', t0('R08_baby:7') - 0.3, [55.6, 0.8, -18], 30, 22, 9, { band: 0.55, exposure: 0.74 });
  sh('he pats it', t0('R08_baby:8') - 0.2, [55, 1.0, -18.6], 22, 20, 8, { band: 0.55, exposure: 0.74 });
  sh('the lick', t0('R08_baby:12') - 0.3, [56, 0.9, -18.4], 34, 20, 7, { band: 0.55, exposure: 0.74 });
  // R09
  sh('the button room', s9.tIn + 0.2, [30, 2.2, -13.5], 18, 26, 17, { move: 3.0, band: 0.45 });
  sh('up it goes', t0('R09_storm:3') - 0.2, [32, 5.0, -18], -12, 18, 17, { band: 0.6 });
  sh('out of the door', tOut + 0.4, [-7.5, 1.6, 1.0], 12, 26, 18, { move: 1.4, band: 0.45 });
  sh('the dog barks at the sky', t0('R09_storm:6') - 0.3, [-5, 2.8, 0.6], 14, 22, 15, { band: 0.5 });
  sh('bump! in the sky', t0('R09_storm:7') - 1.0, [-7, 6.5, -1.5], 10, 20, 30, { band: 0.6, focus: [-7.5, 9.5, -2] });
  sh('flash!', t0('R09_storm:8') - 0.2, [-7.6, 5.0, -1.0], 8, 20, 30, { band: 0.6 });
  sh('hearts pound', t0('R09_storm:9') - 0.3, [-8.2, 1.4, 3.0], 12, 22, 12, { band: 0.5 });
  sh('the sky speaks', t0('R09_storm:11') - 0.3, [-7, 6.0, -1], 10, 20, 30, { band: 0.6, focus: SKYB });
  sh('they laugh', t0('R09_storm:13') - 0.3, [-7.8, 1.4, 2.6], 14, 24, 13, { band: 0.5 });
  // R10
  sh('raindrops', s10.tIn + 0.3, [-8, 2.6, 1.5], 10, 24, 20, { band: 0.5 });
  sh('tok', t0('R10_rain:2') - 0.2, [-7.6, 1.0, 3.8], 18, 26, 10, { band: 0.55 });
  sh('it rains', t0('R10_rain:5') - 0.3, [-8, 3.0, 1.5], 6, 24, 24, { band: 0.5 });
  sh('splash splash', t0('R10_rain:6') - 0.3, [-7.6, 1.2, 3.0], 12, 24, 13, { band: 0.5 });
  sh('sprouts!', t0('R10_rain:9') - 0.4, [-7.5, 0.8, 6.4], 8, 26, 12, { band: 0.55 });
  sh('the dog and the strawberries', t0('R10_rain:13') - 0.3, [-6.4, 0.8, 7.4], 20, 24, 8, { band: 0.55 });
  sh('the baby looks down', t0('R10_rain:14') - 0.3, [-7, 6.0, -1], 10, 20, 28, { band: 0.6, focus: SKYB });
  // R11
  sh('the rain stops', s11.tIn + 0.3, [-8, 3.0, 1], 10, 24, 22, { band: 0.5 });
  sh('a rainbow!', tBow - 0.6, [-8, 7, -12], 6, 18, 40, { band: 0.6, move: 2.6 });
  sh('the baby turns white', t0('R11_rainbow:4') - 0.3, [SKYB[0], SKYB[1], SKYB[2]], 10, 18, 11, { band: 0.6 });
  sh('the dog sniffs the earth', t0('R11_rainbow:7') - 0.3, (t) => { const p = P.dog.at(t).p; return [p[0], 0.7, p[1]]; }, 18, 24, 8, { band: 0.55 });
  sh('home along the road', tHome - 0.2, mid(KD, 1.2), 34, 28, 22, { band: 0.5 });
  sh('pop! pop!', t0('R11_rainbow:9') + 0.8, [CH[0] - 0.5, CH[1] + 1.4, CH[2]], 20, 16, 14, { band: 0.6 });
  sh('he turns and waves', t0('R11_rainbow:10') - 0.3, kidHead('agi', -0.4), 30, 20, 9, { band: 0.55 });
  sh('the last sniff', t0('R11_rainbow:12') - 0.3, (t) => { const p = P.dog.at(t).p; return [p[0], 0.8, p[1]]; }, 40, 24, 10, { band: 0.55 });
  // R_bed (night)
  sh('night: the bedroom', sb.tIn + 0.3, [-51, 2.2, -27.5], 10, 40, 22, { move: 3.4, band: 0.5, exposure: 0.64 });
  sh('the moon at the window', t0('R_bed:3') - 0.3, [bed.MOON[0], bed.MOON[1] - 0.6, bed.MOON[2] + 1], 4, 14, 9, { band: 0.6, exposure: 0.66 });
  sh('sleep tight', t0('R_bed:5') - 0.3, [-51, 1.4, -27.4], 8, 46, 15, { band: 0.55, exposure: 0.62, drift: { dist: 0.15, yaw: 0 } });
  function mix3(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; }
  function B0() { return hall.BELT.x0 + (hall.BELT.x1 - hall.BELT.x0) * 0.55; }

  // speakers: a close shot on whoever speaks, then back to the shot it interrupted
  const authored = shots.slice().sort((a, b) => a.t - b.t);
  const shotAt = (t) => { let s = authored[0]; for (const x of authored) { if (x.t <= t) s = x; else break; } return s; };
  const babyHead = (t) => { const p = BP(t); return inBed(t) ? [bed.MOON[0] - 0.1, bed.MOON[1] - 0.9, bed.MOON[2] + 0.6] : [p[0], p[1] + 0.6, p[2]]; };
  for (const g of tl.segs) {
    if (!['nuna', 'oppa', 'agi', 'dark'].includes(g.who)) continue;
    const cur = shotAt(g.t0), yaw = cur.yaw, bedNow = inBed(g.t0), dim = cur.exposure;
    const head = g.who === 'dark' ? babyHead : kidHead(g.who);
    const close = g.who === 'dark' ? { dist: bedNow ? 7 : 9, pitch: bedNow ? 14 : 18 } : bedNow ? { dist: 9.5, pitch: 50 } : { dist: g.who === 'agi' ? 6.5 : 7.5, pitch: 18 };
    shots.push({ name: `${g.who} speaks: ${g.text.slice(0, 12)}`, t: g.t0 - 0.55, move: 0.8, at: (t) => { const h = head(t); return [h[0], h[1] - (bedNow ? 0 : 0.25), h[2]]; }, focus: head, yaw: bedNow ? 6 : yaw, pitch: close.pitch, dist: close.dist, band: 0.6, ...(dim ? { exposure: dim } : {}), drift: { dist: -0.05, yaw: 0.1 } });
    const next = authored.find((x) => x.t > g.t0);
    const nextSeg = tl.segs.find((x) => x.t0 > g.t1 && ['nuna', 'oppa', 'agi', 'dark'].includes(x.who));
    if ((!next || next.t > g.t1 + 1.4) && !(nextSeg && nextSeg.t0 < g.t1 + 1.6)) shots.push({ ...cur, name: `${cur.name} (again)`, t: g.t1 + 0.35, move: 1.4 });
  }

  // ---- light: the dark room and the night are dimmer and bluer; the flash ---------------------------------------------------
  const tFl = t0('R09_storm:8');
  const mood = (t) => {
    const dim = pulse(t, s7.tIn + 0.4, s9.tIn + 0.8, 1.6, 1.6), night = clamp((t - sb.tIn - 0.6) / 2.4);
    const flash = ((t > tFl && t < tFl + 0.25) || (t > tFl + 0.42 && t < tFl + 0.6)) ? 1 : 0, storm = pulse(t, t0('R09_storm:7') - 0.6, t0('R10_rain:6'), 1.2, 2.0);
    return { dim, night, flash, storm };
  };

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, s4.tIn + 0.6, { gain_db: -5, fadeIn: 1.2, fadeOut: 1.4 });
  D.loop('amb.birds_day', 0, s4.tIn + 0.6, { gain_db: -8, fadeIn: 2.0, fadeOut: 1.4 });
  D.loop('music.home', 0.4, s3.tIn + 0.5, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.build', s4.tIn + 0.5, s7.tIn + 0.2, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.6 });
  D.loop('music.wolf', s7.tIn + 0.8, s9.tIn - 0.2, { gain_db: -9, fadeIn: 2.0, fadeOut: 1.6 });
  D.loop('music.home', s9.tIn + 0.3, t0('R09_storm:7') - 0.5, { gain_db: -6, fadeIn: 1.2, fadeOut: 1.2 });
  D.loop('amb.breeze', tOut + 0.5, sb.tIn + 0.4, { gain_db: -6, fadeIn: 1.2, fadeOut: 1.6 });
  D.loop('music.home', t0('R09_storm:13'), sb.tIn + 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', sb.tIn + 1.2, END - 0.4, { gain_db: -9, fadeIn: 2.0, fadeOut: 3.0 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(s4.tIn + 0.9, 3); flaps(s7.tIn + 0.8, 3); flaps(sb.tIn + 1.0, 3); flaps(tSprout, 2, 'paper.flap_up', -6); flaps(tBloom, 2, 'paper.flap_up', -6); flaps(tBerry, 2, 'paper.flap_up', -6); flaps(tBow, 2, 'paper.flap_up', -4);
  const S1 = (id, t, g = 0) => D.sound(id, t, { gain_db: g });
  S1('wg.pop', at('R02_chimney:5', 0, 2.6), -2); S1('wg.pop', t0('R02_chimney:7') + 0.1, -6); S1('ui.pop', at('R02_chimney:8', 0.25), -6); S1('ui.pop', at('R02_chimney:8', 0.5), -6); S1('ui.pop', at('R02_chimney:8', 0.72), -6);
  S1('tn.squeak', at('R03_door:6', 0.1), -6); S1('wg.tiptoe', t0('R03_door:7') + 0.2, -3); S1('amb.gust', t0('R04_belt:6') + 0.2, -6); S1('amb.gust', at('R06_button:6', 0, 0.3), -5); S1('amb.gust', t0('R09_storm:3') + 0.2, -5);
  [0, 1, 2].forEach((i) => S1('wc.bubble', at('R07_tank:3', 0, 0.3 + i * 0.7), -4)); S1('sm.scurry', t0('R01_walk:9') + 0.3, -3); S1('sm.scurry', t0('R09_storm:5'), -4); S1('wg.tiptoe', t0('R08_baby:7') + 0.2, -4);
  for (let k = 0; k < 3; k++) S1('wc.boing', at('R10_rain:6', 0, 0.3 + k * 0.55), -8); S1('wc.boing', t0('R10_rain:7') + 0.1, -6); S1('wg.pop', tSprout + 0.1, -6); S1('wg.pop', tBloom + 0.1, -6); S1('wg.pop', tBerry + 0.1, -6);
  [0, 1, 2].forEach((i) => S1('wc.bubble', at('R04_belt:2', 0, 1.6 + i * 0.6), -6)); S1('wg.pop', at('R04_belt:7', 0.75), -2);
  S1('build.brick', at('R05_press:2', 0, 1.7), 0); S1('wg.pop', at('R05_press:3', 0, 0.2), -3); S1('wg.pop', at('R05_press:3', 0, 1.9), -3); S1('wg.pop', at('R05_press:4', 0, 0.2), -3);
  S1('ui.pop', at('R06_button:5', 0, 0.3), 0); S1('rp.slide', at('R06_button:6', 0, 0.3), -3);
  S1('paper.pat', t0('R06_button:8') + 0.2, -2); S1('paper.pat', t0('R06_button:8') + 0.5, -2); S1('paper.pat', t0('R06_button:8') + 0.8, -2);
  S1('rp.slide', t0('R09_storm:3') + 0.3, -3); S1('wg.pop', at('R09_storm:3', 0.85), -3);
  S1('build.brick', at('R09_storm:7', 0.6), 1); S1('wolf.flop', tFl, 2);
  S1('wg.pop', at('R11_rainbow:9', 0, 1.6), -6); S1('wg.pop', at('R11_rainbow:9', 0, 2.5), -6); S1('wg.pop', at('R11_rainbow:5', 0.8), -5);
  S1('spk.bird_finch', 2.2, -5); S1('spk.bird_robin', t0('R11_rainbow:3'), -5);

  // speakers' points for the line check
  const _h = new THREE.Vector3(), v3 = (v) => [v.x, v.y, v.z];
  const speakerPoint = (who) => {
    if (who === 'dark') return [[0, 0.3, 0.15], [-0.25, 0.32, 0.15], [0.25, 0.32, 0.15], [0, 0.2, 0.2]].map(([x, y, z]) => v3(baby.headPoint(x * baby.W, y * baby.W, z * baby.W, _h)));
    const k = KIDS[who]; return [[0, 0.36, 0.16], [-0.2, 0.4, 0.16], [0.2, 0.4, 0.16], [0, 0.2, 0.2]].map(([x, y, z]) => v3(k.headPoint(x, y, z, _h)));
  };
  let cam = {};
  return { update, shots, base, speakerPoint, mood, setCam: (c) => { cam = c; }, spots: { door: DOOR, corner: CORNER, sky: SKYB } };
}
