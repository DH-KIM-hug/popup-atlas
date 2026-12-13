// 백설공주 / cam.js: lib/camera.js with one change (pose(t) starts at the last shot fully arrived: same picture, far
// fewer evaluations over a 12-minute film). Everything else is lib/camera.js as it is.
// native tales / camera: a film camera as ONE continuous path. A tale lists shots; each shot is a pose (where the
// camera looks, from which side, how steep, how far) that drifts slowly while it holds, and the camera eases from one
// shot into the next over `move` seconds. The pose at time t is a pure function of t (layered blends of the shots'
// own drifting poses), so there is never a cut the eye cannot follow, a capture at T repeats, and the pose can be
// checked before rendering (continuity()).
import * as THREE from 'three';
import { checkContinuity } from 'papercraft/lib/paper-motion.js';
import { clamp, lerp, ease } from '../../lib/tracks.js';

const val = (v, t) => (typeof v === 'function' ? v(t) : v);
const NUM = ['yaw', 'pitch', 'dist', 'band', 'ramp', 'blur', 'exposure', 'falloff', 'aoRadius', 'near', 'far'];

/**
 * shots: [{ t, move = 1.6, at: [x, y, z] | (t) => [x, y, z], yaw (deg, 0 = from +z), pitch (deg down), dist,
 *           focus: [x, y, z] | fn (default: at), band, ramp, blur (the lens: sharp band, ramp, max blur px@1080),
 *           exposure, falloff, aoRadius, drift: { yaw, pitch, dist, at: [dx, dy, dz] } per second (default: a slow push) }]
 * base.rise (default 0.06): the lens is shifted up by that share of the frame's height, so what a shot looks at sits
 * above the centre: the caption panel covers the bottom sixth of the page, the scene tab the top edge.
 * t = when the camera starts to leave the previous shot; it has arrived at t + move. base: values a shot leaves out.
 * shake(t) -> [dx, dy, dz] is added to the camera and its target (a thump). Returns the harness controller, with
 * .pose(t) and .continuity(duration).
 */
export function filmCamera(shots, { base = {}, shake = null, cuts = [] } = {}) {
  const B = { yaw: 0, pitch: 45, dist: 40, band: 0.3, ramp: 0.3, blur: 16, exposure: 0.82, falloff: 0.12, aoRadius: 1.6, near: 1, far: 26, move: 1.6, rise: 0.06, ...base };
  const S = shots.map((s) => ({ ...B, ...s })).sort((a, b) => a.t - b.t);
  const poseOf = (s, t) => {
    const dt = t - (s.t + s.move), d = s.drift || {}, at = val(s.at, t), fo = s.focus ? val(s.focus, t) : at, da = d.at || [0, 0, 0];
    const o = { at: [at[0] + da[0] * dt, at[1] + da[1] * dt, at[2] + da[2] * dt], focus: fo.slice(0, 3) };
    for (const k of NUM) o[k] = s[k];
    o.yaw += (d.yaw ?? 0) * dt; o.pitch += (d.pitch ?? 0) * dt; o.dist += (d.dist ?? -0.12) * dt;   // every shot breathes: a slow push in
    return o;
  };
  const mix = (a, b, k) => {
    const o = { at: a.at.map((v, i) => lerp(v, b.at[i], k)), focus: a.focus.map((v, i) => lerp(v, b.focus[i], k)) };
    for (const n of NUM) o[n] = lerp(a[n], b[n], k);
    return o;
  };
  const arrive = S.map((s) => s.t + (s.move > 0 ? s.move : 0));
  const pose = (t) => {
    let j = 0;
    for (let i = 1; i < S.length; i++) { if (S[i].t >= t) break; if (arrive[i] <= t) j = i; }
    let p = poseOf(S[j], t);
    for (let i = j + 1; i < S.length; i++) {
      if (t <= S[i].t) break;
      const k = S[i].move > 0 ? ease.io2(clamp((t - S[i].t) / S[i].move)) : 1;
      p = k >= 1 ? poseOf(S[i], t) : mix(p, poseOf(S[i], t), k);
    }
    return p;
  };
  const place = (p) => {
    const yaw = p.yaw * Math.PI / 180, pit = p.pitch * Math.PI / 180, h = Math.cos(pit) * p.dist;
    return [p.at[0] + Math.sin(yaw) * h, p.at[1] + Math.sin(pit) * p.dist, p.at[2] + Math.cos(yaw) * h];
  };
  const _t = new THREE.Vector3();
  const controller = (time, dt, ctx) => {
    const p = controller.held || pose(time), pos = place(p), sh = shake && !controller.held ? shake(time) : null;
    if (sh) { pos[0] += sh[0]; pos[1] += sh[1]; pos[2] += sh[2]; p.at[0] += sh[0] * 0.6; p.at[1] += sh[1] * 0.6; p.at[2] += sh[2] * 0.6; }
    ctx.camera.position.set(pos[0], pos[1], pos[2]);
    ctx.target.set(p.at[0], p.at[1], p.at[2]);
    ctx.camera.lookAt(ctx.target);
    if (ctx.camera.userData.rise !== B.rise) {             // a lens shift (ratios only: it survives a resize)
      ctx.camera.userData.rise = B.rise;
      if (B.rise) ctx.camera.setViewOffset(ctx.camera.aspect, 1, 0, B.rise, ctx.camera.aspect, 1); else ctx.camera.clearViewOffset();
    }
    // the clip planes follow the shot (a close shot must not cut the grass in front of the lens; a tight range keeps
    // the depth the lens blurs by precise)
    const near = Math.max(0.3, Math.min(p.near, p.dist * 0.25)), far = Math.max(140, p.dist * 6);
    if (Math.abs(ctx.camera.near - near) > 1e-3 || Math.abs(ctx.camera.far - far) > 1e-3) { ctx.camera.near = near; ctx.camera.far = far; ctx.camera.updateProjectionMatrix(); }
    ctx.setFocus(p.focus[0], p.focus[1], p.focus[2]);
    const o = ctx.post.o;
    o.focusBand = p.band; o.ramp = p.ramp; o.maxBlur = p.blur; o.exposure = p.exposure; o.falloff = p.falloff; o.aoRadius = p.aoRadius; o.aoBias = Math.min(0.08, p.aoRadius * 0.05);
    ctx.post.apply();
    if (_t.set(p.at[0], 0, p.at[2]).distanceTo(ctx.shadowAt) > 1.5) { ctx.shadowAt.copy(_t); ctx.fitShadow(ctx.lights, ctx.shadowAt); }
  };
  controller.pose = pose;
  controller.place = place;
  /** Hold one pose (a still for a review sheet): { at, yaw, pitch, dist, focus, band, ... }; null gives the film back. */
  controller.hold = (p) => { controller.held = p ? { ...B, focus: p.focus || p.at, ...p, at: [...p.at] } : null; if (controller.held) controller.held.focus = [...controller.held.focus]; };
  controller.shots = S;
  /** The kit's continuity check over the whole film: position, azimuth, pitch and distance steps per frame. */
  controller.continuity = (duration, fps = 60) => checkContinuity((t) => {
    const p = pose(t), pos = place(p);
    return { pos, azim: p.yaw * Math.PI / 180, pitchDeg: p.pitch, dist: p.dist };
  }, { duration, fps, cuts });
  return controller;
}
