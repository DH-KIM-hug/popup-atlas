// 크리스마스 전날 밤 / staging: what the cast, the sets, the lens, the light and the sound do at every moment, as pure
// functions of the tale time (every time is read from the timeline, so a re-timed line moves its action with it).
//   R01 고요한 집        the yard rises in the snow; the room: the stockings by the fireplace; the snow outside
//   R02 달콤한 사탕 꿈    the little ones asleep; sweets dance over the bed
//   R03 쿵쾅!            mum in her kerchief, me in my cap; a thump in the yard; I jump out of bed
//   R04 창문을 열자       I run to the window, open the shutters, push up the sash; the yard in the moonlight
//   R05-R07 the yard     the little sleigh and eight reindeer land, Santa calls their names, they fly to the roof ridge
//   R08-R11 the room     down the chimney, Santa as the lines describe him, he fills the stockings, up the chimney
//   R12 메리 크리스마스   out of the chimney, into the sleigh, away past the moon; the house quiet again
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver } from '../../lib/tracks.js';
import { HOUSE, WIN, ROOM, RX } from './world.js';
import { deerRig } from './cast.js';

const rad = (d) => d * Math.PI / 180, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02: 2.6, R03: 1.8, R04: 1.6, R05: 2.2, R06: 1.8, R07: 1.6, R08: 2.8, R09: 2.0, R10: 1.8, R11: 1.6, R12: 3.4 },
  pads: { 'R01:3': { pre: 1.4 }, 'R01:5': { pre: 0.6 }, 'R03:4': { post: 0.8 }, 'R04:1': { post: 0.6 }, 'R04:3': { pre: 0.5 }, 'R05:2': { post: 1.0 }, 'R06:1': { post: 0.6 },
    'R07:2': { post: 1.2 }, 'R07:5': { post: 1.4 }, 'R08:2': { post: 0.4 }, 'R08:3': { post: 0.6 }, 'R10:3': { post: 0.8 }, 'R11:3': { post: 1.0 }, 'R12:2': { post: 0.6 }, 'R12:4': { post: 0.6 } },
  tail: 4.2,
};
export const MOODS = {
  yard: { key: '#dcdff6', ki: 2.3, dir: [0.7, 0.6, 0.45], fill: '#a9aedb', fi: 0.8, sky: '#c4c8ec', skyG: '#5a5a80', si: 0.5, leak: '#55529a', wrap: 0.35, glow: 1.35, lamp: 0,
    post: { exposure: 0.9, saturation: 0.84, tint: [0.985, 0.99, 1.03], haze: '#8f92bc', hazeStart: 30, hazeEnd: 95, hazeAmount: 0.45, vignette: 0.1, vignetteColor: '#1a1c3a' } },
  moonlit: { key: '#e6e8fb', ki: 2.9, dir: [0.7, 0.62, 0.45], fill: '#b4b9e4', fi: 0.95, sky: '#d0d4f2', skyG: '#5e5e86', si: 0.6, leak: '#5a58a2', wrap: 0.35, glow: 1.35, lamp: 0,
    post: { exposure: 0.96, saturation: 0.84, tint: [0.985, 0.99, 1.03], haze: '#9295c2', hazeStart: 30, hazeEnd: 95, hazeAmount: 0.42, vignette: 0.1, vignetteColor: '#1a1c3a' } },
  room: { key: '#ffdcb6', ki: 2.4, dir: [-0.7, 0.85, 0.65], fill: '#e6c8ae', fi: 0.8, sky: '#ffe6cc', skyG: '#7a5a48', si: 0.45, leak: '#8a4c34', wrap: 0.3, glow: 1.2, lamp: 2.6,
    post: { exposure: 0.88, saturation: 0.9, tint: [1.03, 0.99, 0.965], haze: '#5a4038', hazeStart: 45, hazeEnd: 120, hazeAmount: 0.2, vignette: 0.12, vignetteColor: '#2a1810' } },
};

