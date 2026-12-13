// cast_bird: a paper BIRD from the cast library's primitives (README.md section 9): a songbird, a duck, an
// owl, and with other numbers a hen, a goose, a chick, a crow. Written for 헨젤과 그레텔 (the little blue bird, the big
// white duck the children ride, the owl in the dark wood); also used by 콩쥐팥쥐.
//   the body   ONE sheet rolled along its length (tail end to chest), the belly side light; or an upright egg (an owl)
//   the head   a second rolled sheet on a neck pivot (a neck tube under it when the spec gives the neck a length)
//   the eyes   replacement cards glued on the head's two FRONT CORNERS (they look forward and sideways: an eye shows in
//              the front view, in profile and between), or on the flat front for an owl
//   the beak   two little wedges; the lower one hangs on a hinge and opens with the voice (a flat bill for a duck)
//   the wings  each a card creased once along its length, hinged along the body's shoulder: folded it lies on the
//              body's side, spread it stands out and flaps about the hinge
//   the tail   a sheet folded like a roof (two facets), so it reads from the side and from above
//   the legs   thin sticks on hip pivots with a three-toed foot card flat on the ground; none for a swimmer
// It answers what every figure answers (person.js figureApi): group, pose(p), setFace(name, open, level), clips(),
// speakerPoints(). Paper only: it moves by turning about pins and creases.
import * as THREE from 'three';
import { paperKit, pivot, facet, rad, clamp, lerp, D2, shade, mix, ribbon, line } from './paper.js';
import { gaitAt } from './rig.js';
import { figureApi } from './person.js';

/** Expressions: the eye cards, the beak (0 shut .. 1 wide) at rest and on a loud syllable. */
export const BIRD_FACES = {
  calm:      { eyes: 'dot',  beak: 0.0,  talk: 0.85 },
  happy:     { eyes: 'dot',  beak: 0.0,  talk: 0.9 },
  joy:       { eyes: 'arc',  beak: 0.2,  talk: 1.0 },
  cheeky:    { eyes: 'wink', beak: 0.0,  talk: 0.9 },
  surprised: { eyes: 'wide', beak: 0.35, talk: 0.9 },
  sleep:     { eyes: 'shut', beak: 0.0,  talk: 0.2 },
};
const INK = '#2b1a12', WHITE = '#fffaf0';

/** One eye on its card, centred at (0, cy): r = its size; side -1 / 1 (a wink shuts the right one). */
function drawEye(c, ink, kind, r, cy, side, patch) {
  c.fillStyle = ink(patch); D2.ell(c, 0, cy, r * 1.5, r * 1.5);                       // the patch the eye is printed on
  const glint = (k = 1) => { c.fillStyle = ink(WHITE, 'print'); D2.ell(c, -r * 0.26, cy + r * 0.34, r * 0.3 * k, r * 0.3 * k); D2.ell(c, r * 0.3, cy - r * 0.32, r * 0.13 * k, r * 0.13 * k); };
  if (kind === 'wink') kind = side > 0 ? 'arc' : 'dot';
  if (kind === 'dot') { c.fillStyle = ink(INK, 'print'); D2.ell(c, 0, cy, r * 0.84, r); glint(); }
  else if (kind === 'wide') { c.fillStyle = ink(WHITE, 'print'); D2.ell(c, 0, cy, r * 1.2, r * 1.3); c.fillStyle = ink(INK, 'print'); D2.ell(c, 0, cy, r * 0.62, r * 0.74); glint(0.7); }
  else if (kind === 'owl') { c.fillStyle = ink('#f3c648', 'print'); D2.ell(c, 0, cy, r * 1.25, r * 1.25); c.fillStyle = ink(INK, 'print'); D2.ell(c, 0, cy, r * 0.66, r * 0.72); glint(0.7); }
  else if (kind === 'arc') line(c, ink, INK, r * 0.42, [[-r * 0.95, cy - r * 0.35], [0, cy + r * 1.05], [r * 0.95, cy - r * 0.35]]);
  else if (kind === 'shut') line(c, ink, INK, r * 0.36, [[-r * 0.95, cy + r * 0.2], [0, cy - r * 0.7], [r * 0.95, cy + r * 0.2]]);
}

