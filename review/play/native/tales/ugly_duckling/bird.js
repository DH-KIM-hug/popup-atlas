// 미운 아기 오리 / the birds: ONE parameterised paper model for every bird of the tale (the mother duck, the four
// ducklings, the grey hatchling, the young bird, the swans, the young geese, the hen and the rooster). Built in code,
// no generated images; written so it can move into a shared cast library (buildBird(H, { kind, colours, scale, faces })).
//
// Construction (papercraft mechanisms.md section 12), canonical units (a duckling ~0.65 tall), then scaled:
//   body   a frontal card (the breast) with its profile card right behind it (a T); the profile carries the tail
//   legs   hen, rooster and goose stand on two printed sticks; ducks sit low on webbed foot pads (hidden when swimming)
//   neck   a frontal strip with its profile behind it (geese and swans); ducks and hens have none to speak of
//   head   on a neck pivot: a frontal FACE card (eyes, cheeks) with the skull's profile behind it (a T), a bill plate on
//          a stand-off with a bill fin behind it; combs, tufts and the shell cap behind the face's top
//   wings  frontal cards on shoulder pivots beside the breast, turned a little about their length (they read from the
//          side too); spread = out and up (flap), fwd = swung forward round someone (a hug)
// Faces and bills are REPLACEMENT cards, one per expression; `talk` = the bill on a loud syllable. The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
let SLOT = 7000;                       // slotted joints: one id per pair (deterministic)

/** Expressions: [eyes, bill, bill on a loud syllable]. */
export const BIRD_FACES = {
  calm: ['dot', 'shut', 'open'], happy: ['happy', 'smile', 'open'], joy: ['happy', 'open', 'wide'], laugh: ['happy', 'wide', 'wide'],
  sad: ['sad', 'frown', 'open'], cry: ['cry', 'frown', 'open'], scared: ['fear', 'frown', 'open'], surprised: ['wide', 'o', 'wide'],
  sleep: ['shut', 'shut', 'shut'], smug: ['smug', 'smile', 'open'], sorry: ['sorry', 'frown', 'open'], wonder: ['big', 'o', 'open'], kind: ['soft', 'smile', 'open'],
};

/** Body plans (canonical units). */
const KINDS = {
  duckling: { bw: 0.5, bh: 0.42, len: 0.6, tailUp: 0.12, head: 0.25, neck: 0, bill: 'duck', billW: 0.2, legs: 0, er: 0.2, blush: true },
  duck:     { bw: 0.6, bh: 0.5, len: 1.0, tailUp: 0.22, head: 0.21, neck: 0.1, bill: 'duck', billW: 0.2, legs: 0, er: 0.17 },
  goose:    { bw: 0.58, bh: 0.52, len: 1.0, tailUp: 0.18, head: 0.18, neck: 0.4, bill: 'goose', billW: 0.15, legs: 0.1, er: 0.17 },
  swan:     { bw: 0.66, bh: 0.52, len: 1.25, tailUp: 0.3, head: 0.17, neck: 0.7, bill: 'swan', billW: 0.15, legs: 0, er: 0.16 },
  hen:      { bw: 0.6, bh: 0.62, len: 0.85, tailUp: 0.42, head: 0.19, neck: 0.08, bill: 'beak', billW: 0.1, legs: 0.14, er: 0.17, comb: 1 },
  rooster:  { bw: 0.6, bh: 0.66, len: 0.9, tailUp: 0.36, head: 0.2, neck: 0.14, bill: 'beak', billW: 0.1, legs: 0.2, er: 0.16, comb: 1.5, plume: true },
};

/**
 * buildBird(H, o): o.kind (KINDS), o.col / lit / deep (the plumage), o.belly, o.billCol / billDeep, o.feet, o.headCol (a
 * head colour), o.cheek (a cheek strap colour), o.bar (a wing bar), o.tuft (hatchling down on the head), o.cap (an
 * eggshell cap), o.scale, o.faces (the expressions to build), o.ppu, o.name. Returns the handle (group, setFace, pose,
 * headPoint, clips, ...).
 */
