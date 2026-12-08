// 크리스마스 전날 밤 / the cast: paper models built in code (papercraft mechanisms.md section 12), each a function with
// options so it can move into a shared cast library later. Who they are follows 톡톡 동화극장's designs (never its art).
//   buildSanta    a little round old elf: a frontal coat card with its profile behind (a T), a belly that jiggles on
//                 its own pivot, arms on shoulder pivots, boots on hip pivots, a face card (eyes) and a BEARD card in
//                 front of it that carries the mouth (replacement cards per expression), a hat behind with its fur
//                 brim in front, a toy sack on the back. Faces +z.
//   buildChild    나: blue pyjamas, a striped night cap that droops; replacement face cards. Faces +z.
//   buildSleeper  a head on a pillow (mum in her kerchief, the little ones): hair behind, face cards (asleep / awake).
//   buildReindeer one small reindeer in profile (faces +x): body card with a chest cross card (a T), four legs on
//                 pivots, a head with antlers on a neck pivot. clone(true) shares its prints: eight for the price of one.
//   buildSleigh   a red sleigh (faces +x): two side cards, front and back panels, a floor, the toy sack in the back.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
const plain = (col, k = 0.05, shade = '#3a2a30') => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade(shade, { alpha: 0.18, blurPx: 7 }); };

