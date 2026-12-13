// 백설공주 / the cast: paper models built in code (no generated images), in the lion / mouse manner: toy proportions,
// a big readable head, replacement face cards (eyes) and mouth plates for every expression the lines use.
// ONE parameterised person (buildPerson) makes everyone: snow, queen, granny (the queen disguised), hunter, prince, and
// the seven dwarfs (buildDwarf: the same rig, short, with hat / beard / tunic colour options). The mirror is its own
// small model (buildMirror): a gold frame with a face on the glass. Each part is a function with options so it can move
// to a shared cast library later.
//
// Construction (papercraft mechanisms.md section 12), the model faces +z, the group's origin at the feet:
//   group (world place + yaw) > lie (rotates the whole figure onto its back: beds, the coffin) > hop > tilt (leans at
//   the hips) > body front card + its profile card (a T), arms on shoulder pivots, legs on hip pivots, the neck pivot >
//   head: face card (replacement per eye kind), mouth plate (replacement), hair back, fringe, skull profile (a T),
//   hat / crown / hood / beard.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eye card + mouth plate (closed) + mouth plate on a loud syllable. */
export const FACES = {
  look:      { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
  surprised: { eyes: 'wide',  mouth: 'o',     talk: 'oo' },
  sad:       { eyes: 'sad',   mouth: 'frown', talk: 'open' },
  worried:   { eyes: 'sad',   mouth: 'flat',  talk: 'open' },
  angry:     { eyes: 'angry', mouth: 'frown', talk: 'shout' },
  sly:       { eyes: 'sly',   mouth: 'smirk', talk: 'open' },
  sleep:     { eyes: 'shut',  mouth: 'flat',  talk: 'flat' },
  sleepy:    { eyes: 'half',  mouth: 'flat',  talk: 'yawn' },
  whisper:   { eyes: 'wide',  mouth: 'small', talk: 'o' },
  cry:       { eyes: 'cry',   mouth: 'frown', talk: 'shout' },
  cheer:     { eyes: 'arc',   mouth: 'grin',  talk: 'shout' },
};
const EYES = ['dot', 'arc', 'wide', 'sad', 'angry', 'sly', 'shut', 'half', 'cry'];
const MOUTHS = ['smile', 'open', 'grin', 'o', 'oo', 'frown', 'shout', 'smirk', 'flat', 'yawn', 'small'];

export const SKIN = { snow: '#fbe9dc', rose: '#f4cdb6', warm: '#efc3a2', tan: '#e2ad88', old: '#ecc9ae' };

// ---- the head's drawings (head units: the face is ~0.62 wide, ~0.6 tall, its chin at y = 0) --------------------------
function drawEye(c, ink, kind, sx, { lash = false, ey = 0.3, ex = 0.115, eyeInk = '#2a1a14', brow = '#4a3020' } = {}) {
  const x = sx * ex, y = ey, hi = (r, dx = -0.014, dy = 0.018) => { c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, x + dx * sx, y + dy, r, r); };
  const browAt = (lift, tilt, w = 0.02) => line(c, ink, brow, w, [[x - sx * 0.05, y + lift + tilt * 0.03], [x + sx * 0.05, y + lift - tilt * 0.03]], false);
  if (kind === 'arc') { line(c, ink, eyeInk, 0.024, [[x - 0.05, y - 0.012], [x, y + 0.045], [x + 0.05, y - 0.012]]); return; }
  if (kind === 'shut') { line(c, ink, eyeInk, 0.02, [[x - 0.05, y + 0.012], [x, y - 0.03], [x + 0.05, y + 0.012]]); if (lash) for (const k of [-1, 0, 1]) line(c, ink, eyeInk, 0.012, [[x + k * 0.03, y - 0.022 + Math.abs(k) * 0.01], [x + k * 0.04, y - 0.05 + Math.abs(k) * 0.01]], false); return; }
  if (kind === 'cry') { line(c, ink, eyeInk, 0.022, [[x - 0.05, y], [x, y - 0.025], [x + 0.05, y]]); c.fillStyle = ink('#9fd0ea', 'print'); D2.ell(c, x + sx * 0.03, y - 0.075, 0.018, 0.03); browAt(0.08, 1.1); return; }
  if (kind === 'half') { c.fillStyle = ink(eyeInk, 'print'); D2.ell(c, x, y - 0.008, 0.036, 0.022); line(c, ink, eyeInk, 0.018, [[x - 0.052, y + 0.012], [x + 0.052, y + 0.012]], false); return; }
  if (kind === 'wide') { c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, x, y, 0.058, 0.064); c.fillStyle = ink(eyeInk, 'print'); D2.ell(c, x, y - 0.004, 0.032, 0.036); hi(0.011); browAt(0.11, 0.45); return; }
  if (kind === 'sly') { c.fillStyle = ink(eyeInk, 'print'); D2.ell(c, x + sx * 0.012, y - 0.006, 0.034, 0.026); line(c, ink, eyeInk, 0.02, [[x - 0.056, y + 0.016], [x + 0.05, y + 0.024]], false); browAt(0.085, -0.75, 0.022); return; }
  c.fillStyle = ink(eyeInk, 'print'); D2.ell(c, x, y, 0.038, 0.046); hi(0.013);
  if (kind === 'sad') browAt(0.085, 1.15);
  if (kind === 'angry') browAt(0.075, -1.2, 0.024);
}
function drawMouthCut(c, ink, kind, { inner = '#7a2626' } = {}) {
  c.fillStyle = ink(inner);
  if (kind === 'smile') return ribbon(c, [[-0.052, 0.014], [0, -0.02], [0.052, 0.014]], 0.024, 0.024);
  if (kind === 'smirk') return ribbon(c, [[-0.045, -0.004], [0.01, -0.014], [0.056, 0.02]], 0.022, 0.022);
  if (kind === 'flat') return ribbon(c, [[-0.034, 0], [0.034, 0]], 0.02, 0.02);
  if (kind === 'frown') return ribbon(c, [[-0.047, -0.016], [0, 0.012], [0.047, -0.016]], 0.022, 0.022);
  if (kind === 'small') return D2.ell(c, 0, 0, 0.017, 0.019);
  if (kind === 'o') return D2.ell(c, 0, -0.004, 0.025, 0.031);
  const W = { open: [0.04, 0.032], grin: [0.062, 0.038], oo: [0.032, 0.044], shout: [0.052, 0.052], yawn: [0.038, 0.06] }[kind] || [0.04, 0.03];
  if (kind === 'grin') { c.beginPath(); c.moveTo(-W[0], 0.014); c.lineTo(W[0], 0.014); c.bezierCurveTo(W[0], -W[1] * 1.6, -W[0], -W[1] * 1.6, -W[0], 0.014); c.closePath(); c.fill(); c.fillStyle = ink('#fffaf0', 'print'); D2.rect(c, -W[0] * 0.7, 0.0, W[0] * 1.4, 0.012, 0.004); return; }
  D2.ell(c, 0, -W[1] * 0.4, W[0], W[1]);
  c.fillStyle = ink('#e8838a', 'print'); D2.ell(c, 0, -W[1] * 0.85, W[0] * 0.55, W[1] * 0.3);
}
function drawMouth(c, ink, kind, { lip = '#c94a4a', inner = '#7a2626' } = {}) {
  const y = 0.0;
  if (kind === 'smile') return line(c, ink, inner, 0.018, [[-0.05, y + 0.012], [0, y - 0.022], [0.05, y + 0.012]]);
  if (kind === 'smirk') return line(c, ink, inner, 0.018, [[-0.045, y - 0.004], [0.01, y - 0.014], [0.055, y + 0.018]]);
  if (kind === 'flat') return line(c, ink, inner, 0.016, [[-0.032, y], [0.032, y]], false);
  if (kind === 'frown') return line(c, ink, inner, 0.018, [[-0.045, y - 0.016], [0, y + 0.012], [0.045, y - 0.016]]);
  if (kind === 'small') { c.fillStyle = ink(inner, 'print'); D2.ell(c, 0, y, 0.014, 0.016); return; }
  if (kind === 'o') { c.fillStyle = ink(inner, 'print'); D2.ell(c, 0, y - 0.004, 0.022, 0.028); return; }
  const W = { open: [0.038, 0.03], grin: [0.06, 0.036], oo: [0.03, 0.042], shout: [0.05, 0.05], yawn: [0.036, 0.058] }[kind] || [0.04, 0.03];
  c.fillStyle = ink(inner, 'print');
  if (kind === 'grin') { c.beginPath(); c.moveTo(-W[0], y + 0.012); c.lineTo(W[0], y + 0.012); c.bezierCurveTo(W[0], y - W[1] * 1.6, -W[0], y - W[1] * 1.6, -W[0], y + 0.012); c.closePath(); c.fill(); c.fillStyle = ink('#fffaf0', 'print'); D2.rect(c, -W[0] * 0.7, y + 0.0, W[0] * 1.4, 0.012, 0.004); }
  else D2.ell(c, 0, y - W[1] * 0.4, W[0], W[1]);
  if (kind !== 'grin') { c.fillStyle = ink('#e8838a', 'print'); D2.ell(c, 0, y - W[1] * 0.85, W[0] * 0.55, W[1] * 0.3); }
  void lip;
}

