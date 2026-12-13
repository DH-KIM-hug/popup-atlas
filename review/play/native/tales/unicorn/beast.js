// 유니콘을 찾아서 / the beasts: ONE four-legged paper model with species options (sheep, deer, horse, unicorn: the
// horse and the unicorn are the same model, the unicorn white with a pastel mane and a gold horn). Built in code, no
// generated images; who they are follows 톡톡 동화극장's cast (never its art).
//
// Construction (papercraft mechanisms.md section 12), the model faces +z, the ground is y = 0:
//   body   a profile card (the side silhouette with the neck, the mane and the coat's marks) with a chest card and a
//          rump card across it (slotted Ts): it reads from the side and from three quarters
//   legs   four profile cards on hip pivots, two each side of the body card
//   head   on a neck pivot (it turns to the lens): a frontal FACE card (eyes: replacement cards per expression), the
//          head's profile card behind it (a T), a muzzle plate in front (the mouth: replacement cards, the talk state
//          on the clip envelope), ears turned outward; horn (a slotted cross) or antlers as the species has them
//   tail   a profile card on its own pivot
// buildBeast(H, species, opts) -> { group, setFace(name, open), pose(p), headPoint(x, y, z), clips() }.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes card + muzzle plate; `talk` = the plate on a loud syllable. */
export const BEAST_FACES = {
  look:  { eyes: 'dot',  mouth: 'smile', talk: 'open' },
  happy: { eyes: 'arc',  mouth: 'grin',  talk: 'grin' },
  sad:   { eyes: 'sad',  mouth: 'frown', talk: 'cry' },
  wow:   { eyes: 'big',  mouth: 'o',     talk: 'o' },
  kind:  { eyes: 'soft', mouth: 'smile', talk: 'open' },
};

/** Species: inks and proportions (units: the kid is ~2.3 tall). */
export const SPECIES = {
  sheep: { coat: '#f4eee0', coatLit: '#fffaf0', coatDeep: '#d9d0bf', face: '#6a5750', faceLit: '#7d6a62', muzzle: '#8a756c', leg: '#5a4842', hoof: '#33261f', ear: '#6a5750', earIn: '#eaa69c', cheek: '#ef9f98', eye: '#1e1410', white: '#fffaf0', mane: null,
    legH: 0.36, cy: 0.74, a: 0.62, b: 0.37, W: 0.78, hx: 0.17, hz: 0.36, legW: 0.15, head: [0.0, 1.0, 0.55], neck: null, faceW: 0.5, faceH: 0.56, earL: 0.3, earSide: true, fleece: true, tail: 'puff' },
  deer:  { coat: '#c98a50', coatLit: '#d9a066', coatDeep: '#a96f3c', face: '#cf9257', faceLit: '#dfa96e', muzzle: '#f3e2c4', leg: '#b77a44', hoof: '#4a3020', ear: '#c98a50', earIn: '#f1c6a8', cheek: '#ee9a86', eye: '#22140c', white: '#fff6e6', belly: '#f3e2c4', spots: '#fbf1dc', mane: null,
    legH: 0.95, cy: 1.27, a: 0.74, b: 0.33, W: 0.6, hx: 0.13, hz: 0.48, legW: 0.13, head: [0.0, 2.02, 0.82], neck: [[0.42, 1.36], [0.86, 2.0]], neckW: 0.36, faceW: 0.5, faceH: 0.6, earL: 0.42, earSide: true, antlers: true, tail: 'flag' },
  horse: { coat: '#c7834a', coatLit: '#d79a60', coatDeep: '#a86a38', face: '#c98650', faceLit: '#d99c66', muzzle: '#e9c7a0', leg: '#b8763f', hoof: '#3b2a20', ear: '#c7834a', earIn: '#efb994', cheek: '#ec9a84', eye: '#22140c', white: '#fff6e6', mane: ['#5a3a26', '#6f4a30', '#4a2e1e'], blaze: '#f3e4cc', sock: '#f3e4cc',
    legH: 1.12, cy: 1.55, a: 0.98, b: 0.43, W: 0.74, hx: 0.17, hz: 0.62, legW: 0.17, head: [0.0, 2.52, 1.08], neck: [[0.55, 1.62], [1.1, 2.45]], neckW: 0.5, faceW: 0.56, faceH: 0.86, earL: 0.3, earSide: false, tail: 'long' },
  unicorn: { coat: '#f7f4f6', coatLit: '#ffffff', coatDeep: '#dcd6e4', face: '#f8f5f7', faceLit: '#ffffff', muzzle: '#f6dfe4', leg: '#efeaf0', hoof: '#c9a65a', ear: '#f4f0f4', earIn: '#f5c0cc', cheek: '#f4a8b8', eye: '#2a1c2a', white: '#ffffff', mane: ['#f5a9c4', '#c4a8e8', '#9fd8c8', '#a8c8f0'], blaze: null, horn: ['#f2cf63', '#e0a93a', '#fff0b8'],
    legH: 1.12, cy: 1.55, a: 0.98, b: 0.43, W: 0.74, hx: 0.17, hz: 0.62, legW: 0.17, head: [0.0, 2.52, 1.08], neck: [[0.55, 1.62], [1.1, 2.45]], neckW: 0.5, faceW: 0.56, faceH: 0.86, earL: 0.3, earSide: false, tail: 'long', lashes: true },
};