// ---- Santa ------------------------------------------------------------------------------------------------------------
export const SANTA_FACES = {
  look:    { eyes: 'dot',     beard: 'smile', talk: 'open' },
  twinkle: { eyes: 'twinkle', beard: 'smile', talk: 'open' },
  happy:   { eyes: 'happy',   beard: 'grin',  talk: 'laugh' },
  wink:    { eyes: 'wink',    beard: 'smile', talk: 'open' },
  whistle: { eyes: 'dot',     beard: 'o',     talk: 'o' },
  shout:   { eyes: 'dot',     beard: 'open',  talk: 'shout' },
  laugh:   { eyes: 'happy',   beard: 'laugh', talk: 'laugh' },
};
export function buildSanta(H, { coat = INK.red, fur = INK.fur, beard = INK.beard, sack = true } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 300, edge: 0.012, edgeColor: '#e8d8cc', depth: 0.3, shade: '#3a2224' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = 'santa';
  const hop = pivot(g, 0, 0, 0, 'santa hop'), tilt = pivot(hop, 0, 0.42, 0, 'santa tilt'), Y = (y) => y - 0.42;
  const ZB = 0.06;
  // boots on hip pivots
  const legPiece = K.piece((c, ink) => {
    c.fillStyle = ink(P2.shade(coat, -0.08)); D2.rect(c, -0.09, 0.14, 0.18, 0.3, 0.05);
    c.fillStyle = ink(INK.boot); blob(c, [[-0.11, 0.0], [-0.12, 0.2], [0.1, 0.22], [0.12, 0.08], [0.2, 0.04], [0.2, 0.0]]);
    c.fillStyle = ink(fur); D2.rect(c, -0.12, 0.18, 0.24, 0.07, 0.03);
  }, 0.5, 0.48, 'santa leg', { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.2, 0.42, 0.02, `santa leg ${sd}`); K.card(legPiece, { parent: p, y: -0.42, ry: sd * rad(18), name: `santa leg ${sd}` }); return p; });
  // the coat: a frontal card on a belly pivot (it jiggles), its profile behind (a T)
  const belly = pivot(tilt, 0, 0, 0, 'santa belly');
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, sym([[0, 1.48], [0.3, 1.44], [0.52, 1.24], [0.64, 0.92], [0.62, 0.6], [0.5, 0.36], [0.3, 0.28], [0, 0.27]]));
    c.fillStyle = ink(INK.redLit); blob(c, [[-0.46, 1.2], [-0.3, 1.36], [-0.12, 1.38], [-0.2, 1.1], [-0.42, 0.95]]);
    c.fillStyle = ink(fur); blob(c, sym([[0, 0.44], [0.32, 0.42], [0.5, 0.38], [0.48, 0.28], [0.3, 0.24], [0, 0.23]]));
    c.fillStyle = ink(fur); D2.rect(c, -0.085, 0.36, 0.17, 1.08, 0.06);
    c.fillStyle = ink(INK.belt); blob(c, [[-0.63, 0.74], [-0.6, 0.87], [0, 0.89], [0.6, 0.87], [0.63, 0.74], [0, 0.72]]);
    c.fillStyle = ink(INK.buckle); D2.rect(c, -0.11, 0.72, 0.22, 0.17, 0.03);
    c.fillStyle = ink(INK.belt, 'print'); D2.rect(c, -0.06, 0.76, 0.12, 0.09, 0.02);
    c.fillStyle = ink(INK.soot, 'print'); for (const [x, y, r] of [[-0.36, 1.05, 0.06], [0.33, 0.56, 0.07], [0.42, 1.12, 0.05], [-0.28, 0.5, 0.05], [0.18, 1.3, 0.04]]) D2.ell(c, x, y, r * 1.4, r);
  }, 1.4, 1.56, 'santa coat', { layer: { depth: 0.9 } });
  K.card(bodyFront, { parent: belly, y: Y(0), z: ZB, name: 'santa coat', back: plain(INK.redDeep) });
  K.card([[[0, 0.3], [0, 1.42], [-0.2, 1.45], [-0.48, 1.36], [-0.74, 1.15], [-0.86, 0.85], [-0.82, 0.52], [-0.66, 0.34], [-0.36, 0.29]], plain(P2.shade(coat, -0.06))],
    { parent: tilt, y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, name: 'santa coat side' });
  // arms
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.72);
    c.fillStyle = ink(coat); ribbon(c, [[0, 0], [0.02, -0.25], [0, -0.48]], 0.24, 0.2);
    c.fillStyle = ink(fur); D2.rect(c, -0.13, -0.56, 0.26, 0.1, 0.04);
    c.fillStyle = ink(INK.mitten); D2.ell(c, 0, -0.63, 0.1, 0.1); D2.ell(c, -0.08, -0.6, 0.045, 0.06);
    c.translate(0, -0.72);
  }, 0.36, 0.78, 'santa arm', { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.56, Y(1.24), ZB + T + GAP + 0.04, `santa arm ${sd}`); K.card(armPiece, { parent: p, y: -0.72, ry: sd * rad(30), name: `santa arm ${sd}`, back: plain(INK.redDeep) }); return p; });
  // the sack on his back
  const sackP = pivot(tilt, 0, Y(0.95), ZB - 0.5, 'santa sack');
  const sackCard = K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.toyA); D2.rect(c, -0.42, 0.9, 0.26, 0.3, 0.04);                       // a blue box
    c.fillStyle = ink(INK.toyB); D2.ell(c, 0.22, 1.0, 0.16, 0.18);                              // a gold ball
    c.fillStyle = ink(INK.toyC); ribbon(c, [[-0.05, 0.8], [0.0, 1.15], [0.08, 1.3]], 0.1, 0.07); // a green horn
    c.fillStyle = ink(INK.sack); blob(c, [[-0.5, 0.05], [-0.62, 0.45], [-0.5, 0.86], [-0.2, 0.98], [0.22, 0.96], [0.52, 0.84], [0.62, 0.42], [0.48, 0.04]]);
    line(c, ink, INK.sackDeep, 0.03, [[-0.3, 0.86], [0, 0.8], [0.3, 0.86]]);
    c.fillStyle = ink(P2.shade(INK.sack, 0.1)); blob(c, [[-0.4, 0.2], [-0.48, 0.5], [-0.36, 0.7], [-0.2, 0.5], [-0.24, 0.24]]);
  }, 1.4, 1.42, 'santa sack', { layer: { depth: 0.8 } }), { parent: sackP, y: -0.55, name: 'santa sack', back: plain(INK.sackDeep) });
  sackP.visible = sack;
  // the head
  const neck = pivot(tilt, 0, Y(1.4), 0.04, 'santa neck'), head = pivot(neck, 0, 0, 0, 'santa head');
  const ZF = 0.12;
  const EYE = [0.13, 0.42];
  const eye = (c, ink, kind, sx) => {
    const x = sx * EYE[0], y = EYE[1];
    if (kind === 'happy' || (kind === 'wink' && sx > 0)) { line(c, ink, INK.eye, 0.026, [[x - 0.055, y - 0.015], [x, y + 0.045], [x + 0.055, y - 0.015]]); return; }
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.042, 0.05);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.012, y + 0.016, kind === 'twinkle' ? 0.02 : 0.013, kind === 'twinkle' ? 0.02 : 0.013);
    if (kind === 'twinkle') D2.ell(c, x + 0.016, y - 0.016, 0.009, 0.009);
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.skin); D2.ell(c, 0, 0.36, 0.36, 0.35);
    c.fillStyle = ink(INK.skin); D2.ell(c, -0.36, 0.36, 0.07, 0.09); D2.ell(c, 0.36, 0.36, 0.07, 0.09);   // ears
    c.fillStyle = ink(INK.cheek, kind === 'happy' ? undefined : 'print'); D2.ell(c, -0.21, 0.27, 0.085, 0.07); D2.ell(c, 0.21, 0.27, 0.085, 0.07);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.fillStyle = ink(INK.beard); blob(c, [[-0.24, 0.5], [-0.16, 0.56], [-0.05, 0.52], [-0.08, 0.48], [-0.2, 0.47]]); blob(c, [[0.24, 0.5], [0.16, 0.56], [0.05, 0.52], [0.08, 0.48], [0.2, 0.47]]);   // bushy brows
  }, 0.9, 0.76, `santa face ${kind}`, { layer: { depth: 0.6 } });
  const face = K.faces(['dot', 'twinkle', 'happy', 'wink'], facePiece, { parent: head, z: ZF, name: 'santa face', back: plain(INK.skin) });
  K.card([[[0, 0.06], [0, 0.66], [-0.2, 0.7], [-0.36, 0.56], [-0.4, 0.34], [-0.32, 0.12], [-0.16, 0.04]], plain(INK.furShade)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'santa skull' });
  // the beard (with the moustache, the cherry nose and the mouth): one replacement card per mouth
  const beardPiece = (m) => K.piece((c, ink) => {
    c.translate(0, 0.45);
    c.fillStyle = ink(beard); blob(c, sym([[0, 0.3], [0.2, 0.3], [0.36, 0.24], [0.42, 0.06], [0.36, -0.14], [0.22, -0.3], [0.08, -0.4], [0, -0.42]]));
    c.fillStyle = ink(INK.beardShade, 'print'); for (const [x, y] of [[-0.18, -0.05], [0.16, -0.12], [0, -0.26], [-0.26, 0.1], [0.27, 0.06]]) line(c, ink, INK.beardShade, 0.018, [[x - 0.04, y + 0.04], [x, y - 0.02], [x + 0.03, y + 0.05]]);
    const my = 0.1;
    c.fillStyle = ink(INK.mouth);
    if (m === 'smile') { c.fillStyle = ink(INK.mouth, 'print'); line(c, ink, INK.mouth, 0.03, [[-0.08, my + 0.02], [0, my - 0.035], [0.08, my + 0.02]]); }
    else if (m === 'grin') { blob(c, [[-0.09, my + 0.02], [0, my - 0.02], [0.09, my + 0.02], [0.05, my - 0.06], [0, my - 0.075], [-0.05, my - 0.06]]); }
    else if (m === 'o') D2.ell(c, 0, my - 0.02, 0.035, 0.04);
    else if (m === 'open') D2.ell(c, 0, my - 0.03, 0.065, 0.055);
    else if (m === 'shout') { D2.ell(c, 0, my - 0.04, 0.085, 0.08); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - 0.09, 0.05, 0.025); }
    else if (m === 'laugh') { blob(c, [[-0.12, my + 0.03], [0, my + 0.01], [0.12, my + 0.03], [0.08, my - 0.1], [0, my - 0.13], [-0.08, my - 0.1]]); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - 0.09, 0.06, 0.03); }
    c.fillStyle = ink(beard); blob(c, [[0, 0.17], [-0.12, 0.2], [-0.26, 0.15], [-0.32, 0.08], [-0.2, 0.1], [-0.08, 0.12]]); blob(c, [[0, 0.17], [0.12, 0.2], [0.26, 0.15], [0.32, 0.08], [0.2, 0.1], [0.08, 0.12]]);   // the moustache
    c.fillStyle = ink(INK.nose); D2.ell(c, 0, 0.24, 0.075, 0.068);
    c.fillStyle = ink('#f2a49a', 'print'); D2.ell(c, -0.025, 0.26, 0.022, 0.016);
    c.translate(0, -0.45);
  }, 0.9, 0.8, `santa beard ${m}`, { layer: { depth: 0.6 }, soft: 0.14 });
  const MOUTHS = ['smile', 'grin', 'o', 'open', 'shout', 'laugh'];
  const beardF = K.faces(MOUTHS, beardPiece, { parent: head, z: ZF + 0.05, y: -0.45, name: 'santa beard', back: plain(INK.beardShade) });
  // the hat behind the head (its tip droops to one side, a pompom), its fur brim in front of the brow
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, [[-0.36, 0.55], [-0.3, 0.8], [-0.1, 0.98], [0.15, 1.06], [0.36, 1.0], [0.48, 0.86], [0.42, 0.8], [0.3, 0.86], [0.2, 0.8], [0.3, 0.62], [0.36, 0.55]]);
    c.fillStyle = ink(fur); D2.ell(c, 0.5, 0.78, 0.1, 0.1);
  }, 1.2, 1.2, 'santa hat', { layer: { depth: 0.7 } }), { parent: head, z: ZF - 0.03, name: 'santa hat', back: plain(INK.redDeep) });
  K.card(K.piece((c, ink) => { c.fillStyle = ink(fur); blob(c, [[-0.4, 0.56], [-0.38, 0.66], [0, 0.7], [0.38, 0.66], [0.4, 0.56], [0, 0.58]]); }, 0.9, 0.76, 'santa brim', { layer: { depth: 0.6 } }),
    { parent: head, z: ZF + 0.035, name: 'santa brim', back: plain(INK.furShade) });

  const santa = {
    group: g, hop, tilt, belly, neck, head, arms, legs, sack: sackP, expr: null,
    setFace(name, open = false) { const f = SANTA_FACES[name]; if (!f) throw new Error(`santa: no expression "${name}"`); face.show(f.eyes); beardF.show(open ? f.talk : f.beard); santa.expr = name; },
    /** p: y, lean, sway, headYaw, headPitch (+ down), headRoll, armL / armR [swing (+ forward, up), out], legL / legR (deg swing), jiggle (units), sack (bool) */
    pose(p = {}) {
      hop.position.set(0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      belly.position.y = p.jiggle ?? 0; belly.rotation.z = (p.jiggle ?? 0) * 0.9;
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-10, a[0])), 0, sd * rad(14) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      legs[0].rotation.x = -rad(p.legL ?? 0); legs[1].rotation.x = -rad(p.legR ?? 0);
      if (p.sack !== undefined) sackP.visible = !!p.sack;
    },
    headPoint(x = 0, y = 0.36, z = ZF + 0.05, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
  };
  santa.setFace('look'); santa.pose({});
  return santa;
}

