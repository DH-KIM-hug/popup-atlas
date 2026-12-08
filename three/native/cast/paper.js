// cast / paper: the plumbing of a paper character. A character is a small paper MODEL (papercraft mechanisms.md
// section 12): a few FOLDED SHEETS (a strip creased into a tube: a body, a sleeve, a head, a muzzle, a shoe: one print,
// one mesh, a volume from every side) and flat CUT CARDS laid on them (a face, a fringe, an ear, a trim).
//   K.tube(name, rings, opts)    a sheet folded round a chain of rings (eight-sided plans, any taper, caps)
//   K.sheet(name, facets, opts)  any folded sheet from its facets in space (K.facet)
//   K.card(piece, opts)          a cut card from the kit (makeCard); K.piece(draw, w, h) draws and cuts one
//   K.faces(names, make, place)  replacement cards: one per expression, one showing at a time
//   K.clips(group)               the kit's clipping check, folded sheets included (every facet counts as a card)
// A sheet's print is its NET: every facet at its true shape, so a band at one height runs round the folds unbroken.
// Paper only: flat colour, cut layers with a lip and a short shadow, a thin dark cut edge; no felt, no pale rim.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, cardClips, paperMaterial, edgeColorFor, printScale } from 'papercraft/lib/paperkit-3d.js';

export const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
export const D2 = P2.draw2, shade = P2.shade, mix = P2.mix, fillLeaf = P2.fillLeaf;
export const SIDES = ['f', 'fr', 'r', 'br', 'b', 'bl', 'l', 'fl'];       // round a ring: front, front-right (+x), right ...
const EMPTY = new THREE.BufferGeometry(), HIDDEN = new THREE.MeshBasicMaterial({ visible: false });
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---- drawing helpers for a piece's draw(c, ink): the same as lib/actor.js's, kept here so the cast folder stands alone ----
/** Fill a smooth closed shape through points (Catmull-Rom): the rounded, chunky outlines of cut paper. */
export function blob(g, pts, k = 1) {
  const n = pts.length; g.beginPath();
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) g.moveTo(p1[0], p1[1]);
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) * k / 6, p1[1] + (p2[1] - p0[1]) * k / 6, p2[0] - (p3[0] - p1[0]) * k / 6, p2[1] - (p3[1] - p1[1]) * k / 6, p2[0], p2[1]);
  }
  g.closePath(); g.fill();
}
/** A symmetric outline from its right half, top to bottom ([[x >= 0, y], ...]): mirrored to the left. */
export const sym = (half) => [...half, ...half.slice().reverse().filter(([x]) => x > 1e-6).map(([x, y]) => [-x, y])];
/** A printed stroke through points (an eyelid, a mouth, a toe line): flat ink, never part of the cut. */
export function line(g, ink, color, w, pts, smooth = true) {
  g.strokeStyle = ink(color, 'print'); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  if (smooth && pts.length === 3) g.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]);
  else if (smooth && pts.length === 4) g.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
  else for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
  g.stroke();
}
/** Append a smooth OPEN curve through points to the current path (Catmull-Rom), after a moveTo / lineTo to pts[0]:
 *  for shapes with one straight side (half a face at its fold, a leaf with a cut base). */
export function curveThrough(g, pts) {
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n - 1, i + 2)];
    g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
  }
}
/** Fill ONE tapered ribbon along a smooth path through points (a tail, an arm, a stem, a blade): one fill = one cut
 *  layer with round ends. w0 / w1 = the width at the start / end, or w0 = (u) => width at u (0..1). */
