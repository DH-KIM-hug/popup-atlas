// 인어공주 / staging: who is where, the faces, the sets, the light, the lens and the sound for all 11 scenes, as pure
// functions of the tale time (every time is read from the timeline, so a re-timed line moves its action with it).
//   R01 바다 밑 궁전   the sea floor rises; the palace, granny, five sisters; her garden; she swims up and away
//   R02 밤바다        the sea's face at night: the ship with lanterns, the prince on deck; fireworks; her head above the waves
//   R03 폭풍          the storm rises: tall waves, clouds, lightning; the prince falls; she holds his head up, swims off
//   R04 모래밭        the beach: the prince on the sand, she hides by the rock; the lady walks in; he wakes; she slips away
//   R05 할머니의 이야기 the palace again: she sits by granny and asks
//   R06 바다 마녀      the witch's corner: the whirlpool, the cauldron rises; the potion; her voice taken as a pearl
//   R07 다리가 생겼어요 the palace steps at dawn: the potion, legs, the wobble; the prince comes down the steps
//   R08 궁전 정원      the garden: walking together, a dance
//   R09 왕자의 결혼    the ship hung with flowers: the prince and the princess; she stands alone at the bow
//   R10 새벽 바다      dawn: the sisters with short hair, the dagger, she throws it away; the sun rises; she rises as foam
//   R11 바닷바람       morning: the ship sails on; she is the wind in its sails; farewell
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02_night_sea: 4.2, R03_storm: 3.4, R04_beach: 4.2, R05_granny: 4.2, R06_witch: 4.2, R07_legs: 4.2, R08_garden: 3.6, R09_wedding: 4.2, R10_dawn: 4.0, R11_breeze: 4.0 },
  pads: { 'R01_palace:12': { post: 1.4 }, 'R02_night_sea:4': { post: 0.8 }, 'R03_storm:3': { post: 0.5 }, 'R03_storm:7': { post: 1.0 }, 'R04_beach:4': { post: 0.6 }, 'R04_beach:8': { post: 0.8 },
    'R06_witch:8': { post: 0.6 }, 'R07_legs:3': { post: 0.6 }, 'R10_dawn:9': { post: 0.6 }, 'R10_dawn:11': { post: 1.0 } },
  tail: 4.0,
};

/** The face a seg's emotion and direction ask for. */
export function faceFor(who, seg) {
  const d = `${seg.emotion || ''} ${seg.direction || ''}`.toLowerCase();
  if (who === 'witch') return /amused|mysterious/.test(d) ? 'sly' : 'calm';
  if (/amazed|delighted|wonder/.test(d) && !/soft, wondering/.test(d)) return 'wow';
  if (/urgent|pleading|worried/.test(d)) return 'worry';
  if (/determin|brave|resolve/.test(d)) return 'firm';
  if (/longing/.test(d)) return 'soft';
  if (/joyful|happy|eager|bright|welcoming|fond|grateful/.test(d)) return 'happy';
  if (/shy|whisper|soft|tender/.test(d)) return 'soft';
  if (/curious/.test(d)) return 'calm';
  if (/sad/.test(d)) return 'sad';
  return 'kind';
}