export function stageTale({ D, H, stage, world, santa, child, sleepers, team, life, candies, leaves }) {
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], SC = (k) => tl.byId[k], END = tl.duration;
  const { yard, room } = world;
  const [FX, FZ] = ROOM.fire, BED = ROOM.bed, [WX] = ROOM.win;

  // ---- where the lens is: the cuts between the two sets -------------------------------------------------------------
  const tR1 = L('R01:3').t0 - 1.3, tY1 = L('R01:5').t0 - 0.5, tR2 = SC('R02').tIn + 0.2, tY2 = L('R04:3').t0 - 0.4, tR3 = SC('R08').tIn + 0.3, tY3 = SC('R12').tIn + 0.3;
  const PLACE = steps([[0, 'yard'], [tR1, 'room'], [tY1, 'yard'], [tR2, 'room'], [tY2, 'yard'], [tR3, 'room'], [tY3, 'yard']]);
  const tMoon = tY2 + 0.2;

  // ---- the sets: the yard rises at the opening, the room when the tale first goes in; each rises again on a return ----
  const snap = (name, t) => H.cue(t, () => { for (const h of stage.sets[name]) h.reset(0); });
  stage.wave('yard', 0.3, true);
  snap('room', 0.01);
  stage.wave('room', tR1 + 0.05, true);
  snap('room', tR3 - 0.01); stage.wave('room', tR3 + 0.05, true);
  snap('yard', tY3 - 0.01); stage.wave('yard', tY3 + 0.05, true);

  // ---- times the action lands on ------------------------------------------------------------------------------------
  const t32 = L('R03:2'), t33 = L('R03:3'), t34 = L('R03:4');
  const tThump = at('R03:3', 0, 0.75), tJump = at('R03:4', 0, 0.9), tRun0 = at('R04:1', 0, 0.6), tRun1 = at('R04:1', 0, 0.6) + 1.7;
  const tShut = at('R04:2', 0, 0.3), tSash = at('R04:2', 0, 1.7);
  const tArrive0 = L('R05:2').t0 - 0.4, tArrive1 = L('R05:2').t1 + 0.6, tHopS = at('R05:3', 0, 0.6);
  const tGal0 = L('R06:1').t0, tGal1 = L('R06:1').t1 + 0.4;
  const tUp0 = at('R07:1', 0, 0.4), tUp1 = L('R07:2').t1 + 0.9, tTrot0 = L('R07:4').t0 + 1.2, tTrot1 = L('R07:5').t1;
  const tChim0 = L('R07:5').t1 + 0.1, tChim1 = tChim0 + 1.1;
  const tDrop = at('R08:3', 0, 0.9), tOut = tDrop + 0.9;
  const tTurnC = at('R08:1', 0, 0.8);
  const tShow0 = at('R09:2', 0, 0.2), tShow1 = at('R09:2', 0, 3.6);
  const tWork0 = L('R10:3').t0 + 0.3, tWork1 = L('R10:4').t0 - 0.2;
  const tSpin = L('R11:1').t0 + 0.2, tNod = at('R11:2', 0, 1.3), tRise0 = at('R11:3', 0, 0.4), tRise1 = L('R11:3').t1 + 0.8;
  const tPop = SC('R12').tIn + 1.6, tHopIn = at('R12:1', 0, 0.6), tAway0 = L('R12:2').t0 - 0.1, tGone = L('R12:4').t1 + 0.4;
  const GIFTS = [0, 1, 2, 3].map((k) => L('R10:4').t0 - 0.9 + k * 0.62);

  // ---- the team (sleigh + eight reindeer, faces +x) -----------------------------------------------------------------
  const Y_SCALE = 0.6, RIDGE = [HOUSE.x - 1.0, HOUSE.ridgeY - 0.02, HOUSE.ridgeZ];
  const LAND0 = [-9.5, 0.02, 5.0], LAND1 = [-4.0, 0.02, 5.0];
  const SKY0 = [-34, 15, -6], AWAY = [22, 19, -22];
  const teamPath = (t) => {
    if (t < tArrive0) return { p: SKY0, hide: true, k: 0, gait: 0 };
    if (t < tArrive1) { const u = ease.out(clamp((t - tArrive0) / (tArrive1 - tArrive0))); return { p: [lerp(SKY0[0], LAND0[0], u), lerp(SKY0[1], LAND0[1], Math.pow(u, 0.7)), lerp(SKY0[2], LAND0[2], u)], k: 0, gait: 0.6 + 0.4 * (1 - u), fly: 1 - u }; }
    if (t < tGal0) return { p: LAND0, k: 0, gait: 0 };
    if (t < tGal1) { const u = ease.io(clamp((t - tGal0) / (tGal1 - tGal0))); return { p: [lerp(LAND0[0], LAND1[0], u), LAND0[1], LAND0[2]], k: 0, gait: Math.sin(Math.PI * u) * 1.0 + 0.001 }; }
    if (t < tUp0) return { p: LAND1, k: 0, gait: t > L('R06:6').t0 ? 0.7 : 0 };
    if (t < tUp1) { const u = ease.io(clamp((t - tUp0) / (tUp1 - tUp0))); return { p: [lerp(LAND1[0], RIDGE[0], u), lerp(LAND1[1], RIDGE[1], u) + 3.5 * Math.sin(Math.PI * u), lerp(LAND1[2], RIDGE[2], u)], k: u, gait: 0.8, fly: Math.sin(Math.PI * u) }; }
    if (t < tAway0) return { p: RIDGE, k: 1, gait: t > tTrot0 && t < tTrot1 ? 0.45 : 0 };
    if (t < tGone) { const u = clamp((t - tAway0) / (tGone - tAway0)), e = ease.in(u) * 0.5 + u * 0.5; return { p: [lerp(RIDGE[0], AWAY[0], e), lerp(RIDGE[1], AWAY[1], e) + 1.2 * Math.sin(Math.PI * u), lerp(RIDGE[2], AWAY[2], e)], k: 1, gait: 0.8, fly: 1 }; }
    return { p: AWAY, hide: true, k: 1, gait: 0 };
  };
  const nameT = [L('R06:3'), L('R06:4')].flatMap((ln) => [0.08, 0.32, 0.58, 0.8].map((k) => ln.t0 + (ln.t1 - ln.t0) * k));
  const placeTeam = (t) => {
    const s = teamPath(t), hide = !!s.hide || PLACE(t) !== 'yard';
    team.group.visible = !hide; if (hide) return s;
    team.group.position.set(...s.p); team.group.scale.setScalar(Y_SCALE);
    team.group.rotation.z = rad((s.fly || 0) * 8);
    team.deer.forEach((d, i) => {
      const pair = [2.0 + 1.25 * Math.floor(i / 2), 0, i % 2 ? 0.55 : -0.55], file = [1.9 + 1.0 * i, 0, 0];
      d.group.position.set(lerp(pair[0], file[0], s.k), lerp(pair[1], file[1], s.k) + (s.fly || 0) * 0.25 * Math.sin(t * 3 + i), lerp(pair[2], file[2], s.k));
      const named = nameT.findIndex((tn) => t >= tn && t < tn + 0.6), nod = named === i ? 20 * Math.sin(Math.PI * (t - nameT[i]) / 0.6) : 0;
      const raise = t > L('R06:5').t0 && t < L('R06:6').t1 ? -14 : 0;
      d.pose({ gait: s.gait, phase: t * (1.6 + 0.4 * s.gait) + i * 0.13, nod: nod + raise + 4 * Math.sin(t * 1.3 + i), rear: (s.fly || 0) * 6 });
    });
    return s;
  };
  const seat = new THREE.Vector3(), _v = new THREE.Vector3();
  const seatAt = () => { team.group.updateMatrixWorld(true); return team.group.localToWorld(seat.set(-0.3, 0.35, 0)); };

  // ---- Santa ----------------------------------------------------------------------------------------------------------
  const sp = (t) => { const s = D.speaking(t); return s && s.who === 'santa' ? s : null; };
  const santaAt = (t) => {
    const place = PLACE(t), talk = sp(t);
    let o = { hide: true };
    if (place === 'yard' && t >= tArrive0 && t < tChim1) {
      const T = teamPath(t);
      if (!T.hide) {
        const p = seatAt(), shout = !!talk, hop = pulse(t, tHopS, tHopS + 0.7, 0.3, 0.4);
        const point = pulse(t, L('R06:5').t0, L('R06:5').t1 + 0.3, 0.3, 0.3), wave = t >= L('R06:3').t0 && t < L('R06:6').t1 ? 1 : 0;
        o = { p: [p.x, p.y + 0.35 * hop, p.z], yaw: 40, scale: Y_SCALE, face: shout ? 'shout' : t < L('R05:4').t1 ? 'twinkle' : 'happy', open: talk ? talk.open : false,
          pose: { armR: [wave * (110 + 30 * Math.sin(t * 6)) + point * 60, wave ? 20 : 0], armL: [20 + 30 * hop, 10], headPitch: -8, headYaw: -10, lean: -6 * hop, sack: false } };
        if (t >= tTrot1 - 0.6) {                                                   // he hops from the sleigh to the chimney and goes down it
          const top = [HOUSE.chim[0], HOUSE.ridgeY + 1.55, HOUSE.chim[1]], u = clamp((t - (tTrot1 - 0.6)) / 1.0), d = clamp((t - tChim0 - 0.3) / 0.8);
          o.p = [lerp(p.x, top[0], u), lerp(p.y, top[1], u) + 1.2 * Math.sin(Math.PI * u) - 1.6 * ease.in(d), lerp(p.z, top[2], u)]; o.face = 'happy'; o.yaw = 10; o.pose = { armL: [150, 20], armR: [150, 20], sack: true };
        }
      }
    } else if (place === 'room' && t >= tDrop - 1.0 && t < tRise1) {
      const inX = FX, inZ = FZ - 0.6, hearth = [FX - 0.9, 0.02, FZ + 2.2];
      let p = hearth, yaw = -18, face = 'look', pose = { sack: true };
      if (t < tDrop) p = [inX, 0.02 + 6 * (1 - ease.in(clamp((t - tDrop + 1.0) / 1.0))), inZ];
      else if (t < tOut + 0.8) { const u = ease.io(clamp((t - tOut) / 0.8)); p = [lerp(inX, hearth[0], u), 0.02, lerp(inZ, hearth[2], u)]; pose.legL = 24 * Math.sin(u * TAU * 1.5); pose.legR = -pose.legL; }
      // R09: he shows himself
      const ln = D.lineAt(t), id = ln ? ln.id : '';
      if (t >= tOut + 0.8) {
        if (t >= tShow0 && t < tShow1) yaw = lerp(-18, 75, pulse(t, tShow0, tShow1, 0.7, 0.7));
        face = { 'R09:3': 'twinkle', 'R09:4': 'happy', 'R09:5': 'look', 'R09:6': 'look', 'R09:7': 'happy', 'R09:9': 'laugh', 'R09:10': 'happy', 'R09:11': 'laugh', 'R10:1': 'wink', 'R10:2': 'happy' }[id] || 'look';
        if (id === 'R09:9' || id === 'R09:11') pose.jiggle = 0.05 * Math.sin(t * 15) * pulse(t, ln.t0, ln.t1 + 0.4, 0.2, 0.3);
        if (id === 'R10:1') pose.headPitch = 12 * pulse(t, at('R10:1', 0, 1.6), at('R10:1', 0, 2.6), 0.2, 0.3), pose.headRoll = 8;
      }
      // R10: to the stockings and back
      if (t >= tWork0 && t < tWork1 + 1.2) {
        const u = clamp((t - tWork0) / (tWork1 - tWork0)), x = lerp(FX - 2.6, FX + 2.6, ease.io(u)), back = ease.io(clamp((t - tWork1) / 1.2));
        p = [lerp(x, hearth[0], back), 0.02, lerp(FZ + 1.9, hearth[2], back)]; yaw = lerp(180, -18, back); face = 'happy';
        pose.armL = [150 + 20 * Math.sin(t * 7), 10]; pose.armR = [150 - 20 * Math.sin(t * 7), 10]; pose.legL = 18 * Math.sin(t * 9) * (1 - back); pose.legR = -pose.legL;
      }
      // R11: a spin, a finger beside his nose, a nod, up the chimney
      if (t >= tSpin) {
        const sp1 = ease.io(clamp((t - tSpin) / 0.9)); yaw = -18 + 360 * sp1; face = 'wink';
        const finger = pulse(t, at('R11:2', 0, 0.1), tRise0, 0.4, 0.3); pose.armR = [140 * finger, -38 * finger]; pose.headPitch = 14 * pulse(t, tNod, tNod + 0.7, 0.2, 0.3);
        if (t >= tRise0) { const u = ease.io(clamp((t - tRise0) / 0.7)), up = ease.in(clamp((t - tRise0 - 0.7) / 1.2)); p = [lerp(hearth[0], inX, u), 0.02 + 7 * up, lerp(hearth[2], inZ, u)]; yaw = lerp(342, 360, u); face = 'happy'; pose.armL = [160 * up, 0]; pose.armR = [160 * up, 0]; }
      }
      o = { p, yaw, scale: 1, face, open: talk ? talk.open : false, pose };
    } else if (place === 'yard' && t >= tPop - 0.4 && t < tGone) {
      const top = [HOUSE.chim[0], HOUSE.ridgeY + 1.55, HOUSE.chim[1]];
      if (t < tHopIn) { const u = ease.out(clamp((t - tPop + 0.4) / 0.9)); o = { p: [top[0], top[1] - 1.6 + 1.6 * u, top[2]], yaw: 20, scale: Y_SCALE, face: 'happy', pose: { armL: [150, 20], armR: [150, 20], sack: true } }; }
      else {
        teamPath(t); const p = seatAt(), u = clamp((t - tHopIn) / 0.8), from = [top[0], top[1], top[2]];
        const pp = u < 1 ? [lerp(from[0], p.x, ease.io(u)), lerp(from[1], p.y, ease.io(u)) + 1.0 * Math.sin(Math.PI * u), lerp(from[2], p.z, ease.io(u))] : [p.x, p.y, p.z];
        const whistle = t > at('R12:1', 0, 1.6) && t < L('R12:1').t1 + 0.3, wave = t > L('R12:3').t1 - 0.4 ? 1 : 0;
        o = { p: pp, yaw: wave ? 25 : 40, scale: Y_SCALE, face: talk ? 'happy' : whistle ? 'whistle' : 'happy', open: talk ? talk.open : false,
          pose: { armR: [wave * (140 + 25 * Math.sin(t * 7)), wave * 14], armL: [whistle ? 120 : 20, whistle ? -30 : 8], headPitch: -6, headYaw: -14, sack: false } };
      }
    }
    return o;
  };

  // ---- the child (나) ---------------------------------------------------------------------------------------------------
  const BEDC = [BED[0] + 2.2, 0.66, BED[1] + 1.2], FLOOR = [BED[0] + 2.4, 0.02, -0.4], WINP = [WX, 0.02, ROOM.back + 0.95];
  const YWIN = [WIN.x, WIN.y0 - 0.32, HOUSE.z - 0.42];
  const childAt = (t) => {
    const place = PLACE(t);
    if (place === 'yard') {
      if (t < tY2 || t > tGone + 30) return { hide: true };
      const ln = D.lineAt(t), id = ln ? ln.id : '';
      const face = id === 'R05:1' ? 'wide' : id.startsWith('R04') ? 'happy' : id === 'R12:4' || id === 'R12:5' ? 'happy' : 'wonder';
      const wave = t > tY3 && t > L('R12:3').t0 ? 1 : 0;
      return { p: YWIN, yaw: 0, scale: 0.6, face, pose: { headYaw: t > tArrive0 && t < tY3 ? -18 : 0, headPitch: id.startsWith('R07') || id.startsWith('R12') ? -18 : 0, armL: [60, 0], armR: [60 + wave * 90 + wave * 20 * Math.sin(t * 7), 0] } };
    }
    // the room
    if (t < tR2 + 0.01 && t < tR1 + 100 && t < tY1) return { p: BEDC, yaw: 0, scale: 1, face: 'sleep', pose: { lean: -28, headPitch: -6 } };
    if (t < tJump) {
      const awake = t >= tThump - 0.1 && t >= t33.t0, face = awake ? 'wide' : 'sleep';
      return { p: BEDC, yaw: 0, scale: 1, face, pose: { lean: awake ? -16 : -28, headPitch: -6, headYaw: awake ? 18 * Math.sin((t - tThump) * 2.4) : 0 } };
    }
    if (t < tJump + 0.8) { const u = clamp((t - tJump) / 0.8), e = ease.io(u); return { p: [lerp(BEDC[0], FLOOR[0], e), lerp(BEDC[1], FLOOR[1], e) + 1.6 * Math.sin(Math.PI * u), lerp(BEDC[2], FLOOR[2], e)], yaw: 0, scale: 1, face: 'wide', pose: { armL: [115, 40], armR: [115, 40], legL: 30, legR: -10 } }; }
    if (t < tRun0) return { p: FLOOR, yaw: 0, scale: 1, face: 'wide', pose: { armL: [20, 10], armR: [20, 10], headYaw: -20 } };
    if (t < tRun1) { const u = clamp((t - tRun0) / (tRun1 - tRun0)), e = ease.io(u), s = Math.sin(t * 22); return { p: [lerp(FLOOR[0], WINP[0], e), 0.02 + 0.06 * Math.abs(s), lerp(FLOOR[2], WINP[2], e)], yaw: lerp(0, 160, ease.io(clamp(u * 1.6))), scale: 1, face: 'wide', pose: { lean: 14, legL: 35 * s, legR: -35 * s, armL: [-30 * s, 0], armR: [30 * s, 0] } }; }
    if (t < tTurnC) {
      const reach = pulse(t, tShut - 0.4, tSash + 1.2, 0.3, 0.4);
      return { p: WINP, yaw: 180, scale: 1, face: 'wonder', pose: { armL: [150 * reach, 10], armR: [150 * reach, 10], headPitch: -6 } };
    }
    // he turns from the window and watches Santa
    const turn = ease.io(clamp((t - tTurnC) / 0.8)), ln = D.lineAt(t), id = ln ? ln.id : '';
    const face = id === 'R09:11' ? 'laugh' : id === 'R10:2' || id === 'R10:4' || id.startsWith('R11') ? 'happy' : t < tDrop + 0.2 ? 'wide' : 'wonder';
    const giggle = id === 'R09:11' ? 0.04 * Math.abs(Math.sin(t * 12)) : 0;
    return { p: [WINP[0] + 0.6 * turn, 0.02 + giggle, WINP[2] + 0.4 * turn], yaw: lerp(180, 20, turn), scale: 1, face, pose: { headYaw: 26 * turn, headPitch: -4, armL: [10, 6], armR: [id === 'R09:11' ? 60 : 10, 6] } };
  };

  // ---- the sleepers, the sweets, the leaves, the props --------------------------------------------------------------
  const HEADS = [[BED[0] - 2.5, 1.66, BED[1] + 1.12], [BED[0] - 0.95, 1.62, BED[1] + 1.12], [BED[0] + 0.35, 1.6, BED[1] + 1.12]];
  sleepers.forEach((s, i) => { const [x, y, z] = HEADS[i]; s.group.position.set(x, y, z); s.group.rotation.x = -0.42; s.group.rotation.z = [0.12, -0.1, 0.14][i]; s.setFace('sleep'); });
  const DREAM = [BED[0] - 0.6, 4.6, BED[1] + 2.4];
  const tD0 = L('R02:2').t0 - 0.3, tD1 = L('R02:2').t1 + 0.9;
  const placeProps = (t) => {
    const place = PLACE(t);
    for (const s of sleepers) s.group.visible = place === 'room';
    sleepers[0].setFace(t > tThump && t < tR3 ? 'awake' : 'sleep');
    // sweets dance over the bed while they dream (they rise out of the quilt and sink back)
    const on = place === 'room' && t > tD0 && t < tD1, up = pulse(t, tD0, tD1, 0.6, 0.6);
    candies.forEach((c, i) => { c.visible = on; if (!on) return; const a = (t - tD0) * 1.4 + i * TAU / candies.length; c.position.set(DREAM[0] + 2.6 * Math.cos(a), DREAM[1] - 2.6 * (1 - up) + 0.5 * Math.sin(a * 2), DREAM[2] + 0.9 * Math.sin(a)); c.rotation.z = Math.sin(t * 3 + i) * 0.6; });
    // the shutters and the sash, in the room and at the yard window
    const sh = ease.back(clamp((t - tShut) / 0.8)), sa = ease.io(clamp((t - tSash) / 0.7));
    for (const pv of room.shutters) pv.rotation.y = pv.userData.sd * rad(100) * sh;
    room.sash.position.y = room.sashY + 2.0 * sa;
    for (const pv of yard.shutters) pv.rotation.y = pv.userData.sd * rad(105) * (t > tShut ? 1 : 0);
    // stockings: hung from R01 on; filled one by one
    room.stockings.forEach((s, k) => { s.visible = place === 'room'; s.rotation.z = 0.03 * Math.sin(t * 0.8 + k); s.userData.gifts.visible = t >= GIFTS[k] && t < END + 1; });
    // leaves whirl up as the team takes off
    const lw = place === 'yard' && t > at('R07:1', 0, -0.2) && t < tUp1;
    leaves.forEach((m, i) => { m.visible = lw; if (!lw) return; const u = clamp((t - at('R07:1', 0, -0.2) - i * 0.05) / 2.6), a = u * TAU * 1.6 + i; m.position.set(LAND1[0] + 3 + Math.cos(a) * (1.2 + 2.5 * u) + 4 * u, 0.2 + 7 * u * u + 0.5 * Math.sin(i), LAND1[2] - 2 * u + Math.sin(a) * 1.4); m.rotation.set(t * 3 + i, t * 2 + i * 0.7, t * 1.3); });
    life.group.visible = place === 'yard';
  };

  // ---- the light: the moon over the yard, the warm room ---------------------------------------------------------------
  let moodKey = '';
  const placeLight = (t) => {
    const place = PLACE(t), k = place === 'room' ? 1 : clamp((t - tMoon) / 2.5) * (t < tY3 ? 1 : 0.6);
    const key = place + ':' + k.toFixed(2);
    if (key === moodKey) return; moodKey = key;
    if (place === 'room') H.mixMood(MOODS.room); else H.mixMood(MOODS.yard, MOODS.moonlit, k);
  };

  // ---- one moment ---------------------------------------------------------------------------------------------------
  const update = (t) => {
    placeLight(t);
    placeTeam(t);
    const s = santaAt(t);
    santa.group.visible = !s.hide;
    if (!s.hide) { santa.group.position.set(...s.p); santa.group.rotation.y = rad(s.yaw); santa.group.scale.setScalar(s.scale); santa.setFace(s.face, !!s.open); santa.pose(s.pose); }
    const c = childAt(t);
    child.group.visible = !c.hide;
    if (!c.hide) { child.group.position.set(...c.p); child.group.rotation.y = rad(c.yaw); child.group.scale.setScalar(c.scale); child.setFace(c.face); child.pose(c.pose); }
    placeProps(t);
  };
  const shake = (t) => { const y = quiver(t, tThump, 0.05, 7, 8) + quiver(t, tDrop, 0.08, 7, 8); return y ? [0, y, 0] : null; };

  // ---- the lens: shots, cuts on a set change --------------------------------------------------------------------------
  const sAt = (dy = 0) => (t) => { const s = santaAt(t); if (s.hide) return [FX, 2, FZ + 2]; return [s.p[0], s.p[1] + dy * s.scale, s.p[2]]; };
  const cAt = (dy = 0) => (t) => { const c = childAt(t); if (c.hide) return YWIN; return [c.p[0], c.p[1] + dy * c.scale, c.p[2]]; };
  const tAt = (dy = 0) => (t) => { const s = teamPath(t); return [s.p[0] + 2.0, s.p[1] + dy, s.p[2]]; };
  const base = { band: 0.36, ramp: 0.3, blur: 14, exposure: 0.86, near: 1 };
  const HX = HOUSE.x, HZ = HOUSE.z - HOUSE.d / 2;
  const shots = [
    { name: 'wide: the yard rises in the snow', t: 0, move: 0, at: [HX, 4.5, HZ + 2], yaw: -22, pitch: 22, dist: 52, drift: { dist: -0.35, yaw: 0.25 } },
    { name: 'the quiet house', t: at('R01:2', 0, -0.8), move: 2.6, at: [HX, 5.2, HZ + 3], yaw: -8, pitch: 16, dist: 34, drift: { dist: -0.2, yaw: 0.15 } },
    { name: 'cut: the stockings by the fireplace', t: tR1, move: 0, at: [FX, 3.8, FZ + 1.2], yaw: 6, pitch: 14, dist: 15, band: 0.4, drift: { dist: -0.12, yaw: 0.2 } },
    { name: 'the room, waiting', t: at('R01:4', 0, -0.5), move: 2.2, at: [RX + 4, 4.0, -3], yaw: -10, pitch: 16, dist: 27, drift: { dist: -0.15, yaw: 0.2 } },
    { name: 'cut: snow outside, the lit window', t: tY1, move: 0, at: [HX, 5.4, HOUSE.z], yaw: 10, pitch: 12, dist: 22, band: 0.4, drift: { dist: -0.25, yaw: -0.2 } },
    { name: 'cut: the bed, asleep', t: tR2, move: 0, at: [BED[0], 2.2, BED[1] + 3], yaw: 8, pitch: 26, dist: 14, band: 0.42, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'sweets dance', t: at('R02:2', 0, -0.6), move: 1.8, at: [BED[0] - 0.4, 3.4, BED[1] + 2.6], yaw: 4, pitch: 16, dist: 15, band: 0.45, drift: { dist: -0.1, yaw: 0.25 } },
    { name: 'mum and me', t: SC('R03').tIn + 0.3, move: 2.2, at: [BED[0] + 0.0, 2.0, BED[1] + 1.4], yaw: -6, pitch: 24, dist: 10.5, band: 0.45, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'a thump: I wake', t: at('R03:3', 0, -0.4), move: 1.4, at: [BEDC[0] - 0.4, 2.0, BEDC[2]], yaw: 12, pitch: 20, dist: 8.5, band: 0.45, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'out of bed', t: tJump - 0.6, move: 1.4, at: [BED[0] + 3, 2.0, -2.5], yaw: 10, pitch: 18, dist: 16, band: 0.42, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'to the window', t: tRun0 - 0.2, move: 1.6, at: [WX - 1, 2.6, -3.5], yaw: -14, pitch: 14, dist: 15, band: 0.42, drift: { dist: -0.08, yaw: -0.2 } },
    { name: 'the shutters, the sash', t: at('R04:2', 0, -0.6), move: 1.6, at: [WX + 0.4, 2.7, ROOM.back + 1.4], yaw: -24, pitch: 14, dist: 12.5, band: 0.45, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'cut: the yard in the moonlight', t: tY2, move: 0, at: [HX - 2, 3.2, 3], yaw: -12, pitch: 18, dist: 40, band: 0.4, drift: { dist: -0.3, yaw: 0.2 } },
    { name: 'what is that? the window', t: at('R05:1', 0, -0.8), move: 2.0, at: [HX, WIN.y0 + 0.6, HOUSE.z], yaw: -16, pitch: 10, dist: 11, band: 0.45, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'the sleigh comes in', t: tArrive0 - 0.3, move: 2.0, at: (t) => { const s = teamPath(t); return [lerp(s.p[0], -6, 0.5), lerp(s.p[1], 2, 0.6), 2]; }, yaw: 6, pitch: 14, dist: 30, band: 0.42, drift: { dist: -0.1, yaw: 0 } },
    { name: 'a little old man, quick', t: at('R05:3', 0, -0.5), move: 1.6, at: tAt(0.9), yaw: 10, pitch: 14, dist: 10, band: 0.45, focus: sAt(1.0), drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'it is Santa! (the window)', t: at('R05:4', 0, -0.5), move: 1.4, at: [HX, WIN.y0 + 0.6, HOUSE.z], yaw: 14, pitch: 8, dist: 10, band: 0.45, drift: { dist: -0.05, yaw: -0.2 } },
    { name: 'faster than eagles', t: L('R06:1').t0 - 0.4, move: 1.6, at: tAt(0.8), yaw: -6, pitch: 12, dist: 16, band: 0.42, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'he whistles, calls them', t: at('R06:2', 0, -0.4), move: 1.8, at: tAt(0.8), yaw: 12, pitch: 12, dist: 12, band: 0.45, focus: sAt(1.0), drift: { dist: -0.06, yaw: 0.25 } },
    { name: 'Santa calls the names', t: L('R06:3').t0 - 0.5, move: 1.4, at: sAt(0.9), yaw: 18, pitch: 12, dist: 6.4, band: 0.5, focus: sAt(1.0), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'up the porch, up the wall', t: L('R06:5').t0 - 0.3, move: 1.6, at: (t) => { const s = sAt(1.0)(t); return [s[0] + 1.2, s[1] + 0.6, s[2]]; }, yaw: 6, pitch: 10, dist: 11, band: 0.5, focus: sAt(1.0), drift: { dist: -0.05, yaw: 0.1 } },
    { name: 'up they fly, like leaves', t: L('R07:1').t0 - 0.2, move: 2.0, at: (t) => { const s = teamPath(t); return [lerp(s.p[0] + 2, HX, 0.3), lerp(s.p[1] + 1, 6, 0.35), lerp(s.p[2], HZ, 0.25)]; }, yaw: -4, pitch: 12, dist: 21, band: 0.42, drift: { dist: -0.1, yaw: 0.1 } },
    { name: 'the sleigh and Santa too', t: L('R07:3').t0 - 0.3, move: 2.0, at: [RIDGE[0] + 1.8, RIDGE[1] + 0.7, RIDGE[2]], yaw: 8, pitch: 6, dist: 15, band: 0.45, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'hooves on the roof', t: L('R07:4').t0 - 0.2, move: 2.2, at: [RIDGE[0] + 1.8, RIDGE[1] + 0.6, RIDGE[2]], yaw: -14, pitch: 5, dist: 14, band: 0.45, drift: { dist: -0.06, yaw: 0.3 } },
    { name: 'he goes to the chimney', t: L('R07:5').t1 - 0.4, move: 1.4, at: [HOUSE.chim[0] + 0.6, HOUSE.ridgeY + 1.0, HOUSE.chim[1] + 0.6], yaw: 10, pitch: 24, dist: 9, band: 0.45, drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'cut: I turn from the window', t: tR3, move: 0, at: [WX + 1.6, 2.4, ROOM.back + 2], yaw: 14, pitch: 12, dist: 14, band: 0.42, drift: { dist: -0.08, yaw: 0.2 } },
    { name: 'down the chimney: thump', t: at('R08:3', 0, -0.4), move: 1.2, at: [FX, 2.2, FZ + 1], yaw: 4, pitch: 12, dist: 14, band: 0.42, drift: { dist: -0.08, yaw: 0.1 } },
    { name: 'fur from head to foot', t: L('R09:1').t0 - 0.3, move: 1.8, at: sAt(1.2), yaw: -4, pitch: 10, dist: 8.5, band: 0.46, focus: sAt(1.3), drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'the pack on his back', t: at('R09:2', 0, -0.3), move: 1.6, at: sAt(1.1), yaw: 14, pitch: 12, dist: 8.5, band: 0.46, focus: sAt(1.2), drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'eyes twinkle', t: at('R09:3', 0, -0.5), move: 1.4, at: sAt(1.8), yaw: 6, pitch: 8, dist: 4.4, band: 0.5, focus: sAt(1.8), drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'cheeks, nose', t: at('R09:4', 0, -0.3), move: 1.4, at: sAt(1.75), yaw: -6, pitch: 8, dist: 3.9, band: 0.5, focus: sAt(1.8), drift: { dist: -0.02, yaw: -0.2 } },
    { name: 'mouth, beard', t: at('R09:6', 0, -0.3), move: 1.4, at: sAt(1.62), yaw: 8, pitch: 6, dist: 4.2, band: 0.5, focus: sAt(1.7), drift: { dist: -0.02, yaw: 0.2 } },
    { name: 'broad face, round belly', t: at('R09:8', 0, -0.3), move: 1.6, at: sAt(1.1), yaw: -8, pitch: 10, dist: 7.5, band: 0.48, focus: sAt(1.2), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'a jolly old elf', t: at('R09:10', 0, -0.3), move: 1.8, at: (t) => { const s = sAt(1.0)(t), c = cAt(1.0)(t); return [lerp(s[0], c[0], 0.35), 1.6, lerp(s[2], c[2], 0.3)]; }, yaw: 4, pitch: 12, dist: 14, band: 0.42, focus: sAt(1.2), drift: { dist: -0.06, yaw: 0.2 } },
    { name: 'I laugh', t: at('R09:11', 0, -0.4), move: 1.4, at: cAt(1.4), yaw: 18, pitch: 8, dist: 6, band: 0.48, focus: cAt(1.5), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'a wink, a nod', t: at('R10:1', 0, -0.4), move: 1.4, at: sAt(1.6), yaw: -10, pitch: 8, dist: 5, band: 0.5, focus: sAt(1.7), drift: { dist: -0.03, yaw: 0.2 } },
    { name: 'nothing to fear', t: at('R10:2', 0, -0.3), move: 1.4, at: cAt(1.4), yaw: 20, pitch: 8, dist: 6.5, band: 0.48, focus: cAt(1.5), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'straight to work', t: L('R10:3').t0 - 0.3, move: 1.8, at: [FX, 2.5, FZ + 2], yaw: 4, pitch: 10, dist: 15.5, band: 0.44, drift: { dist: -0.06, yaw: 0.15 } },
    { name: 'every stocking full', t: L('R10:4').t0 - 1.2, move: 1.4, at: [FX, ROOM.mantelY - 1.2, FZ + 1.4], yaw: -6, pitch: 10, dist: 9, band: 0.46, drift: { dist: -0.05, yaw: 0.2 } },
    { name: 'he spins, a finger by his nose', t: L('R11:1').t0 - 0.3, move: 1.6, at: sAt(1.3), yaw: 8, pitch: 10, dist: 7, band: 0.48, focus: sAt(1.5), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'up the chimney', t: L('R11:3').t0 - 0.2, move: 1.6, at: [FX, 3.2, FZ + 1.5], yaw: 2, pitch: 10, dist: 13, band: 0.44, drift: { dist: -0.06, yaw: 0.1 } },
    { name: 'cut: out of the chimney', t: tY3, move: 0, at: [HOUSE.chim[0] + 2.2, HOUSE.ridgeY + 0.8, HOUSE.chim[1] + 1], yaw: 10, pitch: 18, dist: 15, band: 0.45, drift: { dist: -0.1, yaw: 0.2 } },
    { name: 'into the sleigh; a whistle', t: at('R12:1', 0, -0.2), move: 1.6, at: (t) => sAt(0.8)(t), yaw: 14, pitch: 14, dist: 8, band: 0.48, focus: sAt(1.0), drift: { dist: -0.04, yaw: 0.2 } },
    { name: 'away, light as thistledown', t: L('R12:2').t0 + 0.4, move: 2.0, at: (t) => { const s = sAt(0.8)(t); return [s[0] + 1.5, s[1] - 0.5, s[2]]; }, yaw: 6, pitch: 6, dist: 14, band: 0.46, focus: sAt(1.0), drift: { dist: 0, yaw: 0.1 } },
    { name: 'merry Christmas to all', t: L('R12:4').t0 - 1.2, move: 1.6, at: (t) => { const s = sAt(0.8)(t); return [s[0] + 0.6, s[1] - 0.2, s[2]]; }, yaw: 4, pitch: 4, dist: 9, band: 0.5, focus: sAt(1.0), drift: { dist: 0, yaw: 0.05 } },
    { name: 'wide: the house quiet again', t: L('R12:5').t0 - 0.6, move: 2.8, at: [HX, 5.6, HZ + 2], yaw: -6, pitch: 18, dist: 40, band: 0.4, drift: { dist: 0.25, yaw: -0.1 } },
  ];

  // ---- the sound (the library has no bells, hooves or fire: only what it has) ---------------------------------------
  const yardSpans = [[0, tR1], [tY1, tR2], [tY2, tR3], [tY3, END]];
  for (const [a, b] of yardSpans) D.loop('amb.breeze', a + 0.05, b, { gain_db: -12, fadeIn: 0.8, fadeOut: 0.6 });
  D.loop('music.home', 0.5, SC('R03').tIn + 1.0, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.build', tArrive0 - 1.0, tChim1, { gain_db: -7, fadeIn: 1.5, fadeOut: 1.5 });
  D.loop('music.home', tY3 + 0.5, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -4) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.5, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(tR1 + 0.05, 3); flaps(tR3 + 0.05, 3); flaps(tY3 + 0.05, 3);
  D.sound('wg.snore', at('R01:2', 0, 2.6), { gain_db: -9 }); D.sound('wg.snore', L('R02:1').t0 + 0.4, { gain_db: -10 });
  D.sound('wc.bubble', L('R02:2').t0, { gain_db: -9 }); D.sound('ui.pop', L('R02:2').t0 + 0.3, { gain_db: -8 });
  D.sound('build.brick', tThump - 0.05, { gain_db: -2 }); D.sound('wolf.flop', tThump + 0.25, { gain_db: -3 });
  D.sound('wc.boing', tJump + 0.05, { gain_db: -6 }); D.sound('paper.pat', tJump + 0.8, { gain_db: -2 });
  D.sound('sm.scurry', tRun0, { gain_db: -4 });
  D.sound('sm.paper_rustle', tShut, { gain_db: -2 }); D.sound('rp.slide', tSash, { gain_db: -5 });
  D.sound('sm.paper_rustle', tArrive0 + 1.2, { gain_db: -6 });
  D.sound('wc.boing', tHopS, { gain_db: -7 });
  for (let k = 0; k < 8; k++) D.sound('paper.pat', tGal0 + 0.2 + k * 0.28, { gain_db: -6 - (k % 2) * 2 });
  D.sound('amb.gust', at('R07:1', 0, -0.3), { gain_db: -4 });
  for (let k = 0; k < 10; k++) D.sound('paper.pat', L('R07:4').t0 + 2.2 + k * 0.33, { gain_db: -5 - (k % 2) * 3 });
  for (let k = 0; k < 4; k++) D.sound('paper.pat', L('R07:5').t0 + 1.4 + k * 0.3, { gain_db: -4 });
  D.sound('wolf.flop', tDrop, { gain_db: 0 });
  D.sound('wg.tiptoe', tWork0, { gain_db: -6 });
  GIFTS.forEach((g, k) => D.sound('ui.pop', g, { gain_db: -7 - k }));
  D.sound('rp.slide', tRise0 + 0.6, { gain_db: -4, rate: 1.2 });
  D.sound('wc.boing', tHopIn + 0.1, { gain_db: -7 });
  D.sound('sm.paper_rustle', tAway0 + 0.3, { gain_db: -5 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => [[0, 0.36, 0.18], [-0.25, 0.4, 0.15], [0.25, 0.4, 0.15], [0, 0.1, 0.2]].map((p) => { const v = santa.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
  return { update, shots, base, shake, speakerPoint, PLACE, santaAt, childAt, teamPath, cuts: [tR1, tY1, tR2, tY2, tR3, tY3], spots: { fire: [FX, 0, FZ], bed: BED, window: WINP, ridge: RIDGE } };
}
