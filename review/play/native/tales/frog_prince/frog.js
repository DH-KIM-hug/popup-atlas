// 개구리 왕자 / the frog: a paper model built in code. 톡톡 동화극장's frog (who he is, never its art): small and plump,
// pine green, two BIG round eyes sitting on top of the head, a wide thin smile, a pale yellow-green belly, short limbs
// with paddle feet; no crown, no clothes.
// Construction (papercraft mechanisms.md section 12), about 0.9 units tall sitting (the princess's head is 0.92 wide):
//   body   a frontal card (the belly) with its profile card right behind it (a T)
//   head   on a pivot: a frontal FACE card (eyes on top, the mouth; one replacement card per expression, closed and
//          open), the skull's profile behind it (a T), slotted
//   legs   the back legs are profile cards at the sides, replaced between folded (sitting) and stretched (a hop);
//          the front legs are small frontal cards on shoulder pivots
// buildFrog(H, { color, belly, scale }) -> { group, setFace, pose, ... }; the model faces +z.
import { frogCups } from '../../cast/critters.js';
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const FROG_FACES = {
  calm:  { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  happy: { eyes: 'arc',   mouth: 'grin',  talk: 'wide' },
  wow:   { eyes: 'big',   mouth: 'o',     talk: 'oh' },
  sad:   { eyes: 'droop', mouth: 'frown', talk: 'open' },
  blink: { eyes: 'shut',  mouth: 'smile', talk: 'open' },
};

export function buildFrog(H, { color = INK.frog, lit = INK.frogLit, deep = INK.frogDeep, dark = INK.frogDark, belly = INK.belly } = {}) {
  const K = actorKit(H, { T: 0.025, ppu: 260, edge: 0.01, edgeColor: 'auto', depth: 0.3, shade: '#20341f' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = 'frog';
  const hop = pivot(g, 0, 0, 0, 'frog hop'), tilt = pivot(hop, 0, 0.04, -0.05, 'frog tilt');
  const Y = (y) => y - 0.04;
  const skinP = (col, k = 0.06) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.marks('dot', { color: P2.shade(col, -0.25), alpha: 0.35, size: 0.04, density: 0.18 }); P.innerShade('#1c2e1a', { alpha: 0.22, blurPx: 7 }); };

  // ---- the body: the belly card and its profile behind it ----------------------------------------------------------------
  const ZB = 0.12;
  const bodyPiece = K.piece((c, ink) => {
    c.fillStyle = ink(color); blob(c, sym([[0, 0.44], [0.24, 0.42], [0.36, 0.3], [0.37, 0.12], [0.26, 0.0], [0, 0.0]]));
    c.fillStyle = ink(belly); blob(c, sym([[0, 0.36], [0.16, 0.33], [0.23, 0.2], [0.18, 0.05], [0, 0.03]]));
    c.fillStyle = ink(P2.shade(belly, -0.12), 'print'); for (const y of [0.12, 0.19, 0.26]) line(c, ink, P2.shade(belly, -0.14), 0.01, [[-0.1, y], [0, y - 0.015], [0.1, y]]);
  }, 0.84, 0.5, 'frog body', { layer: { depth: 0.8 } });
  K.card(bodyPiece, { parent: tilt, y: Y(0.0), z: ZB, name: 'frog body', back: skinP(deep) });
  const bodySide = K.card([[[0, 0.0], [0, 0.3], [-0.16, 0.33], [-0.36, 0.33], [-0.52, 0.24], [-0.58, 0.1], [-0.5, 0.0]], (P) => {
    skinP(P2.shade(color, -0.04))(P);
    P.layer((c) => D2.ell(c, -0.2, 0.3, 0.1, 0.06), dark, { depth: 0.5 });
    P.layer((c) => D2.ell(c, -0.42, 0.26, 0.06, 0.04), dark, { depth: 0.5 });
  }], { parent: tilt, y: Y(0.0), z: ZB - T / 2 - GAP, ry: PROFILE, name: 'frog body side' });

  // ---- the back legs: folded (sitting) or stretched (a hop), one replacement card a side ------------------------------
  const legPiece = (kind) => K.piece((c, ink) => {
    if (kind === 'sit') {
      c.fillStyle = ink(color); D2.ell(c, -0.12, 0.17, 0.22, 0.16, 0.25);                       // the thigh, folded up
      c.fillStyle = ink(deep); blob(c, [[-0.26, 0.0], [0.32, 0.0], [0.33, 0.05], [0.24, 0.06], [0.2, 0.09], [0.1, 0.1], [-0.2, 0.08]]);   // the long foot along the page
      c.fillStyle = ink(lit, 'print'); D2.ell(c, -0.15, 0.22, 0.1, 0.06, 0.25);
    } else {
      c.fillStyle = ink(color); ribbon2(c, [[0, 0.22], [-0.3, 0.12], [-0.58, 0.04]], 0.22, 0.1);
      c.fillStyle = ink(deep); blob(c, [[-0.56, 0.07], [-0.72, 0.1], [-0.82, 0.06], [-0.78, 0.0], [-0.6, 0.0]]);
    }
  }, 1.8, 0.5, `frog leg ${kind}`, { layer: { depth: 0.7 } });
  const legs = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * 0.4, Y(0.0), 0.02, `frog leg ${sd}`);
    const f = K.faces(['sit', 'kick'], legPiece, { parent: p, ry: PROFILE, name: `frog leg ${sd}`, back: 'mirror' });   // printed on both faces: the outer side shows the leg too
    return { p, f };
  });
  // ---- the front legs: short, paddle hands on the page -----------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.fillStyle = ink(color); D2.rect(c, -0.045, 0.04, 0.09, 0.26, 0.04);
    c.fillStyle = ink(deep); for (const a of [-0.5, 0, 0.5]) D2.ell(c, Math.sin(a) * 0.07, 0.03 + Math.cos(a) * 0.015, 0.035, 0.03);
  }, 0.24, 0.32, 'frog arm', { layer: { depth: 0.6 }, soft: 0.12 });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.17, Y(0.3), ZB + T + GAP + 0.02, `frog arm ${sd}`); K.card(armPiece, { parent: p, y: -0.3, ry: sd * rad(20), name: `frog arm ${sd}`, back: skinP(deep) }); return p; });

  // ---- the head --------------------------------------------------------------------------------------------------------------
  const head = pivot(tilt, 0, Y(0.36), 0.02, 'frog head');
  const ZF = 0.17, EX = 0.2, EY = 0.42;
  // Fold the two raised eye cups separately so the notch between them stays open.
  frogCups(H, head, 1, EX, EY, ZF, 0.15, color);
  const facePiece = (name) => {
    const [ex, open] = name.split(':'), F = FROG_FACES[ex], m = open ? F.talk : F.mouth;
    return K.piece((c, ink) => {
      c.fillStyle = ink(color); D2.ell(c, 0, 0.2, 0.42, 0.22);                                   // the wide head
      c.fillStyle = ink(color); D2.ell(c, -EX, EY, 0.15, 0.14); D2.ell(c, EX, EY, 0.15, 0.14);     // the eye bumps on top
      c.fillStyle = ink(lit); D2.ell(c, 0, 0.27, 0.26, 0.09);
      for (const sx of [-1, 1]) {
        const x = sx * EX, y = EY;
        if (F.eyes === 'shut') { c.fillStyle = ink(deep); D2.ell(c, x, y, 0.105, 0.1); line(c, ink, INK.eye, 0.02, [[x - 0.07, y - 0.005], [x, y - 0.035], [x + 0.07, y - 0.005]]); continue; }
        if (F.eyes === 'arc') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.105, 0.1); line(c, ink, INK.eye, 0.024, [[x - 0.06, y - 0.02], [x, y + 0.04], [x + 0.06, y - 0.02]]); continue; }
        c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.105, 0.1);
        const r = F.eyes === 'big' ? 0.078 : 0.063;
        c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + sx * 0.008, y - (F.eyes === 'droop' ? 0.02 : 0.0), r, r * 1.08);
        c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.015, y + 0.022, r * 0.32, r * 0.32); D2.ell(c, x + 0.025, y - 0.022, 0.009, 0.009);
        if (F.eyes === 'droop') { c.fillStyle = ink(deep, 'print'); c.beginPath(); c.ellipse(x, y, 0.108, 0.103, 0, Math.PI * 0.08, Math.PI * 0.92); c.closePath(); c.fill(); }   // heavy lids
      }
      c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.3, 0.16, 0.05, 0.035); D2.ell(c, 0.3, 0.16, 0.05, 0.035);
      c.fillStyle = ink(dark, 'print'); D2.ell(c, -0.05, 0.25, 0.012, 0.01); D2.ell(c, 0.05, 0.25, 0.012, 0.01);   // nostrils
      const my = 0.15;
      if (m === 'smile') line(c, ink, INK.frogMouth, 0.018, [[-0.3, my + 0.04], [0, my - 0.05], [0.3, my + 0.04]]);
      else if (m === 'frown') line(c, ink, INK.frogMouth, 0.018, [[-0.18, my - 0.03], [0, my + 0.01], [0.18, my - 0.03]]);
      else if (m === 'o') { c.fillStyle = ink(INK.frogMouth, 'print'); D2.ell(c, 0, my - 0.01, 0.04, 0.045); }
      else if (m === 'oh') { c.fillStyle = ink(INK.frogMouth, 'print'); D2.ell(c, 0, my - 0.02, 0.06, 0.065); }
      else {
        const w = m === 'grin' ? 0.3 : m === 'wide' ? 0.3 : 0.24, d = m === 'grin' ? 0.07 : m === 'wide' ? 0.12 : 0.09;
        c.fillStyle = ink(INK.frogMouth, 'print'); c.beginPath(); c.moveTo(-w, my + 0.04); c.quadraticCurveTo(0, my - 0.02, w, my + 0.04); c.quadraticCurveTo(0, my - d * 1.6, -w, my + 0.04); c.closePath(); c.fill();
        if (m !== 'grin') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - d * 0.5, 0.08, 0.03); }
      }
    }, 1.0, 0.62, `frog face ${name}`, { layer: { depth: 0.7 } });
  };
  const NAMES = Object.keys(FROG_FACES).flatMap((n) => [n, `${n}:o`]);
  const face = K.faces(NAMES, facePiece, { parent: head, z: ZF, y: 0, name: 'frog face', back: skinP(deep) });
  const skull = K.card([[[0, 0.02], [0, 0.36], [-0.1, 0.41], [-0.24, 0.4], [-0.42, 0.31], [-0.48, 0.16], [-0.36, 0.02]], skinP(P2.shade(color, -0.03))], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'frog skull' });
  slotted(9500, bodySide, skull);

  const frog = {
    group: g, hop, tilt, head, legs, arms, face, expr: null,
    /** The expression by name (FROG_FACES); open = the mouth is on a loud syllable. */
    setFace(name, open = false) { if (!FROG_FACES[name]) name = 'calm'; face.show(open ? `${name}:o` : name); frog.expr = name; },
    /** Pose: y (up), lean (deg forward), headYaw / headPitch / headRoll (deg), kick 0..1 (the back legs stretch: in the
     *  air), arms (deg forward swing), squash 0..1 (a crouch before a hop: the body leans and sinks a little). */
    pose(p = {}) {
      const crouch = p.squash ?? 0;
      hop.position.set(p.shake ? p.shake[0] : 0, (p.y ?? 0) - 0.04 * crouch, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad((p.lean ?? 0) + 10 * crouch), 0, rad(p.sway ?? 0));
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.5, rad(p.headYaw ?? 0), rad(p.headRoll ?? 0));
      const kick = (p.kick ?? 0) > 0.35;
      for (const L of legs) L.f.show(kick ? 'kick' : 'sit');
      for (const a of arms) a.rotation.x = -rad(p.arms ?? 0);
    },
    headPoint(x = 0, y = 0.3, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  frog.setFace('calm'); frog.pose({});
  return frog;
}

// a tapered ribbon along three points (the stretched leg)
function ribbon2(c, pts, w0, w1) {
  const n = 16, L = [], R = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = pts[0], b = pts[1], d = pts[2];
    const x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * d[0], y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * d[1];
    const dx = 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (d[0] - b[0]), dy = 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (d[1] - b[1]), l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * t) / 2;
    L.push([x - dy / l * w, y + dx / l * w]); R.push([x + dy / l * w, y - dx / l * w]);
  }
  c.beginPath(); [...L, ...R.reverse()].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill();
}
