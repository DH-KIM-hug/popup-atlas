// cast / animal: a standing storybook animal with a muzzle (a wolf, a fox, a dog, a bear, a mouse), built from a spec
// (see buildAnimal) on the same rig as a person. What makes it the animal is folded paper too:
//   the head   one sheet rolled along the nose: the back of the skull, the cheeks at their widest, the face sloping in
//              to the muzzle, the muzzle to its tip. It is a head from every side: a snout in profile, a wedge from above
//   the eyes   replacement cards glued on the two upper slopes of the face (they look forward AND sideways); the brow
//              and the lid are on the card, so the eyes carry the expression
//   the jaw    a second sheet on a hinge under the muzzle: it opens with the voice, wide for a roar; a tongue on a pin
//   the rest   ears folded in a V (fur outside, the inner colour inside), cheek fur as cut cards, a nose block, two
//              fangs, a tail rolled round its own length, big paws, a belly panel
import * as THREE from 'three';
import { paperKit, pivot, facet, rad, lerp, D2, shade, mix, blob, line } from './paper.js';
import { makeRig } from './rig.js';
import { garment, buildArms, buildLegs } from './parts.js';
import { figureApi } from './person.js';

/** Expressions: the eyes card, the jaw (0 shut .. 1 wide) at rest and on a loud syllable, the tongue out. */
export const ANIMAL_FACES = {
  normal:    { eyes: 'round', jaw: 0.05, talk: 0.5 },
  sly:       { eyes: 'sly',   jaw: 0.0,  talk: 0.42 },
  lick:      { eyes: 'sly',   jaw: 0.34, talk: 0.34, tongue: 1 },
  grin:      { eyes: 'arc',   jaw: 0.36, talk: 0.6 },
  roar:      { eyes: 'wide',  jaw: 1.0,  talk: 1.0 },
  surprised: { eyes: 'wide',  jaw: 0.5,  talk: 0.66 },
  scared:    { eyes: 'fear',  jaw: 0.45, talk: 0.7 },
  sleep:     { eyes: 'shut',  jaw: 0.06, talk: 0.36 },
};

/** One eye on its card: x runs along the face's slope toward the muzzle (the eye's inner corner), y toward the top of
 *  the head. E = { r (the eye's half length), color, fur, deep, light }. */
function drawEye(c, ink, kind, E) {
  const r = E.r, ink2 = '#2b1a12', lid = shade(E.fur, -0.16);
  c.fillStyle = ink(E.light); blob(c, [[-r * 1.3, 0], [-r * 1.05, r * 0.86], [r * 0.2, r * 0.82], [r * 1.5, r * 0.44], [r * 2.15, 0], [r * 1.5, -r * 0.44], [r * 0.2, -r * 0.82], [-r * 1.05, -r * 0.86]]);     // the light patch round the eye
  const ball = (kx = 1, ky = 1) => { c.fillStyle = ink(E.color, 'print'); D2.ell(c, 0, 0, r * kx, r * 0.66 * ky); c.strokeStyle = ink(shade(E.fur, -0.5), 'print'); c.lineWidth = r * 0.11; c.beginPath(); c.ellipse(0, 0, r * kx, r * 0.66 * ky, 0, 0, 7); c.stroke(); };
  const pupil = (px, py, k) => { c.fillStyle = ink(ink2, 'print'); D2.ell(c, px * r, py * r, r * 0.3 * k, r * 0.44 * k); c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, (px - 0.14) * r, (py + 0.18) * r, r * 0.1, r * 0.1); };
  const brow = (y0, y1, w = 0.26) => line(c, ink, E.deep, r * w, [[-r * 1.0, y0 * r], [r * 0.2, (y0 + y1) / 2 * r + r * 0.06], [r * 1.25, y1 * r]]);
  if (kind === 'round') { ball(); pupil(0.1, 0, 1); brow(0.98, 0.8); }
  else if (kind === 'sly') {         // a heavy lid, the pupil to the nose side: he is up to something
    ball(); pupil(0.34, -0.1, 0.9);
    c.fillStyle = ink(lid, 'print'); c.beginPath(); c.moveTo(-r * 1.2, r * 0.9); c.lineTo(r * 1.3, r * 0.9); c.lineTo(r * 1.3, -r * 0.02); c.lineTo(-r * 1.2, r * 0.3); c.closePath(); c.fill();
    line(c, ink, shade(E.fur, -0.5), r * 0.16, [[-r * 1.12, r * 0.3], [r * 1.2, -r * 0.02]], false); brow(1.02, 0.52, 0.3);
  }
  else if (kind === 'wide') { ball(1.08, 1.22); pupil(0.05, 0, 0.72); brow(1.12, 1.0); }
  else if (kind === 'fear') { ball(1.08, 1.22); pupil(0.05, -0.1, 0.5); brow(0.86, 1.14); }
  else if (kind === 'arc') { line(c, ink, ink2, r * 0.3, [[-r * 0.9, -r * 0.2], [r * 0.05, r * 0.72], [r * 1.0, -r * 0.2]]); brow(1.0, 0.86); }
  else if (kind === 'shut') { line(c, ink, ink2, r * 0.26, [[-r * 0.9, r * 0.12], [r * 0.05, -r * 0.5], [r * 1.0, r * 0.12]]); brow(0.84, 0.74); }
}

