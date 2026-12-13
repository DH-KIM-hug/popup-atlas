// cast / quadruped: a storybook animal on four legs (an ox or a cow; with other numbers a donkey, a horse, a deer, a
// sheep, a dog or a pig on all fours), built from a spec with the shared cast library's primitives (../../cast/). It is
// a small folded paper model like the people:
//   the trunk  one sheet rolled along the spine (rump to chest), round over the back, open underneath like a paper
//              toy: the legs come up into it, so the hips are hidden and only sturdy posts show
//   the legs   four, each thigh -> shin -> hoof on pivots (parts.js buildLegs), on `hop` (not on the trunk); walked from
//              the DISTANCE travelled (rig.js gaitAt, the diagonal pairs together): hooves planted, a stand at both ends
//   the head   the standing animal's recipe: one sheet rolled along the nose (skull, cheeks, a blunt muzzle), eyes as
//              replacement cards on the two upper slopes, a lower jaw on a hinge that opens with the voice
//   the rest   horns (each a little curved cone), leaf ears folded in a V (the inner colour inside), a forehead lock,
//              a thin tail with a tuft, a yoke and a plough it can wear
// Paper only: flat colour, cut layers, a thin dark cut edge; it moves by turning about pins, nothing stretches.
import * as THREE from 'three';
import { paperKit, pivot, facet, rad, clamp, lerp, D2, shade, mix, line } from '../../cast/paper.js';
import { gaitAt } from '../../cast/rig.js';
import { garment, buildLegs } from '../../cast/parts.js';
import { figureApi } from '../../cast/person.js';

/** Expressions: the eyes card, the jaw (0 shut .. 1 wide) at rest and on a loud syllable. */
export const QUAD_FACES = {
  kind:      { eyes: 'round', jaw: 0.0,  talk: 0.6 },
  happy:     { eyes: 'arc',   jaw: 0.1,  talk: 0.6 },
  moo:       { eyes: 'soft',  jaw: 0.42, talk: 1.0 },
  surprised: { eyes: 'wide',  jaw: 0.45, talk: 0.7 },
  sleep:     { eyes: 'shut',  jaw: 0.0,  talk: 0.3 },
};

/** One eye on its card: x runs along the face's slope toward the muzzle, y toward the top of the head.
 *  E = { r, white, pupil, patch (the card: a patch of lighter coat round the eye), arc (a shut eye's line), lid }. */
function drawEye(c, ink, kind, E) {
  const r = E.r;
  c.fillStyle = ink(E.patch); D2.ell(c, 0, 0, r * 1.5, r * 1.34);
  const ball = (k = 1) => { c.fillStyle = ink(E.white); D2.ell(c, 0, 0, r * k, r * k * 0.96); };
  const pupil = (px, py, k = 1) => { c.fillStyle = ink(E.pupil, 'print'); D2.ell(c, px * r, py * r, r * 0.6 * k, r * 0.66 * k); c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, (px - 0.2) * r, (py + 0.26) * r, r * 0.2 * k, r * 0.2 * k); D2.ell(c, (px + 0.24) * r, (py - 0.2) * r, r * 0.08 * k, r * 0.08 * k); };
  if (kind === 'round') { ball(); pupil(0.14, -0.06); }
  else if (kind === 'soft') {        // a soft lid over the top third: gentle, a little sleepy
    ball(); pupil(0.14, -0.14, 0.96);
    c.fillStyle = ink(E.lid, 'print'); c.beginPath(); c.ellipse(0, 0, r * 1.04, r * 1.0, 0, 0.14 * Math.PI, 0.86 * Math.PI); c.closePath(); c.fill();
    line(c, ink, E.pupil, r * 0.16, [[-r * 0.94, r * 0.4], [0, r * 0.56], [r * 0.94, r * 0.4]]);
  }
  else if (kind === 'wide') { ball(1.08); pupil(0.06, 0, 0.72); }
  else if (kind === 'arc') line(c, ink, E.arc, r * 0.34, [[-r * 0.95, -r * 0.3], [0, r * 0.8], [r * 0.95, -r * 0.3]]);
  else if (kind === 'shut') line(c, ink, E.arc, r * 0.3, [[-r * 0.95, r * 0.2], [0, -r * 0.5], [r * 0.95, r * 0.2]]);
}

