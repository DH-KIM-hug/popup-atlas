// cast / eyes (for the library): round storybook eyes for gentle animals (a fox, a crane, a duck), drawn UPRIGHT on any
// facet of a head sheet, so brows and lids read from the front the way a face card's do. Used by cast_animal_plus.js
// (eye.style 'dot') and cast_bird.js.
//   drawDotEye(c, ink, kind, E)   kinds: dot big arc shut wide squeeze sad worry shiny sly
//                                 E = { r (the eye's radius), fur (the head's colour there), brow (ink), cheek (a blush) }
//   uprightFrame(f, toward)       the 2D frame on facet f of a sheet laid over on its face (a head rolled along the nose
//                                 or the beak, K.tube with rx 90 deg): [xx, xy, yx, yy] for c.transform, y = the head's
//                                 up as it falls on the facet, x across it on the side of `toward` (a 2D direction)
import * as THREE from 'three';
import { D2, shade, line } from './paper.js';

const UP = new THREE.Vector3(0, 0, -1);      // the head's up in the sheet's own frame (the sheet is laid over: rx 90 deg)
export function uprightFrame(f, [tx, ty]) {
  const ul = Math.hypot(UP.dot(f.ex), UP.dot(f.ey)) || 1, ux = UP.dot(f.ex) / ul, uy = UP.dot(f.ey) / ul, s = (uy * tx - ux * ty) >= 0 ? 1 : -1;
  return [s * uy, -s * ux, ux, uy];
}

/** A round storybook eye, drawn upright: x toward the nose (the eye's inner corner), y up the face as the lens sees it
 *  from the front. Brows carry the feeling: inner ends up = sad / sorry, a raised arc = amazed, one slanting in = sly. */
export function drawDotEye(c, ink, kind, E) {
  const r = E.r, dark = '#2b1a12', white = '#fffaf0', browC = E.brow || shade(E.fur, -0.45);
  const ball = (k = 1, dy = 0) => { c.fillStyle = ink(dark, 'print'); D2.ell(c, 0, dy, r * 0.84 * k, r * 0.96 * k); };
  const glint = (k = 1, dy = 0) => { c.fillStyle = ink(white, 'print'); D2.ell(c, -0.26 * r, 0.36 * r + dy, 0.27 * r * k, 0.27 * r * k); D2.ell(c, 0.3 * r, -0.36 * r + dy, 0.12 * r * k, 0.12 * r * k); };
  const brow = (yo, yi, arch = 0.12, w = 0.24) => line(c, ink, browC, r * w, [[-0.95 * r, yo * r], [0.1 * r, ((yo + yi) / 2 + arch) * r], [1.1 * r, yi * r]]);
  if (kind === 'dot') { ball(); glint(); }
  else if (kind === 'big') { ball(1.1); glint(1.15); brow(1.62, 1.7, 0.16); }
  else if (kind === 'arc') { line(c, ink, dark, r * 0.36, [[-0.95 * r, -0.25 * r], [0, 0.95 * r], [0.95 * r, -0.25 * r]]); brow(1.6, 1.68, 0.16); }
  else if (kind === 'shut') { line(c, ink, dark, r * 0.32, [[-0.95 * r, 0.2 * r], [0, -0.6 * r], [0.95 * r, 0.2 * r]]); brow(1.34, 1.5, 0.08); }
  else if (kind === 'wide') { c.fillStyle = ink(white, 'print'); D2.ell(c, 0, 0, r * 1.04, r * 1.14); c.strokeStyle = ink(shade(E.fur, -0.42), 'print'); c.lineWidth = r * 0.1; c.beginPath(); c.ellipse(0, 0, r * 1.04, r * 1.14, 0, 0, 7); c.stroke(); ball(0.56); glint(0.6); brow(1.78, 1.86, 0.24); }
  else if (kind === 'squeeze') { line(c, ink, dark, r * 0.34, [[-0.85 * r, 0.72 * r], [0.7 * r, 0], [-0.85 * r, -0.72 * r]], false); brow(1.2, 1.62, 0.02, 0.26); }      // > <
  else if (kind === 'sad') { ball(0.94, -0.1 * r); glint(0.9, -0.1 * r); brow(1.12, 1.74, 0.0, 0.26); }
  else if (kind === 'shiny') {       // wide wet eyes, the brows' inner ends up: sorry
    ball(1.12, -0.06 * r); c.fillStyle = ink(white, 'print'); D2.ell(c, -0.3 * r, 0.36 * r, 0.34 * r, 0.34 * r); D2.ell(c, 0.36 * r, -0.4 * r, 0.2 * r, 0.2 * r); D2.ell(c, -0.42 * r, -0.44 * r, 0.1 * r, 0.1 * r); brow(1.22, 1.86, 0.0, 0.26);
  }
  else if (kind === 'sly') {         // a heavy lid cut straight across, a brow slanting in: up to something (never fierce)
    ball(); glint(0.8, -0.32 * r);
    c.fillStyle = ink(shade(E.patch || E.fur, -0.1), 'print'); c.beginPath(); c.moveTo(-1.1 * r, 1.1 * r); c.lineTo(1.1 * r, 1.1 * r); c.lineTo(1.1 * r, 0.12 * r); c.lineTo(-1.1 * r, 0.4 * r); c.closePath(); c.fill();
    line(c, ink, dark, r * 0.2, [[-1.0 * r, 0.4 * r], [1.0 * r, 0.12 * r]], false); brow(1.66, 1.22, 0.1, 0.26);
  }
}
