// 호두까기 인형 / staging: where everyone is, what they do, the sets, the light, the lens and the sound at every moment,
// as pure functions of the tale time (the times come from the measured clips: a re-timed line moves its action).
//
//   R01 이브의 문소리   the parlor on Christmas Eve; the door opens, the godfather comes in
//   R02 상자 안의 친구   the gift box: its lid opens, the nutcracker rises out of it on a paper spring
//   R03 너무 큰 호두    Fritz's big walnut; crack: the jaw falls askew
//   R04 파란 손수건     Clara ties the blue handkerchief; the doll in the basket, Clara curled in the armchair
//   R05 한밤의 눈짓     midnight: the clock strikes, the tree grows to the ceiling, Clara becomes small; the doll wakes
//   R06 마루의 작은 행진  the mouse king comes out of the hole with his mice; the toy soldiers march into line
//   R07 슬리퍼가 톡     Clara throws her slipper onto the rug; the mice run home into the hole
//   R08 매듭을 맨 왕자   the nutcracker becomes the prince (her handkerchief at his collar)
//   R09 눈송이 숲의 다리  the snow forest rises; hand in hand over the bridge; the snowflakes lift, one lands on her hand
//   R10 꽃이 피는 과자 나라 the candy gate; the fairy dances; the flowers bloom and dance; the last petal folds
//   R11 좋은 아침      morning light; Clara wakes in the armchair, the nutcracker beside her
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI, TAU = Math.PI * 2;

export const STAGING = {
  opening: 3.6,
  leads: { R02: 1.6, R03: 1.4, R04: 1.4, R05: 4.2, R06: 2.6, R07: 1.2, R08: 1.6, R09: 4.6, R10: 4.4, R11: 4.4 },
  pads: { 'R02:2': { post: 1.0 }, 'R03:1': { post: 1.4 }, 'R04:2': { post: 0.8 }, 'R04:4': { post: 1.0 }, 'R05:1': { post: 1.4 }, 'R05:2': { post: 0.6 }, 'R06:1': { post: 0.6 }, 'R06:3': { post: 1.2 },
    'R07:2': { post: 0.6 }, 'R07:4': { post: 1.0 }, 'R08:1': { post: 1.4 }, 'R09:2': { post: 1.6 }, 'R09:3': { post: 0.6 }, 'R10:1': { post: 1.8 }, 'R10:3': { post: 0.8 }, 'R10:4': { post: 1.0 } },
  tail: 4.0,
};

/** The face a seg's emotion asks for, by character. */
const FACE_OF = {
  person: { toneup: 'excited', happy: 'happy', sad: 'sad', tonedown: 'calm', whisper: 'soft' },
  mouse: { toneup: 'joy', happy: 'happy' },
};

