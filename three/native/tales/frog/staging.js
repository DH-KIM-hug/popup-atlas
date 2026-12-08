// 황소와 개구리 / staging: what the frogs, the ox, the sets, the lens and the sound do at every moment, as pure
// functions of the tale time. Every time is taken from the timeline (the measured clips), so a re-timed line moves
// its action with it.
//   R01 아침 연못   the babies sleep on their pads, wake and stretch; the mother calls; she turns away and they hop off
//   R02 풀밭       the meadow rises; they hop along the track into it; the ox stands up out of the page before them
//   R03 무언가     they look up: the tail sways, a hoof stamps (쿵, 쿵), the head lifts its horns; the whole ox; they flee
//   R04 연못       home to the bank, panting; "엄마! 괴물을 봤어요!"; the mother hops ashore, nose in the air
//   R05 연못가     she puffs herself up: her body card is swapped for bigger ones (PUFF), trembling at the biggest
//   R06 펑!        pop: she shoots up, flies round over the pond going small again, spins, splashes in; dizzy, laughing
//   R07 폴짝 대회   back in the meadow; the ox lies down to speak; she hops far across; he tries and thumps down
//   R08 밤 연못     night falls; home on the pads; the uncle in his bow tie hops in; they sing, then sleep
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, hops, lerpAngle } from '../../lib/tracks.js';
import { PADS, OX0 } from './world.js';
import { PUFF } from './frog.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.4,
  leads: { R02_meadow: 4.6, R03_something: 1.2, R04_pond: 4.4, R05_puff: 1.0, R06_pop: 0.8, R07_hop: 4.6, R08_night: 5.0 },
  pads: { 'R01_morning:5': { post: 0.8 }, 'R02_meadow:3': { post: 0.4 }, 'R03_something:5': { post: 0.6 }, 'R05_puff:7': { post: 0.3 }, 'R06_pop:3': { post: 0.6 }, 'R07_hop:4': { pre: 2.2 }, 'R07_hop:3': { post: 0.4 } },
  tail: 4.4,
};