// ---- the child (나) ---------------------------------------------------------------------------------------------------
export const CHILD_FACES = ['sleep', 'wide', 'wonder', 'happy', 'laugh'];
export function buildChild(H, { pj = INK.pj, cap = INK.cap, hair = INK.hair, skin = INK.kskin } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 300, edge: 0.012, edgeColor: '#dcd2c8', depth: 0.3, shade: '#2a2a40' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = 'child';
  const hop = pivot(g, 0, 0, 0, 'child hop'), tilt = pivot(hop, 0, 0.5, 0, 'child tilt'), Y = (y) => y - 0.5, ZB = 0.05;
  const stripes = (c, ink, x0, x1, y0, y1) => { c.fillStyle = ink(INK.pjStripe, 'print'); for (let x = x0 + 0.04; x < x1; x += 0.13) D2.rect(c, x, y0, 0.035, y1 - y0); };
  const legPiece = K.piece((c, ink) => {
    c.fillStyle = ink(pj); D2.rect(c, -0.1, 0.08, 0.2, 0.46, 0.06); stripes(c, ink, -0.1, 0.1, 0.1, 0.52);
    c.fillStyle = ink(skin); blob(c, [[-0.09, 0.0], [-0.09, 0.1], [0.08, 0.12], [0.16, 0.05], [0.15, 0.0]]);
  }, 0.4, 0.58, 'child leg', { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.13, 0.5, 0.02, `child leg ${sd}`); K.card(legPiece, { parent: p, y: -0.5, ry: sd * rad(16), name: `child leg ${sd}` }); return p; });
  const body = K.piece((c, ink) => {
    c.fillStyle = ink(pj); blob(c, sym([[0, 1.26], [0.22, 1.24], [0.33, 1.1], [0.36, 0.7], [0.34, 0.46], [0.2, 0.42], [0, 0.42]]));
    stripes(c, ink, -0.34, 0.34, 0.46, 1.2);
    c.fillStyle = ink(INK.pjStripe); blob(c, sym([[0, 1.25], [0.12, 1.25], [0.08, 1.12], [0, 1.08]]));
    c.fillStyle = ink(INK.pjDeep, 'print'); for (const y of [0.62, 0.82, 1.0]) D2.ell(c, 0, y, 0.03, 0.03);
  }, 0.8, 1.3, 'child body', { layer: { depth: 0.8 } });
  K.card(body, { parent: tilt, y: Y(0), z: ZB, name: 'child body', back: plain(INK.pjDeep) });
  K.card([[[0, 0.44], [0, 1.24], [-0.16, 1.27], [-0.34, 1.16], [-0.44, 0.84], [-0.4, 0.5], [-0.22, 0.44]], plain(INK.pjDeep)], { parent: tilt, y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, name: 'child body side' });
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.62);
    c.fillStyle = ink(pj); ribbon(c, [[0, 0], [0.01, -0.22], [0, -0.44]], 0.17, 0.15);
    c.fillStyle = ink(skin); D2.ell(c, 0, -0.52, 0.075, 0.08);
    c.translate(0, -0.62);
  }, 0.26, 0.66, 'child arm', { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.35, Y(1.14), ZB + T + GAP + 0.03, `child arm ${sd}`); K.card(armPiece, { parent: p, y: -0.62, ry: sd * rad(30), name: `child arm ${sd}`, back: plain(INK.pjDeep) }); return p; });
  const neck = pivot(tilt, 0, Y(1.22), 0.03, 'child neck'), head = pivot(neck, 0, 0, 0, 'child head'), ZF = 0.11;
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(hair); D2.ell(c, 0, 0.42, 0.4, 0.36);
    c.fillStyle = ink(skin); D2.ell(c, 0, 0.34, 0.35, 0.33);
    c.fillStyle = ink(INK.kcheek, 'print'); D2.ell(c, -0.2, 0.25, 0.07, 0.05); D2.ell(c, 0.2, 0.25, 0.07, 0.05);
    const ex = 0.13, ey = 0.38;
    for (const sx of [-1, 1]) {
      const x = sx * ex;
      if (kind === 'sleep') line(c, ink, INK.eye, 0.024, [[x - 0.05, ey + 0.01], [x, ey - 0.03], [x + 0.05, ey + 0.01]]);
      else if (kind === 'laugh') line(c, ink, INK.eye, 0.026, [[x - 0.05, ey - 0.015], [x, ey + 0.04], [x + 0.05, ey - 0.015]]);
      else {
        const r = kind === 'wide' ? 0.058 : kind === 'wonder' ? 0.054 : 0.042;
        if (kind === 'wide') { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x, ey, 0.068, 0.074); }
        c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, ey, kind === 'wide' ? 0.034 : r * 0.9, kind === 'wide' ? 0.038 : r);
        c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.012, ey + 0.016, 0.014, 0.014); if (kind === 'wonder') D2.ell(c, x + 0.014, ey - 0.016, 0.008, 0.008);
      }
    }
    const my = 0.19;
    if (kind === 'sleep') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my, 0.022, 0.016); }
    else if (kind === 'happy') line(c, ink, INK.mouth, 0.024, [[-0.06, my + 0.015], [0, my - 0.03], [0.06, my + 0.015]]);
    else if (kind === 'wide') { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, my - 0.01, 0.035, 0.045); }
    else { c.fillStyle = ink(INK.mouth); blob(c, [[-0.08, my + 0.02], [0, my + 0.005], [0.08, my + 0.02], [0.05, my - 0.05], [0, my - 0.065], [-0.05, my - 0.05]]); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - 0.045, 0.035, 0.016); }
  }, 0.9, 0.82, `child face ${kind}`, { layer: { depth: 0.6 } });
  const face = K.faces(CHILD_FACES, facePiece, { parent: head, z: ZF, name: 'child face', back: plain(hair) });
  K.card([[[0, 0.04], [0, 0.72], [-0.22, 0.76], [-0.38, 0.6], [-0.42, 0.36], [-0.32, 0.12], [-0.14, 0.03]], plain(hair)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'child skull' });
  // the night cap: in front of the brow, drooping over to one side, striped, a pompom
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(cap); blob(c, [[-0.4, 0.5], [-0.36, 0.7], [-0.14, 0.86], [0.12, 0.88], [0.34, 0.8], [0.52, 0.62], [0.62, 0.42], [0.66, 0.3], [0.58, 0.3], [0.48, 0.5], [0.36, 0.58], [0.4, 0.5], [0, 0.56]]);
    c.fillStyle = ink(INK.capStripe, 'print'); for (const [x0, y0, x1, y1] of [[-0.2, 0.84, -0.3, 0.56], [0.06, 0.88, 0.0, 0.58], [0.3, 0.82, 0.3, 0.6], [0.5, 0.64, 0.42, 0.56]]) line(c, ink, INK.capStripe, 0.06, [[x0, y0], [x1, y1]], false);
    c.fillStyle = ink(INK.capStripe); blob(c, [[-0.42, 0.48], [-0.4, 0.58], [0, 0.62], [0.4, 0.58], [0.42, 0.48], [0, 0.5]]);
    c.fillStyle = ink(INK.capStripe); D2.ell(c, 0.64, 0.26, 0.09, 0.09);
  }, 1.5, 1.0, 'child cap', { layer: { depth: 0.6 } }), { parent: head, z: ZF + 0.03, name: 'child cap', back: plain(cap) });
  const child = {
    group: g, hop, tilt, neck, head, arms, legs, expr: null,
    setFace(name) { face.show(name); child.expr = name; },
    /** p: y, lean, headYaw, headPitch, headRoll, armL / armR [swing, out], legL / legR (deg) */
    pose(p = {}) {
      hop.position.set(0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(10) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      legs[0].rotation.x = -rad(p.legL ?? 0); legs[1].rotation.x = -rad(p.legR ?? 0);
    },
    headPoint(x = 0, y = 0.36, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
  };
  child.setFace('sleep'); child.pose({});
  return child;
}

// ---- a head on a pillow -------------------------------------------------------------------------------------------------
export function buildSleeper(H, { hair = INK.hairB, skin = INK.kskin, kerchief = false, size = 1, seed = 0 } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 260, edge: 0.012, edgeColor: '#dcd2c8', depth: 0.3, shade: '#2a2a40' });
  const g = new THREE.Group(); g.name = kerchief ? 'mum' : 'little one';
  const s = pivot(g, 0, 0, 0, 'sleeper'); s.scale.setScalar(size);
  K.card(K.piece((c, ink) => { c.fillStyle = ink(hair); blob(c, [[-0.42, 0.05], [-0.46, 0.4], [-0.3, 0.7], [0, 0.78], [0.3, 0.7], [0.46, 0.4], [0.42, 0.05], [0, 0.12]]); }, 1.0, 0.84, 'sleeper hair'), { parent: s, z: -0.03, name: 'sleeper hair', back: plain(hair) });
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(skin); D2.ell(c, 0, 0.34, 0.33, 0.31);
    if (!kerchief) { c.fillStyle = ink(hair); blob(c, [[-0.32, 0.42], [-0.22, 0.62], [0, 0.66], [0.22, 0.62], [0.32, 0.42], [0.14, 0.52], [0, 0.48], [-0.14, 0.52]]); }
    c.fillStyle = ink(INK.kcheek, 'print'); D2.ell(c, -0.19, 0.24, 0.065, 0.045); D2.ell(c, 0.19, 0.24, 0.065, 0.045);
    for (const sx of [-1, 1]) { const x = sx * 0.12, ey = 0.36; if (kind === 'sleep') line(c, ink, INK.eye, 0.022, [[x - 0.045, ey + 0.01], [x, ey - 0.025], [x + 0.045, ey + 0.01]]); else { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, ey, 0.036, 0.042); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.01, ey + 0.014, 0.012, 0.012); } }
    if (kind === 'sleep') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, 0.18, 0.02, 0.014); } else line(c, ink, INK.mouth, 0.022, [[-0.05, 0.2], [0, 0.17], [0.05, 0.2]]);
  }, 0.8, 0.72, `sleeper face ${kind}`, { layer: { depth: 0.6 } });
  const face = K.faces(['sleep', 'awake'], facePiece, { parent: s, z: 0.02, name: 'sleeper face', back: plain(skin) });
  if (kerchief) K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.kerchief); blob(c, [[-0.4, 0.36], [-0.36, 0.6], [-0.18, 0.72], [0, 0.74], [0.18, 0.72], [0.36, 0.6], [0.4, 0.36], [0.3, 0.46], [0, 0.52], [-0.3, 0.46]]);
    c.fillStyle = ink(INK.kerchief); D2.ell(c, -0.1, 0.8, 0.12, 0.07, 0.5); D2.ell(c, 0.1, 0.8, 0.12, 0.07, -0.5);   // the knot on top
    c.fillStyle = ink(INK.kerchiefDot, 'print'); for (const [x, y] of [[-0.22, 0.56], [0, 0.64], [0.22, 0.56], [-0.1, 0.5], [0.12, 0.5], [0.28, 0.44], [-0.28, 0.44]]) D2.ell(c, x, y, 0.022, 0.022);
  }, 1.0, 0.92, 'kerchief', { layer: { depth: 0.6 } }), { parent: s, z: 0.05, name: 'kerchief', back: plain(INK.kerchief) });
  return { group: g, setFace: (n) => face.show(n), headPoint: (out = new THREE.Vector3()) => { g.updateMatrixWorld(true); return s.localToWorld(out.set(0, 0.36, 0.05)); } };
}