/**
 * buildPerson(H, o): one character. o: name; skin; hair (colour), hairStyle 'bob' | 'long' | 'bun' | 'short' | 'none';
 * bow (colour: a hair bow) | null; dress (main colour), bodice, skirt, collar (colours), style 'gown' | 'tunic';
 * sleeve; cape (colour) | null; crown (colour) | null; hood (colour) | null; hat 'pointy' | 'feather' | null, hatColor;
 * beard (colour) | null; nose 'dot' | 'round' | 'hook'; legs (trouser colour), shoes; old (wrinkles, hunched);
 * lips; lash; legH (hip height), bodyH (hem to shoulder), shoulder (half width), hem (half width), head (scale);
 * share: a cache object: prints that do not change between instances (faces, mouths, hands) are made once.
 */
export function buildPerson(H, o = {}) {
  const name = o.name || 'person', share = o.share || null;
  const K = actorKit(H, { T: o.T ?? 0.03, ppu: o.ppu ?? 210, edge: 0.008, edgeColor: o.rimColor || '#e9dccb', depth: 0.3, shade: '#3a2418' });
  const T = K.T, GAP = 0.012;
  const skin = o.skin || SKIN.rose, hair = o.hair || '#3a2618', style = o.style || 'gown';
  const legH = o.legH ?? (style === 'gown' ? 0.42 : 0.5), bodyH = o.bodyH ?? 0.95, SH = o.shoulder ?? 0.2, HEM = o.hem ?? (style === 'gown' ? 0.36 : 0.24), HS = o.head ?? 1;
  const g = new THREE.Group(); g.name = name;
  const lie = pivot(g, 0, 0, 0, `${name} lie`), hop = pivot(lie, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, legH, 0, `${name} tilt`);
  const card = (pc, opt) => {                                       // a card; a print shared between instances when o.share holds it
    const key = opt.shareKey;
    if (share && key && share[key]) return K.card([pc[0], null], { ...opt, materials: share[key] });
    const m = K.card(pc, opt); if (share && key) share[key] = m.material; return m;
  };
  const cloth = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#2a1810', { alpha: 0.18, blurPx: 7 }); };
  const dress = o.dress || '#4a6fb0', bodice = o.bodice || dress, skirt = o.skirt || dress;
  const yHem = style === 'gown' ? -legH + 0.1 : -0.12, yWaist = style === 'gown' ? bodyH * 0.42 + yHem : 0.16, ySh = yHem + bodyH;

  // ---- legs (tunic: trousers to boots; gown: only the shoes peek out) ---------------------------------------------------
  const legLen = legH + 0.02;
  const legPiece = K.piece((c, ink) => {
    c.translate(0, legLen);
    if (style !== 'gown') { c.fillStyle = ink(o.legs || '#5a4636'); ribbon(c, [[0, 0], [0, -legLen * 0.5], [0, -legLen + 0.09]], 0.11, 0.095); }
    c.fillStyle = ink(o.shoes || '#4a3024'); blob(c, [[-0.06, -legLen + 0.13], [0.06, -legLen + 0.13], [0.075, -legLen + 0.03], [0.05, -legLen], [-0.06, -legLen], [-0.075, -legLen + 0.05]]);
    c.translate(0, -legLen);
  }, 0.2, legLen + 0.04, `${name} leg`, { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(tilt, sd * (style === 'gown' ? 0.09 : 0.075), 0.0, 0.0, `${name} leg ${sd}`); card(legPiece, { parent: p, y: -legLen, z: 0.02, ry: sd * rad(18), name: `${name} leg ${sd}`, back: cloth(P2.shade(o.legs || '#5a4636', -0.1)) }); return p; });

  // ---- the body: a frontal card and its profile right behind it (a T) ---------------------------------------------------
  const W = (y) => y;  void W;
  const outline = style === 'gown'
    ? sym([[0, ySh + 0.02], [SH * 0.55, ySh + 0.01], [SH, ySh - 0.04], [SH * 0.9, ySh - 0.14], [SH * 0.62, yWaist + 0.02], [SH * 0.6, yWaist - 0.03], [HEM * 0.8, yHem + 0.18], [HEM, yHem + 0.02], [HEM * 0.7, yHem], [0, yHem - 0.01]])
    : sym([[0, ySh + 0.02], [SH * 0.55, ySh + 0.01], [SH, ySh - 0.05], [SH * 0.98, ySh - 0.2], [SH * 0.86, yWaist + 0.05], [HEM * 0.96, yHem + 0.12], [HEM, yHem], [0, yHem - 0.01]]);
  const BY = -yHem + 0.03;
  const bodyPiece = K.piece((c, ink) => {
    c.translate(0, BY);
    c.fillStyle = ink(skirt); blob(c, outline);
    c.fillStyle = ink(bodice); blob(c, sym([[0, ySh + 0.02], [SH * 0.55, ySh + 0.01], [SH, ySh - 0.04], [SH * 0.9, ySh - 0.14], [SH * 0.64, yWaist + 0.01], [SH * 0.4, yWaist - 0.06], [0, yWaist - 0.09]]));
    if (o.belt) { c.fillStyle = ink(o.belt); D2.rect(c, -SH * 0.72, yWaist - 0.02, SH * 1.44, 0.06, 0.01); c.fillStyle = ink('#e8c25a'); D2.rect(c, -0.035, yWaist - 0.025, 0.07, 0.07, 0.012); }
    if (o.apron) { c.fillStyle = ink(o.apron); blob(c, sym([[0, yWaist - 0.02], [HEM * 0.42, yWaist - 0.04], [HEM * 0.55, yHem + 0.2], [HEM * 0.45, yHem + 0.08], [0, yHem + 0.06]])); }
    if (o.trim) { c.fillStyle = ink(o.trim); D2.rect(c, -0.025, yHem + 0.02, 0.05, ySh - yHem - 0.04, 0.01); D2.rect(c, -HEM * 0.95, yHem + 0.02, HEM * 1.9, 0.045, 0.01); }
    if (o.collar) { c.fillStyle = ink(o.collar); blob(c, sym([[0, ySh + 0.04], [0.1, ySh + 0.05], [0.16, ySh - 0.02], [0.1, ySh - 0.07], [0, ySh - 0.04]])); }
    if (o.lace) { c.fillStyle = ink(o.lace, 'print'); for (let k = -2; k <= 2; k++) D2.ell(c, k * 0.04, yWaist + 0.1 + Math.abs(k) * 0.01, 0.01, 0.01); }
    if (o.patch) { c.fillStyle = ink(o.patch); D2.rect(c, HEM * 0.2, yHem + 0.12, 0.09, 0.08, 0.01); }
    c.translate(0, -BY);
  }, Math.max(SH, HEM) * 2.6 + 0.3, ySh - yHem + 0.2, `${name} body`, { layer: { depth: 1.0 } });
  card(bodyPiece, { y: -BY, z: 0.035, parent: tilt, name: `${name} body`, back: cloth(P2.shade(skirt, -0.12)) });
  const side = style === 'gown'
    ? [[0.0, ySh], [0.0, yHem], [-HEM * 0.75, yHem], [-HEM * 0.55, yWaist], [-0.11, yWaist + 0.06], [-0.13, ySh - 0.08], [-0.08, ySh + 0.02]]
    : [[0.0, ySh], [0.0, yHem], [-0.15, yHem], [-0.14, yWaist], [-0.15, ySh - 0.1], [-0.08, ySh + 0.02]];
  const bodySide = K.card([side, (P) => { cloth(P2.shade(skirt, -0.05))(P); }], { z: 0.035 - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });
  if (o.cape) {                                                     // a cape: a card behind the body, a hair wider at the hem
    const CY = -yHem + 0.08;
    const cape = K.piece((c, ink) => { c.translate(0, CY); c.fillStyle = ink(o.cape); blob(c, sym([[0, ySh + 0.08], [SH * 1.05, ySh + 0.02], [HEM * 1.1, yHem + 0.25], [HEM * 1.2, yHem - 0.02], [0, yHem - 0.04]])); if (o.capeCollar) { c.fillStyle = ink(o.capeCollar); blob(c, sym([[0, ySh + 0.04], [0.16, ySh + 0.05], [0.3, ySh + 0.3], [0.14, ySh + 0.2], [0, ySh + 0.1]])); } c.translate(0, -CY); }, HEM * 2.6 + 0.6, ySh - yHem + 0.6, `${name} cape`, { layer: { depth: 0.8 } });
    card(cape, { y: -CY, z: -0.16, parent: tilt, name: `${name} cape`, back: cloth(P2.shade(o.cape, -0.18)) });
  }

  // ---- arms: sleeves and hands on shoulder pivots, turned a little about their length (never edge-on) --------------------
  const armLen = o.armLen ?? (bodyH * 0.55);
  const sleeve = o.sleeve || bodice;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, armLen);
    c.fillStyle = ink(sleeve); ribbon(c, [[0, 0], [0.01, -armLen * 0.5], [0, -armLen + 0.08]], 0.11, 0.09);
    if (o.puff) { c.fillStyle = ink(o.puff); D2.ell(c, 0, -0.06, 0.085, 0.09); if (o.slash) { c.fillStyle = ink(o.slash, 'print'); D2.rect(c, -0.012, -0.12, 0.024, 0.11, 0.008); } }
    c.fillStyle = ink(skin); D2.ell(c, 0, -armLen + 0.03, 0.05, 0.055);
    c.translate(0, -armLen);
  }, 0.24, armLen + 0.1, `${name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * (SH + 0.035), ySh - 0.06, 0.035 + T + GAP + 0.02, `${name} arm ${sd}`); card(armPiece, { parent: p, y: -armLen, ry: sd * rad(30), name: `${name} arm ${sd}`, back: cloth(P2.shade(sleeve, -0.1), 0.02) }); return p; });
  const hand = (sd) => { const v = new THREE.Vector3(0, -armLen + 0.03, 0.03); return { pivot: arms[sd > 0 ? 1 : 0], at: v }; };

  // ---- the head ---------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, ySh + 0.02, 0.03, `${name} neck`), head = pivot(neck, 0, 0.0, 0, `${name} head`);
  head.scale.setScalar(HS);
  const ZF = 0.1, FY = 0.04;                                        // the face card's plane and how far its chin sits above the neck
  const FACE = sym([[0, 0.6], [0.2, 0.585], [0.29, 0.5], [0.315, 0.36], [0.29, 0.2], [0.2, 0.07], [0.1, 0.01], [0, 0]]);
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(skin); blob(c, FACE);
    c.fillStyle = ink(P2.mix ? P2.mix(skin, '#f08a7a', 0.45) : '#f2a093'); D2.ell(c, -0.19, 0.17, 0.058, 0.04); D2.ell(c, 0.19, 0.17, 0.058, 0.04);   // cheeks
    if (o.old) { for (const sx of [-1, 1]) { line(c, ink, P2.shade(skin, -0.22), 0.01, [[sx * 0.2, 0.32], [sx * 0.25, 0.3], [sx * 0.27, 0.27]]); line(c, ink, P2.shade(skin, -0.22), 0.01, [[sx * 0.08, 0.12], [sx * 0.12, 0.08], [sx * 0.15, 0.1]]); } }
    const nose = o.nose || 'dot';
    if (nose === 'round') { c.fillStyle = ink(P2.shade(skin, -0.08)); D2.ell(c, 0, 0.2, 0.062, 0.055); c.fillStyle = ink('#fff4ea', 'print'); D2.ell(c, -0.02, 0.215, 0.014, 0.012); }
    else if (nose === 'hook') { c.fillStyle = ink(P2.shade(skin, -0.12)); blob(c, [[-0.02, 0.3], [0.03, 0.27], [0.05, 0.17], [0.02, 0.15], [-0.03, 0.17]]); }
    else line(c, ink, P2.shade(skin, -0.25), 0.014, [[-0.012, 0.21], [0.012, 0.2]], false);
    drawEye(c, ink, kind, -1, { lash: o.lash, brow: o.brow || P2.shade(hair, -0.1) }); drawEye(c, ink, kind, 1, { lash: o.lash, brow: o.brow || P2.shade(hair, -0.1) });
    c.translate(0, -FY);
  }, 0.72, 0.7, `${name} face`, { layer: { depth: 0.8 } });
  const faceShare = share ? (k) => k : null;
  const faceCards = {};
  for (const k of EYES) { faceCards[k] = card(facePiece(k), { parent: head, z: ZF, y: -FY, name: `${name} face (${k})`, back: cloth(P2.shade(hair, -0.05), 0.02), shareKey: faceShare && `face:${o.faceKey || name}:${k}` }); faceCards[k].visible = false; }
  const face = { now: null, show(k) { if (k === face.now) return; if (face.now) faceCards[face.now].visible = false; faceCards[k].visible = true; face.now = k; } };
  face.show('dot');
  // the mouth: a small plate on a stand-off in front of the face (on the beard for a bearded face)
  const MY = o.beard ? 0.07 : 0.12, MZ = ZF + (o.beard ? 0.085 : 0.032);
  const mouthPiece = (kind) => K.piece((c, ink) => { c.translate(0, 0.08); drawMouthCut(c, ink, kind); c.translate(0, -0.08); }, 0.2, 0.16, `${name} mouth`, { layer: { depth: 0.3 }, soft: 0 });
  const mouthCards = {};
  for (const k of MOUTHS) { mouthCards[k] = card(mouthPiece(k), { parent: head, z: MZ, y: MY - 0.08, name: `${name} mouth (${k})`, back: false, rim: 0.004, shareKey: share && `mouth:${k}` }); mouthCards[k].visible = false; }
  const mouth = { now: null, show(k) { if (k === mouth.now) return; if (mouth.now) mouthCards[mouth.now].visible = false; mouthCards[k].visible = true; mouth.now = k; } };
  mouth.show('smile');
  // the skull's profile behind the face (a T): the head reads from the side
  K.card([[[0, 0.02], [0, 0.6], [-0.14, 0.62], [-0.28, 0.52], [-0.33, 0.33], [-0.27, 0.12], [-0.13, 0.03]], (P) => { P.fill(hair); P.layer((c) => D2.ell(c, -0.08, 0.2, 0.08, 0.12), skin, { depth: 0.5 }); }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  // hair: a big back card behind the head, and a fringe in front of the brow
  const hs = o.hairStyle || 'bob';
  if (hs !== 'none' && !o.hood) {
    const capped = o.hat === 'pointy';
    const back = K.piece((c, ink) => {
      c.translate(0, 0.45); c.fillStyle = ink(hair);
      if (hs === 'long') blob(c, sym([[0, 0.74], [0.27, 0.7], [0.39, 0.5], [0.4, 0.15], [0.42, -0.35], [0.3, -0.42], [0, -0.3]]));
      else if (hs === 'bun') { blob(c, sym([[0, 0.72], [0.28, 0.68], [0.38, 0.45], [0.36, 0.15], [0.25, 0.02], [0, 0.0]])); D2.ell(c, 0, 0.8, 0.15, 0.12); }
      else if (hs === 'short') blob(c, sym([[0, 0.7], [0.26, 0.66], [0.36, 0.46], [0.34, 0.24], [0.22, 0.12], [0, 0.1]]));
      else blob(c, sym([[0, 0.72], [0.28, 0.69], [0.39, 0.5], [0.4, 0.22], [0.36, 0.06], [0.22, 0.02], [0, 0.04]]));
      c.translate(0, -0.45);
    }, 1.0, 1.5, `${name} hair`, { layer: { depth: 0.8 } });
    K.card(back, { parent: head, y: -0.45, z: ZF - 0.07, name: `${name} hair`, back: cloth(hair, 0.03) });
    const fringe = K.piece((c, ink) => {
      c.fillStyle = ink(hair);
      if (hs === 'short') blob(c, [[-0.31, 0.42], [-0.26, 0.58], [-0.1, 0.66], [0.12, 0.66], [0.27, 0.58], [0.32, 0.44], [0.2, 0.5], [0.05, 0.47], [-0.12, 0.52]]);
      else blob(c, [[-0.33, 0.3], [-0.3, 0.54], [-0.16, 0.66], [0.06, 0.68], [0.24, 0.62], [0.33, 0.48], [0.33, 0.3], [0.25, 0.44], [0.08, 0.48], [-0.02, 0.43], [-0.14, 0.49], [-0.26, 0.44]]);
      if (o.bow) { c.fillStyle = ink(o.bow); D2.ell(c, -0.12, 0.66, 0.11, 0.07, 0.3); D2.ell(c, 0.1, 0.67, 0.11, 0.07, -0.3); c.fillStyle = ink(P2.shade(o.bow, -0.15)); D2.ell(c, -0.01, 0.665, 0.045, 0.045); }
      if (o.streak) { c.fillStyle = ink(o.streak, 'print'); for (const x of [-0.2, 0.05, 0.22]) D2.ell(c, x, 0.56, 0.04, 0.012); }
    }, 0.8, 0.82, `${name} fringe`, { layer: { depth: 0.7 } });
    if (!capped) K.card(fringe, { parent: head, z: ZF + 0.03, name: `${name} fringe`, back: cloth(hair, 0.03), rim: 0.006 });
  }
  if (o.hood) {                                                     // a hood: the back of it and a rim round the face
    K.card(K.piece((c, ink) => { c.translate(0, 0.3); c.fillStyle = ink(o.hood); blob(c, sym([[0, 0.92], [0.3, 0.86], [0.44, 0.6], [0.46, 0.2], [0.42, -0.2], [0, -0.24]])); c.translate(0, -0.3); }, 1.1, 1.3, `${name} hood`, { layer: { depth: 0.8 } }), { parent: head, y: -0.3, z: ZF - 0.07, name: `${name} hood`, back: cloth(o.hood, 0.03) });
    K.card(K.piece((c, ink) => {
      c.translate(0, 0.14); c.fillStyle = ink(P2.shade(o.hood, 0.06)); c.beginPath(); c.moveTo(-0.42, -0.1); c.bezierCurveTo(-0.44, 0.6, -0.25, 0.88, 0, 0.88); c.bezierCurveTo(0.25, 0.88, 0.44, 0.6, 0.42, -0.1); c.lineTo(0.3, -0.1); c.bezierCurveTo(0.33, 0.45, 0.2, 0.7, 0, 0.7); c.bezierCurveTo(-0.2, 0.7, -0.33, 0.45, -0.3, -0.1); c.closePath(); c.fill();
      if (o.wisps) { c.fillStyle = ink(o.wisps); blob(c, [[-0.3, 0.3], [-0.25, 0.62], [-0.05, 0.69], [-0.12, 0.6], [-0.22, 0.42]]); blob(c, [[0.3, 0.3], [0.25, 0.62], [0.05, 0.69], [0.12, 0.6], [0.22, 0.42]]); }
      c.translate(0, -0.14);
    }, 1.0, 1.15, `${name} hood rim`, { layer: { depth: 0.7 } }), { parent: head, y: -0.14, z: ZF + 0.035, name: `${name} hood rim`, back: cloth(o.hood, 0.03), rim: 0.006 });
  }
  if (o.beard) {                                                    // a beard in front of the lower face; the mouth plate sits on it
    K.card(K.piece((c, ink) => {
      c.translate(0, 0.45); c.fillStyle = ink(o.beard); blob(c, sym([[0, 0.2], [0.18, 0.2], [0.3, 0.12], [0.27, -0.12], [0.16, -0.34], [0, -0.42]]));
      c.fillStyle = ink(P2.shade(o.beard, -0.12), 'print'); for (const x of [-0.12, 0, 0.12]) line(c, ink, P2.shade(o.beard, -0.14), 0.012, [[x, 0.0], [x * 0.9, -0.18]], false);
      c.fillStyle = ink(P2.shade(o.beard, 0.05)); blob(c, [[-0.2, 0.16], [-0.04, 0.2], [0, 0.15], [0.04, 0.2], [0.2, 0.16], [0.14, 0.09], [0, 0.11], [-0.14, 0.09]]);   // the moustache
      c.translate(0, -0.45);
    }, 0.72, 0.72, `${name} beard`, { layer: { depth: 0.8 } }), { parent: head, z: ZF + 0.045, y: -0.45, name: `${name} beard`, back: cloth(o.beard, 0.03), rim: 0.006, shareKey: share && `beard:${o.beard}` });
  }
  if (o.crown) {
    K.card(K.piece((c, ink) => { c.fillStyle = ink(o.crown); c.beginPath(); c.moveTo(-0.2, 0); c.lineTo(-0.22, 0.16); c.lineTo(-0.12, 0.08); c.lineTo(0, 0.2); c.lineTo(0.12, 0.08); c.lineTo(0.22, 0.16); c.lineTo(0.2, 0); c.closePath(); c.fill(); c.fillStyle = ink(o.jewel || '#c8324a', 'print'); D2.ell(c, 0, 0.06, 0.026, 0.026); }, 0.5, 0.26, `${name} crown`, { layer: { depth: 0.6 } }),
      { parent: head, z: ZF - 0.02, y: 0.6, name: `${name} crown`, back: 'mirror', rim: 0.006 });
  }
  if (o.hat === 'pointy') {
    const hc = o.hatColor || '#c0392b';
    K.card(K.piece((c, ink) => { c.fillStyle = ink(hc); blob(c, [[-0.36, 0.0], [-0.3, 0.2], [-0.12, 0.5], [0.12, 0.7], [0.3, 0.72], [0.22, 0.6], [0.2, 0.35], [0.34, 0.12], [0.36, 0.0]]); c.fillStyle = ink(P2.shade(hc, -0.15)); D2.rect(c, -0.37, -0.02, 0.74, 0.1, 0.03); }, 0.9, 0.8, `${name} hat`, { layer: { depth: 0.7 } }),
      { parent: head, z: ZF + 0.012, y: 0.5, name: `${name} hat`, back: cloth(P2.shade(hc, -0.1), 0.03), rim: 0.006 });
  } else if (o.hat === 'feather') {
    const hc = o.hatColor || '#5a7a3a';
    K.card(K.piece((c, ink) => { c.fillStyle = ink(o.feather || '#d8423a'); ribbon(c, [[0.18, 0.12], [0.3, 0.3], [0.42, 0.46]], 0.07, 0.03); c.fillStyle = ink(hc); blob(c, [[-0.4, 0.0], [-0.26, 0.24], [0.0, 0.33], [0.24, 0.26], [0.4, 0.02], [0, 0.06]]); }, 1.0, 0.56, `${name} hat`, { layer: { depth: 0.7 } }),
      { parent: head, z: ZF + 0.012, y: 0.5, name: `${name} hat`, back: cloth(P2.shade(hc, -0.1), 0.03), rim: 0.006 });
  }
  slotted(Math.floor(Math.random() * 1e6) + 1, bodySide);

  const ZC = ZF;
  const P = {
    name, group: g, lie, hop, tilt, neck, head, arms, legs, face, mouth, expr: null, height: legH + bodyH + 0.62 * HS + (style === 'gown' ? -0.1 : 0) - 0.08,
    headY: legH + ySh + 0.02 + 0.3 * HS,
    /** The expression by name (FACES); open = the mouth on a loud syllable. */
    setFace(n, open = false) { const f = FACES[n] || FACES.look; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); P.expr = n; },
    /** Pose: y (hop), lean (deg forward), sway, headYaw / headPitch (+ down) / headRoll, armL / armR [swing (+ forward
     *  up), out (deg away from the body)], step (-1..1 the legs apart), lie (0..1: onto the back), shake [dx, dz]. */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      const L = p.lie ?? 0; lie.rotation.x = -Math.PI / 2 * L; lie.position.set(0, L * (p.lieY ?? 0.1), L * (legH + bodyH * 0.4) * 0.0);
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0; legs[0].rotation.x = rad(26) * st; legs[1].rotation.x = -rad(26) * st;
      if (p.kneel) { legs[0].rotation.x = legs[1].rotation.x = -rad(70) * p.kneel; }
    },
    /** World position of a point in the head's frame (x across, y up from the chin, z out of the face). */
    headPoint(x = 0, y = 0.3, z = ZC, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** World position of a hand (sd -1 left, 1 right). */
    handPoint(sd = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); const h = hand(sd); return h.pivot.localToWorld(out.copy(h.at)); },
    /** Hold a prop in a hand: parented to the arm pivot at the hand. */
    hold(obj, sd = 1, { x = 0, y = 0, z = 0.04, rx = 0, ry = 0, rz = 0 } = {}) { const h = hand(sd); obj.position.set(h.at.x + x, h.at.y + y, h.at.z + z); obj.rotation.set(rx, ry, rz); h.pivot.add(obj); return obj; },
    clips: () => clips(g),
  };
  P.setFace('look'); P.pose({});
  return P;
}

/** The seven dwarfs: one rig, short and round, with hat, beard and tunic colour options. i = 0..6. */
export const DWARF_LOOKS = [
  { tunic: '#c8463a', hat: '#e2a63a', beard: '#f3efe6', legs: '#5a4a3a' },   // a: red, white beard (the eldest)
  { tunic: '#e0883a', hat: '#4a7a3e', beard: '#9a6a44', legs: '#4a3a30' },   // b
  { tunic: '#4f8a4a', hat: '#c8463a', beard: '#d8c8a8', legs: '#5a4636' },   // c
  { tunic: '#3f6fb0', hat: '#e8c25a', beard: '#7a5236', legs: '#4a3a30' },   // d
  { tunic: '#8a5aa8', hat: '#3f8f8a', beard: '#c9844a', legs: '#5a4a3a' },   // e
  { tunic: '#2f8f8a', hat: '#a8463a', beard: '#e8e2d6', legs: '#4a3a30' },   // f
  { tunic: '#d8b03a', hat: '#5a6ab0', beard: '#b07a4a', legs: '#5a4636' },   // g: the youngest
];
export function buildDwarf(H, i, share) {
  const L = DWARF_LOOKS[i];
  return buildPerson(H, { name: `dwarf${'abcdefg'[i]}`, style: 'tunic', skin: i % 3 === 2 ? SKIN.tan : SKIN.warm, hair: L.beard, hairStyle: 'short', dress: L.tunic, sleeve: P2.shade(L.tunic, -0.06), belt: '#4a3024',
    legs: L.legs, shoes: '#3a2a20', hat: 'pointy', hatColor: L.hat, beard: L.beard, nose: 'round', legH: 0.24, bodyH: 0.5, shoulder: 0.2, hem: 0.24, head: 0.95, armLen: 0.3, ppu: 230, share, faceKey: i % 3 === 2 ? 'dwarfTan' : 'dwarf' });
}

/** The magic mirror: a gold oval frame on the wall with a quiet face on the glass (replacement face + mouth cards). */
export function buildMirror(H, { w = 1.7, h = 2.3, gold = '#d9a93a', glass = '#cfe3ea' } = {}) {
  const K = actorKit(H, { T: 0.05, ppu: 150, edge: 0.01, edgeColor: '#f0d890', depth: 0.5, shade: '#3a2410' });
  const g = new THREE.Group(); g.name = 'mirror';
  const frame = K.piece((c, ink) => {
    c.fillStyle = ink(gold); D2.ell(c, 0, h / 2, w / 2, h / 2);
    c.fillStyle = ink(P2.shade(gold, 0.12)); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; D2.ell(c, Math.cos(a) * w * 0.47, h / 2 + Math.sin(a) * h * 0.47, 0.07, 0.07); }
    c.fillStyle = ink(gold); D2.ell(c, 0, h + 0.06, 0.22, 0.16); c.fillStyle = ink('#c8324a', 'print'); D2.ell(c, 0, h + 0.06, 0.07, 0.07);
  }, w + 0.3, h + 0.4, 'mirror frame', { layer: { depth: 1 } });
  K.card(frame, { parent: g, name: 'mirror frame', back: 'kraft' });
  const glassPiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(glass); D2.ell(c, 0, h / 2, w * 0.4, h * 0.4);
    c.fillStyle = ink('#e6f2f6', 'print'); D2.ell(c, -w * 0.12, h * 0.6, w * 0.24, h * 0.3, 0.3);
    c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, -w * 0.18, h * 0.72, 0.06, 0.18, 0.5);
    // the face on the glass: soft lids, a small mouth
    c.save(); c.translate(0, h * 0.36); c.scale(1.6, 1.6);
    const e = FACES[kind]; drawEye(c, ink, e.eyes, -1, { eyeInk: '#5a7a8a', brow: '#7a9aa8' }); drawEye(c, ink, e.eyes, 1, { eyeInk: '#5a7a8a', brow: '#7a9aa8' });
    c.restore();
  }, w, h, `mirror glass`, { layer: { depth: 0.4 }, soft: 0.1 });
  const faces = {};
  for (const k of ['look', 'happy']) { faces[k] = K.card(glassPiece(k), { parent: g, z: 0.04, name: `mirror glass (${k})`, back: false }); faces[k].visible = false; }
  const mouthPiece = (kind) => K.piece((c, ink) => { c.translate(0, 0.11); c.fillStyle = ink(glass); D2.ell(c, 0, 0, 0.16, 0.1); c.scale(1.6, 1.6); drawMouth(c, ink, kind, { inner: '#4a6a7a' }); }, 0.36, 0.24, 'mirror mouth', { layer: { depth: 0.3 }, soft: 0 });
  const mouths = {};
  for (const k of ['smile', 'open', 'oo']) { mouths[k] = K.card(mouthPiece(k), { parent: g, z: 0.075, y: h * 0.36 + 0.01, name: `mirror mouth (${k})`, back: false, rim: 0.004 }); mouths[k].visible = false; }
  let fNow = null, mNow = null;
  const M = {
    group: g, w, h,
    setFace(n, open = false) { const f = n === 'happy' ? 'happy' : 'look'; if (f !== fNow) { if (fNow) faces[fNow].visible = false; faces[f].visible = true; fNow = f; } const m = open ? 'open' : 'smile'; if (m !== mNow) { if (mNow) mouths[mNow].visible = false; mouths[m].visible = true; mNow = m; } },
    headPoint(x = 0, y = 0, z = 0.08, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return g.localToWorld(out.set(x, h * 0.5 + y, z)); },
  };
  M.setFace('look');
  return M;
}

// ---- props (functions with options; each returns a THREE.Group of cards) ---------------------------------------------
export function propKit(H) { return actorKit(H, { T: 0.025, ppu: 200, edge: 0.006, edgeColor: '#eadfcf', depth: 0.3, shade: '#3a2418' }); }
/** A red apple: a disc with a leaf (cross-slotted so it reads from the side). bite: a bite out of it. */
export function makeApple(H, { r = 0.12, col = '#d8312e', bite = false } = {}) {
  const K = propKit(H), g = new THREE.Group(); g.name = 'apple';
  const pc = K.piece((c, ink) => { c.fillStyle = ink(col); blob(c, [[0, r * 1.7], [r * 0.9, r * 1.85], [r * 1.05, r], [r * 0.6, r * 0.1], [0, 0.0], [-r * 0.6, r * 0.1], [-r * 1.05, r], [-r * 0.9, r * 1.85]]); c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, -r * 0.45, r * 1.35, r * 0.18, r * 0.28, 0.4); c.fillStyle = ink('#6a4a2a'); D2.rect(c, -r * 0.06, r * 1.7, r * 0.12, r * 0.4, 0.01); c.fillStyle = ink('#5a9a3a'); D2.ell(c, r * 0.3, r * 2.0, r * 0.3, r * 0.14, -0.4); if (bite) { c.fillStyle = ink('#fbf0d8'); D2.ell(c, r * 0.95, r * 1.0, r * 0.38, r * 0.42); } }, r * 2.6, r * 2.6, 'apple');
  K.card(pc, { parent: g, name: 'apple', back: 'mirror' });
  K.card(pc, { parent: g, ry: Math.PI / 2, name: 'apple cross', back: 'mirror' });
  return g;
}
/** A lantern on a short pole, its pane printed warm. */
export function makeLantern(H, { h = 0.32 } = {}) {
  const K = propKit(H), g = new THREE.Group(); g.name = 'lantern';
  const pc = K.piece((c, ink) => { c.fillStyle = ink('#3a2a20'); D2.rect(c, -0.015, h * 0.55, 0.03, h * 0.45, 0.01); c.fillStyle = ink('#4a3a2a'); blob(c, [[-0.1, h * 0.55], [0.1, h * 0.55], [0.12, h * 0.2], [0.1, 0.0], [-0.1, 0.0], [-0.12, h * 0.2]]); c.fillStyle = ink('#ffd36a'); D2.rect(c, -0.075, 0.04, 0.15, h * 0.42, 0.02); c.fillStyle = ink('#fff2b0', 'print'); D2.ell(c, 0, h * 0.22, 0.03, 0.06); }, 0.3, h + 0.05, 'lantern');
  K.card(pc, { parent: g, y: -h, name: 'lantern', back: 'mirror' });
  return g;
}
/** A pickaxe on the shoulder. */
export function makePick(H, { L = 0.7 } = {}) {
  const K = propKit(H), g = new THREE.Group(); g.name = 'pick';
  const pc = K.piece((c, ink) => { c.fillStyle = ink('#8a5a34'); ribbon(c, [[0, 0], [0, L]], 0.05, 0.05); c.fillStyle = ink('#8a8f98'); blob(c, [[-0.28, L - 0.08], [-0.1, L + 0.04], [0.1, L + 0.04], [0.28, L - 0.08], [0.1, L - 0.02], [-0.1, L - 0.02]]); }, 0.62, L + 0.12, 'pick');
  K.card(pc, { parent: g, name: 'pick', back: 'mirror' });
  return g;
}
/** A broom. */
export function makeBroom(H, { L = 1.1 } = {}) {
  const K = propKit(H), g = new THREE.Group(); g.name = 'broom';
  const pc = K.piece((c, ink) => { c.fillStyle = ink('#9a6a3a'); ribbon(c, [[0, 0.25], [0, L]], 0.04, 0.04); c.fillStyle = ink('#d9b45a'); blob(c, [[-0.05, 0.3], [0.05, 0.3], [0.16, 0.0], [-0.16, 0.0]]); c.fillStyle = ink('#b8903a', 'print'); for (const x of [-0.08, 0, 0.08]) D2.rect(c, x - 0.005, 0.02, 0.01, 0.22, 0.004); }, 0.4, L + 0.05, 'broom');
  K.card(pc, { parent: g, y: -L * 0.6, name: 'broom', back: 'mirror' });
  return g;
}
/** A basket of apples (the granny's). */
export function makeBasket(H) {
  const K = propKit(H), g = new THREE.Group(); g.name = 'basket';
  const pc = K.piece((c, ink) => { c.fillStyle = ink('#b07a40'); c.beginPath(); c.arc(0, 0.2, 0.2, Math.PI, 0); c.lineWidth = 0.03; c.strokeStyle = ink('#9a6430'); c.stroke(); c.fillStyle = ink('#d8312e'); for (const x of [-0.1, 0.0, 0.1]) D2.ell(c, x, 0.2, 0.07, 0.07); c.fillStyle = ink('#b07a40'); blob(c, [[-0.22, 0.2], [0.22, 0.2], [0.17, 0.0], [-0.17, 0.0]]); c.fillStyle = ink('#8a5a2a', 'print'); for (let k = 0; k < 3; k++) D2.rect(c, -0.19, 0.04 + k * 0.05, 0.38, 0.012, 0.004); }, 0.5, 0.45, 'basket');
  K.card(pc, { parent: g, y: -0.15, name: 'basket', back: 'mirror' });
  return g;
}