/**
 * buildBird(H, spec) -> a figure (person.js figureApi). spec, in the model's own units (`height` = the stage height of
 * 2 model units, so one model unit is height / 2 on stage; draw the bird about 2 tall):
 *   name, height, seed
 *   col    { body, belly, wing, wingTip, beak, legs, cheek, patch (round the eye), head (default the body's) }
 *   bodyY  the height of the body's axis above the ground
 *   body   [[z, halfWidth, halfHeight, centreHeight], ...] sections along the body, TAIL END FIRST (z runs forward).
 *          upright: true -> an upright egg (an owl, a penguin): [[y, halfWidth, halfDepth, centreZ], ...] from the bottom up
 *   neck   { at [y, z] (on the body, from its axis), len (0 = the head sits on the body), w, lean (deg forward) }
 *   head   { r (half width), k (height x r, default 1.8), mask: true (the face below the eyes in the belly colour) }
 *   beak   { len, w, h, y (x r: the mouth line's height on the head), open (deg, wide), blunt: true (a duck's bill) }
 *   eye    { r, y (x the head's height), front: true (both on the flat front: an owl), kinds: extra eye kinds }
 *   wing   { at [x, y, z] (the shoulder, from the body's axis), len, span, rest (deg out when folded), fold (deg) }
 *   tail   { at [y, z], len, w0, w1, up (deg), drop (deg) }    tufts [{ x, z, h, w, back, out }] (a crest, ear tufts)
 *   legs   { x, z, len, w, toe } or none (a swimmer: the body sits on the water)
 *   faces  [names from BIRD_FACES the tale uses]   looks { name: { eyes, beak, talk } } the tale's own
 *   step   (x the leg's length), stoop (deg)
 * pose(p): gait { s, total, T } (walking steps from the distance), leap k (0..1 through one hop: the legs trail, the
 *   body tips, the wings flick), crouch, y / dx / dz (stage units), lean (+ = beak down), sway, headYaw, headPitch
 *   (+ down), headRoll, spread (0 folded .. 1 wings out), flap (-1..1 about the spread), tail (deg up), beak (0..1,
 *   over the face's). -> { lean, sway, twist, q, env }
 */