export function stageTale({ D, H, stage, world, cast }) {
  const at = D.at, tl = D.timeline, L = (id) => tl.byId[id], S = (k) => tl.byId[k], END = tl.duration;
  const { clara, fritz, god, doll, prince, fairy, king, mice, soldiers, slipper, nut } = cast;
  const W = world, SN = W.SITES.snow[0], SW = W.SITES.sweets[0];

  // ---- a little blocking language: per actor, keys of where it stands and which way it faces -----------------------------
  /** keys: [[t, [x, y, z], yaw(deg)], ...] eased between; returns at(t) -> { p, yaw, speed } */
  const path = (keys) => {
    const P = track(keys.map(([t, p]) => [t, p])), Yw = track(keys.map(([t, , y]) => [t, y]));
    return (t) => { const p = P(t), q = P(t - 0.05); return { p, yaw: Yw(t), speed: Math.hypot(p[0] - q[0], p[2] - q[2]) / 0.05 }; };
  };
  const walkPose = (st, t, size = 1, extra = {}) => {
    const mv = clamp(st.speed / (1.2 * size)), ph = t * 7.5;
    return { step: mv * Math.sin(ph), y: mv * 0.04 * size * Math.abs(Math.sin(ph)), armL: [mv * 26 * Math.sin(ph), 4], armR: [-mv * 26 * Math.sin(ph), 4], lean: mv * 5, ...extra };
  };
  const speaking = (t, who) => { const sp = D.speaking(t); return sp && sp.who === who ? sp : null; };
  const emoFace = (t, who, kind, fallback) => { const sp = speaking(t, who); if (sp && sp.seg.emotion && FACE_OF[kind][sp.seg.emotion]) return FACE_OF[kind][sp.seg.emotion]; return fallback; };
  const talkNod = (t, who) => { const sp = speaking(t, who); return sp ? { headPitch: -3 * sp.level + 2 * Math.sin(t * 3), headRoll: 2.5 * Math.sin(t * 2.1) } : { headPitch: 0, headRoll: 1.2 * Math.sin(t * 0.8) }; };

  // ---- the scenes' times ----------------------------------------------------------------------------------------------
  const sc = {}; for (const s of tl.scenes) sc[s.key] = s;
  const tIn = (k) => sc[k].tIn, tF = (k) => sc[k].tFirst, tOut = (k) => sc[k].tOut;
  const PARLOR_END = tIn('R09'), SWEETS_IN = tIn('R10'), MORNING = tIn('R11');

  // ---- the sets: the parlor stands from the opening; the dream folds it and raises the snow, then the sweets; morning ------
  stage.wave('parlor', 0.25, true);
  stage.wave('parlor', tIn('R09') + 0.1, false, { spread: 0.6 });
  stage.wave('snow', tIn('R09') + 1.2, true);
  stage.wave('snow', tIn('R10') + 0.1, false, { spread: 0.6 });
  stage.wave('sweets', tIn('R10') + 1.2, true);
  stage.wave('sweets', tIn('R11') + 0.1, false, { spread: 0.6 });
  stage.wave('parlor', tIn('R11') + 1.0, true);

  // ---- light: Christmas Eve (warm lamps, fire), midnight (moon blue + fire), the snow (cool), the sweets (rosy), morning ----
  const MOOD = [[0, 'eve'], [tIn('R05') - 0.5, 'eve'], [tIn('R05') + 2.5, 'night'], [tIn('R09') + 0.4, 'night'], [tIn('R09') + 2.0, 'snow'], [tIn('R10') + 0.4, 'snow'], [tIn('R10') + 2.0, 'sweet'], [tIn('R11') + 0.3, 'sweet'], [tIn('R11') + 2.4, 'morning']];
  const moodAt = (t) => { let i = 0; while (i < MOOD.length - 1 && MOOD[i + 1][0] <= t) i++; const a = MOOD[i], b = MOOD[Math.min(MOOD.length - 1, i + 1)]; if (a === b || a[1] === b[1]) return [a[1], a[1], 0]; return [a[1], b[1], ease.io(clamp((t - a[0]) / (b[0] - a[0])))]; };
  let lastMood = '';

  // ======================================================================================================================
  // ---- the parlor, full size (R01-R04) ------------------------------------------------------------------------------
  const DOOR_IN = [W.LEFTX - 2.0, 0, -1.0], DOOR_ON = [W.LEFTX + 1.6, 0, -0.8];
  const tDoor = at('R01:2', 0, -0.6);
  const GIFT = W.gift, BASK = W.basket, CH = W.chair, CHY = W.chairYaw;
  const chairSeat = [CH[0] + Math.sin(CHY) * 0.95 * -1 + 0.0, 0.95, CH[1] - Math.cos(CHY) * 0.95];   // the seat's middle
  const ON_BOX = [GIFT[0] - 0.04, 0.86, GIFT[1] - 0.6];
  // Clara: by the tree; to the box; to the doll; to the basket and the chair
  const claraPath = path([
    [0, [-2.6, 0, 0.6], -10], [tDoor, [-2.6, 0, 0.6], -35], [at('R01:3', 0.6), [-3.0, 0, 0.8], -45],
    [tIn('R02'), [-3.0, 0, 0.8], -20], [tF('R02') + 0.2, [1.5, 0, 4.1], -45], [at('R02:4', 0), [1.5, 0, 4.1], -50],
    [tIn('R03'), [1.6, 0, 4.2], -50], [tIn('R04'), [1.6, 0, 4.2], -50], [tF('R04') + 0.4, [0.95, 0, 3.75], -40],
    [at('R04:3', 0, 0.2), [0.95, 0, 3.75], -40], [at('R04:3', 1, 0.6), [CH[0] - 0.6, 0, CH[1] + 1.9], 120], [at('R04:4', 0, 1.2), [CH[0] - 0.6, 0, CH[1] + 1.9], 120],
  ]);
  const godPath = path([
    [0, DOOR_IN, 90], [tDoor + 0.3, DOOR_IN, 90], [at('R01:3', 0, -0.2), DOOR_ON, 80], [tIn('R02'), DOOR_ON, 80], [tF('R02') + 0.4, [-1.3, 0, 1.8], 30], [tOut('R03'), [-1.3, 0, 1.8], 30],
    [tOut('R03') + 2.4, [W.LEFTX + 1.4, 0, -1.0], -90], [tF('R04') + 1.6, DOOR_IN, -90],
  ]);
  const fritzPath = path([
    [0, [-4.6, 0, 2.0], 10], [tDoor, [-4.6, 0, 2.0], -40], [tIn('R02'), [-4.6, 0, 2.0], -20], [tF('R02') + 0.6, [-1.6, 0, 3.9], 40],
    [tIn('R03'), [-1.6, 0, 3.9], 40], [tF('R03') + 0.2, [-0.95, 0, 3.6], 55], [tOut('R03') + 0.2, [-1.0, 0, 3.7], 45], [tOut('R03') + 2.8, [W.LEFTX + 1.2, 0, -0.6], -90], [tF('R04') + 2.2, DOOR_IN, -90],
  ]);
  // the doll: in the box (hidden), up on its paper spring; carried to the basket; awake at midnight
  const tLid = at('R02:2', 0, 0.3), tRise = tLid + 0.5, tCrack = at('R03:1', 1, 0.5), tTie = at('R04:2', 0.45);
  const tPick = at('R04:3', 0, 0.2), tPut = at('R04:3', 1, 0.4);
  const tClock = at('R05:1', 0, 1.8), tShrink = at('R05:2', 0, -0.6), tWake = at('R05:3', 0, -1.2);
  const BASKET_LIE = [BASK[0], 0.32, BASK[1]];

  // ======================================================================================================================
  // ---- midnight, the small world (R05-R08): Clara at half size --------------------------------------------------------
  const SMALL = 0.5;
  const NIGHT_C = [0.6, 0, -0.9], NIGHT_D = [-0.6, 0, -1.3];
  const HOLE = [W.mouseHole[0], 0, W.BACKZ + 0.2];
  const KING_AT = [HOLE[0] + 0.1, 0, HOLE[2] + 2.0];
  const MICE_AT = [[HOLE[0] - 0.9, 0, HOLE[2] + 1.5], [HOLE[0] + 1.1, 0, HOLE[2] + 1.3], [HOLE[0] - 0.2, 0, HOLE[2] + 0.9]];
  const SOLD_LINE = [-4.9, -4.2, -3.5, -2.8].map((x) => [x, 0, -2.6]);
  const SOLD_HOME = [[-6.0, 0, -1.6], [-5.4, 0, -1.4], [-7.4, 0, -1.8], [-4.8, 0, -1.9]];
  const tKing = at('R06:1', 0, 0.6), tMarch = at('R06:3', 0, 0.3), tThrow = at('R07:2', 0, 1.0), tLand = tThrow + 0.75, tFlee = at('R07:3', 1, 0.1), tHome = at('R07:4', 0.8);
  const SLIP_LAND = [-2.4, 0.07, -2.0];
  const tChange = at('R08:2', 0, -0.25);

  // ---- the snow (R09) and the sweets (R10): the two of them at the small size ------------------------------------------
  const BR = W.bridge;
  const snowWalk = (t) => {           // the two walk the path to the bridge and over it (z goes from 6 to -3.4)
    const t0 = tF('R09') + 0.2, t1 = at('R09:2', 1, 0.2), t2 = at('R09:3', 0, 0.4), t3 = at('R09:4', 0, -0.4);
    const z = t < t1 ? lerp(-6.6, -3.0, ease.io(clamp((t - t0) / (t1 - t0)))) : t < t2 ? lerp(-3.0, BR.z, ease.io(clamp((t - t1) / (t2 - t1)))) : lerp(BR.z, BR.z + 0.3, ease.io(clamp((t - t2) / (t3 - t2))));
    return z;
  };
  const PLZ = W.plaza;

  // ======================================================================================================================
  // ---- one moment ---------------------------------------------------------------------------------------------------
  const place = (A, p, yaw, scale = null) => { A.group.position.set(p[0], p[1], p[2]); A.group.rotation.set(0, rad(yaw), 0); if (scale != null) A.root.scale.setScalar(scale); };
  const show = (A, v) => { A.group.visible = v; };
  const _v = new THREE.Vector3();

  const update = (t, dt) => {
    // the light
    const [ma, mb, mk] = moodAt(t), key = `${ma}|${mb}|${mk.toFixed(3)}`; if (key !== lastMood) { try { H.mixMood(ma, mb, mk); lastMood = key; } catch (e) { /* before H.start(): the shots are being measured */ } }
    const inParlor = t < PARLOR_END + 0.6 || t >= MORNING;
    // ---- the parlor's moving parts
    W.flameCards.forEach((c, i) => { c.scale.y = 1 + 0.12 * Math.sin(t * (7 + i * 2.3) + i) + 0.06 * Math.sin(t * 13.1 + i * 2); c.rotation.z = 0.06 * Math.sin(t * 5 + i); });
    W.pendulum.rotation.z = 0.22 * Math.sin(TAU * t / 2.0);
    const night = t > tClock - 1.5 && t < MORNING;
    W.minHand.rotation.z = night ? 0 : -rad(30 + t * 0.4); W.hourHand.rotation.z = night ? -rad(0.5) : -rad(340 + t * 0.03);
    if (t >= MORNING) { W.minHand.rotation.z = -rad(180); W.hourHand.rotation.z = -rad(225); }
    W.growTree(t < tShrink ? 0 : t < MORNING ? ease.io2(clamp((t - tShrink) / 2.4)) : 0);
    W.skyNight.visible = t < MORNING; W.skyMorning.visible = t >= MORNING;
    const doorOpen = pulse(t, tDoor - 0.6, tF('R04') + 2.8, 0.9, 1.0) * 1.0;
    W.doorHinge.rotation.y = Math.PI / 2 + rad(78) * doorOpen;     // it swings out into the hall
    W.lidPivot.rotation.x = -rad(112) * ease.back(clamp((t - tLid) / 0.7)) * (t < tIn('R05') ? 1 : 0);

    // ---- Clara
    {
      let p, yaw, face = 'look', pose = {}, scale = 1, vis = true;
      if (t < tIn('R05')) {
        const st = claraPath(t); p = st.p; yaw = st.yaw;
        pose = walkPose(st, t, 1, talkNod(t, 'clara'));
        face = emoFace(t, 'clara', 'person', t > at('R03:2', 0, -0.2) && t < tIn('R04') ? 'sad' : 'look');
        if (t > at('R01:2', 0, -0.4) && t < at('R01:2', 1, 0.3)) { pose.armR = [120, -10]; pose.armL = [40, 0]; pose.y = 0.08 * Math.abs(Math.sin((t - tDoor) * 8)); }
        if (t > tF('R04') + 0.4 && t < at('R04:3', 0, 0.1)) { const k = pulse(t, tF('R04') + 0.6, at('R04:3', 0, 0.1), 0.5, 0.5); pose.armL = [70 * k, 14]; pose.armR = [70 * k, 14]; pose.lean = 12 * k; pose.headPitch = 14 * k; }
        if (t >= tPick && t < tPut) { pose.armL = [55, 18]; pose.armR = [55, 18]; }
        if (t > at('R04:4', 0, 0.8)) {           // curled up in the armchair
          const k = ease.io(clamp((t - at('R04:4', 0, 0.8)) / 1.6));
          p = [lerp(p[0], chairSeat[0], k), lerp(0, chairSeat[1] - 0.42, k), lerp(p[2], chairSeat[2], k)]; yaw = lerp(yaw, deg(CHY) + 180 + 180, k);
          pose = { sit: k, lean: -18 * k, headRoll: 16 * k, headPitch: 8 * k, armL: [40 * k, 20], armR: [40 * k, 20] };
          if (k > 0.7) face = 'sleep';
        }
      } else if (t < tShrink + 1.6) {           // asleep in the chair; the clock; she wakes and shrinks
        p = [chairSeat[0], chairSeat[1] - 0.42, chairSeat[2]]; yaw = deg(CHY) + 360; const wake = t > tClock + 0.6;
        const k = ease.io(clamp((t - tShrink) / 1.4)); scale = lerp(1, SMALL, k);
        p = [p[0], lerp(p[1], 0, k), lerp(p[2], p[2] + 1.6, k)];
        pose = { sit: 1 - k, lean: -18 * (1 - k), headRoll: wake ? 4 : 16, headPitch: wake ? -14 : 8, armL: [40, 20], armR: [40, 20] };
        face = wake ? emoFace(t, 'clara', 'person', 'excited') : 'sleep';
      } else if (t < PARLOR_END) {               // the small world
        const t6 = tIn('R06');
        let base = [chairSeat[0], 0, chairSeat[2] + 1.6];
        const k = ease.io(clamp((t - (t6 - 0.4)) / 2.4)); p = [lerp(base[0], NIGHT_C[0], k), 0, lerp(base[2], NIGHT_C[2], k)];
        const st = { speed: (k > 0 && k < 1) ? 1.2 : 0 };
        yaw = k < 1 && k > 0 ? -140 : -50; scale = SMALL;
        if (t > tIn('R08') - 0.2) yaw = -100;
        pose = walkPose(st, t, SMALL, talkNod(t, 'clara'));
        face = emoFace(t, 'clara', 'person', t > tChange ? 'wonder' : 'look');
        if (t > tThrow - 0.8 && t < tThrow + 0.3) { const u = clamp((t - tThrow + 0.8) / 1.0); pose.armR = [u < 0.7 ? -20 + 40 * u : 170 * (u - 0.6) / 0.4, -10]; pose.lean = u < 0.7 ? -6 : 10; }
        if (t > tIn('R08') && t < at('R08:2', 1, 0.1)) { pose.armL = [60, 30]; pose.armR = [60, 30]; }
        if (speaking(t, 'clara') && t > tIn('R08') + 2 && t > at('R08:4', 0, -0.1)) { pose.armL = [150, -10]; pose.armR = [150, -10]; pose.y = 0.05 * Math.abs(Math.sin(t * 10)); face = 'happy'; }
      } else if (t < SWEETS_IN) {                // the snow forest
        const z = snowWalk(t), on = Math.abs(z - BR.z) < BR.L / 2;
        p = [SN + 0.34, on ? W.bridgeY(z) : 0, z]; yaw = t > at('R09:4', 0, -0.6) ? 20 : -8; scale = SMALL;
        const mv = (t > tF('R09') + 0.2 && t < at('R09:4', 0, -0.4)) ? 1 : 0;
        pose = walkPose({ speed: mv * 1.0 }, t, SMALL, { ...talkNod(t, 'clara') }); pose.armL = [22, 30];
        face = emoFace(t, 'clara', 'person', t > at('R09:3', 0) ? 'wonder' : 'happy');
        if (t > at('R09:4', 0, -0.6)) { pose.armR = [95, 6]; pose.armL = [20, 0]; pose.headPitch = 18; pose.headYaw = 0; }
      } else if (t < MORNING) {                  // the sweets
        const t0 = tF('R10') - 0.6, t1 = at('R10:1', 1, 0.3), t2 = at('R10:2', 0, -0.4);
        const z = t < t1 ? lerp(9.4, 7.2, ease.io(clamp((t - t0) / (t1 - t0)))) : lerp(7.2, PLZ[1] + 1.6, ease.io(clamp((t - t1) / (t2 - t1 + 1.6))));
        p = [SW + 0.4 + 2.2 * ease.io(clamp((t - t1) / (t2 - t1 + 1.6))), 0, z - 0.2 * ease.io(clamp((t - t1) / (t2 - t1 + 1.6)))]; yaw = t < t2 + 1.2 ? 180 : 160; scale = SMALL;
        const mv = (t > t0 && t < t1 - 0.4) || (t > t1 && t < t2 + 1.4) ? 1 : 0;
        pose = walkPose({ speed: mv * 1.0 }, t, SMALL, talkNod(t, 'clara'));
        if (t > t2 + 1.4) yaw = -100;
        face = emoFace(t, 'clara', 'person', 'wonder');
        if (speaking(t, 'clara')) { pose.armL = [130, -6]; pose.armR = [130, -6]; pose.sway = 6 * Math.sin(t * 3); }
        if (t > at('R10:4', 0, -0.2)) face = 'calm';
      } else {                                   // morning: in the armchair, waking
        p = [chairSeat[0], chairSeat[1] - 0.42, chairSeat[2]]; yaw = deg(CHY) + 360;
        const wake = t > at('R11:1', 0.7);
        pose = { sit: 1, lean: wake ? -6 : -18, headRoll: wake ? 4 : 16, headPitch: wake ? 4 : 8, headYaw: wake && t > at('R11:2', 0, -0.4) ? 40 : 0, armL: [40, 20], armR: [wake && t > at('R11:2', 0) ? 70 : 40, 20] };
        face = wake ? emoFace(t, 'clara', 'person', 'happy') : 'sleep';
        if (t > at('R11:2', 0) && !speaking(t, 'clara')) face = 'happy';
      }
      show(clara, vis); place(clara, p, yaw, scale); clara.setFace(face, !!speaking(t, 'clara')?.open); clara.pose(pose);
    }
    // ---- the godfather and Fritz (R01-R04)
    {
      const g = godPath(t), vis = t < tF('R04') + 1.6 && t >= tDoor - 0.2;
      show(god, vis);
      if (vis) {
        place(god, g.p, g.yaw);
        const pose = walkPose(g, t, 1.2, talkNod(t, 'godfather'));
        if (speaking(t, 'godfather') && t < tIn('R02')) { pose.armL = [100, 30]; pose.armR = [100, 30]; }
        if (t > tF('R02') && t < at('R02:2', 0)) { pose.armR = [70, -10]; pose.headYaw = 20; }
        if (speaking(t, 'godfather') && t > tIn('R02') && t > at('R02:3', 0)) pose.armR = [60, -6];
        god.setFace(emoFace(t, 'godfather', 'person', 'happy'), !!speaking(t, 'godfather')?.open); god.pose(pose);
      }
      const f = fritzPath(t), fv = t < tF('R04') + 2.2;
      show(fritz, fv);
      if (fv) {
        place(fritz, f.p, f.yaw);
        const pose = walkPose(f, t, 1, talkNod(t, 'fritz'));
        const nutUp = t > tIn('R03') - 0.5 && t < tCrack;
        if (nutUp) { pose.armR = [t > at('R03:1', 0.5) ? 70 : 40, -8]; }
        if (t > tCrack && t < tOut('R03')) { pose.armL = [30, 30]; pose.armR = [30, 30]; pose.headPitch = 16; pose.lean = 6; }
        fritz.setFace(emoFace(t, 'fritz', 'person', t > tCrack && t < tOut('R03') ? 'sad' : 'happy'), !!speaking(t, 'fritz')?.open); fritz.pose(pose);
        nut.visible = nutUp || (t >= tCrack && t < tCrack + 0.5);
        if (nut.visible) { fritz.handPoint(1, _v); const crackP = doll.headPoint(0, 0.3, 0.3); const k = clamp((t - at('R03:1', 0.7)) / 0.6); nut.position.set(lerp(_v.x, crackP.x, k), lerp(_v.y, crackP.y, k), lerp(_v.z, crackP.z, k)); nut.rotation.y = t; nut.scale.setScalar(t > tCrack ? 0.6 : 1); }
      } else nut.visible = false;
    }
    // ---- the nutcracker doll
    {
      let p, yaw, face = 'stiff', pose = {}, vis = true, scale = 0.55;
      const alive = t > tWake + 0.4 && t < PARLOR_END;
      if (t < tLid) { vis = false; p = [ON_BOX[0], -1, ON_BOX[2]]; yaw = 10; }
      else if (t < tPick) {
        const k = ease.back(clamp((t - tRise) / 0.6)); p = [ON_BOX[0], lerp(-0.6, ON_BOX[1], k), ON_BOX[2]]; yaw = 14;
        if (t > at('R03:1', 0, -0.4)) yaw = 40;
        pose = { jawOff: t > tCrack ? ease.io(clamp((t - tCrack) / 0.25)) : 0, armL: [8, 4], armR: [8, 4] };
        if (t > tCrack && t < tCrack + 0.6) pose.headRoll = quiver(t, tCrack, 8, 5, 4);
        if (speaking(t, 'godfather') && t > at('R02:3', 0) && t < at('R02:3', 1)) { const op = Math.sin((t - at('R02:3', 0)) * 9) > 0.3; doll.setFace('stiff', op); }
      } else if (t < tPut + 0.2) {               // carried in Clara's arms
        clara.handPoint(0, _v); const h2 = clara.handPoint(1); p = [(_v.x + h2.x) / 2, (_v.y + h2.y) / 2 - 0.85, (_v.z + h2.z) / 2 + 0.12]; yaw = clara.group.rotation.y * 180 / Math.PI;
        pose = { jawOff: 1 };
      } else if (t < tWake) {                    // lying in the basket
        p = [BASKET_LIE[0], 0.3, BASKET_LIE[2] + 0.3]; yaw = -11; pose = { jawOff: 1, lie: -84 };
      } else if (t < PARLOR_END) {               // awake: stands up out of the basket and goes to Clara
        const kUp = ease.io(clamp((t - tWake) / 0.8)), kGo = ease.io(clamp((t - tWake - 0.9) / 2.2)), t6 = tIn('R06');
        const kNight = ease.io(clamp((t - (t6 - 0.4)) / 2.4));
        const P0 = [BASK[0] - 0.2, 0, BASK[1] + 0.9];
        p = [lerp(lerp(BASKET_LIE[0], P0[0], kGo), NIGHT_D[0], kNight), lerp(lerp(BASKET_LIE[1], 0, kGo), 0, kNight), lerp(lerp(BASKET_LIE[2], P0[2], kGo), NIGHT_D[2], kNight)];
        yaw = kNight > 0 && kNight < 1 ? -150 : 30;
        if (t > tIn('R08') - 0.3) yaw = 70;
        pose = { jawOff: 0, lie: lerp(-84, 0, kUp), ...walkPose({ speed: (kGo > 0 && kGo < 1) || (kNight > 0 && kNight < 1) ? 1 : 0 }, t, 0.6, talkNod(t, 'doll')) };
        face = emoFace(t, 'doll', 'person', 'look');
        if (t > at('R06:3', 0, -0.2) && t < at('R06:3', 1, 0.6)) { pose.armR = [150, -6]; pose.headYaw = -30; }
        vis = t < tChange;
      } else if (t >= MORNING) { p = [BASKET_LIE[0], 0.3, BASKET_LIE[2] + 0.3]; yaw = -11; pose = { jawOff: 1, lie: -70 }; }
      else { vis = false; p = [0, -5, 0]; yaw = 0; }
      show(doll, vis);
      if (vis) { place(doll, p, yaw, scale); if (!(speaking(t, 'godfather') && t > at('R02:3', 0) && t < at('R02:3', 1))) doll.setFace(alive ? face : 'stiff', !!speaking(t, 'doll')?.open); doll.pose(pose); doll.kerchief.visible = t > tTie; }
    }
    // ---- the toy soldiers: at the tree's foot; at "나란히!" they march into a line facing the mice
    soldiers.forEach((s, i) => {
      const vis = t < PARLOR_END || t >= MORNING;
      show(s, vis); if (!vis) return;
      const k = ease.io(clamp((t - tMarch - i * 0.25) / 1.6)), home = SOLD_HOME[i], line = SOLD_LINE[i];
      const back = ease.io(clamp((t - tHome) / 2.0));
      const p = [lerp(lerp(home[0], line[0], k), home[0], back), 0, lerp(lerp(home[2], line[2], k), home[2], back)];
      const mv = (k > 0.02 && k < 0.98) || (back > 0.02 && back < 0.98) ? 1 : 0;
      place(s, p, k > 0.98 && back < 0.02 ? 168 : mv ? (back > 0 ? -60 : 120) : 20, 0.3);
      s.setFace(t > tWake && t < PARLOR_END ? 'look' : 'stiff'); s.pose(t > tWake && t < PARLOR_END ? walkPose({ speed: mv }, t + i * 0.3, 0.3, { armR: [k > 0.98 && back < 0.02 ? 30 : 0, 0] }) : {});
    });
    // ---- the mouse king and his mice
    {
      const out = t > tKing - 0.8 && t < tHome + 0.6;
      show(king, out);
      if (out) {
        const kOut = ease.io(clamp((t - tKing + 0.8) / 1.4)), flee = ease.in(clamp((t - tFlee) / 1.3));
        const p0 = [HOLE[0], 0, HOLE[2] - 0.5], p = [lerp(lerp(p0[0], KING_AT[0], kOut), HOLE[0], flee), 0, lerp(lerp(p0[2], KING_AT[2], kOut), HOLE[2] - 0.6, flee)];
        place(king, p, flee > 0 ? 180 : 10, 0.95);
        const startled = t > tLand && t < tFlee + 2;
        king.setFace(startled ? (flee > 0 ? 'run' : 'startled') : emoFace(t, 'king', 'mouse', t > at('R06:2', 1) ? 'curious' : 'happy'), !!speaking(t, 'king')?.open);
        king.pose(flee > 0 ? { lean: 20, step: Math.sin(t * 20), armL: [50, 0], armR: [-50, 0], tailUp: 20 } : startled ? { ear: 16, tailUp: 30, lean: -6, armL: [40, -20], armR: [40, -20], headPitch: -14, y: 0.1 * pulse(t, tLand, tLand + 0.4, 0.1, 0.2) }
          : speaking(t, 'king') ? { armL: [120, -6], armR: [120, -6], headPitch: -10, y: 0.03 * Math.abs(Math.sin(t * 9)), tail: 12 * Math.sin(t * 4) } : { headPitch: -6, tail: 8 * Math.sin(t * 2), headYaw: 10 * Math.sin(t * 0.7) });
        king.tail.visible = true; king.tailFlat.visible = false;
      }
      mice.forEach((m, i) => {
        const o = t > tKing + 0.4 + i * 0.3 && t < tHome + 0.4 + i * 0.2;
        show(m, o); m.tailFlat.visible = false; if (!o) return;
        const kOut = ease.io(clamp((t - tKing - 0.4 - i * 0.3) / 1.3)), flee = ease.in(clamp((t - tFlee - 0.2 - i * 0.15) / 1.1));
        const a = [HOLE[0], 0, HOLE[2] - 0.5], b = MICE_AT[i], p = [lerp(lerp(a[0], b[0], kOut), HOLE[0], flee), 0, lerp(lerp(a[2], b[2], kOut), HOLE[2] - 0.6, flee)];
        place(m, p, flee > 0 ? 180 : 15 - i * 12, 0.62);
        const startled = t > tLand && flee === 0;
        m.setFace(flee > 0 ? 'run' : startled ? 'startled' : 'happy');
        m.pose(flee > 0 ? { lean: 20, step: Math.sin(t * 22 + i), armL: [50, 0], armR: [-50, 0], tailUp: 22 } : startled ? { ear: 16, tailUp: 30, lean: -6, armL: [40, -20], armR: [40, -20] } : { headPitch: -6, tail: 8 * Math.sin(t * 2 + i), headYaw: 14 * Math.sin(t * 0.9 + i), y: 0.02 * Math.abs(Math.sin(t * 4 + i)) });
      });
    }
    // ---- Clara's slipper: thrown in an arc onto the rug, "톡"
    {
      const vis = t > tThrow - 0.05 && t < PARLOR_END;
      slipper.visible = vis;
      if (vis) {
        clara.handPoint(1, _v);
        const u = clamp((t - tThrow) / (tLand - tThrow)), from = [_v.x, _v.y, _v.z];
        slipper.position.set(lerp(from[0], SLIP_LAND[0], u), lerp(from[1], SLIP_LAND[1], u) + 1.2 * 4 * u * (1 - u), lerp(from[2], SLIP_LAND[2], u));
        slipper.rotation.set(u < 1 ? u * 7 : 0, 0.6, 0); slipper.position.y += u >= 1 ? 0.05 * Math.abs(quiver(t, tLand, 1, 4, 6)) : 0;
      }
    }
    // ---- the prince (from R08) and the fairy (R10)
    {
      const vis = t >= tChange && t < MORNING;
      show(prince, vis);
      if (vis) {
        let p, yaw, pose = {}, face = emoFace(t, 'prince', 'person', 'happy');
        if (t < PARLOR_END) { p = NIGHT_D; yaw = 60; pose = talkNod(t, 'prince'); const pop = pulse(t, tChange, tChange + 0.5, 0.1, 0.3); pose.y = 0.12 * pop; if (speaking(t, 'prince')) pose.armR = [60, -10]; }
        else if (t < SWEETS_IN) { const z = snowWalk(t), on = Math.abs(z - BR.z) < BR.L / 2; p = [SN - 0.34, on ? W.bridgeY(z) : 0, z]; yaw = 8; const mv = (t > tF('R09') + 0.2 && t < at('R09:4', 0, -0.4)) ? 1 : 0; pose = walkPose({ speed: mv * 1.0 }, t, 0.5, { ...talkNod(t, 'prince') }); pose.armR = [22, 30]; if (speaking(t, 'prince')) { yaw = 30; pose.headYaw = 20; } if (t > at('R09:4', 0, -0.6)) yaw = 40; }
        else { const t0 = tF('R10') - 0.6, t1 = at('R10:1', 1, 0.3), t2 = at('R10:2', 0, -0.4); const z = t < t1 ? lerp(9.4, 7.2, ease.io(clamp((t - t0) / (t1 - t0)))) : lerp(7.2, PLZ[1] + 1.6, ease.io(clamp((t - t1) / (t2 - t1 + 1.6))));
          p = [SW - 0.4 + 2.4 * ease.io(clamp((t - t1) / (t2 - t1 + 1.6))), 0, z + 1.0 * ease.io(clamp((t - t1) / (t2 - t1 + 1.6)))]; yaw = speaking(t, 'prince') ? 140 : 180; const mv = (t > t0 && t < t1 - 0.4) || (t > t1 && t < t2 + 1.4) ? 1 : 0; pose = walkPose({ speed: mv }, t, 0.5, talkNod(t, 'prince')); if (speaking(t, 'prince')) pose.armR = [110, 6]; if (t > t2 + 1.4) yaw = -110; }
        place(prince, p, yaw, 0.52); prince.setFace(face, !!speaking(t, 'prince')?.open); prince.pose(pose);
      }
      const fv = t > SWEETS_IN + 1.0 && t < MORNING;
      show(fairy, fv);
      if (fv) {
        const dance = t > at('R10:2', 0, 0.8) && t < at('R10:4', 0.6), spin = dance ? (t - at('R10:2', 0, 0.8)) * 2.2 : 0;
        place(fairy, [PLZ[0], 0.0 + 0.06 * Math.abs(Math.sin(t * 3)) * (dance ? 1 : 0), PLZ[1]], deg(spin) % 360, 0.55);
        fairy.setFace(emoFace(t, 'fairy', 'person', 'happy'), !!speaking(t, 'fairy')?.open);
        fairy.pose({ armL: [dance ? 160 : 60, dance ? -20 : 30], armR: [dance ? 160 : 100, dance ? -20 : 0], wing: 14 * Math.sin(t * 9), y: dance ? 0.05 * Math.abs(Math.sin(t * 4)) : 0, step: dance ? 0.3 * Math.sin(t * 4) : 0, ...talkNod(t, 'fairy') });
      }
    }
    // ---- the snowflakes: on the rails, then they lift and drift; one comes down onto Clara's hand
    {
      const tUp = at('R09:3', 0, 0.8);
      W.flakes.forEach((f, i) => {
        const vis = t > tIn('R09') + 2.6 && t < SWEETS_IN; f.visible = vis; if (!vis) return;
        const side = i % 2 ? 1 : -1, zz = BR.z - BR.L / 2 + (i + 0.5) / W.flakes.length * BR.L, rest = [BR.x + side * (BR.W / 2), W.bridgeY(zz) + 0.62, zz];
        if (i === 4) {            // the one that lands on her hand
          clara.handPoint(1, _v); const u = clamp((t - tUp) / 3.6), up = Math.sin(Math.PI * Math.min(1, u * 1.1));
          f.position.set(lerp(rest[0], _v.x, ease.io(u)), lerp(rest[1], _v.y + 0.08, ease.io(u)) + 0.7 * up, lerp(rest[2], _v.z, ease.io(u)));
          f.rotation.set(-Math.PI / 2 * ease.io(u), t * 0.6, 0);
        } else {
          const u = Math.max(0, t - tUp - i * 0.12), lift = Math.min(1.8, u * 0.45);
          f.position.set(rest[0] + 0.3 * Math.sin(u * 1.3 + i) * Math.min(1, u), rest[1] + lift + 0.08 * Math.sin(u * 2 + i), rest[2] + 0.2 * Math.cos(u + i) * Math.min(1, u));
          f.rotation.set(0, t * 0.8 + i, 0.3 * Math.sin(t + i));
        }
      });
    }
    // ---- the flowers: bloom when the fairy dances, dance, then the petals fold one by one (the last one slowly)
    if (W.flowers) {
      const tBloom = at('R10:2', 0, 0.4), tDance = at('R10:3', 0, -0.4), tFold = at('R10:4', 0, 0.2), tLast = at('R10:4', 1, -0.6);
      W.flowers.forEach((fl, i) => {
        const vis = t > tIn('R10') + 2.2 && t < MORNING; fl.head.visible = vis; if (!vis) return;
        const open = ease.back(clamp((t - tBloom - i * 0.18) / 0.9));
        const danceK = clamp((t - tDance) / 1.0) * (1 - clamp((t - tFold) / 1.0));
        fl.head.rotation.set(0.12 * danceK * Math.sin(t * 3 + i), (t - tDance) * 1.6 * danceK + i, 0.12 * danceK * Math.cos(t * 3 + i));
        fl.head.position.y = 0.94 * fl.stem.p + 0.04 * danceK * Math.abs(Math.sin(t * 3 + i));
        fl.petals.forEach((pt, k) => {
          const idx = i * 7 + k, n = W.flowers.length * 7, tk = tFold + (tLast - tFold) * (idx / (n - 1)), last = idx === n - 1;
          const fold = ease.io(clamp((t - tk) / (last ? 1.6 : 0.4)));
          pt.rotation.x = rad(lerp(8, 74, open) * (1 - fold) + 6 * fold);
        });
      });
    }
  };

  // ---- the lens: one continuous path; a cut at each new place -----------------------------------------------------------
  const head = (A, dy = 0) => { const v = A.headPoint(0, 0.4, 0.1); return [v.x, v.y + dy, v.z]; };
  const at3 = (fn) => (t) => { update(t, 0); return fn(t); };
  const mid = (a, b, k = 0.5) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  // where people stand at a moment (posed by update at that time, so the shot is computed from the rig itself)
  const spotAt = (t, A, dy = 0) => { update(t, 0); return head(A, dy); };
  const shots = [];
  const shot = (o) => shots.push({ band: 0.4, ...o });
  // R01
  shot({ name: 'wide: the parlor on Christmas Eve', t: 0, move: 0, at: [-0.6, 2.4, -1.2], yaw: 16, pitch: 30, dist: 38, band: 0.5, drift: { dist: -0.35, yaw: -0.1 } });
  shot({ name: 'the tree and the party', t: at('R01:1', 0.45), move: 3.0, at: [-4.2, 2.4, -1.8], yaw: 20, pitch: 22, dist: 20, band: 0.5, drift: { dist: -0.12, yaw: 0.2 } });
  shot({ name: 'Clara: he is here!', t: at('R01:2', 0, -0.8), move: 1.6, at: spotAt(at('R01:2', 0.5), clara, -0.6), yaw: 12, pitch: 14, dist: 9.5, band: 0.5, drift: { dist: -0.05, yaw: -0.3 } });
  shot({ name: 'the godfather at the door', t: at('R01:3', 0, -0.9), move: 1.6, at: spotAt(at('R01:3', 0.5), god, -0.8), yaw: 48, pitch: 14, dist: 11, band: 0.5, drift: { dist: -0.05, yaw: 0.2 } });
  // R02
  shot({ name: 'the gift', t: tIn('R02') + 0.2, move: 2.2, at: [-0.2, 1.6, 2.6], yaw: 14, pitch: 18, dist: 13.5, band: 0.5, drift: { dist: -0.06, yaw: 0.2 } });
  shot({ name: 'the lid opens', t: at('R02:2', 0, -0.6), move: 1.4, at: [GIFT[0], 1.3, GIFT[1] - 0.2], yaw: 6, pitch: 20, dist: 7.5, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'a nutcracker', t: at('R02:3', 0, -0.4), move: 1.4, at: mid(spotAt(at('R02:3', 0.5), god, -0.4), [GIFT[0], 1.5, GIFT[1]], 0.5), yaw: 4, pitch: 12, dist: 11.5, band: 0.5, drift: { dist: -0.04, yaw: -0.2 } });
  shot({ name: 'Clara: sit by me?', t: at('R02:4', 0, -0.6), move: 1.4, at: mid(spotAt(at('R02:4', 0.5), clara, -0.5), [GIFT[0], 1.4, GIFT[1]], 0.45), yaw: -16, pitch: 12, dist: 7.5, band: 0.5, drift: { dist: -0.04, yaw: -0.2 } });
  // R03
  shot({ name: 'Fritz and the big walnut', t: tIn('R03') + 0.1, move: 1.8, at: mid(spotAt(at('R03:1', 0.5), fritz, -0.5), [GIFT[0], 1.4, GIFT[1]], 0.5), yaw: -22, pitch: 13, dist: 7.6, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'crack: the jaw', t: tCrack - 0.6, move: 0.9, at: [GIFT[0], 1.45, GIFT[1] - 0.5], yaw: 8, pitch: 10, dist: 4.6, band: 0.5, drift: { dist: -0.02, yaw: 0.2 } });
  shot({ name: 'Clara: oh, his jaw!', t: at('R03:2', 0, -0.5), move: 1.4, at: mid(spotAt(at('R03:2', 0.5), clara, -0.5), [GIFT[0], 1.4, GIFT[1]], 0.5), yaw: 12, pitch: 12, dist: 7.2, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'Fritz: sorry', t: at('R03:3', 0, -0.5), move: 1.4, at: mid(spotAt(at('R03:3', 0.5), fritz, -0.4), [GIFT[0], 1.4, GIFT[1]], 0.35), yaw: -26, pitch: 12, dist: 6.8, band: 0.5, drift: { dist: -0.04, yaw: -0.2 } });
  // R04
  shot({ name: 'hold still', t: tIn('R04') + 0.1, move: 1.8, at: mid(spotAt(at('R04:1', 0.5), clara, -0.5), [GIFT[0], 1.4, GIFT[1]], 0.5), yaw: 10, pitch: 13, dist: 6.4, band: 0.5, drift: { dist: -0.03, yaw: 0.25 } });
  shot({ name: 'the blue handkerchief', t: at('R04:2', 0, 0.2), move: 1.4, at: [GIFT[0] + 0.3, 1.5, GIFT[1] - 0.2], yaw: -38, pitch: 12, dist: 5.6, band: 0.5, drift: { dist: -0.02, yaw: 0.2 } });
  shot({ name: 'rest by me', t: at('R04:3', 0, -0.4), move: 1.8, at: (t) => { const c = clara.headPoint(0, 0.4, 0.1); return [c.x, c.y - 0.5, c.z]; }, yaw: 10, pitch: 16, dist: 9.5, band: 0.5, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'basket and armchair', t: at('R04:4', 0, -0.2), move: 2.2, at: mid([BASK[0], 0.6, BASK[1]], [CH[0], 1.2, CH[1]], 0.5), yaw: -8, pitch: 18, dist: 11.5, band: 0.5, drift: { dist: -0.1, yaw: -0.15 } });
  // R05
  shot({ name: 'midnight: the clock', t: tIn('R05') + 0.6, move: 3.0, at: [W.clock[0], 3.4, W.clock[1] + 0.4], yaw: 10, pitch: 8, dist: 9.0, band: 0.5, drift: { dist: -0.08, yaw: 0.1 } });
  shot({ name: 'the tree grows', t: at('R05:2', 0, -1.2), move: 1.8, at: [0.6, 3.3, -0.2], yaw: 20, pitch: 4, dist: 21, band: 0.7, focus: (t) => head(clara), drift: { dist: -0.1, yaw: 0.2, at: [0, 0.15, 0] } });
  shot({ name: 'the doll: it is me', t: at('R05:3', 0, -1.4), move: 1.6, at: mid([BASK[0], 0.7, BASK[1] + 0.6], [CH[0] - 0.4, 0.6, CH[1] + 1.6], 0.5), yaw: 8, pitch: 10, dist: 7.4, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } });
  // R06
  shot({ name: 'the mouse hole', t: tIn('R06') + 0.2, move: 2.4, at: [HOLE[0] + 0.4, 0.7, HOLE[2] + 1.6], yaw: 14, pitch: 8, dist: 6.5, band: 0.5, drift: { dist: -0.06, yaw: 0.2 } });
  shot({ name: 'the mouse king', t: at('R06:2', 0, -0.5), move: 1.3, at: [KING_AT[0], 0.75, KING_AT[2]], yaw: 6, pitch: 8, dist: 4.4, band: 0.5, drift: { dist: -0.03, yaw: 0.25 } });
  shot({ name: 'soldiers, line up!', t: at('R06:3', 0, -1.3), move: 1.1, at: [-2.2, 0.6, -1.9], yaw: 20, pitch: 12, dist: 8.6, band: 0.55, focus: (t) => head(doll, -0.2), drift: { dist: -0.05, yaw: 0.25 } });
  // R07
  shot({ name: 'Clara: I will help', t: tIn('R07') + 0.1, move: 1.6, at: (t) => head(clara, -0.25), yaw: 26, pitch: 8, dist: 4.6, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } });
  shot({ name: 'the slipper flies', t: tThrow - 0.6, move: 1.4, at: mid([NIGHT_C[0], 0.6, NIGHT_C[2]], [KING_AT[0], 0.5, KING_AT[2]], 0.55), yaw: 24, pitch: 16, dist: 11, band: 0.6, drift: { dist: -0.06, yaw: 0.2 } });
  shot({ name: 'the king: home!', t: at('R07:3', 0, -0.4), move: 1.0, at: [KING_AT[0], 0.75, KING_AT[2]], yaw: -4, pitch: 9, dist: 5.0, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } });
  shot({ name: 'into the hole', t: at('R07:4', 0, -0.2), move: 1.4, at: [HOLE[0] + 0.2, 0.6, HOLE[2] + 1.4], yaw: 10, pitch: 10, dist: 6.4, band: 0.55, drift: { dist: -0.05, yaw: 0.2 } });
  // R08
  shot({ name: 'thank you, Clara', t: tIn('R08') + 0.2, move: 1.8, at: mid([NIGHT_D[0], 0.7, NIGHT_D[2]], [NIGHT_C[0], 0.7, NIGHT_C[2]]), yaw: 8, pitch: 8, dist: 4.4, band: 0.55, drift: { dist: -0.03, yaw: 0.2 } });
  shot({ name: 'the prince', t: at('R08:2', 0, -0.4), move: 1.2, at: mid([NIGHT_D[0], 0.75, NIGHT_D[2]], [NIGHT_C[0], 0.7, NIGHT_C[2]], 0.45), yaw: 14, pitch: 8, dist: 4.8, band: 0.5, drift: { dist: -0.02, yaw: -0.2 } });
  shot({ name: 'shall we go?', t: at('R08:3', 0, -0.4), move: 1.4, at: mid([NIGHT_D[0], 0.7, NIGHT_D[2]], [NIGHT_C[0], 0.7, NIGHT_C[2]]), yaw: 2, pitch: 8, dist: 4.2, band: 0.55, drift: { dist: -0.03, yaw: 0.2 } });
  shot({ name: 'yes!', t: at('R08:4', 0, -0.5), move: 1.0, at: [NIGHT_C[0], 0.7, NIGHT_C[2]], yaw: -24, pitch: 8, dist: 3.4, band: 0.5, drift: { dist: -0.02, yaw: 0.2 } });
  // R09
  shot({ name: 'wide: the snow forest rises', t: tIn('R09') + 0.6, move: 0, at: [SN, 1.6, 1.0], yaw: 0, pitch: 26, dist: 26, band: 0.55, drift: { dist: -0.3, yaw: 0.15 } });
  shot({ name: 'the white path', t: tF('R09') + 0.4, move: 2.4, at: (t) => [SN, 0.8, snowWalk(t) + 0.4], yaw: -10, pitch: 16, dist: 9.5, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'take my hand', t: at('R09:2', 0, -0.5), move: 1.4, at: (t) => [SN, 0.7 + W.bridgeY(snowWalk(t)), snowWalk(t)], yaw: 0, pitch: 14, dist: 5.2, band: 0.5, drift: { dist: -0.03, yaw: 0.2 } });
  shot({ name: 'over the bridge', t: at('R09:2', 1, 0.2), move: 1.8, at: (t) => [SN, 0.8 + W.bridgeY(snowWalk(t)), snowWalk(t)], yaw: 64, pitch: 12, dist: 7.6, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'the snowflakes lift', t: at('R09:3', 0, -0.2), move: 1.6, at: [SN, 1.6, BR.z], yaw: 30, pitch: 6, dist: 7.0, band: 0.6, drift: { dist: -0.05, yaw: 0.2 } });
  shot({ name: 'one on her hand', t: at('R09:4', 0, -0.8), move: 1.4, at: (t) => head(clara, -0.2), yaw: -28, pitch: 8, dist: 3.4, band: 0.5, drift: { dist: -0.02, yaw: 0.2 } });
  // R10
  shot({ name: 'wide: the kingdom of sweets', t: tIn('R10') + 0.6, move: 0, at: [SW, 1.4, 0.4], yaw: 0, pitch: 24, dist: 24, band: 0.55, drift: { dist: -0.3, yaw: -0.15 } });
  shot({ name: 'the gate', t: tF('R10') - 2.2, move: 1.8, at: [SW, 1.0, 8.2], yaw: -14, pitch: 8, dist: 8.8, band: 0.55, drift: { dist: -0.04, yaw: 0.2 } });
  shot({ name: 'the fairy', t: at('R10:2', 0, -1.7), move: 1.4, at: [PLZ[0] + 0.4, 0.85, PLZ[1] + 0.3], yaw: 20, pitch: 18, dist: 6.0, focus: [PLZ[0], 0.9, PLZ[1]], band: 0.5, drift: { dist: -0.03, yaw: 0.25 } });
  shot({ name: 'the flowers dance', t: at('R10:3', 0, -0.5), move: 1.8, at: [PLZ[0] + 1.0, 0.9, PLZ[1] + 0.6], yaw: 30, pitch: 26, dist: 8.0, band: 0.6, drift: { dist: -0.05, yaw: 0.3 } });
  shot({ name: 'the last petal', t: at('R10:4', 0, -0.2), move: 2.0, at: [PLZ[0] + 1.6, 1.1, PLZ[1] + 0.6], yaw: 55, pitch: 24, dist: 5.4, band: 0.55, drift: { dist: -0.06, yaw: 0.1 } });
  // R11
  shot({ name: 'morning in the parlor', t: tIn('R11') + 0.6, move: 0, at: [2.0, 2.2, 0.0], yaw: 8, pitch: 24, dist: 26, band: 0.55, drift: { dist: -0.25, yaw: -0.1 } });
  shot({ name: 'Clara wakes', t: tF('R11') + 0.6, move: 2.6, at: mid([BASK[0], 0.9, BASK[1]], [chairSeat[0], 2.0, chairSeat[2]], 0.6), yaw: -2, pitch: 14, dist: 10, band: 0.55, drift: { dist: -0.06, yaw: 0.15 } });
  shot({ name: 'good morning, nutcracker', t: at('R11:2', 0, -0.6), move: 1.8, at: mid([BASK[0], 0.8, BASK[1]], [chairSeat[0], 2.0, chairSeat[2]], 0.5), yaw: -12, pitch: 14, dist: 8.2, band: 0.55, drift: { dist: -0.05, yaw: 0.15 } });
  shot({ name: 'wide: the end', t: END - 3.4, move: 3.0, at: [-0.6, 2.4, -1.2], yaw: 14, pitch: 28, dist: 30, band: 0.55, drift: { dist: 0.3, yaw: -0.1 } });
  const cuts = [tIn('R09') + 0.6, tIn('R10') + 0.6, tIn('R11') + 0.6];
  const base = { band: 0.45, ramp: 0.3, blur: 14, exposure: 0.84, near: 0.6 };

  // ---- the sound ------------------------------------------------------------------------------------------------------
  D.loop('music.home', 0.4, tIn('R05') - 0.2, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.0 });
  D.loop('music.wolf', tIn('R06') + 0.2, tIn('R08') + 0.4, { gain_db: -9, fadeIn: 1.6, fadeOut: 1.6 });
  D.loop('music.build', tIn('R09') + 0.6, MORNING - 0.2, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.0 });
  D.loop('music.home', MORNING + 0.6, END - 0.6, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.25, 4); flaps(tIn('R09') + 0.1, 3, 'paper.fold_down'); flaps(tIn('R09') + 1.2, 3); flaps(tIn('R10') + 0.1, 3, 'paper.fold_down'); flaps(tIn('R10') + 1.2, 3); flaps(tIn('R11') + 0.1, 3, 'paper.fold_down'); flaps(tIn('R11') + 1.0, 3);
  D.sound('paper.pat', tLid, { gain_db: 0 }); D.sound('wc.boing', tRise, { gain_db: -6 });
  D.sound('wolf.flop', tCrack - 0.05, { gain_db: -2 });
  D.sound('sm.paper_rustle', tTie - 0.6, { gain_db: -3 });
  D.sound('paper.pat', tLand, { gain_db: 2 });
  D.sound('sm.scurry', tFlee + 0.1, { gain_db: -2 }); D.sound('sm.scurry', tFlee + 1.0, { gain_db: -4 });
  D.sound('ui.pop', tChange, { gain_db: -2 });

  const _h = new THREE.Vector3();
  const who = { clara, fritz, godfather: god, doll, prince, fairy, king };
  const speakerPoint = (w) => {
    const A = who[w]; if (!A) return [[0, 0, 0]];
    if (A === king) return [[0, 0.28, 0.2], [-0.17, 0.3, 0.2], [0.17, 0.3, 0.2], [0, 0.14, 0.45]].map((p) => { const v = king.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
    return [[0, 0.4, 0.14], [-0.25, 0.45, 0.14], [0.25, 0.45, 0.14], [0, 0.2, 0.16]].map((p) => { const v = A.headPoint(p[0], p[1], p[2], _h); return [v.x, v.y, v.z]; });
  };
  return { update, shots, cuts, base, speakerPoint, who };
}
