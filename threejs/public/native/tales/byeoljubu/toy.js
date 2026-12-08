// 별주부전 / toy: ONE parameterised paper-toy model for the whole cast (papercraft mechanisms.md section 12, the
// lion_mouse manner): a frontal body card with its profile card right behind it (a T), a head on a neck pivot (a
// frontal face card + the skull's profile behind it + a muzzle plate on a stand-off), ears / arms / feet / tail on
// pivots, and REPLACEMENT face cards (eyes and brows) and mouth plates, one per expression, swapped like stop-motion
// paper puppets. A character is a spec (colours, sizes, kinds of ear, arm, tail, muzzle) plus a decorate(ctx) hook for
// what only it has (a shell, a crown, tentacles). Written to move into a shared cast library as it is.
// The model faces +z, its feet at y = 0; build it about 1.4 units tall and scale the group (spec.k).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips } from '../../lib/actor.js';

export const rad = (d) => d * Math.PI / 180;

/** Expressions: the eye card + the mouth plate (closed) + the plate on a loud syllable (talk). */
export const EXPR = {
  normal:  { eye: 'dot',   mouth: 'smile', talk: 'open' },
  happy:   { eye: 'arc',   mouth: 'grin',  talk: 'grin' },
  sad:     { eye: 'droop', mouth: 'frown', talk: 'cry' },
  shock:   { eye: 'wide',  mouth: 'o',     talk: 'wow' },
  amazed:  { eye: 'shiny', mouth: 'o',     talk: 'wow' },
  sly:     { eye: 'half',  mouth: 'smirk', talk: 'open' },
  worried: { eye: 'fear',  mouth: 'wavy',  talk: 'cry' },
  cross:   { eye: 'firm',  mouth: 'flat',  talk: 'teeth' },
  proud:   { eye: 'proud', mouth: 'grin',  talk: 'grin' },
  sleep:   { eye: 'shut',  mouth: 'flat',  talk: 'open' },
};

// ---- outlines ---------------------------------------------------------------------------------------------------------
export function bodyOutline(kind, w, h) {
  const a = w / 2;
  if (kind === 'robe') return sym([[0, h], [a * 0.5, h * 0.99], [a * 0.72, h * 0.82], [a * 0.82, h * 0.5], [a * 0.98, h * 0.12], [a * 1.02, 0.02], [0, 0]]);
  if (kind === 'round') return sym([[0, h], [a * 0.62, h * 0.95], [a * 0.95, h * 0.68], [a, h * 0.4], [a * 0.82, h * 0.1], [a * 0.42, 0], [0, 0]]);
  return sym([[0, h], [a * 0.52, h * 0.97], [a * 0.8, h * 0.8], [a * 0.98, h * 0.48], [a * 0.92, h * 0.16], [a * 0.6, 0.0], [0, 0]]);   // pear
}
export function headOutline(kind, w, h) {
  const a = w / 2;
  if (kind === 'wide') return sym([[0, h], [a * 0.6, h * 0.97], [a * 0.9, h * 0.8], [a, h * 0.5], [a * 0.97, h * 0.25], [a * 0.72, h * 0.04], [0, 0]]);
  if (kind === 'dome') return sym([[0, h], [a * 0.55, h * 0.97], [a * 0.88, h * 0.82], [a, h * 0.56], [a * 0.96, h * 0.26], [a * 0.8, h * 0.06], [0, 0]]);
  if (kind === 'fish') return sym([[0, h], [a * 0.58, h * 0.95], [a * 0.92, h * 0.74], [a, h * 0.46], [a * 0.88, h * 0.18], [a * 0.5, 0.0], [0, 0]]);
  return sym([[0, h], [a * 0.6, h * 0.97], [a * 0.92, h * 0.76], [a, h * 0.48], [a * 0.86, h * 0.18], [a * 0.48, 0.0], [0, 0]]);   // round
}

