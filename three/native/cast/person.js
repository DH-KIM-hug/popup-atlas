// cast / person: a paper person, built from a spec (see buildPerson). The model is a few folded sheets (legs, a
// body of one or more garment tubes, sleeves, a head) with cut cards on them (the face, braids, a trim, a feather):
// a small paper toy that reads from every side, with the face big and in front.
import * as THREE from 'three';
import { paperKit, pivot, rad, clamp, lerp, D2, shade, mix, blob, sym, line, ribbon, clips } from './paper.js';
import { makeRig } from './rig.js';
import { garment, buildArms, buildLegs } from './parts.js';
import { PERSON_FACES, drawFace, INK } from './faces.js';

const HAIRLINE = { long: [0.6, 0.36, 0.08, 0.0], up: [0.64, 0.46, 0.26, 0.14], short: [0.7, 0.5, 0.24, 0.1], bald: [1.1, 1.1, 0.5, 0.4] };

/** The head: one folded sheet with a FLAT front the face card lies on (square cheeks), a round back and a dome that
 *  leans back from the brow; printed with skin and hair (hairline: its height, x the head's, at the four corners from
 *  the front round to the back), a beard round the jaw if it has one. -> the sheet. */
export function buildHead(K, parent, name, Hd, skin) {
  const { w, d, h } = Hd, c = Hd.c ?? 0.5 * Math.min(w, d), cf = Hd.cf ?? 0.035, hl = HAIRLINE[Hd.cut ?? 'long'] || Hd.cut, cv = [hl[0], hl[1], hl[2], hl[3], hl[3], hl[2], hl[1], hl[0]], SI = ['f', 'fr', 'r', 'br', 'b', 'bl', 'l', 'fl'];
  const rings = [[0, w * 0.76, d * 0.86, c * 0.72, 0, d * 0.14, cf], [0.3 * h, w, d, c, 0, 0, cf], [0.66 * h, w, d, c, 0, 0, cf], [0.9 * h, w * 0.8, d * 0.84, c * 0.8, 0, d * 0.16, cf], [h, w * 0.44, d * 0.5, c * 0.44, 0, d * 0.08, cf * 0.6]];
  return K.tube(`${name} head`, rings, { parent, capTop: true, capBottom: true, tint: Hd.hair, paint: (P, S) => {
    const band = (cx, f, a, b2, up) => { cx.beginPath(); cx.moveTo(-9, a); cx.lineTo(-f.hw, a); cx.lineTo(f.hw, b2); cx.lineTo(9, b2); cx.lineTo(9, up); cx.lineTo(-9, up); cx.closePath(); cx.fill(); };
    S.fill(P, (f) => (f.kind === 'cap' && f.side === 'top' ? Hd.hair : skin));
    if (Hd.beard) S.layer(P, Hd.beard, (cx, f) => {       // the beard runs round the jaw and up to the hair in front of the ears
      if (f.kind === 'cap' || !['fl', 'f', 'fr', 'l', 'r'].includes(f.side)) return; const k = SI.indexOf(f.side);
      band(cx, f, f.Y(Math.min(0.5, cv[(k + 7) % 8] + 0.03) * h), f.Y(Math.min(0.5, cv[k] + 0.03) * h), -9);
    }, { lip: 0.5, shadow: 0.6 });
    S.layer(P, Hd.hair, (cx, f) => { if (f.kind === 'cap') return; const k = SI.indexOf(f.side); band(cx, f, f.Y(cv[(k + 7) % 8] * h), f.Y(cv[k] * h), 9); }, { lip: 0.5, shadow: 0.7 });
    if (Hd.hairDeep) S.print(P, (cx, f) => {       // a few strands: the way the hair is combed
      cx.strokeStyle = Hd.hairDeep; cx.lineWidth = 0.01; cx.lineCap = 'round'; cx.globalAlpha = 0.4;
      if (f.side === 'top') { cx.beginPath(); cx.moveTo(0, -0.3); cx.lineTo(0, 0.3); cx.stroke(); return; }
      if (f.kind === 'cap' || f.i < 2 || f.side === 'f' || f.hw < 0.05) return;
      cx.beginPath(); cx.moveTo(0, f.L * 0.2); cx.lineTo(0, f.L * 0.85); cx.stroke();
    });
  } });
}

