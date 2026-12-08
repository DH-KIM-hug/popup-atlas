// 토끼와 거북이 / the turtle: a paper model built in code (no generated images): leaf-green skin, a high olive shell with
// honey-coloured plates, a cream belly rim, a kind round face (slow, steady, never stops).
//   shell  a dome of parallel slices (papercraft structures: a dome): a centre profile, two smaller profiles either side,
//          and a frontal slice across them (slotted), so it reads as a dome from the side, the front and three-quarters
//   head   a T (a frontal face card, replacement per expression, and its profile) on a neck of nested rings that slide
//          out: "목을 쭉~" pushes the head far out (paper does not stretch: the rings telescope)
//   legs   four stubby profile cards on hip pivots (a slow diagonal crawl); a little tail; a medal for the prize-giving
// buildTurtle(H, { scale, skin, shell }) -> the rig; the model faces +z, its feet at the group origin.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const TURTLE_FACES = {
  happy:  { face: 'dot',     mouth: 'smile', talk: 'open' },
  calm:   { face: 'soft',    mouth: 'smile', talk: 'open' },
  effort: { face: 'squeeze', mouth: 'grit',  talk: 'grit' },
  joy:    { face: 'arc',     mouth: 'grin',  talk: 'grin' },
  hush:   { face: 'side',    mouth: 'o',     talk: 'o' },
  wow:    { face: 'wide',    mouth: 'o',     talk: 'open' },
};