export function stageTale({ D, H, stage, frogs, ox, props, world }) {
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], Sc = (k) => tl.byId[k], END = tl.duration;
  const R2 = Sc('R02_meadow'), R3 = Sc('R03_something'), R4 = Sc('R04_pond'), R5 = Sc('R05_puff'), R6 = Sc('R06_pop'), R7 = Sc('R07_hop'), R8 = Sc('R08_night');
  const { mom, b1, b2, b3, uncle } = frogs;
  const YP = 0.075, YT = 0.068, YG = 0.03, YW = -0.25;
  const pad = (k, dx = 0, dz = 0) => [PADS[k][0] + dx, YP, PADS[k][1] + dz];
  const gp = (x, z, y = YG) => [x, y, z];
  const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const up = (p, dy, dx = 0, dz = 0) => [p[0] + dx, p[1] + dy, p[2] + dz];

  // ---- the times the action lands on ------------------------------------------------------------------------------------
  const t13 = at('R01_morning:3', 0, 0.3), t14m = at('R01_morning:4', 's1'), t15 = at('R01_morning:5', 0, 0.8);
  const t23 = at('R02_meadow:3', 0, 0.12), t32 = L('R03_something:2').t0, t33 = L('R03_something:3').t0, t34 = L('R03_something:4').t0, t35 = L('R03_something:5').t0;
  const STOMPS = [t33 + 0.07, t33 + 0.63];
  const tFlee = at('R03_something:5', 0, 2.2);
  const t42 = L('R04_pond:2').t0, t43 = L('R04_pond:3').t0, t44 = L('R04_pond:4').t0, t44m = at('R04_pond:4', 's1');
  const t51 = L('R05_puff:1').t0, t52 = L('R05_puff:2').t0, t52n = at('R05_puff:2', 's1'), t53 = L('R05_puff:3').t0, t54 = L('R05_puff:4').t0, t55 = L('R05_puff:5').t0, t56 = L('R05_puff:6').t0, t57 = L('R05_puff:7').t0;
  const tPop = at('R06_pop:1', 0, 0.08), t62 = L('R06_pop:2').t0, t63 = L('R06_pop:3').t0, tSplash = at('R06_pop:3', 0, 2.9), t64 = L('R06_pop:4').t0;
  const t71 = L('R07_hop:1').t0, t72 = L('R07_hop:2').t0, t72o = at('R07_hop:2', 's1'), t73 = L('R07_hop:3').t0, t74 = L('R07_hop:4').t0, t75 = L('R07_hop:5').t0;
  const tThud = at('R07_hop:4', 0, 0.07);
  const t81 = L('R08_night:1').t0, t82 = L('R08_night:2').t0, t83 = L('R08_night:3').t0, t84 = L('R08_night:4').t0;
  const tSing = at('R08_night:2', 0, 5.4), tHush = at('R08_night:4', 0, 2.4);

  // ---- the sets -------------------------------------------------------------------------------------------------------------
  stage.wave('pond', 0.3, true);
  stage.wave('meadow', R2.tIn + 0.4, true);
  stage.wave('meadow', R4.tIn + 1.6, false);
  stage.wave('meadow', R7.tIn + 0.3, true);
  stage.wave('meadow', R8.tIn + 0.6, false);
  stage.wave('night', R8.tIn + 2.0, true, { spread: 1.4 });

  // ---- a frog's way: hops along points, facing keys between them -------------------------------------------------------------
  const mover = (start, yaw0) => {
    const segs = [], yawK = [[-1, yaw0]]; let last = start;
    const m = {
      hop(t0, t1, pts, height = 0.5) { const P = [last, ...pts]; segs.push({ t0, t1, f: hops(P, t0, t1, { height, hang: 0.7 }) }); last = P[P.length - 1]; return m; },
      put(t, p) { segs.push({ t0: t, t1: t, f: () => ({ p, air: 0, yaw: null, land: 9 }) }); last = p; return m; },
      face(t, yaw) { yawK.push([t, yaw]); return m; },
      at(t) {
        let s = null; for (const q of segs) { if (q.t0 <= t) s = q; else break; }
        let ky = yawK[0]; let kp = yawK[0]; for (const k of yawK) { if (k[0] <= t) { kp = ky; ky = k; } else break; }
        const fy = lerpAngle(rad(kp[1]), rad(ky[1]), ease.io(clamp((t - ky[0]) / 0.5)));
        if (!s) return { p: start, air: 0, yaw: fy, land: 9 };
        if (t < s.t1) { const h = s.f(t); return { p: h.p, air: h.air, yaw: h.yaw ?? fy, land: h.land, hopping: true }; }
        const h = s.f(s.t1 + 1e-6), back = clamp((t - s.t1) / 0.45);
        return { p: h.p, air: 0, yaw: h.yaw == null ? fy : lerpAngle(h.yaw, fy, ease.io(back)), land: t - s.t1 };
      },
    };
    return m;
  };
  const BANK = { a: gp(-1.5, 5.0), b: gp(-0.6, 4.1), c: gp(-1.9, 3.45) };
  const MEAD = { a: gp(7.9, 1.75, YG), b: gp(6.9, 2.55, YG), c: gp(7.3, 0.9, YG) };
  const M7 = { m: gp(7.6, 3.2), a: gp(6.3, 3.9), b: gp(6.9, 4.8), c: gp(5.6, 3.1) };
  const trackOut = [gp(-2.6, 3.75, YT), gp(-0.4, 3.35, YT), gp(1.8, 2.9, YT), gp(4.0, 2.4, YT)];
  const babyWay = (frog, padK, bank, mead, m7, home, dt) => {
    const m = mover(pad(padK), 0);
    // R01: wake, then sneak off over the bank pad onto the bank
    m.face(t13 - 0.3, 10).face(t15 - 0.4, 70).hop(t15 + dt, t15 + 3.6 + dt, [pad('bank', (dt - 0.17) * 2.6, (dt - 0.17) * -1.6), bank], 0.55);
    // R02: along the track into the meadow, then to the ox
    m.hop(R2.tIn + 1.2 + dt, L('R02_meadow:2').t0 + dt, [...trackOut.slice(1)], 0.5).hop(L('R02_meadow:2').t0 + 0.4 + dt, t23 - 0.6 + dt, [mix3(trackOut[3], mead, 0.5), mead], 0.7);
    m.face(t23, 120).face(t35 + 1.0, 70);
    // R03: they flee home along the track (R04 lead included)
    m.hop(tFlee + dt * 0.5, R4.tIn + 3.4 + dt, [gp(5.6, 2.2, YT), ...trackOut.slice().reverse().slice(0, 3), bank], 0.42);
    m.face(R4.tIn + 3.5, -28).face(t52 - 0.2, -34);
    // R07: back to the meadow; R08: home to their pad
    m.hop(R7.tIn + 0.8 + dt, t71 + 4.6 + dt, [...trackOut.slice(1), m7], 0.5).face(t71 + 4.8, 50).face(t75, 20);
    m.hop(R8.tIn + 0.4 + dt, t81 + 3.3 + dt, [...trackOut.slice().reverse().slice(0, 3), pad('bank', dt, 0.1), home], 0.45).face(t81 + 3.4, 8);
    return m;
  };
  const W = { b1: babyWay(b1, 'p1', BANK.a, MEAD.a, M7.a, pad('p1'), 0.0), b2: babyWay(b2, 'p2', BANK.b, MEAD.b, M7.b, pad('p2'), 0.18), b3: babyWay(b3, 'p3', BANK.c, MEAD.c, M7.c, pad('p3'), 0.33) };
  // the mother
  const MB = gp(-3.6, 4.45), MF = gp(-3.35, 5.0);
  const momW = mover(pad('mom'), 12);
  momW.face(t15 - 0.2, 170).face(R4.tIn + 0.5, 60).hop(R4.tIn + 0.6, R4.tIn + 3.2, [pad('mom', 2.6, 1.0), pad('bank')], 0.5).face(R4.tIn + 3.3, 55);
  momW.hop(at('R04_pond:4', 0, 0.4), at('R04_pond:4', 0, 1.4), [MB], 0.45).face(at('R04_pond:4', 0, 1.5), 50);
  momW.hop(at('R05_puff:1', 0, 1.4), at('R05_puff:1', 0, 2.3), [MF], 0.35).face(at('R05_puff:1', 0, 2.4), 30);
  // R06: the flight (a path in the air), the splash, up onto the bank pad
  const FLY = [MF, [-3.6, 2.6, 4.6], [-5.6, 4.6, 3.4], [-8.6, 5.2, 1.6], [-11.2, 4.4, 2.4], [-10.6, 3.6, 4.6], [-8.2, 4.0, 5.2], [-6.4, 3.2, 4.0], [-5.6, YW, 3.4]];
  const flyT0 = tPop, flyT1 = tSplash;
  const flyAt = (t) => {
    const u = clamp((t - flyT0) / (flyT1 - flyT0)), n = FLY.length - 1, f = ease.io(u) * n, i = Math.min(n - 1, Math.floor(f)), k = f - i;
    const a = FLY[Math.max(0, i - 1)], b = FLY[i], c = FLY[i + 1], d = FLY[Math.min(n, i + 2)];
    const cr = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * k + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * k * k + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * k * k * k);
    return [cr(0), cr(1), cr(2)];
  };
  momW.put(tSplash + 0.9, [-5.4, YW, 3.6]).hop(tSplash + 1.0, tSplash + 1.7, [pad('bank')], 0.5).face(tSplash + 1.8, 40);
  momW.hop(R7.tIn + 0.6, t71 + 4.2, [gp(-3.6, 4.4, YG), ...trackOut.slice(1), M7.m], 0.55).face(t71 + 4.3, 55);
  momW.hop(at('R07_hop:3', 0, 1.0), at('R07_hop:3', 0, 3.9), [gp(9.6, 4.9), gp(12.0, 5.5), gp(14.6, 4.9)], 1.1).face(at('R07_hop:3', 0, 4.0), -40);
  momW.face(t75, 10);
  momW.hop(R8.tIn + 0.2, t81 + 3.2, [gp(10.6, 3.6), gp(6.5, 2.4, YT), ...trackOut.slice().reverse().slice(0, 3), pad('bank'), pad('mom')], 0.5).face(t81 + 3.3, 12);
  // the uncle: hops in at night
  const uncW = mover(gp(-0.4, 4.0, YT), -70);
  uncW.hop(at('R08_night:2', 0, 1.6), at('R08_night:2', 0, 4.4), [gp(-2.8, 3.9, YG), pad('bank'), pad('uncle')], 0.55).face(at('R08_night:2', 0, 4.6), -24);

  // ---- faces --------------------------------------------------------------------------------------------------------------
  const babyFaces = (dt) => steps([[0, 'sleep'], [t13 + 0.6 + dt, 'happy'], [t23 + 0.15 + dt, 'wide'], [t33 + 0.1, 'scared'], [t33 + 1.4, 'wide'], [t35 + 0.4 + dt, 'scared'], [t43 + 2.2, 'scared'], [t44m, 'wide'],
    [t52, 'wide'], [t53 + 2.0, 'happy'], [t57, 'wide'], [tPop, 'wide'], [t64 + 1.5, 'laugh'], [R7.tIn, 'happy'], [t72o, 'happy'], [t73 + 1.0, 'wide'], [t73 + 3.0, 'happy'], [tThud + 0.4, 'laugh'], [R8.tIn, 'happy'], [tSing, 'sing'], [tHush + 0.4 + dt, 'sleep']]);
  const FACE = { b1: babyFaces(0), b2: babyFaces(0.2), b3: babyFaces(0.35),
    mom: steps([[0, 'happy'], [t42, 'wide'], [t42 + 3.0, 'huffy'], [t52, 'proud'], [t52n, 'puff'], [t54, 'puff'], [t57, 'strain'], [tPop, 'wide'], [t64, 'dizzy'], [at('R06_pop:4', 0, 3.3), 'laugh'], [R7.tIn, 'happy'], [t73 + 1.0, 'laugh'], [t74 - 2.0, 'happy'], [tThud + 0.4, 'laugh'], [R8.tIn, 'happy'], [tSing, 'sing'], [tHush + 0.6, 'sleep']]),
    uncle: steps([[0, 'happy'], [tSing, 'sing'], [tHush + 0.8, 'sleep']]) };
  const PUFFK = steps([[0, 0], [at('R05_puff:3', 0, 0.2), 1], [at('R05_puff:3', 0, 1.05), 2], [at('R05_puff:5', 0, 1.2), 3], [at('R05_puff:7', 0, 0.85), 4], [tPop + 0.35, 3], [tPop + 0.8, 2], [tPop + 1.3, 1], [tPop + 1.9, 0]]);
  const blink = (t, off) => { const ph = (t + off) % 3.9; return ph < 0.13; };
  const LAUGHERS = [[t64 + 3.3, t64 + 6.2], [tThud + 0.4, END]];

  // ---- one moment ----------------------------------------------------------------------------------------------------------------
  const sp0 = { who: null };
  const poseFrog = (frog, key, w, t, sp, extra = {}) => {
    const st = w.at(t), speaking = sp && sp.who === extra.who;
    let face = FACE[key](t), open = speaking ? sp.open : false;
    if (face === 'happy' && blink(t, extra.off || 0)) face = 'sleep';
    if (face === 'sing' && t >= tSing && t < tHush + 0.4) open = ((t - tSing) * 2.1 + (extra.off || 0)) % 1 < 0.55;
    if (face === 'laugh' && LAUGHERS.some(([a, b]) => t >= a && t < b)) open = ((t * 3.3 + (extra.off || 0)) % 1) < 0.5;
    frog.group.visible = extra.hide ? false : true;
    frog.group.position.set(st.p[0], st.p[1], st.p[2]); frog.group.rotation.set(0, st.yaw, 0);
    const air = st.air || 0, landQ = st.land > 0 && st.land < 1 ? quiver(st.land, 0, 8, 3.6, 7) : 0;
    frog.setFace(face, open);
    return { y: 0, lean: 12 * air + landQ, legs: air > 0 ? Math.sin(Math.PI * air) : 0, armL: [60 * air, 10], armR: [60 * air, 10], ...extra.pose };
  };
  const _v = new THREE.Vector3();
  const oxRise = track([[0, 0], [t23 - 0.15, 0], [t23 + 0.9, 1, 'back'], [R4.tIn + 1.6, 1], [R4.tIn + 2.8, 0], [R7.tIn + 0.3, 0], [R7.tIn + 1.5, 1, 'back'], [R8.tIn + 0.6, 1], [R8.tIn + 1.8, 0]]);
  const oxKneel = track([[0, 0], [t72 + 0.3, 0], [t72 + 2.6, 1], [t74 - 2.1, 1], [t74 - 1.3, 0]]);
  const oxHeadP = track([[0, 6], [t34 + 0.3, 6], [t34 + 1.0, -14, 'back'], [t35 + 0.6, -14], [t35 + 1.4, 4]]);
  const oxHeadY = track([[0, 0], [t35 + 0.2, 0], [t35 + 1.2, -42], [R4.tIn, -42], [R4.tIn + 0.1, 0], [t72, 0], [t72 + 1.2, 8]]);
  const update = (t) => {
    const sp = D.speaking(t) || sp0;
    // the mother
    {
      let p = poseFrog(mom, 'mom', momW, t, sp, { who: 'mom', off: 0.4 });
      const lvl = PUFFK(t);
      p.puff = lvl;
      if (t >= tPop && t < tSplash) {                               // flying: the path, spinning, legs out
        const q = flyAt(t); mom.group.position.set(q[0], q[1], q[2]);
        mom.group.rotation.set(0, (t - tPop) * (t > t63 ? 9 : 4), 0);
        p = { ...p, legs: 1, lean: -20 + 30 * Math.sin((t - tPop) * 5), sway: 25 * Math.sin((t - tPop) * 3.1), armL: [150, 30], armR: [150, 30] };
      }
      if (t >= tSplash && t < tSplash + 0.95) mom.group.visible = false;           // under the water for a moment
      if (t >= t57 && t < tPop) p.shake = [0.02 * Math.sin(t * 61), 0.012 * Math.sin(t * 47)];
      if (t >= t44m - 0.3 && t < t44m + 2.4) p = { ...p, headPitch: -14, armL: [10, 50], armR: [10, 50] };        // nose in the air, hands on hips
      if (t >= t52 && t < t52n) p = { ...p, lean: -6, armL: [20, 60], armR: [20, 60], headPitch: -8 };
      if (t >= t52n && t < tPop) p = { ...p, lean: -8 + 4 * Math.sin(t * 2), headPitch: -6 };
      if (t >= t14m && t < t14m + 2.4) p = { ...p, armR: [120 + 20 * Math.sin(t * 9), 10] };                      // a wagging hand: don't go far
      if (FACE.mom(t) === 'dizzy') p = { ...p, headRoll: 14 * Math.sin(t * 5), sway: 6 * Math.sin(t * 5 + 1) };
      if (FACE.mom(t) === 'laugh' && LAUGHERS.some(([a, b]) => t >= a && t < b)) p = { ...p, lean: -6 + 4 * Math.sin(t * 20), armL: [40, 30], armR: [40, 30] };
      if (t >= tSing && t < tHush) p = { ...p, sway: 7 * Math.sin((t - tSing) * 2.6), headRoll: 6 * Math.sin((t - tSing) * 2.6 + 0.6) };
      if (sp.who === 'mom') p.headPitch = (p.headPitch ?? 0) + 3 * sp.level;
      mom.pose(p);
    }
    // the babies
    [['b1', b1, 'baby', 0.0], ['b2', b2, 'babyb', 1.3], ['b3', b3, 'babyc', 2.1]].forEach(([k, f, who, off]) => {
      let p = poseFrog(f, k, W[k], t, sp, { who, off });
      const face = FACE[k](t);
      if (face === 'sleep' && t < t13) p = { ...p, lean: 18 + 2 * Math.sin(t * 1.6 + off), headPitch: 14 };              // curled up asleep
      if (t >= t13 && t < t13 + 2.2) { const k2 = pulse(t, t13, t13 + 2.2, 0.5, 0.6); p = { ...p, lean: -14 * k2, armL: [160 * k2, 20], armR: [160 * k2, 20], headPitch: -10 * k2 }; }   // the stretch
      if ((face === 'wide' || face === 'scared') && t >= t23 && t < R4.tIn) p = { ...p, headPitch: (t > L('R03_something:1').t0 ? -28 : -12) };   // looking up at the ox
      if (t >= t43 && t < t43 + 5.2) p.shake = [0.012 * Math.sin(t * 57 + off * 9), 0.008 * Math.sin(t * 43 + off)];          // 부들부들
      if (sp.who === who) p = { ...p, y: 0.04 * Math.abs(Math.sin((t - sp.seg.t0) * 7)), armL: [70, 45], armR: [70, 45] };
      if (face === 'laugh' && LAUGHERS.some(([a, b]) => t >= a && t < b)) p = { ...p, y: 0.05 * Math.abs(Math.sin(t * 9 + off)), armL: [50, 30], armR: [50, 30] };
      if (t >= tSing && t < tHush) p = { ...p, sway: 8 * Math.sin((t - tSing) * 2.6 + off), headRoll: 6 * Math.sin((t - tSing) * 2.6 + off) };
      if (face === 'sleep' && t > tHush) p = { ...p, lean: 16, headPitch: 14 };
      f.pose(p);
    });
    // the uncle (only at night)
    { const p = poseFrog(uncle, 'uncle', uncW, t, sp, { who: 'uncle', off: 0.7, hide: t < at('R08_night:2', 0, 1.5) }); if (t >= tSing && t < tHush) { p.sway = 8 * Math.sin((t - tSing) * 2.6 + 2); p.armL = [90, 20]; } if (t > tHush + 0.8) { p.lean = 16; p.headPitch = 14; } uncle.pose(p); }
    // the ox
    {
      const rise = oxRise(t), vis = rise > 0.001 && t >= t23 - 0.15;
      ox.group.visible = vis;
      const in7 = t >= R7.tIn;
      ox.group.position.set(in7 ? 12.0 : OX0.x, 0.02, in7 ? -1.4 : OX0.z); ox.group.rotation.y = rad(in7 ? -58 : OX0.yaw);
      const speaking = sp.who === 'ox';
      let face = t < t35 + 0.6 ? 'calm' : t < R4.tIn ? 'calm' : t < t72 ? 'kind' : t < tThud - 1.0 ? 'kind' : t < tThud ? 'strain' : t < tThud + 1.2 ? 'wide' : 'laugh';
      const laughing = face === 'laugh' && t < END - 0.5;
      ox.setFace(face, speaking ? sp.open : laughing ? ((t * 2.6) % 1 < 0.5) : false);
      const stomp = STOMPS.reduce((a, s) => Math.max(a, pulse(t, s - 0.32, s + 0.05, 0.25, 0.06)), 0);
      const cr = pulse(t, tThud - 1.1, tThud + 0.5, 0.5, 0.35), lift = 0.22 * pulse(t, tThud - 0.5, tThud, 0.22, 0.2);
      const swish = t >= t32 && t < t33 ? 28 : 9;
      ox.pose({ rise, kneel: oxKneel(t), crouch: cr, lift, headPitch: oxHeadP(t) + (speaking ? 3 * sp.level : 0) + (laughing ? 3 * Math.sin(t * 16) : 0), headYaw: oxHeadY(t), tail: swish * Math.sin(t * (swish > 10 ? 4.2 : 1.6)), tailUp: 4,
        stomp: stomp > 0 ? [2, stomp] : null });
    }
    // props: the pop's burst, the splash
    props.update(t, { tPop, tSplash, splashAt: [-5.6, 0.04, 3.4], popAt: () => mom.headPoint(0, 0.0, 0.2) });
  };
  const QUAKES = [...STOMPS.map((s) => [s, 0.8]), [tThud, 1.2]];
  const shake = (t) => { let y = 0; for (const [te, amp] of QUAKES) y += quiver(t, te, 0.05 * amp, 7, 9); return y ? [0, y, 0] : null; };
  const quake = (t) => { for (const [te, amp] of QUAKES) { const d = t - te; if (d <= 0 || d > 1.3) continue; for (const h of H.hinges) { const r = Math.hypot(h.x - 11, h.z + 0.5); if (r < 16) h.sway += amp * 0.05 * Math.exp(-d * 3.6) * Math.sin(TAU * 4.2 * d - r * 0.45) / (1 + r * 0.22); } } };

  // ---- the lens -------------------------------------------------------------------------------------------------------------------
  const P = (k) => PADS[k];
  const padsMid = [-10.5, 0.3, 4.2];
  const fAt = (frog, dy = 0.3) => () => { const p = frog.group.position; return [p.x, p.y + dy, p.z]; };
  const fAtT = (w, dy = 0.3) => (t) => { const p = w.at(t).p; return [p[0], p[1] + dy, p[2]]; };
  const babiesAt = (dy = 0.3) => (t) => { const a = W.b1.at(t).p, b = W.b2.at(t).p, c = W.b3.at(t).p; return [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3 + dy, (a[2] + b[2] + c[2]) / 3]; };
  const base = { band: 0.34, ramp: 0.3, blur: 16, exposure: 0.82, near: 1 };
  const shots = [
    { name: 'wide: the pond at morning', t: 0, move: 0, at: [-7, 1.2, 1.5], yaw: -6, pitch: 42, dist: 40, drift: { dist: -0.25, yaw: 0.1 } },
    { name: 'the babies asleep on their pads', t: at('R01_morning:1', 0, 2.2), move: 3.0, at: padsMid, yaw: 4, pitch: 30, dist: 9.5, band: 0.42, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'dew on the pads', t: at('R01_morning:2', 0, -0.6), move: 2.2, at: [-10.0, 0.3, 3.6], yaw: -14, pitch: 26, dist: 7.5, band: 0.44, drift: { dist: -0.05, yaw: 0.3 } },
    { name: 'they wake and stretch', t: at('R01_morning:3', 0, -0.5), move: 1.8, at: padsMid, yaw: 2, pitch: 24, dist: 7.2, band: 0.46, drift: { dist: -0.04, yaw: -0.2 } },
    { name: 'the mother calls', t: at('R01_morning:4', 0, -0.2), move: 1.8, at: [-10.4, 0.55, 2.6], yaw: 6, pitch: 22, dist: 5.4, band: 0.46, focus: [-10.4, 0.6, 2.4], drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'they sneak off', t: at('R01_morning:5', 0, 0.2), move: 2.0, at: (t) => mix3(babiesAt(0.3)(t), [-6.5, 0.3, 4], 0.4), yaw: -8, pitch: 30, dist: 12, band: 0.46, focus: babiesAt(0.3), drift: { dist: -0.05 } },
    { name: 'along the track', t: R2.tIn + 0.4, move: 3.2, at: (t) => up(babiesAt(0.25)(t), 0, 1.0), yaw: -10, pitch: 24, dist: 10, band: 0.46, focus: babiesAt(0.3), drift: { dist: 0 } },
    { name: 'hopping in the meadow', t: L('R02_meadow:2').t0 - 0.2, move: 2.0, at: (t) => up(babiesAt(0.3)(t), 0.4, 1.2), yaw: -16, pitch: 20, dist: 9, band: 0.46, focus: babiesAt(0.3), drift: { dist: -0.03 } },
    { name: 'something big!', t: t23 - 0.3, move: 1.6, at: [8.8, 2.0, 0.4], yaw: -22, pitch: 14, dist: 14, band: 0.4, focus: [7.6, 0.4, 1.7], drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'they stop, eyes round', t: L('R02_meadow:4').t0 - 0.2, move: 1.8, at: [7.5, 0.45, 1.8], yaw: -30, pitch: 16, dist: 5.8, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'looking up at the big body', t: R3.tIn + 0.4, move: 2.4, at: [9.6, 2.2, 0.4], yaw: -40, pitch: 9, dist: 12, band: 0.5, focus: [8.0, 0.5, 1.6], drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the tail', t: t32 - 0.4, move: 1.8, at: [9.4, 2.2, -1.3], yaw: -48, pitch: 12, dist: 8.5, band: 0.46, drift: { dist: -0.04, yaw: 0.25 } },
    { name: 'the hoof', t: t33 - 0.5, move: 1.4, at: [10.0, 0.7, -0.3], yaw: -18, pitch: 14, dist: 8.0, band: 0.46, focus: [10.4, 0.6, -0.8], drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'the horns', t: t34 - 0.4, move: 2.0, at: [17.6, 4.7, -1.4], yaw: 72, pitch: 6, dist: 10, band: 0.46, drift: { dist: -0.06, yaw: -0.2 } },
    { name: 'a big ox!', t: t35 - 0.2, move: 2.0, at: [11.6, 2.6, 0.2], yaw: -8, pitch: 20, dist: 25, band: 0.4, drift: { dist: 0.15 } },
    { name: 'they flee', t: tFlee + 0.6, move: 2.2, at: (t) => up(babiesAt(0.3)(t), 0.2, -1.5), yaw: -4, pitch: 26, dist: 11, band: 0.5, focus: babiesAt(0.3), drift: { dist: 0 } },
    { name: 'home, panting', t: R4.tIn + 2.4, move: 2.2, at: [-2.4, 0.5, 4.3], yaw: 4, pitch: 24, dist: 8.6, band: 0.46, focus: [-1.6, 0.4, 4.2], drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'baby: a monster!', t: t42 - 0.3, move: 1.5, at: [-1.5, 0.42, 5.0], yaw: -4, pitch: 18, dist: 4.4, band: 0.5, focus: fAtT(W.b1, 0.35), drift: { dist: -0.02, yaw: 0.2 } },
    { name: 'trembling legs', t: t43 - 0.1, move: 1.8, at: [-1.4, 0.35, 4.2], yaw: 8, pitch: 22, dist: 6.0, band: 0.5, drift: { dist: -0.03, yaw: -0.2 } },
    { name: 'mother: how big?', t: t44 + 0.2, move: 1.8, at: (t) => up(momW.at(t).p, 0.6), yaw: -6, pitch: 18, dist: 5.4, band: 0.5, focus: fAtT(momW, 0.7), drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'she steps out', t: t51 - 0.2, move: 2.0, at: [-2.6, 0.6, 4.6], yaw: 2, pitch: 22, dist: 8.5, band: 0.46, focus: [-3.0, 0.6, 4.8], drift: { dist: -0.05 } },
    { name: 'mother: I can be as big', t: t52 - 0.3, move: 1.6, at: [-3.3, 0.75, 5.0], yaw: -10, pitch: 16, dist: 5.6, band: 0.5, focus: [-3.35, 0.8, 5.0], drift: { dist: -0.02, yaw: 0.15 } },
    { name: 'puffing up', t: t53 - 0.2, move: 2.0, at: [-3.0, 1.1, 4.8], yaw: 4, pitch: 16, dist: 8.2, band: 0.5, focus: [-3.35, 1.0, 5.0], drift: { dist: 0.05 } },
    { name: 'babyb: the ox is bigger', t: t54 - 0.3, move: 1.4, at: (t) => mix3(up(W.b2.at(t).p, 0.4), up(MF, 0.9), 0.4), yaw: 22, pitch: 16, dist: 7.6, band: 0.56, focus: fAtT(W.b2, 0.35), drift: { dist: -0.02 } },
    { name: 'puffing more', t: t55 - 0.2, move: 1.6, at: [-3.0, 1.4, 4.8], yaw: -4, pitch: 14, dist: 9.4, band: 0.5, focus: [-3.35, 1.3, 5.0], drift: { dist: 0.05 } },
    { name: 'babyc: as big as a sheep', t: t56 - 0.3, move: 1.4, at: (t) => mix3(up(W.b3.at(t).p, 0.4), up(MF, 1.0), 0.45), yaw: 30, pitch: 14, dist: 8.2, band: 0.56, focus: fAtT(W.b3, 0.35), drift: { dist: -0.02 } },
    { name: 'trembling, the biggest', t: t57 - 0.3, move: 1.4, at: [-3.2, 1.6, 4.9], yaw: 0, pitch: 12, dist: 9.0, band: 0.5, focus: [-3.35, 1.5, 5.0], drift: { dist: -0.1 } },
    { name: 'pop! up she goes', t: tPop + 0.2, move: 1.8, at: (t) => mix3(flyAt(Math.min(t, tSplash - 0.1)), [-7, 2.5, 2.5], 0.5), yaw: -4, pitch: 22, dist: 20, band: 0.5, focus: (t) => flyAt(Math.min(t, tSplash - 0.1)), drift: { dist: 0 } },
    { name: 'splash', t: tSplash - 1.2, move: 1.4, at: [-4.8, 0.6, 4.0], yaw: -6, pitch: 22, dist: 9.5, band: 0.5, focus: [-5.2, 0.4, 3.8], drift: { dist: -0.05 } },
    { name: 'dizzy, laughing', t: t64 + 0.2, move: 1.8, at: [-3.6, 0.5, 4.6], yaw: 6, pitch: 20, dist: 7.6, band: 0.5, focus: [-4.6, 0.5, 4.3], drift: { dist: -0.04 } },
    { name: 'back to the meadow', t: R7.tIn + 0.2, move: 3.4, at: [6.6, 1.6, 2.4], yaw: -14, pitch: 24, dist: 17, band: 0.44, focus: [7.2, 0.8, 3.0], drift: { dist: -0.08 } },
    { name: 'the ox lies down', t: t72 - 0.2, move: 2.0, at: [8.4, 1.2, 2.2], yaw: -24, pitch: 16, dist: 12, band: 0.46, focus: [8.6, 1.5, 1.4], drift: { dist: -0.06 } },
    { name: 'ox: you are a hopper', t: t72o - 0.4, move: 1.6, at: () => { ox.group.updateMatrixWorld(true); const p = ox.headPoint(0, -0.3, 1.5, _v); return [p.x - 0.6, p.y - 0.6, p.z + 0.6]; }, yaw: -36, pitch: 12, dist: 8.5, band: 0.5, focus: () => { const p = ox.headPoint(0, -0.2, 1.5, _v); return [p.x, p.y, p.z]; }, drift: { dist: -0.04 } },
    { name: 'she hops far', t: at('R07_hop:3', 0, 0.6), move: 1.8, at: (t) => up(momW.at(t).p, 0.6, -1.0), yaw: -6, pitch: 20, dist: 13, band: 0.5, focus: fAtT(momW, 0.5), drift: { dist: 0 } },
    { name: 'the ox tries: thump', t: t74 - 2.3, move: 1.8, at: [11.0, 2.6, 1.2], yaw: -10, pitch: 18, dist: 20, band: 0.44, drift: { dist: -0.06 } },
    { name: 'everyone laughs', t: t75 - 0.2, move: 2.2, at: [9.4, 1.4, 3.0], yaw: -4, pitch: 22, dist: 17, band: 0.44, drift: { dist: -0.05 } },
    { name: 'dusk: home along the track', t: R8.tIn + 0.4, move: 3.6, at: (t) => up(fAtT(momW, 0)(t), 0.6, 0.5), yaw: -4, pitch: 28, dist: 15, band: 0.5, focus: fAtT(momW, 0.4), drift: { dist: 0 } },
    { name: 'night: the pond and the moon', t: t81 + 2.0, move: 2.8, at: [-9.0, 1.6, 2.4], yaw: -4, pitch: 22, dist: 18, band: 0.44, drift: { dist: -0.1 } },
    { name: 'the uncle in his bow tie', t: at('R08_night:2', 0, 1.8), move: 2.0, at: (t) => up(uncW.at(t).p, 0.5), yaw: -46, pitch: 18, dist: 7.0, band: 0.5, focus: fAtT(uncW, 0.5), drift: { dist: -0.03 } },
    { name: 'they sing', t: tSing - 0.4, move: 2.4, at: [-9.4, 0.6, 3.6], yaw: 0, pitch: 22, dist: 11, band: 0.46, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'under the stars', t: t83 + 2.4, move: 2.6, at: [-10.0, 2.4, 1.0], yaw: -6, pitch: 14, dist: 19, band: 0.44, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'asleep: wide', t: t84 + 1.6, move: 3.6, at: [-9.4, 0.8, 2.6], yaw: -2, pitch: 34, dist: 22, band: 0.44, drift: { dist: 0.25 } },
  ];

  // ---- the light: golden morning to day, day to night --------------------------------------------------------------------------
  const moodAt = (t) => {
    const kDay = clamp(t / (L('R01_morning:3').t0)), kN = clamp((t - R8.tIn) / 4.6);
    if (kN > 0) return kN < 0.5 ? ['day', 'dusk', ease.io(kN * 2)] : ['dusk', 'night', ease.io(kN * 2 - 1)];
    return kDay < 1 ? ['golden', 'day', ease.io(kDay)] : ['day', 'day', 0];
  };

  // ---- the sound ----------------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -5, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, R8.tIn + 2.0, { gain_db: -7, fadeIn: 2.0, fadeOut: 3.0 });
  D.loop('music.home', 0.4, R2.tIn + 0.4, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', R2.tIn + 1.0, t23 - 0.2, { gain_db: -6, fadeIn: 1.5, fadeOut: 0.8 });
  D.loop('music.wolf', t23 + 1.0, R4.tIn + 2.0, { gain_db: -9, fadeIn: 1.8, fadeOut: 1.6 });
  D.loop('music.home', R4.tIn + 2.2, t53 - 0.2, { gain_db: -7, fadeIn: 2.0, fadeOut: 1.4 });
  D.loop('music.build', t53, tPop - 0.1, { gain_db: -6, fadeIn: 1.2, fadeOut: 0.3 });
  D.loop('music.home', t64 + 1.0, R8.tIn + 1.0, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('music.home', tSing - 0.6, END - 0.6, { gain_db: -9, fadeIn: 2.4, fadeOut: 3.0 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(R2.tIn + 0.4, 3); flaps(R4.tIn + 1.6, 2, 'paper.fold_down'); flaps(R7.tIn + 0.3, 3); flaps(R8.tIn + 0.6, 2, 'paper.fold_down'); flaps(R8.tIn + 2.0, 3, 'paper.flap_up', -5);
  D.sound('wg.snore', 1.6, { gain_db: -12, rate: 1.7 }); D.sound('wg.snore', 4.8, { gain_db: -13, rate: 1.75 });
  D.sound('spk.bird_finch', 2.2, { gain_db: -4 }); D.sound('spk.bird_robin', R2.tIn + 2.6, { gain_db: -5 }); D.sound('spk.bird_finch', R7.tIn + 1.4, { gain_db: -5 });
  D.sound('wc.bubble', at('R01_morning:2', 0, 2.2), { gain_db: -8 });
  const hopSounds = (w, t0, t1, g = -4) => { for (const s of [W.b1]) { /* one voice for the brood */ } };
  for (const k of ['b1', 'b2', 'b3']) for (const s of [[t15, t15 + 3.6], [R2.tIn + 1.2, L('R02_meadow:2').t0]]) { const n = 3; for (let i = 0; i < n; i++) if (k === 'b1') D.sound('paper.pat', s[0] + (i + 1) * (s[1] - s[0]) / n, { gain_db: -4 }); }
  D.sound('wc.boing', at('R01_morning:5', 0, 1.2), { gain_db: -9 }); D.sound('wc.boing', at('R02_meadow:2', 0, 3.2), { gain_db: -9, rate: 1.2 });
  D.sound('sm.paper_rustle', t23 + 0.1, { gain_db: 0 }); D.sound('paper.flap_up', t23 + 0.2, { gain_db: -1 });
  D.sound('tn.rustle', t32 + 0.6, { gain_db: -5 });
  STOMPS.forEach((s) => D.sound('build.brick', s, { gain_db: 1 }));
  D.sound('sm.scurry', tFlee + 0.2, { gain_db: -2 }); D.sound('sm.scurry', tFlee + 1.4, { gain_db: -4 }); D.sound('sm.scurry', tFlee + 2.6, { gain_db: -6 });
  D.sound('paper.pat', at('R04_pond:4', 0, 1.4), { gain_db: -2 }); D.sound('paper.pat', at('R05_puff:1', 0, 2.3), { gain_db: -3 });
  for (const tt of [at('R05_puff:3', 0, 0.2), at('R05_puff:3', 0, 1.05), at('R05_puff:5', 0, 1.2), at('R05_puff:7', 0, 0.85)]) D.sound('wc.bubble', tt, { gain_db: -6, rate: 0.8 });
  D.sound('wg.pop', tPop, { gain_db: 2 }); D.sound('rp.slide', tPop + 0.5, { gain_db: -3, rate: 1.3 }); D.sound('rp.slide', t62 + 0.1, { gain_db: -3, rate: 1.15 }); D.sound('amb.gust', t62, { gain_db: -4 }); D.sound('rp.slide', t63 + 0.3, { gain_db: -4, rate: 1.4 });
  D.sound('wc.bubble', tSplash, { gain_db: 2 }); D.sound('wc.bubble', tSplash + 0.25, { gain_db: -3, rate: 0.85 }); D.sound('paper.pat', tSplash + 1.7, { gain_db: -3 });
  for (let i = 0; i < 3; i++) D.sound('paper.pat', at('R07_hop:3', 0, 1.0) + (i + 1) * 0.97, { gain_db: -1 });
  D.sound('wc.boing', at('R07_hop:3', 0, 1.15), { gain_db: -7 });
  D.sound('sm.paper_rustle', t72 + 0.5, { gain_db: -2 });
  D.sound('wolf.flop', tThud - 0.02, { gain_db: 2 }); D.sound('build.brick', tThud, { gain_db: -1 });
  D.sound('paper.pat', at('R08_night:2', 0, 4.4), { gain_db: -4 });

  const _h = new THREE.Vector3();
  const v3 = (v) => [v.x, v.y, v.z];
  const FROG = { mom, baby: b1, babyb: b2, babyc: b3 };
  const speakerPoint = (who) => (who === 'ox'
    ? [[0, -0.2, 1.6], [-0.5, 0.2, 1.5], [0.5, 0.2, 1.5], [0, -0.9, 1.7]].map((p) => v3(ox.headPoint(p[0], p[1], p[2], _h)))
    : [[0, 0.25, 0.06], [-0.2, 0.33, 0.04], [0.2, 0.33, 0.04], [0, 0.1, 0.08]].map((p) => v3(FROG[who].headPoint(p[0], p[1], p[2], _h))));
  const speakerGroup = (who) => (who === 'ox' ? ox.group : FROG[who]?.group);
  return { update: (t) => { update(t); quake(t); }, shots, base, shake, speakerPoint, speakerGroup, moodAt, spots: { bank: BANK, meadow: MEAD, m7: M7 } };
}