/**
 * buildPerson(H, spec) -> a figure (see figureApi). spec, in the model's own units (it stands about 2 tall; `height`
 * is its height on stage, so one model unit is height / 2 on stage):
 *   name, height, seed (its prints and tones), skin, ppu (print px per unit, default 240)
 *   legs  { thigh, shin, foot (the ankle's height), hipX, w (half width), ankle, thighW, color (the shin: a stocking,
 *           a trouser leg), thighColor, hidden: true (under a skirt: no thigh is built), boot { color, y (its top) },
 *           shoe { color, len, w, heel, sole, strap, topW, topL, topBack } }
 *   body  [{ name, rings [[y, w, d, c, x, z, cf], ...] (heights from the ground), paint (parts.js garment(..)), tint,
 *            wear, capTop, capBottom }, ...]  tubes on the pelvis from the inside out: a dress, a coat, a cape or a
 *            shawl over it. wear: a name the tale shows and hides it by (fig.wear(name, on)); it starts off unless
 *            spec.wearing lists the name
 *   arms  { x, y, z (the shoulder), upper, fore, w, wF, sleeve, foreColor, cuff { color, h }, hand, handLen,
 *           out (deg at rest), raiseOut }
 *   neck  the height the head turns at (neckZ: its depth)
 *   head  { w, d, h (half width, half depth, height), hair, hairDeep, cut ('long' | 'up' | 'short' | 'bald' | [four
 *           hairline heights x h, from the front round to the back]), plateTop (x h: the face card's top), beard
 *           (its colour), bun: 'top' | 'back', bunR, braids { tie, r, len }, hat { y (x h), h, crown, band, brimW,
 *           feather }, hood { color, trim, wear }, glasses (the frame's colour: a cut card with holes) }
 *   face  { ex, ey, er, my (x the head: the eyes' spacing, height and size, the mouth's height), fringe ('bangs' |
 *           'part' | 'swept' | 'short' | 'none'), beard, wrinkles, nose, cheek, eye, brow, browW, mouthK,
 *           draw(c, ink, F, look, open): the tale's own marks on the face card, over the features (freckles, a tear,
 *           a moustache; F has ex, ey, er, my, w, h in the card's units) }
 *   faces [the names from PERSON_FACES the tale uses] (each is two cards: the mouth shut and open)
 *   looks { name: { eyes, brow, brow2, mouth, talk } }  the tale's own expressions, over PERSON_FACES (faces.js)
 *   and how it moves (rig.js makeRig): stoop, step, stepLift, footRoll, runStep, runAt, runLift, runLean, armSwing,
 *           sitThigh, sitKnee, maxThigh, legTuck, kneeMax, neckBend, carryYaw, leanAt. A skirt (legs.hidden) gets
 *           maxThigh 40 and legTuck 0.45 by itself; a floor-length one also small flat steps, and leans about its hem
 */