export function buildTurtle(H, { scale = 1, skin = INK.skin, shell = INK.shell } = {}) {
  const K = actorKit(H, { T: 0.035, ppu: 260, edge: 0.012, edgeColor: '#d8e4b0', depth: 0.32, shade: '#2e3a14' });
  const T = K.T, GAP = 0.014, g = new THREE.Group(); g.name = 'turtle';
  const inner = pivot(g, 0, 0, 0, 'turtle scale'); inner.scale.setScalar(scale);
  const bob = pivot(inner, 0, 0, 0, 'turtle bob'), body = pivot(bob, 0, 0.32, 0, 'turtle body');
  const skinP = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#2e3a14', { alpha: 0.18, blurPx: 7 }); };

  // ---- the shell: a dome of slices --------------------------------------------------------------------------------------
  const L = 1.15, HT = 1.0;
  const domePts = (l, h) => { const out = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * i / 24; out.push([Math.cos(a) * l, Math.sin(a) * h + 0.0]); } out.push([-l * 0.96, -0.12], [l * 0.96, -0.12]); return out.reverse(); };
  const shellPaint = (l, h, side) => (P) => {
    P.gradient(P2.shade(shell, -0.08), P2.shade(shell, 0.06), 0.2);
    P.layer((c) => { c.beginPath(); c.rect(-l * 1.1, -0.14, l * 2.2, 0.16); c.fill(); }, INK.rim, { depth: 0.7 });              // the belly rim
    const plates = side ? [[0, h * 0.62, 0.3], [-l * 0.52, h * 0.42, 0.24], [l * 0.52, h * 0.42, 0.24], [-l * 0.25, h * 0.15, 0.17], [l * 0.25, h * 0.15, 0.17], [-l * 0.74, h * 0.12, 0.13], [l * 0.74, h * 0.12, 0.13]]
      : [[0, h * 0.55, 0.26], [-l * 0.5, h * 0.3, 0.18], [l * 0.5, h * 0.3, 0.18]];
    P.layer((c) => { for (const [x, y, r] of plates) { c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + Math.PI / 6; c.lineTo(x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r); } c.closePath(); c.fill(); } }, INK.plate, { depth: 0.8 });
    P.layer((c) => { for (const [x, y, r] of plates) D2.ell(c, x - r * 0.2, y + r * 0.25, r * 0.45, r * 0.3); }, INK.plateLit, { depth: 0.5 });
    P.innerShade('#22300c', { alpha: 0.28, blurPx: 9 });
  };
  const centre = K.card([domePts(L, HT), shellPaint(L, HT, true)], { parent: body, ry: PROFILE, name: 'turtle shell', back: shellPaint(L, HT, true) });
  const sides = [-1, 1].map((sd) => K.card([domePts(L * 0.9, HT * 0.74), shellPaint(L * 0.9, HT * 0.74, true)], { parent: body, x: sd * 0.4, ry: PROFILE, name: `turtle shell ${sd}`, back: shellPaint(L * 0.9, HT * 0.74, true) }));
  const across = K.card([domePts(0.62, HT * 0.97), shellPaint(0.62, HT * 0.97, false)], { parent: body, z: -0.05, name: 'turtle shell across', back: shellPaint(0.62, HT * 0.97, false) });
  slotted(9501, centre, ...sides, across);

  // ---- the legs: stubby profile cards on hips -------------------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.fillStyle = ink(skin); blob(c, [[-0.16, 0.2], [0.16, 0.2], [0.18, -0.08], [0.24, -0.26], [0.12, -0.32], [-0.14, -0.32], [-0.18, -0.12]]);
    c.fillStyle = ink(P2.shade(skin, -0.25), 'print'); for (const x of [0.02, 0.1, 0.18]) D2.ell(c, x, -0.29, 0.025, 0.02);
    c.fillStyle = ink(P2.shade(skin, 0.1), 'print'); D2.ell(c, -0.04, 0.02, 0.06, 0.08);
  }, 0.6, 0.6, 'turtle leg', { layer: { depth: 0.6 } });
  const legs = [];
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const p = pivot(body, sx * 0.62, 0.0, sz * 0.62, `turtle leg ${sx},${sz}`); K.card(legPiece, { parent: p, ry: PROFILE, name: `turtle leg ${sx},${sz}`, back: skinP(P2.shade(skin, -0.06)) }); legs.push(p); }
  const tailP = pivot(body, 0, 0.02, -L + 0.02, 'turtle tail');
  K.card(K.piece((c, ink) => { c.fillStyle = ink(skin); blob(c, [[0, 0.08], [0, -0.06], [-0.3, -0.02]]); }, 0.4, 0.2, 'turtle tail', { layer: { depth: 0.5 } }), { parent: tailP, ry: PROFILE, name: 'turtle tail' });

  // ---- the neck: nested rings that slide out; the head a T at the end ---------------------------------------------------------
  const neckBase = pivot(body, 0, 0.22, L - 0.2, 'turtle neck'), neckYaw = pivot(neckBase, 0, 0, 0, 'turtle neck yaw');
  const RINGS = 4;
  const ringPiece = (i) => K.piece((c, ink) => {
    const r = 0.21 - i * 0.012;
    c.fillStyle = ink(P2.shade(skin, -0.02 * i)); D2.ell(c, 0, 0, 0.17, r);
    c.fillStyle = ink(P2.shade(skin, -0.16), 'print'); c.fillRect(-0.12, -0.012, 0.24, 0.024);
  }, 0.44, 0.5, `turtle neck ring ${i}`, { layer: { depth: 0.5 } });
  const rings = Array.from({ length: RINGS }, (_, i) => { const p = pivot(neckYaw, 0, 0, 0, `turtle ring ${i}`); K.card(ringPiece(i), { parent: p, ry: PROFILE, name: `turtle neck ring ${i}`, back: skinP(skin) }); return p; });
  const headP = pivot(neckYaw, 0, 0.1, 0.3, 'turtle head');
  const ZF = 0.17;
  const FACE = sym([[0, 0.42], [0.2, 0.4], [0.32, 0.3], [0.36, 0.14], [0.3, -0.02], [0.17, -0.1], [0, -0.12]]);
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.15, y = 0.2;
    if (kind === 'arc') { line(c, ink, INK.eye, 0.03, [[x - 0.06, y - 0.02], [x, y + 0.06], [x + 0.06, y - 0.02]]); return; }
    if (kind === 'squeeze') { line(c, ink, INK.eye, 0.03, [[x + sx * 0.06, y + 0.05], [x - sx * 0.05, y], [x + sx * 0.06, y - 0.045]], false); line(c, ink, '#3c4a1c', 0.024, [[x - sx * 0.07, y + 0.1], [x + sx * 0.06, y + 0.07]], false); return; }
    const r = kind === 'wide' ? 0.066 : 0.056;
    if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.08, 0.085); }
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + (kind === 'side' ? sx * 0 + 0.025 : 0), y, r * 0.9 * (kind === 'wide' ? 0.6 : 1), r * (kind === 'wide' ? 0.62 : 1));
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.018, y + 0.022, 0.017, 0.017);
    if (kind === 'soft' || kind === 'side') { c.fillStyle = ink(skin); c.beginPath(); c.rect(x - 0.08, y + 0.01, 0.16, 0.08); c.fill(); line(c, ink, INK.eye, 0.022, [[x - 0.07, y + 0.012], [x + 0.07, y + 0.012]], false); }
  };
  const faceP = (kind) => K.piece((c, ink) => {
    c.translate(0, 0.12);
    c.fillStyle = ink(skin); blob(c, FACE);
    c.fillStyle = ink(P2.shade(skin, 0.1)); blob(c, sym([[0, 0.38], [0.16, 0.35], [0.22, 0.26], [0.16, 0.16], [0, 0.13]]));
    c.fillStyle = ink(INK.cheek); D2.ell(c, -0.24, 0.07, 0.06, 0.045); D2.ell(c, 0.24, 0.07, 0.06, 0.045);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -0.12);
  }, 0.8, 0.6, `turtle face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(['dot', 'soft', 'squeeze', 'arc', 'side', 'wide'], faceP, { parent: headP, z: ZF, y: -0.12, name: 'turtle face', back: skinP(P2.shade(skin, -0.08)) });
  const skull = K.card([[[0.02, -0.1], [0.04, 0.3], [-0.12, 0.4], [-0.3, 0.34], [-0.36, 0.14], [-0.3, -0.06], [-0.12, -0.12]], (P) => {
    skinP(skin)(P); P.layer((c) => D2.ell(c, -0.06, 0.2, 0.035, 0.04), INK.eye, { depth: 0.5 }); P.layer((c) => D2.ell(c, -0.1, 0.05, 0.05, 0.04), INK.cheek, { depth: 0.5 });
  }], { parent: headP, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'turtle skull' });
  slotted(9502, skull);
  // the mouth: replacement plates on the face's lower half
  const MZ = { smile: 0, o: 0, open: 0.03, grit: 0.0, grin: 0.05 };
  const mouthP = (name) => K.piece((c, ink) => {
    const my = 0.0;
    c.fillStyle = ink(P2.shade(skin, 0.05)); D2.ell(c, 0, -0.012 - MZ[name] * 0.5, 0.15, 0.075 + MZ[name] * 0.5);   // the muzzle plate the mouth is printed on
    if (name === 'smile') line(c, ink, INK.eye, 0.024, [[-0.1, my + 0.03], [0, my - 0.05], [0.1, my + 0.03]]);
    else if (name === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - 0.01, 0.026, 0.03); }
    else if (name === 'grit') { c.fillStyle = ink(INK.mouth); D2.rect(c, -0.085, my - 0.035, 0.17, 0.05, 0.02); c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -0.075, my - 0.022, 0.15, 0.026, 0.008); line(c, ink, INK.mouth, 0.01, [[-0.075, my - 0.009], [0.075, my - 0.009]], false); }
    else { const w = name === 'grin' ? 0.1 : 0.06, top = my + 0.012, bot = my - 0.04 - MZ[name]; c.fillStyle = ink(INK.mouth); c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.012, w * 0.5, 0.016); }
  }, 0.32, 0.2, `turtle mouth ${name}`, { layer: { depth: 0.5 }, soft: 0.1 });
  const mouth = K.faces(Object.keys(MZ), mouthP, { parent: headP, z: ZF + T + GAP, y: 0.0, name: 'turtle mouth', back: false, rim: 0.004 });
  // the medal (the prize-giving): a gold disc on a red ribbon at the neck
  const medal = pivot(neckBase, 0, -0.08, 0.16, 'turtle medal');
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink(INK.ribbon); D2.poly(c, [[-0.16, 0.36], [-0.06, 0.36], [0.02, 0.12], [-0.06, 0.1]]); D2.poly(c, [[0.16, 0.36], [0.06, 0.36], [-0.02, 0.12], [0.06, 0.1]]);
    c.fillStyle = ink(INK.goldDeep); D2.ell(c, 0, 0.0, 0.13, 0.13);
    c.fillStyle = ink(INK.gold); D2.ell(c, 0, 0.005, 0.1, 0.1);
    c.fillStyle = ink(INK.goldDeep, 'print'); const st = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.026 : 0.06; st.push([Math.cos(a) * r, 0.005 + Math.sin(a) * r]); } D2.poly(c, st);
  }, 0.42, 0.56, 'turtle medal', { layer: { depth: 0.6 } }), { parent: medal, name: 'turtle medal', rim: 0.008, lit: '#fff1c0' });
  medal.visible = false;

  const turtle = {
    group: g, inner, body, neckBase, neckYaw, head: headP, legs, rings, face, mouth, medal, expr: null, scale,
    setFace(name, open = false) { const f = TURTLE_FACES[name]; if (!f) throw new Error(`turtle: no expression "${name}"`); face.show(f.face); mouth.show(open ? f.talk : f.mouth); turtle.expr = name; turtle.mouthOpen = open; },
    /** p: neck 0..1 (how far the head is out; 1 = the long "쭉~"), headYaw / headPitch (+ down) / headRoll (deg), crawl
     *  (the walk phase, in steps), stride 0..1, bob (units), lean (deg, nose up +), medal (bool), swim (true: legs paddle) */
    pose(p = {}) {
      const ext = 0.12 + 0.55 * (p.neck ?? 0.35);
      rings.forEach((r, i) => { r.position.z = ext * (i + 1) / RINGS - 0.04; r.position.y = 0.02 * i; });
      headP.position.set(0, 0.1 + 0.03 * RINGS, ext + 0.18);
      neckBase.rotation.x = rad(-(p.headPitch ?? 0) * 0.4 - (p.lift ?? 0));
      neckYaw.rotation.y = rad(p.headYaw ?? 0);
      headP.rotation.set(rad((p.headPitch ?? 0) * 0.6), 0, rad(p.headRoll ?? 0));
      const ph = (p.crawl ?? 0) * Math.PI, s = p.stride ?? 0, sw = p.swim ? 1 : 0;
      legs.forEach((l, i) => { const diag = (i === 0 || i === 3) ? 0 : Math.PI; l.rotation.x = rad(s * 26 * Math.sin(ph + diag) + sw * 30 * Math.sin(ph * 2 + diag)); l.position.y = s * 0.05 * Math.max(0, Math.sin(ph + diag)); });
      bob.position.y = (p.bob ?? 0) + s * 0.025 * Math.abs(Math.sin(ph));
      body.rotation.x = -rad(p.lean ?? 0); body.rotation.z = rad(s * 2.2 * Math.sin(ph) + (p.roll ?? 0));
      tailP.rotation.y = rad(12 * Math.sin(ph * 0.5) * s);
      medal.visible = !!p.medal;
    },
    headPoint(x = 0, y = 0.12, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return headP.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  turtle.setFace('happy'); turtle.pose({});
  return turtle;
}
