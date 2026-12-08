// cast / rig: the skeleton every standing character shares (a person, a standing animal) and how it moves. Paper moves
// by turning about pins and creases: every joint is a pivot, nothing stretches or scales.
//   root (scaled to the character's height, placed and turned by the staging)
//     hop      a lift / shift of the whole figure
//       pelvis   at the hip height: the body, the arms, the neck and head, the tail ride on it (lean, twist, roll)
//       leg -> knee -> foot   on the hip joints (they do not lean with the body), posed by two-bone IK from where
//                             each foot stands
// pose(p) is a pure function of its argument. Walking comes from the DISTANCE walked (gait): each foot stays planted
// where it landed while the hip passes over it, then swings to the next footfall; the first and last steps bring the
// feet together, so a walk starts and ends standing. A run adds a flight between the footfalls.
import * as THREE from 'three';
import { pivot, rad, deg, clamp, lerp, smooth } from './paper.js';

/**
 * Where the feet and the hip are after `s` of a way `D` long (same units as L, the leg's length).
 * step = the distance between footfalls, rho = the share of a step a foot stays planted (1 = a walk, < 1 = a run with
 * flight), lift = the swing foot's height, fly = the flight's height. -> { feet: [{ z, y, pitch }, ...] (z ahead of
 * the hip), hip (its height above the ankles), q (-1..1: how far foot 1 is ahead of foot 0), env (0 at a stand) }
 */
export function gaitAt(s, D, { L, step, rho = 1, lift = 0.14, fly = 0 }) {
  const n = Math.max(1, Math.round(D / step)), R = D / n, h = rho / 2, BIG = 1e9;
  s = clamp(s, 0, D);
  const plants = (j) => {                                   // foot 0 lands on the even footfalls, foot 1 on the odd ones
    const P = [{ pos: 0, a: -BIG, b: j ? 0 : h * R }];
    for (let k = j ? 1 : 2; k < n; k += 2) P.push({ pos: k * R, a: (k - h) * R, b: (k + h) * R });
    P.push(n % 2 === j ? { pos: n * R, a: (n - h) * R, b: BIG } : { pos: n * R, a: n * R, b: BIG });
    return P;
  };
  const footAt = (P) => {
    for (let i = 0; i < P.length; i++) {
      const A = P[i]; if (s > A.b) continue;
      if (s >= A.a) return { pos: A.pos, y: 0, pitch: 0, on: A };
      const B = P[i - 1], w = (s - B.b) / (A.a - B.b), e = lerp(w, smooth(w), 0.55), far = (A.pos - B.pos) / R;
      return { pos: lerp(B.pos, A.pos, e), y: lift * L * Math.min(1, far / 1.2) * Math.sin(Math.PI * w) ** 0.85, pitch: (w < 0.5 ? 26 : 16) * Math.sin(2 * Math.PI * w) * Math.min(1, far), from: B, to: A };
    }
    return { pos: D, y: 0, pitch: 0, on: P[P.length - 1] };
  };
  const F = [footAt(plants(0)), footAt(plants(1))], over = (pos, at) => Math.sqrt(Math.max(L * L * 0.2, L * L - (pos - at) ** 2));
  let hip;
  const on = F.filter((f) => f.on);
  if (on.length) hip = Math.min(...on.map((f) => over(f.pos, s)));
  else {                                                    // in flight: an arc from the push-off to the landing
    const off = F[0].from.b > F[1].from.b ? F[0].from : F[1].from, land = F[0].to.a < F[1].to.a ? F[0].to : F[1].to;
    const v = clamp((s - off.b) / Math.max(1e-6, land.a - off.b));
    hip = lerp(over(off.pos, off.b), over(land.pos, land.a), v) + 4 * fly * L * v * (1 - v);
  }
  return { feet: F.map((f) => ({ z: f.pos - s, y: f.y, pitch: f.pitch })), hip, q: clamp((F[1].pos - F[0].pos) / R, -1, 1), env: smooth(Math.min(s, D - s) / (0.6 * R)), R };
}

