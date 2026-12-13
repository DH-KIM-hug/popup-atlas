// 브레멘 음악대 / the cast: paper models built in code (no generated images), in the lion/mouse manner (papercraft
// mechanisms.md section 12): toy proportions, every frontal card with its side card behind it (a T), limbs on pivots,
// one REPLACEMENT face card per expression (eyes) and one per mouth (the mouth plate opens on the clip's envelope).
// Each builder is a function with options (colours, sizes, ears, hats) so it can move into a shared cast library:
//   buildBeast(H, opts)   four legs: the donkey, the dog, the cat (one model, options: ear 'long' | 'flop' | 'point',
//                         tail 'tuft' | 'wag' | 'long', proportions, colours)
//   buildBird(H, opts)    the rooster (comb, wattle, tail fan, wings on pivots)
//   buildPerson(H, opts)  the miller and the robbers (hat 'cap' | 'beanie' | 'band', beard, mask, apron, size)
// All models face +z; heads turn to the lens on a neck pivot while the body faces the way it goes.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;
const sh = P2.shade;

/** Expressions shared by the cast: eyes card + mouth plate (+ the plate on a loud syllable). */
export const FACES = {
  look:   { eyes: 'dot',  mouth: 'smile', talk: 'open' },
  happy:  { eyes: 'arc',  mouth: 'grin',  talk: 'open' },
  sad:    { eyes: 'sad',  mouth: 'frown', talk: 'openSad' },
  wow:    { eyes: 'wide', mouth: 'o',     talk: 'shout' },
  scared: { eyes: 'wide', mouth: 'wavy',  talk: 'shout' },
  sleep:  { eyes: 'shut', mouth: 'flat',  talk: 'flat' },
  fierce: { eyes: 'firm', mouth: 'teeth', talk: 'shout' },
  sly:    { eyes: 'sly',  mouth: 'grin',  talk: 'open' },
  pant:   { eyes: 'arc',  mouth: 'tongue', talk: 'open' },
  chew:   { eyes: 'arc',  mouth: 'chew',  talk: 'open' },
};
const EYES = ['dot', 'arc', 'sad', 'wide', 'shut', 'firm', 'sly'];
const MOUTHS = ['smile', 'grin', 'frown', 'o', 'wavy', 'flat', 'teeth', 'open', 'openSad', 'shout', 'tongue', 'chew'];

/** Eyes printed on a face card: kind (EYES), at (x, y) with radius r, side sx = -1 | 1. */
function eye(c, ink, kind, x, y, r, sx, { ink: E = '#2a1a10', white = '#fffaf0', brow = '#4a3020', lid = null } = {}) {
  const hi = (k = 0.34) => { c.fillStyle = ink(white, 'print'); D2.ell(c, x - r * 0.3, y + r * 0.35, r * k, r * k); };
  const browAt = (lift, tilt, w = r * 0.42) => line(c, ink, brow, w, [[x - sx * r * 1.25, y + lift + tilt * r * 0.6], [x + sx * r * 1.25, y + lift - tilt * r * 0.6]], false);
  if (kind === 'arc') { line(c, ink, E, r * 0.5, [[x - r, y - r * 0.3], [x, y + r * 0.9], [x + r, y - r * 0.3]]); return; }
  if (kind === 'shut') { line(c, ink, E, r * 0.45, [[x - r, y + r * 0.2], [x, y - r * 0.55], [x + r, y + r * 0.2]]); return; }
  if (kind === 'wide') {
    c.fillStyle = ink(white); D2.ell(c, x, y, r * 1.35, r * 1.5);
    c.fillStyle = ink(E, 'print'); D2.ell(c, x, y, r * 0.72, r * 0.8); hi(0.26);
    browAt(r * 2.3, -0.3); return;
  }
  if (kind === 'sly') {
    c.fillStyle = ink(E, 'print'); D2.ell(c, x, y - r * 0.15, r * 0.95, r * 0.7);
    c.fillStyle = ink(lid || '#c9a27c', 'print'); D2.rect(c, x - r * 1.2, y, r * 2.4, r * 1.1);
    browAt(r * 1.5, -0.7); return;
  }
  c.fillStyle = ink(E, 'print'); D2.ell(c, x, y, r * 0.95, r * 1.1); hi(kind === 'sad' ? 0.42 : 0.34);
  if (kind === 'sad') browAt(r * 1.75, 1.1);
  if (kind === 'firm') browAt(r * 1.45, -1.0, r * 0.5);
}
/** A mouth printed on a plate: kind (MOUTHS), centred at (x, y), half width w. */
function mouth(c, ink, kind, x, y, w, { ink: E = '#2a1a10', inside = '#7e2a26', tongue = '#ee8f8a', tooth = '#fffaf0' } = {}) {
  const lw = w * 0.32;
  if (kind === 'smile') return line(c, ink, E, lw, [[x - w, y + w * 0.3], [x, y - w * 0.45], [x + w, y + w * 0.3]]);
  if (kind === 'frown') return line(c, ink, E, lw, [[x - w, y - w * 0.4], [x, y + w * 0.3], [x + w, y - w * 0.4]]);
  if (kind === 'flat') return line(c, ink, E, lw * 0.9, [[x - w * 0.7, y], [x + w * 0.7, y]], false);
  if (kind === 'wavy') return line(c, ink, E, lw * 0.9, [[x - w, y], [x - w * 0.5, y + w * 0.25], [x, y], [x + w * 0.5, y + w * 0.25], [x + w, y]], false);
  c.fillStyle = ink(inside);
  if (kind === 'o') { D2.ell(c, x, y, w * 0.42, w * 0.5); return; }
  if (kind === 'shout') { D2.ell(c, x, y - w * 0.15, w * 0.62, w * 0.82); c.fillStyle = ink(tongue, 'print'); D2.ell(c, x, y - w * 0.6, w * 0.38, w * 0.22); return; }
  if (kind === 'chew') { D2.ell(c, x, y, w * 0.55, w * 0.24); return; }
  if (kind === 'grin' || kind === 'teeth' || kind === 'tongue' || kind === 'open') {
    const d = kind === 'open' ? w * 0.75 : w * 0.62;
    c.beginPath(); c.moveTo(x - w, y + w * 0.12); c.lineTo(x + w, y + w * 0.12); c.bezierCurveTo(x + w, y - d * 1.3, x - w, y - d * 1.3, x - w, y + w * 0.12); c.closePath(); c.fill();
    if (kind === 'teeth') { c.fillStyle = ink(tooth, 'print'); for (const k of [-0.55, -0.18, 0.18, 0.55]) D2.rect(c, x + k * w - w * 0.15, y - w * 0.12, w * 0.3, w * 0.24, w * 0.04); }
    else if (kind === 'tongue') { c.fillStyle = ink(tongue); blob(c, [[x - w * 0.42, y - w * 0.2], [x + w * 0.42, y - w * 0.2], [x + w * 0.4, y - w * 1.05], [x, y - w * 1.3], [x - w * 0.4, y - w * 1.05]]); }
    else { c.fillStyle = ink(tongue, 'print'); D2.ell(c, x, y - d * 0.62, w * 0.45, w * 0.2); }
    return;
  }
  // openSad
  blob(c, [[x - w * 0.7, y - w * 0.3], [x - w * 0.3, y + w * 0.05], [x + w * 0.3, y + w * 0.05], [x + w * 0.7, y - w * 0.3], [x + w * 0.4, y - w * 0.7], [x - w * 0.4, y - w * 0.7]]);
}
const fur = (col, k = 0.05, shadeCol = '#3a2414') => (P) => { P.gradient(sh(col, -k), sh(col, k), 0); P.innerShade(shadeCol, { alpha: 0.2, blurPx: 7 }); };

