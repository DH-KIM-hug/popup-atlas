// cast / frog: a frog or a toad as a small folded paper MODEL, built from a spec on the shared cast library's
// primitives (../../cast/paper.js; README section 9). It is not a biped: it sits squat and it hops.
//   the body   two folded sheets, split at the mouth: the TRUNK (belly, flanks; its top cap is the floor of the mouth,
//              with a tongue) and the HEAD (the top of the dome; its bottom cap is the roof of the mouth), hinged at
//              the back of the mouth line. The mouth is that seam: it runs round the front and the sides, and it
//              opens with the voice by the head tipping back on its hinge (a real paper mouth)
//   the eyes   two domes glued on the head, turned outward so they read from the front round to the profile; the
//              eyeball is a replacement card on each dome's front (round | arc | wide | shut)
//   the legs   hind legs of three parts pinned side by side like a folding rule (thigh, shin, webbed foot), so they
//              fold flat beside the body and straighten in a hop without cutting through each other; fore legs of
//              one part and a small webbed hand, on the body
//   the print  skin, a light belly round the front, darker spots on the back and flanks, cheeks, nostrils, lips
// Paper only: every volume one folded sheet, the feet folded fans; it moves by turning about pins and creases.
import * as THREE from 'three';
import { paperKit, pivot, facet, rad, clamp, lerp, smooth, D2, shade, mix, line } from '../../cast/paper.js';
import { figureApi } from '../../cast/person.js';

/** Expressions: the eye card, the mouth (0 shut .. 1 wide) at rest and on a loud syllable. */
export const FROG_FACES = {
  happy:     { eyes: 'round', jaw: 0.0,  talk: 0.8 },
  joy:       { eyes: 'arc',   jaw: 0.1,  talk: 1.0 },
  surprised: { eyes: 'wide',  jaw: 0.45, talk: 0.8 },
  sleep:     { eyes: 'shut',  jaw: 0.0,  talk: 0.3 },
};

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

/** A webbed foot as ONE folded sheet: three toes fanned from the ankle, the outer two creased down by `droop` (deg).
 *  In the ankle pivot's frame the foot runs along -y and its upper side faces +z (as a limb hangs). */
function fanFacets(L, W, root, droop) {
  const P = (u, v) => V(v, -u, 0), r2 = root * 0.36;
  const A0 = P(0, -root), A1 = P(0, root), a0 = P(0, -r2), a1 = P(0, r2), n1 = P(L * 0.72, -W * 0.34), n2 = P(L * 0.72, W * 0.34), tip = P(L, 0);
  const fold = (pts, a, b, sign) => { const ax = b.clone().sub(a).normalize(); return pts.map((p) => p.clone().sub(a).applyAxisAngle(ax, sign * rad(droop)).add(a)); };
  const [R0, R1, R2] = fold([A0, P(L * 0.8, -W), P(L * 0.94, -W * 0.72)], a0, n1, -1), [L0, L1, L2] = fold([A1, P(L * 0.8, W), P(L * 0.94, W * 0.72)], a1, n2, 1);
  return [
    facet([a0, n1, tip, n2, a1], { cut: [false, true, true, false, true], toe: 0 }),
    facet([R0, R1, R2, n1, a0], { cut: [true, true, true, false, true], toe: -1 }),
    facet([a1, n2, L2, L1, L0], { cut: [false, true, true, true, true], toe: 1 }),
  ];
}

/**
 * buildFrog(H, spec) -> a figure (../../cast/person.js figureApi). spec, in the model's own units (2 tall to the top of
 * the eyes; `height` is that height on stage, so one model unit is height / 2 on stage):
 *   name, height, seed, ppu (print px per model unit, default 200), card (the card's thickness, default 0.045)
 *   skin, skinDeep (the spots), skinLit (feet and hands), belly, cheek, lip (the mouth line), mouth (inside), tongue
 *   body  { w, d (half width, half depth at the widest), top (the head's top without the eyes), mouth (the height of the
 *           mouth line: the body is split there) }
 *   eye   { x, y, z (where a dome stands), r (the dome's half width), h (its height), out (deg each dome is turned
 *           outward), white, iris }
 *   spots number of spots a facet (0 = none; default 2)      nostrils: false for none
 *   legs  { thigh, shin, foot (lengths), w (half thickness), haunch (the thigh's half depth), toes (the foot's half
 *           width), splay (deg the folded leg points outward) }       hind legs
 *   arms  { len, w, hand (its length), toes, turn (deg the hands turn in) }                              fore legs
 *   jaw   { open (deg, wide open) }      sit (deg the chest is lifted at rest, default 6)
 *   faces [the names from FROG_FACES the tale uses]      looks { name: { eyes, jaw, talk } } the tale's own, over FROG_FACES
 * pose(p) (all optional; angles in deg, lengths in stage units):
 *   leap k (0..1 through one hop: the hind legs straighten at take-off, trail, fold again before landing; the body
 *   tips up, then down; the fore legs reach for the landing. The HEIGHT is the staging's: lift the group)
 *   crouch (0..1: the chest comes down and the legs fold tighter: the squash before a hop)
 *   lean (+ = nose down), twist, sway (the body on its hips)   y, dx, dz (the whole figure, in its own frame)
 *   jaw (0..1, over the face's)   legsOut (0..1: the hind legs held straight out behind, e.g. swimming)
 * setFace(name, open, level): the eyes by name; the mouth opens between the look's `jaw` and `talk` by the level.
 */