/**
 * makeRig(name, M): M in the model's own units (it stands about 2 tall; M.scale brings it to its height on stage):
 *   thigh, shin, foot (the ankle's height)   hipX            the legs
 *   shoulderX, shoulderY, shoulderZ, upper, fore             the arms (upper arm, forearm to the middle of the hand)
 *   neckY, neckZ                                             where the head turns
 *   tail: [x, y, z] | null                                   where a tail is pinned (on the pelvis)
 *   armOut (deg, the arms' rest angle away from the body), raiseOut (deg more when an arm is raised past the
 *   shoulder: a big head is in the way), step / runStep (x the leg's length), stepLift (x the leg: how high a walking
 *   foot comes up), footRoll (0..1: how much the foot rolls heel to toe in a step), kneeMax (deg), runAt (footfalls a
 *   second past which a walk becomes a run), runLift (x the leg: how high a running foot comes up), runLean (deg), sitThigh / sitKnee
 *   (deg: how the legs fold on a seat; a skirt keeps the knees low), maxThigh (deg: how far a thigh comes forward
 *   in a step or a jump; a skirt's limit), legTuck (0..1: how far the knees come up in a jump), carryYaw (deg: things in a hand hang
 *   turned out, never edge-on), stoop (deg of lean at rest), seatR (half the thigh's thickness: what it sits on),
 *   neckBend (deg: how far the head tips on the neck to stay level when the body leans), reclineLean (deg),
 *   leanAt (the height the body leans about; default the hips. A floor-length skirt leans about its hem)
 */
