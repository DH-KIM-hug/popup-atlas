// 헨젤과 그레텔 / staging: where everyone is, what they do, the faces, the light, the lens and the sound at every
// moment of R01-R11, as pure functions of the tale time (a capture at T, a seek to T and live play show one picture).
// Every time comes from the timeline (the measured clips), so a re-timed line moves its action with it.
//   R01 room (night)   step and father at the table; Hansel listens behind the door
//   R02 home (night)   Hansel tiptoes out, the pebbles shine, he fills his pockets
//   R03 forest         the walk in (pebbles dropped), father leaves, night: the pebbles shine the way home
//   R04 home -> lane   the second plan; crumbs dropped along the lane
//   R05 glade          berries, a nap under the oak, father gone, dark, the owl; "follow the crumbs"
//   R06 forest floor   no crumbs: the sparrow ate them
//   R07-R09 candy      the candy house; the witch; the cage and the star key; the oven door bangs, the witch flies off
//   R10 river          the duck carries them over
//   R11 home           father runs to them; the spin; night: the cottage windows lit
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

export const STAGING = {
  opening: 3.2,
  leads: { R02_pebbles: 3.4, R03_trail: 3.6, R04_crumbs: 3.6, R05_glade: 3.4, R06_ground: 3.4, R07_candy: 3.6, R08_witch: 1.2, R09_oven: 2.4, R10_river: 4.4, R11_home: 4.0 },
  pads: { 'R02_pebbles:2': { post: 0.6 }, 'R03_trail:4': { post: 0.8 }, 'R05_glade:4': { post: 0.8 }, 'R08_witch:5': { post: 0.6 }, 'R08_witch:10': { post: 0.5 }, 'R09_oven:5': { post: 0.4 }, 'R09_oven:6': { post: 1.4 }, 'R10_river:5': { post: 0.4 }, 'R11_home:4': { post: 0.5 } },
  tail: 4.0,
};

/** A face from a seg's direction tags (the voice actor's notes), per speaker. */
export function faceOf(dir = '', who = '') {
  const d = dir.toLowerCase(), has = (...w) => w.some((x) => d.includes(x));
  if (who === 'bird' || who === 'duck') return has('cheeky') ? 'cheeky' : has('silly', 'giggly') ? 'joy' : 'happy';
  if (has('panic', 'wailing')) return 'panic';
  if (has('cackle')) return 'cackle';
  if (has('grumpy', 'indignant', 'cranky', 'bossy')) return 'grumpy';
  if (has('apologetic', 'regretful')) return 'sad';
  if (has('overjoyed', 'joyful')) return 'joy';
  if (has('relieved') && has('happy', 'grateful')) return 'joy';
  if (has('emotional')) return 'joy';
  if (has('worried', 'hesitant')) return 'worried';
  if (has('tired', 'flat')) return 'stern';
  if (has('clever', 'whisper')) return 'clever';
  if (has('brave', 'determined', 'hopeful')) return 'brave';
  if (has('amused')) return 'sly';
  if (has('cheerful', 'kind', 'sweet', 'grateful')) return 'happy';
  return 'calm';
}