/**
 * buildQuadruped(H, spec) -> a figure (person.js figureApi). spec, in the model's own units (it is about 2 tall to the
 * top of its head or horns; `height` is that height on stage, so one model unit is height / 2 on stage). It faces +z;
 * the origin is on the ground under the middle of the trunk.
 *   name, height, seed, ppu (print px per unit, default 240)
 *   coat, coatDeep (tufts, tail tuft), coatLit (the flank patches, the eye patches), light (the muzzle and the jaw),
 *   inner (inside the ears), cheek (a printed cheek; null = none), nostril
 *   trunk { rings [[z, half width, half height, the centre's height from the ground], ...] from the rump to the chest,
 *           chamfer (the back's corners, x the smaller half size; default 0.42), bellyChamfer (default 0.16),
 *           open (default true: no belly sheet, the legs come up inside), patches (false = no haunch / shoulder
 *           layers), chest (false = no chest tuft) }
 *   legs  { thigh, shin, foot (the ankle's height): the hips are at foot + thigh + shin, inside the trunk;
 *           hipX, hindZ, foreZ (where the two pairs stand), w, ankle, thighW (half widths), color, thighColor,
 *           boot { color, y } (a sock up the shin), hoof { color, len, w, heel, sole } }
 *   neck  { y (from the ground), z: where it turns on the chest; len: to the head's pivot; w, h (half sizes),
 *           up (deg: its rest angle above the horizontal), rise }
 *   head  { back, wide, base, tip: four sections ALONG THE NOSE, each [z forward of the head's pivot, half width, half
 *           height, the centre's height]; pitch (deg the nose points down at rest), chamfer (default 0.56) }
 *           blunt and wide = an ox; long and narrow = a horse or a deer; short = a sheep or a pig
 *   jaw   { len, open (deg, wide open) }      eye { r, at (0..1 along the slope), white, pupil, patch, arc }
 *   horns { len, r, x, y, z, out (deg from upright), curve (0..1), color } | null
 *   ears  { h, w, d (the fold's depth), x, y, z, droop (deg below the horizontal; -70 = pricked up), fwd (deg) }
 *   tuft  { len, w, d, color, z } | null  a lock of hair on the forehead
 *   tail  { at [x, y from the ground, z], len, w, tuft (its half width; 0 = none), color (the tuft), hang (deg) } | null
 *   plough { wood, iron, len }  a yoke, two shafts and a plough for the tale to put on: fig.wear('plough', on)
 *   faces [names from QUAD_FACES the tale uses]   looks { name: { eyes, jaw, talk } }  the tale's own, over QUAD_FACES
 *   and how it moves: step (the footfall distance x the leg's length, default 0.75), stepLift (0.2), footRoll (0.6),
 *   runStep (1.3), runAt (footfalls a second past which it trots with a moment off the ground, default 3.8), runLift,
 *   kneeMax (deg), bob (0..1: how much of the hips' rise and fall the trunk takes, default 0.4), nod (deg), hindBend
 *   (-1: the hind legs fold at the hock, backward; 1: like a knee)
 * pose(p): gait { s, total, T, run, lift } (walking: s of total walked, stage units; T = the seconds the way takes),
 *   crouch (x the leg; or [hind, fore]: a bow), y, dx, dz (stage units), headYaw, headPitch (+ down), headRoll,
 *   neck (deg, + lowers the head: grazing, pulling), tail (wag, deg), tailUp, ears (deg back), jaw (0..1, over the
 *   face's), sway, twist (deg, the trunk). Unknown keys are ignored. -> { lean, sway, twist, q, env, run }
 */