export function buildBeast(H, kind = 'horse', opts = {}) {
  const S = { ...SPECIES[kind], ...opts };
  const big = S.legH > 0.6;
  const K = actorKit(H, { T: big ? 0.045 : 0.032, ppu: big ? 230 : 300, edge: big ? 0.014 : 0.01, edgeColor: P2.shade(S.coat, -0.08), depth: 0.4, shade: '#4a3020' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = kind;
  const hop = pivot(g, 0, 0, 0, `${kind} hop`), tilt = pivot(hop, 0, S.legH, 0, `${kind} tilt`);     // the body leans about the hips
  const Y = (y) => y - S.legH;
  const coatPaint = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.18, blurPx: 7 }); };
  const { a, b, cy } = S;

  // ---- the body: the profile card (with the neck) and two cards across it --------------------------------------------
  const bodyOutline = () => {
    const pts = []; for (let i = 0; i < 28; i++) { const u = i / 28 * Math.PI * 2, front = Math.cos(u) > 0 ? 1.04 : 0.98; pts.push([Math.cos(u) * a * front, cy + Math.sin(u) * b * (Math.sin(u) < 0 ? 0.92 : 1)]); }
    return pts;
  };
  const bodyW = 2 * a + 1.4, bodyHt = (S.neck ? S.head[1] + 0.2 : cy + b + 0.2) + 0.1;
  const bodySide = K.piece((c, ink) => {
    c.translate(0.2, 0);
    if (S.neck) { c.fillStyle = ink(S.coat); ribbon(c, [S.neck[0], [(S.neck[0][0] + S.neck[1][0]) / 2 + 0.05, (S.neck[0][1] + S.neck[1][1]) / 2], S.neck[1]], S.neckW, S.neckW * 0.62); }
    if (S.fleece) {                                    // a cloud of scallops round the body
      c.fillStyle = ink(S.coatDeep); blob(c, bodyOutline());
      c.fillStyle = ink(S.coat); for (let i = 0; i < 14; i++) { const u = i / 14 * Math.PI * 2; D2.ell(c, Math.cos(u) * a * 0.86, cy + Math.sin(u) * b * 0.84, 0.17, 0.15); }
      c.fillStyle = ink(S.coatLit); for (let i = 0; i < 7; i++) { const u = 0.4 + i / 7 * Math.PI * 1.1; D2.ell(c, Math.cos(u) * a * 0.5, cy + 0.05 + Math.sin(u) * b * 0.45, 0.13, 0.11); }
    } else {
      c.fillStyle = ink(S.coat); blob(c, bodyOutline());
      if (S.belly) { c.fillStyle = ink(S.belly); blob(c, [[-a * 0.6, cy - b * 0.55], [0, cy - b * 0.98], [a * 0.62, cy - b * 0.6], [0, cy - b * 0.4]]); }
      c.fillStyle = ink(S.coatLit); blob(c, [[-a * 0.7, cy + b * 0.35], [-a * 0.1, cy + b * 0.8], [a * 0.6, cy + b * 0.5], [0, cy + b * 0.3]]);
      if (S.spots) { c.fillStyle = ink(S.spots, 'print'); for (const [x, y] of [[-0.45, 0.12], [-0.2, 0.2], [0.05, 0.16], [0.3, 0.2], [-0.32, -0.02], [0.18, 0.0], [-0.05, 0.02]]) D2.ell(c, x * a / 0.74, cy + y, 0.045, 0.04); }
    }
    if (S.mane && S.neck) {                            // the mane along the top of the neck, in strands
      const [n0, n1] = S.neck, M = S.mane;
      M.forEach((col, i) => { c.fillStyle = ink(col); const off = (i - (M.length - 1) / 2) * 0.05; ribbon(c, [[n0[0] - 0.22 + off, n0[1] + 0.32], [(n0[0] + n1[0]) / 2 - 0.2 + off, (n0[1] + n1[1]) / 2 + 0.16], [n1[0] - 0.12 + off, n1[1] + 0.12]], 0.2 - i * 0.02, 0.12); });
    }
    c.translate(-0.2, 0);
  }, bodyW, bodyHt, `${kind} body`, { layer: { depth: 0.9 } });
  // the card's drawing is shifted 0.2 forward so the neck fits the box; its origin is the model's origin
  const side = K.card(bodySide, { y: Y(0), z: -0.2, ry: PROFILE, parent: tilt, name: `${kind} body side` });
  const across = (z, k, name) => K.card([sym([[0, cy + b * k], [S.W * 0.36, cy + b * k * 0.9], [S.W * 0.5, cy + b * 0.1], [S.W * 0.44, cy - b * k * 0.7], [S.W * 0.2, cy - b * k * 0.95], [0, cy - b * k]]).map(([x, y]) => [x, y - (cy - b * k)]), coatPaint(S.fleece ? S.coat : P2.shade(S.coat, -0.03))],
    { y: Y(cy - b * k), z, parent: tilt, name, back: coatPaint(S.coatDeep, 0.03) });
  const chest = across(a * 0.42, 0.86, `${kind} chest`), rump = across(-a * 0.36, 0.82, `${kind} rump`);
  slotted(7100 + kind.length, side, chest, rump);

  // ---- the legs: profile cards on hip pivots ----------------------------------------------------------------------------
  const legPiece = (near) => K.piece((c, ink) => {
    const L = S.legH + 0.12, w = S.legW;
    c.fillStyle = ink(near ? S.leg : P2.shade(S.leg, -0.1)); ribbon(c, [[0, L], [0.015, L * 0.5], [0, 0.08]], w * 1.25, w * 0.82);
    if (S.sock) { c.fillStyle = ink(S.sock); ribbon(c, [[0, 0.3], [0, 0.08]], w * 0.9, w * 0.9); }
    c.fillStyle = ink(S.hoof); D2.rect(c, -w * 0.5, 0, w, 0.11, 0.03);
  }, S.legW * 2 + 0.2, S.legH + 0.2, `${kind} leg`, { layer: { depth: 0.6 }, soft: 0.14 });
  const legs = [];
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const p = pivot(tilt, sx * S.hx, 0, sz * S.hz, `${kind} leg ${sx},${sz}`);
    K.card(legPiece(sx > 0), { parent: p, y: -S.legH, ry: PROFILE, name: `${kind} leg ${sx},${sz}`, back: coatPaint(S.leg, 0.02) });
    p.userData.front = sz > 0; legs.push(p);
  }

  // ---- the tail ----------------------------------------------------------------------------------------------------------
  const tailP = pivot(tilt, 0.02, Y(cy + b * 0.45), -a * 0.96, `${kind} tail`);
  const tailPiece = K.piece((c, ink) => {
    if (S.tail === 'puff') { c.fillStyle = ink(S.coat); D2.ell(c, -0.12, 0.2, 0.16, 0.15); c.fillStyle = ink(S.coatLit); D2.ell(c, -0.14, 0.24, 0.09, 0.08); }
    else if (S.tail === 'flag') { c.fillStyle = ink(S.coat); ribbon(c, [[0.02, 0.36], [-0.1, 0.3], [-0.18, 0.16]], 0.16, 0.12); c.fillStyle = ink(S.white); ribbon(c, [[-0.04, 0.3], [-0.16, 0.18]], 0.08, 0.06); }
    else { const M = S.mane || [S.coatDeep]; M.forEach((col, i) => { c.fillStyle = ink(col); ribbon(c, [[0.02, 0.95], [-0.18 - i * 0.02, 0.7], [-0.3 + i * 0.04, 0.32], [-0.22 + i * 0.07, 0.04 + i * 0.03]], 0.2 - i * 0.025, 0.08); }); }
  }, 0.8, S.tail === 'long' ? 1.05 : 0.5, `${kind} tail`, { layer: { depth: 0.6 }, soft: 0.12 });
  K.card(tailPiece, { parent: tailP, ry: PROFILE, y: S.tail === 'long' ? -0.95 : -0.3, name: `${kind} tail` });

  // ---- the head ------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, S.head[0], Y(S.head[1]), S.head[2], `${kind} neck`), head = pivot(neck, 0, 0, 0, `${kind} head`);
  const FW = S.faceW, FH = S.faceH, ZF = 0.1;
  const faceShape = () => (kind === 'sheep' ? sym([[0, FH], [FW * 0.36, FH * 0.95], [FW * 0.5, FH * 0.7], [FW * 0.42, FH * 0.32], [FW * 0.24, FH * 0.04], [0, 0]])
    : kind === 'deer' ? sym([[0, FH], [FW * 0.4, FH * 0.95], [FW * 0.5, FH * 0.72], [FW * 0.36, FH * 0.36], [FW * 0.2, FH * 0.06], [0, 0]])
      : sym([[0, FH], [FW * 0.38, FH * 0.96], [FW * 0.5, FH * 0.78], [FW * 0.44, FH * 0.45], [FW * 0.36, FH * 0.14], [FW * 0.22, 0], [0, 0]]));
  const EY = FH * 0.62, EX = FW * 0.24, ER = FW * 0.075;
  const eye = (c, ink, k, sx) => {
    const x = sx * EX, y = EY, hi = (r, dx = -0.012, dy = 0.016) => { c.fillStyle = ink(S.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl) => line(c, ink, P2.shade(S.face, -0.4), 0.018, [[x - sx * ER * 1.1, y + lift + tl * 0.02], [x + sx * ER * 1.1, y + lift - tl * 0.02]], false);
    const dark = kind === 'sheep';                     // a dark face: the eyes get cream whites so they read
    if (k === 'arc') { line(c, ink, dark ? '#fff2dc' : S.eye, 0.022, [[x - ER, y - ER * 0.3], [x, y + ER * 0.9], [x + ER, y - ER * 0.3]]); return; }
    if (k === 'soft') { c.fillStyle = ink(S.eye, 'print'); D2.ell(c, x, y - ER * 0.15, ER * 0.85, ER * 0.7); line(c, ink, S.eye, 0.02, [[x - ER * 1.1, y + ER * 0.35], [x, y + ER * 0.6], [x + ER * 1.1, y + ER * 0.35]]); hi(ER * 0.25, -ER * 0.25, 0); return; }
    if (dark || k === 'big') { c.fillStyle = ink('#fff6e6'); D2.ell(c, x, y, ER * 1.25, ER * 1.35); }
    const r = k === 'big' ? ER * 0.95 : ER * 0.85;
    c.fillStyle = ink(S.eye, 'print'); D2.ell(c, x, y - (k === 'sad' ? ER * 0.1 : 0), r, r * 1.12); hi(r * 0.36);
    if (S.lashes) for (const d of [-0.5, 0, 0.5]) line(c, ink, S.eye, 0.012, [[x + sx * ER * (0.6 + d * 0.4), y + r * 0.95], [x + sx * ER * (0.9 + d * 0.5), y + r * 1.45]], false);
    if (k === 'sad') { brow(ER * 1.7, 1.3); if (kind === 'sheep') { c.fillStyle = ink('#bfe2f2', 'print'); D2.ell(c, x + sx * ER * 0.5, y - ER * 1.7, ER * 0.3, ER * 0.45); } }
    if (k === 'big') brow(ER * 1.9, -0.3);
  };
  const facePiece = (k) => K.piece((c, ink) => {
    c.fillStyle = ink(S.face); blob(c, faceShape());
    if (kind === 'sheep') { c.fillStyle = ink(S.coat); for (const [x, y, r] of [[-0.12, FH * 0.98, 0.1], [0.0, FH * 1.04, 0.11], [0.12, FH * 0.98, 0.1], [-0.06, FH * 0.9, 0.08], [0.07, FH * 0.9, 0.08]]) D2.ell(c, x, y, r, r * 0.9); }
    else c.fillStyle = ink(S.faceLit), blob(c, sym([[0, FH * 0.95], [FW * 0.3, FH * 0.9], [FW * 0.34, FH * 0.7], [0, FH * 0.6]]));
    if (S.blaze) { c.fillStyle = ink(S.blaze); blob(c, sym([[0, FH * 0.86], [FW * 0.07, FH * 0.8], [FW * 0.05, FH * 0.4], [0, FH * 0.3]])); }
    if (S.mane && kind !== 'sheep') S.mane.forEach((col, i) => { c.fillStyle = ink(col); const x0 = (i - (S.mane.length - 1) / 2) * 0.06; ribbon(c, [[x0 * 0.6, FH + 0.04], [x0 + 0.03, FH * 0.9], [x0 + 0.08, FH * 0.8]], 0.08, 0.05); });   // the forelock
    c.fillStyle = ink(S.cheek, 'print'); D2.ell(c, -FW * 0.33, FH * 0.42, FW * 0.08, FW * 0.06); D2.ell(c, FW * 0.33, FH * 0.42, FW * 0.08, FW * 0.06);
    eye(c, ink, k, -1); eye(c, ink, k, 1);
  }, FW + 0.2, FH + 0.2, `${kind} face ${k}`, { layer: { depth: 0.7 } });
  const EYES = ['dot', 'arc', 'sad', 'big', 'soft'];
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: -FH * 0.55, name: `${kind} face`, back: coatPaint(S.coatDeep, 0.03) });
  // the head's profile behind the face: depth from the side
  const HD = big ? 0.5 : 0.36;
  const skull = K.card([[[0, FH * 0.08], [0, FH * 0.95], [-HD * 0.4, FH * 1.0], [-HD * 0.85, FH * 0.8], [-HD, FH * 0.5], [-HD * 0.8, FH * 0.15], [-HD * 0.4, 0]].map(([x, y]) => [x, y]), (P) => { coatPaint(P2.shade(S.face, -0.04))(P); P.layer((c) => D2.ell(c, -HD * 0.25, FH * 0.62, 0.035, 0.04), S.eye, { depth: 0.5 }); }],
    { parent: head, z: ZF - T / 2 - GAP, y: -FH * 0.55, ry: PROFILE, name: `${kind} skull` });
  slotted(7200 + kind.length, skull);
  // the muzzle plate (the mouth): a replacement card per mouth state
  const MW = FW * (kind === 'sheep' ? 0.62 : 0.72), MH = FH * (kind === 'sheep' ? 0.36 : 0.4);
  const MOUTHS = ['smile', 'open', 'grin', 'frown', 'cry', 'o'];
  const muzzlePiece = (m) => K.piece((c, ink) => {
    c.fillStyle = ink(S.muzzle); blob(c, sym([[0, MH], [MW * 0.36, MH * 0.94], [MW * 0.5, MH * 0.55], [MW * 0.38, MH * 0.1], [0, 0]]));
    c.fillStyle = ink(P2.shade(S.muzzle, -0.35), 'print'); D2.ell(c, -MW * 0.2, MH * 0.7, MW * 0.06, MW * 0.045); D2.ell(c, MW * 0.2, MH * 0.7, MW * 0.06, MW * 0.045);
    const my = MH * 0.36, w = MW * 0.22, ink2 = P2.shade(S.muzzle, -0.55);
    if (m === 'smile') line(c, ink, ink2, 0.018, [[-w, my + 0.02], [0, my - 0.035], [w, my + 0.02]]);
    else if (m === 'frown') line(c, ink, ink2, 0.018, [[-w * 0.8, my - 0.03], [0, my + 0.01], [w * 0.8, my - 0.03]]);
    else if (m === 'o') { c.fillStyle = ink('#7a2a26', 'print'); D2.ell(c, 0, my, w * 0.4, w * 0.5); }
    else { c.fillStyle = ink('#7a2a26', 'print'); const ww = m === 'grin' ? w * 1.1 : m === 'cry' ? w * 0.9 : w * 0.7; if (m === 'grin') { c.beginPath(); c.moveTo(-ww, my + 0.02); c.lineTo(ww, my + 0.02); c.bezierCurveTo(ww, my - 0.09, -ww, my - 0.09, -ww, my + 0.02); c.fill(); } else D2.ell(c, 0, my - 0.01, ww, m === 'cry' ? 0.035 : 0.045); c.fillStyle = ink('#ef8c86', 'print'); D2.ell(c, 0, my - 0.03, ww * 0.5, 0.014); }
  }, MW + 0.12, MH + 0.12, `${kind} muzzle ${m}`, { layer: { depth: 0.6 }, soft: 0.12 });
  const muzzle = K.faces(MOUTHS, muzzlePiece, { parent: head, z: ZF + T + GAP, y: -FH * 0.55 + (kind === 'sheep' ? 0.0 : -0.02), name: `${kind} muzzle`, back: coatPaint(S.muzzle, 0.02) });
  // ears: turned outward (sideways ears for sheep and deer, upright for the horse)
  const earPiece = K.piece((c, ink) => { c.fillStyle = ink(S.ear); P2.fillLeaf(c, 0, 0, S.earL, Math.PI / 2, 0.42); c.fillStyle = ink(S.earIn); P2.fillLeaf(c, 0, S.earL * 0.12, S.earL * 0.72, Math.PI / 2, 0.3); }, S.earL * 0.8, S.earL + 0.1, `${kind} ear`, { layer: { depth: 0.6 }, soft: 0.12 });
  const ears = [-1, 1].map((sd) => {
    const p = pivot(head, sd * FW * (S.earSide ? 0.42 : 0.3), FH * (S.earSide ? 0.2 : 0.38), ZF - 0.06, `${kind} ear ${sd}`);
    p.rotation.set(-rad(10), sd * rad(20), -sd * rad(S.earSide ? 78 : 18), 'YXZ');
    K.card(earPiece, { parent: p, name: `${kind} ear ${sd}`, back: coatPaint(S.ear, 0.03) }); return p;
  });
  // the horn: a gold spiral, a slotted cross so it reads from the side too
  let horn = null;
  if (S.horn) {
    const [h0, h1, h2] = S.horn, HL = 0.5;
    const hp = K.piece((c, ink) => { c.fillStyle = ink(h0); c.beginPath(); c.moveTo(-0.09, 0); c.lineTo(0.09, 0); c.lineTo(0.008, HL); c.lineTo(-0.008, HL); c.closePath(); c.fill(); c.fillStyle = ink(h1, 'print'); for (let k = 1; k < 5; k++) { const y = k * HL / 5.2, w = 0.09 * (1 - y / HL); c.beginPath(); c.moveTo(-w, y - 0.02); c.lineTo(w, y + 0.03); c.lineTo(w, y + 0.06); c.lineTo(-w, y + 0.01); c.closePath(); c.fill(); } c.fillStyle = ink(h2, 'print'); D2.ell(c, -0.03, HL * 0.3, 0.015, 0.06); }, 0.26, HL + 0.06, `${kind} horn`, { layer: { depth: 0.5 }, soft: 0.1 });
    horn = pivot(head, 0, FH * 0.38, ZF - 0.06, `${kind} horn`); horn.rotation.x = rad(14);
    const h1c = K.card(hp, { parent: horn, name: `${kind} horn` }), h2c = K.card(hp, { parent: horn, ry: Math.PI / 2, name: `${kind} horn cross` });
    slotted(7300, h1c, h2c);
  }
  // antlers: two small branched cards (a fawn's: small)
  if (S.antlers) {
    const ap = K.piece((c, ink) => { c.fillStyle = ink('#8a5a34'); ribbon(c, [[0, 0], [0.03, 0.16], [0.0, 0.3]], 0.06, 0.04); ribbon(c, [[0.02, 0.14], [0.1, 0.22]], 0.045, 0.03); c.fillStyle = ink('#a8744a', 'print'); D2.ell(c, -0.005, 0.12, 0.012, 0.05); }, 0.24, 0.36, `${kind} antler`, { layer: { depth: 0.5 }, soft: 0.1 });
    [-1, 1].forEach((sd) => { const p = pivot(head, sd * FW * 0.2, FH * 0.36, ZF - 0.05, `${kind} antler ${sd}`); p.rotation.set(0, 0, -sd * rad(14)); p.scale.x = sd; K.card(ap, { parent: p, name: `${kind} antler ${sd}` }); });
  }
  // thorns in a front leg (the deer): three small cards that come out one by one
  const thorns = [];
  if (S.thorns) {
    const tp = K.piece((c, ink) => { c.fillStyle = ink('#5d4a2e'); c.beginPath(); c.moveTo(-0.035, 0); c.lineTo(0.035, 0); c.lineTo(0, 0.14); c.closePath(); c.fill(); }, 0.1, 0.16, `${kind} thorn`, { layer: { depth: 0.4 }, soft: 0 });
    const leg = legs[0];
    for (let i = 0; i < 3; i++) { const p = pivot(leg, 0.03 + 0.012, -S.legH * (0.35 + i * 0.14), 0.0, `${kind} thorn ${i}`); p.rotation.set(0, Math.PI / 2, rad(-60 + i * 30)); K.card(tp, { parent: p, name: `${kind} thorn ${i}`, back: 'mirror' }); thorns.push(p); }
  }

  const beast = {
    kind, group: g, hop, tilt, neck, head, legs, ears, tail: tailP, horn, thorns, face, muzzle, expr: null,
    /** The expression by name (BEAST_FACES); open = the mouth on a loud syllable. */
    setFace(name, open = false) { const f = BEAST_FACES[name] || BEAST_FACES.look; face.show(f.eyes); muzzle.show(open ? f.talk : f.mouth); beast.expr = name; },
    /**
     * p: y (hop), lean (deg, + = nose down), headYaw, headPitch (+ = down), headRoll (deg), gait (phase, radians: the
     * legs swing), stride (0..1: how far they swing), tail (deg), ear (deg), kneel (0..1: folds the front legs, the
     * body dips forward).
     */
    pose(p = {}) {
      hop.position.y = p.y ?? 0;
      const kn = p.kneel ?? 0;
      tilt.rotation.x = rad((p.lean ?? 0) + kn * 14); tilt.position.y = S.legH - kn * S.legH * 0.35;
      neck.rotation.set(0, rad(p.headYaw ?? 0), 0); head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0), 'YXZ');
      const st = (p.stride ?? 0) * 26, ph = p.gait ?? 0;
      legs.forEach((L, i) => { const o = [0, Math.PI, Math.PI, 0][i]; L.rotation.x = rad(st * Math.sin(ph + o)) + (L.userData.front ? -rad(70) * kn : 0); });
      tailP.rotation.set(rad(p.tailUp ?? 0), 0, rad(p.tail ?? 0));
      for (let i = 0; i < 2; i++) ears[i].rotation.x = -rad(10 + (p.ear ?? 0));
    },
    /** World position of a point in the head's frame. */
    headPoint(x = 0, y = 0, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    height: S.neck ? S.head[1] + FH * 0.5 : S.head[1] + FH * 0.5,
    clips: () => clips(g),
  };
  beast.setFace('look'); beast.pose({});
  return beast;
}