export function ribbon(g, pts, w0, w1 = w0, { n = 10 } = {}) {
  const S = [], wAt = (u) => (typeof w0 === 'function' ? w0(u) : w0 + (w1 - w0) * u) / 2;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      S.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t3)));
    }
  }
  S.push(pts[pts.length - 1].slice(0, 2));
  const m = S.length - 1, L = [], R = [];
  const dirAt = (i) => { const a = S[Math.max(0, i - 1)], b = S[Math.min(m, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  S.forEach((p, i) => { const a = dirAt(i), w = wAt(i / m); L.push([p[0] - Math.sin(a) * w, p[1] + Math.cos(a) * w]); R.push([p[0] + Math.sin(a) * w, p[1] - Math.cos(a) * w]); });
  const cap = (p, a, w, out) => { for (let k = 1; k < 8; k++) { const b = a + Math.PI / 2 - k * Math.PI / 8; out.push([p[0] + Math.cos(b) * w, p[1] + Math.sin(b) * w]); } };
  const path = [...L]; cap(S[m], dirAt(m), wAt(1), path); path.push(...R.reverse()); cap(S[0], dirAt(0) + Math.PI, wAt(0), path);
  g.beginPath(); path.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
  return S;
}

/** A group with its pivot at (x, y, z): rotate it, add parts in its coordinates. */
export function pivot(parent, x = 0, y = 0, z = 0, name = '') { const g = new THREE.Group(); g.position.set(x, y, z); g.name = name; if (parent) parent.add(g); return g; }

/** One facet of a folded sheet from its corners in space, counter-clockwise seen from outside. cut: per edge, true =
 *  a cut edge (it gets the paper's thickness and a printed cut line), false = a fold. ex: the print's x direction;
 *  origin: the print's (0, 0). The rest (side, i, ...) is kept for the painter. */
export function facet(pts, { cut = null, ex = null, origin = null, ...meta } = {}) {
  const n = V3();
  for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; n.x += (a.y - b.y) * (a.z + b.z); n.y += (a.z - b.z) * (a.x + b.x); n.z += (a.x - b.x) * (a.y + b.y); }
  n.normalize();
  const X = ex ? ex.clone() : pts[1].clone().sub(pts[0]); X.addScaledVector(n, -X.dot(n)).normalize();
  const Y = V3().crossVectors(n, X), o = (origin || pts[0]).clone();
  const poly = pts.map((p) => { const d = p.clone().sub(o); return [d.dot(X), d.dot(Y)]; });
  return { o, ex: X, ey: Y, n, poly, cut: cut || pts.map(() => true), ...meta };
}

const ringOf = (r) => (Array.isArray(r) ? { y: r[0], w: r[1], d: r[2] ?? r[1], c: r[3] ?? 0, x: r[4] ?? 0, z: r[5] ?? 0, cf: r[6] ?? r[3] ?? 0 } : { d: r.w, c: 0, x: 0, z: 0, cf: r.c ?? 0, ...r });
const ringPts = (r) => { const c = Math.min(r.c, r.w, r.d), f = Math.min(r.cf, r.w, r.d), w = r.w, d = r.d;
  return [[-(w - f), d], [w - f, d], [w, d - f], [w, -(d - c)], [w - c, -d], [-(w - c), -d], [-w, -(d - c)], [-w, d - f]].map(([x, z]) => V3(r.x + x, r.y, r.z + z)); };
/** A convex outline moved out by G on every edge (mitred, the mitre capped). */
const grown = (poly, G) => { let a = 0; const n = poly.length; poly.forEach(([px, py], i) => { const [qx, qy] = poly[(i + 1) % n]; a += px * qy - qx * py; }); const s = a < 0 ? -1 : 1;
  return poly.map((p, i) => { const A = poly[(i + n - 1) % n], B = poly[(i + 1) % n], l1 = Math.hypot(p[0] - A[0], p[1] - A[1]) || 1, l2 = Math.hypot(B[0] - p[0], B[1] - p[1]) || 1;
    const n1 = [s * (p[1] - A[1]) / l1, -s * (p[0] - A[0]) / l1], n2 = [s * (B[1] - p[1]) / l2, -s * (B[0] - p[0]) / l2], q = 1 / Math.max(0.3, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    let vx = (n1[0] + n2[0]) * q, vy = (n1[1] + n2[1]) * q; const L = Math.hypot(vx, vy); if (L > 1.8) { vx *= 1.8 / L; vy *= 1.8 / L; }
    return [p[0] + vx * G, p[1] + vy * G]; }); };

/**
 * paperKit(H, { T, ppu, bump, depth }): one character's stock. T = card thickness in the model's units (about 1.5 % of
 * its height), ppu = print px per unit, depth = the printed layers' lip and shadow (1 = 0.1 unit).
 */
export function paperKit(H, { T = 0.028, ppu = 240, bump = 0.6, depth = 0.3, seed = 5000 } = {}) {
  let n = seed, slotN = seed * 10;
  const dark = (c) => mix(shade(c, -0.5), '#4a2812', 0.4), lit = (c) => mix(c, '#fff3d6', 0.22);
  const quiet = (m) => { for (const mat of [].concat(m.material)) if (mat.normalScale) mat.normalScale.multiplyScalar(bump); };   // the lens comes close: a quiet tooth, never plush

  /** One drawing, cut and printed in layers (the kit's drawnPiece): draw(g, ink). -> [pts, paint]. */
  const piece = (draw, w, h, name, { soft = 0.12, layer = {}, res = null, simplify = 0.6 } = {}) => {
    const [pts, base] = P2.drawnPiece(draw, { w, h, res: res ?? Math.min(640, Math.max(60, 420 / Math.max(w, h))), simplify, finish: false, layer: { depth, ...layer }, name });
    return [pts, (P) => { base(P); if (soft) P.innerShade('#4a3020', { alpha: soft, blurPx: 6 }); }];
  };
  /** Stand a piece as a cut card. tint = its main colour (the lit cut edge is a light tone of it, never white). */
  const card = ([pts, paint], { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, parent = null, back = 'mirror', name = '', k = 1, thick = T, rim = 0.006, tint = '#c8b8a0', folds = [], slot = null, materials = null, tone = 0.012, holes = null, cut = null } = {}) => {
    const m = makeCard(pts, { paint, paper: H.paper, thickness: thick, edgeWidth: rim, edgeColor: lit(tint), pxPerUnit: ppu * k, seed: ++n, back, folds, geomPts: cut, contact: null, materials, tone, holes });
    quiet(m); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.name = name;
    if (slot != null) m.userData.card.slot = slot;
    if (parent) parent.add(m);
    return m;
  };
  /** Replacement cards (how paper puppets change face): make(name) -> piece; { show(name), names, now, cards }. */
  const faces = (names, make, place) => {
    const cards = {};
    for (const nm of names) { cards[nm] = card(make(nm), { ...place, name: `${place.name} (${nm})` }); cards[nm].visible = false; }
    const f = { now: null, names, cards, on: true, show(nm) { if (!cards[nm]) nm = names[0]; if (nm === f.now) return; if (f.now) cards[f.now].visible = false; cards[nm].visible = f.on; f.now = nm; }, shown(on) { f.on = on; if (f.now) cards[f.now].visible = on; } };
    f.show(names[0]);
    return f;
  };

  /**
   * A folded sheet: facets (K.facet) joined at folds, printed as one net, built as one mesh with the paper's
   * thickness. paint(P, S): S.fill(P, colour | f => colour), S.layer(P, colour, (c, f) => draw, opts) one cut layer
   * over every facet, S.print(P, (c, f) => draw) flat ink; inside draw the origin is the facet's own (x along its
   * bottom edge, y up its slope; f.Y(height) for a tube). tint = its main colour. materials: another sheet of the
   * same facets (a mirrored limb) to share the print with.
   */
  const sheet = (name, facets, { parent = null, paint = null, tint = '#d8ccb8', k = 1, thick = T * 0.55, slot = ++slotN, materials = null, tone = 0.012, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, inside = null } = {}) => {
    const res = ppu * k, bleed = depth * 0.115 + 3 / res, pad = bleed + 2 / res, grow = 2.5 / res;
    facets = facets.filter((f) => { let a = 0; f.poly.forEach(([px, py], i) => { const [qx, qy] = f.poly[(i + 1) % f.poly.length]; a += px * qy - qx * py; }); return Math.abs(a) > 2e-5; });
    let cx = 0, cy = 0, rowH = 0, NW = 0;
    for (const f of facets) {                                   // the net: every facet at its true shape, side by side
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const [px, py] of f.poly) { x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
      const w = x1 - x0 + 2 * pad, h = y1 - y0 + 2 * pad;
      if (cx > 0 && cx + w > 3.2) { cx = 0; cy += rowH; rowH = 0; }
      f.ox = cx + pad - x0; f.oy = cy + pad - y0; cx += w; rowH = Math.max(rowH, h); NW = Math.max(NW, cx);
      f.box = { x0, x1, y0, y1 }; f.hw = Math.max(-x0, x1);
      f.clip = grown(f.poly, grow); f.clipL = grown(f.poly, bleed);
    }
    const NH = cy + rowH;
    let mats = materials;
    if (!mats) {
      const on = (c, f, draw, clip = f.clip) => { c.save(); c.translate(f.ox, f.oy); c.beginPath(); clip.forEach(([px, py], i) => (i ? c.lineTo(px, py) : c.moveTo(px, py))); c.closePath(); c.clip(); draw(c, f); c.restore(); };
      const S = {
        facets,
        print(P, draw) { P.draw((c) => { for (const f of facets) on(c, f, draw); }); },
        layer(P, color, draw, o = {}) { P.layer((c) => { for (const f of facets) on(c, f, draw, f.clipL); }, color, { depth, ...o }); },       // drawn past the folds: the layer's lip and shade belong to ITS edge, not to the facet's
        fill(P, col, k2 = 0.035) { S.print(P, (c, f) => { const cc = typeof col === 'function' ? col(f) : col; if (!cc) return; const g = c.createLinearGradient(0, f.box.y0, 0, f.box.y1); g.addColorStop(0, shade(cc, lerp(-k2, k2, f.v0 ?? 0))); g.addColorStop(1, shade(cc, lerp(-k2, k2, f.v1 ?? 1))); c.fillStyle = g; c.fillRect(-9, -9, 18, 18); }); },
      };
      const front = P2.printCard([[0, 0], [NW, 0], [NW, NH], [0, NH]], { pxPerUnit: res, scale: printScale(), sheet: H.paper.sheet, seed: ++n, bleed: tint, paint: (P) => {
        if (paint) paint(P, S); else S.fill(P, tint);
        P.draw((c) => {                                         // the printed cut edge: a thin dark line on every cut, none on folds
          c.strokeStyle = dark(tint); c.lineWidth = 2 * Math.max(0.0028, 1.3 * P.px); c.lineCap = 'round';
          for (const f of facets) f.poly.forEach(([px, py], i) => { if (!f.cut[i]) return; const [qx, qy] = f.poly[(i + 1) % f.poly.length]; c.beginPath(); c.moveTo(f.ox + px, f.oy + py); c.lineTo(f.ox + qx, f.oy + qy); c.stroke(); });
        });
      } });
      const tex = new THREE.CanvasTexture(front.canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = H.paper.map.anisotropy; tex.repeat.set(1 / NW, 1 / NH);
      const face = paperMaterial({ map: tex, normalMap: H.paper.normalMap, normalScale: 0.7 * bump });
      const r = P2.rng(n * 7919 + 13), kt = 1 + (r() * 2 - 1) * tone; face.color.setRGB(kt * (1 + (kt - 1) * 0.35), kt, kt * (1 - (kt - 1) * 0.5));
      mats = [face, paperMaterial({ color: inside || edgeColorFor(front.mean), map: H.paper.map, normalMap: H.paper.normalMap, normalScale: 0.25 * bump })];
    }
    // the mesh: the printed outside, the inside and the cut edges' thickness
    const pos = [], nor = [], uv = [], tri = (a, b, c, nn, ua, ub, uc, nb = nn, nc = nn) => { pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); nor.push(nn.x, nn.y, nn.z, nb.x, nb.y, nb.z, nc.x, nc.y, nc.z); uv.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]); };
    const built = facets.map((f) => ({ f, V: f.poly.map(([px, py]) => f.o.clone().addScaledVector(f.ex, px).addScaledVector(f.ey, py)), U: f.poly.map(([px, py]) => [f.ox + px, f.oy + py]) }));
    for (const { f, V, U } of built) { const N = f.vn || V.map(() => f.n); for (let i = 1; i < V.length - 1; i++) tri(V[0], V[i], V[i + 1], N[0], U[0], U[i], U[i + 1], N[i], N[i + 1]); }
    const nOut = pos.length / 3;
    for (const { f, V, U } of built) {
      const W = V.map((v) => v.clone().addScaledVector(f.n, -thick)), back = f.n.clone().negate();
      for (let i = 1; i < V.length - 1; i++) tri(W[0], W[i + 1], W[i], back, U[0], U[i + 1], U[i]);
      V.forEach((p, i) => { if (!f.cut[i]) return; const j = (i + 1) % V.length, q = V[j], out = q.clone().sub(p).cross(f.n).normalize(); tri(p, W[i], W[j], out, U[i], U[i], U[j]); tri(p, W[j], q, out, U[i], U[j], U[j]); });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.addGroup(0, nOut, 0); geo.addGroup(nOut, pos.length / 3 - nOut, 1);
    const mesh = new THREE.Mesh(geo, mats); mesh.castShadow = mesh.receiveShadow = true; mesh.name = name;
    mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz);
    // every facet answers the clipping check as a card of its own (never drawn)
    const pg = new THREE.Group(); pg.visible = false; pg.name = `${name} facets`; mesh.add(pg);
    const B = new THREE.Matrix4();
    mesh.userData.facets = facets.map((f) => { const m = new THREE.Mesh(EMPTY, HIDDEN); m.name = name; m.position.copy(f.o).addScaledVector(f.n, -thick / 2); m.quaternion.setFromRotationMatrix(B.makeBasis(f.ex, f.ey, f.n)); m.userData.card = { thickness: thick, outline: f.poly, slot }; pg.add(m); return m; });
    mesh.userData.sheet = { slot, NW, NH, facets };
    if (parent) parent.add(mesh);
    return mesh;
  };

  /**
   * A sheet folded round rings, bottom to top: rings [[y, w, d, c, x, z, cf], ...] (half width, half depth, the corner's
   * chamfer, the centre's offset, the FRONT corners' chamfer if not c: a flat front with square corners, a round back);
   * every ring an eight-sided plan with the same edge directions, so every facet is flat. sides: the sides to keep (default all; an array of SIDES or i => array for segment i: an open front),
   * capTop / capBottom: close the ends. The painter's facet f: side ('f', 'fr', ... 'top', 'bottom'), i (segment),
   * y0 / y1 (its rings' heights), L (its slope length), Y(height) -> its own y, hw (half width). lift: the rings'
   * heights are measured from `lift` below the sheet's origin (a garment's from the ground, the sheet on the hips).
   * round (0..1): how far the light runs round the folds, as on rolled card (0 = every facet flat between hard creases).
   */
  const tube = (name, rings, { sides = null, capTop = false, capBottom = false, lift = 0, round = 0.8, ...o } = {}) => {
    const R = rings.map(ringOf), Pt = R.map((r) => ringPts({ ...r, y: r.y - lift })), last = R.length - 2;
    const has = (i, k) => { if (i < 0 || i > last) return false; const s = typeof sides === 'function' ? sides(i) : sides; return !s || s.includes(SIDES[(k + 8) % 8]); };
    const F = [];
    for (let i = 0; i <= last; i++) for (let k = 0; k < 8; k++) {
      if (!has(i, k)) continue;
      const A0 = Pt[i][k], B0 = Pt[i][(k + 1) % 8], A1 = Pt[i + 1][k], B1 = Pt[i + 1][(k + 1) % 8], quad = [A0, B0, B1, A1];
      const cuts = [i === 0 ? !capBottom : !has(i - 1, k), !has(i, k + 1), i === last ? !capTop : !has(i + 1, k), !has(i, k - 1)], pts = [], cut = [];
      const at = [[i, k], [i, k + 1], [i + 1, k + 1], [i + 1, k]], where = [];
      for (let j = 0; j < 4; j++) { if (quad[j].distanceTo(quad[(j + 1) % 4]) < 1e-5) continue; pts.push(quad[j]); cut.push(cuts[j]); where.push(at[j]); }
      if (pts.length < 3) continue;
      const e0 = B0.clone().sub(A0), e1 = B1.clone().sub(A1);
      const f = facet(pts, { cut, ex: e0.length() >= e1.length() ? e0 : e1, origin: A0.clone().add(B0).multiplyScalar(0.5), side: SIDES[k], i, y0: R[i].y, y1: R[i + 1].y, kind: 'side' });
      f.L = Math.max(...f.poly.map((p) => p[1])); f.Y = (yy) => (f.y1 === f.y0 ? 0 : (yy - f.y0) / (f.y1 - f.y0) * f.L);
      f.h0 = e0.length() / 2; f.h1 = e1.length() / 2; f.where = where;
      F.push(f);
    }
    const cap = (i, top) => {
      const r = R[i], ring = top ? Pt[i] : Pt[i].slice().reverse(), seg = top ? last : 0, pts = [], cut = [];
      for (let j = 0; j < 8; j++) { if (ring[j].distanceTo(ring[(j + 1) % 8]) < 1e-5) continue; pts.push(ring[j]); cut.push(!has(seg, top ? j : 6 - j)); }
      if (pts.length >= 3) F.push(Object.assign(facet(pts, { cut, ex: V3(1, 0, 0), origin: V3(r.x, r.y - lift, r.z), side: top ? 'top' : 'bottom', i: seg, y0: r.y, y1: r.y, kind: 'cap' }), { L: 0, Y: () => 0 }));
    };
    if (round > 0) {                                         // rolled, not creased: the light runs round the folds (the silhouette keeps its corners)
      const sum = new Map(), key = ([ri, ck]) => ri * 8 + ((ck % 8) + 8) % 8;
      for (const f of F) for (const w of f.where) { const q = key(w); if (!sum.has(q)) sum.set(q, V3()); sum.get(q).add(f.n); }
      for (const f of F) f.vn = f.where.map((w) => f.n.clone().lerp(sum.get(key(w)).clone().normalize(), round).normalize());
    }
    if (capTop) cap(R.length - 1, true);
    if (capBottom) cap(0, false);
    const ya = Math.min(...R.map((r) => r.y)), yb = Math.max(...R.map((r) => r.y)) - ya || 1;
    for (const f of F) { f.v0 = (f.y0 - ya) / yb; f.v1 = (f.y1 - ya) / yb; }
    return sheet(name, F, o);
  };

  /** A place ON a facet of a folded sheet (pick(f) finds it): a group at the facet's own origin, x along its bottom edge,
   *  y up its slope, z out of the paper. Cards laid there are glued on (an eye, a patch, a button). */
  const seat = (mesh, pick, lift = 0.002) => {
    const f = mesh.userData.sheet.facets.find(pick), g = new THREE.Group();
    g.position.copy(f.o).addScaledVector(f.n, lift); g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(f.ex, f.ey, f.n)); g.userData.facet = f; mesh.add(g);
    return g;
  };
  /** Mark cards / sheets as one glued joint: the clipping check skips the pair. */
  const glue = (id, ...ms) => { for (const m of ms) { if (m.userData.facets) for (const p of m.userData.facets) p.userData.card.slot = id; else if (m.userData.card) m.userData.card.slot = id; } };
  return { T, ppu, piece, card, faces, sheet, tube, seat, glue, slot: () => ++slotN, dark, lit };
}

/** Show or hide a card or a folded sheet (its facets leave the clipping check with it). */
export function show(m, on) { m.visible = on; }
/** Cards and folded sheets of a model that cut into each other in the pose it is in now ([] = clean). */
export function clips(group, opts) {
  group.traverse((o) => { if (!o.userData.facets) return; let vis = true; for (let q = o; q && vis; q = q === group ? null : q.parent) vis = q.visible; for (const p of o.userData.facets) p.visible = vis; });
  const hidden = [];   // cards under a hidden group are out of the check too
  group.traverse((o) => { if (!o.isMesh || !o.userData.card || o.userData.facets || !o.visible || o.geometry === EMPTY) return; for (let q = o.parent; q && q !== group; q = q.parent) if (!q.visible && !/ facets$/.test(q.name)) { hidden.push(o); o.visible = false; break; } });
  const out = cardClips(group, opts);
  for (const o of hidden) o.visible = true;
  return out;
}
