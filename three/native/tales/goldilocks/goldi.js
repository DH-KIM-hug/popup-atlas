// 골디락스와 곰 세 마리 / Goldilocks: a paper model in code, built at a height of 1 and scaled (default 2.6 units, a little
// taller than baby bear). Golden curls are the saturated note of the film. Options: hair, frock and shoe colours.
//   body   a frontal card (a blue pinafore over a white blouse, the skirt flared) with its profile behind it (a T)
//   head   on a neck pivot: the back hair (a big curly card behind the head), a FACE card (replacement, one per eye kind)
//          with the bangs printed on it, a mouth plate on a short stand-off (replacement, one per mouth kind), the skull's
//          profile behind (hair), a red bow
//   limbs  arms on shoulder pivots, legs on hip pivots (socks, red shoes)
//   snag   a corner of the skirt pulled back (shown while it is caught on the window)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const GOLDI_FACES = {
  happy:    { eye: 'dot',     mouth: 'smile',  talk: 'open' },
  hum:      { eye: 'arc',     mouth: 'small',  talk: 'small' },
  curious:  { eye: 'big',     mouth: 'o',      talk: 'open' },
  awe:      { eye: 'shiny',   mouth: 'o',      talk: 'wow' },
  shy:      { eye: 'soft',    mouth: 'small',  talk: 'open' },
  hot:      { eye: 'squint',  mouth: 'tongue', talk: 'tongue' },
  cold:     { eye: 'squint',  mouth: 'wavy',   talk: 'teeth' },
  delight:  { eye: 'arc',     mouth: 'grin',   talk: 'grin' },
  whine:    { eye: 'worried', mouth: 'wavy',   talk: 'cry' },
  startled: { eye: 'wide',    mouth: 'o',      talk: 'wow' },
  sleepy:   { eye: 'half',    mouth: 'small',  talk: 'yawn' },
  asleep:   { eye: 'shut',    mouth: 'small',  talk: 'small' },
  wince:    { eye: 'squint',  mouth: 'wavy',   talk: 'cry' },
  scared:   { eye: 'wide',    mouth: 'wavy',   talk: 'cry' },
  sorry:    { eye: 'sad',     mouth: 'frown',  talk: 'open' },
  hopeful:  { eye: 'shiny',   mouth: 'smile',  talk: 'open' },
  chew:     { eye: 'arc',     mouth: 'chew',   talk: 'open' },
};

