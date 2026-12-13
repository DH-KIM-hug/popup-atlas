// cast / faces: a person's face, drawn in code as a cut card. One card per (expression, mouth shut / open): the whole
// face is swapped, the way stop-motion paper puppets change face. Big, low, wide-set eyes, brows that say the
// feeling, cheeks, a small nose, a mouth; the hair's fringe, a beard, glasses are layers of the same card.
// Brows: inner ends UP = sad / worried / scared; raised arcs = surprised; inner ends down is only for a stern face.
import { blob, sym, line, D2, shade } from './paper.js';

export const INK = { eye: '#2b1a12', white: '#fffaf0', mouth: '#8a2a26', tongue: '#f08f88', teeth: '#fffaf0', cheek: '#f3a08f', skin: '#f6d2b4' };

/** Expressions: eyes, brows [lift, tilt (+ = inner end up), arch] (x the eye's size), mouth shut and open (talk). */
export const PERSON_FACES = {
  happy:     { eyes: 'dot',  brow: [1.75, 0.15, 0.2],  mouth: 'smile', talk: 'smileOpen' },
  joy:       { eyes: 'arc',  brow: [1.95, 0.25, 0.3],  mouth: 'grin',  talk: 'grinBig' },
  curious:   { eyes: 'big',  brow: [1.85, 0.1, 0.25], brow2: [2.3, 0.3, 0.4], mouth: 'o', talk: 'oBig' },
  surprised: { eyes: 'wide', brow: [2.45, 0.2, 0.5],   mouth: 'oBig',  talk: 'gasp' },
  scared:    { eyes: 'fear', brow: [2.25, 1.0, 0.0],   mouth: 'wavy',  talk: 'eek' },
  sad:       { eyes: 'low',  brow: [1.7, 0.9, 0.0],    mouth: 'frown', talk: 'frownOpen' },
  kind:      { eyes: 'soft', brow: [1.8, 0.3, 0.2],    mouth: 'smile', talk: 'smileOpen' },
  worry:     { eyes: 'dot',  brow: [1.85, 0.85, 0.0],  mouth: 'flat',  talk: 'flatOpen' },
  sleep:     { eyes: 'shut', brow: [1.7, 0.2, 0.15],   mouth: 'flat',  talk: 'o' },
};