export function buildBird(H, o = {}) {
  const P = { ...KINDS[o.kind || 'duck'], ...o }, s = P.scale ?? 1;
  const col = P.col, lit = P.lit || P2.shade(col, 0.1), deep = P.deep || P2.shade(col, -0.12), belly = P.belly || lit, billC = P.billCol || INK.bill, billD = P.billDeep || P2.shade(billC, -0.18);
  const K = actorKit(H, { T: 0.02, ppu: (P.ppu ?? 300) * s, edge: 0.008, edgeColor: P2.shade(lit, 0.04), depth: 0.22, shade: '#3a2a1a' });
  const T = K.T, GAP = 0.01, { bw, bh, len, head: hr } = P, yb = P.legs;
  const fur = (c, k = 0.05) => (Pp) => { Pp.gradient(P2.shade(c, -k), P2.shade(c, k), 0); Pp.innerShade('#3a2a1a', { alpha: 0.18, blurPx: 6 }); };
  const g = new THREE.Group(); g.name = P.name || P.kind;
  const sc = pivot(g, 0, 0, 0, 'scale'); sc.scale.setScalar(s);
  const hop = pivot(sc, 0, 0, 0, 'hop'), tilt = pivot(hop, 0, yb + 0.12, 0, 'tilt');
  const Y = (y) => y - yb - 0.12;                                      // model height -> tilt-local
  const zf = len * 0.32;                                               // the breast card's plane

  // ---- the body: the breast and its profile behind it (a T) -----------------------------------------------------------
  const breast = K.piece((c, ink) => {
    c.fillStyle = ink(col); blob(c, sym([[0, bh], [bw * 0.3, bh * 0.97], [bw * 0.46, bh * 0.76], [bw * 0.5, bh * 0.46], [bw * 0.42, bh * 0.16], [bw * 0.24, 0.012], [0, 0]]));
    c.fillStyle = ink(belly); blob(c, sym([[0, bh * 0.78], [bw * 0.22, bh * 0.7], [bw * 0.3, bh * 0.4], [bw * 0.22, bh * 0.12], [0, bh * 0.05]]));
  }, bw + 0.06, bh + 0.04, `${g.name} breast`, { layer: { depth: 0.9 } });
  K.card(breast, { y: Y(yb), z: zf, parent: tilt, name: `${g.name} breast`, back: fur(deep) });
  const tu = P.tailUp, SIDE = [[0, bh * 0.14], [0, bh * 0.86], [-len * 0.12, bh * 0.98], [-len * 0.4, bh * 0.97], [-len * 0.72, bh * 0.84], [-len * 0.9, bh * 0.66 + tu * 0.6], [-len, bh * 0.6 + tu],
    [-len * 0.96, bh * 0.46], [-len * 0.8, bh * 0.22], [-len * 0.5, 0.015], [-len * 0.16, 0.015]];
  const sideCard = K.card([SIDE.map(([x, y]) => [x, y]), (Pp) => {
    fur(P2.shade(col, -0.03))(Pp);
    Pp.layer((c) => blob(c, [[-len * 0.18, bh * 0.75], [-len * 0.5, bh * 0.82], [-len * 0.8, bh * 0.62], [-len * 0.62, bh * 0.34], [-len * 0.3, bh * 0.36]]), P2.shade(col, -0.08), { depth: 0.8 });   // the folded wing on the flank
    if (P.bar) Pp.layer((c) => blob(c, [[-len * 0.42, bh * 0.5], [-len * 0.66, bh * 0.52], [-len * 0.66, bh * 0.42], [-len * 0.42, bh * 0.42]]), P.bar, { depth: 0.5 });
    if (P.plume) Pp.layer((c) => blob(c, [[-len * 0.05, bh * 0.98], [-len * 0.3, bh * 0.99], [-len * 0.34, bh * 0.7], [-len * 0.08, bh * 0.6]]), INK.roosterLit, { depth: 0.6 });   // gold hackles
  }], { y: Y(yb), z: zf - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${g.name} side` });

  // ---- legs and feet -----------------------------------------------------------------------------------------------------
  const feetC = P.feet || INK.feet;
  const footPiece = K.piece((c, ink) => {
    c.fillStyle = ink(feetC); blob(c, [[0, 0], [-0.07, 0.1], [-0.11, 0.2], [-0.04, 0.17], [0, 0.23], [0.04, 0.17], [0.11, 0.2], [0.07, 0.1]]);
    c.fillStyle = ink(P2.shade(feetC, -0.2), 'print'); for (const x of [-0.05, 0, 0.05]) D2.ell(c, x * 0.9, 0.12, 0.008, 0.06);
  }, 0.26, 0.26, `${g.name} foot`, { layer: { depth: 0.5 }, soft: 0.1 });
  const feet = [-1, 1].map((sd) => {
    const p = pivot(hop, sd * bw * 0.2, 0.02, zf - 0.08, `${g.name} foot ${sd}`); p.rotation.y = sd * rad(10);
    K.card(footPiece, { parent: p, rx: Math.PI / 2, name: `${g.name} foot ${sd}`, back: false, rim: 0.006 });
    return p;
  });
  const legs = [];
  if (yb > 0) for (const sd of [-1, 1]) {
    const L = K.card([[[-0.022, 0], [0.022, 0], [0.018, yb + 0.16], [-0.018, yb + 0.16]], (Pp) => Pp.fill(feetC)], { parent: hop, x: sd * bw * 0.18, y: 0.01, z: zf - 0.1, name: `${g.name} leg ${sd}`, back: (Pp) => Pp.fill(P2.shade(feetC, -0.15)), rim: 0.004 });
    legs.push(L);
  }

  // ---- wings: frontal cards on shoulder pivots ---------------------------------------------------------------------------
  const wl = bh * 0.78, ww = bw * 0.34;
  const wingPiece = K.piece((c, ink) => {
    c.translate(0, wl + 0.02);
    c.fillStyle = ink(P2.shade(col, -0.04)); blob(c, [[0, 0], [ww * 0.55, -0.02], [ww * 0.62, -wl * 0.35], [ww * 0.3, -wl * 0.8], [0, -wl], [-ww * 0.3, -wl * 0.7], [-ww * 0.5, -wl * 0.3], [-ww * 0.42, -0.02]]);
    c.fillStyle = ink(deep); for (let k = 0; k < 3; k++) blob(c, [[-ww * 0.1 + k * ww * 0.12, -wl * (0.5 + k * 0.12)], [ww * 0.16 + k * ww * 0.1, -wl * (0.62 + k * 0.1)], [ww * 0.02 + k * ww * 0.08, -wl * (0.86 + k * 0.03)], [-ww * 0.16 + k * ww * 0.1, -wl * (0.72 + k * 0.06)]]);
    if (P.bar) { c.fillStyle = ink(P.bar); blob(c, [[-ww * 0.36, -wl * 0.36], [ww * 0.44, -wl * 0.3], [ww * 0.42, -wl * 0.42], [-ww * 0.34, -wl * 0.47]]); }
    c.translate(0, -wl - 0.02);
  }, ww * 1.4, wl + 0.06, `${g.name} wing`, { layer: { depth: 0.6 } });
  const wings = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * bw * 0.4, Y(yb + bh * 0.8), zf + T + GAP + 0.012, `${g.name} wing ${sd}`);
    K.card(wingPiece, { parent: p, y: -wl - 0.02, x: sd * ww * 0.06, ry: sd * rad(28), name: `${g.name} wing ${sd}`, back: fur(deep, 0.02) });
    return p;
  });

  // ---- the plume (the rooster) -------------------------------------------------------------------------------------------
  let plume = null;
  if (P.plume) {
    plume = pivot(tilt, 0, Y(yb + bh * 0.62), zf - len * 0.86, `${g.name} plume`);
    const pp = K.piece((c, ink) => {
      const F = [[INK.plumeC, -0.05, 0.62, -0.42], [INK.plumeA, 0.0, 0.7, -0.3], [INK.plumeB, 0.05, 0.6, -0.12], [INK.plumeA, 0.08, 0.46, 0.02], [P2.shade(INK.plumeB, 0.1), 0.1, 0.34, 0.1]];
      for (const [cc, x0, h, bend] of F) { c.fillStyle = ink(cc); ribbon(c, [[x0, 0], [x0 + bend * 0.4, h * 0.6], [x0 + bend, h], [x0 + bend * 1.2, h * 0.8]], 0.1, 0.05); }
    }, 1.1, 0.8, `${g.name} plume`, { layer: { depth: 0.6 } });
    K.card(pp, { parent: plume, x: -(T + GAP), ry: PROFILE, name: `${g.name} plume` });
  }

  // ---- the neck ------------------------------------------------------------------------------------------------------------
  const nb = pivot(tilt, 0, Y(yb + bh * (P.neck ? 0.78 : 0.74)), zf - (P.neck ? 0.1 : 0.12), `${g.name} neck`);
  let neckTop = 0;
  if (P.neck > 0) {
    const nw = hr * 0.95, nc = P.neckCol || P.headCol || col;
    K.card([[[-nw / 2, -0.04], [nw / 2, -0.04], [nw * 0.42, P.neck + 0.04], [-nw * 0.42, P.neck + 0.04]], fur(nc, 0.04)], { parent: nb, z: 0.02, name: `${g.name} neck`, back: fur(P2.shade(nc, -0.1), 0.02), rim: 0.006 });
    // the neck's profile: a wedge; a swan's curves back and up (its S shows from the side and three-quarters)
    const sNeck = () => { const L = P.neck, n = 14, fr = [], bk = [];
      for (let i = 0; i <= n; i++) { const u = i / n, x = -0.3 * L * Math.sin(Math.PI * u) * (1 - 0.25 * u) - 0.05 * L * u, w = nw * (1.3 - 0.5 * u), y = -0.04 + u * (L + 0.08);
        fr.push([x + w / 2, y]); bk.push([x - w / 2, y]); }
      return [...fr, ...bk.reverse(), [-nw * 1.2, -0.04]]; };
    const NS = P.kind === 'swan' ? sNeck() : [[0, -0.04], [0, P.neck + 0.04], [-nw * 0.55, P.neck + 0.04], [-nw * 0.7, P.neck * 0.5], [-nw * 0.9, -0.04]];
    const ns = K.card([NS, fur(P2.shade(nc, -0.04), 0.03)], { parent: nb, x: T + GAP, z: 0.02 - T / 2 - GAP, ry: PROFILE, name: `${g.name} neck side`, rim: 0.006 });
    slotted(++SLOT, ns, sideCard);
    neckTop = P.neck;
  }

  // ---- the head ------------------------------------------------------------------------------------------------------------
  const neck = pivot(nb, 0, neckTop, 0.0, `${g.name} head pivot`), head = pivot(neck, 0, 0, 0, `${g.name} head`);
  const ZF = hr * 0.5, hcol = P.headCol || col, hlit = P.headCol ? P2.shade(P.headCol, 0.1) : lit;
  const EX = hr * 0.42, EY = hr * 1.12, ER = hr * P.er * 1.0 / 0.17 * 0.17;
  const faceDefs = (o.faces || Object.keys(BIRD_FACES)).filter((n) => BIRD_FACES[n]);
  const eyeKinds = [...new Set(faceDefs.map((n) => BIRD_FACES[n][0]))], billKinds = [...new Set(faceDefs.flatMap((n) => [BIRD_FACES[n][1], BIRD_FACES[n][2]]))];
  const brow = P.headCol ? '#d9d2c6' : P2.shade(deep, -0.35);
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EY, r = ER;
    const hi = (rr, dx = -0.25, dy = 0.3) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx * r, y + dy * r, rr * r, rr * r); };
    const browAt = (lift, tiltK, w = 0.09) => line(c, ink, brow, r * w * 3, [[x - sx * r * 0.9, y + lift * r + tiltK * r * 0.4], [x + sx * r * 0.9, y + lift * r - tiltK * r * 0.4]], false);
    if (P.ring) { c.fillStyle = ink(INK.ring, 'print'); D2.ell(c, x, y, r * 1.35, r * 1.35); }
    if (kind === 'happy' || kind === 'soft') { line(c, ink, INK.eye, r * 0.42, [[x - r * 0.8, y - r * 0.2], [x, y + (kind === 'soft' ? 0.45 : 0.8) * r], [x + r * 0.8, y - r * 0.2]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, r * 0.38, [[x - r * 0.8, y + r * 0.1], [x, y - r * 0.45], [x + r * 0.8, y + r * 0.1]]); return; }
    if (kind === 'wide' || kind === 'fear') {
      c.fillStyle = ink(INK.white); D2.ell(c, x, y, r * 1.15, r * 1.25);
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x - sx * r * 0.1, y + (kind === 'fear' ? 0.2 : 0) * r, r * 0.55, r * 0.62); hi(0.2, -0.2, 0.35);
      browAt(kind === 'wide' ? 1.9 : 1.7, kind === 'wide' ? -0.3 : 1.3);
      return;
    }
    const big = kind === 'big' ? 1.25 : kind === 'sad' || kind === 'sorry' || kind === 'cry' ? 0.9 : 1;
    const dy = kind === 'sorry' ? -0.15 : 0;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y + dy * r, r * 0.86 * big, r * big);
    hi(kind === 'big' || kind === 'cry' ? 0.32 : 0.26); if (kind === 'big' || kind === 'cry') hi(0.15, 0.3, -0.3);
    if (kind === 'sad' || kind === 'cry' || kind === 'sorry') browAt(1.55, 1.3);
    if (kind === 'smug') { c.fillStyle = ink(hcol); D2.rect(c, x - r * 1.1, y + r * 0.15, r * 2.2, r * 1.2); line(c, ink, INK.eye, r * 0.3, [[x - r * 0.95, y + r * 0.2], [x + r * 0.95, y + r * 0.2]], false); browAt(1.25, -0.8); }
    if (kind === 'cry' && sx > 0) { c.fillStyle = ink(INK.tear, 'print'); blob(c, [[x + r * 0.2, y - r * 1.0], [x + r * 0.55, y - r * 1.9], [x + r * 0.2, y - r * 2.3], [x - r * 0.15, y - r * 1.9]]); }
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(hcol); blob(c, sym([[0, hr * 2.0], [hr * 0.62, hr * 1.86], [hr * 0.96, hr * 1.4], [hr * 1.0, hr * 0.9], [hr * 0.8, hr * 0.32], [hr * 0.4, hr * 0.02], [0, 0]]));
    c.fillStyle = ink(hlit); blob(c, sym([[0, hr * 1.92], [hr * 0.5, hr * 1.78], [hr * 0.66, hr * 1.5], [hr * 0.3, hr * 1.36], [0, hr * 1.34]]));
    if (P.cheek) { c.fillStyle = ink(P.cheek); blob(c, sym([[0, hr * 0.62], [hr * 0.5, hr * 0.84], [hr * 0.86, hr * 0.6], [hr * 0.64, hr * 0.12], [0, hr * 0.04]])); }
    if (P.blush) { c.fillStyle = ink(INK.blush, 'print'); D2.ell(c, -hr * 0.64, hr * 0.72, hr * 0.17, hr * 0.12); D2.ell(c, hr * 0.64, hr * 0.72, hr * 0.17, hr * 0.12); }
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
  }, hr * 2.2, hr * 2.1, `${g.name} face ${kind}`, { layer: { depth: 0.7 } });
  const face = K.faces(eyeKinds, facePiece, { parent: head, z: ZF, y: 0, name: `${g.name} face`, back: fur(P2.shade(hcol, -0.1), 0.03) });
  const skull = K.card([[[0, hr * 0.15], [0, hr * 1.85], [-hr * 0.6, hr * 2.0], [-hr * 1.2, hr * 1.7], [-hr * 1.4, hr * 1.1], [-hr * 1.15, hr * 0.4], [-hr * 0.5, hr * 0.05]], (Pp) => {
    fur(P2.shade(hcol, -0.03))(Pp);
    Pp.layer((c) => D2.ell(c, -hr * 0.42, hr * 1.12, hr * 0.12, hr * 0.14), INK.eye, { depth: 0.4 });
    if (P.cheek) Pp.layer((c) => blob(c, [[-hr * 0.2, hr * 0.3], [-hr * 0.9, hr * 0.5], [-hr * 0.8, hr * 0.9], [-hr * 0.3, hr * 0.8]]), P.cheek, { depth: 0.4 });
  }], { parent: head, x: -(T + GAP), z: ZF - T / 2 - GAP, ry: PROFILE, name: `${g.name} skull` });
  slotted(++SLOT, skull, ...Object.values(face.cards));

  // the bill: a plate on a stand-off (replacement cards), a fin behind it for the side view
  const bwid = hr * (P.bill === 'beak' ? 0.42 : P.bill === 'duck' ? 1.0 : 0.66), BY = hr * 0.58, BZ = ZF + hr * (P.bill === 'beak' ? 0.22 : 0.26);
  const DROP = { shut: 0, smile: 0, frown: 0, o: 0.25, open: 0.4, wide: 0.7 };
  const billLift = (bt) => (P.bill === 'beak' ? bt * (P.comb ? 1.3 : 0.5) : bt * 0.45);   // the drawing's lowest point above the card's base
  const billPiece = (name) => {
    const d = DROP[name] * bwid * 0.5, bt = bwid * (P.bill === 'beak' ? 0.8 : 0.42), lift = billLift(bt);
    return K.piece((c, ink) => {
      c.translate(0, d + lift + 0.02);
      if (P.bill === 'beak') {
        if (d > 0) { c.fillStyle = ink(INK.mouth); blob(c, [[-bwid * 0.4, 0], [bwid * 0.4, 0], [0, -d - bt * 0.3]]); c.fillStyle = ink(billD); blob(c, [[-bwid * 0.42, -d * 0.6], [bwid * 0.42, -d * 0.6], [0, -d - bt * 0.4]]); }
        c.fillStyle = ink(billC); blob(c, [[-bwid * 0.5, bt * 0.35], [bwid * 0.5, bt * 0.35], [bwid * 0.2, -bt * 0.15], [0, -bt * 0.45], [-bwid * 0.2, -bt * 0.15]]);
        if (P.comb) { c.fillStyle = ink(INK.comb); blob(c, [[-bwid * 0.2, -bt * 0.25 - d], [bwid * 0.2, -bt * 0.25 - d], [bwid * 0.26, -bt * 0.9 - d], [0, -bt * 1.2 - d], [-bwid * 0.26, -bt * 0.9 - d]]); }
      } else {
        if (d > 0) {
          c.fillStyle = ink(billD); blob(c, sym([[0, -d * 0.2], [bwid * 0.42, -d * 0.1], [bwid * 0.4, -d - bt * 0.2], [0, -d - bt * 0.32]]));
          c.fillStyle = ink(INK.mouth); blob(c, sym([[0, -d * 0.05], [bwid * 0.36, -d * 0.12], [bwid * 0.3, -d * 0.9], [0, -d * 1.0]]));
          c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, -d * 0.75, bwid * 0.16, d * 0.18);
        }
        c.fillStyle = ink(billC); blob(c, sym([[0, bt * 0.5], [bwid * 0.3, bt * 0.48], [bwid * 0.5, bt * 0.15], [bwid * 0.46, -bt * 0.25], [bwid * 0.2, -bt * 0.36], [0, -bt * 0.38]]));
        if (P.bill === 'swan') { c.fillStyle = ink(INK.knob); blob(c, sym([[0, bt * 0.62], [bwid * 0.22, bt * 0.55], [bwid * 0.2, bt * 0.25], [0, bt * 0.2]])); }
        c.fillStyle = ink(billD, 'print'); D2.ell(c, -bwid * 0.12, bt * 0.25, bwid * 0.035, bwid * 0.025); D2.ell(c, bwid * 0.12, bt * 0.25, bwid * 0.035, bwid * 0.025);   // nostrils
        if (d === 0) {
          const my = -bt * 0.12;
          if (name === 'smile') line(c, ink, billD, bwid * 0.05, [[-bwid * 0.4, my + bt * 0.12], [0, my - bt * 0.12], [bwid * 0.4, my + bt * 0.12]]);
          else if (name === 'frown') line(c, ink, billD, bwid * 0.05, [[-bwid * 0.4, my - bt * 0.14], [0, my + bt * 0.06], [bwid * 0.4, my - bt * 0.14]]);
          else line(c, ink, billD, bwid * 0.05, [[-bwid * 0.42, my], [bwid * 0.42, my]], false);
        }
      }
      c.translate(0, -d - lift - 0.02);
    }, bwid * 1.15, bt * 0.7 + lift + d + 0.06, `${g.name} bill ${name}`, { layer: { depth: 0.5 }, soft: 0.1 });
  };
  const bill = K.faces(billKinds, billPiece, { parent: head, z: BZ, y: BY, name: `${g.name} bill`, back: fur(billD, 0.02) });
  const BT = bwid * (P.bill === 'beak' ? 0.8 : 0.42);
  for (const n of billKinds) bill.cards[n].position.y = BY - 0.02 - DROP[n] * bwid * 0.5 - billLift(BT);
  const finL = BZ - ZF - T - GAP * 1.5;
  K.card([[[0, -hr * 0.1], [finL, -hr * 0.06], [finL, hr * 0.12], [0, hr * 0.16]], fur(billC, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, y: BY, ry: PROFILE, name: `${g.name} bill fin`, rim: 0.004 });

  // the comb, the down tuft, the shell cap: behind the face's top
  let cap = null;
  if (P.comb) {
    const cw = hr * 0.5 * P.comb;
    K.card(K.piece((c, ink) => { c.fillStyle = ink(INK.comb); blob(c, [[-cw, 0], [-cw * 0.9, cw * 0.7], [-cw * 0.45, cw * 0.55], [-cw * 0.2, cw * 1.05], [cw * 0.15, cw * 0.62], [cw * 0.45, cw * 1.0], [cw * 0.75, cw * 0.5], [cw, 0]]); }, cw * 2.2, cw * 1.2, `${g.name} comb`, { layer: { depth: 0.5 } }),
      { parent: head, x: T + GAP, y: hr * 1.7, z: ZF - T - GAP * 2, ry: PROFILE, name: `${g.name} comb` });
  }
  if (P.tuft) {
    K.card(K.piece((c, ink) => { c.fillStyle = ink(P.tuft); D2.ell(c, 0, 0.012, 0.07, 0.03); for (const [x, b] of [[-0.03, -0.06], [0, 0.0], [0.03, 0.07]]) ribbon(c, [[x, 0], [x + b * 0.5, 0.06], [x + b, 0.12]], 0.04, 0.014); }, 0.3, 0.16, `${g.name} tuft`, { layer: { depth: 0.4 } }),
      { parent: head, y: hr * 1.86, z: ZF - T - GAP * 2, name: `${g.name} tuft`, rim: 0.004 });
  }
  if (P.cap) {
    cap = pivot(head, 0, hr * 1.55, ZF - 0.04, `${g.name} shell cap`);
    K.card(K.piece((c, ink) => {
      c.fillStyle = ink(INK.ring); blob(c, [[-hr * 0.85, 0], [-hr * 0.7, hr * 0.5], [-hr * 0.3, hr * 0.8], [hr * 0.25, hr * 0.82], [hr * 0.7, hr * 0.5], [hr * 0.85, 0], [hr * 0.55, hr * 0.12], [hr * 0.3, -hr * 0.04], [0, hr * 0.14], [-hr * 0.3, -hr * 0.04], [-hr * 0.55, hr * 0.12]]);
      c.fillStyle = ink('#e3d9c4', 'print'); D2.ell(c, hr * 0.2, hr * 0.5, hr * 0.1, hr * 0.07); D2.ell(c, -hr * 0.3, hr * 0.36, hr * 0.06, hr * 0.05);
    }, hr * 1.9, hr * 0.95, `${g.name} cap`, { layer: { depth: 0.5 } }), { parent: cap, name: `${g.name} cap`, back: (Pp) => Pp.fill('#efe6d4') });
    cap.rotation.z = rad(-12);
  }

  const bird = {
    group: g, kind: P.kind, s, hop, tilt, neck, head, nb, wings, feet, legs, face, bill, plume, cap, expr: null, height: (yb + bh + neckTop + hr * 2) * s,
    /** The expression by name (BIRD_FACES); open = the bill on a loud syllable. Falls back to 'calm' / the first built. */
    setFace(name, open = false) {
      let f = BIRD_FACES[name]; if (!f || !face.cards[f[0]]) f = BIRD_FACES[faceDefs.includes('calm') ? 'calm' : faceDefs[0]];
      face.show(f[0]); const b = open ? f[2] : f[1]; bill.show(bill.cards[b] ? b : billKinds[0]); bird.expr = name;
    },
    /**
     * Pose: y (units up, unscaled model units), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ down) /
     * headRoll (deg), neckPitch (deg forward), wingL / wingR: [spread deg (out and up), fwd deg (swung forward)],
     * plume (deg), swim (true: no feet, no legs), step (-1..1), tuck 0..1, shake [dx, dz].
     */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      nb.rotation.x = rad(p.neckPitch ?? 0);
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6 - nb.rotation.x * 0.8, 0, rad(p.headRoll ?? 0));
      const wing = (i, a = [0, 0]) => { const sd = i ? 1 : -1; wings[i].rotation.set(0, -sd * rad(a[1] ?? 0), sd * rad(Math.max(-4, a[0] ?? 0)), 'YXZ'); };
      wing(0, p.wingL); wing(1, p.wingR);
      if (plume) plume.rotation.x = rad(p.plume ?? 0);
      const sw = !!p.swim;
      for (let i = 0; i < 2; i++) { feet[i].visible = !sw; feet[i].position.z = zf - 0.08 + (i ? 1 : -1) * 0.07 * (p.step ?? 0); feet[i].position.y = 0.02 + (p.tuck ?? 0) * 0.06; }
      for (const L of legs) L.visible = !sw;
    },
    /** World position of a point in the head's frame (x across, y up from the head's base, z out of the face). */
    headPoint(x = 0, y = hr * 1.1, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  bird.setFace(faceDefs.includes('calm') ? 'calm' : faceDefs[0]); bird.pose({});
  return bird;
}