// ---- a reindeer (faces +x) ------------------------------------------------------------------------------------------------
export function buildReindeer(H, { coat = INK.deer } = {}) {
  const K = actorKit(H, { T: 0.025, ppu: 260, edge: 0.01, edgeColor: '#d8c4ae', depth: 0.3, shade: '#2c2026' });
  const g = new THREE.Group(); g.name = 'reindeer';
  const bob = pivot(g, 0, 0, 0, 'deer bob');
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 0.52);
    c.fillStyle = ink(P2.shade(coat, -0.05)); ribbon(c, [[0, 0.04], [0.015, -0.22], [0, -0.44]], 0.12, 0.07);
    c.fillStyle = ink(INK.hoof); D2.ell(c, 0.01, -0.47, 0.05, 0.04);
    c.translate(0, -0.52);
  }, 0.2, 0.62, 'deer leg', { layer: { depth: 0.6 } });
  const legs = [];
  for (const [x, z, n] of [[0.3, 0.07, 'fn'], [0.3, -0.07, 'ff'], [-0.3, 0.07, 'bn'], [-0.3, -0.07, 'bf']]) {
    const p = pivot(bob, x, 0.52, z, `deer leg ${n}`); K.card(legPiece, { parent: p, y: -0.52, name: `deer leg ${n}`, back: plain(INK.deerDeep) }); legs.push(p);
  }
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(coat); blob(c, [[-0.5, 0.62], [-0.42, 0.86], [-0.1, 0.92], [0.3, 0.92], [0.5, 0.82], [0.54, 0.6], [0.4, 0.46], [0, 0.44], [-0.36, 0.46]]);
    c.fillStyle = ink(INK.deerBelly); blob(c, [[-0.3, 0.5], [0, 0.47], [0.32, 0.5], [0.2, 0.58], [-0.2, 0.58]]);
    c.fillStyle = ink(INK.deerBelly); D2.ell(c, -0.5, 0.82, 0.07, 0.06);                                       // the tail
    c.fillStyle = ink(INK.harness); blob(c, [[0.28, 0.46], [0.36, 0.92], [0.44, 0.9], [0.38, 0.46]]);
    c.fillStyle = ink(INK.bell); D2.ell(c, 0.36, 0.52, 0.045, 0.045);
  }, 1.2, 1.0, 'deer body', { layer: { depth: 0.7 } }), { parent: bob, name: 'deer body', back: plain(INK.deerDeep) });
  K.card([[[-0.12, 0.48], [0.12, 0.48], [0.14, 0.7], [0.1, 0.88], [-0.1, 0.88], [-0.14, 0.7]], plain(INK.deerDeep)], { parent: bob, x: 0.38, ry: Math.PI / 2, name: 'deer chest' });   // the T: depth from the front
  const neck = pivot(bob, 0.42, 0.82, 0.02, 'deer neck');
  K.card(K.piece((c, ink) => {
    c.translate(0, 0.1);
    c.fillStyle = ink(INK.antler); for (const s of [-1, 1]) { ribbon(c, [[0.1 + s * 0.02, 0.5], [0.0 + s * 0.06, 0.72], [-0.08 + s * 0.1, 0.9]], 0.05, 0.035); ribbon(c, [[0.02 + s * 0.05, 0.7], [0.14 + s * 0.06, 0.82]], 0.04, 0.03); }
    c.fillStyle = ink(coat); ribbon(c, [[-0.06, -0.06], [0.02, 0.22], [0.12, 0.42]], 0.2, 0.17);
    c.fillStyle = ink(coat); blob(c, [[0.02, 0.4], [0.06, 0.52], [0.2, 0.54], [0.36, 0.46], [0.42, 0.38], [0.34, 0.32], [0.14, 0.32]]);
    c.fillStyle = ink(INK.deerLit); blob(c, [[-0.02, 0.48], [-0.1, 0.56], [-0.04, 0.58], [0.06, 0.52]]);       // the ear
    c.fillStyle = ink(INK.hoof); D2.ell(c, 0.41, 0.4, 0.04, 0.035);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, 0.18, 0.45, 0.026, 0.03); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, 0.172, 0.458, 0.009, 0.009);
    c.translate(0, -0.1);
  }, 0.9, 1.06, 'deer head', { layer: { depth: 0.6 } }), { parent: neck, x: -0.02, y: -0.16, name: 'deer head', back: plain(INK.deerDeep) });
  return g;
}
/** The rig of one reindeer group (an original or a clone): its legs and neck by name. */
export function deerRig(g) {
  const legs = ['fn', 'ff', 'bn', 'bf'].map((n) => g.getObjectByName(`deer leg ${n}`)), neck = g.getObjectByName('deer neck'), bob = g.getObjectByName('deer bob');
  return {
    group: g,
    /** gait 0..1 (0 standing), phase (cycles), lift (units), nod (deg, + = head down) */
    pose({ gait = 0, phase = 0, lift = 0, nod = 0, rear = 0 } = {}) {
      const a = Math.PI * 2 * phase;
      legs[0].rotation.z = rad(gait * 38 * Math.sin(a)); legs[1].rotation.z = rad(gait * 38 * Math.sin(a + 0.6));
      legs[2].rotation.z = rad(gait * 34 * Math.sin(a + Math.PI)); legs[3].rotation.z = rad(gait * 34 * Math.sin(a + Math.PI + 0.6));
      bob.position.y = lift + gait * 0.06 * Math.abs(Math.sin(a)); bob.rotation.z = rad(rear + gait * 4 * Math.sin(a));
      neck.rotation.z = -rad(nod);
    },
  };
}