export function buildGoldi(H, { height = 2.6, hair = INK.hair, hairLit = INK.hairLit, hairDeep = INK.hairDeep, frock = INK.frock, frockDeep = INK.frockDeep, shoe = INK.shoe } = {}) {
  const K = actorKit(H, { T: 0.018, ppu: 980, edge: 0.004, edgeColor: '#f3e0c8', depth: 0.18, shade: '#3a2010', bump: 0.5 });
  const T = K.T, GAP = 0.007, g = new THREE.Group(); g.name = 'goldi';
  const root = pivot(g, 0, 0, 0, 'goldi root'); root.scale.setScalar(height);
  const hop = pivot(root, 0, 0, 0, 'goldi hop'), tilt = pivot(hop, 0, 0.3, 0, 'goldi tilt');
  const Y = (y) => y - 0.3;
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.18, blurPx: 7 }); };
  const ZB = 0.04;

  // ---- body: blouse, pinafore, flared skirt -------------------------------------------------------------------------------------
  const body = K.piece((c, ink) => {
    c.fillStyle = ink(INK.blouse); blob(c, sym([[0, 0.6], [0.08, 0.6], [0.12, 0.55], [0.11, 0.44], [0, 0.42]]));
    c.fillStyle = ink(frock); blob(c, sym([[0, 0.56], [0.065, 0.56], [0.09, 0.47], [0.1, 0.4], [0.2, 0.25], [0.22, 0.2], [0.12, 0.19], [0, 0.19]]));
    c.fillStyle = ink(INK.blouse); blob(c, sym([[0, 0.43], [0.07, 0.41], [0.085, 0.3], [0.06, 0.23], [0, 0.22]]));   // the apron
    c.fillStyle = ink(frockDeep, 'print'); D2.rect(c, -0.2, 0.2, 0.4, 0.012);
    c.fillStyle = ink(INK.ribbon, 'print'); D2.ell(c, 0, 0.555, 0.018, 0.012);
  }, 0.5, 0.45, 'goldi body', { layer: { depth: 0.8 } });
  K.card(body, { y: Y(0), z: ZB, parent: tilt, name: 'goldi body', back: flat(frockDeep) });
  const bodySide = K.card([[[0, 0.19], [0, 0.58], [-0.06, 0.6], [-0.1, 0.5], [-0.1, 0.4], [-0.17, 0.25], [-0.19, 0.19]], flat(P2.shade(frock, -0.04))], { y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: 'goldi body side' });
  // the snag: a corner of the skirt pulled back (to the window)
  const snag = K.card([[[0, 0], [0.1, 0.06], [0.42, 0.02], [0.44, -0.02], [0.1, -0.04]], flat(frock)], { parent: tilt, y: Y(0.24), z: ZB - 0.06, ry: PROFILE + Math.PI, x: 0.12, name: 'goldi snag' });
  snag.visible = false;

  // ---- legs ---------------------------------------------------------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 0.3);
    c.fillStyle = ink(INK.skin); ribbon(c, [[0, -0.1], [0, -0.2]], 0.05, 0.048);
    c.fillStyle = ink(INK.sock); ribbon(c, [[0, -0.17], [0, -0.26]], 0.056, 0.054);
    c.fillStyle = ink(shoe); D2.ell(c, 0.0, -0.278, 0.04, 0.022);
    c.translate(0, -0.3);
  }, 0.1, 0.32, 'goldi leg', { layer: { depth: 0.7 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.055, 0.3, ZB + 0.01, `goldi leg ${sd}`); K.card(legPiece, { parent: p, y: -0.3, name: `goldi leg ${sd}`, back: flat(INK.skinDeep) }); return p; });

  // ---- arms ---------------------------------------------------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.2);
    c.fillStyle = ink(INK.skin); ribbon(c, [[0, -0.02], [0.004, -0.11], [0, -0.17]], 0.042, 0.04);
    D2.ell(c, 0, -0.18, 0.026, 0.028);
    c.fillStyle = ink(INK.blouse); D2.ell(c, 0, -0.01, 0.045, 0.04);
    c.translate(0, -0.2);
  }, 0.1, 0.24, 'goldi arm', { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.115, Y(0.555), ZB + T + GAP + 0.02, `goldi arm ${sd}`); K.card(armPiece, { parent: p, y: -0.2, ry: sd * rad(26), name: `goldi arm ${sd}`, back: flat(INK.skinDeep, 0.02) }); return p; });

  // ---- head ---------------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(0.585), 0.02, 'goldi neck'), head = pivot(neck, 0, 0, 0, 'goldi head');
  const R = 0.155, CY = R * 1.0, ZF = 0.07;
  // the back hair: big golden curls
  const curls = (cx, cy, n, rr0, rr1) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * rr0 * (1 + 0.09 * Math.cos(a * 7)), cy + Math.sin(a) * rr1 * (1 + 0.09 * Math.cos(a * 7))]; });
  const hairBack = K.piece((c, ink) => {
    c.fillStyle = ink(hair); blob(c, curls(0, CY - 0.02, 28, R * 1.62, R * 1.55));
    c.fillStyle = ink(hairDeep, 'print'); for (let k = 0; k < 9; k++) { const a = -0.3 - k * 0.32; line(c, ink, hairDeep, 0.01, [[Math.cos(a) * R * 1.1, CY + Math.sin(a) * R * 1.1], [Math.cos(a) * R * 1.45, CY - 0.02 + Math.sin(a) * R * 1.4], [Math.cos(a + 0.2) * R * 1.5, CY - 0.04 + Math.sin(a + 0.2) * R * 1.45]]); line(c, ink, hairDeep, 0.01, [[-Math.cos(a) * R * 1.1, CY + Math.sin(a) * R * 1.1], [-Math.cos(a) * R * 1.45, CY - 0.02 + Math.sin(a) * R * 1.4], [-Math.cos(a + 0.2) * R * 1.5, CY - 0.04 + Math.sin(a + 0.2) * R * 1.45]]); }
  }, R * 3.6, R * 3.5, 'goldi hair', { layer: { depth: 0.8 } });
  K.card(hairBack, { parent: head, z: ZF - 0.05, name: 'goldi hair', back: flat(hairDeep) });
  const FACE = sym([[0, CY + R], [R * 0.62, CY + R * 0.88], [R * 0.95, CY + R * 0.35], [R * 0.96, CY - R * 0.2], [R * 0.75, CY - R * 0.68], [R * 0.38, CY - R * 0.96], [0, CY - R]]);
  const EX = R * 0.42, EYY = CY - R * 0.02;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EYY, hi = (r, dx = -0.007, dy = 0.009) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tilt, w = 0.009) => line(c, ink, '#c4882a', w, [[x - sx * 0.028, y + lift + tilt * 0.012], [x + sx * 0.028, y + lift - tilt * 0.012]], false);
    if (kind === 'arc') { line(c, ink, INK.eye, 0.011, [[x - 0.025, y - 0.006], [x, y + 0.02], [x + 0.025, y - 0.006]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.01, [[x - 0.025, y + 0.004], [x, y - 0.012], [x + 0.025, y + 0.004]]); return; }
    if (kind === 'squint') { line(c, ink, INK.eye, 0.011, [[x - sx * 0.022, y + 0.014], [x + sx * 0.02, y], [x - sx * 0.022, y - 0.014]], false); return; }
    if (kind === 'half') { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.006, 0.018, 0.012); line(c, ink, INK.eye, 0.01, [[x - 0.026, y + 0.002], [x + 0.026, y + 0.002]], false); return; }
    if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.03, 0.034); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, 0.016, 0.018); hi(0.006, -0.005, 0.008); brow(0.054, -0.2); return; }
    const r = kind === 'big' || kind === 'shiny' ? 0.025 : 0.021;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.9, r * 1.08);
    hi(kind === 'shiny' ? 0.01 : 0.007); if (kind === 'shiny') hi(0.005, 0.008, -0.01);
    if (kind === 'worried' || kind === 'sad') brow(0.044, 1.1);
    if (kind === 'big') brow(0.05, -0.2);
    if (kind === 'soft') line(c, ink, INK.eye, 0.008, [[x - 0.024, y + 0.026], [x + 0.024, y + 0.026]], false);
  };
  const EYES = [...new Set(Object.values(GOLDI_FACES).map((f) => f.eye))];
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.skin); blob(c, FACE);
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -R * 0.6, CY - R * 0.36, R * 0.16, R * 0.1); D2.ell(c, R * 0.6, CY - R * 0.36, R * 0.16, R * 0.1);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.fillStyle = ink(INK.skinDeep, 'print'); D2.ell(c, 0, CY - R * 0.28, 0.01, 0.007);
    // the bangs: curls across the brow
    c.fillStyle = ink(hair); blob(c, [[-R * 1.02, CY + R * 0.2], [-R * 0.9, CY + R * 0.75], [-R * 0.45, CY + R * 1.08], [0, CY + R * 1.12], [R * 0.45, CY + R * 1.08], [R * 0.9, CY + R * 0.75], [R * 1.02, CY + R * 0.2], [R * 0.78, CY + R * 0.42], [R * 0.5, CY + R * 0.36], [R * 0.25, CY + R * 0.48], [0, CY + R * 0.38], [-R * 0.25, CY + R * 0.48], [-R * 0.5, CY + R * 0.36], [-R * 0.78, CY + R * 0.42]]);
    c.fillStyle = ink(hairLit, 'print'); D2.ell(c, -R * 0.4, CY + R * 0.8, R * 0.22, R * 0.07, -0.3);
  }, 2.3 * R, 2.4 * R, `goldi face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(EYES, facePiece, { parent: head, z: ZF, name: 'goldi face', back: flat(hairDeep, 0.03) });
  const skull = K.card([[[0, CY - R * 0.6], [0, CY + R * 1.1], [-R * 0.7, CY + R * 1.1], [-R * 1.3, CY + R * 0.4], [-R * 1.35, CY - R * 0.8], [-R * 0.6, CY - R * 1.2]], flat(hair)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: 'goldi skull' });
  const collar = K.card([sym([[0, 0.05], [0.035, 0.05], [0.04, -0.02], [0, -0.02]]), flat(INK.skin, 0.03)], { parent: tilt, y: Y(0.585), z: 0.0, name: 'goldi neck card', back: flat(INK.skinDeep, 0.03), rim: 0.003 });
  slotted(9500, bodySide, skull, collar);
  // a red bow on top
  const bow = K.piece((c, ink) => { c.fillStyle = ink(INK.ribbon); blob(c, [[0, 0], [-0.07, 0.04], [-0.075, -0.035], [0, 0], [0.075, -0.035], [0.07, 0.04]]); D2.ell(c, 0, 0, 0.02, 0.02); }, 0.18, 0.1, 'goldi bow', { layer: { depth: 0.6 } });
  K.card(bow, { parent: head, y: CY + R * 1.12, z: ZF - 0.01, rz: rad(-12), x: R * 0.35, name: 'goldi bow' });
  // the mouth plate
  const MOUTHS = [...new Set(Object.values(GOLDI_FACES).flatMap((f) => [f.mouth, f.talk]))];
  const MW = R * 0.36, MY = CY - R * 0.6, MZ = ZF + 0.02;
  const mouthPiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.skin); blob(c, sym([[0, MW * 0.55], [MW * 0.7, MW * 0.5], [MW, 0.0], [MW * 0.7, -MW * 0.62], [0, -MW * 0.7]]));
    const my = 0;
    if (kind === 'smile') line(c, ink, INK.mouth, 0.009, [[-0.026, my + 0.006], [0, my - 0.014], [0.026, my + 0.006]]);
    else if (kind === 'small') line(c, ink, INK.mouth, 0.009, [[-0.012, my + 0.002], [0, my - 0.006], [0.012, my + 0.002]]);
    else if (kind === 'frown') line(c, ink, INK.mouth, 0.009, [[-0.022, my - 0.012], [0, my + 0.004], [0.022, my - 0.012]]);
    else if (kind === 'wavy') line(c, ink, INK.mouth, 0.008, [[-0.03, my - 0.004], [-0.015, my + 0.006], [0, my - 0.004], [0.015, my + 0.006], [0.03, my - 0.004]], false);
    else if (kind === 'chew') line(c, ink, INK.mouth, 0.009, [[-0.024, my], [-0.008, my - 0.01], [0.008, my], [0.024, my - 0.01]], false);
    else {
      const w = { o: 0.012, open: 0.02, wow: 0.016, grin: 0.03, tongue: 0.022, teeth: 0.026, cry: 0.026, yawn: 0.022 }[kind] || 0.02;
      const hgt = { o: 0.014, open: 0.016, wow: 0.024, grin: 0.02, tongue: 0.02, teeth: 0.012, cry: 0.018, yawn: 0.034 }[kind] || 0.016;
      c.fillStyle = ink(INK.mouth);
      if (kind === 'grin') { c.beginPath(); c.moveTo(-w, my + 0.006); c.lineTo(w, my + 0.006); c.bezierCurveTo(w, my - hgt * 1.4, -w, my - hgt * 1.4, -w, my + 0.006); c.closePath(); c.fill(); }
      else D2.ell(c, 0, my - hgt * 0.3, w, hgt * 0.6 + 0.004);
      if (kind === 'teeth') { c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -w * 0.8, my - 0.006, w * 1.6, 0.008); }
      if (kind === 'tongue') { c.fillStyle = ink(INK.tongue); D2.ell(c, 0, my - hgt * 0.75, w * 0.6, hgt * 0.5); }
      else if (kind !== 'o' && kind !== 'teeth') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - hgt * 0.6, w * 0.5, 0.006); }
    }
  }, MW * 2.2, MW * 1.6, `goldi mouth ${kind}`, { layer: { depth: 0.6 }, soft: 0.1 });
  const mouth = K.faces(MOUTHS, mouthPiece, { parent: head, z: MZ, y: MY, name: 'goldi mouth', back: flat(INK.skinDeep, 0.02) });

  const goldi = {
    group: g, root, hop, tilt, neck, head, arms, legs, face, mouth, snag, height, expr: null,
    setFace(n, open = false) { const f = GOLDI_FACES[n]; if (!f) throw new Error(`goldi: no expression "${n}"`); face.show(f.eye); mouth.show(open ? f.talk : f.mouth); goldi.expr = n; },
    /** pose: y (world units), lean / sway, headYaw / headPitch / headRoll, armL / armR [swing, in], step (-1..1), sit (0..1). */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] / height : 0, (p.y ?? 0) / height, p.shake ? p.shake[1] / height : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(-3 + (p.headPitch ?? 0)) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(8) - sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0, sit = p.sit ?? 0, kick = p.kick ?? 0;
      legs[0].rotation.x = -rad(30) * st - rad(84) * sit + rad(18) * kick; legs[1].rotation.x = rad(30) * st - rad(84) * sit - rad(18) * kick;
      snag.visible = !!p.snag;
    },
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    hipY: 0.3 * height, clips: () => clips(g),
  };
  goldi.setFace('happy'); goldi.pose({});
  return goldi;
}