export function stageTale({ D, H, stage, world, cast, setMood }) {
  const tl = D.timeline, at = D.at, L = (id) => tl.byId[id], SC = (k) => tl.byId[k], END = tl.duration;
  const { out, laneAt, PLACES } = world;
  const A = cast;                                                    // hans gret father step witch bird duck owl
  const PEOPLE = ['hans', 'gret', 'father', 'step', 'witch'];
  const R = {}; for (const s of tl.scenes) R[s.key.slice(0, 3)] = s;  // R.R01 ...
  const lane = (u) => laneAt(u);
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  // ---- blocking: keys [t, [x, z], { look, gait, y }] per actor; between two keys at different places the actor goes
  // there (eased), facing the way; holding, faces `look` (deg yaw, an actor's name, or 'lens') ---------------------------------
  const BL = {}, VIS = {}, ACTS = {}, MOOD = {};
  const key = (who, t, p, o = {}) => (BL[who] ||= []).push({ t, p, ...o });
  const vis = (who, t, v) => (VIS[who] ||= []).push([t, v]);
  const act = (who, t0, t1, fn) => (ACTS[who] ||= []).push([t0, t1, fn]);
  const mood = (who, t, f) => (MOOD[who] ||= []).push([t, f]);
  /** A walk through points between t0 and t1 at an even pace. */
  const walk = (who, pts, t0, t1, o = {}) => { let tot = 0; for (let i = 1; i < pts.length; i++) tot += len(pts[i - 1], pts[i]); let acc = 0; key(who, t0, pts[0], { ...o, y: o.y0 ?? o.y ?? 0 }); for (let i = 1; i < pts.length; i++) { acc += len(pts[i - 1], pts[i]); key(who, t0 + (t1 - t0) * acc / tot, pts[i], { ...o, mv: true, lin: i < pts.length - 1, linIn: i > 1 }); } };
  const lanePts = (u0, u1, n = 8, dz = 0, dx = 0) => Array.from({ length: n + 1 }, (_, i) => { const [x, z] = lane(u0 + (u1 - u0) * i / n); return [x + dx, z + dz]; });

  const posAt = (who, t) => {
    const K = BL[who]; if (!K || !K.length) return { p: [0, -50], moving: 0 };
    if (t <= K[0].t) return { p: K[0].p, k: K[0], moving: 0, y: K[0].y ?? 0 };
    for (let i = 1; i < K.length; i++) {
      const a = K[i - 1], b = K[i];
      if (t < b.t) {
        const same = !b.mv || (a.p[0] === b.p[0] && a.p[1] === b.p[1]);
        if (same) return { p: a.p, k: a, moving: 0, y: lerp(a.y ?? 0, b.y ?? 0, ease.io(clamp((t - a.t) / Math.max(0.01, b.t - a.t)))) };
        const u = (t - a.t) / Math.max(0.01, b.t - a.t), e = b.lin && a.lin !== false && b.linIn ? u : b.lin ? (b.linIn ? u : ease.in(u) * 0.5 + u * 0.5) : b.linIn ? ease.out(u) * 0.5 + u * 0.5 : ease.io(u);
        const d = len(a.p, b.p), p = [lerp(a.p[0], b.p[0], e), lerp(a.p[1], b.p[1], e)];
        let before = 0; for (let j = 1; j < i; j++) if (K[j].mv) before += len(K[j - 1].p, K[j].p);
        return { p, k: b, moving: 1, dir: Math.atan2(b.p[0] - a.p[0], b.p[1] - a.p[1]), dist: before + d * e, gait: b.gait || 'walk', y: lerp(a.y ?? 0, b.y ?? 0, e), hopU: u };
      }
    }
    const z = K[K.length - 1]; return { p: z.p, k: z, moving: 0, y: z.y ?? 0 };
  };
  const visAt = (who, t) => { const V = VIS[who]; if (!V) return true; let v = true; for (const [kt, kv] of V) { if (kt <= t) v = kv; else break; } return v; };
  const HEAD = { hans: 1.45, gret: 1.45, father: 2.3, step: 2.25, witch: 2.2, bird: 0.45, duck: 1.6, owl: 0.5 };
  let flyY = () => 0;                                              // the witch's broom height (R09)
  const headAt = (who, t) => { const s = posAt(who, t); return [s.p[0], (s.y ?? 0) + HEAD[who] + (who === 'witch' ? flyY(t) : 0), s.p[1]]; };

  // the lens's position at time t (for "look at the lens"): set once the camera exists
  let lensAt = () => [0, 30, 40];
  const yawToP = (p, q) => deg(Math.atan2(q[0] - p[0], q[1] - p[1]));

  // ---- the places ---------------------------------------------------------------------------------------------------------------
  const RM = PLACES.room.floor;
  const DOOR = [-33.8, 0.8], YARD = [-31.2, 4.6];
  const CG = (() => { const c = out.props.cage.at, yw = 0.15, ap = 1.35 * Math.cos(Math.PI / 8); return [c[0] + 0 - Math.sin(yw) * ap, c[2] + 1.35 - Math.cos(yw) * ap]; })();
  const HOUSE = PLACES.candy.house, HDOOR = [HOUSE[0], HOUSE[1] + 2.3 + 0.7];
  const OVEN = PLACES.candy.oven, OYAW = -0.25, OFRONT = [OVEN[0], OVEN[1] + 1.5];
  const ofw = (dx, dz) => [OFRONT[0] + dx * Math.cos(OYAW) + dz * Math.sin(OYAW), OFRONT[1] - dx * Math.sin(OYAW) + dz * Math.cos(OYAW)];
  const OAK = PLACES.glade.oak;

  // ---- R01: the room at night ---------------------------------------------------------------------------------------------------
  const r1 = R.R01;
  const STEP_R = [-47.4, -19.1], FATHER_R = [-44.0, -20.2], HANS_R = [-49.3, -22.75];
  key('step', 0, STEP_R, { look: 70 }); key('father', 0, FATHER_R, { look: -70 }); key('hans', 0, HANS_R, { look: 60 });
  mood('step', 0, 'stern'); mood('father', 0, 'worried'); mood('hans', 0, 'worried'); mood('gret', 0, 'calm');
  mood('hans', at('R01_night:6', 0, 0), 'scared'); mood('hans', at('R01_night:6', 0.5, 0), 'brave');
  vis('gret', 0, false); vis('witch', 0, false); vis('bird', 0, false); vis('duck', 0, false);
  act('hans', 0, r1.tOut, (t) => ({ pose: { lean: 8, headYaw: -25, headPitch: -4, armR: [30, 10], sway: 3 * Math.sin(t * 0.7) } }));
  act('step', 0, r1.tOut, (t) => ({ pose: { armL: [25, 6], armR: [40, 2] } }));
  act('father', 0, r1.tOut, (t) => ({ pose: { armL: [14, 4], armR: [14, 4], headPitch: 8 } }));

  // ---- R02: Hansel slips out into the moonlit yard and fills his pockets ---------------------------------------------------
  const r2 = R.R02, t22 = L('R02_pebbles:2'), t23 = L('R02_pebbles:3'), t24 = L('R02_pebbles:4');
  key('step', r2.tIn, [-60, -40]); key('father', r2.tIn, [-60, -38]); vis('step', r2.tIn, false); vis('father', r2.tIn, false);
  key('hans', r2.tIn, DOOR, { look: 0 }); vis('hans', r2.tIn, false); vis('hans', t22.t0 - 0.2, true);
  walk('hans', [DOOR, [-32.6, 2.6], YARD], t22.t0, at('R02_pebbles:2', 's0', 2.9), { gait: 'tiptoe' });
  key('hans', t23.t0 - 0.2, YARD, { look: 30 });
  const PICKS = [0, 1, 2, 3, 4, 5].map((k) => t23.t0 + 0.6 + k * 0.75);
  act('hans', t23.t0, t24.t0 + 0.4, (t) => { let bend = 0; for (const p of PICKS) bend = Math.max(bend, pulse(t, p - 0.35, p + 0.35, 0.3, 0.3)); return { pose: { lean: 34 * bend, armR: [70 * bend, 6], headPitch: 16 * bend } }; });
  act('hans', t24.t0 + 0.4, r2.tOut, (t) => ({ pose: { armL: [-10, 18], armR: [-10, 18] } }));
  mood('hans', r2.tIn, 'calm'); mood('hans', t22.t0, 'clever'); mood('hans', at('R02_pebbles:2', 's0', 3.0), 'surprised'); mood('hans', at('R02_pebbles:2', 's0', 4.4), 'joy'); mood('hans', t23.t0, 'clever'); mood('hans', t24.t0, 'happy');
  const nearPebbles = out.yardPebbles.map((m, i) => ({ m, i, d: Math.hypot(m.position.x - YARD[0], m.position.z - YARD[1]) })).sort((a, b) => a.d - b.d).slice(0, 6);

  // ---- R03: the walk into the wood, pebbles dropped; father leaves; night, the pebbles shine the way home ---------------------
  const r3 = R.R03, t31 = L('R03_trail:1'), t32 = L('R03_trail:2'), t33 = L('R03_trail:3'), t34 = L('R03_trail:4'), t35 = L('R03_trail:5');
  vis('father', r3.tIn, true); vis('gret', r3.tIn, true);
  const W3 = t31.t0 - 0.6, W3e = t33.t1 + 0.2;
  walk('father', lanePts(0.0, 0.34, 10, -0.2, 1.4), W3, W3e); walk('gret', lanePts(0.0, 0.32, 10, 0.5, -0.3), W3 + 0.4, W3e + 0.2); walk('hans', lanePts(0.0, 0.3, 10, -0.5, -1.6), W3 + 0.8, W3e + 0.3);
  const [fx3, fz3] = lane(0.34), [gx3, gz3] = lane(0.32), [hx3, hz3] = lane(0.3);
  key('father', t34.t0 - 0.2, [fx3 + 1.4, fz3 - 0.2], { look: 'gret' });
  walk('father', [[fx3 + 1.4, fz3 - 0.2], ...lanePts(0.3, 0.12, 4, -0.4, 0)], t34.t0 + 0.6, t34.t1 + 0.9);
  vis('father', t34.t1 + 0.85, false);
  key('gret', t34.t0, [gx3 - 0.3, gz3 + 0.5], { look: 'father' }); key('hans', t34.t0, [hx3 - 1.6, hz3 - 0.5], { look: 'father' });
  key('gret', t35.t0 + 2.6, [gx3 - 0.3, gz3 + 0.5], { look: 'hans' }); key('hans', t35.t0 + 2.6, [hx3 - 1.6, hz3 - 0.5], { look: 'gret' });
  walk('hans', [[hx3 - 1.6, hz3 - 0.5], ...lanePts(0.27, 0.06, 6, -0.5, 0)], t35.t0 + 3.6, r3.tOut + 1.0);
  walk('gret', [[gx3 - 0.3, gz3 + 0.5], ...lanePts(0.29, 0.08, 6, 0.6, 0)], t35.t0 + 3.4, r3.tOut + 1.0);
  mood('gret', r3.tIn, 'calm'); mood('hans', r3.tIn, 'calm'); mood('father', r3.tIn, 'sad');
  mood('hans', t32.t0, 'clever'); mood('hans', t33.t0, 'calm'); mood('gret', t34.t0, 'worried'); mood('hans', t34.t0, 'worried'); mood('gret', t35.t0, 'surprised'); mood('hans', t35.t0, 'brave'); mood('gret', t35.t0 + 2.4, 'happy');
  const DROPS3 = out.trailPebbles.map((m, i) => ({ m, t: t32.t0 + 0.4 + i * ((W3e - t32.t0 - 0.4) / out.trailPebbles.length) }));
  act('hans', t32.t0, W3e, (t) => { let d = 0; for (const q of DROPS3) d = Math.max(d, pulse(t, q.t - 0.25, q.t + 0.3, 0.2, 0.25)); return { pose: { armR: [-30 + 55 * d, 20], headYaw: -30 * d } }; });

  // ---- R04: the second plan at the cottage; crumbs along the lane -------------------------------------------------------------
  const r4 = R.R04, t43 = L('R04_crumbs:3'), t44 = L('R04_crumbs:4'), t45 = L('R04_crumbs:5'), t46 = L('R04_crumbs:6'), t47 = L('R04_crumbs:7');
  vis('step', r4.tIn, true); vis('father', r4.tIn, true);
  key('step', r4.tIn, [-35.2, 1.4], { look: 30 }); key('father', r4.tIn, [-28.6, 3.2], { look: -60 });
  key('gret', r4.tIn, [-32.2, 4.0], { look: 'step' }); key('hans', r4.tIn, [-30.6, 4.8], { look: 'step' });
  mood('step', r4.tIn, 'stern'); mood('father', r4.tIn, 'worried'); mood('gret', r4.tIn, 'worried'); mood('hans', r4.tIn, 'worried');
  mood('hans', t44.t0, 'clever'); mood('father', t43.t0, 'happy'); mood('gret', t43.t0 + 1.4, 'happy');
  act('father', t43.t0, t43.t1, (t) => ({ pose: { armR: [110, 20], armL: [10, 4] } }));
  act('hans', t44.t0, t44.t1, (t) => ({ pose: { armR: [50, -8], headPitch: 10 } }));
  vis('step', t45.t0 + 0.4, false);
  walk('father', [[-28.6, 3.2], ...lanePts(0.02, 0.34, 10, -0.2, 1.4)], t45.t0 - 0.4, t47.t1 + 0.6);
  walk('gret', [[-32.2, 4.0], ...lanePts(0.0, 0.32, 10, 0.5, -0.3)], t45.t0, t47.t1 + 0.8);
  walk('hans', [[-30.6, 4.8], ...lanePts(0.0, 0.3, 10, -0.5, -1.6)], t45.t0 + 0.3, t47.t1 + 1.0);
  const crumbT0 = t46.t0 + 0.2, crumbT1 = t47.t1 + 0.8;
  const DROPS4 = out.crumbs.map((m, i) => ({ m, t: crumbT0 + i * (crumbT1 - crumbT0) / out.crumbs.length }));
  act('hans', t46.t0, crumbT1, (t) => { let d = 0; for (const q of DROPS4) d = Math.max(d, pulse(t, q.t - 0.2, q.t + 0.25, 0.15, 0.2)); return { pose: { armR: [-25 + 45 * d, 24], headYaw: -25 * d } }; });
  mood('hans', t46.t0, 'clever'); mood('gret', t45.t0, 'calm'); mood('father', t45.t0, 'sad');

  // ---- R05: the glade -----------------------------------------------------------------------------------------------------
  const r5 = R.R05, l5 = (k) => L('R05_glade:' + k);
  const HG = [1.6, -3.6], GG = [6.0, -4.0], FG = [8.2, -5.6];
  walk('father', [...lanePts(0.38, 0.47, 3, -0.2, 1.4), FG], r5.tIn - 0.4, l5(1).t1 + 0.3);
  walk('gret', [...lanePts(0.38, 0.46, 3, 0.5, -0.3), GG], r5.tIn, l5(1).t1 + 0.6);
  walk('hans', [...lanePts(0.38, 0.45, 3, -0.5, -1.6), HG], r5.tIn + 0.2, l5(1).t1 + 0.8);
  key('hans', l5(2).t0, HG, { look: -30 }); key('gret', l5(2).t0, GG, { look: 40 }); key('father', l5(2).t0, FG, { look: -30 });
  const eat = (t, t0, t1) => { const ph = (t - t0) * 2.2, on = pulse(t, t0, t1, 0.4, 0.4); return { pose: { armR: [lerp(10, 120, on * (0.5 + 0.5 * Math.sin(ph * Math.PI))), 10], headPitch: -6 * on } }; };
  act('hans', l5(2).t0, l5(3).t1, (t) => eat(t, l5(2).t0, l5(3).t1)); act('gret', l5(2).t0 + 0.4, l5(3).t1, (t) => eat(t + 0.5, l5(2).t0 + 0.4, l5(3).t1));
  mood('hans', l5(2).t0, 'yum'); mood('gret', l5(2).t0, 'yum'); mood('father', r5.tIn, 'sad');
  const HS5 = [1.5, -6.6], GS5 = [3.6, -6.7];
  walk('hans', [HG, HS5], l5(4).t0 + 0.6, l5(4).t0 + 2.6); walk('gret', [GG, GS5], l5(4).t0 + 0.4, l5(4).t0 + 2.8);
  const tLie = l5(4).t0 + 3.0, tWake = l5(6).t0 + 0.3;
  const lie = (t) => { const k = ease.io(clamp((t - tLie) / 0.9)) * (1 - ease.io(clamp((t - tWake) / 0.9))); return k; };
  act('hans', tLie, tWake + 1.0, (t) => ({ lie: lie(t), pose: { armL: [10, 30 * lie(t)], armR: [10, 30 * lie(t)] } })); act('gret', tLie, tWake + 1.0, (t) => ({ lie: lie(t), pose: { armL: [10, 30 * lie(t)], armR: [10, 30 * lie(t)] } }));
  key('hans', tLie, HS5, { look: 10 }); key('gret', tLie, GS5, { look: -10 });
  mood('hans', l5(4).t0, 'calm'); mood('gret', l5(4).t0, 'calm'); mood('hans', tLie + 0.4, 'sleep'); mood('gret', tLie + 0.2, 'sleep');
  walk('father', [FG, [6.4, -2.2], ...lanePts(0.43, 0.3, 4, -0.2, 0)], l5(5).t0 + 0.2, l5(5).t1 + 1.0); vis('father', l5(5).t1 + 0.95, false);
  mood('hans', tWake, 'worried'); mood('gret', tWake, 'worried'); mood('gret', l5(6).t0 + 2.7, 'sad'); mood('hans', l5(6).t0 + 2.7, 'sad');
  mood('gret', l5(7).t0, 'scared'); mood('hans', l5(8).t0, 'scared'); mood('gret', l5(9).t0 + 1.0, 'brave');
  act('gret', l5(7).t0, l5(9).t0, (t) => ({ pose: { armL: [60, -20], armR: [60, -20], headPitch: 10, x: 0.006 * Math.sin(t * 50) } }));
  act('hans', l5(9).t0, l5(9).t1, (t) => ({ pose: { armR: [80, 30] } }));
  key('hans', tWake + 1.0, HS5, { look: 'gret' }); key('gret', tWake + 1.0, GS5, { look: 'hans' });

  // ---- R06: no crumbs; the sparrow --------------------------------------------------------------------------------------------
  const r6 = R.R06, l6 = (k) => L('R06_ground:' + k);
  const HR6 = [13.2, 3.6], GR6 = [14.6, 4.6], BR6 = [17.4, 5.0];
  walk('hans', [HS5, [5.2, -3.0], ...lanePts(0.57, 0.66, 4, -0.5, 0), HR6], r6.tIn - 0.4, l6(1).t1 + 0.4);
  walk('gret', [GS5, [6.6, -3.2], ...lanePts(0.58, 0.67, 4, 0.6, 0), GR6], r6.tIn - 0.2, l6(1).t1 + 0.6);
  key('hans', l6(2).t0, HR6, { look: 160 }); key('gret', l6(2).t0, GR6, { look: -160 });
  act('hans', l6(3).t0, l6(3).t1, (t) => ({ pose: { lean: 22, headPitch: 18, headYaw: 40 * Math.sin((t - l6(3).t0) * 1.6) } }));
  act('gret', l6(3).t0, l6(3).t1, (t) => ({ pose: { lean: 18, headPitch: 18, headYaw: -40 * Math.sin((t - l6(3).t0) * 1.4) } }));
  key('hans', l6(4).t0, HR6, { look: 'bird' }); key('gret', l6(4).t0, GR6, { look: 'bird' });
  vis('bird', l6(4).t0 - 1.6, true); key('bird', 0, [23, 10]);
  walk('bird', [[21.5, 8.0], BR6], l6(4).t0 - 1.6, l6(4).t0 + 0.2, { gait: 'hop', y: 0 });
  key('bird', l6(4).t0 + 0.4, BR6, { look: -45 });
  mood('hans', r6.tIn, 'calm'); mood('gret', r6.tIn, 'calm'); mood('hans', l6(2).t0 + 1.4, 'surprised'); mood('gret', l6(2).t0 + 1.4, 'surprised'); mood('hans', l6(3).t0, 'worried'); mood('gret', l6(3).t0, 'worried');
  mood('hans', l6(5).t0 + 1.0, 'sad'); mood('gret', l6(5).t0 + 1.0, 'sad'); mood('hans', l6(6).t0, 'cry'); mood('gret', l6(6).t0 + 1.6, 'brave');
  walk('bird', [BR6, [22, 9.5], [30, 12]], l6(6).t0 + 0.4, l6(6).t0 + 3.0, { gait: 'fly', y0: 0, y: 3.0 }); vis('bird', l6(6).t0 + 3.0, false);
  walk('hans', [HR6, ...lanePts(0.7, 0.8, 4, -0.4, 0)], l6(6).t0 + 1.6, r6.tOut + 1.2); walk('gret', [GR6, ...lanePts(0.7, 0.8, 4, 0.45, 0.9)], l6(6).t0 + 1.6, r6.tOut + 1.2);
  act('hans', l6(6).t0 + 1.2, r6.tOut + 1.2, () => ({ pose: { armL: [14, -14] } })); act('gret', l6(6).t0 + 1.2, r6.tOut + 1.2, () => ({ pose: { armR: [14, -14] } }));

  // ---- R07: the candy house ---------------------------------------------------------------------------------------------------
  const r7 = R.R07, l7 = (k) => L('R07_candy:' + k);
  const H7 = [32.0, -2.0], G7 = [35.6, -2.0], HB = [32.6, -3.95], GB = [35.6, -3.95];
  walk('hans', [...lanePts(0.82, 0.94, 3, -0.4, 0), H7], r7.tIn - 0.4, l7(1).t1 + 0.4); walk('gret', [...lanePts(0.83, 0.95, 3, 0.45, 0.9), G7], r7.tIn - 0.2, l7(1).t1 + 0.6);
  key('hans', l7(2).t0, H7, { look: 170 }); key('gret', l7(2).t0, G7, { look: -170 });
  key('hans', l7(4).t0 - 0.2, H7, { look: 170 }); key('gret', l7(4).t0 - 0.2, G7, { look: -170 });
  walk('hans', [H7, HB], l7(4).t0, l7(4).t0 + 1.2); walk('gret', [G7, GB], l7(4).t0 + 0.4, l7(4).t0 + 1.8);
  key('hans', l7(4).t0 + 1.3, HB, { look: 180 }); key('gret', l7(4).t0 + 1.9, GB, { look: 180 });
  const tBiteH = at('R07_candy:4', 0, 1.3), tBiteG = at('R07_candy:4', 0, 3.6);
  act('hans', tBiteH - 0.5, tBiteH + 1.2, (t) => ({ pose: { lean: 14 * pulse(t, tBiteH - 0.5, tBiteH + 1.2, 0.4, 0.4), armL: [60, 10], armR: [60, 10] } }));
  act('gret', tBiteG - 0.6, tBiteG + 1.2, (t) => ({ pose: { y: 0.05 * pulse(t, tBiteG - 0.6, tBiteG + 1.2, 0.3, 0.3), armL: [150, 6], armR: [150, 6], headPitch: -26 } }));
  walk('hans', [HB, H7], l7(5).t0 - 0.2, l7(5).t0 + 1.2); walk('gret', [GB, G7], l7(5).t0, l7(5).t0 + 1.4);
  key('hans', l7(5).t0 + 1.4, H7, { look: 'gret' }); key('gret', l7(5).t0 + 1.6, G7, { look: 'hans' });
  act('hans', l7(5).t0 + 1.2, l7(5).t1, (t) => ({ pose: { armL: [30, -20], armR: [30, -20], lean: -6 } })); act('gret', l7(5).t0 + 1.2, l7(5).t1, (t) => ({ pose: { armL: [30, -20], armR: [30, -20], lean: -6 } }));
  const HC = [33.2, -3.9];
  walk('hans', [H7, HC], l7(6).t0, l7(6).t0 + 1.0); key('hans', l7(6).t0 + 1.1, HC, { look: 180 });
  const CANDY_T = out.roofCandies.map((m, i) => l7(6).t0 + 1.3 + i * 0.8);
  act('hans', l7(6).t0 + 1.0, l7(6).t1 + 0.3, (t) => { let r = 0; for (const c of CANDY_T) r = Math.max(r, pulse(t, c - 0.4, c + 0.35, 0.3, 0.3)); return { pose: { armR: [100 + 60 * r, -6], armL: [20, 0], headPitch: -24, y: 0.03 * r } }; });
  mood('hans', r7.tIn, 'calm'); mood('gret', r7.tIn, 'calm'); mood('hans', at('R07_candy:2', 0, 3.4), 'surprised'); mood('gret', at('R07_candy:2', 0, 3.4), 'surprised'); mood('hans', l7(3).t0, 'joy'); mood('gret', l7(3).t0, 'joy');
  mood('hans', l7(4).t0, 'yum'); mood('gret', l7(4).t0, 'yum'); mood('hans', l7(5).t0, 'joy'); mood('gret', l7(5).t0, 'joy'); mood('hans', l7(6).t0, 'happy');

  // ---- R08: the witch; the cage; the star key ------------------------------------------------------------------------------
  const r8 = R.R08, l8 = (k) => L('R08_witch:' + k);
  const WIT = [36.4, -1.6], WNAP = [38.4, -4.2];
  vis('witch', l8(1).t0 + 0.4, true); key('witch', 0, HDOOR, { look: 0 });
  walk('witch', [[HOUSE[0], HOUSE[1] + 2.0], HDOOR, WIT], l8(1).t0 + 0.4, l8(1).t1 + 0.6);
  key('witch', l8(2).t0, WIT, { look: 'hans' }); key('hans', r8.tIn, H7, { look: 'witch' }); key('gret', r8.tIn, G7, { look: 'witch' });
  const STOMPS = [at('R08_witch:4', 's1', 0.9), at('R08_witch:4', 's1', 1.35), at('R08_witch:4', 's1', 1.8)];
  act('witch', l8(4).t0, l8(4).t1, (t) => { let s = 0; for (const st of STOMPS) s += pulse(t, st - 0.22, st + 0.04, 0.18, 0.04); return { pose: { y: 0.04 * s, armL: [50, 30], armR: [50, 30], lean: -4 + 6 * s } }; });
  // into the cage: the witch leads Hansel in; the door shuts behind him
  const tCage0 = l8(5).t0 + 0.2, tCage1 = at('R08_witch:5', 's0', 2.6);
  walk('witch', [WIT, [CG[0] + 2.0, CG[1] + 1.8]], tCage0 - 0.3, tCage1 - 0.2);
  walk('hans', [H7, [CG[0] + 0.3, CG[1] + 2.0], CG], tCage0, tCage1);
  key('hans', tCage1 + 0.3, CG, { look: 20 }); key('witch', tCage1 + 0.2, [CG[0] + 2.0, CG[1] + 1.8], { look: -40 });
  const DOOR8 = track([[tCage0 - 0.6, 0], [tCage0, -1.7], [tCage1 + 0.1, -1.7], [tCage1 + 0.5, 0, 'snap'], [at('R08_witch:10', 0, 0.2), 0], [at('R08_witch:10', 0, 0.9), -1.8, 'back']]);
  mood('witch', l8(1).t0, 'sly'); mood('witch', l8(3).t0, 'grumpy'); mood('witch', l8(5).t0, 'cackle');
  mood('hans', l8(1).t0, 'surprised'); mood('gret', l8(1).t0, 'surprised'); mood('hans', l8(3).t0, 'scared'); mood('gret', l8(3).t0, 'scared'); mood('hans', tCage1, 'sad');
  // Gretel at the cage; the witch naps by the house
  const GC8 = [CG[0] + 1.3, CG[1] + 2.3];
  walk('gret', [G7, [32, 0.2], GC8], l8(6).t0 - 0.4, l8(6).t0 + 2.2); key('gret', l8(6).t0 + 2.4, GC8, { look: -40 });
  walk('witch', [[CG[0] + 2.0, CG[1] + 1.8], [36, -1.0], WNAP], l8(6).t0 + 0.2, l8(6).t0 + 3.6); key('witch', l8(6).t0 + 3.8, WNAP, { look: 10 });
  mood('witch', l8(6).t0 + 3.6, 'sleep');
  act('witch', l8(6).t0 + 3.6, l8(11).t1 + 4, (t) => ({ pose: { lean: 8, headPitch: 18 + 3 * Math.sin(t * 1.3), headRoll: 10, armL: [8, -10], armR: [8, -10] } }));
  const GK = [33.6, -0.4];
  walk('gret', [GC8, GK, [36.4, -2.6]], l8(7).t0 + 0.5, l8(7).t0 + 3.0, { gait: 'tiptoe' }); key('gret', l8(7).t0 + 3.4, [36.4, -2.6], { look: 120 });
  walk('gret', [[36.4, -2.6], GK, GC8], l8(7).t1 - 0.6, l8(8).t0 + 1.4, { gait: 'tiptoe' }); key('gret', l8(8).t0 + 1.6, GC8, { look: -50 });
  mood('gret', l8(6).t0, 'worried'); mood('gret', l8(7).t0, 'clever'); mood('gret', l8(8).t0, 'calm'); mood('gret', l8(9).t0, 'clever'); mood('gret', at('R08_witch:10', 0, 0.4), 'joy');
  act('gret', l8(7).t0 + 3.0, l8(10).t0 + 0.3, (t) => ({ keys: true, pose: { armR: [70, 6], headPitch: 10 } }));
  act('gret', l8(9).t0, l8(10).t0 + 0.4, (t) => ({ keys: true, pose: { armR: [80, -10], lean: 8, headPitch: 12 } }));
  const tOut8 = at('R08_witch:10', 0, 2.6);
  walk('hans', [CG, [CG[0] + 0.3, CG[1] + 2.2]], tOut8, tOut8 + 0.7, { gait: 'hop' });
  key('hans', tOut8 + 0.9, [CG[0] + 0.3, CG[1] + 2.2], { look: 'gret' }); key('gret', tOut8 + 0.9, GC8, { look: 'hans' });
  mood('hans', at('R08_witch:10', 0, 1.0), 'surprised'); mood('hans', tOut8, 'joy');

  // ---- R09: the oven ---------------------------------------------------------------------------------------------------------
  const r9 = R.R09, l9 = (k) => L('R09_oven:' + k);
  const H9 = ofw(-2.4, 2.2), G9 = ofw(-1.3, 2.4), W9 = ofw(-0.1, 1.2);
  walk('hans', [[CG[0] + 0.3, CG[1] + 2.2], [33, 1.4], H9], r9.tIn - 1.4, l9(1).t1 + 0.3); walk('gret', [GC8, [33.6, 1.0], G9], r9.tIn - 1.2, l9(1).t1 + 0.5);
  key('hans', l9(2).t0, H9, { look: 'witch' }); key('gret', l9(2).t0, G9, { look: 'witch' });
  walk('witch', [WNAP, [37.6, -1.6], ofw(0.4, 2.0)], l9(2).t0 + 0.8, l9(2).t1);
  key('witch', l9(3).t0, ofw(0.4, 2.0), { look: 'gret' });
  act('witch', l9(2).t0 + 0.6, l9(2).t1, (t) => ({ pose: { armL: [80, 10 + 10 * Math.sin(t * 3)], armR: [80, 10 - 10 * Math.sin(t * 3)], lean: 10, headYaw: 30 * Math.sin(t * 1.4) } }));
  walk('witch', [ofw(0.4, 2.0), W9], l9(4).t0 + 0.4, l9(4).t0 + 1.8); key('witch', l9(4).t0 + 2.0, W9, { look: 180 + deg(OYAW) });
  const tPeek = l9(4).t0 + 1.8, tPush = at('R09_oven:4', 0, 4.4), tBang = at('R09_oven:5', 0, 0.12);
  act('witch', tPeek, tBang, (t) => ({ pose: { lean: 20 * ease.io(clamp((t - tPeek) / 0.8)), headPitch: 12, armL: [40, 10], armR: [40, 10] } }));
  const GP = ofw(2.05, 1.15);
  walk('gret', [G9, GP], l9(4).t0 + 2.0, tPush - 0.4); key('gret', tPush - 0.3, GP, { look: -90 + deg(OYAW) });
  act('gret', tPush - 0.6, tBang + 0.8, (t) => { const k = pulse(t, tPush - 0.6, tBang + 0.8, 0.4, 0.4); return { pose: { armL: [85 * k, -10], armR: [85 * k, -10], lean: 18 * k } }; });
  const ODOOR = track([[0, 0], [r7.tIn, 0], [r7.tIn + 1.6, 1.9], [tPush - 0.1, 1.9], [tBang, 0, 'in']]);
  // BANG: the witch jumps, her hat flies; she mounts her broom and flies off by the chimney
  const tFly = at('R09_oven:6', 0, 0.3), tGone = l9(6).t1 + 0.5;
  act('witch', tBang, tFly, (t) => { const j = pulse(t, tBang, tBang + 0.7, 0.12, 0.5); return { pose: { y: 0.25 * j, armL: [150 * j + 20, 30], armR: [150 * j + 20, 30], lean: -14 * j }, hat: clamp((t - tBang) / 1.6) }; });
  act('witch', tFly, END, (t) => ({ broom: true, hat: 1, pose: { lean: 18, armL: [60, -20], armR: [60, -20], step: 0.6 } }));
  key('witch', tFly - 0.1, W9, { look: 90 });
  const CT = out.chimneyTop;
  walk('witch', [W9, [W9[0] + 1.4, W9[1] - 0.6], [CT[0] + 1.4, CT[2] + 0.9], [CT[0] - 6, CT[2] - 2]], tFly, tGone, { gait: 'fly', y: 0 });
  const WY = track([[tFly, 0], [tFly + 1.2, 2.2], [at('R09_oven:6', 's1', 0), 5.4], [tGone, 8.6]], 'io');
  flyY = (t) => (t > tFly ? WY(t) : 0);
  vis('witch', tGone, false);
  mood('witch', l9(2).t0 + 0.6, 'grumpy'); mood('witch', l9(3).t0 + 2.6, 'sly'); mood('witch', tBang, 'panic');
  mood('hans', r9.tIn, 'calm'); mood('gret', r9.tIn, 'calm'); mood('hans', l9(2).t0, 'scared'); mood('gret', l9(2).t0, 'worried'); mood('gret', l9(3).t0, 'clever'); mood('gret', tPush - 0.5, 'brave'); mood('hans', tBang, 'surprised'); mood('gret', tBang + 0.6, 'surprised');
  mood('hans', l9(6).t0 + 2, 'joy'); mood('gret', l9(6).t0 + 2, 'joy');
  key('hans', l9(7).t0 - 0.4, H9, { look: 'gret' }); walk('hans', [H9, [GP[0] - 0.9, GP[1] + 0.4]], l9(7).t0, l9(7).t0 + 1.2); key('hans', l9(7).t0 + 1.3, [GP[0] - 0.9, GP[1] + 0.4], { look: 'gret' }); key('gret', l9(7).t0, GP, { look: 'hans' });
  act('hans', at('R09_oven:7', 's1', 0), r9.tOut, () => ({ pose: { armR: [24, -16] } })); act('gret', at('R09_oven:7', 's1', 0), r9.tOut, () => ({ pose: { armL: [24, -16] } }));

  // ---- R10: the river and the duck ------------------------------------------------------------------------------------------
  const r10 = R.R10, l10 = (k) => L('R10_river:' + k);
  const HB10 = [31.6, 14.6], GB10 = [33.4, 14.9], DK0 = [52, 19.6], DK1 = [32.6, 17.4], DK2 = [32.6, 21.6], HN = [31.4, 25.0], GN = [33.8, 25.2];
  walk('hans', [[GP[0] - 0.9, GP[1] + 0.4], [36, 4], [32, 10], HB10], r10.tIn - 0.6, l10(1).t0 + 1.6); walk('gret', [GP, [37, 4], [33.6, 10], GB10], r10.tIn - 0.4, l10(1).t0 + 1.8);
  key('hans', l10(1).t0 + 2.0, HB10, { look: 10 }); key('gret', l10(1).t0 + 2.0, GB10, { look: -10 });
  vis('duck', 0, false); vis('duck', l10(3).t0 - 0.6, true); key('duck', 0, DK0, { look: -90 });
  walk('duck', [DK0, [40, 18.6], DK1], l10(3).t0 - 0.6, l10(3).t1 + 0.8, { gait: 'swim' }); key('duck', l10(4).t0, DK1, { look: -150 });
  const DBACK = 1.05;
  const tOn = at('R10_river:5', 0, 0.9), tCross0 = at('R10_river:5', 0, 2.6), tCross1 = at('R10_river:6', 0, 0.4), tOff = at('R10_river:6', 0, 1.6);
  walk('hans', [HB10, [DK1[0] - 0.35, DK1[1] - 0.1]], tOn, tOn + 0.6, { gait: 'hop', y0: 0, y: DBACK }); walk('gret', [GB10, [DK1[0] + 0.45, DK1[1] + 0.25]], tOn + 0.5, tOn + 1.1, { gait: 'hop', y0: 0, y: DBACK });
  key('duck', tCross0, DK1, { look: 0 }); walk('duck', [DK1, DK2], tCross0, tCross1, { gait: 'swim' }); key('duck', tCross1 + 0.2, DK2, { look: 0 });
  key('hans', tCross0, [DK1[0] - 0.35, DK1[1] - 0.1], { look: 0, y: DBACK }); walk('hans', [[DK1[0] - 0.35, DK1[1] - 0.1], [DK2[0] - 0.35, DK2[1] - 0.1]], tCross0, tCross1, { gait: 'ride', y: DBACK });
  key('gret', tCross0, [DK1[0] + 0.45, DK1[1] + 0.25], { look: 0, y: DBACK }); walk('gret', [[DK1[0] + 0.45, DK1[1] + 0.25], [DK2[0] + 0.45, DK2[1] + 0.25]], tCross0, tCross1, { gait: 'ride', y: DBACK });
  walk('hans', [[DK2[0] - 0.35, DK2[1] - 0.1], HN], tOff, tOff + 0.6, { gait: 'hop', y0: DBACK, y: 0 }); walk('gret', [[DK2[0] + 0.45, DK2[1] + 0.25], GN], tOff + 0.4, tOff + 1.0, { gait: 'hop', y0: DBACK, y: 0 });
  key('hans', tOff + 0.8, HN, { look: 'duck' }); key('gret', tOff + 1.2, GN, { look: 'duck' }); key('duck', tOff + 1.2, DK2, { look: 180 }); key('duck', l10(7).t0 + 0.6, DK2, { look: 'lens' });  // turns to the girl stroking it
  const GS10 = [DK2[0] + 0.8, DK2[1] + 2.0];
  walk('gret', [GN, GS10], l10(7).t0, l10(7).t0 + 0.9); key('gret', l10(7).t0 + 1.0, GS10, { look: 'duck' });
  act('gret', l10(7).t0 + 0.9, l10(7).t1 + 0.3, (t) => ({ pose: { armR: [70 + 12 * Math.sin(t * 5), -6], lean: 10 } }));
  mood('hans', r10.tIn, 'calm'); mood('gret', r10.tIn, 'calm'); mood('hans', l10(1).t0 + 1.6, 'worried'); mood('gret', l10(1).t0 + 1.6, 'worried'); mood('hans', l10(3).t0, 'surprised'); mood('gret', l10(3).t0, 'surprised');
  mood('hans', l10(5).t0, 'joy'); mood('gret', l10(5).t0, 'joy'); mood('gret', l10(7).t0, 'happy'); mood('duck', 0, 'happy'); mood('duck', l10(7).t0 + 1, 'joy');
  vis('duck', r10.tOut + 2.0, false);

  // ---- R11: home ---------------------------------------------------------------------------------------------------------------
  const r11 = R.R11, l11 = (k) => L('R11_home:' + k);
  const [kx, kz] = lane(0.19), MEET = [-24.6, 6.6], FS = [-29.0, 5.4];
  vis('father', r11.tIn, true); key('father', r11.tIn, FS, { look: 60 });
  walk('hans', [[kx - 0.4, kz - 0.6], ...lanePts(0.17, 0.09, 4, -0.5, 0)], r11.tIn, l11(2).t1); walk('gret', [[kx + 0.4, kz + 0.6], ...lanePts(0.175, 0.095, 4, 0.55, 0.9)], r11.tIn, l11(2).t1);
  const [hx11, hz11] = lane(0.09), [gx11, gz11] = lane(0.095);
  const H11 = [hx11 - 0.5, hz11], G11 = [gx11 + 0.9, gz11 + 0.55];
  key('hans', l11(3).t0, H11, { look: 'father' }); key('gret', l11(3).t0, G11, { look: 'father' });
  act('father', l11(2).t0, l11(3).t0, (t) => ({ pose: { headYaw: 40 * Math.sin((t - l11(2).t0) * 1.2), armR: [60, 30] } }));
  key('father', l11(3).t0, FS, { look: 'hans' });
  const FM = [(H11[0] + G11[0]) / 2 - 0.6, (H11[1] + G11[1]) / 2 - 1.0];
  walk('father', [FS, FM], at('R11_home:3', 's1', -0.2), l11(3).t1 + 0.2, { gait: 'run' });
  act('father', l11(3).t0, at('R11_home:3', 's1', 0), () => ({ pose: { armL: [130, 30], armR: [130, 30] } }));
  // the lift and the spin: the children ride the father's arms round him
  const tLift = l11(4).t0 + 0.6, tSpin1 = l11(4).t1 + 0.4, tDown = tSpin1 + 0.4;
  const SPIN = track([[tLift, 0], [tLift + 0.6, 0], [tSpin1, 720, 'io2']]);
  const LIFT = (t) => ease.io(clamp((t - tLift) / 0.6)) * (1 - ease.io(clamp((t - tDown) / 0.6)));
  act('father', tLift - 0.4, tDown + 0.6, (t) => ({ spin: SPIN(t), pose: { armL: [lerp(20, 95, LIFT(t)), 40], armR: [lerp(20, 95, LIFT(t)), 40], lean: -6 * LIFT(t) } }));
  for (const [who, side] of [['hans', -1], ['gret', 1]]) act(who, tLift - 0.2, tDown + 0.6, (t) => ({ carried: { side, k: LIFT(t), spin: SPIN(t) }, pose: { armL: [120, 20], armR: [120, 20] } }));
  key('father', tDown + 0.8, FM, { look: 0 }); key('hans', tDown + 0.8, H11, { look: 'father' }); key('gret', tDown + 0.8, G11, { look: 'father' });
  act('father', l11(6).t0, l11(6).t1, () => ({ pose: { lean: 12, headPitch: 14, armL: [30, 30], armR: [30, 30] } }));
  act('hans', l11(7).t0, l11(7).t1 + 1, () => ({ pose: { armL: [40, 20], armR: [40, 20] } })); act('gret', l11(7).t0, l11(7).t1 + 1, () => ({ pose: { armL: [40, 20], armR: [40, 20] } }));
  mood('father', r11.tIn, 'worried'); mood('hans', r11.tIn, 'calm'); mood('gret', r11.tIn, 'calm'); mood('hans', l11(2).t0 + 1.2, 'happy'); mood('gret', l11(2).t0 + 1.2, 'happy');
  mood('father', l11(3).t0, 'joy'); mood('hans', l11(3).t0 + 1, 'joy'); mood('gret', l11(3).t0 + 1, 'joy');
  mood('hans', l11(6).t0, 'calm'); mood('gret', l11(6).t0, 'calm'); mood('hans', l11(7).t0, 'joy'); mood('gret', l11(7).t0, 'joy'); mood('father', l11(7).t0, 'joy');
  // the last line: night, everyone inside (the windows lit)
  const tIn11 = l11(8).t0 - 0.2;
  for (const w of ['hans', 'gret', 'father']) vis(w, tIn11, false);

  // ---- sort the keys ---------------------------------------------------------------------------------------------------------
  for (const k in BL) BL[k].sort((a, b) => a.t - b.t);
  for (const k in VIS) VIS[k].sort((a, b) => a[0] - b[0]);
  for (const k in MOOD) MOOD[k].sort((a, b) => a[0] - b[0]);
  const moodAt = (who, t) => { const M = MOOD[who]; if (!M) return 'calm'; let f = M[0][1]; for (const [kt, kf] of M) { if (kt <= t) f = kf; else break; } return f; };

  // ---- the light: night, dusk, day ------------------------------------------------------------------------------------------
  const NIGHT = track([[0, 1], [r2.tOut, 1], [r3.tIn + 0.4, 1], [r3.tIn + 3.0, 0], [t34.t0 + 0.5, 0], [t35.t0 + 0.4, 1],
    [r3.tOut + 0.6, 1], [r4.tIn + 3.0, 0], [l5(6).t0 - 0.5, 0], [l5(8).t0 + 0.2, 1], [r5.tOut, 1], [r6.tIn + 3.0, 0.45], [l6(4).t0, 0],
    [l11(8).t0 - 1.6, 0], [l11(8).t0 + 0.6, 1]], 'io');

  // ---- the props by time ---------------------------------------------------------------------------------------------------
  const keyCards = cast.keys;
  const sparkY = out.sparkles(10, (i) => { const m = out.yardPebbles[(i * 5) % out.yardPebbles.length]; return [m.position.x, 0.3, m.position.z]; });
  const sparkT = out.sparkles(10, (i) => { const m = out.trailPebbles[i % out.trailPebbles.length]; return [m.position.x, 0.3, m.position.z]; });
  const props = (t) => {
    // yard pebbles: those Hansel picks go into his pocket
    for (const q of nearPebbles) q.m.visible = !(t >= PICKS[Math.min(5, nearPebbles.indexOf(q))] && t < r3.tIn + 1);
    // the moon makes the pebbles shine: sparkles blink
    const shineY = t > at('R02_pebbles:2', 's0', 3.0) && t < r2.tOut, shineT = t > t35.t0 + 0.4 && t < r3.tOut + 1.5;
    sparkY.forEach((m, i) => { m.visible = shineY && ((t * 1.7 + i * 0.37) % 1) < 0.5; m.rotation.y = t * 0.6 + i; });
    sparkT.forEach((m, i) => { m.visible = shineT && ((t * 1.5 + i * 0.41) % 1) < 0.5; m.rotation.y = t * 0.6 + i; });
    for (const q of DROPS3) q.m.visible = t >= q.t && t < r4.tIn;
    for (const q of DROPS4) q.m.visible = t >= q.t && t < r5.tOut;
    out.roofCandies.forEach((m, i) => { m.visible = (t < tBiteG + 0.2 || t >= CANDY_T[i]) && t >= r7.tIn - 1; });
    out.props.cage.doorPv.rotation.y = DOOR8(t);
    if (cast.ovenDoor) cast.ovenDoor.rotation.y = ODOOR(t);
    // smoke from the oven chimney (the oven is lit from R07 on); a puff climbs, drifts, and the next one follows
    out.puffs.forEach((m, i) => { const per = 3.6, ph = ((t / per + i / out.puffs.length) % 1), on = t > r7.tIn - 2; m.visible = on && ph < 0.92; m.position.set(CT[0] + ph * 2.2 + 0.2 * Math.sin(t + i), CT[1] + 0.3 + ph * 4.2, CT[2] - ph * 1.2); m.rotation.y = 0.4 * Math.sin(t * 0.3 + i); m.scale.setScalar(0.85); });
    // the owl blinks in the dark wood
    const owlOn = t > l5(7).t0 - 1 && t < r5.tOut + 1; A.owl.group.visible = owlOn; A.owl.blink(((t * 0.8) % 1) > 0.1);
  };

  // ---- one actor at time t ---------------------------------------------------------------------------------------------------
  const STRIDE = { hans: 0.55, gret: 0.52, father: 0.8, step: 0.75, witch: 0.7 };
  const personAt = (who, t, sp) => {
    const s = posAt(who, t), me = sp && sp.who === who;
    let yaw = 0, face = me ? faceOf(sp.seg.direction, who) : moodAt(who, t);
    if (s.moving && s.gait !== 'ride') yaw = deg(s.dir);
    else { const lk = s.k?.look ?? 'lens'; if (typeof lk === 'number') yaw = lk; else if (lk === 'lens') { const c = lensAt(t); yaw = deg(Math.atan2(c[0] - s.p[0], c[2] - s.p[1])); } else { const q = posAt(lk, t).p; yaw = yawToP(s.p, q); } }
    const ph = s.moving ? (s.dist || 0) / (STRIDE[who] || 0.6) : 0, run = s.gait === 'run', tip = s.gait === 'tiptoe';
    const walking = s.moving && ['walk', 'run', 'tiptoe'].includes(s.gait);
    const sw = walking ? Math.sin(Math.PI * ph) : 0;
    const pose = { step: sw * (tip ? 0.5 : run ? 1.2 : 0.9), armL: [walking ? -sw * (run ? 50 : 26) : 4, 0], armR: [walking ? sw * (run ? 50 : 26) : 4, 0], lean: walking ? (run ? 14 : tip ? 10 : 4) : 0, y: walking ? (run ? 0.05 : 0.025) * Math.abs(Math.sin(Math.PI * ph)) : 0 };
    let y = s.y ?? 0, hop = 0;
    if (s.moving && s.gait === 'hop') { const u = s.hopU ?? 0; hop = Math.sin(Math.PI * u); y += 0.9 * hop; pose.armL = [80 * hop, 10]; pose.armR = [80 * hop, 10]; }
    // breathe; look at whoever speaks (or the lens)
    pose.headPitch = 2 * Math.sin(t * 1.1 + who.length);
    let headYaw = 0;
    if (sp && sp.who !== who && A[sp.who] && sp.who !== 'nar' && visAt(sp.who, t)) { const q = headAt(sp.who, t); headYaw = clamp(((yawToP(s.p, [q[0], q[2]]) - yaw + 540) % 360) - 180, -60, 60); }
    else if (!s.moving) { const c = lensAt(t); headYaw = clamp(((deg(Math.atan2(c[0] - s.p[0], c[2] - s.p[1])) - yaw + 540) % 360) - 180, -50, 50) * 0.6; }
    pose.headYaw = headYaw;
    if (me) pose.headPitch += 3 * sp.level;
    const o = { p: [s.p[0], y, s.p[1]], yaw, face, open: me ? sp.open : false, pose, vis: visAt(who, t), lie: 0, spin: null, carried: null, keys: false, broom: false, hat: 0 };
    for (const [t0, t1, fn] of ACTS[who] || []) if (t >= t0 && t < t1) { const r = fn(t); if (r.pose) Object.assign(o.pose, r.pose); for (const k of ['lie', 'spin', 'carried', 'keys', 'broom', 'hat']) if (r[k] !== undefined) o[k] = r[k]; if (r.face) o.face = r.face; }
    if (who === 'witch' && o.broom) o.p[1] = WY(t) + 0.2 * Math.sin(t * 5);
    return o;
  };
  const _v = new THREE.Vector3();
  const update = (t) => {
    const sp = D.speaking(t);
    setMood(NIGHT(t));
    const st = {};
    for (const who of PEOPLE) st[who] = personAt(who, t, sp);
    for (const who of PEOPLE) {
      const a = A[who], o = st[who];
      a.group.visible = o.vis;
      a.root.rotation.set(0, 0, 0); a.root.position.set(0, 0, 0);
      if (o.carried && o.carried.k > 0.001) {            // riding the father's arms round him
        const f = st.father, ang = rad(f.yaw + o.carried.spin) + o.carried.side * 0.9, r = 0.95, k = o.carried.k;
        const cx = f.p[0] + Math.sin(ang) * r, cz = f.p[2] + Math.cos(ang) * r;
        o.p = [lerp(o.p[0], cx, k), lerp(o.p[1], 1.25, k), lerp(o.p[2], cz, k)]; o.yaw = lerp(o.yaw, deg(ang) + 180, k);
      }
      a.group.position.set(o.p[0], o.p[1], o.p[2]); a.group.rotation.set(0, rad(o.yaw + (o.spin || 0)), 0);
      if (o.lie > 0) { a.root.rotation.x = -rad(84) * o.lie; a.root.position.set(0, 0.06 * o.lie, -0.0); }
      a.setFace(o.face, o.open); a.pose(o.pose);
      if (a.hat) { const h = o.hat; a.hat.visible = h < 0.98; if (h > 0) { a.hat.position.set(0.1 + h * 0.9, a.hat.userData.y0 + h * 2.6, a.hat.userData.z0 - h * 0.6); a.hat.rotation.set(-h * 2.2, h * 4, h * 1.4); } else { a.hat.position.set(0, a.hat.userData.y0, a.hat.userData.z0); a.hat.rotation.set(0, 0, 0); } }
      if (who === 'witch') cast.broom.visible = o.broom && o.vis;
      if (who === 'gret') keyCards.visible = o.keys && o.vis;
    }
    // the birds
    for (const who of ['bird', 'duck']) {
      const a = A[who], s = posAt(who, t), me = sp && sp.who === who, v = visAt(who, t);
      a.group.visible = v; if (!v) continue;
      let yaw = s.moving ? deg(s.dir) : (typeof s.k?.look === 'number' ? s.k.look : 0), y = s.y ?? 0, flap = 0, bob = 0;
      if (s.moving && s.gait === 'hop') { const ph = (s.dist || 0) / 0.5; bob = 0.25 * Math.abs(Math.sin(Math.PI * ph)); flap = 0.3 * Math.abs(Math.sin(Math.PI * ph)); }
      if (s.moving && s.gait === 'fly') { flap = 0.5 + 0.5 * Math.sin(t * 22); y = (s.y ?? 0) * Math.min(1, (s.dist || 0) / 2); }
      if (who === 'duck') bob = 0.03 * Math.sin(t * 2.1);
      a.group.position.set(s.p[0], y, s.p[1]); a.group.rotation.y = rad(yaw);
      a.setFace(me ? faceOf(sp.seg.direction, who) : moodAt(who, t), me ? sp.open : false);
      a.pose({ flap: me ? 0.15 * sp.level : flap, bob, headYaw: me ? 0 : 6 * Math.sin(t * 1.3), headPitch: me ? -6 * sp.level : 0, tilt: who === 'duck' ? 2 * Math.sin(t * 1.7) : 0 });
    }
    // the crumb in the sparrow's beak until it speaks
    cast.crumb.visible = A.bird.group.visible && t < at('R06_ground:5', 0, 0.2);
    props(t);
  };

  // ---- the lens -------------------------------------------------------------------------------------------------------------
  const base = { band: 0.4, ramp: 0.3, blur: 16, exposure: 0.84, near: 1 };
  const sm = (who, dy = 0) => (t) => { const h = headAt(who, t); return [h[0], h[1] + dy, h[2]]; };
  const mid = (a, b, dy = 0) => (t) => { const p = headAt(a, t), q = headAt(b, t); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + dy, (p[2] + q[2]) / 2]; };
  const trio = (dy = 0) => (t) => { const ps = ['hans', 'gret', 'father'].filter((w) => visAt(w, t)).map((w) => headAt(w, t)); const n = ps.length || 1; return [ps.reduce((s, p) => s + p[0], 0) / n, ps.reduce((s, p) => s + p[1], 0) / n + dy, ps.reduce((s, p) => s + p[2], 0) / n]; };
  const shots = [];
  const shot = (name, t, at2, o = {}) => shots.push({ name, t, move: o.move ?? 2.0, at: at2, yaw: o.yaw ?? 0, pitch: o.pitch ?? 30, dist: o.dist ?? 14, band: o.band ?? 0.42, focus: o.focus, drift: o.drift ?? { dist: -0.08, yaw: 0.12 } });
  const close = (who, t, o = {}) => shot(`close: ${who}`, t, sm(who, -0.15), { dist: who === 'bird' ? 4.6 : 7.4, pitch: 22, band: 0.5, ...o });
  const med = (who, t, o = {}) => shot(`medium: ${who}`, t, sm(who, -0.4), { dist: 11.5, pitch: 27, band: 0.46, ...o });
  // R01
  shot('wide: the room at night', 0, [RM[0] + 4.5, 1.6, RM[2] + 3.6], { move: 0, yaw: 4, pitch: 34, dist: 23, band: 0.4 });
  shot('the empty cupboard', at('R01_night:2', 0, -0.6), [RM[1] - 0.5, 1.9, RM[2] + 3.2], { yaw: -32, pitch: 22, dist: 12, band: 0.44 });
  shot('Hansel at the door', at('R01_night:3', 0, -0.6), sm('hans', -0.3), { yaw: 24, pitch: 45, dist: 8.8, band: 0.46 });
  med('step', at('R01_night:4', 0, -1.9), { yaw: 14, dist: 10.5, move: 1.6 });
  med('father', at('R01_night:5', 0, -1.9), { yaw: -16, dist: 10.5, move: 1.6 });
  close('hans', at('R01_night:6', 0, -0.6), { yaw: 26, dist: 7.6, pitch: 46 });
  // R02
  shot('wide: the cottage at night', r2.tIn + 0.2, [-33, 2.4, 1.5], { move: 3.0, yaw: 6, pitch: 30, dist: 26, band: 0.4 });
  shot('Hansel slips out', t22.t0 - 0.4, sm('hans', -0.5), { yaw: 10, pitch: 26, dist: 13, band: 0.46 });
  shot('the pebbles shine', at('R02_pebbles:2', 's0', 2.6), [YARD[0] + 0.3, 0.8, YARD[1] + 0.4], { yaw: 4, pitch: 38, dist: 10, band: 0.5 });
  med('hans', t23.t0 - 0.3, { yaw: 14, dist: 9.5, pitch: 30 });
  close('hans', t24.t0 + 1.2, { yaw: 10 });
  // R03
  shot('wide: into the wood', r3.tIn + 0.3, trio(-0.6), { move: 3.0, yaw: 8, pitch: 34, dist: 24, band: 0.4, drift: { dist: -0.1, yaw: 0.2 } });
  shot('pebbles dropped', t32.t0 - 0.4, sm('hans', -0.8), { yaw: -18, pitch: 30, dist: 10, band: 0.46 });
  shot('deeper in', t33.t0 - 0.2, trio(-0.6), { yaw: 10, pitch: 30, dist: 17, band: 0.42 });
  shot('father leaves', t34.t0 - 0.4, mid('gret', 'hans', -0.6), { yaw: 14, pitch: 28, dist: 14, band: 0.44 });
  shot('night: the pebbles shine', t35.t0 - 0.2, mid('gret', 'hans', -0.7), { yaw: -10, pitch: 36, dist: 15, band: 0.44 });
  // R04
  shot('wide: the cottage by day', r4.tIn + 0.3, [-32.4, 1.8, 2.8], { move: 3.0, yaw: 4, pitch: 30, dist: 20, band: 0.42 });
  med('father', t43.t0 - 1.9, { yaw: -10, move: 1.6 });
  shot('Hansel thinks of crumbs', t44.t0 - 0.4, sm('hans', -0.3), { yaw: 12, pitch: 24, dist: 8.6, band: 0.48 });
  shot('off to the wood', t45.t0 - 0.2, trio(-0.6), { yaw: 6, pitch: 32, dist: 20, band: 0.42 });
  shot('crumbs along the lane', t46.t0 - 0.2, sm('hans', -1.0), { yaw: -24, pitch: 34, dist: 11, band: 0.46 });
  // R05
  shot('wide: the glade', r5.tIn + 0.2, [4, 1.6, -4.6], { move: 3.0, yaw: 2, pitch: 34, dist: 23, band: 0.4 });
  shot('raspberries', l5(2).t0 - 0.3, mid('hans', 'gret', -0.6), { yaw: 4, pitch: 28, dist: 13, band: 0.46 });
  shot('a nap under the oak', l5(4).t0 + 1.4, [2.6, 0.6, -6.6], { yaw: 4, pitch: 46, dist: 10.5, band: 0.5 });
  shot('father goes home', l5(5).t0 - 0.2, [5.0, 1.2, -4.2], { yaw: 10, pitch: 32, dist: 17, band: 0.44 });
  shot('they wake: alone', l5(6).t0 + 0.4, mid('hans', 'gret', -0.5), { yaw: 0, pitch: 30, dist: 10.5, band: 0.46 });
  close('gret', l5(7).t0 - 0.3, { yaw: -12 });
  shot('the owl', l5(8).t0 - 0.3, [OAK[0] - 0.5, 4.6, OAK[1] + 1.2], { yaw: 6, pitch: 16, dist: 9.5, band: 0.46 });
  close('hans', l5(9).t0 - 2.0, { yaw: 12, move: 1.6 });
  // R06
  shot('wide: the forest floor', r6.tIn + 0.2, mid('hans', 'gret', -0.6), { move: 3.0, yaw: 6, pitch: 32, dist: 17, band: 0.44 });
  shot('no crumbs', l6(2).t0 + 0.6, mid('hans', 'gret', -1.0), { yaw: -4, pitch: 40, dist: 11, band: 0.48 });
  shot('the sparrow', l6(4).t0 - 0.6, (t) => { const b = headAt('bird', t); return [b[0] - 0.4, b[1] - 0.1, b[2]]; }, { yaw: -14, pitch: 18, dist: 5.6, band: 0.5 });
  close('bird', l6(5).t0 - 1.6, { yaw: -20, move: 1.4 });
  shot('hand in hand', l6(6).t0 - 0.2, mid('hans', 'gret', -0.5), { yaw: 8, pitch: 26, dist: 10, band: 0.46 });
  // R07
  shot('wide: the candy house', r7.tIn + 0.2, [33.5, 2.2, -4.6], { move: 3.2, yaw: 0, pitch: 28, dist: 22, band: 0.42 });
  shot('a sweet smell', l7(2).t0 - 0.2, [33.8, 1.5, -3.2], { yaw: 14, pitch: 24, dist: 13, band: 0.46 });
  shot('cookie walls, candy roof', l7(3).t0 - 0.4, [34, 2.6, -5.0], { yaw: 4, pitch: 22, dist: 14, band: 0.46 });
  shot('crunch', l7(4).t0 + 0.4, [33.8, 1.0, -3.2], { yaw: 34, pitch: 20, dist: 10.5, band: 0.46 });
  shot('full bellies', l7(5).t0 - 0.2, mid('hans', 'gret', -0.4), { yaw: 4, pitch: 26, dist: 10.5, band: 0.46 });
  shot('candies back on the roof', l7(6).t0 + 0.6, [33.4, 2.0, -4.0], { yaw: 8, pitch: 20, dist: 8.5, band: 0.48 });
  // R08
  shot('the door opens', r8.tIn + 0.2, [34.6, 1.6, -3.2], { yaw: 4, pitch: 26, dist: 15, band: 0.44 });
  med('witch', l8(2).t0 - 1.7, { yaw: -8, move: 1.5 });
  shot('a cranky grandma', l8(3).t0 - 0.2, [34.6, 1.3, -1.8], { yaw: 0, pitch: 28, dist: 14, band: 0.44 });
  med('witch', l8(4).t0 - 0.3, { yaw: 6, dist: 10 });
  shot('into the cage', l8(5).t0 - 0.2, [CG[0] + 1.2, 1.4, CG[1] + 1.0], { yaw: 8, pitch: 28, dist: 13, band: 0.44 });
  med('witch', at('R08_witch:5', 's1', -0.5), { yaw: -10, dist: 10 });
  shot('Gretel at the cage', l8(6).t0 + 0.6, [CG[0] + 0.8, 1.3, CG[1] + 1.4], { yaw: 10, pitch: 26, dist: 10.5, band: 0.46 });
  shot('the witch naps; three keys', l8(7).t0 + 0.2, [35.6, 1.4, -2.4], { yaw: 4, pitch: 28, dist: 13, band: 0.44 });
  shot('the lock', l8(8).t0 + 1.4, [CG[0] + 0.7, 1.2, CG[1] + 1.4], { yaw: 18, pitch: 22, dist: 7.2, band: 0.5 });
  close('gret', l8(9).t0 - 1.7, { yaw: 20, move: 1.5 });
  shot('click: the cage opens', l8(10).t0 - 0.2, [CG[0] + 0.5, 1.2, CG[1] + 1.4], { yaw: 10, pitch: 26, dist: 10, band: 0.46 });
  close('hans', l8(11).t0 - 1.6, { yaw: 8, move: 1.4 });
  // R09
  shot('wide: by the oven', r9.tIn + 0.2, [OFRONT[0] - 1.5, 1.6, OFRONT[1] + 1.0], { move: 2.6, yaw: -6, pitch: 28, dist: 17, band: 0.42 });
  med('witch', l9(2).t0 + 0.4, { yaw: 0, dist: 13 });
  close('gret', at('R09_oven:3', 's1', -0.6), { yaw: -8 });
  shot('peering in; the push', l9(4).t0 + 0.4, [OFRONT[0] - 0.8, 1.3, OFRONT[1] + 0.6], { yaw: -18, pitch: 24, dist: 11.5, band: 0.46 });
  shot('bang: the hat flies', tBang - 0.3, [OFRONT[0] - 0.2, 2.6, OFRONT[1] + 0.2], { move: 1.0, yaw: -10, pitch: 18, dist: 13, band: 0.46 });
  shot('off on her broom', tFly + 0.2, sm('witch', -0.5), { move: 1.6, yaw: -8, pitch: 18, dist: 18, band: 0.6, drift: { dist: 0.4, yaw: 0 } });
  shot('home, now', l9(7).t0 - 1.9, mid('hans', 'gret', -0.4), { yaw: 6, pitch: 24, dist: 9.5, band: 0.46, move: 1.5 });
  // R10
  shot('wide: the river', r10.tIn + 0.4, [33, 0.6, 18.4], { move: 3.6, yaw: 0, pitch: 34, dist: 22, band: 0.42 });
  shot('the duck swims up', l10(3).t0 - 0.4, (t) => { const d = headAt('duck', t); return [d[0] - 2.0, 0.8, d[2] - 1.0]; }, { yaw: 4, pitch: 26, dist: 14, band: 0.46 });
  close('duck', l10(4).t0 - 1.6, { yaw: 10, dist: 8.5, move: 1.4 });
  shot('across the river', l10(5).t0 + 0.4, (t) => { const d = headAt('duck', t); return [d[0], 1.4, d[2]]; }, { yaw: 14, pitch: 26, dist: 12, band: 0.46 });
  close('gret', at('R10_river:6', 's1', -0.6), { yaw: -10 });
  shot('soft feathers', l10(7).t0 + 0.4, mid('gret', 'duck', 0.0), { yaw: 48, pitch: 24, dist: 12.5, band: 0.48 });
  // R11
  shot('wide: home in sight', r11.tIn + 0.4, [-27.5, 1.4, 4.4], { move: 3.4, yaw: 16, pitch: 28, dist: 22, band: 0.42 });
  med('father', l11(3).t0 - 1.8, { yaw: 16, dist: 12, move: 1.5 });
  shot('the spin', l11(4).t0 + 0.2, sm('father', -0.6), { yaw: 4, pitch: 26, dist: 12, band: 0.46 });
  close('father', l11(5).t0 - 0.4, { yaw: 12, dist: 8.4 });
  close('father', l11(6).t0 - 0.4, { yaw: -8, dist: 8.0 });
  shot('happy', l11(7).t0 - 0.2, trio(-0.5), { yaw: 6, pitch: 26, dist: 12, band: 0.46 });
  shot('night: the windows lit', l11(8).t0 - 1.2, [-33.6, 1.8, 0.4], { move: 2.6, yaw: 6, pitch: 22, dist: 15, band: 0.44 });
  shot('wide: the end', l11(8).t0 + 2.4, [-33, 2.2, -1], { move: 3.0, yaw: 4, pitch: 34, dist: 28, band: 0.4, drift: { dist: 0.3, yaw: 0.1 } });
  // a speaker's seg must find him in the frame and sharp: pull the shot onto whoever speaks if the plan above missed
  shots.sort((a, b) => a.t - b.t);

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  D.loop('music.home', 0.3, r1.tOut - 0.6, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('amb.breeze', r2.tIn, r2.tOut, { gain_db: -8, fadeIn: 1.2, fadeOut: 1.5 });
  D.loop('amb.birds_day', r3.tIn + 1, t34.t0 + 1, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', r3.tIn + 1, t34.t0, { gain_db: -7, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('amb.breeze', t34.t0, r3.tOut, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('amb.birds_day', r4.tIn + 1, l5(5).t1, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', r4.tIn + 0.6, r4.tOut, { gain_db: -7, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.build', r5.tIn + 0.5, l5(4).t0, { gain_db: -8, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('amb.breeze', l5(6).t0, r6.tOut, { gain_db: -5, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('amb.birds_day', l6(4).t0 - 2, r7.tOut, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', r7.tIn + 0.5, r7.tOut, { gain_db: -7, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.wolf', r8.tIn + 0.4, tFly + 2, { gain_db: -9, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('amb.breeze', r10.tIn, r10.tOut, { gain_db: -5, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('music.build', r10.tIn + 1, r10.tOut, { gain_db: -8, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('amb.birds_day', r11.tIn, l11(8).t0, { gain_db: -7, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.home', r11.tIn + 0.5, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 3.0 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 3); flaps(r2.tIn + 0.2, 2, 'paper.fold_down'); flaps(r2.tIn + 0.5, 3); flaps(r3.tIn + 0.3, 3); flaps(r7.tIn + 0.3, 3);
  D.sound('wg.tiptoe', t22.t0 + 0.2, { gain_db: -3 });
  PICKS.forEach((p) => D.sound('paper.pat', p, { gain_db: -4 }));
  for (let k = 0; k < 8; k++) D.sound('foot.pig.grass', at('R03_trail:3', 0, 0.2) + k * 0.45, { gain_db: -5 });
  D.sound('tn.rustle', at('R03_trail:3', 0.55), { gain_db: -3 }); D.sound('sm.paper_rustle', at('R03_trail:3', 0.7), { gain_db: -5 });
  D.sound('wg.snore', l8(7).t0 + 0.4, { gain_db: -6 }); D.sound('wg.snore', l8(8).t0 + 0.5, { gain_db: -9 });
  STOMPS.forEach((s) => D.sound('wolf.flop', s, { gain_db: -3 }));
  D.sound('tn.squeak', tCage1 + 0.4, { gain_db: -4 });
  D.sound('ui.pop', at('R08_witch:10', 0, 0.1), { gain_db: -2 }); D.sound('tn.squeak', at('R08_witch:10', 0, 0.3), { gain_db: -5 }); D.sound('wc.boing', tOut8 + 0.1, { gain_db: -6 });
  D.sound('house.brick_hold', tBang - 0.02, { gain_db: 1 }); D.sound('build.brick', tBang, { gain_db: -2 });
  D.sound('amb.gust', tFly, { gain_db: -3 }); D.sound('rp.slide', tFly + 0.4, { gain_db: -3 });
  D.sound('spk.bird_finch', l6(4).t0 - 1.2, { gain_db: -4 }); D.sound('spk.bird_robin', l6(5).t1 + 0.2, { gain_db: -5 });
  D.sound('wc.boing', tOn + 0.1, { gain_db: -7 }); D.sound('wc.boing', tOn + 0.6, { gain_db: -8 }); D.sound('wc.bubble', l10(3).t0, { gain_db: -6 });
  D.sound('sm.scurry', at('R11_home:3', 's1', 0), { gain_db: -3 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => {
    const a = A[who]; if (!a) return [[0, 0, 0]];
    const s = who === 'bird' || who === 'duck' ? 0.06 : 0.12;
    return [[0, null, null], [-s, null, null], [s, null, null], [0, -s, null]].map(([dx, dy]) => { const p = a.headPoint(); return [p.x + dx, p.y + (dy || 0), p.z]; });
  };
  return { update, shots, base, speakerPoint, setLens: (fn) => { lensAt = fn; }, posAt, spots: { cage: CG, oven: OFRONT, door: DOOR } };
}