// ---- the sleigh (faces +x) -----------------------------------------------------------------------------------------------
export function buildSleigh(H, { body = INK.sleigh } = {}) {
  const K = actorKit(H, { T: 0.03, ppu: 220, edge: 0.012, edgeColor: '#e0c8b8', depth: 0.35, shade: '#2c2026' });
  const g = new THREE.Group(); g.name = 'sleigh';
  const side = K.piece((c, ink) => {
    c.fillStyle = ink(INK.runner); ribbon(c, [[-1.15, 0.06], [0.2, 0.04], [0.95, 0.08], [1.18, 0.3], [1.05, 0.46]], 0.07, 0.05);
    c.fillStyle = ink(INK.runner); D2.rect(c, -0.8, 0.04, 0.07, 0.3); D2.rect(c, 0.5, 0.04, 0.07, 0.3);
    c.fillStyle = ink(body); blob(c, [[-1.05, 0.3], [-1.12, 0.7], [-1.0, 1.05], [-0.78, 1.08], [-0.66, 0.8], [-0.2, 0.7], [0.4, 0.66], [0.78, 0.72], [0.98, 0.9], [1.0, 0.7], [0.82, 0.36], [0.4, 0.28], [-0.6, 0.28]]);
    c.fillStyle = ink(INK.gold); ribbon(c, [[-0.9, 0.42], [-0.3, 0.38], [0.4, 0.4], [0.72, 0.5]], 0.05, 0.04);
    c.fillStyle = ink(INK.gold, 'print'); for (const [x, y] of [[-0.85, 0.85], [0.84, 0.74]]) { D2.ell(c, x, y, 0.07, 0.07); }
    c.fillStyle = ink(P2.shade(body, 0.12)); blob(c, [[-0.95, 0.5], [-0.98, 0.84], [-0.86, 0.96], [-0.8, 0.7]]);
  }, 2.5, 1.2, 'sleigh side', { layer: { depth: 0.8 } });
  const near = K.card(side, { parent: g, z: 0.5, name: 'sleigh side near', back: plain(INK.sleighDeep) });
  const far = K.card(side, { parent: g, z: -0.5, name: 'sleigh side far', back: plain(INK.sleighDeep) });
  const panel = (w, h, col) => [[[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], plain(col)];
  K.card(panel(1.0, 0.78, INK.sleighDeep), { parent: g, x: -1.0, y: 0.28, ry: Math.PI / 2, name: 'sleigh back' });
  K.card(panel(1.0, 0.42, INK.sleighDeep), { parent: g, x: 0.8, y: 0.3, ry: Math.PI / 2, name: 'sleigh front' });
  const floor = K.card(panel(1.0, 1.8, INK.sleighDeep), { parent: g, x: 0.8, y: 0.32, rx: -Math.PI / 2, rz: Math.PI / 2, name: 'sleigh floor' });
  // the toy sack in the back
  const sack = K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.toyB); D2.rect(c, -0.3, 0.62, 0.24, 0.24, 0.03); c.fillStyle = ink(INK.toyA); D2.ell(c, 0.16, 0.72, 0.14, 0.14);
    c.fillStyle = ink(INK.sack); blob(c, [[-0.42, 0.0], [-0.5, 0.36], [-0.36, 0.66], [0, 0.72], [0.36, 0.66], [0.5, 0.36], [0.42, 0.0]]);
  }, 1.1, 0.9, 'sleigh sack', { layer: { depth: 0.7 } }), { parent: g, x: -0.62, y: 0.32, z: 0.0, ry: 0, name: 'sleigh sack', back: plain(INK.sackDeep) });
  return { group: g, near, far, sack, floor };
}