/**
 * buildAnimal(H, spec) -> a figure (person.js figureApi). spec, in the model's own units (2 tall; `height` on stage):
 *   name, height, seed, fur, furDeep, belly (the light fur: chest, lips, paws), inner (inside the ears), nose, cheek
 *   legs  { thigh, shin, foot, hipX, w, ankle, thighW, shoe { len, w, heel } (the paw) }
 *   arms  { x, y, upper, fore, w, wF, hand, handLen, out }
 *   body  [{ name, rings, paint, tint, wear, capBottom }]   (the fur body first; clothes the tale puts on after it)
 *   neck  the height the head turns at
 *   head  { back, wide, base, tip }  four sections along the nose, each [z (forward of the neck), half width, half
 *         height, the centre's height]: the back of the skull, the cheeks, the muzzle's base, the muzzle's tip.
 *         A long tip = a wolf or a fox, a short blunt one = a bear or a pig, a small pointed one = a mouse
 *   jaw { len, open (deg, wide open) }   ears { h, w, x, tilt }   eye { color, r, at }   ruff (cheek fur: its
 *   length, 0 = none)   tail { at [x, y, z], len, w, up (deg), tip (colour) }
 *   cap { color, frill, band, dots, w, frillW, wear }  a frilled cap between the ears, for the tale to put on
 *   faces [the names from ANIMAL_FACES the tale uses]   looks { name: { eyes, jaw, talk, tongue } } the tale's own
 *   expressions, over ANIMAL_FACES   fangs: false (a gentle animal has none)
 *   and how it moves (rig.js makeRig): stoop, step, stepLift, runStep, runAt, runLift, runLean, armSwing, neckBend,
 *   kneeMax. Extra pose keys: lick (-1..1, the tongue across the lips), ears (deg back), jaw (0..1, over the face's)
 */