export function buildBird(H, spec) {
  const S = spec, n = S.name || 'bird', K = paperKit(H, { T: 0.028, ppu: S.ppu ?? 240, seed: S.seed ?? 6500 }), V = (x, y, z) => new THREE.Vector3(x, y, z);
  const C = { body: '#7f9fc4', belly: '#f6efdc', beak: '#eda23a', legs: '#e8a23c', cheek: '#f3a08f', ...S.col }; C.wing ??= shade(C.body, -0.1); C.wingTip ??= shade(C.wing, -0.12); C.patch ??= mix(C.head ?? C.body, C.belly, 0.25); C.head ??= C.body;
  const sc = S.height / 2, g = new THREE.Group(); g.name = n; g.scale.setScalar(sc);
  const hop = pivot(g, 0, 0, 0, `${n} hop`), body = pivot(hop, 0, S.bodyY, 0, `${n} body`), up = !!S.upright;

  // ---- the body --------------------------------------------------------------------------------------------------------------
  const sec = ([a, w, hh, cc = 0]) => (up ? [a, w, hh, 0.42 * Math.min(w, hh), 0, cc] : [a, w, hh, 0.42 * Math.min(w, hh), 0, -cc]);
  const light = (f) => (up ? ['f', 'fl', 'fr'].includes(f.side) : ['f', 'fl', 'fr'].includes(f.side));
  const bodySheet = K.tube(`${n} body`, S.body.map(sec), { parent: body, rx: up ? 0 : rad(90), capTop: true, capBottom: true, tint: C.body, paint: (P, Sx) => {
    Sx.fill(P, (f) => (f.kind === 'cap' ? (f.side === 'top' && !up ? C.belly : C.body) : light(f) ? C.belly : C.body));
    if (S.bodyPaint) S.bodyPaint(P, Sx, C);
  } });

  // ---- the head on its neck pivot ---------------------------------------------------------------------------------------------
  const Nk = { at: [0.3, 0.5], len: 0, w: 0.2, lean: 0, ...(S.neck || {}) }, Hd = { r: 0.4, k: 1.8, ...(S.head || {}) }, r = Hd.r, hh = Hd.k * r;
  const neck = pivot(body, 0, Nk.at[0], Nk.at[1], `${n} neck`), head = pivot(neck, 0, 0, 0, `${n} head`), hy = Nk.len;     // the head's base above the pivot
  let neckSheet = null;
  if (Nk.len > 0) {
    neckSheet = K.tube(`${n} neck`, [[-Nk.w * 0.9, Nk.w * 1.25, Nk.w * 1.25, Nk.w * 0.5], [Nk.len * 0.45, Nk.w, Nk.w, Nk.w * 0.42], [Nk.len + r * 0.3, Nk.w * 0.92, Nk.w * 0.92, Nk.w * 0.4]], { parent: head, tint: C.head, paint: (P, Sx) => Sx.fill(P, C.head) });
  }
  const ch = 0.46 * r, ring = (y, k) => [hy + y * hh, r * k, r * k, ch * k, 0, 0, ch * k];
  const headSheet = K.tube(`${n} head`, [ring(0, 0.6), ring(0.24, 1), ring(0.64, 1), ring(0.88, 0.72), ring(1, 0.3)], { parent: head, capTop: true, capBottom: true, tint: C.head, paint: (P, Sx) => {
    Sx.fill(P, (f) => (f.kind === 'cap' ? (f.side === 'bottom' ? C.belly : C.head) : Hd.mask && (f.i === 0 || (f.i === 1 && ['f', 'fl', 'fr'].includes(f.side))) ? C.belly : C.head));
    Sx.print(P, (c, f) => { if (f.kind === 'cap' || f.i !== 1 || !(S.eye?.front ? f.side === 'f' : f.side === 'fr' || f.side === 'fl')) return; c.fillStyle = C.cheek;       // a storybook cheek under each eye
      if (S.eye?.front) for (const sx of [-1, 1]) D2.ell(c, sx * f.hw * 0.74, f.L * 0.2, r * 0.17, r * 0.12); else D2.ell(c, (f.side === 'fr' ? 1 : -1) * f.hw * 0.3, f.L * 0.2, r * 0.2, r * 0.14); });
    if (S.headPaint) S.headPaint(P, Sx, C);
  } });

  // the eyes: replacement cards on the two front corners (or on the flat front)
  const LOOKS = { ...BIRD_FACES, ...(S.looks || {}) }, names = S.faces || ['calm'], Ey = { r: 0.13 * r, y: 0.5, ...(S.eye || {}) };
  for (const nm of names) if (!LOOKS[nm]) throw new Error(`cast: ${n} has no look "${nm}" (BIRD_FACES in bird.js, or the spec's looks)`);
  const kinds = [...new Set(names.map((nm) => LOOKS[nm].eyes))];
  const eyeSets = [-1, 1].map((sx) => {
    const seat = K.seat(headSheet, (f) => f.i === 1 && f.kind !== 'cap' && f.side === (Ey.front ? 'f' : sx > 0 ? 'fr' : 'fl')), f = seat.userData.facet;
    const ex = Ey.front ? sx * (Ey.x ?? 0.44) * r : 0, cy = f.L * (Ey.y - 0.24) / 0.4;                                          // the eye's height on the middle band (0.24..0.64 of the head)
    return K.faces(kinds, (kind) => K.piece((c, ink) => { c.translate(ex, 0); drawEye(c, ink, kind, Ey.r, cy, sx, C.patch); c.translate(-ex, 0); }, 2 * Math.abs(ex) + Ey.r * 4, cy + Ey.r * 2.2, `${n} eye ${sx} ${kind}`, { layer: { depth: 0.14 }, soft: 0.05, res: 520 }),
      { parent: seat, z: 0.006, thick: 0.014, name: `${n} eye ${sx}`, back: false, tint: C.patch, rim: 0.004, k: 1.3 });
  });

  // the beak: the upper wedge on the face, the lower one on a hinge under it
  const Bk = { len: 0.55 * r, w: 0.24 * r, h: 0.12 * r, y: 0.36, open: 30, ...(S.beak || {}) }, by = hy + Bk.y * hh, zf = r - 0.012, tipK = Bk.blunt ? 0.78 : 0.1;
  const wedge = (h1, sgn) => [[0, Bk.w, h1, Math.min(Bk.w, h1) * 0.5, 0, -sgn * h1], [Bk.len * 0.6, Bk.w * (Bk.blunt ? 0.96 : 0.6), h1 * 0.8, Math.min(Bk.w, h1) * 0.4, 0, -sgn * h1 * 0.8], [Bk.len, Bk.w * tipK, h1 * (Bk.blunt ? 0.5 : 0.14), Math.min(Bk.w, h1) * 0.3 * tipK, 0, -sgn * h1 * (Bk.blunt ? 0.5 : 0.14)]];
  const beakP = pivot(head, 0, by, zf, `${n} beak`), jaw = pivot(head, 0, by - 0.008, zf, `${n} jaw`), mouth = '#b8502a';
  const upper = K.tube(`${n} beak`, wedge(Bk.h, 1), { parent: beakP, rx: rad(90), capTop: true, tint: C.beak, paint: (P, Sx) => { Sx.fill(P, (f) => (f.side === 'f' ? mouth : C.beak));
    Sx.print(P, (c, f) => { if (f.side !== 'b' || f.i !== 0 || !Bk.blunt) return; c.fillStyle = shade(C.beak, -0.25); for (const sx of [-1, 1]) D2.ell(c, sx * f.hw * 0.3, f.L * 0.28, 0.012, 0.02); }); } });       // a bill's nostrils
  const lower = K.tube(`${n} jaw`, wedge(Bk.h * 0.62, -1).map((q) => [q[0] * 0.9, q[1] * 0.88, q[2], q[3], q[4], q[5]]), { parent: jaw, rx: rad(90), capTop: true, tint: shade(C.beak, -0.08), paint: (P, Sx) => Sx.fill(P, (f) => (f.side === 'b' ? mouth : shade(C.beak, -0.08))) });
  const joint = K.slot(), glued = [bodySheet, headSheet, upper, lower, ...(neckSheet ? [neckSheet] : [])];       // the head turns on the body, the beak is glued on the face, the legs are pinned in the belly: one joint

  // tufts: a crest, ear tufts (each folded in a V)
  const tufts = (S.tufts || []).map((t, i) => {
    const p = pivot(head, t.x ?? 0, hy + (t.y ?? 0.96) * hh, t.z ?? -0.1 * r, `${n} tuft ${i}`); p.rotation.set(-rad(t.back ?? 30), 0, -rad(t.out ?? 0));
    const w = t.w ?? 0.1, h = t.h ?? 0.3, B0 = V(0, 0, -w * 0.7), Bo = V(w, 0, w * 0.55), Bi = V(-w, 0, w * 0.55), Ap = V(0, h, -w * 0.1);
    K.sheet(`${n} tuft ${i}`, [facet([B0, Ap, Bo], { cut: [false, true, true] }), facet([B0, Bi, Ap], { cut: [true, true, false] })], { parent: p, tint: t.color ?? C.head, inside: shade(t.color ?? C.head, -0.2), thick: 0.018, paint: (P, Sx) => Sx.fill(P, t.color ?? C.head) });
    return p;
  });

  // ---- the wings: a card creased along its length, hinged along the shoulder ---------------------------------------------------
  const Wg = { at: [0.3, 0.2, 0.2], len: 0.8, span: 0.5, rest: 14, fold: 22, ...(S.wing || {}) };
  const wings = S.wing === null ? [] : [-1, 1].map((sx) => {
    const p = pivot(body, sx * Wg.at[0], Wg.at[1], Wg.at[2], `${n} wing ${sx}`), L = Wg.len, Sp = Wg.span, ez = V(0, 0, -1), d1 = V(0, -1, 0), d2 = V(-sx * Math.sin(rad(Wg.fold)), -Math.cos(rad(Wg.fold)), 0);
    const at = (u, v) => (v <= Sp / 2 ? ez.clone().multiplyScalar(u).addScaledVector(d1, v) : ez.clone().multiplyScalar(u).addScaledVector(d1, Sp / 2).addScaledVector(d2, v - Sp / 2));
    const mk = (uv, fold, v0) => { let pts = uv.map(([u, v]) => at(u, v)), cut = pts.map((_, i) => i !== fold), f = facet(pts, { cut, ex: ez, origin: at(0, v0), v0 });
      if (f.n.x * sx < 0) { const m = pts.length; pts = pts.slice().reverse(); cut = pts.map((_, j) => ((m - 2 - j + m) % m) !== fold); f = facet(pts, { cut, ex: ez, origin: at(0, v0), v0 }); }
      return f; };
    const inner = mk([[-0.04 * L, 0], [0.72 * L, 0], [0.97 * L, Sp / 2], [-0.1 * L, Sp / 2]], 2, 0), outer = mk([[-0.1 * L, Sp / 2], [0.97 * L, Sp / 2], [0.8 * L, Sp], [0.08 * L, 0.93 * Sp]], 0, Sp / 2);
    K.sheet(`${n} wing ${sx}`, [inner, outer], { parent: p, tint: C.wing, inside: shade(C.wing, -0.22), thick: 0.02, paint: (P, Sx) => {
      const uv = (c, f, fn) => { c.save(); c.scale(1, sx > 0 ? -1 : 1); c.translate(0, -f.v0); fn(); c.restore(); };       // draw in (along the hinge, away from it)
      Sx.fill(P, C.wing);
      Sx.layer(P, C.wingTip, (c, f) => uv(c, f, () => { const s = L / 4.4; c.fillRect(-9, Sp * 0.56, 18, 9); for (let u = -s; u < L + s; u += s) D2.ell(c, u, Sp * 0.56, s * 0.52, s * 0.42); }), { lip: 0.5, shadow: 0.6 });
      Sx.print(P, (c, f) => uv(c, f, () => { c.strokeStyle = shade(C.wingTip, -0.2); c.globalAlpha = 0.6; c.lineWidth = 0.012; c.lineCap = 'round'; for (let u = L * 0.18; u < L; u += L / 4.4) { c.beginPath(); c.moveTo(u, Sp * 0.7); c.lineTo(u + L * 0.05, Sp * 0.96); c.stroke(); } }));
    } });
    return p;
  });

  // ---- the tail: a sheet folded like a roof ------------------------------------------------------------------------------------
  let tail = null;
  if (S.tail) {
    const t = { at: [0, -0.6], len: 0.7, w0: 0.08, w1: 0.2, up: 30, drop: 28, ...S.tail }; tail = pivot(body, 0, t.at[0], t.at[1], `${n} tail`);
    const T1 = V(0, 0, -t.len), mkT = (sx) => { const s = V(sx * Math.cos(rad(t.drop)), -Math.sin(rad(t.drop)), 0), a = V(0, 0, 0.04), pts = sx > 0 ? [a, a.clone().addScaledVector(s, t.w0), T1.clone().addScaledVector(s, t.w1), T1] : [a, T1, T1.clone().addScaledVector(s, t.w1), a.clone().addScaledVector(s, t.w0)];
      return facet(pts, { cut: sx > 0 ? [true, true, true, false] : [false, true, true, true], ex: V(0, 0, -1), origin: a }); };
    K.sheet(`${n} tail`, [mkT(1), mkT(-1)], { parent: tail, tint: t.color ?? C.wing, inside: shade(t.color ?? C.wing, -0.22), thick: 0.02, paint: (P, Sx) => { Sx.fill(P, t.color ?? C.wing);
      Sx.layer(P, t.tip ?? C.wingTip, (c) => { c.fillRect(t.len * 0.62, -9, 9, 18); }, { lip: 0.5, shadow: 0.5 }); } });
    tail.rotation.x = -rad(t.up); tail.userData.up = t.up;
  }

  // ---- the legs: thin sticks on hip pivots, a three-toed foot card flat on the ground --------------------------------------------
  const Lg = S.legs ? { x: 0.16, z: 0, len: 0.4, w: 0.022, toe: 0.2, ...S.legs } : null, legs = [], feet = [];
  if (Lg) {
    const toeP = K.piece((c, ink) => { c.fillStyle = ink(C.legs); const j = Lg.toe * 0.3; for (const a of [-0.5, 0, 0.5]) ribbon(c, [[0, j], [Math.sin(a) * Lg.toe * 0.4, j + Math.cos(a) * Lg.toe * 0.4], [Math.sin(a) * Lg.toe * 0.7, j + Math.cos(a) * Lg.toe * 0.7]], 0.05, 0.034); ribbon(c, [[0, j], [0, 0.02]], 0.045, 0.03); }, Lg.toe * 1.3, Lg.toe * 1.1, `${n} toes`, { layer: { depth: 0.12 }, soft: 0 });
    let mats = null;
    for (const sx of [-1, 1]) {
      const hip = pivot(hop, sx * Lg.x, Lg.len, Lg.z, `${n} leg ${sx}`), foot = pivot(hip, 0, -Lg.len, 0, `${n} foot ${sx}`);
      const m = K.tube(`${n} leg ${sx}`, [[-Lg.len + 0.02, Lg.w, Lg.w, Lg.w * 0.4], [0.06, Lg.w * 1.15, Lg.w * 1.15, Lg.w * 0.45]], { parent: hip, tint: C.legs, paint: (P, Sx) => Sx.fill(P, C.legs), materials: mats }); mats = m.material;
      K.card(toeP, { parent: foot, y: 0.012, z: -Lg.toe * 0.3, rx: rad(90), thick: 0.016, name: `${n} toes ${sx}`, tint: C.legs, rim: 0.003 });
      legs.push(hip); feet.push(foot); glued.push(m);
    }
  }
  K.glue(joint, ...glued);

  const beakMax = rad(Bk.open), show = (kind) => { for (const e of eyeSets) e.show(kind); };
  let faceBeak = 0;
  const pose = (p = {}) => {
    const st = { lean: (S.stoop ?? 0) + (p.lean ?? 0), sway: p.sway ?? 0, twist: 0, q: 0, env: 0, run: false };
    const leap = clamp(p.leap ?? 0), air = leap > 0 ? Math.sin(Math.PI * leap) : 0;
    let by = S.bodyY, A = [0, 0], FY = [0, 0], spread = p.spread ?? 0, nod = 0;
    if (Lg && p.gait && p.gait.total > 0.02) {
      const G = gaitAt(p.gait.s / sc, p.gait.total / sc, { L: Lg.len, step: (S.step ?? 0.9) * Lg.len, lift: 0.3 });
      A = G.feet.map((f) => Math.atan2(f.z, Lg.len)); FY = G.feet.map((f) => f.y); by += G.hip - Lg.len; st.q = G.q; st.env = G.env; nod = 7 * G.q * G.env; st.lean += 3 * G.env;
    }
    if (leap > 0) { st.lean += 12 * (2 * leap - 1) * air; A = [-rad(42) * air, -rad(34) * air]; if (p.spread == null) spread = 0.3 * air;
      by -= 0.3 * (Lg ? Lg.len : 0.2) * (Math.sin(Math.PI * clamp(leap / 0.22)) + Math.sin(Math.PI * clamp((leap - 0.78) / 0.22))); }
    by -= (p.crouch ?? 0) * (Lg ? Lg.len : 0.2);
    hop.position.set((p.dx ?? 0) / sc, (p.y ?? 0) / sc, (p.dz ?? 0) / sc);
    body.position.y = by; body.rotation.set(rad(st.lean), 0, rad(st.sway), 'YXZ');
    neck.rotation.set(rad((p.headPitch ?? 0) + nod + (Nk.lean ?? 0) - st.lean * 0.7), rad(p.headYaw ?? 0), rad((p.headRoll ?? 0) - st.sway), 'YXZ');
    const ang = Wg.rest + 76 * spread + 46 * (p.flap ?? 0) * Math.max(0.2, spread);
    wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * rad(ang); });
    if (tail) tail.rotation.set(-rad(tail.userData.up + (p.tail ?? 0)), rad(-8 * st.q), 0, 'YXZ');
    legs.forEach((l, i) => { l.position.y = by - S.bodyY + Lg.len + FY[i] * 0.0; l.rotation.x = -A[i]; feet[i].rotation.x = A[i] + (leap > 0 ? rad(40) * air : 0); l.visible = p.tucked !== true; });
    if (p.beak != null) jaw.rotation.x = beakMax * p.beak; else jaw.rotation.x = beakMax * faceBeak;
    return st;
  };
  const R = { group: g, hop, body, neck, head, hands: [], wings, legs, tail, hipY: S.bodyY, pose };
  return figureApi({ K, R, S, name: n, worn: {}, extras: { wings, jaw, tail, tufts, bodySheet, headSheet }, face: null, names,
    points: [[0, hy + 0.5 * hh, r * 0.92], [-r * 0.5, hy + 0.66 * hh, r * 0.74], [r * 0.5, hy + 0.66 * hh, r * 0.74], [0, by - Bk.h, zf + Bk.len * 0.5]],
    onFace(nm, open, level) { const f = LOOKS[nm]; show(f.eyes); faceBeak = open ? lerp(f.beak, f.talk, 0.45 + 0.55 * level) : f.beak; jaw.rotation.x = beakMax * faceBeak; beakP.rotation.x = -beakMax * faceBeak * 0.22; } });
}