function eye(c, ink, F, kind, sx) {
  const x = sx * F.ex, y = F.ey, r = F.er, E = F.eye;
  const hi = (k = 1, dy = 0) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - r * 0.26, y + r * 0.36 + dy, r * 0.3 * k, r * 0.3 * k); D2.ell(c, x + r * 0.3, y - r * 0.34 + dy, r * 0.13 * k, r * 0.13 * k); };
  const dark = (rx, ry, dy = 0) => { c.fillStyle = ink(E, 'print'); D2.ell(c, x, y + dy, r * rx, r * ry); };
  const white = (rx, ry) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x, y, r * rx, r * ry); c.strokeStyle = ink(shade(F.skin, -0.3), 'print'); c.lineWidth = r * 0.1; c.beginPath(); c.ellipse(x, y, r * rx, r * ry, 0, 0, 7); c.stroke(); };
  if (kind === 'dot') { dark(0.8, 1.0); hi(); }
  else if (kind === 'big') { dark(0.92, 1.16); hi(1.15); }
  else if (kind === 'soft') { dark(0.74, 0.86, -r * 0.06); hi(0.9, -r * 0.06); line(c, ink, E, r * 0.24, [[x - r * 1.0, y + r * 0.5], [x, y + r * 1.5], [x + r * 1.0, y + r * 0.5]]); }
  else if (kind === 'wide') { white(1.1, 1.26); dark(0.56, 0.68); hi(0.66); }
  else if (kind === 'fear') { white(1.1, 1.26); dark(0.36, 0.44, -r * 0.12); hi(0.42, -r * 0.12); }
  else if (kind === 'arc') line(c, ink, E, r * 0.4, [[x - r * 0.98, y - r * 0.3], [x, y + r * 1.2], [x + r * 0.98, y - r * 0.3]]);
  else if (kind === 'shut') { line(c, ink, E, r * 0.34, [[x - r * 0.98, y + r * 0.1], [x, y - r * 0.9], [x + r * 0.98, y + r * 0.1]]); }
  else if (kind === 'low') {     // looking down, the lid half shut
    c.fillStyle = ink(E, 'print'); c.beginPath(); c.ellipse(x, y + r * 0.1, r * 0.82, r * 0.95, 0, Math.PI, 2 * Math.PI); c.closePath(); c.fill();
    line(c, ink, E, r * 0.26, [[x - sx * r * 1.0, y + r * 0.2], [x + sx * r * 1.0, y + r * 0.0]], false);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - r * 0.2, y - r * 0.3, r * 0.2, r * 0.2);
  }
}
function brow(c, ink, F, sx, [lift, tilt, arch]) {
  const x = sx * F.ex, r = F.er, bw = r * 1.08, yi = F.ey + (lift + tilt * 0.55) * r, yo = F.ey + (lift - tilt * 0.45) * r;
  line(c, ink, F.brow, r * (F.browW ?? 0.3), [[x - sx * bw, yi], [x, (yi + yo) / 2 + arch * r * 2], [x + sx * bw, yo]]);
}
export function drawMouth(c, ink, F, kind) {
  const y = F.my, u = F.er * (F.mouthK ?? 1), M = F.mouthLine ?? '#7a3028';
  const open = (w, dep, { teeth = 0, tongue = 0.55 } = {}) => {            // an open mouth: flat on top, round below
    const top = y + u * 0.25, k = dep * 1.33;
    c.fillStyle = ink(INK.mouth, 'print'); c.beginPath(); c.moveTo(-w * u, top); c.lineTo(w * u, top); c.bezierCurveTo(w * u, top - k * u, -w * u, top - k * u, -w * u, top); c.closePath(); c.fill();
    if (tongue) { c.save(); c.clip(); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, top - dep * u * 1.02, w * u * tongue, dep * u * 0.42); if (teeth) { c.fillStyle = ink(INK.teeth, 'print'); c.fillRect(-w * u, top - teeth * u, 2 * w * u, teeth * u + 0.01); } c.restore(); }
  };
  const round = (rx, ry) => { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, y - u * 0.15, rx * u, ry * u); };
  if (kind === 'smile') line(c, ink, M, u * 0.3, [[-u * 1.0, y + u * 0.22], [0, y - u * 0.95], [u * 1.0, y + u * 0.22]]);
  else if (kind === 'smileOpen') open(0.9, 0.85);
  else if (kind === 'grin') open(1.25, 1.0, { teeth: 0.22 });
  else if (kind === 'grinBig') open(1.42, 1.45, { teeth: 0.22 });
  else if (kind === 'o') round(0.34, 0.4);
  else if (kind === 'oBig') round(0.5, 0.66);
  else if (kind === 'gasp') round(0.66, 0.92);
  else if (kind === 'flat') line(c, ink, M, u * 0.28, [[-u * 0.6, y - u * 0.1], [u * 0.6, y - u * 0.1]], false);
  else if (kind === 'flatOpen') round(0.48, 0.34);
  else if (kind === 'frown') line(c, ink, M, u * 0.3, [[-u * 0.85, y - u * 0.5], [0, y + u * 0.35], [u * 0.85, y - u * 0.5]]);
  else if (kind === 'frownOpen') { round(0.5, 0.36); }
  else if (kind === 'wavy') line(c, ink, M, u * 0.28, [[-u * 1.0, y - u * 0.25], [-u * 0.5, y + u * 0.1], [0, y - u * 0.25], [u * 0.5, y + u * 0.1], [u * 1.0, y - u * 0.25]], false);
  else if (kind === 'eek') {     // teeth together: a frightened mouth
    c.fillStyle = ink(INK.mouth, 'print'); D2.rect(c, -u * 1.05, y - u * 0.62, u * 2.1, u * 0.9, u * 0.3);
    c.fillStyle = ink(INK.teeth, 'print'); D2.rect(c, -u * 0.86, y - u * 0.46, u * 1.72, u * 0.58, u * 0.16);
    line(c, ink, INK.mouth, u * 0.12, [[-u * 0.86, y - u * 0.17], [u * 0.86, y - u * 0.17]], false);
  }
}

/**
 * Draw a face for drawnPiece: F = { w, h (the head's half width and height), top (the card's top), skin, hair,
 * hairDeep, cheek, eye, brow, ex, ey, er (the eyes), my (the mouth), fringe ('bangs' | 'part' | 'swept' | 'short' |
 * 'none'), beard, glasses, wrinkles }, look = PERSON_FACES[..], open = the mouth on a loud syllable.
 */
