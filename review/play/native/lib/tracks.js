// native tales / tracks: staging as pure functions of the tale time. Everything an actor or a prop does is read from
// keys at time t (never integrated frame by frame), so a capture at T, a seek to T and the live film show the same
// pose, whatever the frame rate.

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = {
  lin: (u) => u,
  io: (u) => u * u * (3 - 2 * u),                                   // ease in and out (smoothstep)
  io2: (u) => u * u * u * (u * (u * 6 - 15) + 10),                   // softer start and stop
  in: (u) => u * u,
  out: (u) => 1 - (1 - u) * (1 - u),
  back: (u) => { const s = 1.4; const v = u - 1; return v * v * ((s + 1) * v + s) + 1; },   // ~9 % overshoot, then settles
  snap: (u) => 1 - Math.pow(1 - u, 4),                               // a fast arrival (a paw coming down)
};

/**
 * track(keys, how = 'io'): keys [[t, value, how?], ...] in time order, value a number or an array of numbers. at(t)
 * holds the first value before the first key and the last after the last; between two keys it eases with the LATER
 * key's `how` (default the track's).
 */
export function track(keys, how = 'io') {
  const K = keys.map(([t, v, h]) => ({ t, v, h: h || how }));
  for (let i = 1; i < K.length; i++) if (K[i].t < K[i - 1].t) throw new Error(`track: keys out of order at ${K[i].t} (after ${K[i - 1].t})`);
  const mixv = (a, b, k) => (Array.isArray(a) ? a.map((x, i) => lerp(x, b[i], k)) : lerp(a, b, k));
  const at = (t) => {
    if (t <= K[0].t) return K[0].v;
    const last = K[K.length - 1];
    if (t >= last.t) return last.v;
    let i = 1; while (K[i].t < t) i++;
    const a = K[i - 1], b = K[i], u = (t - a.t) / Math.max(1e-9, b.t - a.t);
    return mixv(a.v, b.v, (ease[b.h] || ease.io)(u));
  };
  at.keys = K;
  return at;
}

/** steps([[t, value], ...]): the value of the last key at or before t (expressions, visibility, which set stands). */
export function steps(keys) {
  const K = keys.slice().sort((a, b) => a[0] - b[0]);
  const at = (t) => { let v = K[0][1]; for (const [kt, kv] of K) { if (kt <= t) v = kv; else break; } return v; };
  at.keys = K;
  at.since = (t) => { let s = K[0][0]; for (const [kt] of K) { if (kt <= t) s = kt; else break; } return t - s; };   // seconds since the value changed
  return at;
}

/** A pulse: 0 before t0, rises over `up`, holds, falls over `down` by t1 (a blink, a tremble, a flinch). */
export function pulse(t, t0, t1, up = 0.15, down = up) {
  if (t <= t0 || t >= t1) return 0;
  return Math.min(ease.io(clamp((t - t0) / up)), ease.io(clamp((t1 - t) / down)));
}

/** A damped wobble that starts at t0 (a landed petal, a thumped tuft): amp * e^(-k dt) * sin(2 pi hz dt). */
export function quiver(t, t0, amp = 1, hz = 4.5, k = 5) {
  const d = t - t0;
  return d <= 0 ? 0 : amp * Math.exp(-k * d) * Math.sin(2 * Math.PI * hz * d);
}

/**
 * hops(points, t0, t1, { height, hang }): a path of hops through ground points [[x, y, z], ...] between t0 and t1,
 * each hop a parabola `height` high with a short crouch on the ground (`hang` = share of each hop spent in the air).
 * at(t) -> { p: [x, y, z], air: 0..1 within the hop (0 on the ground), k: hop index, yaw: heading of this hop,
 * land: seconds since the last landing (for dust, a petal's dip, a foot sound) }.
 */
export function hops(points, t0, t1, { height = 0.8, hang = 0.72 } = {}) {
  const n = points.length - 1, per = (t1 - t0) / Math.max(1, n);
  const H = Array.isArray(height) ? height : points.slice(1).map(() => height);
  const at = (t) => {
    if (t <= t0) return { p: points[0], air: 0, k: 0, yaw: yawOf(points[0], points[1] || points[0]), land: 9 };
    if (t >= t1) return { p: points[n], air: 0, k: n, yaw: yawOf(points[Math.max(0, n - 1)], points[n]), land: t - t1 };
    const k = Math.min(n - 1, Math.floor((t - t0) / per)), u = (t - t0) / per - k, a = points[k], b = points[k + 1];
    const wait = 1 - hang, v = u < wait ? 0 : (u - wait) / hang;         // crouch first, then fly
    const e = v * v * (3 - 2 * v);
    return { p: [lerp(a[0], b[0], e), lerp(a[1], b[1], e) + H[k] * 4 * v * (1 - v), lerp(a[2], b[2], e)], air: v, k, yaw: yawOf(a, b), land: u * per + (k ? 0 : 9) };
  };
  at.landings = Array.from({ length: n }, (_, k) => t0 + (k + 1) * per);
  at.takeoffs = Array.from({ length: n }, (_, k) => t0 + (k + 1 - hang) * per);
  return at;
}
const yawOf = (a, b) => Math.atan2(b[0] - a[0], b[2] - a[2]);

/** The shortest way from angle a to b (radians), k of the way. */
export function lerpAngle(a, b, k) { return a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k; }