export function stageTale({ D, H, stage, world, cast }) {
  const at = D.at, tl = D.timeline, S = (k) => tl.byId[k], L = (id) => tl.byId[id], END = tl.duration;
  const { mer, granny, witch, prince, lady, sisters } = cast;
  const SC = ['R01_palace', 'R02_night_sea', 'R03_storm', 'R04_beach', 'R05_granny', 'R06_witch', 'R07_legs', 'R08_garden', 'R09_wedding', 'R10_dawn', 'R11_breeze'].map(S);
  const [R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11] = SC;
  const inS = (t, s) => t >= s.tIn && (s === R11 || t < SC[SC.indexOf(s) + 1].tIn);
  const sceneOf = (t) => { let s = SC[0]; for (const x of SC) if (t >= x.tIn) s = x; return s; };

  // ---- the sets ------------------------------------------------------------------------------------------------------
  const PLAN = { R01_palace: ['sea'], R02_night_sea: ['ocean', 'night'], R03_storm: ['ocean', 'night', 'storm'], R04_beach: ['shore'], R05_granny: ['sea'], R06_witch: ['sea', 'cauldron'],
    R07_legs: ['shore'], R08_garden: ['shore'], R09_wedding: ['ocean'], R10_dawn: ['ocean'], R11_breeze: ['ocean', 'clouds', 'sun'] };
  const ALL = Object.keys(stage.sets);
  let up = new Set();
  const flaps = [];
  SC.forEach((s, i) => {
    const want = new Set(PLAN[s.key]), t = i === 0 ? 0.3 : s.tIn + 0.15;
    for (const n of up) if (!want.has(n)) { stage.wave(n, t, false); flaps.push([t, 'paper.fold_down']); }
    for (const n of want) if (!up.has(n)) { stage.wave(n, t + (up.size ? 1.2 : 0), true); flaps.push([t + (up.size ? 1.2 : 0), 'paper.flap_up']); }
    up = want;
  });
  // fireworks pop one after another on "펑! 펑!", fold when the line is done
  const tFw = [at('R02_night_sea:4', 0, 0.15), at('R02_night_sea:4', 0, 0.75), at('R02_night_sea:4', 0, 1.6), at('R02_night_sea:5', 0, 0.2)];
  world.fireworks.forEach((n, i) => { stage.wave(n, tFw[i], true, { spread: 0.4, settle: 0.4 }); stage.wave(n, at('R02_night_sea:6', 0, 1.5 + i * 0.3), false); });
  const tBolt = at('R03_storm:2', 0, 2.9);
  stage.wave('bolt', tBolt, true, { spread: 0.3 }); stage.wave('bolt', tBolt + 1.1, false, { spread: 0.3 }); stage.wave('bolt', at('R03_storm:5', 0, 0.2), true, { spread: 0.3 }); stage.wave('bolt', at('R03_storm:5', 0, 1.3), false, { spread: 0.3 });
  const tSun = at('R10_dawn:10', 0, 1.6);
  stage.wave('sun', tSun, true, { spread: 1, settle: 2 });
  for (const n of ALL) if (!stage.sets[n].length) throw new Error(`staging: set ${n} is empty`);

  // ---- the light ---------------------------------------------------------------------------------------------------------
  const MOOD = { R01_palace: 'sea', R02_night_sea: 'night', R03_storm: 'storm', R04_beach: 'day', R05_granny: 'sea', R06_witch: 'witch', R07_legs: 'dawn', R08_garden: 'day', R09_wedding: 'day', R10_dawn: 'dawn', R11_breeze: 'day' };
  const moodAt = (t) => {
    const s = sceneOf(t), i = SC.indexOf(s), cur = MOOD[s.key], prev = i ? MOOD[SC[i - 1].key] : cur;
    if (s === R7) { const k = clamp((t - at('R07_legs:3', 0)) / 6); if (k > 0) return ['dawn', 'day', ease.io(k)]; }
    if (s === R10) { const k = clamp((t - tSun) / 5); if (k > 0) return ['dawn', 'day', ease.io(k)]; }
    const k = clamp((t - s.tIn) / Math.max(0.5, s.lead));
    return [prev, cur, ease.io(k)];
  };
  // the storm's flashes: the light jumps to white for a moment on "번쩍"
  const FLASH = { key: '#f4f6ff', ki: 4.2, fill: '#c8d4ff', fi: 1.4, sky: '#e8eeff', si: 1.2, post: { exposure: 1.15, haze: '#8a9ac8', hazeAmount: 0.4 } };
  const flash = (t) => pulse(t, tBolt - 0.02, tBolt + 0.35, 0.03, 0.3) + 0.7 * pulse(t, at('R03_storm:5', 0, 0.2), at('R03_storm:5', 0, 0.5), 0.03, 0.25);

  // ---- places -----------------------------------------------------------------------------------------------------------
  const ship = world.ship;
  const deck = (x, z, y = 0, out = new THREE.Vector3()) => { ship.node.updateMatrixWorld(true); return ship.anchor.localToWorld(out.set(x, y, z)); };
  const shipRoll = (t) => {
    const storm = inS(t, R3) ? clamp((t - R3.tIn - 1) / 2) * (t > at('R03_storm:7', 0.3) ? 1 - clamp((t - at('R03_storm:7', 0.3)) / 3) : 1) : 0;
    const tip = pulse(t, at('R03_storm:1', 0, 2.8), at('R03_storm:1', 0, 4.6), 0.3, 1.2);
    return 1.4 * Math.sin(t * 0.9) + storm * 6 * Math.sin(t * 1.7) + tip * 9;
  };
  const sail = (t) => (inS(t, R11) ? lerp(0, 18, clamp((t - R11.tIn - 3) / 20)) : 0);    // the ship sails on in the morning
  const PAL = [-44, 0, -4];

  // ---- the cast: each actor's pose at time t (blocking per scene, actions where the lines are) -----------------------------
  const sp = (t) => D.speaking(t);
  const talking = (t, who) => { const s = sp(t); return s && s.who === who ? s : null; };
  /** The face of `who` at t: its own seg's emotion while it speaks, else the scene's listening face. */
  const faceOf = (who, t, listen = 'calm') => { const s = talking(t, who); return s ? faceFor(who, s.seg) : listen; };
  const swim = (t, ph = 0, amp = 1) => ({ kick: 12 * amp * Math.sin(t * 2.4 + ph), fin: 18 * amp * Math.sin(t * 2.4 + ph - 1.1), y: 0.08 * Math.sin(t * 1.2 + ph) });
  const walkPose = (k, s, amp = 1) => ({ step: amp * Math.sin(Math.PI * s), armL: [amp * 18 * Math.sin(Math.PI * s), 4], armR: [-amp * 18 * Math.sin(Math.PI * s), 4], y: amp * 0.04 * Math.abs(Math.sin(Math.PI * s)) });
  const go = (a, b, t0, t1, t, how = 'io') => { const k = ease[how](clamp((t - t0) / Math.max(0.01, t1 - t0))); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; };
  const yawTo = (a, b) => deg(Math.atan2(b[0] - a[0], b[2] - a[2]));
  const HIDE = { p: [0, -40, 0], yaw: 0, face: 'calm', pose: {}, hide: true };

  // the mermaid ---------------------------------------------------------------------------------------------------------
  const M1 = [-47.5, 0.7, -2.0], GR1 = [-41.5, 0.5, -4.8];
  const tUp = L('R01_palace:12').t0, tUpEnd = L('R01_palace:12').t1 + 1.2;
  const WATER = -1.25;                                           // standing in the sea, head and shoulders above the page
  const M2 = [-6.5, WATER, 3.9];
  const t34 = L('R03_storm:4'), tFall = at('R03_storm:3', 0, 0.3), FALL0 = [3.6, 1.72, -4.6], FALL1 = [2.6, WATER - 0.35, 3.0];
  const HOLD = [1.4, WATER, 3.7], t37 = L('R03_storm:7');
  const ROCK = [24.5, -1.25, -0.2], BEACH = [30.6, 0.06, 3.6], LADY0 = [39, 0.02, 5.2], LADY1 = [32.8, 0.02, 4.4];
  const t44 = L('R04_beach:4'), t46 = L('R04_beach:6'), t48 = L('R04_beach:8');
  const M5 = [-43.6, 0.5, -3.2], G5 = [-41.6, 0.5, -4.4];
  const M6a = [-47.5, 0.8, 4.0], M6 = [-53.4, 0.7, 2.6], W6 = [-57.6, 0.3, 0.2];
  const t61 = L('R06_witch:1'), tPearl = at('R06_witch:9', 0, 1.2), tPotion = at('R06_witch:8', 0, 2.6);
  const STEP = [46.4, 0.35, -9.0], M7b = [47.6, 0.02, -7.4], P7a = [48.3, 1.05, -11.6], P7b = [49.2, 0.02, -7.6], P7c = [52, 0.02, -2];
  const tDrink = at('R07_legs:2', 0, 3.4), tLegs = L('R07_legs:3').t0 + 0.3, t74 = L('R07_legs:4'), t79 = L('R07_legs:9');
  const G8 = [53, 0.02, 3.6];
  const t85 = L('R08_garden:5');
  const t102 = L('R10_dawn:3'), tDagger = at('R10_dawn:5', 's4', 1.6), tThrow = at('R10_dawn:9', 0, 1.6), tFoam = L('R10_dawn:11').t0;
  const merAt = (t) => {
    const s = sceneOf(t), me = talking(t, 'mer');
    if (s === R1) {
      if (t < at('R01_palace:7', 0, -0.5)) return { p: [M1[0], M1[1], M1[2]], yaw: 25, face: faceOf('mer', t, at('R01_palace:4', 0) <= t ? 'soft' : 'calm'), pose: { ...swim(t), headYaw: -10, armL: [10, 10], armR: [30, 10] } };
      const p = go(M1, [-45.2, 0.7, -3.2], at('R01_palace:7', 0, -0.5), at('R01_palace:7', 0, 2.5), t);
      if (t < tUp) return { p, yaw: lerp(25, 60, clamp((t - at('R01_palace:7', 0)) / 2)), face: faceOf('mer', t, 'happy'), pose: { ...swim(t), headYaw: -20, armR: [me ? 40 : 10, 12] } };
      const k = clamp((t - tUp - 0.8) / (tUpEnd - tUp - 0.8));
      return { p: [p[0] + k * 1.5, 0.7 + ease.in(k) * 13, p[2] + k * 1.2], yaw: 40, face: 'happy', pose: { ...swim(t * 1.6, 0, 1.4), lean: -50 * clamp((t - tUp) / 1.2), armL: [150, 6], armR: [150, 6], headPitch: -30 * clamp((t - tUp) / 1.2) } };
    }
    if (s === R2) {
      const rise = clamp((t - R2.tFirst + 0.6) / 1.2), p = [M2[0], M2[1] - 1.8 * (1 - ease.out(rise)), M2[2]];
      const look = at('R02_night_sea:2', 0) <= t;
      return { p, yaw: look ? 38 : 10, face: faceOf('mer', t, at('R02_night_sea:8', 0) <= t ? 'wow' : at('R02_night_sea:4', 0) <= t ? 'happy' : 'wow'), pose: { y: 0.05 * Math.sin(t * 1.3), headYaw: look ? 4 : -6, headPitch: -16, armL: [me ? 40 : 20, 30], armR: [me ? 60 : 20, 30] } };
    }
    if (s === R3) {
      if (t < t34.t0) return { p: [M2[0], M2[1] + 0.05 * Math.sin(t * 1.5), M2[2]], yaw: 40, face: t > tFall ? 'worry' : 'wow', pose: { headPitch: -14, armL: [30, 30], armR: [30, 30] } };
      const p = go(M2, HOLD, t34.t0, t34.t0 + 3.2, t);
      if (t < t37.t0) return { p, yaw: t < t34.t0 + 3.2 ? yawTo(M2, HOLD) : 70, face: faceOf('mer', t, 'firm'), pose: { headPitch: -10, armL: [70, 20], armR: [90, 10], y: 0.05 * Math.sin(t * 2) } };
      const k = clamp((t - t37.t0 - 1) / (t37.t1 - t37.t0)), q = [HOLD[0] + k * 14, HOLD[1] + 0.06 * Math.sin(t * 3), HOLD[2] + k * 2];
      return { p: q, yaw: 80, face: 'firm', pose: { lean: 10, armL: [80, 10], armR: [90, 6], headYaw: -40 } };
    }
    if (s === R4) {
      const back = clamp((t - t48.t0 - 1.2) / 3.4);
      if (back > 0) return { p: [ROCK[0] - back * 2.2, ROCK[1] - back * 1.9, ROCK[2] - back * 1.2], yaw: lerp(30, -110, clamp(back * 2)), face: 'soft', pose: { headYaw: 10 * (1 - back), armL: [20, 20], armR: [20, 20] } };
      return { p: [ROCK[0], ROCK[1] + 0.04 * Math.sin(t * 1.4), ROCK[2]], yaw: -12, face: faceOf('mer', t, t >= at('R04_beach:6', 0, 2.8) ? 'soft' : 'calm'), pose: { headYaw: 30, headPitch: -6, headRoll: me ? 6 : 0, armL: [60, -20], armR: [70, -10] } };
    }
    if (s === R5) return { p: M5, yaw: 50, face: faceOf('mer', t, t >= at('R05_granny:6', 0) ? 'wow' : t < at('R05_granny:3', 0) ? 'sad' : 'calm'), pose: { ...swim(t, 0, 0.4), headYaw: 10, headPitch: me ? -8 : -4, armL: [30, 4], armR: [30, 4] } };
    if (s === R6) {
      const p = go(M6a, M6, t61.t0 - 1.5, t61.t1 + 1.2, t), sw = t < t61.t1 + 1.2 ? 1 : 0.4;
      const pearl = clamp((t - tPearl) / 1.5);
      return { p, yaw: t < t61.t1 + 1.2 ? yawTo(M6a, M6) : -64, face: faceOf('mer', t, t > tPearl ? 'sad' : t >= at('R06_witch:6', 0, 2) ? 'worry' : 'calm'), pose: { ...swim(t, 0, sw), headYaw: 0, headPitch: -4 + 10 * pearl, armL: [20, 6], armR: [t > tPotion ? 50 : 20, 6] }, potion: t > tPotion + 1.2 };
    }
    if (s === R7) {
      if (t < tLegs) return { p: STEP, yaw: 20, lower: 'tail', face: t > tDrink ? 'wow' : 'calm', pose: { lean: -6, kick: 60, fin: 20, armL: [10, 14], armR: [t > tDrink - 1.5 && t < tDrink + 0.6 ? 120 : 20, 0], headPitch: t > tDrink - 1 && t < tDrink + 0.6 ? -20 : -4 }, potion: t < tDrink + 0.4 };
      const stand = clamp((t - tLegs - 0.6) / 1.4);
      if (t < t79.t0 + 0.6) {
        const wob = at('R07_legs:3', 0, 2.8), k = clamp((t - wob) / 2.8), p = go(STEP, M7b, wob, wob + 2.8, t, 'lin');
        const yaw = t < t74.t0 + 2 ? lerp(20, 5, k) : 52;
        return { p: [p[0], p[1] * (1 - stand) + 0.02 * stand, p[2]], yaw, lower: 'legs', face: faceOf('mer', t, t < t74.t0 ? 'wow' : 'happy'), pose: { ...walkPose(k, k * 6, k > 0 && k < 1 ? 1 : 0), sway: (k > 0 && k < 1 ? 9 : 0) * Math.sin(t * 7), armL: [30 + 30 * (k > 0 && k < 1 ? 1 : 0), 30], armR: [30 + 30 * (k > 0 && k < 1 ? 1 : 0), 30], lean: -8 * (1 - stand) } };
      }
      const k = clamp((t - t79.t0 - 0.6) / 3.6), p = go(M7b, [P7c[0] - 1.2, 0.02, P7c[2] - 0.6], t79.t0 + 0.6, t79.t0 + 4.2, t, 'lin');
      return { p, yaw: yawTo(M7b, P7c), lower: 'legs', face: 'happy', pose: { ...walkPose(k, k * 9, k < 1 ? 1 : 0), sway: (k < 1 ? 7 : 0) * Math.sin(t * 7) } };
    }
    if (s === R8) {
      if (t < t85.t0) { const k = clamp((t - R8.tFirst) / (t85.t0 - R8.tFirst)), p = [G8[0] - 2.6 + k * 4.2, 0.02, G8[2] + Math.sin(k * 3) * 0.6]; return { p, yaw: 80, lower: 'legs', face: faceOf('mer', t, 'happy'), pose: { ...walkPose(k, k * 26, k < 1 ? 0.8 : 0), headYaw: -30 } }; }
      const a = (t - t85.t0) * 1.3, c = [G8[0] + 1.6, 0.02, G8[2]];
      return { p: [c[0] + Math.cos(a) * 0.75, 0.02 + 0.04 * Math.abs(Math.sin(a * 2)), c[2] + Math.sin(a) * 0.75], yaw: deg(-a) - 90, lower: 'legs', face: 'happy', pose: { armL: [70, 40], armR: [90, 20], sway: 6 * Math.sin(t * 6), step: Math.sin(a * 3) } };
    }
    if (s === R9) { const d = deck(5.2, 0.3); return { p: [d.x, d.y, d.z], yaw: t >= at('R09_wedding:8', 0) ? 70 : -40, lower: 'legs', face: t >= at('R09_wedding:6', 0) ? 'sad' : t >= at('R09_wedding:4', 0) ? 'wow' : 'calm', pose: { headYaw: -10, armL: [10, 6], armR: [10, 6] } }; }
    if (s === R10) {
      const d = deck(4.4, 1.0);
      if (t < tFoam) {
        const throwK = pulse(t, tThrow - 0.8, tThrow + 0.6, 0.6, 0.4);
        return { p: [d.x, d.y, d.z], yaw: t >= at('R10_dawn:7', 0) && t < at('R10_dawn:9', 0) ? -60 : 20, lower: 'legs', face: t >= at('R10_dawn:10', 0) ? 'soft' : t >= at('R10_dawn:7', 0, 3) ? 'sad' : 'worry',
          pose: { headYaw: t >= at('R10_dawn:7', 0, 3.8) && t < at('R10_dawn:7', 1, 0) ? 25 * Math.sin((t - at('R10_dawn:7', 0, 3.8)) * 6) : 0, headPitch: 8, armR: [t > tDagger && t < tThrow + 0.3 ? 40 + 120 * throwK : 10, 6], armL: [10, 6] }, dagger: t > tDagger && t < tThrow + 0.1 };
      }
      const k = clamp((t - tFoam - 0.4) / 9);
      return { p: [d.x - k * 2, d.y + ease.io(k) * 9, d.z + k * 1.2], yaw: 20, lower: 'tail', face: 'soft', pose: { ...swim(t, 0, 0.6), armL: [140, 30], armR: [140, 30], headPitch: -16 } };
    }
    // R11: the wind over the sea, beside the sails
    const p = [-4.5 + sail(t) * 0.6, 5.4 + 0.25 * Math.sin(t * 0.9), -3.4];
    return { p, yaw: 30, lower: 'tail', face: faceOf('mer', t, 'happy'), pose: { ...swim(t, 0, 0.6), lean: -10, armL: [120 + 10 * Math.sin(t * 2), 30], armR: [120 + 10 * Math.sin(t * 2 + 1), 30], headYaw: -10 } };
  };

  // granny, the witch, the prince, the lady, the sisters -----------------------------------------------------------------
  const grannyAt = (t) => {
    const s = sceneOf(t);
    if (s === R1) return { p: GR1, yaw: -30, face: faceOf('granny', t, 'kind'), pose: { ...swim(t, 2, 0.5), headYaw: -10, armR: [talking(t, 'granny') ? 50 : 15, 10], armL: [15, 6] } };
    if (s === R5) return { p: G5, yaw: -40, face: faceOf('granny', t, 'kind'), pose: { ...swim(t, 2, 0.4), headYaw: -8, headPitch: 4, armR: [talking(t, 'granny') ? 60 : 15, 14], armL: [15, 6] } };
    return HIDE;
  };
  const witchAt = (t) => {
    const s = sceneOf(t);
    if (s !== R6) return HIDE;
    const stir = t > at('R06_witch:8', 0) && t < at('R06_witch:8', 1) ? Math.sin((t - at('R06_witch:8', 0)) * 5) : 0;
    return { p: W6, yaw: 40 + 10 * stir, face: faceOf('witch', t, 'sly'), pose: { headYaw: 10, headPitch: 2, armR: [60 + 25 * stir, 30], armL: [talking(t, 'witch') ? 50 : 20, 20], sway: 3 * Math.sin(t * 0.8), y: 0.06 * Math.sin(t * 1.1) }, potion: t > tPotion - 0.4 && t < tPotion + 1.2, pearl: t > tPearl + 1.3 };
  };
  const princeAt = (t) => {
    const s = sceneOf(t);
    if (s === R2) { const d = deck(1.4, 0.9); return { p: [d.x, d.y, d.z], yaw: t >= at('R02_night_sea:4', 0) ? -20 : -60, face: t >= at('R02_night_sea:4', 0) ? 'happy' : 'kind', pose: { headPitch: t >= at('R02_night_sea:4', 0) && t < at('R02_night_sea:6', 0) ? -24 : 0, armR: [t >= at('R02_night_sea:4', 0) && t < at('R02_night_sea:6', 0) ? 130 : 20, 10], armL: [10, 6], sway: shipRoll(t) * 0.6 } }; }
    if (s === R3) {
      if (t < tFall) { const d = deck(1.4, 0.9); return { p: [d.x, d.y, d.z], yaw: 10, face: 'worry', pose: { sway: shipRoll(t), armL: [60, 40], armR: [60, 40] } }; }
      const k = clamp((t - tFall) / 1.1);
      if (t < t34.t0 + 3.2) return { p: [lerp(FALL0[0], FALL1[0], k), k < 1 ? lerp(FALL0[1], FALL1[1], k) + 1.6 * Math.sin(Math.PI * k) * 0.5 : FALL1[1] - 0.4 * clamp((t - tFall - 1.1) / 2), lerp(FALL0[2], FALL1[2], k)], yaw: 20, face: 'sleep', pose: { lean: 30 * k, armL: [150, 30], armR: [150, 30], sway: 20 * k } };
      const m = merAt(t).p;
      return { p: [m[0] + 1.05, m[1] - 0.3, m[2] - 0.7], yaw: 60, face: 'sleep', pose: { lean: -24, headRoll: 18, armL: [10, 30], armR: [10, 30] } };
    }
    if (s === R4) {
      const wake = clamp((t - at('R04_beach:6', 0, 0.4)) / 1.6), leave = clamp((t - t48.t1 - 0.2) / 2.4);
      if (leave > 0) return { p: go([BEACH[0] + 0.4, 0.02, BEACH[2] - 0.2], [40, 0.02, 2], t48.t1 - 0.2, t48.t1 + 3.2, t), yaw: 90, face: 'happy', pose: { ...walkPose(leave, leave * 8, 1) } };
      return { p: BEACH, yaw: 60, lying: 1 - wake, face: wake > 0.5 ? 'happy' : 'sleep', pose: { headYaw: 30 * wake, armL: [10, 20], armR: [10, 20] } };
    }
    if (s === R7) {
      if (t < t74.t0 + 0.6) return HIDE;
      if (t < t79.t0 + 0.6) { const k = clamp((t - t74.t0 - 0.6) / 3.4), p = k < 0.55 ? go(P7a, [48.8, 0.02, -8.6], t74.t0 + 0.6, t74.t0 + 2.5, t, 'lin') : go([48.8, 0.02, -8.6], P7b, t74.t0 + 2.5, t74.t0 + 4.0, t); return { p, yaw: k < 1 ? 0 : -60, face: faceOf('prince', t, 'kind'), pose: { ...walkPose(k, k * 7, k < 1 ? 1 : 0), headYaw: -10, armR: [talking(t, 'prince') ? 50 : 10, 10] } }; }
      const k = clamp((t - t79.t0 - 0.2) / 3.6), p = go(P7b, P7c, t79.t0 + 0.2, t79.t0 + 3.8, t, 'lin');
      return { p, yaw: k < 1 ? yawTo(P7b, P7c) : -40, face: 'happy', pose: { ...walkPose(k, k * 8, k < 1 ? 1 : 0), headYaw: k < 1 ? -50 : 0 } };
    }
    if (s === R8) {
      if (t < t85.t0) { const k = clamp((t - R8.tFirst) / (t85.t0 - R8.tFirst)), p = [G8[0] - 1.4 + k * 4.2, 0.02, G8[2] + Math.sin(k * 3) * 0.6 - 0.7]; return { p, yaw: talking(t, 'prince') ? 20 : 80, face: faceOf('prince', t, 'happy'), pose: { ...walkPose(k, k * 24, k < 1 && !talking(t, 'prince') ? 0.8 : 0), headYaw: -40 } }; }
      const a = (t - t85.t0) * 1.3 + Math.PI, c = [G8[0] + 1.6, 0.02, G8[2]];
      return { p: [c[0] + Math.cos(a) * 0.75, 0.02, c[2] + Math.sin(a) * 0.75], yaw: deg(-a) - 90, face: 'happy', pose: { armL: [70, 40], armR: [90, 20], step: Math.sin(a * 3) } };
    }
    if (s === R9) { const d = deck(-0.2, 0.6); return { p: [d.x, d.y, d.z], yaw: 40, face: faceOf('prince', t, 'happy'), pose: { headYaw: -10, armR: [talking(t, 'prince') ? 60 : 15, 10], armL: [15, 6] } }; }
    if (s === R10) { const d = deck(-0.6, 0.9); return { p: [d.x, d.y + 0.2, d.z], yaw: 90, lying: 1, face: 'sleep', pose: {} }; }
    if (s === R11) { const d = deck(-0.4, 0.8); return { p: [d.x, d.y, d.z], yaw: -40, face: 'happy', pose: { headPitch: -10, armR: [t > at('R11_breeze:4', 0) && t < at('R11_breeze:5', 0) ? 120 : 15, 10], sway: shipRoll(t) * 0.5 } }; }
    return HIDE;
  };
  const ladyAt = (t) => {
    const s = sceneOf(t);
    if (s === R4) {
      if (t < t44.t0 + 0.5) return HIDE;
      const k = clamp((t - t44.t0 - 0.5) / 3.6), leave = clamp((t - t48.t1 - 0.2) / 2.6);
      if (leave > 0) return { p: go(LADY1, [41, 0.02, 3.4], t48.t1 - 0.2, t48.t1 + 3.4, t), yaw: 90, face: 'happy', pose: { y: 0.03 * Math.abs(Math.sin(leave * 20)) } };
      return { p: go(LADY0, LADY1, t44.t0 + 0.5, t44.t0 + 4.1, t, 'lin'), yaw: k < 1 ? -90 : -55, face: faceOf('lady', t, 'calm'), pose: { y: k < 1 ? 0.03 * Math.abs(Math.sin(k * 24)) : 0, armL: [talking(t, 'lady') ? 40 : 10, 10], armR: [talking(t, 'lady') ? 50 : 10, 10], headPitch: k >= 1 ? 16 : 0 } };
    }
    if (s === R9) { const d = deck(1.2, 0.6); return { p: [d.x, d.y, d.z], yaw: -40, face: t >= at('R09_wedding:4', 0) ? 'happy' : 'kind', pose: { headYaw: 10, armL: [15, 6], armR: [15, 6] } }; }
    if (s === R10) { const d = deck(0.8, 0.9); return { p: [d.x, d.y + 0.2, d.z], yaw: 90, lying: 1, face: 'sleep', pose: {} }; }
    if (s === R11) { const d = deck(0.8, 0.8); return { p: [d.x, d.y, d.z], yaw: -40, face: 'happy', pose: { headPitch: -10, sway: shipRoll(t) * 0.5 } }; }
    return HIDE;
  };
  const SIS = ['sisa', 'sisb', 'sisc', 'sisd', 'sise'];
  const sisterAt = (i) => (t) => {
    const s = sceneOf(t), who = SIS[i];
    if (s === R1) return { p: [-48.2 + i * 2.1, 1.0 + (i % 2) * 0.9, -6.4 + (i % 2) * 0.9], yaw: -10 + i * 6, face: 'happy', pose: { ...swim(t, i * 1.3), headYaw: 8 - i * 4, armL: [20 + 8 * i, 10], armR: [30, 10], y: 0.25 * Math.sin(t * 1.1 + i) } };
    if (s === R10) {
      const rise = clamp((t - R10.tFirst - 0.2 - i * 0.25) / 1.6), x = -1.7 + i * 1.25;
      return { p: [x, WATER - 2 * (1 - ease.out(rise)) + 0.05 * Math.sin(t * 1.3 + i), 4.0 - Math.abs(i - 2) * 0.25], yaw: -10 + (i - 2) * 6, face: faceOf(who, t, t > tFoam ? 'sad' : 'worry'), pose: { headPitch: -18, armL: [talking(t, who) ? 60 : 30, 30], armR: [talking(t, who) ? 70 : 30, 30] }, dagger: i === 2 && t > at('R10_dawn:3', 0) && t < tDagger };
    }
    return HIDE;
  };
  const ACT = { mer: merAt, granny: grannyAt, witch: witchAt, prince: princeAt, lady: ladyAt, ...Object.fromEntries(SIS.map((w, i) => [w, sisterAt(i)])) };
  const ACTORS = { mer, granny, witch, prince, lady, ...Object.fromEntries(SIS.map((w, i) => [w, sisters[i]])) };

  // the bubbles she becomes (R10): small foam discs rising round her (cards made by the tale, shown from tFoam)
  const foam = cast.foam;

  // ---- one moment ---------------------------------------------------------------------------------------------------------
  const apply = (who, m, t) => {
    const a = ACTORS[who];
    a.group.visible = !m.hide;
    if (m.hide) return;
    a.group.position.set(m.p[0], m.p[1], m.p[2]);
    a.group.rotation.set(m.lying ? -Math.PI / 2 * m.lying : 0, rad(m.yaw), 0, 'YXZ');
    if (m.lower && a.setLower) a.setLower(m.lower);
    const s = talking(t, who);
    a.setFace(m.face, s ? s.open : false);
    a.pose(m.pose || {});
    for (const [k, card] of Object.entries(a.props)) card.visible = !!m[k];
  };
  const update = (t) => {
    // light
    const [ma, mb, mk] = moodAt(t), f = flash(t);
    if (f > 0.01) H.mixMood('storm', FLASH, Math.min(1, f)); else H.mixMood(ma, mb, mk);
    // the ship rolls and, in the morning, sails on
    ship.node.rotation.set(rad(shipRoll(t)) * 0.0, 0, rad(shipRoll(t)) * 0.35);
    ship.node.position.x = sail(t);
    for (const sl of ship.sails) sl.rotation.y = rad(inS(t, R11) && t > at('R11_breeze:4', 0) ? 10 * Math.sin(t * 7) * (1 - clamp((t - at('R11_breeze:4', 0) - 6) / 2)) : 3 * Math.sin(t * 1.1));
    ship.flag.rotation.y = rad(20 * Math.sin(t * 3.2));
    const wed = t >= R9.tIn; for (const gl of ship.garlands) gl.visible = wed;
    for (const [w, fn] of Object.entries(ACT)) apply(w, fn(t), t);
    // foam
    const fk = t > tFoam ? clamp((t - tFoam) / 10) : 0;
    foam.visible = fk > 0 && t < R11.tIn + 0.5;
    if (fk > 0) { const m = mer.group.position; foam.children.forEach((c, i) => { const ph = (i * 0.37 + (t - tFoam) * (0.08 + (i % 5) * 0.02)) % 1; c.position.set(m.x + Math.sin(i * 2.3) * (0.6 + ph), m.y + 0.6 + ph * 3.2 - 1.2, m.z + Math.cos(i * 1.7) * 0.6); }); }
  };

  // ---- the lens ------------------------------------------------------------------------------------------------------------
  const headAt = (who, dy = 0) => (t) => { const m = ACT[who](t); const lying = m.lying || 0; return [m.p[0], m.p[1] + (2.2 * (1 - lying) + 0.3 * lying) * (ACTORS[who].opts.scale || 1) + dy, m.p[2] + (lying ? -Math.cos(rad(m.yaw)) * 0 : 0)]; };
  const facing = (who, t, off = 0) => { const m = ACT[who](t); return (m.yaw || 0) + off; };
  const shots = [];
  const shot = (o) => shots.push({ move: 1.8, band: 0.42, ...o });
  // the establishing shots of each place
  const WIDE = {
    R01_palace: { at: [-44, 3.0, -6], yaw: 6, pitch: 30, dist: 34 }, R02_night_sea: { at: [1, 3.5, -5], yaw: 8, pitch: 20, dist: 36 }, R03_storm: { at: [1, 3.2, -5], yaw: -6, pitch: 22, dist: 32 },
    R04_beach: { at: [30.5, 1.4, 1.5], yaw: -10, pitch: 30, dist: 26 }, R05_granny: { at: [-43, 2.6, -4], yaw: -8, pitch: 26, dist: 24 }, R06_witch: { at: [-56, 2.0, 0.5], yaw: 24, pitch: 26, dist: 22 },
    R07_legs: { at: [48, 3.0, -10], yaw: 4, pitch: 22, dist: 28 }, R08_garden: { at: [54, 1.8, 1], yaw: -6, pitch: 28, dist: 26 }, R09_wedding: { at: [2, 3.6, -5.5], yaw: 10, pitch: 22, dist: 30 },
    R10_dawn: { at: [1.5, 2.8, -3.5], yaw: -6, pitch: 18, dist: 30 }, R11_breeze: { at: [4, 4.2, -5], yaw: 8, pitch: 18, dist: 36 },
  };
  shot({ name: 'opening: the sea floor', t: 0, move: 0, at: [-44, 2.2, -5], yaw: 0, pitch: 40, dist: 46, drift: { dist: -0.35, yaw: 0.1 } });
  // narration framing per line (who the narrator is about, how close); otherwise the scene's subject
  const NAR = {
    'R01_palace:1': { wide: 1 }, 'R01_palace:2': { on: 'granny', dist: 16, two: 'mer' }, 'R01_palace:3': { at: [-44, 3.4, -7], dist: 20, pitch: 22 }, 'R01_palace:4': { on: 'mer', dist: 8 }, 'R01_palace:5': { at: [-48.6, 1.0, 1.6], dist: 9, pitch: 26 },
    'R01_palace:6': { at: [-48.8, 0.9, 1.8], dist: 7, pitch: 24 }, 'R01_palace:7': { at: [-46, 3.2, -6], dist: 16, pitch: 20 }, 'R01_palace:8': { on: 'mer', dist: 8.5 }, 'R01_palace:9': { on: 'granny', two: 'mer', dist: 11 },
    'R01_palace:12': { follow: 'mer', dist: 13, pitch: 8 },
    'R02_night_sea:1': { on: 'mer', dist: 9, pitch: 16 }, 'R02_night_sea:2': { wide: 1 }, 'R02_night_sea:3': { at: [2, 4.5, -6], dist: 18, pitch: 16 }, 'R02_night_sea:4': { at: [-1, 7, -12], dist: 26, pitch: 10 },
    'R02_night_sea:6': { on: 'prince', two: 'mer', dist: 16 }, 'R02_night_sea:8': { on: 'mer', dist: 7.5, pitch: 14 },
    'R03_storm:1': { wide: 1 }, 'R03_storm:2': { at: [0, 4, -8], dist: 26, pitch: 14 }, 'R03_storm:3': { at: [3, 0.8, -3], dist: 15, pitch: 18 }, 'R03_storm:4': { follow: 'mer', dist: 12 }, 'R03_storm:6': { on: 'mer', dist: 8, pitch: 20 },
    'R03_storm:7': { follow: 'mer', dist: 15, pitch: 18 },
    'R04_beach:1': { wide: 1 }, 'R04_beach:2': { on: 'prince', dist: 9, pitch: 40 }, 'R04_beach:3': { at: [30, 3, -2], dist: 24, pitch: 16 }, 'R04_beach:4': { follow: 'lady', dist: 13 }, 'R04_beach:6': { on: 'prince', two: 'lady', dist: 10, pitch: 30 },
    'R04_beach:8': { on: 'mer', dist: 10 },
    'R05_granny:1': { on: 'mer', dist: 9 }, 'R05_granny:2': { on: 'granny', two: 'mer', dist: 11 }, 'R05_granny:6': { on: 'mer', dist: 7 },
    'R06_witch:1': { follow: 'mer', dist: 14 }, 'R06_witch:2': { at: [-55.6, 1.6, 2.0], dist: 12, pitch: 30 }, 'R06_witch:3': { on: 'witch', two: 'mer', dist: 12 }, 'R06_witch:8': { at: [-56, 1.8, 2.0], dist: 9, pitch: 26 },
    'R06_witch:9': { on: 'mer', two: 'witch', dist: 11 },
    'R07_legs:1': { wide: 1 }, 'R07_legs:2': { on: 'mer', dist: 8.5 }, 'R07_legs:3': { follow: 'mer', dist: 10, pitch: 18 }, 'R07_legs:4': { follow: 'prince', dist: 14 }, 'R07_legs:5': { on: 'prince', two: 'mer', dist: 11 },
    'R07_legs:7': { on: 'mer', dist: 7.5 }, 'R07_legs:9': { follow: 'mer', dist: 14 },
    'R08_garden:1': { wide: 1 }, 'R08_garden:2': { follow: 'mer', two: 'prince', dist: 12 }, 'R08_garden:3': { on: 'prince', two: 'mer', dist: 10 }, 'R08_garden:5': { follow: 'mer', dist: 11 }, 'R08_garden:6': { on: 'mer', dist: 8 },
    'R09_wedding:1': { wide: 1 }, 'R09_wedding:2': { on: 'prince', two: 'mer', dist: 15 }, 'R09_wedding:3': { on: 'prince', two: 'lady', dist: 10 }, 'R09_wedding:5': { on: 'prince', two: 'lady', dist: 9 }, 'R09_wedding:6': { on: 'mer', dist: 8 },
    'R09_wedding:7': { on: 'mer', dist: 7 }, 'R09_wedding:8': { on: 'mer', dist: 12, pitch: 14 },
    'R10_dawn:1': { at: [-0.5, 1.0, 1.5], dist: 13, pitch: 18 }, 'R10_dawn:2': { on: 'mer', two: 'sisc', dist: 13 }, 'R10_dawn:6': { on: 'mer', dist: 8 }, 'R10_dawn:7': { on: 'mer', two: 'prince', dist: 11 }, 'R10_dawn:8': { on: 'mer', dist: 7 },
    'R10_dawn:9': { on: 'mer', dist: 10 }, 'R10_dawn:10': { at: [-4, 4.5, -14], dist: 26, pitch: 8 }, 'R10_dawn:11': { follow: 'mer', dist: 13, pitch: 10 }, 'R10_dawn:12': { follow: 'mer', dist: 16, pitch: 6 },
    'R11_breeze:1': { wide: 1 }, 'R11_breeze:2': { on: 'mer', dist: 10 }, 'R11_breeze:3': { at: [3, 5, -5], dist: 20, pitch: 14 }, 'R11_breeze:4': { at: [4, 5, -5], dist: 18, pitch: 12 }, 'R11_breeze:5': { wide: 1 },
  };
  let side = 1;
  for (const s of SC) {
    const W = WIDE[s.key];
    shot({ name: `wide: ${s.key}`, t: s.tIn + (s === R1 ? 2.6 : 0.4), move: s === R1 ? 2.6 : 2.8, ...W, drift: { dist: -0.12, yaw: 0.15 } });
    for (const ln of s.lines) {
      const g0 = ln.segs[0], who = g0.who, t0 = ln.t0 - 0.5;
      if (who !== 'nar') {
        if (SIS.includes(who)) {      // the five sisters speak in turn: one frame that holds all five, leaning to who speaks
          ln.segs.forEach((g, k) => shot({ name: `${g.who} speaks`, t: g.t0 - (k ? 0.9 : 1.4), move: k ? 0.75 : 1.2, at: ((h) => (t) => { const a = h(t), c = headAt('sisc')(t); return [lerp(c[0], a[0], 0.35), lerp(c[1], a[1], 0.5) - 0.2, lerp(c[2], a[2], 0.3)]; })(headAt(g.who)), focus: headAt(g.who), yaw: -6 + (k - 2) * 3, pitch: 16, dist: 13.5, band: 0.66, drift: { dist: -0.05 } }));
          continue;
        }
        const yaw = facing(who, ln.t0 + 0.1) * 0.35 + side * 8; side = -side;
        shot({ name: `${who} speaks`, t: ln.t0 - 1.5, move: 1.2, at: headAt(who, -0.25), focus: headAt(who), yaw: clamp(yaw, -40, 40), pitch: 14, dist: 7.6, band: 0.5, drift: { dist: -0.06, yaw: 0.2 * side } });
        continue;
      }
      const n = NAR[ln.id];
      if (!n) continue;
      if (n.wide) { shot({ name: `wide again: ${ln.id}`, t: t0, move: 2.2, ...W, yaw: W.yaw + side * 6, dist: W.dist * 0.9, drift: { dist: -0.1, yaw: 0.15 * side } }); side = -side; continue; }
      if (n.at) { shot({ name: ln.id, t: t0, move: 2.0, at: n.at, yaw: side * 8, pitch: n.pitch ?? 22, dist: n.dist, band: 0.46, drift: { dist: -0.08, yaw: 0.2 * side } }); side = -side; continue; }
      const on = n.on || n.follow, mid = n.two ? ((a, b) => (t) => { const p = a(t), q = b(t); return [lerp(p[0], q[0], 0.5), lerp(p[1], q[1], 0.5) - 0.3, lerp(p[2], q[2], 0.5)]; })(headAt(on), headAt(n.two)) : headAt(on, -0.3);
      const yaw = clamp(facing(on, ln.t0 + 0.2) * 0.3 + side * 10, -36, 36); side = -side;
      shot({ name: `${ln.id}: ${on}`, t: t0, move: n.follow ? 1.6 : 2.0, at: mid, focus: n.two ? mid : headAt(on), yaw, pitch: n.pitch ?? 18, dist: n.dist, band: n.two ? 0.6 : 0.48, drift: { dist: -0.06, yaw: 0.15 * side } });
    }
  }
  shot({ name: 'the end: wide over the sea', t: L('R11_breeze:6').t1 + 0.4, move: 3.0, at: [4, 4, -6], yaw: 0, pitch: 22, dist: 40, drift: { dist: 0.3, yaw: 0.1 } });
  const base = { band: 0.42, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };

  // ---- the sound -------------------------------------------------------------------------------------------------------------
  for (const [t, id] of flaps) for (let k = 0; k < 3; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: -3 - k * 2.5 });
  for (const s of [R1, R5, R6]) { for (let k = 0; k < 5; k++) D.sound('wc.bubble', s.tIn + 2 + k * 5.3, { gain_db: -10 }); }
  D.loop('music.home', 0.6, R2.tIn + 0.5, { gain_db: -6 });
  D.loop('amb.breeze', R2.tIn, R4.tIn + 0.4, { gain_db: -6 });
  D.loop('music.build', R2.tIn + 1.5, R3.tIn + 0.5, { gain_db: -8 });
  D.loop('music.wolf', R3.tIn + 0.8, R4.tIn + 0.4, { gain_db: -9 });
  D.loop('amb.breeze', R4.tIn, R5.tIn + 0.4, { gain_db: -5 });
  D.loop('music.home', R4.tIn + 2, R6.tIn + 0.4, { gain_db: -8 });
  D.loop('music.wolf', R6.tIn + 1, R7.tIn + 0.4, { gain_db: -11 });
  D.loop('amb.birds_day', R7.tIn + 2, R9.tIn + 0.5, { gain_db: -9 });
  D.loop('music.build', R7.tIn + 2, R8.tIn + 0.4, { gain_db: -9 });
  D.loop('music.home', R8.tIn + 1, R10.tIn + 0.3, { gain_db: -7 });
  D.loop('amb.breeze', R9.tIn, END - 0.5, { gain_db: -6 });
  D.loop('music.home', R10.tIn + 2, END - 0.6, { gain_db: -9 });
  tFw.forEach((t, i) => D.sound('wg.pop', t + 0.1, { gain_db: -2 - i }));
  D.sound('amb.gust', at('R03_storm:1', 0, 0.2), { gain_db: -2 }); D.sound('amb.gust', at('R03_storm:2', 0, 0.3), { gain_db: -3 });
  D.sound('wolf.flop', tBolt + 0.05, { gain_db: -4 });
  D.sound('paper.pat', tFall + 1.0, { gain_db: 0 });
  D.sound('spk.bird_robin', at('R04_beach:3', 0, 2.4), { gain_db: -5 }); D.sound('spk.bird_finch', at('R04_beach:3', 0, 3.6), { gain_db: -6 });
  D.sound('wg.tiptoe', at('R04_beach:8', 0, 1.0), { gain_db: -4 });
  D.sound('wc.bubble', at('R06_witch:2', 0, 3.4), { gain_db: -6 }); D.sound('wc.bubble', at('R06_witch:8', 0, 1.6), { gain_db: -5 }); D.sound('ui.pop', tPotion, { gain_db: -3 }); D.sound('ui.pop', tPearl + 1.2, { gain_db: -5 });
  D.sound('ui.pop', tDrink, { gain_db: -4 }); D.sound('wc.boing', at('R07_legs:3', 0, 2.9), { gain_db: -8 });
  D.sound('spk.bird_finch', R8.tFirst + 1.5, { gain_db: -6 });
  D.sound('sm.paper_rustle', tThrow, { gain_db: -2 }); D.sound('paper.pat', tThrow + 0.9, { gain_db: -2 });
  D.sound('rp.slide', tFoam + 0.6, { gain_db: -9, rate: 0.7 });
  D.sound('amb.gust', at('R11_breeze:4', 0, 0.2), { gain_db: -2 }); D.sound('sm.paper_rustle', at('R11_breeze:4', 0, 1.6), { gain_db: -3 });

  const _h = new THREE.Vector3(), v3 = (v) => [v.x, v.y, v.z];
  const speakerPoint = (who) => { const a = ACTORS[who]; return [[0, 0.5, 0.15], [-0.25, 0.55, 0.15], [0.25, 0.55, 0.15], [0, 0.25, 0.2]].map((p) => v3(a.headPoint(p[0], p[1], p[2], _h))); };
  return { update, shots, base, speakerPoint, ACT, ACTORS, spots: { palace: PAL } };
}