export function buildAnimal(H, spec) {
  const S = spec, name = S.name || 'animal', K = paperKit(H, { T: 0.028, ppu: S.ppu ?? 240, seed: S.seed ?? 6000 });
  const Lg = S.legs, A = S.arms, T = K.T, fur = S.fur, deep = S.furDeep || shade(fur, -0.14), light = S.belly || '#e6e0d6', innerC = S.inner || '#d8a8a0', noseC = S.nose || '#2a2c3a', mouthC = '#8a2a26', tongueC = '#f08f88';
  const R = makeRig(name, { scale: S.height / 2, thigh: Lg.thigh, shin: Lg.shin, foot: Lg.foot, hipX: Lg.hipX, shoulderX: A.x, shoulderY: A.y, shoulderZ: A.z ?? 0, upper: A.upper, fore: A.fore, neckY: S.neck, neckZ: S.neckZ ?? 0,
    armOut: A.out ?? 12, raiseOut: A.raiseOut ?? 24, step: S.step, stepLift: S.stepLift, footRoll: S.footRoll, kneeMax: S.kneeMax, runStep: S.runStep, runAt: S.runAt, runLift: S.runLift, runLean: S.runLean, carryYaw: 30, stoop: S.stoop ?? 0, neckBend: S.neckBend, armSwing: S.armSwing, seatR: (Lg.thighW ?? 0.08) + 0.01, tail: S.tail ? S.tail.at : null, tailUp: 0 });
  const worn = {}, wearable = (key, ...ms) => { if (key) (worn[key] ||= []).push(...ms); return ms[0]; };

  buildLegs(K, R, name, { color: fur, thighColor: fur, ...Lg, shoe: { color: light, sole: shade(light, -0.12), toe: shade(light, -0.3), topW: 0.72, topL: 0.6, ...(Lg.shoe || {}) } });
  for (const b of S.body) wearable(b.wear, K.tube(`${name} ${b.name}`, b.rings, { lift: R.hipY, parent: R.pelvis, paint: b.paint, tint: b.tint ?? fur, capTop: b.capTop ?? false, capBottom: b.capBottom ?? false }));
  buildArms(K, R, name, { sleeve: fur, skin: light, pads: shade(light, -0.25), ...A });
  const neck = K.tube(`${name} neck`, [[S.neck - 0.1, 0.09, 0.085, 0.036], [S.neck - 0.012, 0.08, 0.075, 0.032]], { lift: R.hipY, parent: R.pelvis, tint: fur, paint: (P, Sx) => Sx.fill(P, fur) });

  // ---- the tail: a spindle rolled round its own length, a dark tip --------------------------------------------------------------
  if (S.tail) {
    const t = S.tail, L = t.len, w = t.w;
    K.tube(`${name} tail`, [[0, w * 0.34, w * 0.34, w * 0.14], [L * 0.24, w * 0.86, w * 0.8, w * 0.36], [L * 0.52, w, w * 0.92, w * 0.42, 0, -L * 0.03], [L * 0.8, w * 0.7, w * 0.66, w * 0.3, 0, -L * 0.1], [L, 0.012, 0.012, 0, 0, -L * 0.2]], { parent: R.tail, rx: -rad(t.up ?? 112), tint: fur,
      paint: garment({ color: fur, blocks: [[-9, fur], [L * 0.74, t.tip ?? deep]], draw: (P, Sx) => Sx.print(P, (c, f) => { c.strokeStyle = deep; c.globalAlpha = 0.5; c.lineWidth = 0.012; c.lineCap = 'round'; if (f.i > 0 && f.i < 3) for (const x of [-0.4, 0.4]) { c.beginPath(); c.moveTo(x * f.hw, f.L * 0.2); c.lineTo(x * f.hw * 1.3, f.L * 0.7); c.stroke(); } }) }) });
  }

  // ---- the head: one sheet rolled along the nose (the sheet's "up" is forward: it is laid over on its face) ----------------------
  const Hd = S.head, head = R.head, sec = ([z, w, hh, cy]) => [z, w, hh, 0.5 * Math.min(w, hh), 0, -cy];
  const [zw, ww, hw, yw] = Hd.wide, [zm, wm, hm, ym] = Hd.base, [zt, wt, ht, yt] = Hd.tip;
  const across = (f, k0, k1) => { const p = f.poly, at = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; return [at(p[0], p[1], k0), at(p[0], p[1], k1), at(p[3], p[2], k1), at(p[3], p[2], k0)]; };      // a band across a facet, from its first side
  const quad = (c, q) => { c.beginPath(); q.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
  const skull = K.tube(`${name} head`, [Hd.back, Hd.wide, Hd.base, Hd.tip].map(sec), { parent: head, rx: rad(90), capTop: true, capBottom: true, tint: fur, paint: (P, Sx) => {
    // under the head and the lips are light; the roof of the mouth shows when the jaw drops
    Sx.fill(P, (f) => (f.kind === 'cap' ? (f.side === 'top' ? light : fur) : f.side === 'f' ? (f.i === 2 ? mouthC : light) : f.side === 'fr' || f.side === 'fl' ? light : fur));
    Sx.layer(P, light, (c, f) => {       // the muzzle's sides light below, the cheeks' lower edge light
      if (f.kind === 'cap' || f.i < 1 || f.poly.length < 4) return; const k = f.i === 2 ? 0.52 : 0.3;
      if (f.side === 'r') quad(c, across(f, -0.3, k)); else if (f.side === 'l') quad(c, across(f, 1 - k, 1.3));
    }, { lip: 0.5, shadow: 0.5 });
    Sx.layer(P, deep, (c, f) => { if (f.side === 'b' && f.poly.length === 4) quad(c, across(f, 0.26, 0.74)); }, { lip: 0.4, shadow: 0.5 });       // a darker stripe from the crown down the muzzle
    Sx.print(P, (c, f) => {
      if (f.kind === 'cap' || f.poly.length < 4) return;
      if (f.i === 1 && (f.side === 'r' || f.side === 'l')) { const [a, b, cc, d] = across(f, f.side === 'r' ? 0.34 : 0.66, f.side === 'r' ? 0.34 : 0.66); c.fillStyle = S.cheek || '#e9a8a0'; D2.ell(c, lerp(a[0], d[0], 0.45), lerp(a[1], d[1], 0.45), hw * 0.22, hw * 0.16); void b; void cc; }      // a storybook cheek
      if (f.i === 2 && (f.side === 'fr' || f.side === 'fl')) { c.fillStyle = shade(light, -0.4); for (const [k, s] of [[0.5, 0.3], [0.35, 0.48], [0.6, 0.6]]) { const q = across(f, k, k); D2.ell(c, lerp(q[0][0], q[3][0], s), lerp(q[0][1], q[3][1], s), 0.009, 0.009); } }      // whisker dots
    });
  } });
  K.glue(K.slot(), skull, neck);       // the head turns on the neck: one joint
  // the nose: a dark block on the muzzle's tip
  K.tube(`${name} nose`, [[zt + 0.006, wt * 0.6, ht * 0.56, wt * 0.24, 0, -(yt + ht * 0.4)], [zt + 0.055, wt * 0.64, ht * 0.6, wt * 0.26, 0, -(yt + ht * 0.4)], [zt + 0.085, wt * 0.36, ht * 0.34, wt * 0.15, 0, -(yt + ht * 0.34)]], { parent: head, rx: rad(90), capTop: true, tint: noseC,
    paint: (P, Sx) => { Sx.fill(P, noseC); Sx.print(P, (c, f) => { if (f.side === 'b' && f.i === 0) { c.fillStyle = 'rgba(255,255,255,0.3)'; D2.ell(c, -f.hw * 0.3, f.L * 0.5, f.hw * 0.32, f.L * 0.2); } }); } });

  // the eyes: replacement cards on the face's two upper slopes
  const LOOKS = { ...ANIMAL_FACES, ...(S.looks || {}) }, names = S.faces || Object.keys(ANIMAL_FACES), kinds = [...new Set(names.map((n) => { if (!LOOKS[n]) throw new Error(`cast: ${name} has no look "${n}" (ANIMAL_FACES, or the spec's looks)`); return LOOKS[n].eyes; }))];
  const eyeSets = ['bl', 'br'].map((side) => {
    const seat = K.seat(skull, (f) => f.side === side && f.i === 1), f = seat.userData.facet, p = f.poly, mid = (k) => [lerp((p[0][0] + p[1][0]) / 2, (p[3][0] + p[2][0]) / 2, k), lerp(p[0][1], p[3][1], k)];
    const o = mid(S.eye?.at ?? 0.4), far = mid(1), near = mid(0), L = Math.hypot(far[0] - near[0], far[1] - near[1]), tx = (far[0] - near[0]) / L, ty = (far[1] - near[1]) / L, up = side === 'br' ? 1 : -1;
    const E = { r: S.eye?.r ?? 0.2 * L, color: S.eye?.color ?? '#e8b838', fur, deep, light: mix(fur, light, 0.6) };
    return K.faces(kinds, (kind) => K.piece((c, ink) => { c.save(); c.transform(tx, ty, up * ty, -up * tx, o[0], o[1]); drawEye(c, ink, kind, E); c.restore(); }, 0.6, f.L + 0.1, `${name} eye ${side} ${kind}`, { layer: { depth: 0.16 }, soft: 0.06, res: 520 }),
      { parent: seat, z: 0.008, thick: 0.014, name: `${name} eye ${side}`, back: false, tint: E.light, rim: 0.004, k: 1.3 });
  });

  // the jaw hangs under the muzzle on a hinge; a tongue on a pin in it; two fangs over the lip
  const J = { len: (zt - zm) * 0.9, open: 40, ...(S.jaw || {}) }, jh = hm * 0.3;
  const jawP = pivot(head, 0, ym - hm - 0.006, zm + 0.02, `${name} jaw`);
  K.tube(`${name} jaw`, [[0, wm * 0.88, jh, wm * 0.2, 0, jh], [J.len * 0.66, lerp(wm, wt, 0.66) * 0.86, jh * 0.9, wm * 0.17, 0, jh * 0.9], [J.len, wt * 0.74, jh * 0.6, wt * 0.24, 0, jh * 0.6]], { parent: jawP, rx: rad(90), capTop: true, capBottom: true, tint: light,
    paint: (P, Sx) => { Sx.fill(P, (f) => (f.side === 'b' ? mouthC : light)); Sx.print(P, (c, f) => { if (f.side !== 'b') return; c.fillStyle = tongueC; D2.ell(c, 0, f.i ? f.L * 0.1 : f.L * 0.75, f.hw * 0.62, f.i ? f.L * 0.9 : f.L * 0.5); }); } });
  if (S.fangs !== false) {       // two fangs over the lip (fangs: false for a gentle animal)
    const fangP = K.piece((c, ink) => { c.fillStyle = ink('#fffaf0'); blob(c, [[-0.024, 0.07], [0.024, 0.07], [0.013, 0.025], [0, 0], [-0.013, 0.025]], 0.6); }, 0.1, 0.08, `${name} fang`, { layer: { depth: 0.1 }, soft: 0 });
    for (const sx of [-1, 1]) K.card(fangP, { parent: head, x: sx * (lerp(wm, wt, 0.72) + 0.012), y: lerp(ym - hm, yt - ht, 0.72) - 0.058, z: lerp(zm, zt, 0.72), ry: sx * rad(64), thick: 0.012, name: `${name} fang ${sx}`, tint: '#fffaf0', rim: 0.003 });
  }
  const tongueP = pivot(jawP, 0, 0.008, J.len * 0.3, `${name} tongue`);
  const tongue = K.card(K.piece((c, ink) => { c.fillStyle = ink(tongueC); blob(c, [[-0.05, 0], [-0.062, 0.14], [-0.036, 0.24], [0.036, 0.24], [0.062, 0.14], [0.05, 0]], 0.8); line(c, ink, shade(tongueC, -0.2), 0.008, [[0, 0.04], [0, 0.19]], false); }, 0.16, 0.26, `${name} tongue`, { layer: { depth: 0.15 }, soft: 0.06 }), { parent: tongueP, rx: rad(90), thick: 0.012, name: `${name} tongue`, tint: tongueC, rim: 0.003 });
  tongue.visible = false;

  // the cheek fur: two cut cards swept back from the cheeks
  if (S.ruff !== 0) {
    const rl = S.ruff ?? 0.24, ruff = (sx) => K.piece((c, ink) => {
      const P0 = [[-0.12, 0.02], [-0.12, 0.33], [-0.12 + rl * 0.8, 0.37], [-0.12 + rl * 0.42, 0.27], [-0.12 + rl, 0.22], [-0.12 + rl * 0.5, 0.15], [-0.12 + rl * 0.86, 0.06], [-0.12 + rl * 0.34, 0.05]].map(([x, y]) => [sx * x, y]);
      c.fillStyle = ink(fur); blob(c, P0, 0.3);
      c.fillStyle = ink(mix(fur, light, 0.7)); blob(c, P0.map(([x, y]) => [sx * (-0.12 + (sx * x + 0.12) * 0.56), 0.19 + (y - 0.19) * 0.62]), 0.3);
    }, 0.7, 0.4, `${name} ruff ${sx}`, { layer: { depth: 0.2 } });
    for (const sx of [-1, 1]) K.card(ruff(sx), { parent: head, x: sx * (ww + 0.008 + 0.12 * Math.cos(rad(30))), y: yw - 0.2, z: zw - 0.12 * Math.sin(rad(30)) - 0.01, ry: sx * rad(30), name: `${name} ruff ${sx}`, tint: fur });
  }

  // ---- the ears: each folded in a V, fur outside, the inner colour inside ------------------------------------------------------
  const Er = { h: 0.3, w: 0.085, x: 0.24, tilt: 20, ...(S.ears || {}) }, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ears = [-1, 1].map((sx) => {
    const p = pivot(head, sx * Er.x, yw + hw - 0.022, zw - 0.03, `${name} ear ${sx}`); p.rotation.set(-0.1, 0, -sx * rad(Er.tilt));
    const Bk = V(0, 0, -Er.w * 0.7), Bo = V(Er.w, 0, Er.w * 0.55), Bi = V(-Er.w, 0, Er.w * 0.55), Ap = V(0, Er.h, -Er.w * 0.1);
    K.sheet(`${name} ear ${sx}`, [facet([Bk, Ap, Bo], { cut: [false, true, true] }), facet([Bk, Bi, Ap], { cut: [true, true, false] })], { parent: p, tint: fur, inside: innerC, thick: 0.018, paint: (P, Sx) => { Sx.fill(P, fur); Sx.print(P, (c, f) => { c.fillStyle = deep; c.beginPath(); const q = f.poly, a = q[0], b = q[1], d = q[2], top = [a, b, d].reduce((m, v) => (v[1] > m[1] ? v : m)); c.arc(top[0], top[1], Er.h * 0.3, 0, 7); c.fill(); }); } });
    return p;
  });

  // ---- a cap the tale puts on (a bonnet, a nightcap): a puffed crown between the ears, a frill standing across the brow ----------
  if (S.cap) {
    const o = S.cap, y0 = yw + hw + 0.004, cw = o.w ?? 0.125, z0 = zw - 0.03, frill = o.frill || o.color;
    const crown = K.tube(`${name} cap`, [[y0, cw * 0.9, cw * 0.96, cw * 0.4, 0, z0], [y0 + 0.05, cw * 1.2, cw * 1.26, cw * 0.52, 0, z0 - 0.005], [y0 + 0.13, cw * 1.16, cw * 1.22, cw * 0.5, 0, z0 - 0.02], [y0 + 0.2, cw * 0.8, cw * 0.86, cw * 0.36, 0, z0 - 0.04], [y0 + 0.235, cw * 0.36, cw * 0.4, cw * 0.16, 0, z0 - 0.05]], { parent: head, capTop: true, tint: o.color,
      paint: garment({ color: o.color, cap: o.color, dots: o.dots ? { color: o.dots, r: 0.012, gap: 0.07 } : null }) });
    const fw = o.frillW ?? 0.21, fh = 0.1, arc = Array.from({ length: 9 }, (_, i) => { const a2 = Math.PI * i / 8; return [-Math.cos(a2) * fw, 0.035 + Math.sin(a2) * fh]; });
    const fp = K.piece((c, ink) => {
      c.fillStyle = ink(frill); for (const [x, y] of arc) D2.ell(c, x, y + 0.03, 0.046, 0.046);                                   // the frill's scallops
      c.fillStyle = ink(o.color); blob(c, [[-fw - 0.02, 0], ...arc.map(([x, y]) => [x, y + 0.012]), [fw + 0.02, 0]], 0.3);
      if (o.band) { c.fillStyle = ink(o.band); c.beginPath(); arc.forEach(([x, y], i) => (i ? c.lineTo(x * 0.97, y - 0.012) : c.moveTo(x * 0.97, y - 0.012))); [...arc].reverse().forEach(([x, y]) => c.lineTo(x * 0.9, y - 0.04)); c.closePath(); c.fill();
        blob(c, [[0, fh + 0.0], [-0.07, fh + 0.045], [-0.075, fh - 0.04], [0, fh - 0.012], [0.075, fh - 0.04], [0.07, fh + 0.045]], 0.3); c.fillStyle = ink(shade(o.band, -0.14)); D2.ell(c, 0, fh + 0.0, 0.022, 0.024); }      // a ribbon and its bow
    }, 2 * fw + 0.2, fh + 0.2, `${name} cap frill`, { layer: { depth: 0.2 } });
    const fc = K.card(fp, { parent: head, y: y0 - 0.075, z: z0 + cw * 1.26 + 0.046, rx: -rad(14), name: `${name} cap frill`, tint: o.color, thick: 0.02 });
    wearable(o.wear || 'cap', crown, fc);
  }

  const jawMax = rad(J.open), show = (kind) => { for (const e of eyeSets) e.show(kind); };
  show(LOOKS[names[0]].eyes);
  return figureApi({ K, R, S, name, worn, extras: { ears, jaw: jawP, tongue: tongueP }, face: null, names,
    points: [[0, lerp(yw + hw, ym + hm, 0.5) + 0.02, lerp(zw, zm, 0.5)], [-ww * 0.6, yw + hw * 0.3, lerp(zw, zm, 0.4)], [ww * 0.6, yw + hw * 0.3, lerp(zw, zm, 0.4)], [0, yt - ht, lerp(zm, zt, 0.8)]],
    onFace(n, open, level) { const f = LOOKS[n]; show(f.eyes); jawP.rotation.x = jawMax * (open ? lerp(f.jaw, f.talk, 0.5 + 0.5 * level) : f.jaw); tongue.visible = !!f.tongue; },
    onPose(p) {
      // the tongue sweeps the lips (p.lick: -1..1 across); the ears lie back a little (p.ears: deg)
      tongueP.rotation.set(-rad(8), rad(30 * (p.lick ?? 0)), 0, 'YXZ'); tongueP.position.z = J.len * (0.42 + 0.26 * Math.abs(p.lick ?? 0));
      ears.forEach((e, i) => e.rotation.set(-0.1 - rad(p.ears ?? 0), 0, (i ? -1 : 1) * rad(Er.tilt + (p.ears ?? 0) * 0.5)));
      if (p.jaw != null) jawP.rotation.x = jawMax * p.jaw;
    } });
}
