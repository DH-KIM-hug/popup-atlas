// 사자와 생쥐 / the lion: a paper model built in code (no generated images). The design follows 톡톡 동화극장's lion
// (who he is, not its art): a golden coat, a mane of round orange petals in two rings, round ears with brown inners,
// a cream muzzle, pink cheeks, a tail with a brown tuft.
//
// Construction (papercraft mechanisms.md section 12: a model, never one flat card):
//   body   two flank cards and ONE strip creased over the back from the chest to the rump (a folded volume), a round
//          haunch layer on each flank, a cream chest
//   legs   each a folded channel (outer side, inner side, a strip creased over the paw) on an elbow pivot: it lifts
//   neck   a fin through a slot in the chest, on a hinge: it lowers the head onto the paws and lifts it
//   head   layers along its own axis: a mane of 19 separate petals bent back in two rings (each on its own hinge: they
//          flutter, dip under a mouse, and fold back when the head lies on the paws), ears, the face, the muzzle on a
//          stand-off; faces and muzzles are REPLACEMENT cards, one per expression (how paper puppets change face)
//   tail   an S with a tuft on a pivot, turned off the centre plane so it is never edge-on to the lens
// The model faces +z; -x is its near side in the film (the camera's side).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180, lerp = (a, b, k) => a + (b - a) * k;

/** Expressions: the face card (eyes, brows) + the muzzle card (mouth); `talk` = the muzzle on a loud syllable. */
export const LION_FACES = {
  sleep:  { face: 'sleep',  muzzle: 'smile', talk: 'o' },
  snore:  { face: 'sleep',  muzzle: 'o',     talk: 'o' },
  waking: { face: 'peek',   muzzle: 'flat',  talk: 'talk' },
  grumpy: { face: 'grumpy', muzzle: 'flat',  talk: 'talk' },
  yawn:   { face: 'shut',   muzzle: 'yawn',  talk: 'yawn' },
  sly:    { face: 'grumpy', muzzle: 'smirk', talk: 'talk' },
  look:   { face: 'open',   muzzle: 'flat',  talk: 'talk' },
  amused: { face: 'amused', muzzle: 'smirk', talk: 'talk' },
  laugh:  { face: 'happy',  muzzle: 'laugh', talk: 'laugh2' },
  kind:   { face: 'kind',   muzzle: 'smile', talk: 'talk' },
  // R06-R08: caught in the net, the sad roar, the struggle, the ride
  sad:    { face: 'worry',  muzzle: 'frown', talk: 'talk' },
  roar:   { face: 'worry',  muzzle: 'yawn',  talk: 'yawn' },
  strain: { face: 'shut',   muzzle: 'frown', talk: 'talk' },
  cheer:  { face: 'happy',  muzzle: 'smile', talk: 'laugh2' },
};
// the rig's rest numbers
const NECK = { up: 27.9, down: -8, len: 2.89, y: 3.0, z: 2.55 };     // deg above level awake / asleep; the hinge at the chest
const HEAD_YAW = -32;                                                // the head turned to the near side (deg)
const RING = {                                                       // petals: root radius, root depth, length / width / bend-back (bottom, top)
  b: { n: 10, phase: 18, r0: 1.0, z0: -0.64, len: [1.0, 2.6], wid: [0.95, 1.22], bend: [16, 47], pow: 1.4, arc: true },   // short at the sides: asleep, the head lies close to the chest
  f: { n: 9, phase: 0, r0: 1.08, z0: -0.18, len: [1.05, 2.05], wid: [0.92, 1.2], bend: [12, 30], pow: 0.75 },
};
const SHINGLE = 14;                                                  // each petal turned about its own length (deg): its lower edge lies over the next petal down
const ringAt = (R, phi) => { const s = Math.pow((Math.sin(phi) + 1) / 2, R.pow); return { L: lerp(R.len[0], R.len[1], s), w: lerp(R.wid[0], R.wid[1], s), bend: rad(lerp(R.bend[0], R.bend[1], s)) }; };