// =====================================================================================================================
/**
 * buildBeast(H, opts): a four-legged paper animal. opts: L (body length), Hb (body height), Wb (body width: the cross
 * card), legH, legW, faceW, faceH, neckH, ear ('long' | 'flop' | 'point'), earL, tail ('tuft' | 'wag' | 'long'), col
 * { coat, lit, deep, belly, muzzle, earIn, nose, hoof, mane, cheek, eye, spots }, name, ppu.
 * Returns { group, setFace(name, open), pose(p), headPoint(), backY, clips() }.
 */
export function buildBeast(H, o = {}) {
  const P = { name: 'beast', L: 1.6, Hb: 0.75, Wb: 0.55, legH: 0.7, legW: 0.2, faceW: 0.62, faceH: 0.72, neckH: 0.45, neckF: 0.62, ear: 'point', earL: 0.36, tail: 'wag', ppu: 210, stripes: 0, ...o };
  const C = { coat: '#a3a0a8', lit: '#b8b6bd', deep: '#86838c', belly: '#e9e2d6', muzzle: '#e8e0d4', earIn: '#f0b8ae', nose: '#3a2a26', hoof: '#5a4a44', mane: '#4e4650', cheek: '#f2a093', eye: '#2a1a10', ...(o.col || {}) };
  const K = actorKit(H, { T: 0.028, ppu: P.ppu, edge: 0.012, edgeColor: sh(C.lit, 0.08), depth: 0.32, shade: '#3a2414' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = P.name;
  const hop = pivot(g, 0, 0, 0, `${P.name} hop`), tilt = pivot(hop, 0, P.legH, 0, `${P.name} tilt`);   // pitch about the hips' line
  const Y = (y) => y - P.legH;
  const { L, Hb, Wb, legH } = P, top = legH + Hb, nz = L / 2 * P.neckF, ny = top + P.neckH;
  // ---- the body: its profile (with the neck going up to the head) and a cross card through its middle --------------
  const prof = [[-L / 2, legH + Hb * 0.45], [-L / 2 + 0.06, legH + Hb * 0.85], [-L * 0.3, top], [L * 0.05, top - Hb * 0.06], [nz - 0.16, top + 0.02], [nz - 0.1, ny - 0.1], [nz + 0.08, ny - 0.07], [nz + 0.2, top - Hb * 0.1],
    [L / 2, legH + Hb * 0.5], [L / 2 - 0.08, legH + 0.06], [L * 0.1, legH - 0.02], [-L * 0.3, legH], [-L / 2 + 0.05, legH + 0.08]];
  const side = K.piece((c, ink) => {
    c.fillStyle = ink(C.coat); blob(c, prof);
    c.fillStyle = ink(C.belly); blob(c, [[-L * 0.32, legH + 0.03], [-L * 0.1, legH + Hb * 0.22], [L * 0.25, legH + Hb * 0.22], [L * 0.42, legH + 0.08], [L * 0.1, legH + 0.0]]);
    if (P.ear === 'long') { c.fillStyle = ink(C.mane); ribbon(c, [[nz - 0.12, ny - 0.02], [nz - 0.2, top + 0.04], [-L * 0.1, top + 0.0]], 0.13, 0.05); }   // the donkey's mane
    if (P.stripes) { for (let k = 0; k < P.stripes; k++) { const x = -L * 0.3 + k * L * 0.16; c.fillStyle = ink(C.deep, 'print'); ribbon(c, [[x, top - 0.02], [x + 0.04, top - Hb * 0.35]], 0.07, 0.03); } }
  }, L + 0.6, ny + 0.3, `${P.name} body`, { layer: { depth: 0.8 } });
  const bodySide = K.card(side, { y: Y(0), ry: PROFILE, parent: tilt, name: `${P.name} body side`, back: fur(C.deep) });
  const cross = K.card(K.piece((c, ink) => { c.fillStyle = ink(C.coat); D2.ell(c, 0, legH + Hb * 0.5, Wb / 2, Hb * 0.46); c.fillStyle = ink(C.belly); D2.ell(c, 0, legH + Hb * 0.3, Wb * 0.32, Hb * 0.22); }, Wb + 0.1, top + 0.1, `${P.name} cross`, { layer: { depth: 0.7 } }),
    { y: Y(0), z: -L * 0.12, parent: tilt, name: `${P.name} cross`, back: fur(C.deep) });
  slotted(7000 + Math.round(L * 100), bodySide, cross);
  // ---- legs: four cards in side planes beside the body, on hip and shoulder pivots ----------------------------------
  const legPiece = (front) => K.piece((c, ink) => {
    c.fillStyle = ink(front ? C.coat : C.deep); ribbon(c, [[0, legH + 0.1], [front ? 0.02 : -0.03, legH * 0.5], [0, 0.07]], P.legW, P.legW * 0.78);
    c.fillStyle = ink(C.hoof); D2.ell(c, 0.015, 0.06, P.legW * 0.52, 0.065);
  }, P.legW + 0.2, legH + 0.22, `${P.name} leg`, { layer: { depth: 0.6 } });
  const legF = legPiece(true), legB = legPiece(false), xs = Wb * 0.5 - 0.04, zs = L * 0.34;
  const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([sx, sz]) => {
    const p = pivot(tilt, sx * xs, 0.04, sz * zs, `${P.name} leg ${sx} ${sz}`);
    K.card(sz > 0 ? legF : legB, { parent: p, y: -legH - 0.04, ry: PROFILE, name: `${P.name} leg`, back: fur(C.deep, 0.03) });
    return p;
  });
  // ---- tail -------------------------------------------------------------------------------------------------------
  const tailP = pivot(tilt, 0, Y(top - Hb * 0.18), -L / 2 + 0.06, `${P.name} tail`);
  K.card(K.piece((c, ink) => {
    c.translate(0.6, 0.65);                                   // the root at drawing (0.6, 0.65): the card is shifted back by it
    if (P.tail === 'tuft') { c.fillStyle = ink(C.coat); ribbon(c, [[0, 0], [-0.12, -0.15], [-0.16, -0.42]], 0.06, 0.05); c.fillStyle = ink(C.mane); D2.ell(c, -0.17, -0.5, 0.07, 0.13); }
    else if (P.tail === 'long') { c.fillStyle = ink(C.coat); ribbon(c, [[0, 0], [-0.25, 0.08], [-0.38, 0.35], [-0.3, 0.6], [-0.4, 0.75]], 0.08, 0.065); c.fillStyle = ink(C.belly); D2.ell(c, -0.4, 0.76, 0.045, 0.05); }
    else { c.fillStyle = ink(C.coat); ribbon(c, [[0, 0], [-0.18, 0.1], [-0.26, 0.3], [-0.22, 0.42]], 0.1, 0.06); c.fillStyle = ink(C.belly); D2.ell(c, -0.22, 0.43, 0.045, 0.05); }
    c.translate(-0.6, -0.65);
  }, 1.3, 1.55, `${P.name} tail`, { layer: { depth: 0.6 } }), { parent: tailP, y: -0.65, z: -0.6, ry: PROFILE, name: `${P.name} tail` });
  // ---- the head on a neck pivot -------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(ny - 0.12), nz + 0.02, `${P.name} neck`), head = pivot(neck, 0, 0, 0, `${P.name} head`);
  const { faceW: fw, faceH: fh } = P, ZF = 0.14, FY = 0.1;
  const FACE = P.ear === 'long'
    ? sym([[0, fh], [fw * 0.36, fh * 0.97], [fw * 0.5, fh * 0.8], [fw * 0.47, fh * 0.5], [fw * 0.4, fh * 0.2], [fw * 0.3, 0.0], [0, -0.03]])
    : P.ear === 'flop' ? sym([[0, fh], [fw * 0.4, fh * 0.95], [fw * 0.52, fh * 0.65], [fw * 0.47, fh * 0.3], [fw * 0.3, 0.03], [0, -0.02]])
      : sym([[0, fh * 0.95], [fw * 0.38, fh * 0.92], [fw * 0.52, fh * 0.6], [fw * 0.46, fh * 0.28], [fw * 0.26, 0.04], [0, 0.0]]);
  const ER = fw * 0.075, EX = fw * 0.22, EYv = P.ear === 'long' ? fh * 0.66 : fh * 0.6;
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(C.coat); blob(c, FACE);
    c.fillStyle = ink(C.lit); blob(c, sym([[0, fh * 0.92], [fw * 0.3, fh * 0.86], [fw * 0.34, fh * 0.62], [0, fh * 0.55]]));
    if (P.ear === 'long') { c.fillStyle = ink(C.mane); blob(c, sym([[0, fh * 1.04], [fw * 0.12, fh * 1.0], [fw * 0.1, fh * 0.86], [0, fh * 0.8]])); }
    if (P.stripes) { c.fillStyle = ink(C.deep, 'print'); for (const k of [-1, 0, 1]) ribbon(c, [[k * fw * 0.1, fh * 0.92], [k * fw * 0.08, fh * 0.78]], 0.035, 0.02); }
    c.fillStyle = ink(C.cheek, 'print'); D2.ell(c, -fw * 0.33, fh * 0.42, fw * 0.08, fw * 0.06); D2.ell(c, fw * 0.33, fh * 0.42, fw * 0.08, fw * 0.06);
    for (const sx of [-1, 1]) eye(c, ink, kind, sx * EX, EYv, ER, sx, { ink: C.eye, brow: sh(C.deep, -0.35), lid: C.coat });
    c.translate(0, -FY);
  }, fw + 0.2, fh * 1.12 + FY + 0.05, `${P.name} face`, { layer: { depth: 0.8 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: -FY, name: `${P.name} face`, back: fur(C.deep, 0.03) });
  const skull = K.card([[[0, fh * 0.32], [0, fh * 0.9], [-fw * 0.3, fh * 0.92], [-fw * 0.55, fh * 0.75], [-fw * 0.52, fh * 0.45], [-fw * 0.3, fh * 0.32]], fur(sh(C.coat, -0.03))],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${P.name} skull` });
  slotted(7100 + Math.round(L * 100), bodySide, skull);
  // the muzzle: a plate on a stand-off with the nose and the mouth, one card per mouth
  const MW = P.ear === 'long' ? fw * 0.4 : fw * 0.3, MH = P.ear === 'long' ? fh * 0.36 : fh * 0.3, MZ = ZF + 0.07;
  const muzzlePiece = (kind) => K.piece((c, ink) => {
    const drop = ['open', 'openSad', 'shout', 'tongue'].includes(kind) ? MH * 0.25 : 0;
    c.translate(0, drop + 0.02);
    c.fillStyle = ink(C.muzzle); blob(c, sym([[0, MH], [MW * 0.75, MH * 0.95], [MW, MH * 0.55], [MW * 0.85, MH * 0.1 - drop * 0.5], [MW * 0.4, -drop], [0, -drop - 0.01]]));
    c.fillStyle = ink(C.nose);
    if (P.ear === 'long') { D2.ell(c, -MW * 0.42, MH * 0.66, MW * 0.12, MW * 0.08, 0.5); D2.ell(c, MW * 0.42, MH * 0.66, MW * 0.12, MW * 0.08, -0.5); }
    else blob(c, sym([[0, MH * 0.95], [MW * 0.32, MH * 0.92], [MW * 0.22, MH * 0.7], [0, MH * 0.58]]));
    if (P.ear === 'point') for (const sx of [-1, 1]) for (const k of [0, 1]) line(c, ink, '#5a4a40', 0.012, [[sx * MW * 0.55, MH * (0.5 - k * 0.15)], [sx * MW * 1.5, MH * (0.62 - k * 0.32)]], false);
    mouth(c, ink, kind, 0, MH * 0.3, MW * 0.42);
    c.translate(0, -drop - 0.02);
  }, MW * 3.4, MH + 0.4, `${P.name} mouth ${kind}`, { layer: { depth: 0.7 }, soft: 0.14 });
  const muzzle = K.faces(MOUTHS, muzzlePiece, { parent: head, z: MZ, y: -0.02, name: `${P.name} muzzle`, back: fur(C.deep, 0.02) });
  for (const n of MOUTHS) { const drop = ['open', 'openSad', 'shout', 'tongue'].includes(n) ? MH * 0.25 : 0; muzzle.cards[n].position.y = -0.04 - drop; }
  K.card([[[0, MH * 0.15], [MZ - ZF - T - GAP * 1.5, MH * 0.2], [MZ - ZF - T - GAP * 1.5, MH * 0.8], [0, MH * 0.85]], fur(C.muzzle, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, ry: PROFILE, name: `${P.name} muzzle fin`, rim: 0.006 });
  // ears
  const earPiece = K.piece((c, ink) => {
    const l = P.earL;
    if (P.ear === 'long') { c.fillStyle = ink(C.coat); D2.ell(c, 0, l * 0.5, l * 0.22, l * 0.5); c.fillStyle = ink(C.earIn); D2.ell(c, 0, l * 0.5, l * 0.11, l * 0.36); c.fillStyle = ink(C.mane); D2.ell(c, 0, l * 0.93, l * 0.12, l * 0.08); }
    else if (P.ear === 'flop') { c.fillStyle = ink(C.deep); blob(c, [[-l * 0.2, l], [l * 0.2, l], [l * 0.26, l * 0.4], [0, 0.0], [-l * 0.26, l * 0.4]]); }
    else { c.fillStyle = ink(C.coat); c.beginPath(); c.moveTo(-l * 0.4, 0); c.lineTo(l * 0.4, 0); c.lineTo(0.0, l); c.closePath(); c.fill(); c.fillStyle = ink(C.earIn); c.beginPath(); c.moveTo(-l * 0.22, l * 0.12); c.lineTo(l * 0.22, l * 0.12); c.lineTo(0, l * 0.7); c.closePath(); c.fill(); }
  }, P.earL * 1.0 + 0.1, P.earL + 0.1, `${P.name} ear`, { layer: { depth: 0.7 } });
  const ears = [-1, 1].map((sd) => {
    const flop = P.ear === 'flop', p = pivot(head, sd * fw * (flop ? 0.46 : 0.3), fh * (flop ? 0.92 : 0.82), ZF - 0.05, `${P.name} ear ${sd}`);
    p.userData.base = flop ? [0, 0, sd * rad(180 - 18)] : [-rad(10), sd * rad(12), -sd * rad(P.ear === 'long' ? 14 : 22)];
    p.rotation.set(...p.userData.base, 'YXZ');
    K.card(earPiece, { parent: p, name: `${P.name} ear ${sd}`, back: fur(C.deep, 0.03) });
    return p;
  });
  const beast = {
    group: g, hop, tilt, neck, head, legs, tail: tailP, ears, face, muzzle, P, expr: null,
    backY: top - 0.02, length: L, headTop: ny + fh,
    setFace(name, open = false) { const f = FACES[name] || FACES.look; face.show(f.eyes); muzzle.show(open ? f.talk : f.mouth); beast.expr = name; },
    /** p: y, lean (deg, + nose down), roll, headYaw, headPitch (+ down), headRoll, walk (phase, rad), stride (0..1),
     *  lie (0..1), kick (0..1), ear (deg droop +), tail (deg), tailUp (deg), reach (front legs up, deg). */
    pose(p = {}) {
      const lie = p.lie ?? 0, s = p.stride ?? 0, ph = p.walk ?? 0;
      hop.position.set(p.x ?? 0, (p.y ?? 0) - lie * (legH - 0.1) + s * 0.03 * Math.abs(Math.sin(ph)), 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.roll ?? 0));
      neck.rotation.set(0, rad(p.headYaw ?? 0), 0);
      head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      const sw = [Math.sin(ph), Math.sin(ph + Math.PI), Math.sin(ph + Math.PI), Math.sin(ph)];
      legs.forEach((lg, i) => {
        const front = i < 2;
        let a = -26 * s * sw[i];
        if (lie) a = a * (1 - lie) + (front ? -82 : 82) * lie;
        if (!front && p.kick) a += 75 * p.kick;
        if (front && p.reach) a -= p.reach;
        lg.rotation.x = rad(a);
      });
      tailP.rotation.set(-rad(p.tailUp ?? 0), 0, rad(p.tail ?? 0));
      ears.forEach((e, i) => { const b = e.userData.base, sd = i ? 1 : -1; e.rotation.set(b[0] + rad(P.ear === 'flop' ? 0 : (p.ear ?? 0)), b[1], b[2] + (P.ear === 'flop' ? -sd * rad(p.ear ?? 0) * 0.3 : sd * rad(p.ear ?? 0) * 0.6), 'YXZ'); });
    },
    headPoint(x = 0, y = fh * 0.5, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  // the cat's eyes in the dark: two small discs that light themselves (unlit material), shown only for 'glow'
  const gm = new THREE.MeshBasicMaterial({ color: '#ffe36a' }), glow = new THREE.Group();
  for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(ER * 1.15, 18), gm); m.position.set(sx * EX, EYv - FY + 0.0, ZF + T / 2 + 0.006); glow.add(m); const pu = new THREE.Mesh(new THREE.PlaneGeometry(ER * 0.32, ER * 1.7), new THREE.MeshBasicMaterial({ color: '#2a1a10' })); pu.position.set(sx * EX, EYv - FY, ZF + T / 2 + 0.009); glow.add(pu); }
  glow.position.y = FY; glow.visible = false; head.add(glow); beast.glow = glow;
  beast.setFace('look'); beast.pose({});
  return beast;
}

// =====================================================================================================================
/** buildBird(H, opts): the rooster. opts: size, col { body, lit, deep, tail, tail2, comb, beak, leg, breast }. */
export function buildBird(H, o = {}) {
  const S = o.size ?? 1, name = o.name || 'rooster';
  const C = { body: '#c8553a', lit: '#de7650', deep: '#9c3c2a', breast: '#e9a24c', tail: '#2f4a3c', tail2: '#3f6a52', comb: '#e23b36', beak: '#f2b33c', leg: '#e6a83a', eye: '#2a1a10', cheek: '#f08a7a', ...(o.col || {}) };
  const K = actorKit(H, { T: 0.025, ppu: 230, edge: 0.01, edgeColor: sh(C.lit, 0.08), depth: 0.3, shade: '#3a2414' });
  const T = K.T, GAP = 0.011, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.42 * S, 0, `${name} tilt`);
  const Y = (y) => y - 0.42;
  const body = K.piece((c, ink) => {
    c.fillStyle = ink(C.tail); for (const [a, l] of [[1.9, 0.62], [1.6, 0.7], [1.3, 0.62], [1.05, 0.5]]) ribbon(c, [[-0.22, 0.62], [-0.22 - Math.cos(a) * l * 0.4, 0.62 + Math.sin(a) * l * 0.55], [-0.24 - Math.cos(a) * l * 0.7 - 0.12, 0.62 + Math.sin(a) * l * 0.85 - 0.1]], 0.13, 0.05);
    c.fillStyle = ink(C.tail2); ribbon(c, [[-0.24, 0.66], [-0.42, 1.02], [-0.6, 1.0]], 0.09, 0.04);
    c.fillStyle = ink(C.body); blob(c, [[-0.36, 0.62], [-0.2, 0.86], [0.12, 0.9], [0.28, 1.08], [0.36, 0.86], [0.34, 0.58], [0.16, 0.42], [-0.12, 0.4], [-0.32, 0.48]]);
    c.fillStyle = ink(C.breast); blob(c, [[0.1, 0.5], [0.3, 0.6], [0.34, 0.84], [0.22, 0.8], [0.06, 0.62]]);
  }, 1.5, 1.35, `${name} body`, { layer: { depth: 0.8 } });
  const bodySide = K.card(body, { y: Y(0), ry: PROFILE, parent: tilt, name: `${name} body side`, back: fur(C.deep) });
  const cross = K.card(K.piece((c, ink) => { c.fillStyle = ink(C.body); D2.ell(c, 0, 0.65, 0.2, 0.24); c.fillStyle = ink(C.breast); D2.ell(c, 0, 0.6, 0.12, 0.16); }, 0.5, 0.95, `${name} cross`, { layer: { depth: 0.7 } }), { y: Y(0), z: 0.06, parent: tilt, name: `${name} cross`, back: fur(C.deep) });
  slotted(7300, bodySide, cross);
  tilt.scale.setScalar(S); tilt.position.y = 0.42 * S;
  const legs = [-1, 1].map((sd) => {
    const p = pivot(hop, sd * 0.07 * S, 0.44 * S, 0, `${name} leg ${sd}`);
    K.card(K.piece((c, ink) => { c.fillStyle = ink(C.leg); ribbon(c, [[0, 0.46], [0.02, 0.06]], 0.05, 0.04); ribbon(c, [[-0.02, 0.05], [0.14, 0.02]], 0.04, 0.03); ribbon(c, [[0, 0.05], [-0.12, 0.02]], 0.035, 0.03); }, 0.4, 0.52, `${name} leg`, { layer: { depth: 0.5 } }),
      { parent: p, y: -0.44, ry: PROFILE, name: `${name} leg`, back: fur(C.leg, 0.02) });
    p.scale.setScalar(S);
    return p;
  });
  const wingPiece = K.piece((c, ink) => { c.translate(0, 0.28); c.fillStyle = ink(C.deep); blob(c, [[0.14, 0.0], [0.0, 0.04], [-0.26, -0.06], [-0.36, -0.2], [-0.12, -0.24], [0.12, -0.14]]); c.fillStyle = ink(C.lit, 'print'); for (const k of [0, 1, 2]) ribbon(c, [[0.05 - k * 0.1, -0.04], [-0.05 - k * 0.1, -0.18]], 0.03, 0.02); c.translate(0, -0.28); }, 0.8, 0.36, `${name} wing`, { layer: { depth: 0.6 } });
  const wings = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.21, Y(0.8), 0.0, `${name} wing ${sd}`); K.card(wingPiece, { parent: p, y: -0.28, ry: PROFILE, name: `${name} wing`, back: fur(C.deep, 0.02) }); return p; });
  const neck = pivot(tilt, 0, Y(0.98), 0.24, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.08, FY = 0.05, fw = 0.36, fh = 0.36;
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(C.comb); for (const [x, y, r] of [[-0.08, fh * 1.02, 0.07], [0, fh * 1.1, 0.08], [0.08, fh * 1.03, 0.07]]) D2.ell(c, x, y, r, r);
    c.fillStyle = ink(C.body); blob(c, sym([[0, fh], [fw * 0.4, fh * 0.92], [fw * 0.5, fh * 0.55], [fw * 0.38, fh * 0.15], [0, 0.0]]));
    c.fillStyle = ink(C.cheek, 'print'); D2.ell(c, -fw * 0.3, fh * 0.36, 0.035, 0.03); D2.ell(c, fw * 0.3, fh * 0.36, 0.035, 0.03);
    for (const sx of [-1, 1]) eye(c, ink, kind, sx * fw * 0.2, fh * 0.6, 0.026, sx, { ink: C.eye, brow: '#5a2018', lid: C.body });
    c.translate(0, -FY);
  }, fw + 0.2, fh + 0.3, `${name} face`, { layer: { depth: 0.8 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: -FY, name: `${name} face`, back: fur(C.deep, 0.03) });
  const skull = K.card([[[0, 0.05], [0, fh * 0.95], [-0.08, fh * 1.18], [-0.2, fh * 1.08], [-0.24, fh * 0.6], [-0.12, 0.08]], (Pp) => { fur(C.body)(Pp); Pp.layer((c) => { D2.ell(c, -0.1, fh * 1.08, 0.06, 0.06); }, C.comb, { depth: 0.5 }); }],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(7301, skull, bodySide);
  const BEAK = { closed: 0, open: 1, crow: 2 };
  const beakPiece = (k) => K.piece((c, ink) => {
    const o2 = [0, 0.05, 0.1][k]; c.translate(0, 0.16);
    c.fillStyle = ink(C.comb); D2.ell(c, 0, 0.03 - o2, 0.045, 0.07);                          // the wattle
    c.fillStyle = ink(C.beak); c.beginPath(); c.moveTo(-0.07, 0.14); c.lineTo(0.07, 0.14); c.lineTo(0, 0.07 + (k ? 0.02 : 0)); c.closePath(); c.fill();
    if (k) { c.fillStyle = ink('#7e2a26'); D2.ell(c, 0, 0.09 - o2 * 0.4, 0.04, 0.02 + o2 * 0.35); c.fillStyle = ink(sh(C.beak, -0.08)); c.beginPath(); c.moveTo(-0.055, 0.08 - o2 * 0.7); c.lineTo(0.055, 0.08 - o2 * 0.7); c.lineTo(0, 0.03 - o2 * 0.9); c.closePath(); c.fill(); }
    c.translate(0, -0.16);
  }, 0.3, 0.36, `${name} beak ${k}`, { layer: { depth: 0.6 }, soft: 0.12 });
  const beakSet = K.faces(['closed', 'open', 'crow'], (n) => beakPiece(BEAK[n]), { parent: head, z: ZF + 0.05, y: 0.04, name: `${name} beak`, back: fur(C.beak, 0.02) });
  for (const n of Object.keys(BEAK)) beakSet.cards[n].position.y = 0.04 - 0.16;
  const bird = {
    group: g, hop, tilt, neck, head, legs, wings, face, beak: beakSet, expr: null, height: 1.25 * S, headTop: (0.98 + fh + 0.1) * S,
    setFace(name2, open = false) { const f = FACES[name2] || FACES.look; face.show(f.eyes); beakSet.show(name2 === 'crow' ? 'crow' : open ? 'open' : 'closed'); bird.expr = name2; },
    /** p: y, lean, headYaw, headPitch, headRoll, flap (0..1 wings up), walk (phase), stride, crouch (0..1). */
    pose(p = {}) {
      const s = p.stride ?? 0, ph = p.walk ?? 0, cr = p.crouch ?? 0;
      hop.position.set(0, (p.y ?? 0) + s * 0.03 * Math.abs(Math.sin(ph)) - cr * 0.12 * S, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.roll ?? 0));
      neck.rotation.set(0, rad(p.headYaw ?? 0), 0); head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      legs.forEach((lg, i) => { lg.rotation.x = rad(-30 * s * Math.sin(ph + i * Math.PI)); lg.scale.y = S * (1 - cr * 0.3); });
      wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * rad(-70 * (p.flap ?? 0)); });
    },
    headPoint(x = 0, y = fh * 0.5, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  bird.setFace('look'); bird.pose({});
  return bird;
}

// =====================================================================================================================
/**
 * buildPerson(H, opts): the miller and the robbers. opts: size, hat ('cap' | 'beanie' | 'band' | null), beard (bool),
 * mask (bool), apron (bool), col { skin, coat, coatDeep, trousers, boots, hat, hair, beard, apron, mask }.
 */
export function buildPerson(H, o = {}) {
  const S = o.size ?? 1, name = o.name || 'person';
  const C = { skin: '#f0c7a0', skinDeep: '#dba882', coat: '#6a7a9a', coatDeep: '#4f5d7a', trousers: '#5a4a3a', boots: '#3a2a20', hat: '#c23a2e', hair: '#5a3a24', beard: '#5a3a24', apron: '#f4ecdc', mask: '#2a2228', eye: '#2a1a10', cheek: '#ef9a86', ...(o.col || {}) };
  const K = actorKit(H, { T: 0.03, ppu: 190, edge: 0.012, edgeColor: sh(C.coat, 0.2), depth: 0.32, shade: '#3a2414' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), body = pivot(hop, 0, 0, 0, `${name} body`);
  body.scale.setScalar(S);
  const legs = K.card(K.piece((c, ink) => {
    c.fillStyle = ink(C.trousers); blob(c, [[-0.3, 0.86], [0.3, 0.86], [0.27, 0.12], [0.04, 0.12], [0.0, 0.62], [-0.04, 0.12], [-0.27, 0.12]]);
    c.fillStyle = ink(C.boots); D2.ell(c, -0.16, 0.08, 0.15, 0.09); D2.ell(c, 0.16, 0.08, 0.15, 0.09);
  }, 0.8, 0.95, `${name} legs`, { layer: { depth: 0.7 } }), { parent: body, z: 0.02, name: `${name} legs`, back: fur(C.trousers, 0.03) });
  const torsoP = pivot(body, 0, 0.8, 0, `${name} torso`);
  const torso = K.card(K.piece((c, ink) => {
    c.fillStyle = ink(C.coat); blob(c, sym([[0, 0.92], [0.22, 0.9], [0.36, 0.78], [0.42, 0.4], [0.4, 0.04], [0, -0.02]]));
    if (o.apron) { c.fillStyle = ink(C.apron); blob(c, sym([[0, 0.66], [0.16, 0.64], [0.24, 0.3], [0.3, 0.0], [0, -0.02]])); }
    else { c.fillStyle = ink(C.coatDeep, 'print'); D2.rect(c, -0.4, 0.12, 0.8, 0.08); c.fillStyle = ink('#d8b04a', 'print'); D2.rect(c, -0.06, 0.1, 0.12, 0.12, 0.02); }
  }, 1.0, 1.0, `${name} torso`, { layer: { depth: 0.8 } }), { parent: torsoP, z: 0.08, name: `${name} torso`, back: fur(C.coatDeep) });
  const torsoSide = K.card([[[0, 0], [0, 0.9], [-0.1, 0.92], [-0.26, 0.6], [-0.28, 0.0]], fur(sh(C.coat, -0.05))], { parent: torsoP, z: 0.08 - T / 2 - GAP, ry: PROFILE, name: `${name} torso side` });
  slotted(7400 + Math.round(S * 50) + (o.seed || 0), torso, torsoSide, legs);
  const armPiece = K.piece((c, ink) => { c.translate(0, 0.62); c.fillStyle = ink(C.coat); ribbon(c, [[0, 0], [0.02, -0.25], [0, -0.48]], 0.18, 0.15); c.fillStyle = ink(C.skin); D2.ell(c, 0, -0.54, 0.085, 0.085); c.translate(0, -0.62); }, 0.3, 0.68, `${name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(torsoP, sd * 0.45, 0.82, 0.12, `${name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.62, ry: sd * rad(28), name: `${name} arm`, back: fur(C.coatDeep, 0.02) }); return p; });
  const neck = pivot(torsoP, 0, 0.9, 0.04, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.14, FY = 0.14, fw = 0.62, fh = 0.62;
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(C.hair); blob(c, sym([[0, fh * 1.02], [fw * 0.42, fh * 0.94], [fw * 0.54, fh * 0.6], [fw * 0.5, fh * 0.42], [0, fh * 0.5]]));
    c.fillStyle = ink(C.skin); blob(c, sym([[0, fh * 0.9], [fw * 0.36, fh * 0.86], [fw * 0.46, fh * 0.55], [fw * 0.42, fh * 0.22], [fw * 0.24, 0.02], [0, -0.02]]));
    if (o.beard) { c.fillStyle = ink(C.beard); blob(c, sym([[0, fh * 0.34], [fw * 0.3, fh * 0.36], [fw * 0.44, fh * 0.42], [fw * 0.4, fh * 0.12], [fw * 0.22, -0.06], [0, -0.1]])); }
    if (o.mask) { c.fillStyle = ink(C.mask); D2.rect(c, -fw * 0.46, fh * 0.5, fw * 0.92, fh * 0.2, 0.04); c.fillStyle = ink(C.skin, 'print'); D2.ell(c, -fw * 0.2, fh * 0.6, 0.06, 0.05); D2.ell(c, fw * 0.2, fh * 0.6, 0.06, 0.05); }
    c.fillStyle = ink(C.cheek, 'print'); D2.ell(c, -fw * 0.3, fh * 0.38, 0.05, 0.035); D2.ell(c, fw * 0.3, fh * 0.38, 0.05, 0.035);
    c.fillStyle = ink(C.skinDeep, 'print'); D2.ell(c, 0, fh * 0.44, 0.05, 0.06);
    for (const sx of [-1, 1]) eye(c, ink, kind, sx * fw * 0.2, fh * 0.6, 0.032, sx, { ink: C.eye, brow: sh(C.hair, -0.2), lid: o.mask ? C.mask : C.skin });
    if (o.moustache) { c.fillStyle = ink(C.beard); blob(c, [[-fw * 0.2, fh * 0.32], [0, fh * 0.36], [fw * 0.2, fh * 0.32], [fw * 0.14, fh * 0.26], [0, fh * 0.3], [-fw * 0.14, fh * 0.26]]); }
    c.translate(0, -FY);
  }, fw + 0.2, fh + 0.32, `${name} face`, { layer: { depth: 0.8 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, y: -FY, name: `${name} face`, back: fur(C.hair, 0.03) });
  const skull = K.card([[[0, 0.05], [0, fh * 0.9], [-0.18, fh * 0.98], [-0.36, fh * 0.75], [-0.34, fh * 0.25], [-0.16, 0.04]], fur(C.hair)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(7450 + Math.round(S * 50) + (o.seed || 0), skull, torsoSide);
  const mouthPiece = (kind) => K.piece((c, ink) => { c.fillStyle = ink(o.beard ? C.beard : C.skin); D2.ell(c, 0, 0.12, 0.13, 0.095); mouth(c, ink, kind, 0, 0.12, 0.075, {}); }, 0.3, 0.26, `${name} mouth ${kind}`, { layer: { depth: 0.4 }, soft: 0.08 });
  const mouthSet = K.faces(MOUTHS, mouthPiece, { parent: head, z: ZF + T + GAP, y: fh * 0.2 - 0.12 + 0.02, name: `${name} mouth`, back: false });
  if (o.hat) {
    const hat = K.piece((c, ink) => {
      if (o.hat === 'cap') { c.fillStyle = ink(C.hat); blob(c, sym([[0, 0.3], [0.2, 0.28], [0.33, 0.12], [0.36, 0.0], [0, 0.0]])); c.fillStyle = ink(sh(C.hat, -0.1)); D2.rect(c, -0.37, -0.02, 0.74, 0.07, 0.03); }
      else if (o.hat === 'beanie') { c.fillStyle = ink(C.hat); blob(c, sym([[0, 0.34], [0.2, 0.3], [0.33, 0.12], [0.35, 0.0], [0, 0.0]])); c.fillStyle = ink(sh(C.hat, 0.12)); D2.ell(c, 0, 0.36, 0.07, 0.07); }
      else { c.fillStyle = ink(C.hat); blob(c, sym([[0, 0.2], [0.3, 0.16], [0.36, 0.0], [0, -0.02]])); c.fillStyle = ink(sh(C.hat, -0.12)); ribbon(c, [[0.3, 0.05], [0.44, -0.1], [0.5, -0.22]], 0.08, 0.05); }
    }, 1.1, 0.5, `${name} hat`, { layer: { depth: 0.7 } });
    K.card(hat, { parent: head, z: ZF + 0.03, y: fh * 0.86, name: `${name} hat`, back: fur(sh(C.hat, -0.1), 0.03) });
  }
  const person = {
    group: g, hop, body, torso: torsoP, neck, head, arms, face, mouth: mouthSet, expr: null, height: (0.8 + 0.9 + fh) * S,
    setFace(name2, open = false) { const f = FACES[name2] || FACES.look; face.show(f.eyes); mouthSet.show(open ? f.talk : f.mouth); person.expr = name2; },
    /** p: y, lean (deg, + forward), roll, headYaw, headPitch, headRoll, armL / armR [swing (+ forward up), out (deg)], walk (phase), stride. */
    pose(p = {}) {
      const s = p.stride ?? 0, ph = p.walk ?? 0;
      hop.position.set(0, (p.y ?? 0) + s * 0.05 * Math.abs(Math.sin(ph)), 0);
      body.rotation.set(rad(p.lean ?? 0), 0, rad((p.roll ?? 0) + 4 * s * Math.sin(ph)));
      neck.rotation.set(0, rad(p.headYaw ?? 0), 0); head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(a[0] + (i ? -1 : 1) * 30 * s * Math.sin(ph)), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
    },
    headPoint(x = 0, y = fh * 0.5, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  person.setFace('look'); person.pose({});
  return person;
}