export function buildQuadruped(H, spec) {
  const S = spec, name = S.name || 'quadruped', K = paperKit(H, { T: 0.028, ppu: S.ppu ?? 240, seed: S.seed ?? 7000 });
  const coat = S.coat || '#8a6a4a', deep = S.coatDeep || shade(coat, -0.2), lit = S.coatLit || shade(coat, 0.14), light = S.light || '#efe1c8', innerC = S.inner || '#e8a09c', mouthC = '#8a2a26', tongueC = '#f08f88';
  const Lg = S.legs, L = Lg.thigh + Lg.shin, hipY = Lg.foot + L, sc = S.height / 2, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const Tr = S.trunk, bodyY = Tr.rings.reduce((a, r) => a + r[3], 0) / Tr.rings.length;
  const g = new THREE.Group(); g.name = name; g.scale.setScalar(sc);
  const hop = pivot(g, 0, 0, 0, `${name} hop`), body = pivot(hop, 0, bodyY, 0, `${name} body`);
  const worn = {}, wearable = (key, ...ms) => { if (key) (worn[key] ||= []).push(...ms); return ms[0]; };
  const G1 = K.slot();      // the trunk, the neck, the skull and what is glued on them: one assembly

  // ---- the legs: hind L, hind R, fore L, fore R (L = the figure's -x) ---------------------------------------------------------
  const SX = [-1, 1, -1, 1], ZL = [Lg.hindZ, Lg.hindZ, Lg.foreZ, Lg.foreZ], NM = ['hind L', 'hind R', 'fore L', 'fore R'];
  const legs = SX.map((sx, i) => pivot(hop, sx * Lg.hipX, hipY, ZL[i], `${name} leg ${NM[i]}`));
  const knees = legs.map((l, i) => pivot(l, 0, -Lg.thigh, 0, `${name} knee ${NM[i]}`));
  const feet = knees.map((k, i) => pivot(k, 0, -Lg.shin, 0, `${name} foot ${NM[i]}`));
  const hoofC = Lg.hoof?.color || '#8a786c';
  buildLegs(K, { M: { thigh: Lg.thigh, shin: Lg.shin, foot: Lg.foot }, legs, knees, feet }, name, { color: coat, thighColor: coat, ...Lg, shoe: { color: hoofC, sole: shade(hoofC, -0.28), len: 0.21, w: 0.1, heel: 0.1, topW: 0.9, topL: 0.84, topBack: 0.02, ...(Lg.hoof || {}) } });

  // ---- the trunk: one sheet rolled along the spine (laid over: the sheet's "up" is forward, its "front" the belly) -------------
  const kc = Tr.chamfer ?? 0.42, kb = Tr.bellyChamfer ?? 0.16, nT = Tr.rings.length, zChest = Tr.rings[nT - 1][0];
  const zig = (c, x0, x1, y, amp, n) => { for (let i = 0; i <= n; i++) c.lineTo(lerp(x0, x1, i / n), y + (i & 1 ? -amp : amp)); };
  const trunk = K.tube(`${name} trunk`, Tr.rings.map(([z, w, hh, cy]) => [z, w, hh, kc * Math.min(w, hh), 0, -(cy - bodyY), kb * Math.min(w, hh)]), { parent: body, rx: rad(90), capTop: true, capBottom: true, tint: coat, inside: shade(coat, -0.4),
    sides: Tr.open === false ? null : ['fr', 'r', 'br', 'b', 'bl', 'l', 'fl'], paint: (P, Sx) => {
      Sx.fill(P, coat);
      if (Tr.patches !== false) Sx.layer(P, mix(coat, lit, 0.7), (c, f) => {       // the haunch and the shoulder: a second paper on each flank
        if (f.kind === 'cap' || (f.side !== 'r' && f.side !== 'l')) return; const up = f.side === 'r' ? 1 : -1;      // on a flank the facet's x runs up (the right flank) or down (the left)
        D2.ell(c, -up * 0.1, f.Y(Lg.hindZ + 0.04), 0.36, 0.33); D2.ell(c, -up * 0.12, f.Y(Lg.foreZ + 0.02), 0.3, 0.27);
      }, { lip: 0.5, shadow: 0.5 });
      if (Tr.chest !== false) Sx.layer(P, deep, (c, f) => {                         // a shaggy chest: a bib with a tufted edge
        if (f.side === 'top') { const r = Tr.rings[nT - 1]; c.beginPath(); c.moveTo(-9, -9); c.lineTo(-r[1] * 1.2, -r[2] * 0.1); zig(c, -r[1] * 1.2, r[1] * 1.2, -r[2] * 0.1, 0.035, 8); c.lineTo(9, -9); c.closePath(); c.fill(); }
        else if (f.kind !== 'cap' && f.i === nT - 2 && (f.side === 'fl' || f.side === 'fr')) { const y0 = f.Y(zChest - 0.34); c.beginPath(); c.moveTo(-9, 9); c.lineTo(-f.hw - 0.05, y0); zig(c, -f.hw - 0.05, f.hw + 0.05, y0, 0.03, 4); c.lineTo(9, 9); c.closePath(); c.fill(); }
      }, { lip: 0.5, shadow: 0.5 });
      if (Tr.draw) Tr.draw(P, Sx);
    } });

  // ---- the neck and the head -------------------------------------------------------------------------------------------------
  const N = { y: bodyY + 0.2, z: zChest - 0.2, len: 0.42, w: 0.29, h: 0.31, up: 6, rise: 0, ...(S.neck || {}) };
  const neckP = pivot(body, 0, N.y - bodyY, N.z, `${name} neck`), head = pivot(neckP, 0, N.rise, N.len, `${name} head`);
  const cn = 0.42 * Math.min(N.w, N.h);
  const neck = K.tube(`${name} neck`, [[-0.16, N.w * 1.05, N.h * 1.05, cn], [N.len * 0.5, N.w, N.h, cn], [N.len + 0.08, N.w * 0.86, N.h * 0.86, cn * 0.86]], { parent: neckP, rx: rad(90), tint: coat, paint: (P, Sx) => Sx.fill(P, coat) });
  const Hd = S.head, kh = Hd.chamfer ?? 0.56, sec = ([z, w, hh, cy]) => [z, w, hh, kh * Math.min(w, hh), 0, -cy];
  const [zw, ww, hw, yw] = Hd.wide, [zm, wm, hm, ym] = Hd.base, [zt, wt, ht, yt] = Hd.tip;
  const skull = K.tube(`${name} head`, [Hd.back, Hd.wide, Hd.base, Hd.tip].map(sec), { parent: head, rx: rad(90), capTop: true, capBottom: true, tint: coat, paint: (P, Sx) => {
    // the muzzle is light all round, its front too; the roof of the mouth shows when the jaw drops
    Sx.fill(P, (f) => (f.kind === 'cap' ? (f.side === 'top' ? light : coat) : f.i === 2 ? (f.side === 'f' ? mouthC : light) : coat));
    Sx.layer(P, light, (c, f) => { if (f.kind === 'cap' || f.i !== 1 || f.side === 'f') return; c.fillRect(-9, f.Y(zm - (Hd.lap ?? 0.07)), 18, 9); }, { lip: 0.5, shadow: 0.5 });      // the muzzle's paper laps back over the face
    Sx.print(P, (c, f) => {
      if (f.side === 'top') {       // the muzzle's front: two nostrils and a smile
        c.fillStyle = S.nostril || shade(light, -0.5); for (const sx of [-1, 1]) D2.ell(c, sx * wt * 0.42, ht * 0.3, wt * 0.13, ht * 0.2, sx * 0.5);
        c.strokeStyle = shade(light, -0.5); c.lineWidth = 0.018; c.lineCap = 'round'; c.beginPath(); c.moveTo(-wt * 0.5, -ht * 0.42); c.quadraticCurveTo(0, -ht * 0.84, wt * 0.5, -ht * 0.42); c.stroke();
      }
      if (S.cheek !== null && f.kind !== 'cap' && f.i === 1 && (f.side === 'r' || f.side === 'l')) { const up = f.side === 'r' ? 1 : -1; c.fillStyle = S.cheek || '#ee9a98'; D2.ell(c, -up * hw * 0.3, f.L * 0.52, hw * 0.3, f.L * 0.24); }      // a storybook cheek
    });
    if (Hd.draw) Hd.draw(P, Sx);
  } });
  K.glue(G1, trunk, neck, skull);       // the neck turns in the chest and the head on the neck: real joints

  // the eyes: replacement cards on the face's two upper slopes
  const LOOKS = { ...QUAD_FACES, ...(S.looks || {}) }, names = S.faces || ['kind'], kinds = [...new Set(names.map((n) => { if (!LOOKS[n]) throw new Error(`cast: ${name} has no look "${n}" (QUAD_FACES, or the spec's looks)`); return LOOKS[n].eyes; }))];
  const eyeSets = ['bl', 'br'].map((side) => {
    const seat = K.seat(skull, (f) => f.side === side && f.i === 1), f = seat.userData.facet, p = f.poly, mid = (k) => [lerp((p[0][0] + p[1][0]) / 2, (p[3][0] + p[2][0]) / 2, k), lerp(p[0][1], p[3][1], k)];
    const o = mid(S.eye?.at ?? 0.46), far = mid(1), near = mid(0), Ls = Math.hypot(far[0] - near[0], far[1] - near[1]), tx = (far[0] - near[0]) / Ls, ty = (far[1] - near[1]) / Ls, up = side === 'br' ? 1 : -1;
    const E = { r: S.eye?.r ?? 0.24 * Ls, white: S.eye?.white ?? '#fff6e4', pupil: S.eye?.pupil ?? '#2b1a12', patch: S.eye?.patch ?? mix(coat, lit, 0.8), arc: S.eye?.arc ?? '#fff6e4', lid: S.eye?.lid ?? mix(coat, lit, 0.8) };
    return K.faces(kinds, (kind) => K.piece((c, ink) => { c.save(); c.transform(tx, ty, up * ty, -up * tx, o[0], o[1]); drawEye(c, ink, kind, E); c.restore(); }, 0.7, f.L + 0.14, `${name} eye ${side} ${kind}`, { layer: { depth: 0.16 }, soft: 0.06, res: 520 }),
      { parent: seat, z: 0.008, thick: 0.014, name: `${name} eye ${side}`, back: false, tint: E.patch, rim: 0.004, k: 1.3 });
  });

  // the lower jaw hangs under the muzzle on a hinge, parallel to the muzzle's underside when it is shut
  const J = { len: (zt - zm) * 0.92, open: 30, ...(S.jaw || {}) }, jh = hm * 0.24, jawRest = Math.atan2((yt - ht) - (ym - hm), zt - zm);
  const jawP = pivot(head, 0, ym - hm - 0.014, zm + 0.02, `${name} jaw`);
  K.tube(`${name} jaw`, [[0, wm * 0.84, jh, wm * 0.2, 0, jh], [J.len * 0.66, lerp(wm, wt, 0.66) * 0.84, jh * 0.94, wm * 0.18, 0, jh * 0.94], [J.len, wt * 0.8, jh * 0.7, wt * 0.24, 0, jh * 0.7]], { parent: jawP, rx: rad(90), capTop: true, capBottom: true, tint: light,
    paint: (P, Sx) => { Sx.fill(P, (f) => (f.side === 'b' ? mouthC : light)); Sx.print(P, (c, f) => { if (f.side !== 'b') return; c.fillStyle = tongueC; D2.ell(c, 0, f.i ? f.L * 0.1 : f.L * 0.75, f.hw * 0.62, f.i ? f.L * 0.9 : f.L * 0.5); }); } });

  // ---- horns: each a little curved cone (the same sheet twice: the left one is the right one turned about its own axis) ---------
  let horns = [];
  if (S.horns) {
    const Ho = { len: 0.36, r: 0.075, x: ww * 0.66, y: yw + hw - 0.08, z: -0.1, out: 56, curve: 0.5, color: '#efe1c0', ...S.horns }, r = Ho.r, cv = Ho.curve * Ho.len;
    const rings = [[0, r, r, r * 0.4], [Ho.len * 0.36, r * 0.86, r * 0.86, r * 0.34, -cv * 0.12], [Ho.len * 0.7, r * 0.6, r * 0.6, r * 0.24, -cv * 0.46], [Ho.len, 0.012, 0.012, 0, -cv]];
    let mats = null;
    horns = [-1, 1].map((sx) => { const p = pivot(head, sx * Ho.x, Ho.y, zw + Ho.z, `${name} horn ${sx}`); p.rotation.z = -sx * rad(Ho.out); const q = pivot(p, 0, 0, 0, ''); if (sx < 0) q.rotation.y = Math.PI;
      const m = K.tube(`${name} horn ${sx}`, rings, { parent: q, tint: Ho.color, materials: mats, paint: garment({ color: Ho.color, blocks: [[-9, shade(Ho.color, -0.1)], [Ho.len * 0.14, Ho.color], [Ho.len * 0.74, mix(Ho.color, '#a08a6a', 0.4)]] }) }); mats = m.material; K.glue(G1, m); return m; });
  }

  // ---- ears: a leaf folded in a V along its midrib, the inner colour inside; they stand out sideways ----------------------------
  const Er = { h: 0.3, w: 0.115, d: 0.06, x: ww - 0.03, y: yw + hw * 0.34, z: -0.14, droop: 12, fwd: 14, ...(S.ears || {}) };
  let earMats = null;
  const ears = [-1, 1].map((sx) => {
    const p = pivot(head, sx * Er.x, Er.y, zw + Er.z, `${name} ear ${sx}`);
    const Bk = V(0, 0, -Er.d), Ap = V(0, Er.h, -Er.d * 0.15), side = (s) => { const B = V(s * Er.w * 0.62, 0.02, Er.d * 0.5); return [B, Bk.clone().addScaledVector(Ap.clone().sub(Bk), 0.5).addScaledVector(B.clone().sub(Bk), 1.5)]; };
    const [Bo, Mo] = side(1), [Bi, Mi] = side(-1);
    const m = K.sheet(`${name} ear ${sx}`, [facet([Bk, Ap, Mo, Bo], { cut: [false, true, true, true] }), facet([Bk, Bi, Mi, Ap], { cut: [true, true, true, false] })], { parent: p, tint: coat, inside: innerC, thick: 0.018, materials: earMats, paint: (P, Sx) => Sx.fill(P, coat) });
    earMats = m.material; K.glue(G1, m);
    return p;
  });
  const earPose = (back = 0) => ears.forEach((e, i) => { const sx = i ? 1 : -1; e.rotation.set(0, -sx * rad(Er.fwd - back), -sx * rad(90 + Er.droop + back * 0.4), 'YZX'); });

  // ---- a lock of hair on the forehead: a little flattened cone lying forward between the horns ----------------------------------
  if (S.tuft) {
    const Tu = { len: 0.24, w: 0.11, d: 0.05, color: deep, z: -0.06, ...S.tuft }, slope = Math.atan2((yw + hw) - (ym + hm), zm - zw);
    const tp = pivot(head, 0, yw + hw + Tu.d * 0.45, zw + Tu.z, `${name} tuft`); tp.rotation.x = Math.PI / 2 + slope;
    K.glue(G1, K.tube(`${name} tuft`, [[-0.04, Tu.w * 0.8, Tu.d * 0.8, Tu.d * 0.45], [Tu.len * 0.3, Tu.w, Tu.d, Tu.d * 0.55], [Tu.len * 0.7, Tu.w * 0.6, Tu.d * 0.8, Tu.d * 0.4], [Tu.len, 0.012, 0.012, 0]], { parent: tp, capBottom: true, tint: Tu.color, paint: (P, Sx) => Sx.fill(P, Tu.color) }));
  }

  // ---- the tail: a thin rolled strip hanging from the rump, a tuft at its end ---------------------------------------------------
  let tailP = null, tailHang = 0;
  if (S.tail) {
    const r0 = Tr.rings[0], t = { at: [0, r0[3] + r0[2] * 0.6, r0[0] - 0.05], len: 0.75, w: 0.032, tuft: 0.085, hang: 12, color: deep, ...S.tail }; tailHang = t.hang;
    tailP = pivot(body, t.at[0], t.at[1] - bodyY, t.at[2], `${name} tail`);
    const rings = t.tuft ? [[-t.len, 0.012, 0.012, 0], [-t.len * 0.9, t.tuft * 0.82, t.tuft * 0.7, t.tuft * 0.3], [-t.len * 0.78, t.tuft, t.tuft * 0.84, t.tuft * 0.36], [-t.len * 0.64, t.w * 1.1, t.w * 1.1, t.w * 0.44], [0.04, t.w, t.w, t.w * 0.4]] : [[-t.len, t.w * 0.7, t.w * 0.7, t.w * 0.3], [0.04, t.w, t.w, t.w * 0.4]];
    K.glue(G1, K.tube(`${name} tail`, rings, { parent: tailP, capTop: true, capBottom: !t.tuft, tint: coat, paint: garment({ color: coat, blocks: t.tuft ? [[-9, t.color], [-t.len * 0.65, coat]] : [[-9, coat]] }) }));
  }

  // ---- how it moves ------------------------------------------------------------------------------------------------------------
  const stepLen = (S.step ?? 0.75) * L, runLen = (S.runStep ?? 1.3) * L, kneeMax = rad(S.kneeMax ?? 80), bobK = S.bob ?? 0.4, bendOf = [S.hindBend ?? -1, S.hindBend ?? -1, 1, 1];
  const zH = Lg.hindZ, zF = Lg.foreZ, jawMax = rad(J.open);
  let jawNow = 0;
  /** Two-bone IK: the ankle at (dz ahead, dy below) of the hip -> [thigh forward, joint bend] (rad); bend 1 = a knee (the shin folds back), -1 = a hock. */
  const reach = (dz, dy, bend) => {
    const D = clamp(Math.hypot(dz, dy), Math.abs(Lg.thigh - Lg.shin) + 1e-3, L - 1e-4);
    const Kn = Math.min(kneeMax, Math.PI - Math.acos(clamp((Lg.thigh ** 2 + Lg.shin ** 2 - D * D) / (2 * Lg.thigh * Lg.shin), -1, 1)));
    const off = Math.acos(clamp((Lg.thigh ** 2 + D * D - Lg.shin ** 2) / (2 * Lg.thigh * D), -1, 1));
    return bend > 0 ? [Math.atan2(dz, -dy) + off, Kn] : [Math.atan2(dz, -dy) - off, -Kn];
  };
  function pose(p = {}) {
    const st = { lean: 0, sway: p.sway ?? 0, twist: p.twist ?? 0, q: 0, env: 0, run: false };
    let hip = [L, L], F = [0, 1, 2, 3].map(() => ({ z: 0, y: 0, pitch: 0 }));
    if (p.gait && p.gait.total > 0.02) {
      const s = p.gait.s / sc, D = p.gait.total / sc, v = p.gait.total / Math.max(0.05, p.gait.T) / sc, run = !!p.gait.run || v / stepLen > (S.runAt ?? 3.8);
      const G = gaitAt(s, D, run ? { L, step: runLen, rho: 0.62, lift: S.runLift ?? 0.26, fly: 0.05 } : { L, step: stepLen, lift: p.gait.lift ?? S.stepLift ?? 0.2 });
      F = [G.feet[0], G.feet[1], G.feet[1], G.feet[0]]; hip = [G.hip, G.hip];      // the diagonal pairs move together: it starts and ends standing square
      st.q = G.q; st.env = G.env; st.run = run; st.sway += 0.4 * G.q * G.env; st.twist -= 1.2 * G.q * G.env;
    }
    const cr = Array.isArray(p.crouch) ? p.crouch : [p.crouch ?? 0, p.crouch ?? 0];
    hip = hip.map((h, k) => h - cr[k] * L);
    // the trunk rides on the two pairs of hips (it takes only a part of their rise and fall: the legs slide a little inside it)
    const yH = (hip[0] + cr[0] * L - L) * bobK - cr[0] * L, yF = (hip[1] + cr[1] * L - L) * bobK - cr[1] * L, pitch = Math.atan2(yF - yH, zF - zH);
    hop.position.set((p.dx ?? 0) / sc, (p.y ?? 0) / sc, (p.dz ?? 0) / sc);
    body.position.y = bodyY + yH + (yF - yH) * (0 - zH) / (zF - zH); body.rotation.set(-pitch, rad(st.twist), rad(st.sway), 'YXZ'); st.lean = -pitch * 180 / Math.PI;
    for (let i = 0; i < 4; i++) {
      const h = hip[i < 2 ? 0 : 1], [a, Kn] = reach(F[i].z, F[i].y - h, bendOf[i]);
      legs[i].position.y = Lg.foot + h; legs[i].rotation.x = -a; knees[i].rotation.x = Kn;
      feet[i].rotation.x = clamp((a - Kn) + rad(F[i].pitch) * (S.footRoll ?? 0.6), -0.7, 0.7);       // a planted hoof lies flat
    }
    const yaw = p.headYaw ?? 0, nod = (S.nod ?? 2) * st.env * (2 * Math.abs(st.q) - 1);
    neckP.rotation.set(rad(-N.up + (p.neck ?? 0)), rad(yaw * 0.55), 0, 'YXZ');
    head.rotation.set(rad((Hd.pitch ?? 0) + (p.headPitch ?? 0) + nod), rad(yaw * 0.45), rad(p.headRoll ?? 0), 'YXZ');
    earPose(p.ears ?? 0);
    if (tailP) tailP.rotation.set(rad(tailHang + (p.tailUp ?? 0)) + pitch, 0, rad((p.tail ?? 0) + 7 * st.q * st.env), 'ZXY');
    jawP.rotation.x = -jawRest + (p.jaw != null ? jawMax * p.jaw : jawNow);
    return st;
  }
  const show = (kind) => { for (const e of eyeSets) e.show(kind); };
  show(LOOKS[names[0]].eyes);
  const R = { group: g, hop, body, neck: neckP, head, hands: [], legs, knees, feet, tail: tailP, hipY, pose, L, stepLen, runLen };
  return figureApi({ K, R, S, name, worn, extras: { ears, jaw: jawP, horns, trunk, skull }, face: null, names,
    points: [[0, lerp(yw + hw, ym + hm, 0.5) + 0.02, lerp(zw, zm, 0.5)], [-ww * 0.62, yw + hw * 0.3, lerp(zw, zm, 0.4)], [ww * 0.62, yw + hw * 0.3, lerp(zw, zm, 0.4)], [0, yt - ht * 0.6, zt + 0.02]],
    onFace(n, open, level) { const f = LOOKS[n]; show(f.eyes); jawNow = jawMax * (open ? lerp(f.jaw, f.talk, 0.5 + 0.5 * level) : f.jaw); jawP.rotation.x = -jawRest + jawNow; } });
}