export function buildFrog(H, spec) {
  const S = spec, name = S.name || 'frog', K = paperKit(H, { T: S.card ?? 0.045, ppu: S.ppu ?? 200, seed: S.seed ?? 7000 }), T = K.T;
  const skin = S.skin || '#9cc24e', deep = S.skinDeep || shade(skin, -0.24), lit = S.skinLit || mix(skin, '#f6f2b4', 0.32), belly = S.belly || '#f1e6b8', cheek = S.cheek || '#f2a3a0';
  const lipC = S.lip || shade(skin, -0.52), mouthC = S.mouth || '#8a2a26', tongueC = S.tongue || '#f08f88';
  const B = { w: 0.92, d: 0.84, top: 1.5, mouth: 0.92, ...(S.body || {}) }, w = B.w, d = B.d, mY = B.mouth, hH = B.top - mY;
  const E = { x: 0.47 * w, y: mY + 0.62 * hH, z: 0.2 * d, r: 0.33, h: 0.7, out: 26, white: '#fbf3da', iris: '#5a3a22', ...(S.eye || {}) };
  const Lg = { thigh: 0.72, shin: 0.7, foot: 0.6, w: 0.08, haunch: 0.2, toes: 0.3, splay: 13, ...(S.legs || {}) };
  const A = { len: 0.6, w: 0.07, hand: 0.32, toes: 0.18, turn: 24, ...(S.arms || {}) };
  const J = { open: 24, ...(S.jaw || {}) }, sit = S.sit ?? 6, GAP = 0.035;
  const hipY = 0.46 * mY + 0.02, hipZ = -0.5 * d, mw = 0.89 * w, md = 0.88 * d, mc = 0.37 * w;      // the mouth ring

  // ---- the skeleton --------------------------------------------------------------------------------------------------------
  const g = new THREE.Group(); g.name = name; g.scale.setScalar(S.height / 2);
  const hop = pivot(g, 0, 0, 0, `${name} hop`), bd = pivot(hop, 0, hipY, hipZ, `${name} body`);
  const head = pivot(bd, 0, mY - hipY, -md - hipZ, `${name} head`);                                   // the hinge: the back of the mouth line
  const side = (i) => (i ? 1 : -1), nm = (i) => (i ? 'R' : 'L');
  const hipX = w + GAP + Lg.w;
  const legs = [0, 1].map((i) => pivot(pivot(hop, side(i) * hipX, hipY, hipZ, `${name} hip ${nm(i)}`), 0, 0, 0, `${name} leg ${nm(i)}`));
  const knees = legs.map((l, i) => pivot(l, side(i) * (2 * Lg.w + GAP), -Lg.thigh, 0, `${name} knee ${nm(i)}`));
  const feet = knees.map((k, i) => pivot(pivot(k, 0, -Lg.shin, 0, `${name} ankle ${nm(i)}`), 0, 0, 0, `${name} foot ${nm(i)}`));
  const shY = 0.7 * mY, shR = 0.985 * w, shC = 0.4 * w, off = A.w + GAP;                              // the shoulders: just outside the trunk's front corners
  const arms = [0, 1].map((i) => pivot(pivot(bd, side(i) * (shR - shC / 2 + off * 0.707), shY - hipY, 0.985 * d - shC / 2 + off * 0.707 - hipZ, `${name} shoulder ${nm(i)}`), 0, 0, 0, `${name} arm ${nm(i)}`));
  const hands = arms.map((a, i) => pivot(pivot(a, 0, -A.len, 0, `${name} wrist ${nm(i)}`), 0, 0, 0, `${name} hand ${nm(i)}`));

  // ---- the body: trunk and head, split at the mouth -------------------------------------------------------------------------
  const spots = (P, Sx, sides, base, n = S.spots ?? 2) => { if (n) Sx.layer(P, deep, (c, f) => {
    if (!sides.includes(f.side) || f.poly.length < 4) return; const r = rnd(base + sides.indexOf(f.side) * 131 + f.i * 17), m = f.kind === 'cap' ? n + 1 : Math.max(1, Math.round(n * (0.5 + r())));
    for (let k = 0; k < m; k++) { const rr = 0.045 + 0.05 * r(), x = (r() * 1.3 - 0.65) * (f.kind === 'cap' ? 0.25 * w : f.hw), y = f.kind === 'cap' ? (r() - 0.5) * 0.3 * d : (0.22 + 0.56 * r()) * f.L; D2.ell(c, x, y, rr, rr * (0.8 + 0.3 * r())); }
  }, { lip: 0.4, shadow: 0.4 }); };
  const hwAt = (f, ly) => lerp(f.h0 ?? f.hw, f.h1 ?? f.hw, clamp(f.L ? ly / f.L : 0));
  const bTop = mY - 0.15, bLow = 0.1;                                                                 // the belly: from the ground to under the mouth
  const trunk = K.tube(`${name} trunk`, [[0.03, 0.8 * w, 0.8 * d, 0.33 * w], [0.39 * mY, w, d, 0.41 * w], [0.72 * mY, 0.985 * w, 0.985 * d, 0.4 * w], [mY, mw, md, mc]],
    { parent: bd, lift: hipY, z: -hipZ, capTop: true, capBottom: true, tint: skin, paint: (P, Sx) => {
      Sx.fill(P, (f) => (f.side === 'top' ? mouthC : f.side === 'bottom' ? belly : skin));
      Sx.print(P, (c, f) => { if (f.side !== 'top') return; c.fillStyle = tongueC; D2.ell(c, 0, -0.14 * md, 0.5 * mw, 0.62 * md); c.strokeStyle = shade(tongueC, -0.18); c.lineWidth = 0.014; c.beginPath(); c.moveTo(0, -0.62 * md); c.lineTo(0, 0.1 * md); c.stroke(); });      // the tongue on the floor of the mouth (the cap's y runs to the back)
      Sx.layer(P, belly, (c, f) => {                                                                  // the belly: the whole front, and round onto the front corners
        if (f.kind === 'cap' || !['f', 'fl', 'fr'].includes(f.side)) return; const yb = f.Y(Math.max(f.y0 - 0.2, -1)), yt = f.Y(Math.min(bTop, f.y1 + 0.2));
        if (f.side === 'f') { if (yt <= yb) return; c.beginPath(); c.moveTo(-9, yb); c.lineTo(9, yb); c.lineTo(9, yt); c.lineTo(-9, yt); c.closePath(); c.fill(); return; }
        const s = f.side === 'fr' ? -1 : 1, pts = [], edge = [];                                    // s: the facet's end that meets the front
        for (let q = 0; q <= 12; q++) { const yy = lerp(f.y0 - 0.05, Math.min(bTop, f.y1 + 0.05), q / 12), ly = f.Y(yy), hw = hwAt(f, ly), k = 0.86 * Math.sqrt(Math.max(0, 1 - ((yy - bLow) / (bTop - bLow)) ** 2));
          if (yy > bTop) break; pts.push([s * (hw + 0.2), ly]); edge.push([s * hw - s * 2 * hw * (yy < bLow ? 0.86 : k), ly]); }
        if (pts.length < 2) return; c.beginPath(); pts.forEach(([x, y], q) => (q ? c.lineTo(x, y) : c.moveTo(x, y))); edge.reverse().forEach(([x, y]) => c.lineTo(x, y)); c.closePath(); c.fill();
      }, { lip: 0.6 });
      spots(P, Sx, ['b', 'bl', 'br', 'l', 'r'], (S.seed ?? 7000) + 5);
      Sx.print(P, (c, f) => { if (f.kind === 'cap' || f.i !== 2 || !['f', 'fl', 'fr', 'l', 'r'].includes(f.side)) return; c.fillStyle = lipC; const x0 = f.side === 'r' ? -9 : f.side === 'l' ? -0.1 * f.hw : -9, x1 = f.side === 'r' ? 0.1 * f.hw : 9; c.fillRect(x0, f.L - 0.022, x1 - x0, 0.06); });      // the lower lip
    } });
  const headSheet = K.tube(`${name} head`, [[mY, mw, md, mc], [mY + 0.48 * hH, 0.8 * w, 0.78 * d, 0.34 * w], [mY + 0.86 * hH, 0.56 * w, 0.55 * d, 0.24 * w, 0, -0.03], [B.top, 0.3 * w, 0.28 * d, 0.12 * w, 0, -0.06]],
    { parent: head, lift: mY, z: md, capTop: true, capBottom: true, tint: skin, paint: (P, Sx) => {
      Sx.fill(P, (f) => (f.side === 'bottom' ? mouthC : skin));
      spots(P, Sx, ['b', 'bl', 'br', 'l', 'r', 'top'], (S.seed ?? 7000) + 77);
      Sx.print(P, (c, f) => {
        if (f.kind === 'cap' || f.i !== 0) return;
        if (['f', 'fl', 'fr', 'l', 'r'].includes(f.side)) { c.fillStyle = lipC; const x0 = f.side === 'r' ? -9 : f.side === 'l' ? -0.1 * f.hw : -9, x1 = f.side === 'r' ? 0.1 * f.hw : 9; c.fillRect(x0, -0.04, x1 - x0, 0.062); }      // the upper lip: the mouth line
        if (f.side === 'r' || f.side === 'l') { const s = f.side === 'r' ? 1 : -1; c.strokeStyle = lipC; c.lineWidth = 0.022; c.lineCap = 'round'; c.beginPath(); c.moveTo(s * 0.1 * f.hw, 0.011); c.quadraticCurveTo(s * 0.26 * f.hw, 0.02, s * 0.32 * f.hw, 0.1); c.stroke(); }      // the smile's corners curl up
        if (f.side === 'fr' || f.side === 'fl') { const s = f.side === 'fr' ? 1 : -1; c.fillStyle = cheek; D2.ell(c, s * 0.25 * f.hw, 0.15, 0.115, 0.085); }
        if (f.side === 'f' && S.nostrils !== false) { c.fillStyle = shade(skin, -0.42); for (const sx of [-1, 1]) D2.ell(c, sx * 0.075, 0.5 * f.L, 0.02, 0.026); }
      });
    } });

  // ---- the eyes: a dome each, turned outward; the eyeball a replacement card on its front -----------------------------------
  const LOOKS = { ...FROG_FACES, ...(S.looks || {}) }, names = S.faces || ['happy'];
  const kinds = [...new Set(names.map((n) => { if (!LOOKS[n]) throw new Error(`cast: ${name} has no look "${n}" (FROG_FACES, or the spec's looks)`); return LOOKS[n].eyes; }))];
  const er = E.r * 0.8, eyePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(E.white); D2.ell(c, 0, er, er, er);
    if (kind === 'arc') line(c, ink, E.iris, er * 0.24, [[-er * 0.6, er * 0.8], [0, er * 1.36], [er * 0.6, er * 0.8]]);
    else if (kind === 'shut') line(c, ink, E.iris, er * 0.2, [[-er * 0.6, er * 1.06], [0, er * 0.78], [er * 0.6, er * 1.06]]);
    else { const k = kind === 'wide' ? 0.42 : 0.58; c.fillStyle = ink(E.iris, 'print'); D2.ell(c, 0, er * 0.96, er * k, er * k * 1.1); c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, 0, er * 0.96, er * k * 0.62, er * k * 0.7);
      c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, -er * 0.2, er * 1.22, er * 0.15, er * 0.15); D2.ell(c, er * 0.2, er * 0.76, er * 0.07, er * 0.07); }
  }, 2 * er + 0.1, 2 * er + 0.06, `${name} eye ${kind}`, { layer: { depth: 0.16 }, soft: 0.06 });
  const pieces = Object.fromEntries(kinds.map((k) => [k, eyePiece(k)])), eyeCards = [], domes = [];
  for (const i of [1, 0]) {
    const p = pivot(head, side(i) * E.x, E.y - mY, E.z + md, `${name} eye ${nm(i)}`); p.rotation.y = side(i) * rad(E.out);
    const r = E.r, h = E.h, dome = K.tube(`${name} eye ${nm(i)}`, [[0, 0.9 * r, 0.8 * r, 0.34 * r, 0, 0, 0.16 * r], [0.48 * h, r, 0.86 * r, 0.36 * r, 0, 0, 0.16 * r], [0.8 * h, 0.82 * r, 0.7 * r, 0.3 * r, 0, -0.02, 0.14 * r], [h, 0.4 * r, 0.34 * r, 0.15 * r, 0, -0.06]],
      { parent: p, capTop: true, tint: skin, materials: domes[0] ? domes[0].material : null, paint: (P, Sx) => { Sx.fill(P, skin); spots(P, Sx, ['b', 'bl', 'br', 'top'], (S.seed ?? 7000) + 211, 1); } });
    domes.push(dome);
    const seat = K.seat(dome, (f) => f.side === 'f' && f.i === 0), set = {};
    for (const k of kinds) { const first = eyeCards[0]?.[k]; set[k] = K.card(pieces[k], { parent: seat, y: 0.03 * h, z: T / 2 + 0.003, thick: T * 0.5, name: `${name} eyeball ${nm(i)} (${k})`, back: false, tint: E.white, rim: 0.004, materials: first ? first.material : null }); set[k].visible = false;
      if (first) for (const mat of [].concat(set[k].material)) if (mat.normalScale) mat.normalScale.multiplyScalar(1 / 0.6); }      // (K.card quiets a shared print's tooth again: undo it)
    eyeCards.push(set);
  }
  K.glue(K.slot(), trunk, headSheet, ...domes);       // the hinge at the back of the mouth, the domes glued on the head: real joints
  let eyesNow = null; const showEyes = (kind) => { if (kind === eyesNow) return; for (const set of eyeCards) { if (eyesNow) set[eyesNow].visible = false; set[kind].visible = true; } eyesNow = kind; };

  // ---- the hind legs: thigh, shin, webbed foot, pinned side by side ---------------------------------------------------------
  const limb = (P, Sx, n) => { Sx.fill(P, skin); spots(P, Sx, ['f', 'b', 'l', 'r'], (S.seed ?? 7000) + 300, n); };
  const footPaint = (P, Sx) => { Sx.fill(P, lit); Sx.print(P, (c, f) => { c.fillStyle = shade(lit, -0.16); const q = f.poly, tipY = Math.min(...q.map((v) => v[1])); void tipY; }); };
  const out = { thigh: [], shin: [], foot: [], arm: [], hand: [] }, hw = Lg.w, hd = Lg.haunch;
  legs.forEach((leg, i) => {
    out.thigh.push(K.tube(`${name} thigh ${nm(i)}`, [[-Lg.thigh - 0.07, hw * 0.8, hd * 0.5, hw * 0.4], [-Lg.thigh * 0.62, hw, hd, hw * 0.5], [-Lg.thigh * 0.16, hw, hd * 0.86, hw * 0.5], [0.08, hw * 0.8, hd * 0.5, hw * 0.4]],
      { parent: leg, capTop: true, capBottom: true, tint: skin, materials: i ? out.thigh[0].material : null, paint: (P, Sx) => limb(P, Sx, 2) }));
    out.shin.push(K.tube(`${name} shin ${nm(i)}`, [[-Lg.shin - 0.03, hw * 0.62, hd * 0.34, hw * 0.3], [-Lg.shin * 0.5, hw * 0.82, hd * 0.52, hw * 0.4], [0, hw * 0.78, hd * 0.44, hw * 0.38], [0.07, hw * 0.6, hd * 0.3, hw * 0.3]],
      { parent: knees[i], capTop: true, capBottom: true, tint: skin, materials: i ? out.shin[0].material : null, paint: (P, Sx) => limb(P, Sx, 0) }));
    out.foot.push(K.sheet(`${name} foot ${nm(i)}`, fanFacets(Lg.foot, Lg.toes, hw * 0.9, 12), { parent: feet[i], tint: lit, inside: shade(lit, -0.2), materials: i ? out.foot[0].material : null, paint: footPaint }));
    K.glue(K.slot(), out.shin[i], out.foot[i]);       // the ankle's pin
  });
  // ---- the fore legs: one part and a small webbed hand, on the body ---------------------------------------------------------
  arms.forEach((arm, i) => {
    out.arm.push(K.tube(`${name} arm ${nm(i)}`, [[-A.len - 0.02, A.w * 0.66, A.w * 0.66, A.w * 0.3], [-A.len * 0.55, A.w, A.w, A.w * 0.42], [0, A.w, A.w, A.w * 0.42], [0.06, A.w * 0.66, A.w * 0.66, A.w * 0.3]],
      { parent: arm, capTop: true, capBottom: true, tint: skin, materials: i ? out.arm[0].material : null, paint: (P, Sx) => Sx.fill(P, skin) }));
    out.hand.push(K.sheet(`${name} hand ${nm(i)}`, fanFacets(A.hand, A.toes, A.w * 0.8, 12), { parent: hands[i], tint: lit, inside: shade(lit, -0.2), materials: i ? out.hand[0].material : null, paint: footPaint }));
    K.glue(K.slot(), out.arm[i], out.hand[i]);        // the wrist's pin
  });

  // ---- how it moves ---------------------------------------------------------------------------------------------------------
  const REST = { a: 97, k: 152, f: 136 }, OUT = { a: -62, k: 12, f: 8 }, jawMax = rad(J.open);
  let jawFace = 0;
  function pose(p = {}) {
    const sc = g.scale.x, k = p.leap ?? 0, air = k > 0 && k < 1, cr = clamp(p.crouch ?? 0);
    const ext = Math.max(clamp(p.legsOut ?? 0), air ? smooth(k / 0.16) * (1 - smooth((k - 0.52) / 0.3)) : 0);          // the hind legs straighten at take-off and fold again before landing
    const up = air ? smooth(k / 0.14) * (1 - smooth((k - 0.3) / 0.36)) : 0, dn = air ? smooth((k - 0.56) / 0.24) * (1 - smooth((k - 0.88) / 0.12)) : 0;
    const reach = air ? smooth((k - 0.42) / 0.3) * (1 - smooth((k - 0.9) / 0.1)) : 0, tuck = air ? smooth(k / 0.14) * (1 - smooth((k - 0.4) / 0.2)) : 0;
    const lift = sit * (1 - cr), lean = -lift + (p.lean ?? 0) - 24 * up + 13 * dn + 5 * cr;
    hop.position.set((p.dx ?? 0) / sc, (p.y ?? 0) / sc, (p.dz ?? 0) / sc);
    bd.position.set(0, hipY + 0.012 * lift - 0.03 * cr, hipZ); bd.rotation.set(rad(lean), rad(p.twist ?? 0), rad(p.sway ?? 0), 'YXZ');
    for (let i = 0; i < 2; i++) {
      const a = lerp(REST.a + 3 * cr, OUT.a - 0.6 * lean, ext), kn = lerp(REST.k + 4 * cr, OUT.k, ext), ft = lerp(REST.f, OUT.f, ext);
      legs[i].parent.position.y = bd.position.y; legs[i].parent.rotation.y = side(i) * rad(Lg.splay * (1 - 0.6 * ext));
      legs[i].rotation.x = -rad(a); knees[i].rotation.x = rad(kn); feet[i].parent.rotation.y = side(i) * rad(8 * (1 - ext)); feet[i].rotation.x = -rad(ft);
      // the fore legs stand on the ground under the lifted chest; in a hop they tuck back, then reach for the landing
      const sw = 14 - lean * 0.9 - 44 * tuck + 62 * reach, wr = 70 + lean * 0.9 - 30 * tuck - 40 * reach;
      arms[i].parent.rotation.set(0, -side(i) * rad(A.turn * 0.4), side(i) * rad(9), 'YXZ'); arms[i].rotation.x = -rad(sw);
      hands[i].parent.rotation.y = -side(i) * rad(A.turn * 0.6); hands[i].rotation.x = -rad(wr);
    }
    if (p.jaw != null) head.rotation.x = -jawMax * clamp(p.jaw); else head.rotation.x = -jawMax * jawFace;
    return { lean, sway: p.sway ?? 0, twist: p.twist ?? 0, q: 0, env: 0, run: false };
  }
  const R = { group: g, hop, body: bd, head, hands: [], hipY, pose, legs, knees, feet, arms };
  // the face for the lens, in the head's own frame (its origin is the mouth's hinge): between the eyes, the eyes, the mouth
  const fz = md + 0.76 * d;
  return figureApi({ K, R, S, name, worn: {}, extras: { domes, trunk, headSheet }, face: null, names,
    points: [[0, 0.5 * hH, fz], [-E.x, E.y - mY + 0.4 * E.h, E.z + md + 0.8 * E.r], [E.x, E.y - mY + 0.4 * E.h, E.z + md + 0.8 * E.r], [0, 0.02, md + 0.86 * d]],
    onFace(n, open, level) { const f = LOOKS[n]; showEyes(f.eyes); jawFace = open ? lerp(f.jaw, f.talk, 0.5 + 0.5 * level) : f.jaw; head.rotation.x = -jawMax * jawFace; } });
}