export function buildPerson(H, spec) {
  const S = spec, name = S.name || 'person', skin = S.skin || INK.skin, K = paperKit(H, { T: 0.028, ppu: S.ppu ?? 240, seed: S.seed ?? 5000 });
  const Lg = S.legs, A = S.arms, Hd = S.head, T = K.T;
  // a floor-length skirt leaves the shoes no room to lift: small flat steps that stay under the hem
  const legL = Lg.thigh + Lg.shin, hemY = Math.min(...S.body.map((b) => b.rings[0][0])), hemGap = hemY - (Lg.foot - 0.018), long = !!Lg.hidden && hemGap < 0.12 * legL;
  const R = makeRig(name, { scale: S.height / 2, thigh: Lg.thigh, shin: Lg.shin, foot: Lg.foot, hipX: Lg.hipX, shoulderX: A.x, shoulderY: A.y, shoulderZ: A.z ?? 0, upper: A.upper, fore: A.fore, neckY: S.neck, neckZ: S.neckZ ?? 0,
    armOut: A.out ?? 10, raiseOut: A.raiseOut ?? 34, leanAt: S.leanAt ?? (long ? hemY : null), step: S.step ?? (long ? 0.5 : undefined), stepLift: S.stepLift ?? (long ? Math.max(0.02, (hemGap - 0.03) / legL) : undefined), footRoll: S.footRoll ?? (long ? 0.25 : 1), kneeMax: S.kneeMax, runStep: S.runStep, runAt: S.runAt, runLift: S.runLift, runLean: S.runLean, carryYaw: S.carryYaw ?? 32, stoop: S.stoop ?? 0, neckBend: S.neckBend, armSwing: S.armSwing, seatR: (Lg.w ?? 0.05) + 0.01, sitKnee: S.sitKnee, sitThigh: S.sitThigh, maxThigh: S.maxThigh ?? (Lg.hidden ? 40 : null), legTuck: S.legTuck ?? (Lg.hidden ? 0.45 : 1), tail: null });
  const worn = {}, wearable = (key, ...ms) => { if (key) (worn[key] ||= []).push(...ms); return ms[0]; };

  buildLegs(K, R, name, Lg);
  for (const b of S.body) wearable(b.wear, K.tube(`${name} ${b.name}`, b.rings, { lift: R.hipY, parent: R.pelvis, paint: b.paint, tint: b.tint, capTop: b.capTop ?? false, capBottom: b.capBottom ?? false, k: b.k ?? 1 }));
  const neck = K.tube(`${name} neck`, [[S.neck - 0.14 - R.hipY, 0.075, 0.07, 0.03], [S.neck - 0.006 - R.hipY, 0.07, 0.065, 0.028]], { parent: R.pelvis, tint: skin, paint: (P, Sx) => Sx.fill(P, skin) });
  buildArms(K, R, name, { skin, ...A });

  // ---- the head ----------------------------------------------------------------------------------------------------------
  const { w, d, h } = Hd, head = R.head, top = (Hd.plateTop ?? 0.95) * h, zf = d + T / 2 + 0.008;
  const headSheet = buildHead(K, head, name, Hd, skin);
  K.glue(K.slot(), headSheet, neck);       // the head turns on the neck: one joint
  const F = { w, h, top, skin, hair: Hd.hair, hairDeep: Hd.hairDeep, cheek: INK.cheek, eye: INK.eye, brow: Hd.hairDeep || shade(Hd.hair, -0.2), fringe: 'bangs', ...S.face };
  F.ex = (S.face?.ex ?? 0.37) * w; F.ey = (S.face?.ey ?? 0.36) * h; F.er = (S.face?.er ?? 0.085) * h; F.my = (S.face?.my ?? 0.16) * h;
  const drop = F.beard ? 0.2 * h : 0.01, names = S.faces || ['happy'], LOOKS = { ...PERSON_FACES, ...(S.looks || {}) };
  const face = K.faces(names.flatMap((n) => [n, `${n}+`]), (n) => { const open = n.endsWith('+'), look = LOOKS[open ? n.slice(0, -1) : n]; if (!look) throw new Error(`cast: ${name} has no look "${n}" (PERSON_FACES in faces.js, or the spec's looks)`);
    return K.piece((c, ink) => { c.translate(0, drop); drawFace(c, ink, F, look, open); if (F.draw) F.draw(c, ink, F, look, open); c.translate(0, -drop); }, 2 * w + 0.16, top + drop + 0.03, `${name} face ${n}`, { layer: { depth: 0.22 }, soft: 0.1 }); },
  { parent: head, y: -drop, z: zf, name: `${name} face`, back: false, tint: skin, k: 1.15 });
  // a nose: a little folded wedge on the face (a profile needs one)
  { const nr = (S.face?.nose ?? 0.085 * w), ny = F.ey - F.er * 1.1, z0 = zf + T / 2 + 0.002;
    const nose = K.tube(`${name} nose`, [[z0, nr * 1.05, nr * 0.86, nr * 0.4, 0, -ny + nr * 0.1], [z0 + nr * 0.9, nr * 0.86, nr * 0.7, nr * 0.34, 0, -ny], [z0 + nr * 1.5, nr * 0.44, nr * 0.36, nr * 0.18, 0, -ny - nr * 0.1]], { parent: head, rx: rad(90), capTop: true, tint: skin, thick: 0.012, paint: (P, Sx) => Sx.fill(P, shade(skin, -0.07)) });
    K.glue(K.slot(), nose, ...Object.values(face.cards)); }
  const extras = {};
  if (Hd.bun) {       // a bun: a little folded ball on the crown or at the nape
    const r = Hd.bunR ?? 0.13, at = Hd.bun === 'top' ? { y: h * 0.985, z: -d * 0.12, rx: -0.12 } : { y: h * 0.5, z: -d - 0.01, rx: -rad(72) };
    extras.bun = K.tube(`${name} bun`, [[0, r * 0.62, r * 0.62, r * 0.24], [r * 0.55, r, r, r * 0.4], [r * 1.25, r * 0.92, r * 0.92, r * 0.37], [r * 1.7, r * 0.5, r * 0.5, r * 0.2]], { parent: head, ...at, capTop: true, tint: Hd.hair,
      paint: (P, Sx) => { Sx.fill(P, Hd.hair); if (Hd.hairDeep) Sx.print(P, (c, f) => { if (f.kind === 'cap') return; c.strokeStyle = Hd.hairDeep; c.globalAlpha = 0.5; c.lineWidth = 0.01; c.beginPath(); c.moveTo(-f.hw * 0.4, 0); c.lineTo(f.hw * 0.4, f.L); c.stroke(); }); } });
    for (const p of extras.bun.userData.facets) p.userData.card.slot = headSheet.userData.facets[0].userData.card.slot;       // glued on
  }
  let braids = [], onWear = null;
  if (Hd.braids) {    // two braids at the cheeks: each a little rolled sheet (three plaits, a tie, a tuft), so it is a braid from every side
    const r = Hd.braids.r ?? 0.056, L = Hd.braids.len ?? 0.4, tie = Hd.braids.tie || '#d8433a', q = (y, k) => [-L * y, r * k, r * k, r * k * 0.42];
    const rings = [q(1, 0.4), q(0.93, 0.8), q(0.86, 0.5), q(0.79, 0.52), q(0.7, 0.96), q(0.6, 0.66), q(0.48, 1), q(0.36, 0.66), q(0.24, 0.98), q(0.12, 0.62), q(0, 0.3)];
    const paint = garment({ color: Hd.hair, cap: Hd.hair, blocks: [[-9, Hd.hair], [-L * 0.87, tie], [-L * 0.78, Hd.hair]], draw: (P, Sx) => { if (Hd.hairDeep) Sx.print(P, (c, f) => { if (f.kind === 'cap' || f.i < 4) return; c.strokeStyle = Hd.hairDeep; c.globalAlpha = 0.5; c.lineWidth = 0.009; c.lineCap = 'round'; c.beginPath(); c.moveTo(-f.hw, f.L * 0.15); c.lineTo(f.hw, f.L * 0.85); c.stroke(); }); } });
    let mats = null;
    const zBare = d + T + 0.012 + r, zHood = d + T + 0.045 + r;
    braids = [-1, 1].map((sd) => { const p = pivot(head, sd * (w * 0.86), 0.2 * h, zBare, `${name} braid ${sd}`); const m = K.tube(`${name} braid ${sd}`, rings, { parent: p, capTop: true, capBottom: true, tint: Hd.hair, paint, materials: mats }); mats = m.material; return p; });
    const hoodKey = Hd.hood ? Hd.hood.wear ?? 'hood' : null;      // a hood's trim stands in front of the face: the braids come forward of it while it is on
    onWear = (part, on) => { if (part === hoodKey) for (const b2 of braids) b2.position.z = on ? zHood : zBare; };
  }
  if (Hd.hat) {       // a hat: a brim sloping down and a crown, one folded sheet; a feather
    const t = Hd.hat, y0 = (t.y ?? 0.7) * h, bw = t.brimW ?? 0.15, ch = t.h ?? 0.3 * h;
    extras.hat = K.tube(`${name} hat`, [[y0 - 0.055, w + bw, d + bw + 0.02, (w + bw) * 0.45], [y0, w + 0.045, d + 0.06, w * 0.46], [y0 + ch * 0.75, w * 0.9, d * 0.92, w * 0.4], [y0 + ch, w * 0.62, d * 0.64, w * 0.27]], { parent: head, capTop: true, tint: t.crown,
      paint: garment({ color: t.crown, cap: t.crown, belt: t.band ? { y: y0 + 0.012, h: 0.055, color: t.band } : null, draw: (P, Sx) => Sx.print(P, (c, f) => { if (f.i === 0 && f.kind !== 'cap') { c.fillStyle = shade(t.crown, -0.08); c.fillRect(-9, -9, 18, 18); } }) }) });
    if (t.feather) { const fp = K.piece((c, ink) => { c.fillStyle = ink(t.feather); blob(c, [[0, 0], [-0.05, 0.12], [-0.045, 0.26], [0.01, 0.36], [0.05, 0.25], [0.045, 0.1]]); line(c, ink, shade(t.feather, -0.3), 0.01, [[0, 0.02], [0.005, 0.33]], false); }, 0.2, 0.4, `${name} feather`, { layer: { depth: 0.2 } });
      extras.feather = K.card(fp, { parent: head, x: w + 0.075, y: y0 + 0.03, z: -d * 0.1, ry: rad(60), rz: -rad(14), name: `${name} feather`, tint: t.feather }); }
  }
  if (Hd.hood) {      // a hood over the head (the tale puts it on): a shell round the head whose sides come right up to the face
    const o = Hd.hood, hw = w + 0.07, f0 = d + T + 0.012, b0 = d + 0.06, cb = 0.2, cq = 0, cream = o.trim || '#fbf3e2';
    const ring = (y, kw, f, b2, kc = 1) => [y, hw * kw, (f + b2) / 2, cb * kc, 0, (f - b2) / 2, cq * kc];
    const shell = K.tube(`${name} hood`, [ring(0.03 * h, 0.86, f0, b0 * 0.84), ring(0.3 * h, 1, f0, b0), ring(0.62 * h, 1, f0, b0), ring(0.9 * h, 0.9, f0, b0 * 0.92), ring(1.04 * h, 0.62, f0 * 0.6, b0 * 0.8, 0.8), ring(1.15 * h, 0.3, f0 * 0.1, b0 * 0.62, 0.5), [1.25 * h, 0.012, 0.012, 0, 0, -d * 0.66]],
      { parent: head, tint: o.color, sides: (i) => (i < 3 ? ['r', 'br', 'b', 'bl', 'l'] : null), inside: shade(o.color, -0.3),
        paint: garment({ color: o.color, hem: { y: 0.03 * h + 0.05, color: cream }, draw: (P, Sx) => Sx.print(P, (c, f) => { if (f.side !== 'b' || f.kind === 'cap') return; c.strokeStyle = shade(o.color, -0.18); c.lineWidth = 0.012; c.beginPath(); c.moveTo(0, -1); c.lineTo(0, 3); c.stroke(); }) }) });
    const tp = K.piece((c, ink) => {      // the trim: a frame round the face, a cream frill inside it
      const arch = [[-hw * 0.93, 0.03 * h], [-hw * 0.98, 0.34 * h], [-hw * 0.86, 0.6 * h], [-hw * 0.5, 0.8 * h], [0, 0.865 * h], [hw * 0.5, 0.8 * h], [hw * 0.86, 0.6 * h], [hw * 0.98, 0.34 * h], [hw * 0.93, 0.03 * h]];
      c.fillStyle = ink(o.color); ribbon(c, arch, 0.13, 0.13);
      c.fillStyle = ink(cream); const inner = arch.map(([x, y]) => [x * 0.92, y * 0.95 + 0.004]); ribbon(c, inner, 0.05, 0.05);
      for (let i = 0; i < inner.length - 1; i++) for (const k of [0.17, 0.5, 0.83]) { const x = lerp(inner[i][0], inner[i + 1][0], k), y = lerp(inner[i][1], inner[i + 1][1], k); D2.ell(c, x * 0.93, y * 0.955 - 0.004, 0.032, 0.032); }
    }, 2 * hw + 0.24, h + 0.1, `${name} hood trim`, { layer: { depth: 0.22 } });
    const trim = K.card(tp, { parent: head, z: d + T + 0.012 + T / 2, name: `${name} hood trim`, back: false, tint: o.color });
    wearable(o.wear ?? 'hood', shell, trim);
  }
  if (Hd.glasses) {   // glasses: a cut card in front of the face, the lenses cut out
    const gc = Hd.glasses, r = F.er * 1.45, ex = F.ex, ring = (cx, rr) => Array.from({ length: 20 }, (_, i) => [cx + Math.cos(i / 20 * 6.2832) * rr, F.ey + Math.sin(i / 20 * 6.2832) * rr * 0.94]);
    const gp = K.piece((c, ink) => { c.fillStyle = ink(gc); for (const sx of [-1, 1]) D2.ell(c, sx * ex, F.ey, r + 0.018, (r + 0.018) * 0.94); D2.rect(c, -ex + r, F.ey + 0.006, 2 * (ex - r), 0.02); }, 2 * w + 0.1, F.ey + r + 0.06, `${name} glasses`, { layer: { depth: 0.12 }, soft: 0 });
    extras.glasses = K.card(gp, { parent: head, z: zf + T / 2 + 0.014, thick: 0.014, name: `${name} glasses`, back: false, tint: gc, holes: [ring(-ex, r), ring(ex, r)], rim: 0.004 });
  }
  const fz = zf + 0.02;
  return figureApi({ K, R, S, name, worn, extras, face, names, braids, onWear, points: [[0, F.ey, fz], [-w * 0.5, F.ey + F.er * 1.2, fz], [w * 0.5, F.ey + F.er * 1.2, fz], [0, F.my, fz]] });
}