export function makeRig(name, M) {
  const g = new THREE.Group(); g.name = name; g.scale.setScalar(M.scale);
  const L = M.thigh + M.shin, hipY = M.foot + L;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), pelvis = pivot(hop, 0, hipY, 0, `${name} pelvis`);
  const neck = pivot(pelvis, 0, M.neckY - hipY, M.neckZ ?? 0, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const side = (i) => (i ? 1 : -1), nm = (i) => (i ? 'R' : 'L');
  const arms = [0, 1].map((i) => pivot(pelvis, side(i) * M.shoulderX, M.shoulderY - hipY, M.shoulderZ ?? 0, `${name} arm ${nm(i)}`));
  const elbows = arms.map((a, i) => pivot(a, 0, -M.upper, 0, `${name} elbow ${nm(i)}`));
  const hands = elbows.map((e, i) => pivot(pivot(e, 0, -M.fore, 0, `${name} wrist ${nm(i)}`), 0, 0, 0, `${name} hand ${nm(i)}`));
  const legs = [0, 1].map((i) => pivot(hop, side(i) * M.hipX, hipY, 0, `${name} leg ${nm(i)}`));
  const knees = legs.map((l, i) => pivot(l, 0, -M.thigh, 0, `${name} knee ${nm(i)}`));
  const feet = knees.map((k, i) => pivot(k, 0, -M.shin, 0, `${name} foot ${nm(i)}`));
  const tail = M.tail ? pivot(pelvis, M.tail[0], M.tail[1] - hipY, M.tail[2], `${name} tail`) : null;
  const armOut = M.armOut ?? 10, raiseOut = M.raiseOut ?? 0, _q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), _c = new THREE.Vector3(), _v = new THREE.Vector3();
  const stepLen = (M.step ?? 0.95) * L, runLen = (M.runStep ?? 2.0) * L, kneeMax = rad(M.kneeMax ?? 98);

  /** Two-bone IK: the ankle at (dz ahead, dy below) of the hip joint -> [thigh forward, knee bend] (rad). */
  const reach = (dz, dy) => {
    const D = clamp(Math.hypot(dz, dy), Math.abs(M.thigh - M.shin) + 1e-3, L - 1e-4);
    const K = Math.PI - Math.acos(clamp((M.thigh ** 2 + M.shin ** 2 - D * D) / (2 * M.thigh * M.shin), -1, 1));
    return [Math.atan2(dz, -dy) + Math.acos(clamp((M.thigh ** 2 + D * D - M.shin ** 2) / (2 * M.thigh * D), -1, 1)), K];
  };

  /**
   * pose(p). All angles in degrees.
   *   gait { s, total, T, run, lift }  walking: s of total walked (stage units), T = the seconds the way takes
   *   leap k (0..1 through a jump)   crouch (x the leg)   sneak k (a crouched tiptoe)
   *   recline k / sit k with seat (the height, in stage units, of what is sat on above the figure's origin)
   *   y, dx, dz (stage units)   lean, sway, twist   headYaw, headPitch (+ down), headRoll
   *   armL / armR [swing (+ forward and up), out (away from the body), bend (the elbow), twist]
   *   legs [[thigh forward, knee, foot], [..]] (overrides; legsK 0..1 blends them in)   tail, tailUp
   *   tucked: true (under the covers: the legs and the tail are not shown) | 'tail' (only the tail: it is lain on)
   */
  function pose(p = {}) {
    const sc = M.scale, st = { lean: (M.stoop ?? 0) + (p.lean ?? 0), sway: p.sway ?? 0, twist: p.twist ?? 0, q: 0, env: 0, run: false };
    let hipH = L, T = [{ z: 0, y: 0, pitch: 0 }, { z: 0, y: 0, pitch: 0 }], armSw = [0, 0], armBend = [8, 8];
    if (p.gait && p.gait.total > 0.02) {
      const s = p.gait.s / sc, D = p.gait.total / sc, v = p.gait.total / Math.max(0.05, p.gait.T) / sc;
      const sneak = p.sneak ?? 0, run = sneak < 0.5 && (!!p.gait.run || v / stepLen > (M.runAt ?? 3.3));
      const G = gaitAt(s, D, run ? { L, step: runLen, rho: 0.5, lift: M.runLift ?? 0.3, fly: 0.12 } : { L: L * (1 - 0.1 * sneak), step: stepLen * (1 + 0.25 * sneak), lift: p.gait.lift ?? ((M.stepLift ?? 0.13) + 0.13 * sneak) });
      hipH = G.hip; T = G.feet; st.q = G.q; st.env = G.env; st.run = run;
      st.lean += (run ? M.runLean ?? 12 : 3) * G.env; st.twist -= (run ? 9 : 6) * G.q; st.sway += 0.5 * G.q * G.env;
      const amp = (run ? 38 : 24) * (M.armSwing ?? 1);
      armSw = [amp * G.q, -amp * G.q]; armBend = run ? [78, 78] : [10 + Math.max(0, armSw[0]) * 0.5, 10 + Math.max(0, armSw[1]) * 0.5];
    }
    const leap = p.leap ?? 0, tuck = leap > 0 ? Math.sin(Math.PI * clamp(leap)) ** 0.7 : 0, rec = clamp(p.recline ?? 0), sit = clamp(p.sit ?? 0), down = Math.max(rec, sit);
    if (leap > 0) st.lean += 14 * (1 - 2 * leap) * tuck;
    hipH -= ((p.crouch ?? 0) + 0.14 * (p.sneak ?? 0) + (leap > 0 ? 0.12 * (Math.sin(Math.PI * clamp(leap / 0.25)) + Math.sin(Math.PI * clamp((leap - 0.75) / 0.25))) : 0)) * L;
    if (p.sneak) st.lean += 10 * p.sneak;
    st.lean -= (M.reclineLean ?? 36) * rec;
    const seatY = (p.seat ?? 0) / sc + (M.seatR ?? 0.06), pelY = lerp(M.foot + hipH, seatY, down);
    hop.position.set((p.dx ?? 0) / sc, (p.y ?? 0) / sc, (p.dz ?? 0) / sc);
    pelvis.position.set(0, pelY, 0); pelvis.rotation.set(rad(st.lean), rad(st.twist), rad(st.sway), 'YXZ');
    if (M.leanAt != null && down < 1) {                             // a long skirt: the body tips about its hem, which stays over the feet (not about the hips: the hem would swing back off them)
      _c.set(0, M.leanAt - hipY, 0); _v.copy(_c).applyEuler(pelvis.rotation); pelvis.position.set((_c.x - _v.x) * (1 - down), pelY + (_c.y - _v.y) * (1 - down), (_c.z - _v.z) * (1 - down));
    }
    // the legs
    for (let i = 0; i < 2; i++) {
      let [a, K] = reach(T[i].z, T[i].y + M.foot - (M.foot + hipH)), pitch = rad(T[i].pitch) * (M.footRoll ?? 1);
      if (tuck) { const tk = tuck * (M.legTuck ?? 1); a = lerp(a, rad(i ? 62 : 38), tk); K = lerp(K, rad(i ? 84 : 58), tk); pitch = rad(24) * tk; }
      const maxA = M.maxThigh ?? (p.sneak ? lerp(90, 56, p.sneak) : null);      // under a skirt the knee stays in (and in a crouched tiptoe it stays under the body): the thigh stops there and the shin folds so the foot keeps its height
      if (maxA != null && a > rad(maxA)) {
        const phi = a - K, dy = M.thigh * Math.cos(a) + M.shin * Math.cos(phi), a2 = rad(maxA);
        const p2 = Math.min(a2, (phi < 0 ? -1 : 1) * Math.acos(clamp((dy - M.thigh * Math.cos(a2)) / M.shin, -1, 1)));
        a = a2; K = a2 - p2;
      }
      if (K > kneeMax) K = kneeMax;                                 // a paper knee folds so far and no further (the foot then swings a little lower)
      if (down) { const ta = rad(sit ? (M.sitThigh ?? 86) : 82), tk = rad(sit ? (M.sitKnee ?? 84) : 6); a = lerp(a, ta, down); K = lerp(K, tk, down); pitch = lerp(pitch, sit ? ta - tk : rad(-8), down); }
      if (p.legs && p.legs[i]) { const kL = p.legsK ?? 1; a = lerp(a, rad(p.legs[i][0]), kL); K = lerp(K, rad(p.legs[i][1] ?? 0), kL); pitch = lerp(pitch, rad(p.legs[i][2] ?? 0), kL); }
      legs[i].position.y = pelY; legs[i].rotation.x = -a; knees[i].rotation.x = K; legs[i].visible = p.tucked !== true;
      feet[i].rotation.x = clamp((a - K) * 0.7 * (1 - down) * (1 - tuck) + pitch, -0.42, 0.42);
    }
    // the arms: the gait swings them; an arm the staging poses keeps a little of that swing (a carried thing sways)
    const arm = (i, a) => {
      let sw, out, bend, tw = 0;
      if (a) { sw = a[0] + armSw[i] * 0.22; out = a[1] ?? armOut; bend = a[2] ?? Math.max(8, Math.min(60, a[0] * 0.5)); tw = a[3] ?? 0; }
      else { sw = armSw[i] + (tuck ? 110 * tuck : 0) + (p.sneak ? 58 * p.sneak : 0) + 20 * down; out = armOut + (tuck ? 16 * tuck : 0); bend = armBend[i] + (tuck ? 20 * tuck : 0) + (p.sneak ? 92 * p.sneak : 0) + 30 * down; }
      out = Math.max(out, raiseOut * clamp((sw - 70) / 60));
      arms[i].rotation.set(-rad(sw), side(i) * rad(tw), side(i) * rad(out), 'XZY'); elbows[i].rotation.x = -rad(clamp(bend, 0, 100));
      _q.copy(pelvis.quaternion).multiply(arms[i].quaternion).multiply(elbows[i].quaternion);
      hands[i].quaternion.copy(_q).invert();                                  // a hand's frame hangs plumb: what it carries hangs with it
      if (M.carryYaw) hands[i].quaternion.multiply(_q.setFromAxisAngle(UP, side(i) * rad(M.carryYaw)));
    };
    arm(0, p.armL); arm(1, p.armR);
    // the head stays level while the body leans, as far as the neck bends (lying back, the head goes back with the body)
    const nb = M.neckBend ?? 24, nk = st.lean < 0 ? nb * Math.tanh(-st.lean * 0.92 / nb) : -nb * Math.tanh(st.lean * 0.7 / nb);
    neck.rotation.set(rad(nk), rad((p.headYaw ?? 0) - st.twist * 0.8), -rad(st.sway), 'XYZ');
    head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
    if (tail) tail.visible = !p.tucked;
    if (tail) tail.rotation.set(rad(p.tailUp ?? M.tailUp ?? 0) + rad(st.lean) * 0.5, rad((p.tail ?? 0) - 10 * st.q), 0, 'YXZ');
    return st;
  }
  return { group: g, hop, pelvis, neck, head, arms, elbows, hands, legs, knees, feet, tail, pose, M, L, hipY, stepLen, runLen };
}