// ---- printed features -------------------------------------------------------------------------------------------------
function eye(c, ink, kind, x, y, r, sx, S) {
  const E = S.eyeCol || '#2b1a12', B = S.browCol || P2.shade(S.face || S.coat, -0.45), W = '#fffaf0';
  const hi = (rr, dx = -0.3, dy = 0.4) => { c.fillStyle = ink(W, 'print'); D2.ell(c, x + dx * r, y + dy * r, rr * r, rr * r); };
  const brow = (lift, tilt, w = 0.42) => line(c, ink, B, r * 0.42, [[x - sx * r * 1.15, y + lift * r + tilt * r * 0.5], [x + sx * r * 1.15, y + lift * r - tilt * r * 0.5]], false);
  const arc = (up = 1) => line(c, ink, E, r * 0.5, [[x - r * 1.05, y - up * r * 0.3], [x, y + up * r * 0.95], [x + r * 1.05, y - up * r * 0.3]]);
  switch (kind) {
    case 'arc': arc(1); return;
    case 'proud': arc(1); brow(2.0, -0.2); return;
    case 'shut': line(c, ink, E, r * 0.45, [[x - r, y], [x, y - r * 0.5], [x + r, y]]); return;
    case 'wide': case 'fear': {
      c.fillStyle = ink(W); D2.ell(c, x, y, r * 1.3, r * 1.45);
      c.fillStyle = ink(E, 'print'); D2.ell(c, x - sx * r * 0.1, y + (kind === 'fear' ? r * 0.2 : 0), r * 0.62, r * 0.7); hi(0.22, -0.2, 0.45);
      brow(kind === 'wide' ? 2.3 : 2.0, kind === 'wide' ? -0.3 : 1.3); return;
    }
    default: {
      const big = kind === 'shiny' ? 1.18 : 1;
      c.fillStyle = ink(E, 'print'); D2.ell(c, x, y, r * 0.92 * big, r * 1.08 * big);
      hi(kind === 'shiny' ? 0.42 : 0.32); if (kind === 'shiny') hi(0.2, 0.35, -0.4);
      if (kind === 'half') { c.fillStyle = ink(S.face || S.coat); D2.rect(c, x - r * 1.2, y + r * 0.1, r * 2.4, r * 1.3); line(c, ink, E, r * 0.34, [[x - r * 1.05, y + r * 0.12], [x + r * 1.05, y + r * 0.12]], false); }
      if (kind === 'droop') brow(1.75, 1.2);
      if (kind === 'firm') brow(1.45, -0.9, 0.5);
      if (kind === 'dot' && S.brows) brow(1.9, 0.0);
    }
  }
}
const MOUTH_DROP = { smile: 0, grin: 0.4, frown: 0, o: 0.15, smirk: 0, wavy: 0, flat: 0, open: 0.3, cry: 0.3, wow: 0.5, teeth: 0.35 };
function mouthAt(c, ink, kind, my, w, S) {
  const M = S.mouthCol || '#7c2a24', E = S.lineCol || '#3a2014', L = w * 0.16, drop = MOUTH_DROP[kind] * w;
  if (kind === 'smile') line(c, ink, E, L, [[-w * 0.5, my + w * 0.08], [0, my - w * 0.3], [w * 0.5, my + w * 0.08]]);
  else if (kind === 'frown') line(c, ink, E, L, [[-w * 0.45, my - w * 0.2], [0, my + w * 0.12], [w * 0.45, my - w * 0.2]]);
  else if (kind === 'flat') line(c, ink, E, L, [[-w * 0.38, my], [w * 0.38, my]], false);
  else if (kind === 'smirk') line(c, ink, E, L, [[-w * 0.45, my - w * 0.02], [w * 0.05, my - w * 0.16], [w * 0.5, my + w * 0.16]]);
  else if (kind === 'wavy') line(c, ink, E, L * 0.9, [[-w * 0.5, my - w * 0.05], [-w * 0.25, my + w * 0.08], [0, my - w * 0.05], [w * 0.25, my + w * 0.08], [w * 0.5, my - w * 0.05]], false);
  else if (kind === 'o') { c.fillStyle = ink(M, 'print'); D2.ell(c, 0, my - drop * 0.4, w * 0.2, w * 0.25); }
  else {
    const hw = { open: 0.36, cry: 0.48, wow: 0.36, grin: 0.56, teeth: 0.52 }[kind] * w, top = my + w * 0.1, bot = my - w * 0.28 - drop;
    c.fillStyle = ink(M);
    if (kind === 'grin' || kind === 'teeth') { c.beginPath(); c.moveTo(-hw, top); c.lineTo(hw, top); c.bezierCurveTo(hw, bot - w * 0.1, -hw, bot - w * 0.1, -hw, top); c.closePath(); c.fill(); }
    else if (kind === 'cry') blob(c, [[-hw, top - w * 0.12], [-hw * 0.5, top], [0, top - w * 0.1], [hw * 0.5, top], [hw, top - w * 0.12], [hw * 0.6, bot], [0, bot - w * 0.04], [-hw * 0.6, bot]]);
    else D2.ell(c, 0, (top + bot) / 2, hw, (top - bot) / 2 + w * 0.04);
    if (kind === 'teeth') { c.fillStyle = ink('#fffaf0', 'print'); D2.rect(c, -hw * 0.7, top - w * 0.2, hw * 1.4, w * 0.18, w * 0.03); }
    else if (kind !== 'cry') { c.fillStyle = ink(S.tongue || '#ee8e86', 'print'); D2.ell(c, 0, bot + w * 0.12, hw * 0.55, w * 0.1); }
  }
}