export function drawFace(c, ink, F, look, open) {
  const w = F.w + 0.015, h = F.h, top = F.top, sk = F.skin;
  // the face: wide and round, the jaw a little narrower
  c.fillStyle = ink(sk); blob(c, sym([[0, Math.min(top, 0.8 * h)], [w * 0.62, Math.min(top, 0.78 * h)], [w * 0.98, 0.56 * h], [w, 0.36 * h], [w * 0.86, 0.14 * h], [w * 0.5, 0.025 * h], [0, 0.006 * h]]));
  c.fillStyle = ink(F.cheek, 'print'); for (const sx of [-1, 1]) D2.ell(c, sx * w * 0.66, F.ey - F.er * 1.25, F.er * 0.95, F.er * 0.66);
  if (F.wrinkles) for (const sx of [-1, 1]) { line(c, ink, shade(sk, -0.22), F.er * 0.14, [[sx * (F.ex + F.er * 1.5), F.ey + F.er * 0.3], [sx * (F.ex + F.er * 1.95), F.ey + F.er * 0.1]], false); line(c, ink, shade(sk, -0.22), F.er * 0.14, [[sx * (F.ex + F.er * 1.5), F.ey - F.er * 0.15], [sx * (F.ex + F.er * 1.9), F.ey - F.er * 0.45]], false); line(c, ink, shade(sk, -0.18), F.er * 0.14, [[sx * F.er * 1.75, F.my + F.er * 0.9], [sx * F.er * 2.05, F.my + F.er * 0.2], [sx * F.er * 1.8, F.my - F.er * 0.4]]); }
  c.fillStyle = ink(shade(sk, -0.16), 'print'); D2.ell(c, 0, F.ey - F.er * 1.05, F.er * 0.34, F.er * 0.24);          // the nose
  if (F.beard) {     // a beard under the nose and round the jaw, a moustache on it
    c.fillStyle = ink(F.beard); blob(c, sym([[0, F.my + F.er * 0.9], [w * 0.5, F.my + F.er * 1.3], [w * 1.0, F.ey - F.er * 0.2], [w * 1.04, 0.2 * h], [w * 0.8, -0.1 * h], [w * 0.35, -0.2 * h], [0, -0.22 * h]]));
    c.fillStyle = ink(shade(F.beard, 0.1)); for (const sx of [-1, 1]) blob(c, [[0, F.my + F.er * 1.45], [sx * F.er * 1.6, F.my + F.er * 1.5], [sx * F.er * 2.9, F.my + F.er * 0.5], [sx * F.er * 1.7, F.my + F.er * 0.55], [0, F.my + F.er * 0.9]]);
  }
  // the hair on the card: what frames the face (the rest of the hair is the head behind it)
  const hc = F.hair, fr = F.fringe;
  if (fr === 'bangs') { c.fillStyle = ink(hc); blob(c, [[-w * 1.02, 0.4 * h], [-w * 1.03, 0.62 * h], [-w * 0.8, top - 0.06 * h], [-w * 0.35, top], [w * 0.35, top], [w * 0.8, top - 0.06 * h], [w * 1.03, 0.62 * h], [w * 1.02, 0.4 * h], [w * 0.84, 0.5 * h], [w * 0.72, 0.62 * h], [w * 0.4, 0.585 * h], [w * 0.1, 0.63 * h], [-w * 0.25, 0.585 * h], [-w * 0.55, 0.63 * h], [-w * 0.75, 0.58 * h], [-w * 0.86, 0.5 * h]]); }
  else if (fr === 'part') { c.fillStyle = ink(hc); blob(c, [[-w * 1.02, 0.42 * h], [-w * 1.03, 0.66 * h], [-w * 0.78, top - 0.05 * h], [-w * 0.3, top], [w * 0.3, top], [w * 0.78, top - 0.05 * h], [w * 1.03, 0.66 * h], [w * 1.02, 0.42 * h], [w * 0.9, 0.56 * h], [w * 0.62, 0.7 * h], [w * 0.1, 0.8 * h], [-w * 0.1, 0.86 * h], [-w * 0.45, 0.72 * h], [-w * 0.84, 0.6 * h]]); }
  else if (fr === 'swept') { c.fillStyle = ink(hc); blob(c, [[-w * 1.02, 0.46 * h], [-w * 1.03, 0.68 * h], [-w * 0.76, top - 0.05 * h], [-w * 0.3, top], [w * 0.3, top], [w * 0.76, top - 0.05 * h], [w * 1.03, 0.68 * h], [w * 1.02, 0.46 * h], [w * 0.88, 0.62 * h], [w * 0.5, 0.75 * h], [0, 0.78 * h], [-w * 0.5, 0.75 * h], [-w * 0.88, 0.62 * h]]); }
  else if (fr === 'short') { c.fillStyle = ink(hc); for (const sx of [-1, 1]) blob(c, [[sx * w * 1.03, 0.36 * h], [sx * w * 1.04, top], [sx * w * 0.7, top], [sx * w * 0.82, 0.6 * h], [sx * w * 0.9, 0.4 * h]]); }
  if (fr !== 'none' && fr !== 'short' && F.hairDeep) for (const sx of [-1, 1]) line(c, ink, F.hairDeep, 0.012, [[sx * w * 0.5, top - 0.03 * h], [sx * w * 0.66, 0.74 * h], [sx * w * 0.9, 0.62 * h]]);
  // the features
  brow(c, ink, F, -1, look.brow); brow(c, ink, F, 1, look.brow2 || look.brow);
  eye(c, ink, F, look.eyes, -1); eye(c, ink, F, look.eyes, 1);
  if (F.glasses) { c.strokeStyle = ink(F.glasses, 'print'); c.lineWidth = F.er * 0.2; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * F.ex, F.ey, F.er * 1.47, F.er * 1.38, 0, 0, 7); c.stroke(); } line(c, ink, F.glasses, F.er * 0.2, [[-F.ex + F.er * 1.45, F.ey + F.er * 0.2], [0, F.ey + F.er * 0.75], [F.ex - F.er * 1.45, F.ey + F.er * 0.2]]); }
  if (F.beard) { c.fillStyle = ink(shade(F.skin, -0.06)); D2.ell(c, 0, F.my - F.er * 0.2, F.er * 1.75, F.er * 1.2); }      // the lip shows in the beard: the mouth reads
  drawMouth(c, ink, F, open ? look.talk : look.mouth);
}