export function buildLion(H) {
  const K = actorKit(H, { T: 0.08, ppu: 96, edge: 0.03, edgeColor: '#f7d98a', depth: 0.7 });
  const T = K.T, g = new THREE.Group(); g.name = 'lion';
  const RUMP = -4.4, body = pivot(g, 0, 0, RUMP, 'lion body'), B = (z) => z - RUMP, HW = 1.5;
  const coat = (col, { ticks = 0.4, top = 0.04 } = {}) => (P) => {
    P.gradient(P2.shade(col, -top), P2.shade(col, top), 0);
    if (ticks) P.marks('tick', { color: INK.coatDeep, alpha: ticks * 0.6, size: 0.13, units: true, density: 0.22, angle: 1.2, width: 2.2 });
    P.innerShade('#5a3414', { alpha: 0.16, blurPx: 9 });
  };
  /** A strip creased along a chain of (z, y) points: one facet per segment, printed side out (the chain runs up the
   *  front and back over the top). Facets of one strip meet at folds: they share a slot id. */
  const strip = (chain, half, paintFor, { parent, x = 0, zOf = (z) => z, yOf = (y) => y, name, slot, k = 1 }) => chain.slice(0, -1).map(([z0, y0], i) => {
    const [z1, y1] = chain[i + 1], L = Math.hypot(z1 - z0, y1 - y0), uz = (z1 - z0) / L, uy = (y1 - y0) / L, h = L / 2 - 0.02, off = T / 2 + 0.012;
    const m = K.card([[[-half, -h], [half, -h], [half, h], [-half, h]], paintFor(i, L)], { parent, back: false, rim: 0, name: `${name} ${i}`, k,
      x, y: yOf((y0 + y1) / 2) - uz * off, z: zOf((z0 + z1) / 2) + uy * off, rx: Math.atan2(uz, uy) });
    m.userData.card.slot = slot;
    return m;
  });

  // ---- the body ------------------------------------------------------------------------------------------------------
  const CHAIN = [[2.62, 0], [2.78, 1.55], [2.62, 3.05], [2.0, 3.52], [0.8, 3.34], [-0.8, 3.06], [-2.2, 3.3], [-3.5, 3.14], [-4.3, 2.4], [-4.55, 1.2], [-4.42, 0]];   // (z, y)
  const flank = [CHAIN, (P) => {
    coat(INK.coat, { ticks: 0.3 })(P);
    P.layer((c) => blob(c, [[2.56, -0.2], [2.8, 0.9], [2.3, 1.5], [1.2, 0.74], [-0.6, 0.5], [-2.3, 0.42], [-2.7, -0.2]]), INK.belly, { depth: 0.9 });   // the belly and chest
    P.draw((c) => { c.fillStyle = INK.coatDeep; c.globalAlpha = 0.55; D2.ell(c, 1.5, 2.3, 0.05, 0.55, -0.25); });                                // the shoulder's crease
  }];
  K.card(flank, { x: -HW, z: B(0), ry: PROFILE, parent: body, name: 'lion flank near' });
  K.card(flank, { x: HW, z: B(0), ry: PROFILE, parent: body, name: 'lion flank far' });
  strip(CHAIN, HW + T / 2, (i) => (P) => {
    coat(P2.shade(INK.coat, 0.045 - 0.03 * (i % 3)), { ticks: i < 2 ? 0.2 : 0.34 })(P);
  }, { parent: body, zOf: B, name: 'lion back', slot: 9100 });
  const haunch = K.piece((c, ink) => {
    c.fillStyle = ink(INK.coat); D2.rect(c, 0.2, 0, 1.75, 0.62, 0.3); D2.ell(c, 0, 1.42, 1.5, 1.42);
    c.fillStyle = ink(INK.coatLit); D2.ell(c, -0.1, 1.6, 1.02, 0.95);
    c.fillStyle = ink(INK.ink, 'print'); for (const x of [1.44, 1.68]) D2.rect(c, x, 0.1, 0.055, 0.3, 0.025);
  }, 4.2, 2.95, 'lion haunch', { layer: { depth: 0.9 } });
  K.card(haunch, { x: -HW - T - 0.03, z: B(-2.85), ry: PROFILE, parent: body, name: 'lion haunch near' });
  K.card(haunch, { x: HW + T + 0.03, z: B(-2.85), ry: PROFILE, parent: body, name: 'lion haunch far' });

  // ---- the front legs: folded channels on elbow pivots ---------------------------------------------------------------
  const PAW = [[3.62, 0], [3.62, 0.42], [3.5, 0.74], [3.24, 0.93], [2.9, 1.0]];
  const legPaint = (lit) => (P) => {
    coat(lit ? INK.coat : P2.shade(INK.coat, -0.05), { ticks: 0.3 })(P);
    P.layer((c) => D2.ell(c, 3.02, 0.56, 0.5, 0.36), INK.coatLit, { depth: 0.7 });
    P.draw((c) => { c.fillStyle = INK.ink; for (const x of [3.2, 3.42]) D2.rect(c, x, 0.1, 0.06, 0.34, 0.03); });
  };
  const legOuter = [[...PAW, [0.0, 1.0], [-0.3, 0.86], [-0.44, 0.55], [-0.44, 0]], legPaint(true)];
  const legInner = [[...PAW, [0.75, 1.0], [0.75, 0]], legPaint(false)];
  const legs = [-1, 1].map((sd) => {
    const leg = pivot(g, sd * 1.11, 0.5, 2.5, sd < 0 ? 'lion leg near' : 'lion leg far');
    K.card(legOuter, { x: sd * 0.5, y: -0.5, ry: PROFILE, parent: leg, name: `lion leg outer ${sd}`, k: 1.9 });
    K.card(legInner, { x: -sd * 0.5, y: -0.5, ry: PROFILE, parent: leg, name: `lion leg inner ${sd}`, k: 1.9 });
    strip([...PAW, [0.8, 1.0]], 0.5 + T / 2, (i) => (P) => {
      coat(P2.shade(INK.coat, i === 4 ? 0.04 : 0.02 - 0.02 * i), { ticks: i === 4 ? 0.3 : 0 })(P);
      if (i < 3) P.draw((c) => { c.strokeStyle = INK.ink; c.lineWidth = 0.06; c.lineCap = 'round'; for (const x of [-0.17, 0.17]) { c.beginPath(); c.moveTo(x, P.box.y0 + (i ? -0.1 : 0.1)); c.lineTo(x, P.box.y1 + (i === 2 ? -0.08 : 0.1)); c.stroke(); } });   // the toes
    }, { parent: leg, yOf: (y) => y - 0.5, name: `lion paw ${sd}`, slot: 9200 + sd, k: 1.9 });
    return leg;
  });

  // ---- the tail --------------------------------------------------------------------------------------------------------
  const tailP = pivot(g, 0.3, 1.45, -4.7, 'lion tail');
  tailP.rotation.y = rad(26);
  const tailPiece = K.piece((c, ink) => {
    c.fillStyle = ink(INK.coat); ribbon(c, [[-0.24, 0.14], [-0.85, 0.3], [-1.25, 1.1], [-0.98, 2.1], [-1.05, 3.0], [-1.6, 3.5]], 0.5, 0.3);
    c.fillStyle = ink(INK.tuft); blob(c, [[-1.4, 3.3], [-2.2, 3.35], [-2.7, 3.95], [-2.2, 4.3], [-2.05, 3.9], [-1.72, 4.38], [-1.42, 3.88], [-1.12, 3.62]]);
  }, 6.4, 4.6, 'lion tail', { layer: { depth: 0.8 } });
  K.card(tailPiece, { ry: PROFILE, parent: tailP, name: 'lion tail' });

  // ---- the neck: a fin through the chest, hinged; it carries the head --------------------------------------------------
  const neckBase = pivot(body, 0, NECK.y, B(NECK.z), 'lion neck');
  const neckFin = K.card([[[-0.5, -1.0], [1.3, -0.66], [2.36, -0.3], [2.36, 0.42], [1.3, 0.62], [-0.5, 0.7]], coat(P2.shade(INK.coat, -0.03), { ticks: 0.3 })], { ry: PROFILE, parent: neckBase, name: 'lion neck' });
  neckFin.userData.card.slot = 9100;                            // a tab through a slot in the chest
  const headLevel = pivot(neckBase, 0, 0, NECK.len, 'lion head level'), headYaw = pivot(headLevel, 0, 0, 0, 'lion head yaw'), head = pivot(headYaw, 0, 0, 0, 'lion head');

  // the mane: separate petals, bent back, each on its own hinge
  const petalPiece = (col, lit, dark, w, L) => K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, sym([[0, L + 0.02], [0.26 * w, L - 0.06], [0.52 * w, L - 0.32], [0.62 * w, L - 0.82], [0.52 * w, 0.7], [0.24 * w, 0.02], [0, -0.14]]));
    c.fillStyle = ink(lit); blob(c, sym([[0, L - 0.3], [0.3 * w, L - 0.56], [0.34 * w, L - 0.98], [0.2 * w, 0.74], [0, 0.46]]).map(([x, y]) => [x - 0.05 * w, y]));
    c.strokeStyle = ink(dark, 'print'); c.lineWidth = 0.05; c.lineCap = 'round';
    for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * w * 0.13, 0.62); c.quadraticCurveTo(sx * w * 0.24, L * 0.55, sx * w * 0.16, L - 0.6); c.stroke(); }
  }, w * 1.5, L + 0.4, 'lion mane petal', { layer: { depth: 0.8 }, soft: 0.2 });
  const petals = [];
  for (const [tag, col, lit, dark] of [['b', INK.maneDeep, INK.mane, INK.maneDark], ['f', INK.mane, INK.maneLit, INK.maneDeep]]) {
    const R = RING[tag];
    for (let i = 0; i < R.n; i++) {
      const phi = rad(90 + R.phase + i * 360 / R.n), { L, w, bend } = ringAt(R, phi);
      if (R.arc && Math.sin(phi) < -0.05) continue;             // the back ring is an arc over the top: under the chin it would only fold into the paws and the chest
      const turn = pivot(head, Math.cos(phi) * R.r0, Math.sin(phi) * R.r0, R.z0, `petal ${tag}${i}`); turn.rotation.z = phi - Math.PI / 2;
      const hinge = pivot(turn, 0, 0, 0); hinge.rotation.x = -bend;
      // the ring is shingled like a fan, so no petal lies in its neighbour's plane: each is turned about its own length,
      // lower edge forward, upper edge back. Where the two sides meet (top, bottom) one petal of the pair sits a
      // little forward (top) or back (bottom); a petal right on the centre line stays untwisted.
      const cs = Math.cos(phi), sn = Math.sin(phi), mid = Math.abs(cs) < 0.05, twin = !mid && Math.abs(cs) < 0.4 && (cs < 0) === (sn > 0);
      const twist = pivot(hinge, 0, 0, mid ? (sn > 0 ? 0.05 : -0.05) : twin ? (sn > 0 ? 0.12 : -0.12) : 0); twist.rotation.y = mid ? 0 : -Math.sign(cs) * rad(SHINGLE);
      K.card(petalPiece(col, lit, dark, w, L), { parent: twist, name: `lion mane ${tag}${i}`, k: 1.1, lit: '#fbc98a' });
      petals.push({ hinge, bend, phi, tag, i, L, w, r0: R.r0, extra: 0 });
    }
  }
  const earPiece = K.piece((c, ink) => { c.fillStyle = ink(INK.coat); D2.ell(c, 0, 0.42, 0.5, 0.5); c.fillStyle = ink(INK.inner); D2.ell(c, 0, 0.44, 0.29, 0.3); }, 1.1, 1.0, 'lion ear', { layer: { depth: 0.6 } });
  const ears = [-1, 1].map((sd) => { const p = pivot(head, sd * 0.98, 0.9, -0.02, `lion ear ${sd}`); p.rotation.z = -sd * rad(36); K.card(earPiece, { parent: p, name: `lion ear ${sd}`, k: 1.2, back: coat(INK.coatDeep, { ticks: 0 }) }); return p; });

  // the face: one card per expression (eyes and brows); the mouth is on the muzzle
  const FACE = sym([[0, 1.4], [0.75, 1.32], [1.3, 0.88], [1.56, 0.15], [1.5, -0.56], [1.14, -1.1], [0.6, -1.38], [0, -1.45]]), FACE_Y = 1.45;
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.6, y = 0.27;
    if (kind === 'sleep') line(c, ink, INK.ink, 0.08, [[x - 0.2, y + 0.04], [x, y - 0.15], [x + 0.2, y + 0.04]]);
    else if (kind === 'happy') line(c, ink, INK.ink, 0.085, [[x - 0.21, y - 0.08], [x, y + 0.18], [x + 0.21, y - 0.08]]);
    else if (kind === 'shut') line(c, ink, INK.ink, 0.08, [[x + sx * 0.2, y + 0.14], [x - sx * 0.14, y], [x + sx * 0.2, y - 0.13]], false);
    else {
      const r = kind === 'kind' ? 0.155 : 0.17;
      c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x, y, r * 0.86, r);
      c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.05, y + 0.07, 0.05, 0.055);
      if (kind === 'half' || kind === 'peek') {                 // a heavy lid: a cut layer of the coat over the top of the eye
        const lid = kind === 'peek' ? -0.01 : 0.04, t = sx * 0.03;
        c.fillStyle = ink(INK.coatDeep); c.beginPath(); c.moveTo(x - 0.25, y + lid + t); c.lineTo(x + 0.25, y + lid - t);
        c.bezierCurveTo(x + 0.27, y + 0.24, x + 0.1, y + 0.31, x, y + 0.31); c.bezierCurveTo(x - 0.1, y + 0.31, x - 0.27, y + 0.24, x - 0.25, y + lid + t); c.closePath(); c.fill();
      }
      if (kind === 'kind') line(c, ink, INK.coatDeep, 0.055, [[x - 0.18, y - 0.25], [x, y - 0.31], [x + 0.18, y - 0.25]]);
    }
  };
  const brow = (c, ink, sx, tilt, lift = 0) => {                // tilt > 0: the inner end up (kind, worried); < 0: down (grumpy)
    const x = sx * 0.6, y = 0.76 + lift;
    line(c, ink, INK.brow, 0.1, [[x - sx * 0.21, y + tilt * 0.16], [x + sx * 0.21, y - tilt * 0.16]], false);
  };
  const both = (fn) => (c, ink) => { fn(c, ink, -1); fn(c, ink, 1); };
  const FACES = {
    sleep:  both((c, ink, s) => eye(c, ink, 'sleep', s)),
    peek:   (c, ink) => { eye(c, ink, 'sleep', 1); eye(c, ink, 'peek', -1); brow(c, ink, -1, -0.3, 0.05); },          // the near eye opens
    grumpy: both((c, ink, s) => { eye(c, ink, 'half', s); brow(c, ink, s, -0.75, -0.1); }),
    shut:   both((c, ink, s) => { eye(c, ink, 'shut', s); brow(c, ink, s, 0.45, 0.1); }),
    open:   both((c, ink, s) => { eye(c, ink, 'open', s); brow(c, ink, s, 0.12, 0.03); }),
    amused: (c, ink) => { eye(c, ink, 'half', 1); eye(c, ink, 'open', -1); brow(c, ink, 1, -0.35, -0.06); brow(c, ink, -1, 0.3, 0.2); },
    happy:  both((c, ink, s) => { eye(c, ink, 'happy', s); brow(c, ink, s, 0.35, 0.13); }),
    kind:   both((c, ink, s) => { eye(c, ink, 'kind', s); brow(c, ink, s, 0.5, 0.04); }),
    worry:  both((c, ink, s) => { eye(c, ink, 'open', s); brow(c, ink, s, 1.05, 0.12); }),
  };
  const facePiece = (name) => K.piece((c, ink) => {
    c.translate(0, FACE_Y);
    c.fillStyle = ink(INK.coat); blob(c, FACE);
    c.fillStyle = ink(INK.pink); D2.ell(c, -1.02, -0.44, 0.3, 0.26); D2.ell(c, 1.02, -0.44, 0.3, 0.26);
    FACES[name](c, ink);
    c.translate(0, -FACE_Y);
  }, 3.4, 3.0, `lion face ${name}`, { layer: { depth: 0.75 }, res: 110 });
  const face = K.faces(Object.keys(FACES), facePiece, { parent: head, z: 0.14, y: -FACE_Y, k: 1.7, name: 'lion face', back: coat(INK.coatDeep, { ticks: 0 }) });

  // the muzzle: a cream plate on a stand-off, the nose and the mouth on it; the jaw drops with the mouth
  const MUZ = { smile: 0, flat: 0, smirk: 0, o: 0, talk: 0.16, laugh2: 0.38, laugh: 0.62, yawn: 1.0, frown: 0 }, MUZ_Y = 0.68;
  const muzzlePiece = (name) => {
    const drop = MUZ[name], base = MUZ_Y + drop;
    return K.piece((c, ink) => {
      c.translate(0, base);
      c.fillStyle = ink(INK.cream);
      blob(c, sym([[0, 0.5], [0.36, 0.56], [0.78, 0.36], [0.9, -0.06], [0.7 + drop * 0.12, -0.42 - drop * 0.5], [0.34, -0.58 - drop], [0, -0.6 - drop]]));
      if (drop > 0.05) {                                        // the open mouth: a dark red cut with the tongue in it
        const w = 0.2 + Math.min(0.42, drop * 0.75), top = -0.1, bot = -0.3 - drop * 0.98;
        c.fillStyle = ink(INK.mouth); blob(c, sym([[0, top], [w * 0.8, top - 0.03], [w, (top + bot) / 2 + 0.05], [w * 0.72, bot + 0.06], [0, bot]]));
        c.fillStyle = ink(INK.tongue); blob(c, sym([[0, bot + 0.04 + drop * 0.42], [w * 0.5, bot + 0.02 + drop * 0.34], [w * 0.6, bot + 0.07], [0, bot + 0.02]]));
        if (drop > 0.5) { c.fillStyle = ink(INK.tooth); for (const sx of [-1, 1]) D2.poly(c, [[sx * w * 0.74, top - 0.02], [sx * w * 0.36, top - 0.02], [sx * w * 0.56, top - 0.26]]); }
      }
      c.fillStyle = ink(INK.nose); blob(c, [[-0.3, 0.52], [0, 0.56], [0.3, 0.52], [0.17, 0.28], [0, 0.17], [-0.17, 0.28]]);
      c.fillStyle = ink('#9a6a48', 'print'); D2.ell(c, -0.1, 0.46, 0.09, 0.035, 0.2);
      line(c, ink, INK.ink, 0.065, [[0, 0.18], [0, -0.02]], false);
      const lip = (sx, up) => line(c, ink, INK.ink, 0.07, [[0, -0.02], [sx * 0.17, -0.2 + (up < 0 ? 0.12 : 0)], [sx * 0.36, -0.04 + up * 0.1]]);
      if (name === 'frown') for (const sx of [-1, 1]) line(c, ink, INK.ink, 0.07, [[0, -0.02], [sx * 0.16, -0.1], [sx * 0.33, -0.25]]);
      else if (name === 'flat') { lip(-1, -1); lip(1, -1); } else if (name === 'smirk') { lip(1, -0.6); lip(-1, 1.3); } else if (drop < 0.05) { lip(-1, 1); lip(1, 1); }
      if (name === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, -0.31, 0.1, 0.11); }
      c.fillStyle = ink(INK.coatDeep, 'print'); for (const sx of [-1, 1]) for (const [x, y] of [[0.5, 0.22], [0.64, 0.06], [0.46, 0.0]]) D2.ell(c, sx * x, y, 0.035, 0.035);
      c.translate(0, -base);
    }, 2.0, 1.34 + drop + 0.1, `lion muzzle ${name}`, { layer: { depth: 0.6 }, res: 150, soft: 0.16 });
  };
  const muz = pivot(head, 0, -0.5, 0.46, 'lion muzzle');
  const muzzle = K.faces(Object.keys(MUZ), muzzlePiece, { parent: muz, k: 1.7, name: 'lion muzzle' });
  for (const n of Object.keys(MUZ)) muzzle.cards[n].position.y = -(MUZ_Y + MUZ[n]);
  K.card([[[-0.11, -0.3], [0.11, -0.34], [0.11, 0.3], [-0.11, 0.26]], (P) => { P.gradient(P2.shade(INK.cream, -0.12), INK.cream, 0); P.innerShade('#6a4420', { alpha: 0.2, blurPx: 6 }); }],
    { parent: muz, z: -0.11 - T / 2 - 0.015, y: -0.05, ry: PROFILE, name: 'lion muzzle fin', rim: 0.03 });
  // the nose bubble of a sleeping lion: pale paper discs at the nostril, one per size (paper does not scale: the tale
  // swaps them as he breathes, the way a stop-motion puppet's parts are replaced), and a burst for the pop
  const bubbleP = pivot(muz, 0.3, 0.3, 0.12, 'lion bubble');
  const BUB = [0.13, 0.21, 0.29, 0.37, 0.44, 0.5];
  const bubbles = BUB.map((R, i) => K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.bubbleRing); D2.ell(c, 0, R, R, R);
    c.fillStyle = ink(INK.bubble); D2.ell(c, -R * 0.03, R * 1.03, R * 0.86, R * 0.86);
    c.fillStyle = ink(INK.bubbleLit, 'print'); D2.ell(c, -R * 0.3, R * 1.36, R * 0.34, R * 0.2, 0.5); D2.ell(c, R * 0.42, R * 0.56, R * 0.13, R * 0.08, 0.6);
  }, R * 2.2, R * 2.1, `nose bubble ${i}`, { layer: { depth: 0.4 }, soft: 0.08 }), { parent: bubbleP, x: 0.84 * R, y: -1.44 * R, thick: 0.04, rim: 0.02, name: `nose bubble ${i}`, k: 2, lit: '#ffffff' }));   // it grows away from the nostril, over the cheek
  for (const m of bubbles) m.visible = false;
  const pop = K.card(K.piece((c, ink) => {                     // the pop: a small burst of drops, there for a moment
    c.fillStyle = ink(INK.bubbleLit);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + 0.3; P2.fillLeaf(c, Math.cos(a) * 0.16, 0.62 + Math.sin(a) * 0.16, 0.4, a, 0.26); }
    c.fillStyle = ink(INK.bubble); D2.ell(c, 0, 0.62, 0.2, 0.2);
  }, 1.4, 1.3, 'bubble pop', { layer: { depth: 0.4 }, soft: 0, speckle: 0 }), { parent: bubbleP, x: 0.3, y: -0.7, thick: 0.04, rim: 0.02, name: 'bubble pop', k: 2, lit: '#ffffff' });
  pop.visible = false; bubbleP.visible = false;

  const _v = new THREE.Vector3();
  const lion = {
    group: g, body, neckBase, head, headYaw, legs, near: legs[0], far: legs[1], tail: tailP, petals, ears, face, muzzle, bubble: bubbleP, bubbles, popCard: pop, expr: null, mouthOpen: false,
    /** The expression by name (LION_FACES); open = the mouth is on a loud syllable. */
    setFace(name, open = false) { const f = LION_FACES[name]; if (!f) throw new Error(`lion: no expression "${name}"`); face.show(f.face); muzzle.show(open ? f.talk : f.muzzle); lion.expr = name; lion.mouthOpen = open; },
    /**
     * Pose the rig. p: sleep 0..1 (1 = the head lies on the paws), neck (deg, added), headYaw / headPitch (+ = down) /
     * headRoll (deg, added to the rest turn), breath (-1..1), lift (the body, units), legNear / legFar (deg up),
     * tail (deg swing), tailCurl (deg), flutter(petal) -> deg added to that petal's bend (wind, a mouse's landing),
     * bubble 0..1 (the nose bubble's size, in six replacement discs; 0 = none), pop (true: the burst instead of the
     * bubble), ear (deg twitch).
     */
    pose(p = {}) {
      const a = lerp(NECK.up, NECK.down, p.sleep ?? 0) + (p.neck ?? 0), lift = p.lift ?? 0;
      body.position.y = lift; body.rotation.x = -rad((p.breath ?? 0) * 0.45);
      neckBase.rotation.x = -rad(a); headLevel.rotation.x = rad(a);                   // the head stays upright as the neck swings
      headYaw.rotation.y = rad(HEAD_YAW + (p.headYaw ?? 0));
      head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      legs[0].rotation.x = -rad(p.legNear ?? 0); legs[1].rotation.x = -rad(p.legFar ?? 0);
      tailP.rotation.set(rad(p.tailCurl ?? 0), rad(26 + (p.tail ?? 0)), 0);
      for (const e of ears) e.rotation.x = rad(p.ear ?? 0);
      // a petal never cuts into the paws or the ground: it folds back as far as it must (the mane squashes on the paws)
      const headY = NECK.y + Math.sin(rad(a)) * NECK.len + lift, F = 1.3 + 0.036 * Math.max(p.legNear ?? 0, p.legFar ?? 0) - headY, roll = rad(p.headRoll ?? 0);
      const need = (R, L, w, phi) => {                           // the least bend that keeps a petal at phi above the paws: its tip, and its widest part's lower edge
        const s = Math.sin(phi + roll); if (s > -0.05) return 0;
        const sw = Math.max(0.3, L - 0.82), drop = Math.abs(Math.cos(phi + roll)) * 0.56 * w;
        const c = Math.min((F / s - R.r0) / L, ((F + drop) / s - R.r0) / sw);
        return c >= 1 ? 0 : Math.acos(Math.max(-0.2, c));
      };
      for (const q of petals) {
        let bend = q.bend + rad((p.flutter ? p.flutter(q) : 0) + q.extra);
        bend = Math.max(bend, need(RING[q.tag], q.L, q.w, q.phi));
        q.hinge.rotation.x = -bend; q.now = bend;
      }
      const b = p.bubble ?? 0, bi = p.pop || b <= 0.02 ? -1 : Math.min(BUB.length - 1, Math.floor(b * BUB.length));
      bubbleP.visible = bi >= 0 || !!p.pop; pop.visible = !!p.pop;
      bubbles.forEach((m, i) => { m.visible = i === bi; });
      bubbleP.rotation.z = bi >= 0 ? rad(5) * Math.sin(b * 9) : 0;                   // it wobbles a little as it swells
    },
    /** World position of a point in the head's frame (the face is its XY plane, +z out of it). */
    headPoint(x = 0, y = 0, z = 0.2, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** World position on the rim of the mane's front ring at the angle phi (deg, 90 = the top, 0 = the head's own +x
     *  side), `inset` units in from the petal tips and `off` units out of the petal's face. */
    rim(phiDeg, inset = 0.12, off = 0.06, out = new THREE.Vector3()) {
      const phi = rad(phiDeg), R = RING.f, { L, bend } = ringAt(R, phi), s = L - inset, r = R.r0 + s * Math.cos(bend) + off * Math.sin(bend), z = R.z0 - s * Math.sin(bend) + off * Math.cos(bend);
      g.updateMatrixWorld(true); return head.localToWorld(out.set(Math.cos(phi) * r, Math.sin(phi) * r, z));
    },
    /** The petal of the front ring nearest the angle phi (deg): for its dip under a landing. */
    petalAt(phiDeg, tag = 'f') { const phi = rad(phiDeg); let best = null, bd = 9; for (const q of petals) { if (q.tag !== tag) continue; const d = Math.abs(Math.atan2(Math.sin(q.phi - phi), Math.cos(q.phi - phi))); if (d < bd) { bd = d; best = q; } } return best; },
    /** World position of a point in a part's frame (a paw: lion.far, x across, y up from the elbow, z along the leg). */
    point(obj, x, y, z, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return obj.localToWorld(out.set(x, y, z)); },
    pawTip(leg, out = new THREE.Vector3()) { return lion.point(leg, 0, -0.5, 3.66, out); },
    clips: () => clips(g),
  };
  lion.setFace('sleep'); lion.pose({});
  return lion;
}