/** What every figure answers: the staging poses it and asks where its face is. */
export function figureApi({ K, R, S, name, worn, extras, face, names, braids = [], points, onFace = null, onPose = null, onWear = null }) {
  const _v = new THREE.Vector3();
  const fig = {
    group: R.group, rig: R, hands: R.hands, head: R.head, extras, expr: null, faces: names, wearables: Object.keys(worn), scale: S.height / 2, spec: S,
    /** The height of what it sits on, when the staging wants the hips there (stage units): pose({ sit | recline, seat }). */
    hipHeight: R.hipY * S.height / 2,
    /** The expression by name; open = the mouth on a loud syllable, level = how loud (0..1). */
    setFace(n, open = false, level = 1) { if (!names.includes(n)) n = names[0]; fig.expr = n; fig.open = open; if (face) face.show(open ? `${n}+` : n); if (onFace) onFace(n, open, level); },
    /** Put on / take off what the spec marked `wear` (a hood, a cape, a gown, a cap). */
    wear(part, on) { for (const m of worn[part] || []) m.visible = on; if (onWear) onWear(part, on); },
    /** Pose (cast/rig.js pose). */
    pose(p = {}) { const st = R.pose(p); for (const [i, b] of braids.entries()) b.rotation.set(rad(-0.5 * st.lean - 10 * st.env * Math.abs(st.q)), 0, rad((i ? -1 : 1) * 3 * st.q)); if (onPose) onPose(p, st); return st; },
    /** A point of the head in the world (the head's own coordinates). */
    headPoint(x = points[0][0], y = points[0][1], z = points[0][2], out = new THREE.Vector3()) { R.group.updateMatrixWorld(true); return R.head.localToWorld(out.set(x, y, z)); },
    /** The face for the lens: its middle, then points round it and the mouth (the speaker check). */
    speakerPoints() { return points.map((p) => { fig.headPoint(p[0], p[1], p[2], _v); return [_v.x, _v.y, _v.z]; }); },
    clips() { const held = R.hands.map((h) => { const n = new Set(); h.traverse((o) => { if (o.isMesh) n.add(o.name); }); return n; });
      return clips(R.group).filter((c) => !held.some((n, i) => (n.has(c.a) && c.b === `${name} forearm ${i}`) || (n.has(c.b) && c.a === `${name} forearm ${i}`) || (n.has(c.a) && n.has(c.b)))); },
  };
  for (const k of Object.keys(worn)) fig.wear(k, S.wearing ? S.wearing.includes(k) : false);
  fig.setFace(names[0]); fig.pose({});
  return fig;
}