/**
 * buildToy(H, S): S = { name, k (group scale), coat, coatDeep, belly, face (head colour, default coat), cheek, eyeCol,
 *   body: { kind 'pear'|'robe'|'round'|'none', w, h, d }, paintBody(c, ink, S, outline, w, h) (optional),
 *   head: { kind 'round'|'wide'|'dome'|'fish', w, h, d, sink, eye: [x, y, r] (fractions of w, h, w) },
 *   muzzle: { kind 'snout'|'beak'|'lips'|'plain', w, h, y (fraction of head h), col, nose },
 *   ears: { kind 'long'|'round'|'point'|'none', w, h, col, inner }, arms: { kind 'arm'|'sleeve'|'fin'|'wing'|'claw', len, w, col, hand, at },
 *   feet: { col, w, l } | null, tail: { kind 'puff'|'bushy'|'curl'|'fish', col, size } | null, faces: [EXPR names],
 *   decorate(ctx) }. Returns { group, setFace(name, open), pose(p), headPoint(x, y, z), clips, parts }.
 */
export function buildToy(H, S) {
  const name = S.name, sh = S.shade || '#3a2a1a';
  const K = actorKit(H, { T: 0.03, ppu: S.ppu || 300, edge: 0.01, edgeColor: S.edgeCol || P2.shade(S.coat, 0.1), depth: 0.3, shade: sh });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = name;
  const HIP = 0.08, hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, HIP, 0, `${name} tilt`), Y = (y) => y - HIP;
  const fur = (col, kk = 0.05) => (P) => { P.gradient(P2.shade(col, -kk), P2.shade(col, kk), 0); P.innerShade(sh, { alpha: 0.18, blurPx: 7 }); };
  const coatDeep = S.coatDeep || P2.shade(S.coat, -0.12);
  const B = S.body || { kind: 'pear', w: 0.64, h: 0.6 }, BW = B.w, BH = B.h, BD = B.d ?? BW * 0.55, ZB = 0.06;
  const parts = { K, T, GAP, g, hop, tilt, Y, fur, ZB, BW, BH, BD, S };
  // ---- the body: a frontal card and its profile behind it (a T) --------------------------------------------------------
  if (B.kind !== 'none') {
    const outline = bodyOutline(B.kind, BW, BH);
    const paintBody = S.paintBody || ((c, ink) => {
      c.fillStyle = ink(S.coat); blob(c, outline);
      if (S.belly) { c.fillStyle = ink(S.belly); blob(c, sym([[0, BH * 0.78], [BW * 0.2, BH * 0.72], [BW * 0.29, BH * 0.45], [BW * 0.24, BH * 0.14], [0, BH * 0.05]])); }
    });
    parts.body = K.card(K.piece((c, ink) => paintBody(c, ink, S, outline, BW, BH), BW + 0.12, BH + 0.06, `${name} body`, { layer: { depth: 1.0 } }), { y: Y(0.04), z: ZB, parent: tilt, name: `${name} body`, back: fur(coatDeep) });
    const SIDE = [[0, 0.02], [0, BH * 0.8], [-BD * 0.25, BH * 0.99], [-BD * 0.7, BH * 0.9], [-BD, BH * 0.55], [-BD * 0.92, BH * 0.15], [-BD * 0.45, 0]];
    parts.bodySide = K.card([SIDE, fur(S.sideCol || P2.shade(S.coat, -0.05))], { y: Y(0.04), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });
  }
  // ---- feet: flat pads on the page ------------------------------------------------------------------------------------
  parts.feet = [];
  if (S.feet) {
    const F = S.feet, fp = K.piece((c, ink) => { c.fillStyle = ink(F.col); D2.ell(c, 0, F.l / 2, F.w / 2, F.l / 2); }, F.w + 0.04, F.l + 0.04, `${name} foot`, { layer: { depth: 0.6 }, soft: 0.12 });
    parts.feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * (F.x ?? BW * 0.22), 0.022, 0.02, `${name} foot ${sd}`); p.rotation.y = sd * rad(10); K.card(fp, { parent: p, rx: Math.PI / 2, z: -F.l * 0.3, name: `${name} foot ${sd}`, back: false, rim: 0.01 }); return p; });
  }
  // ---- arms: on shoulder pivots beside the body -----------------------------------------------------------------------
  parts.arms = [];
  if (S.arms) {
    const A = S.arms, L = A.len, W = A.w, col = A.col || S.coat;
    const ap = K.piece((c, ink) => {
      c.translate(0, L + 0.06);
      if (A.kind === 'sleeve') { c.fillStyle = ink(col); ribbon(c, [[0, 0], [0.02, -L * 0.5], [0.03, -L * 0.82]], W, W * 1.5); c.fillStyle = ink(A.trim || P2.shade(col, 0.25)); ribbon(c, [[0.02, -L * 0.8], [0.03, -L * 0.86]], W * 1.55, W * 1.55); c.fillStyle = ink(A.hand); D2.ell(c, 0.03, -L * 0.98, W * 0.42, W * 0.45); }
      else if (A.kind === 'fin' || A.kind === 'wing') { c.fillStyle = ink(col); blob(c, [[-W * 0.4, 0.02], [W * 0.45, 0.0], [W * 0.62, -L * 0.45], [W * 0.3, -L * 0.95], [0, -L], [-W * 0.3, -L * 0.7], [-W * 0.5, -L * 0.3]]); c.fillStyle = ink(P2.shade(col, -0.15), 'print'); for (const u of [0.3, 0.55, 0.78]) line(c, ink, P2.shade(col, -0.18), W * 0.08, [[-W * 0.1, -L * (u - 0.2)], [W * 0.2, -L * u]], false); }
      else if (A.kind === 'claw') { c.fillStyle = ink(col); ribbon(c, [[0, 0], [0.04, -L * 0.45]], W * 0.7, W * 0.6); blob(c, [[-W * 0.2, -L * 0.42], [W * 0.75, -L * 0.48], [W * 0.95, -L * 0.85], [W * 0.5, -L * 1.08], [W * 0.15, -L * 0.82], [-W * 0.05, -L * 1.05], [-W * 0.6, -L * 0.85], [-W * 0.62, -L * 0.55]]); c.fillStyle = ink(A.hand || P2.shade(col, 0.2), 'print'); D2.ell(c, W * 0.25, -L * 0.62, W * 0.22, W * 0.12); }
      else { c.fillStyle = ink(col); ribbon(c, [[0, 0], [0.012, -L * 0.5], [0, -L * 0.86]], W, W * 0.8); c.fillStyle = ink(A.hand || col); D2.ell(c, 0, -L * 0.93, W * 0.5, W * 0.52); }
      c.translate(0, -L - 0.06);
    }, (A.kind === 'claw' ? W * 2.2 : W * 2.0) + 0.1, L * (A.kind === 'claw' ? 1.15 : 1.05) + 0.14, `${name} arm`, { layer: { depth: 0.7 } });
    const ax = A.x ?? BW * 0.43, ay = A.at ?? BH * 0.86;
    parts.arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * ax, Y(ay), ZB + T + GAP + 0.03, `${name} arm ${sd}`); K.card(ap, { parent: p, y: -L - 0.06, ry: sd * rad(28), rz: 0, name: `${name} arm ${sd}`, back: fur(P2.shade(col, -0.1), 0.02) }); return p; });
  }
  // ---- tail: in the profile plane behind ------------------------------------------------------------------------------
  if (S.tail) {
    const TL = S.tail, sz = TL.size || 0.3, col = TL.col || S.coat;
    const tp = K.piece((c, ink) => {
      c.fillStyle = ink(col);
      if (TL.kind === 'puff') { D2.ell(c, -sz * 0.45, sz * 0.5, sz * 0.48, sz * 0.46); c.fillStyle = ink(P2.shade(col, 0.06), 'print'); D2.ell(c, -sz * 0.52, sz * 0.58, sz * 0.25, sz * 0.22); }
      else if (TL.kind === 'bushy') { ribbon(c, [[0, 0.05], [-sz * 0.5, sz * 0.4], [-sz * 0.55, sz * 1.2], [-sz * 0.2, sz * 1.8], [-sz * 0.55, sz * 2.2]], (u) => sz * (0.35 + 0.5 * Math.sin(Math.PI * Math.min(1, u * 1.2)))); c.fillStyle = ink(TL.tip || P2.shade(col, 0.18), 'print'); ribbon(c, [[-sz * 0.38, sz * 0.6], [-sz * 0.42, sz * 1.2], [-sz * 0.2, sz * 1.7]], sz * 0.12, sz * 0.08); }
      else if (TL.kind === 'curl') ribbon(c, [[0, 0.04], [-sz * 0.4, sz * 0.1], [-sz * 0.6, sz * 0.4], [-sz * 0.4, sz * 0.6], [-sz * 0.3, sz * 0.4]], sz * 0.14, sz * 0.1);
      else { blob(c, [[0, sz * 0.25], [-sz * 0.6, sz * 0.18], [-sz * 1.05, sz * 0.6], [-sz * 0.95, sz * 0.05], [-sz * 1.05, -sz * 0.5], [-sz * 0.6, -sz * 0.1], [0, -sz * 0.15]]); }
    }, sz * 2.4, sz * 2.6, `${name} tail`, { layer: { depth: 0.6 }, soft: 0.12 });
    parts.tail = pivot(tilt, 0, Y(TL.y ?? BH * 0.22), ZB - T / 2 - GAP - BD * 0.9, `${name} tail`);
    K.card(tp, { ry: PROFILE, parent: parts.tail, y: TL.kind === 'bushy' ? -0.05 : 0, name: `${name} tail` });
  }
  // ---- the head: face (replacement), the skull's profile behind, the muzzle plate (replacement) -------------------------
  const Hd = S.head || { kind: 'round', w: 0.86, h: 0.7 }, HW = Hd.w, HH = Hd.h, HD = Hd.d ?? HW * 0.5, sink = Hd.sink ?? HH * 0.14, ZF = 0.14;
  const neck = pivot(tilt, 0, Y((S.neckY ?? BH * 0.92) + 0.04), 0.03, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const FO = headOutline(Hd.kind, HW, HH), EY = Hd.eye || [0.24, 0.55, 0.062], ex = EY[0] * HW, ey = EY[1] * HH, er = EY[2] * HW;
  const faceCol = S.face || S.coat;
  const want = (S.faces && S.faces.length ? S.faces : ['normal']).filter((f) => EXPR[f]);
  const eyeKinds = [...new Set(want.map((f) => EXPR[f].eye))], mouthKinds = [...new Set(want.flatMap((f) => [EXPR[f].mouth, EXPR[f].talk]))];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(faceCol); blob(c, FO);
    if (S.faceLit !== false) { c.fillStyle = ink(P2.shade(faceCol, 0.07)); blob(c, sym([[0, HH * 0.93], [HW * 0.26, HH * 0.88], [HW * 0.36, HH * 0.7], [HW * 0.28, HH * 0.5], [0, HH * 0.44]])); }
    if (S.facePrint) S.facePrint(c, ink, { HW, HH, ex, ey, er, kind });
    if (S.cheek) { c.fillStyle = ink(S.cheek); D2.ell(c, -ex * 1.42, ey - er * 2.1, er * 1.15, er * 0.8); D2.ell(c, ex * 1.42, ey - er * 2.1, er * 1.15, er * 0.8); }
    eye(c, ink, kind, -ex, ey, er, -1, S); eye(c, ink, kind, ex, ey, er, 1, S);
  }, HW + 0.08, HH + 0.06, `${name} face ${kind}`, { layer: { depth: 0.8 } });
  parts.face = K.faces(eyeKinds, facePiece, { parent: head, z: ZF, y: -sink, name: `${name} face`, back: fur(P2.shade(faceCol, -0.08), 0.03) });
  const SK = [[0, HH * 0.1], [0, HH * 0.9], [-HD * 0.4, HH], [-HD * 0.88, HH * 0.82], [-HD, HH * 0.46], [-HD * 0.82, HH * 0.12], [-HD * 0.35, 0]];
  parts.skull = K.card([SK, fur(P2.shade(faceCol, -0.05), 0.03)], { parent: head, z: ZF - T / 2 - GAP, y: -sink, ry: PROFILE, name: `${name} skull` });
  const Mz = S.muzzle || { kind: 'plain', w: 0.3, h: 0.16, y: 0.3 }, MW = Mz.w, MH = Mz.h, MY = Mz.y * HH - sink;
  const muzzlePiece = (kind) => {
    const drop = MOUTH_DROP[kind] * MW * 0.6;
    return K.piece((c, ink) => {
      c.translate(0, drop + 0.02);
      if (Mz.kind === 'beak') {
        const open = drop > 0.001;
        c.fillStyle = ink(Mz.col); blob(c, [[-MW * 0.5, MH * 0.75], [MW * 0.5, MH * 0.75], [MW * 0.22, MH * 0.2], [0, -MH * 0.05], [-MW * 0.22, MH * 0.2]]);
        if (open) { c.fillStyle = ink(S.mouthCol || '#7c2a24'); blob(c, [[-MW * 0.34, MH * 0.5], [MW * 0.34, MH * 0.5], [MW * 0.18, -drop * 0.6], [-MW * 0.18, -drop * 0.6]]); c.fillStyle = ink(P2.shade(Mz.col, -0.1)); blob(c, [[-MW * 0.3, MH * 0.35], [MW * 0.3, MH * 0.35], [0, -drop - MH * 0.15]]); }
        else line(c, ink, P2.shade(Mz.col, -0.35), MW * 0.05, [[-MW * 0.42, MH * 0.62], [0, MH * 0.48], [MW * 0.42, MH * 0.62]]);
      } else {
        if (Mz.kind !== 'plain' || Mz.col) { c.fillStyle = ink(Mz.col || faceCol); blob(c, sym([[0, MH], [MW * 0.32, MH * 0.96], [MW * 0.5, MH * 0.6], [MW * 0.45, MH * 0.2 - drop * 0.5], [MW * 0.2, -drop], [0, -drop - 0.004]])); }
        if (Mz.kind === 'lips') { c.fillStyle = ink(Mz.lip || '#e8836a'); D2.ell(c, 0, MH * 0.38 - drop * 0.5, MW * 0.34, MH * 0.3 + drop * 0.5); c.fillStyle = ink(S.mouthCol || '#7c2a24'); D2.ell(c, 0, MH * 0.38 - drop * 0.5, MW * 0.2, MH * 0.12 + drop * 0.45); }
        else mouthAt(c, ink, kind, MH * 0.42, MW * 0.55, S);
        if (Mz.nose) { c.fillStyle = ink(Mz.nose); D2.ell(c, 0, MH * 0.86, MW * 0.16, MW * 0.11); c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, -MW * 0.05, MH * 0.9, MW * 0.04, MW * 0.025); }
        if (Mz.nostrils) { c.fillStyle = ink(P2.shade(Mz.col || faceCol, -0.4), 'print'); D2.ell(c, -MW * 0.16, MH * 0.8, MW * 0.05, MW * 0.035); D2.ell(c, MW * 0.16, MH * 0.8, MW * 0.05, MW * 0.035); }
        if (Mz.tusks) { c.fillStyle = ink('#fbf1d8'); for (const sx of [-1, 1]) D2.poly(c, [[sx * MW * 0.36, MH * 0.36], [sx * MW * 0.46, MH * 0.36], [sx * MW * 0.5, MH * 0.85]]); }
      }
      c.translate(0, -drop - 0.02);
    }, MW + 0.08, MH + 0.06 + drop, `${name} mouth ${kind}`, { layer: { depth: 0.7 }, soft: 0.14 });
  };
  parts.mouth = K.faces(mouthKinds, muzzlePiece, { parent: head, z: ZF + (Mz.z ?? 0.06), y: MY, name: `${name} mouth`, back: fur(P2.shade(Mz.col || faceCol, -0.1), 0.02) });
  for (const n of mouthKinds) parts.mouth.cards[n].position.y = MY - 0.02 - MOUTH_DROP[n] * MW * 0.6;
  // ---- ears ----------------------------------------------------------------------------------------------------------
  parts.ears = [];
  const E = S.ears;
  if (E && E.kind !== 'none') {
    const ew = E.w, eh = E.h, col = E.col || S.coat;
    const ep = K.piece((c, ink) => {
      c.fillStyle = ink(col);
      if (E.kind === 'point') { blob(c, [[-ew / 2, 0.02], [ew / 2, 0.02], [ew * 0.1, eh]], 0.6); if (E.inner) { c.fillStyle = ink(E.inner); blob(c, [[-ew * 0.25, 0.08], [ew * 0.25, 0.08], [ew * 0.05, eh * 0.7]], 0.6); } }
      else { D2.ell(c, 0, eh / 2, ew / 2, eh / 2); if (E.inner) { c.fillStyle = ink(E.inner); D2.ell(c, 0, eh * 0.48, ew * 0.27, eh * 0.38); } if (E.tuft) { c.fillStyle = ink(E.tuft); blob(c, [[-ew * 0.12, eh * 0.9], [ew * 0.12, eh * 0.9], [0, eh * 1.25]], 0.5); } }
    }, ew + 0.06, eh * (E.tuft ? 1.3 : 1) + 0.06, `${name} ear`, { layer: { depth: 0.8 } });
    const exx = (E.x ?? 0.24) * HW, eyy = (E.y ?? 0.8) * HH - sink;
    parts.ears = [-1, 1].map((sd) => { const p = pivot(head, sd * exx, eyy, ZF - 0.06, `${name} ear ${sd}`); p.rotation.set(-rad(6), sd * rad(12), -sd * rad(E.splay ?? 12), 'YXZ'); K.card(ep, { parent: p, name: `${name} ear ${sd}`, back: fur(P2.shade(col, -0.08), 0.03) }); p.userData.splay = E.splay ?? 12; return p; });
  }
  Object.assign(parts, { neck, head, ZF, HW, HH, HD, sink, faceCol });
  if (S.decorate) S.decorate(parts);
  const toy = {
    group: g, parts, expr: null, faces: want,
    /** The expression by name (EXPR); open = the mouth on a loud syllable. Unknown names fall back to 'normal'. */
    setFace(nm, open = false) { const f = EXPR[want.includes(nm) ? nm : want.includes('normal') ? 'normal' : want[0]]; parts.face.show(f.eye); parts.mouth.show(open ? f.talk : f.mouth); toy.expr = nm; },
    /** p: y, lean (deg fwd), sway, headYaw, headPitch (+ down), headRoll, armL / armR [swing fwd-up, in], step (-1..1), ear, tail, shake [dx, dz], extra (for decorate hooks). */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(-4 + (p.headPitch ?? 0)) - tilt.rotation.x * (S.headKeep ?? 0.7), 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { if (!parts.arms[i]) return; const sd = i ? 1 : -1; parts.arms[i].rotation.set(-rad(Math.max(-8, a[0])), 0, sd * rad(10) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      if (parts.tail) parts.tail.rotation.set(0, rad(p.tail ?? 0), 0);
      parts.ears.forEach((e, i) => { e.rotation.z = -(i ? 1 : -1) * rad(e.userData.splay + (p.ear ?? 0)); });
      parts.feet.forEach((f, i) => { f.position.z = 0.02 + (i ? 1 : -1) * 0.07 * (p.step ?? 0); });
      if (S.onPose) S.onPose(parts, p);
    },
    /** World position of a point in the head's frame (x across, y up from the neck, z out of the face). */
    headPoint(x = 0, y = HH * 0.45, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y - sink, z)); },
    clips: () => clips(g),
  };
  g.scale.setScalar(S.k || 1);
  toy.setFace(want[0]); toy.pose({});
  return toy;
}
