// 진저브레드맨 / the cast: paper models built in code (no generated images), in the lion/mouse manner (papercraft
// mechanisms.md section 12): a frontal card with its profile card right behind it (a T), limbs on pivots, a head on a
// neck pivot, and REPLACEMENT face cards, one per expression (and one more per expression with the mouth open, shown on
// the loud samples of the clip). Every model faces +z. Three builders with options, ready for a shared cast library:
//   buildPerson(H, opts)  granny, grandpa, the two threshers, the two mowers (one model, options: colours, hair, cap,
//                         beard, glasses, apron, a tool in the hand)
//   buildCookie(H, opts)  the gingerbread man: a thick cookie card with piped icing; his face, buttons and sugar shoes
//                         appear as granny puts them on; bitten states for the end
//   buildBeast(H, kind)   cow, pig, fox (one quadruped: a profile body with a chest and a rump card across it, four
//                         legs on pivots, a head with replacement faces, a tail)
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;
const fur = (col, k = 0.05, sh = '#3a2418') => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade(sh, { alpha: 0.18, blurPx: 7 }); };
const circle = (r, cx = 0, cy = 0, n = 28) => Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * Math.PI * 2) * r, cy + Math.sin(i / n * Math.PI * 2) * r]);

// ---- eyes and mouths, shared by every face (drawn on a face card, y up) -------------------------------------------------
function eyePair(c, ink, kind, ex, ey, r, { lid = '#5a3a2a', col = INK.eye } = {}) {
  for (const sx of [-1, 1]) {
    const x = sx * ex, y = ey;
    if (kind === 'arc') { line(c, ink, col, r * 0.55, [[x - r * 1.1, y - r * 0.35], [x, y + r * 0.9], [x + r * 1.1, y - r * 0.35]]); continue; }
    if (kind === 'shut') { line(c, ink, col, r * 0.5, [[x - r * 1.1, y + r * 0.3], [x, y - r * 0.4], [x + r * 1.1, y + r * 0.3]]); continue; }
    if (kind === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, r * 1.35, r * 1.5); c.fillStyle = ink(col, 'print'); D2.ell(c, x, y - r * 0.1, r * 0.75, r * 0.85); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - r * 0.25, y + r * 0.3, r * 0.28, r * 0.28); continue; }
    c.fillStyle = ink(col, 'print'); D2.ell(c, x, y, r * 0.85, r);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - r * 0.28, y + r * 0.35, r * 0.3, r * 0.3);
    if (kind === 'sly' || kind === 'soft') { c.fillStyle = ink(lid, 'print'); c.beginPath(); c.ellipse(x, y + (kind === 'sly' ? r * 0.2 : r * 0.35), r * 1.05, r * 0.75, 0, Math.PI * 0.98, Math.PI * 2.02); c.fill(); }
  }
}
function mouthArt(c, ink, kind, mx, my, w) {
  if (kind === 'smile') { line(c, ink, INK.eye, w * 0.22, [[mx - w, my + w * 0.25], [mx, my - w * 0.45], [mx + w, my + w * 0.25]]); return; }
  if (kind === 'flat') { line(c, ink, INK.eye, w * 0.2, [[mx - w * 0.7, my - w * 0.05], [mx, my + w * 0.08], [mx + w * 0.7, my - w * 0.05]]); return; }
  if (kind === 'small') { line(c, ink, INK.eye, w * 0.2, [[mx - w * 0.45, my + w * 0.1], [mx, my - w * 0.15], [mx + w * 0.45, my + w * 0.1]]); return; }
  const k = { o: [0.42, 0.5], open: [0.62, 0.48], grin: [1.0, 0.62], big: [0.7, 0.8], pant: [0.6, 0.62] }[kind] || [0.6, 0.5];
  c.fillStyle = ink(INK.mouth);
  if (kind === 'grin') { c.beginPath(); c.moveTo(mx - w * k[0], my + w * 0.2); c.lineTo(mx + w * k[0], my + w * 0.2); c.bezierCurveTo(mx + w * k[0], my - w * k[1] * 1.3, mx - w * k[0], my - w * k[1] * 1.3, mx - w * k[0], my + w * 0.2); c.closePath(); c.fill(); }
  else D2.ell(c, mx, my - w * 0.05, w * k[0], w * k[1] * 0.75);
  c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, mx, my - w * k[1] * 0.45, w * k[0] * 0.55, w * 0.16);
}

// ---- people ---------------------------------------------------------------------------------------------------------------
/** Expressions: eyes + mouth (closed) + mouth (talking). The emotions of the lines: none, happy, toneup, tonedown; and pant (running). */
export const PERSON_FACES = {
  none: ['dot', 'small', 'open'], happy: ['arc', 'smile', 'grin'], toneup: ['wide', 'o', 'big'], tonedown: ['soft', 'flat', 'open'], pant: ['shut', 'pant', 'pant'], look: ['dot', 'smile', 'open'],
};
export function buildPerson(H, o = {}) {
  const O = { name: 'person', coat: '#7a5ea8', trim: '#f3e6d0', apron: null, skirt: true, legs: '#5a4a44', shoes: '#4a3428', hair: '#d8d4cc', style: 'bun', cap: null, scarf: null, beard: false, glasses: false, tool: null, s: 1, ...o };
  const K = actorKit(H, { T: 0.045, ppu: 170, edge: 0.012, edgeColor: P2.shade(O.coat, 0.3), depth: 0.4, shade: '#3a2418' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = O.name;
  const inner = new THREE.Group(); inner.scale.setScalar(O.s); g.add(inner);
  const hop = pivot(inner, 0, 0, 0, `${O.name} hop`), HIP = 0.92, tilt = pivot(hop, 0, HIP, 0, `${O.name} tilt`);
  // legs: profile cards on the hips (they swing in the walking plane), the shoe pointing forward
  // legs: frontal cards on the hips (they read from the front and the three-quarter view), a rounded shoe
  const legPiece = K.piece((c, ink) => {
    c.fillStyle = ink(O.legs); ribbon(c, [[0, 0.92], [0.0, 0.5], [0.0, 0.16]], 0.27, 0.23);
    c.fillStyle = ink(O.shoes); blob(c, [[-0.17, 0.0], [-0.18, 0.12], [-0.08, 0.2], [0.08, 0.2], [0.18, 0.12], [0.17, 0.0]]);
    c.fillStyle = ink(P2.shade(O.shoes, 0.25), 'print'); D2.ell(c, -0.05, 0.13, 0.06, 0.025);
  }, 0.5, 1.0, `${O.name} leg`, { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.19, HIP, 0.02, `${O.name} leg ${sd}`); K.card(legPiece, { parent: p, y: -HIP, ry: sd * rad(12), name: `${O.name} leg ${sd}`, back: fur(P2.shade(O.legs, -0.1)) }); return p; });
  // the body: a coat (or a dress and apron) as a frontal card, its profile right behind it
  const ZB = 0.12, hem = O.skirt ? 0.66 : 0.5;
  const bodyPiece = K.piece((c, ink) => {
    c.fillStyle = ink(O.coat); blob(c, sym([[0, 2.06], [0.3, 2.03], [0.43, 1.9], [0.42, 1.6], [0.38, 1.36], [hem - 0.06, 1.0], [hem, 0.78], [0, 0.74]]));
    if (O.apron) { c.fillStyle = ink(O.apron); blob(c, sym([[0, 1.62], [0.22, 1.6], [0.26, 1.36], [0.4, 1.02], [0.44, 0.82], [0, 0.8]])); c.fillStyle = ink(P2.shade(O.apron, -0.12), 'print'); D2.rect(c, -0.4, 1.33, 0.8, 0.05, 0.02); }
    else { c.fillStyle = ink(O.trim); D2.rect(c, -0.03, 0.8, 0.06, 1.2, 0.02); c.fillStyle = ink(P2.shade(O.coat, -0.25), 'print'); for (const y of [1.75, 1.5, 1.25]) D2.ell(c, 0.1, y, 0.04, 0.04); D2.rect(c, -0.4, 1.3, 0.8, 0.07, 0.02); }
    if (O.scarf) { c.fillStyle = ink(O.scarf); blob(c, sym([[0, 2.1], [0.26, 2.08], [0.3, 1.94], [0, 1.9]])); D2.rect(c, 0.08, 1.55, 0.13, 0.4, 0.04); }
  }, 1.4, 2.2, `${O.name} body`, { layer: { depth: 0.9 } });
  K.card(bodyPiece, { y: -HIP, z: ZB, parent: tilt, name: `${O.name} body`, back: fur(P2.shade(O.coat, -0.12)) });
  const SIDE = [[0, 0.76], [0, 2.02], [-0.18, 2.04], [-0.36, 1.92], [-0.42, 1.5], [-0.46, 1.0], [-0.52, 0.78]];
  const bodySide = K.card([SIDE, fur(P2.shade(O.coat, -0.06))], { y: -HIP, z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${O.name} body side` });
  // arms on shoulder pivots, turned a little about their length (they read from the side too)
  const armPiece = K.piece((c, ink) => {
    c.fillStyle = ink(O.coat); ribbon(c, [[0, 0.86], [0.02, 0.5], [0, 0.2]], 0.24, 0.2);
    c.fillStyle = ink(O.trim); D2.rect(c, -0.11, 0.17, 0.22, 0.07, 0.03);
    c.fillStyle = ink(INK.skin); D2.ell(c, 0, 0.1, 0.1, 0.1);
  }, 0.34, 0.95, `${O.name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.47, 1.9 - HIP, ZB + T + GAP + 0.03, `${O.name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.86, ry: sd * rad(30), name: `${O.name} arm ${sd}`, back: fur(P2.shade(O.coat, -0.1)) }); return p; });
  // a tool in the right hand: a flail (threshers) or a scythe (mowers)
  let tool = null;
  if (O.tool) {
    const tp = O.tool === 'flail'
      ? K.piece((c, ink) => { c.fillStyle = ink('#9a7048'); ribbon(c, [[0, 0.1], [0, 1.4]], 0.07, 0.06); c.fillStyle = ink('#7a5236'); ribbon(c, [[0, 1.42], [0.18, 1.62], [0.5, 1.75]], 0.09, 0.08); }, 1.2, 1.9, `${O.name} flail`, { layer: { depth: 0.5 } })
      : K.piece((c, ink) => { c.fillStyle = ink('#9a7048'); ribbon(c, [[0, 0.0], [0.05, 1.0], [0.0, 2.0]], 0.07, 0.06); c.fillStyle = ink('#b8bcc4'); blob(c, [[0.0, 1.92], [0.32, 2.0], [0.7, 1.9], [0.95, 1.7], [0.6, 1.8], [0.2, 1.84]]); }, 2.0, 2.2, `${O.name} scythe`, { layer: { depth: 0.5 } });
    tool = pivot(arms[1], 0, 0.1, 0.06, `${O.name} tool`);
    K.card(tp, { parent: tool, y: -0.5, ry: PROFILE, name: `${O.name} ${O.tool}`, back: fur('#8a6040') });
  }
  // the head: replacement face cards, the skull's profile behind them (a T), the hair behind
  const neck = pivot(tilt, 0, 2.02 - HIP, 0.04, `${O.name} neck`), head = pivot(neck, 0, 0, 0, `${O.name} head`);
  const ZF = 0.14, FY = 0.58, R = 0.5;
  const faceArt = (expr, open) => (c, ink) => {
    const [eyes, shut, talk] = PERSON_FACES[expr];
    c.translate(0, FY);
    if (O.style === 'bun' || O.style === 'short' || O.style === 'bald') { c.fillStyle = ink(O.hair); blob(c, circle(R + 0.06, 0, 0.04, 24)); }
    c.fillStyle = ink(INK.skin); blob(c, circle(R, 0, 0, 30));
    if (O.style === 'bun') { c.fillStyle = ink(O.hair); blob(c, [[-0.5, 0.12], [-0.42, 0.38], [-0.18, 0.52], [0.18, 0.52], [0.42, 0.38], [0.5, 0.12], [0.3, 0.3], [0, 0.36], [-0.3, 0.3]]); }
    if (O.style === 'short') { c.fillStyle = ink(O.hair); blob(c, [[-0.52, 0.05], [-0.46, 0.36], [-0.2, 0.54], [0.2, 0.54], [0.46, 0.36], [0.52, 0.05], [0.36, 0.26], [0.05, 0.3], [-0.3, 0.24]]); }
    if (O.style === 'bald') { c.fillStyle = ink(O.hair); blob(c, [[-0.53, -0.1], [-0.56, 0.12], [-0.44, 0.24], [-0.4, 0.05]]); blob(c, [[0.53, -0.1], [0.56, 0.12], [0.44, 0.24], [0.4, 0.05]]); }
    if (O.cap) { c.fillStyle = ink(O.cap); blob(c, [[-0.56, 0.12], [-0.5, 0.42], [-0.22, 0.6], [0.22, 0.6], [0.5, 0.42], [0.56, 0.12]]); c.fillStyle = ink(P2.shade(O.cap, 0.2), 'print'); D2.rect(c, -0.56, 0.1, 1.12, 0.1, 0.04); c.fillStyle = ink(P2.shade(O.cap, -0.15)); D2.ell(c, 0, 0.66, 0.1, 0.1); }
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.3, -0.12, 0.09, 0.06); D2.ell(c, 0.3, -0.12, 0.09, 0.06);
    eyePair(c, ink, eyes, 0.19, 0.04, 0.055);
    const brow = O.style === 'bald' || O.beard ? '#f2efe8' : P2.shade(O.hair, -0.3);
    if (eyes === 'wide') for (const sx of [-1, 1]) line(c, ink, brow, 0.04, [[sx * 0.12, 0.2], [sx * 0.27, 0.23]], false);
    if (eyes === 'soft') for (const sx of [-1, 1]) line(c, ink, brow, 0.04, [[sx * 0.11, 0.2], [sx * 0.27, 0.15]], false);
    if (O.glasses) { c.strokeStyle = ink('#6a4a3a', 'print'); c.lineWidth = 0.022; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(sx * 0.19, 0.04, 0.12, 0.1, 0, 0, Math.PI * 2); c.stroke(); } line(c, ink, '#6a4a3a', 0.02, [[-0.07, 0.06], [0.07, 0.06]], false); }
    c.fillStyle = ink(INK.skinDeep, 'print'); D2.ell(c, 0, -0.06, 0.06, 0.05);
    const mk = open ? talk : shut;
    if (O.beard) { c.fillStyle = ink('#f4f1ea'); blob(c, [[-0.36, -0.12], [-0.3, -0.42], [0, -0.58], [0.3, -0.42], [0.36, -0.12], [0.16, -0.2], [0, -0.14], [-0.16, -0.2]]); }
    mouthArt(c, ink, mk, 0, -0.24, 0.1);
    if (O.beard) { c.fillStyle = ink('#f8f6f0'); blob(c, [[-0.24, -0.16], [-0.12, -0.1], [0, -0.13], [0.12, -0.1], [0.24, -0.16], [0.12, -0.2], [0, -0.17], [-0.12, -0.2]]); }
    c.translate(0, -FY);
  };
  const names = []; for (const e of Object.keys(PERSON_FACES)) names.push(e, e + '_o');
  const face = K.faces(names, (n) => K.piece(faceArt(n.replace('_o', ''), n.endsWith('_o')), 1.3, 1.35, `${O.name} face ${n}`, { layer: { depth: 0.8 } }), { parent: head, z: ZF, y: 0, name: `${O.name} face`, back: fur(O.hair) });
  const skull = K.card([[[0, FY - 0.42], [0, FY + 0.5], [-0.25, FY + 0.46], [-0.44, FY + 0.25], [-0.46, FY - 0.08], [-0.3, FY - 0.36]], (P) => {
    fur(O.cap || O.hair, 0.04)(P); P.layer((c) => D2.ell(c, -0.12, FY - 0.04, 0.07, 0.1), INK.skinDeep, { depth: 0.5 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${O.name} skull` });
  if (O.style === 'bun' && !O.cap) {
    const bun = K.piece((c, ink) => { c.fillStyle = ink(O.hair); D2.ell(c, 0, 0.17, 0.2, 0.17); c.fillStyle = ink(P2.shade(O.hair, -0.12), 'print'); line(c, ink, P2.shade(O.hair, -0.2), 0.02, [[-0.12, 0.17], [0, 0.24], [0.12, 0.17]]); }, 0.46, 0.38, `${O.name} bun`, { layer: { depth: 0.6 } });
    K.card(bun, { parent: head, y: FY + 0.43, z: ZF - 0.16, name: `${O.name} bun`, back: fur(O.hair) });
  }
  const collar = K.card([sym([[0, 0.2], [0.12, 0.19], [0.13, 0.0], [0, 0.0]]), fur(INK.skinDeep, 0.03)], { parent: tilt, y: 1.86 - HIP, z: 0.0, name: `${O.name} neck card`, back: fur(INK.skinDeep), rim: 0.006 });
  slotted(8100 + Math.round(Math.random() * 800), bodySide, skull, collar);
  const P = {
    group: g, hop, tilt, neck, head, arms, legs, tool, face, expr: null, H: 3.3 * O.s, headY: (2.02 + FY) * O.s,
    setFace(name, open = false) { if (!PERSON_FACES[name]) throw new Error(`${O.name}: no expression "${name}"`); face.show(open ? name + '_o' : name); P.expr = name; },
    /** p: y, lean, sway, headYaw, headPitch, headRoll (deg), armL / armR [swing, out] (deg), legL / legR (deg, + forward), tool (deg). */
    pose(p = {}) {
      hop.position.set(0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.7, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-40, a[0])), 0, sd * rad(7) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      legs[0].rotation.x = -rad(p.legL ?? 0); legs[1].rotation.x = -rad(p.legR ?? 0);
      if (tool) tool.rotation.x = -rad(p.tool ?? 20);
    },
    headPoint(x = 0, y = 0, z = 0.1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, FY + y, ZF + z)); },
    clips: () => clips(g),
  };
  P.setFace('none'); P.pose({});
  return P;
}

// ---- the gingerbread man ----------------------------------------------------------------------------------------------------
export const COOKIE_FACES = { blank: 1, mouth: 1, none: 1, happy: 1, toneup: 1, oops: 1 };
export function buildCookie(H) {
  const K = actorKit(H, { T: 0.07, ppu: 300, edge: 0.012, edgeColor: '#dea06a', depth: 0.45, shade: '#4a2810' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = 'gingerbread man';
  const hop = pivot(g, 0, 0, 0, 'cookie hop'), HIP = 0.52, tilt = pivot(hop, 0, HIP, 0, 'cookie tilt');
  const dough = (P) => { P.gradient(INK.cookieDeep, INK.cookieLit, 0.3); P.marks('dot', { color: '#8a4a1e', alpha: 0.35, size: 0.012, density: 0.5 }); P.innerShade('#4a2810', { alpha: 0.26, blurPx: 6 }); };
  const icing = (c, ink, pts, w = 0.028) => { c.strokeStyle = ink(INK.icing, 'print'); c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
  const zig = (x0, x1, y, n = 5, a = 0.03) => Array.from({ length: n * 2 + 1 }, (_, i) => [x0 + (x1 - x0) * i / (n * 2), y + (i % 2 ? a : -a)]);
  // the torso: whole, or bitten off at the bottom (replacement cards)
  const TORSO = sym([[0, 1.08], [0.2, 1.06], [0.29, 0.95], [0.27, 0.72], [0.24, 0.52], [0, 0.48]]);
  const BITTEN = [[-0.2, 1.06], [0, 1.08], [0.2, 1.06], [0.29, 0.95], [0.28, 0.82], [0.2, 0.86], [0.13, 0.78], [0.05, 0.84], [-0.04, 0.76], [-0.12, 0.83], [-0.2, 0.77], [-0.28, 0.84], [-0.29, 0.95]];
  const torsoPiece = (bit) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.cookie); blob(c, bit ? BITTEN : TORSO, bit ? 0.6 : 1);
    icing(c, ink, zig(-0.2, 0.2, 1.0, 4, 0.025));
    if (!bit) icing(c, ink, zig(-0.19, 0.19, 0.58, 4, 0.025));
  }, 0.7, 1.12, `cookie torso ${bit ? 'bitten' : 'whole'}`, { layer: { depth: 1.0 }, soft: 0.2 });
  const torso = K.faces(['whole', 'bitten'], (n) => torsoPiece(n === 'bitten'), { parent: tilt, y: -HIP, z: 0.06, name: 'cookie torso', back: dough });
  const torsoSide = K.card([[[0.0, 0.5], [0.0, 1.06], [-0.1, 1.06], [-0.13, 0.9], [-0.12, 0.6], [-0.08, 0.5]], dough], { parent: tilt, y: -HIP, z: 0.06 - T / 2 - GAP, ry: PROFILE, name: 'cookie torso side' });
  // candy buttons: three small cut discs, on when granny presses them on
  const buttons = new THREE.Group(); buttons.name = 'cookie buttons'; tilt.add(buttons);
  [[0.92, INK.candyR], [0.78, INK.candyG], [0.64, INK.candyY]].forEach(([y, col], i) => {
    K.card([circle(0.045, 0, 0.045, 16), (P) => { P.fill(col); P.layer((c) => D2.ell(c, -0.012, 0.06, 0.014, 0.012), '#ffffff', { depth: 0.3 }); }], { parent: buttons, y: y - HIP - 0.045, z: 0.06 + T + 0.004, name: `cookie button ${i}`, back: false, rim: 0.004, thick: 0.02 });
  });
  // arms and legs on pivots (they swing in the cookie's own plane and forward)
  const limb = (len, w, name, shoe = false) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.cookie); ribbon(c, [[0, len], [0, len * 0.5], [0, 0.07]], w, w * 0.92);
    icing(c, ink, zig(-w * 0.36, w * 0.36, shoe ? 0.2 : 0.12, 2, 0.02), 0.022);
    if (shoe) { c.fillStyle = ink(INK.icing); blob(c, [[-w * 0.5, 0.0], [-w * 0.52, 0.1], [0, 0.14], [w * 0.52, 0.1], [w * 0.5, 0.0]]); }
  }, w + 0.1, len + 0.08, name, { layer: { depth: 0.8 }, soft: 0.18 });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.12, HIP + 0.02, 0.06, `cookie leg ${sd}`); const f = K.faces(['plain', 'shoe'], (n) => limb(0.5, 0.2, `cookie leg ${n}`, n === 'shoe'), { parent: p, y: -0.5, name: `cookie leg ${sd}`, back: dough }); p.userData.f = f; return p; });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.24, 0.98 - HIP, 0.06 + T * 0.5 + GAP, `cookie arm ${sd}`); K.card(limb(0.4, 0.17, 'cookie arm'), { parent: p, y: -0.38, rz: 0, name: `cookie arm ${sd}`, back: dough }); return p; });
  // the head: a cookie disc on a neck pivot, one replacement disc per face (blank, mouth only, then the whole face)
  const neck = pivot(tilt, 0, 1.04 - HIP, 0.07, 'cookie neck'), head = pivot(neck, 0, 0, 0, 'cookie head');
  const HR = 0.3, HY = 0.28;
  const headArt = (n, open, bit) => (c, ink) => {
    c.translate(0, HY);
    c.fillStyle = ink(INK.cookie);
    if (bit) blob(c, [[-0.3, 0.02], [-0.25, 0.18], [-0.1, 0.29], [0.1, 0.29], [0.25, 0.18], [0.3, 0.02], [0.22, -0.06], [0.14, 0.02], [0.05, -0.07], [-0.05, 0.01], [-0.14, -0.08], [-0.22, 0.0]], 0.7);
    else blob(c, circle(HR, 0, 0, 30));
    if (n !== 'blank' && n !== 'mouth') {
      // A scalloped icing hairline on the baked side, clear of the bite.
      const icing = Array.from({length: 45}, (_, i) => {
        const a = 0.21 + i * (Math.PI - 0.42) / 44, r = 0.25 + 0.014 * Math.cos(14*a);
        return [r * Math.cos(a), r * Math.sin(a)];
      });
      line(c, ink, INK.icing, 0.021, icing, false);
      const kind = { none: 'dot', happy: 'dot', toneup: 'wide', oops: 'dot' }[n] || 'dot';
      for (const sx of [-1, 1]) { const x = sx * 0.105, y = 0.07; if (kind === 'wide') { c.fillStyle = ink(INK.icing); D2.ell(c, x, y, 0.07, 0.078); } c.fillStyle = ink(INK.raisin); D2.ell(c, x, y, 0.045, 0.055); c.fillStyle = ink('#7a5444', 'print'); D2.ell(c, x - 0.012, y + 0.018, 0.013, 0.011); }
      if (n === 'oops') for (const sx of [-1, 1]) line(c, ink, INK.icing, 0.022, [[sx * 0.06, 0.17], [sx * 0.15, 0.14]], false);
    }
    if (n !== 'blank' && !bit) {
      if (open) { c.fillStyle = ink(INK.mouth); if (n === 'toneup' || n === 'oops') D2.ell(c, 0, -0.1, 0.06, 0.07); else { c.beginPath(); c.moveTo(-0.12, -0.06); c.lineTo(0.12, -0.06); c.bezierCurveTo(0.12, -0.2, -0.12, -0.2, -0.12, -0.06); c.closePath(); c.fill(); } c.strokeStyle = ink(INK.icing, 'print'); c.lineWidth = 0.024; c.beginPath(); c.moveTo(-0.13, -0.06); c.lineTo(0.13, -0.06); c.stroke(); }
      else if (n === 'oops') line(c, ink, INK.icing, 0.03, [[-0.08, -0.12], [-0.03, -0.09], [0.03, -0.12], [0.08, -0.09]], false);
      else line(c, ink, INK.icing, 0.034, [[-0.14, -0.04], [0, -0.16], [0.14, -0.04]]);
    }
    c.fillStyle = ink(INK.candyR, 'print'); if (n !== 'blank' && n !== 'mouth' && !bit) { D2.ell(c, -0.2, -0.06, 0.04, 0.03); D2.ell(c, 0.2, -0.06, 0.04, 0.03); }
    c.translate(0, -HY);
  };
  const hn = []; for (const n of Object.keys(COOKIE_FACES)) { hn.push(n); if (n !== 'blank' && n !== 'mouth') hn.push(n + '_o'); } hn.push('bit');
  const face = K.faces(hn, (n) => K.piece(headArt(n.replace('_o', ''), n.endsWith('_o'), n === 'bit'), 0.7, 0.66, `cookie head ${n}`, { layer: { depth: 1.0 }, soft: 0.2 }), { parent: head, z: 0, name: 'cookie head', back: dough });
  const skull = K.card([[[0, HY - 0.28], [0, HY + 0.28], [-0.08, HY + 0.24], [-0.12, HY], [-0.08, HY - 0.24]], dough], { parent: head, z: -T / 2 - GAP, ry: PROFILE, name: 'cookie skull' });
  slotted(8901, torsoSide, skull);
  const M = {
    group: g, hop, tilt, neck, head, arms, legs, buttons, expr: null, bite: 0, H: 1.62, headY: 1.04 + HY,
    setFace(name, open = false) {
      if (M.bite >= 3) { face.show('bit'); return; }
      if (!COOKIE_FACES[name]) throw new Error(`cookie: no face "${name}"`);
      face.show(open && name !== 'blank' && name !== 'mouth' ? name + '_o' : name); M.expr = name;
    },
    /** decorations: { buttons, shoes } on or off. */
    deco({ buttons: b = true, shoes = true } = {}) { buttons.visible = b; for (const l of legs) l.userData.f.show(shoes ? 'shoe' : 'plain'); },
    /** 0 whole, 1 the legs gone, 2 only the head, 3 half the head, 4 gone. */
    setBite(k) {
      M.bite = k; g.visible = k < 4;
      for (const l of legs) l.visible = k < 1;
      torso.show(k >= 1 ? 'bitten' : 'whole'); for (const c of Object.values(torso.cards)) c.visible = false; if (k < 2) torso.cards[torso.now].visible = true;
      torsoSide.visible = k < 2; buttons.visible = buttons.visible && k < 1; for (const a of arms) a.visible = k < 2;
    },
    pose(p = {}) {
      hop.position.set(0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0); head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      arms[0].rotation.set(-rad(p.armL?.[0] ?? 0), 0, -rad(18 + (p.armL?.[1] ?? 0)), 'ZXY'); arms[1].rotation.set(-rad(p.armR?.[0] ?? 0), 0, rad(18 + (p.armR?.[1] ?? 0)), 'ZXY');
      legs[0].rotation.set(-rad(p.legL ?? 0), 0, -rad(6 + (p.splitL ?? 0))); legs[1].rotation.set(-rad(p.legR ?? 0), 0, rad(6 + (p.splitR ?? 0)));
    },
    headPoint(x = 0, y = 0, z = 0.08, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, HY + y, z)); },
    clips: () => clips(g),
  };
  M.setFace('none'); M.pose({}); M.deco();
  return M;
}

// ---- cow, pig, fox: one quadruped --------------------------------------------------------------------------------------------
const BEASTS = {
  cow: { L: 3.3, top: 2.25, belly: 1.1, leg: 1.0, wide: 0.95, col: INK.cow, deep: '#ddd6cc', leg2: INK.cow, hoof: INK.hoof, face: 'cow', tail: 'tuft', s: 1 },
  pig: { L: 2.3, top: 1.45, belly: 0.5, leg: 0.48, wide: 0.9, col: INK.pig, deep: INK.pigDeep, leg2: INK.pig, hoof: '#c9776f', face: 'pig', tail: 'curl', s: 1 },
  fox: { L: 2.3, top: 1.3, belly: 0.66, leg: 0.68, wide: 0.6, col: INK.fox, deep: INK.foxDeep, leg2: INK.foxDark, hoof: INK.foxDark, face: 'fox', tail: 'brush', s: 1 },
};
export const BEAST_FACES = { none: ['dot', 'shut'], happy: ['arc', 'grin'], toneup: ['wide', 'open'], tonedown: ['sly', 'shut'], chew: ['dot', 'chew'] };
export function buildBeast(H, kind, o = {}) {
  const B = { ...BEASTS[kind], ...o };
  const K = actorKit(H, { T: 0.05, ppu: 150, edge: 0.012, edgeColor: P2.shade(B.col, 0.2), depth: 0.45, shade: '#3a2418' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = kind;
  const hop = pivot(g, 0, 0, 0, `${kind} hop`), CY = (B.top + B.belly) / 2, tilt = pivot(hop, 0, CY, 0, `${kind} tilt`);
  const L = B.L, Y = (y) => y - CY;
  // the body in profile (+x of the card = forward)
  const bodyPiece = K.piece((c, ink) => {
    const t = B.top, b = B.belly, h = t - b;
    c.fillStyle = ink(B.col); blob(c, [[-L / 2, b + h * 0.55], [-L / 2 + 0.1, t - h * 0.1], [-L * 0.2, t], [L * 0.25, t - h * 0.04], [L / 2 - 0.05, t - h * 0.2], [L / 2, b + h * 0.4], [L * 0.35, b], [-L * 0.3, b], [-L / 2 + 0.05, b + h * 0.15]]);
    if (kind === 'cow') { c.fillStyle = ink(INK.cowSpot); blob(c, [[-0.9, t - 0.1], [-0.4, t - 0.05], [-0.25, t - 0.5], [-0.7, t - 0.75], [-1.05, t - 0.45]]); blob(c, [[0.5, b + 0.3], [0.9, b + 0.45], [1.0, b + 0.8], [0.6, b + 0.75]]); blob(c, [[-1.5, b + 0.3], [-1.2, b + 0.2], [-1.1, b + 0.55], [-1.45, b + 0.65]]); c.fillStyle = ink(INK.cowNose); D2.ell(c, -0.5, b + 0.04, 0.22, 0.12); }
    if (kind === 'fox') { c.fillStyle = ink(INK.foxWhite); blob(c, [[L * 0.36, b + 0.04], [L / 2 - 0.04, b + h * 0.45], [L * 0.3, b + h * 0.35], [-L * 0.2, b + 0.08], [-L * 0.1, b]]); }
    if (kind === 'pig') { c.fillStyle = ink(P2.shade(B.col, 0.1), 'print'); for (let k = 0; k < 3; k++) line(c, ink, B.deep, 0.025, [[-0.3 + k * 0.25, t - 0.25], [-0.2 + k * 0.25, t - 0.4]], false); }
  }, L + 0.3, B.top + 0.2, `${kind} body`, { layer: { depth: 1.0 } });
  const body = K.card(bodyPiece, { parent: tilt, y: Y(0), ry: PROFILE, name: `${kind} body`, back: fur(B.deep) });
  // a chest card and a rump card across the body (it has width from the front too)
  const across = (zc, w, h0, h1, name, col) => K.card([sym([[0, h1], [w * 0.36, h1 - 0.04], [w / 2, (h0 + h1) / 2], [w * 0.38, h0 + 0.03], [0, h0]]), fur(col, 0.05)], { parent: tilt, y: Y(0), z: zc, name, back: fur(P2.shade(col, -0.1)) });
  const chest = across(L / 2 - 0.42, B.wide, B.belly + 0.05, B.top - 0.08, `${kind} chest`, kind === 'fox' ? INK.foxWhite : B.col);
  const rump = across(-L / 2 + 0.38, B.wide * 0.94, B.belly + 0.1, B.top - 0.1, `${kind} rump`, B.col);
  slotted(8700 + kind.length, body, chest); slotted(8750 + kind.length, body, rump);
  // legs: profile cards on pivots, two near, two far
  const legPiece = K.piece((c, ink) => {
    const len = B.leg + 0.18;
    c.fillStyle = ink(B.leg2); ribbon(c, [[0, len], [0.0, len * 0.5], [0, 0.1]], kind === 'cow' ? 0.32 : 0.24, kind === 'cow' ? 0.26 : 0.2);
    c.fillStyle = ink(B.hoof); D2.rect(c, kind === 'cow' ? -0.14 : -0.11, 0, kind === 'cow' ? 0.28 : 0.22, 0.12, 0.04);
  }, 0.4, B.leg + 0.25, `${kind} leg`, { layer: { depth: 0.6 } });
  const legs = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sd, fr]) => {
    const p = pivot(hop, sd * B.wide * 0.32, B.leg + 0.18, fr * (L / 2 - 0.45), `${kind} leg ${sd} ${fr}`);
    K.card(legPiece, { parent: p, y: -(B.leg + 0.18), ry: PROFILE, name: `${kind} leg ${sd} ${fr}`, back: fur(P2.shade(B.leg2, -0.1)) });
    return p;
  });
  // the tail
  const tailP = pivot(tilt, 0, Y(B.top - 0.15), -L / 2 + 0.05, `${kind} tail`);
  const tailPiece = K.piece((c, ink) => {
    if (B.tail === 'tuft') { c.fillStyle = ink(B.col); ribbon(c, [[0, 0.9], [-0.1, 0.5], [-0.05, 0.12]], 0.07, 0.06); c.fillStyle = ink(INK.cowSpot); D2.ell(c, -0.05, 0.1, 0.1, 0.14); }
    else if (B.tail === 'curl') { c.fillStyle = ink(B.deep); ribbon(c, [[0, 0.5], [-0.15, 0.55], [-0.25, 0.42], [-0.16, 0.3], [-0.06, 0.4]], 0.06, 0.05); }
    else { c.fillStyle = ink(B.col); blob(c, [[0.0, 0.9], [-0.3, 0.86], [-0.7, 0.62], [-0.98, 0.28], [-1.1, 0.06], [-0.84, 0.12], [-0.45, 0.34], [-0.12, 0.62]]); c.fillStyle = ink(INK.foxWhite); blob(c, [[-0.84, 0.12], [-0.98, 0.28], [-1.1, 0.06], [-0.95, 0.0]]); }
  }, B.tail === 'brush' ? 2.4 : 0.6, 1.0, `${kind} tail`, { layer: { depth: 0.7 } });
  K.card(tailPiece, { parent: tailP, y: -0.9, x: 0.03, ry: PROFILE, name: `${kind} tail` });
  // the head: on a neck pivot at the chest; a frontal face card (replacement faces), a profile card behind (a T), ears
  const neck = pivot(tilt, 0, Y(B.top - (kind === 'cow' ? 0.15 : 0.25)), L / 2 - 0.25, `${kind} neck`), head = pivot(neck, 0, 0, 0, `${kind} head`);
  const ZF = kind === 'cow' ? 0.5 : 0.42, FY = 0.0;
  const faceArt = (expr, open) => (c, ink) => {
    c.translate(0, 0.65);
    const [eyes, mouth] = BEAST_FACES[expr], m = open ? (mouth === 'chew' ? 'open' : mouth === 'shut' ? 'open' : mouth) : (mouth === 'grin' ? 'smileC' : mouth === 'open' ? 'oC' : mouth);
    if (kind === 'cow') {
      c.fillStyle = ink(INK.cow); blob(c, [[-0.4, 0.4], [-0.44, 0.0], [-0.3, -0.4], [0.3, -0.4], [0.44, 0.0], [0.4, 0.4], [0, 0.5]]);
      c.fillStyle = ink(INK.cowSpot); blob(c, [[0.12, 0.48], [0.4, 0.4], [0.43, 0.1], [0.22, 0.18]]);
      c.fillStyle = ink(INK.cowNose); blob(c, [[-0.36, -0.2], [-0.32, -0.52], [0, -0.62], [0.32, -0.52], [0.36, -0.2], [0, -0.14]]);
      c.fillStyle = ink('#c9706a', 'print'); D2.ell(c, -0.14, -0.3, 0.05, 0.07); D2.ell(c, 0.14, -0.3, 0.05, 0.07);
      eyePair(c, ink, eyes, 0.2, 0.1, 0.06);
      if (m === 'open' || m === 'oC' || m === 'grin' || m === 'chew') { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, -0.5, m === 'chew' ? 0.1 : 0.14, m === 'oC' ? 0.05 : 0.08); }
      else line(c, ink, '#7a3a34', 0.025, [[-0.12, -0.48], [0, -0.52], [0.12, -0.48]]);
    } else if (kind === 'pig') {
      c.fillStyle = ink(INK.pig); blob(c, circle(0.42, 0, 0, 28));
      c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.27, -0.1, 0.08, 0.05); D2.ell(c, 0.27, -0.1, 0.08, 0.05);
      eyePair(c, ink, eyes, 0.17, 0.14, 0.05);
      c.fillStyle = ink(INK.pigNose); D2.ell(c, 0, -0.08, 0.16, 0.12); c.fillStyle = ink('#b8605a', 'print'); D2.ell(c, -0.05, -0.08, 0.03, 0.045); D2.ell(c, 0.05, -0.08, 0.03, 0.045);
      if (m === 'open' || m === 'grin' || m === 'oC') mouthArt(c, ink, m === 'oC' ? 'o' : 'open', 0, -0.27, 0.12); else mouthArt(c, ink, 'smile', 0, -0.26, 0.09);
    } else {
      c.fillStyle = ink(INK.fox); blob(c, [[-0.42, 0.3], [-0.36, -0.05], [-0.14, -0.36], [0, -0.44], [0.14, -0.36], [0.36, -0.05], [0.42, 0.3], [0, 0.36]]);
      c.fillStyle = ink(INK.foxWhite); blob(c, [[-0.4, 0.02], [-0.2, -0.04], [0, -0.2], [0.2, -0.04], [0.4, 0.02], [0.22, -0.26], [0, -0.42], [-0.22, -0.26]]);
      eyePair(c, ink, eyes, 0.17, 0.1, 0.055, { lid: INK.foxDeep });
      c.fillStyle = ink(INK.foxDark); D2.ell(c, 0, -0.36, 0.07, 0.055);
      if (m === 'open' || m === 'grin' || m === 'chew') { c.fillStyle = ink(INK.mouth); D2.ell(c, 0, -0.46, m === 'grin' ? 0.12 : 0.08, 0.05); }
      else if (m === 'smileC') line(c, ink, INK.foxDark, 0.022, [[-0.12, -0.42], [-0.05, -0.47], [0, -0.43], [0.05, -0.47], [0.12, -0.42]], false);
      else line(c, ink, INK.foxDark, 0.02, [[-0.08, -0.45], [0, -0.43], [0.08, -0.45]], false);
    }
  };
  const fn = []; for (const e of Object.keys(BEAST_FACES)) fn.push(e, e + '_o');
  const face = K.faces(fn, (n) => K.piece(faceArt(n.replace('_o', ''), n.endsWith('_o')), 1.0, 1.3, `${kind} face ${n}`, { layer: { depth: 0.8 } }), { parent: head, z: ZF, y: -0.65, name: `${kind} face`, back: fur(B.deep) });
  const muz = kind === 'fox' ? 0.5 : kind === 'cow' ? 0.3 : 0.2;
  const hs = K.card([[[ZF + 0.02 - 0.02, -0.45], [ZF, 0.42], [ZF - 0.5, 0.45], [ZF - 0.75, 0.15], [ZF - 0.7, -0.25], [ZF - 0.35, -0.5]].map(([x, y]) => [x - ZF + muz * 0, y]), fur(B.col)], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${kind} head side` });
  // ears (and the cow's horns)
  const earPiece = K.piece((c, ink) => {
    if (kind === 'fox') { c.fillStyle = ink(INK.fox); blob(c, [[-0.16, 0], [0, 0.4], [0.16, 0]], 0.5); c.fillStyle = ink(INK.foxDark); blob(c, [[-0.07, 0.18], [0, 0.38], [0.07, 0.18]], 0.5); }
    else if (kind === 'pig') { c.fillStyle = ink(INK.pig); blob(c, [[-0.16, 0], [0.05, 0.36], [0.17, 0.02]], 0.6); c.fillStyle = ink(INK.pigDeep, 'print'); blob(c, [[-0.08, 0.04], [0.04, 0.24], [0.1, 0.04]], 0.6); }
    else { c.fillStyle = ink(INK.cow); D2.ell(c, 0, 0.12, 0.26, 0.12); c.fillStyle = ink(INK.cowNose, 'print'); D2.ell(c, 0.02, 0.12, 0.16, 0.06); }
  }, 0.56, 0.46, `${kind} ear`, { layer: { depth: 0.6 } });
  for (const sd of [-1, 1]) {
    const p = pivot(head, sd * (kind === 'cow' ? 0.5 : 0.25), kind === 'cow' ? -0.6 : -0.32, ZF - 0.08, `${kind} ear ${sd}`);
    p.rotation.set(0, 0, kind === 'cow' ? sd * rad(-10) : -sd * rad(kind === 'pig' ? 30 : 12));
    K.card(earPiece, { parent: p, x: kind === 'cow' ? sd * 0.18 : 0, name: `${kind} ear ${sd}`, back: fur(B.deep) });
  }
  if (kind === 'cow') {
    const horn = K.piece((c, ink) => { c.fillStyle = ink(INK.horn); ribbon(c, [[0, 0], [0.08, 0.16], [0.02, 0.32]], 0.12, 0.05); }, 0.3, 0.4, 'cow horn', { layer: { depth: 0.5 } });
    for (const sd of [-1, 1]) K.card(horn, { parent: head, x: sd * 0.3, y: -0.2, z: ZF - 0.05, rz: -sd * 0.5, name: `cow horn ${sd}`, back: fur('#d8c8a8') });
  }
  const Bt = {
    group: g, hop, tilt, neck, head, legs, tail: tailP, face, kind, expr: null, H: B.top + 0.6, L,
    setFace(name, open = false) { if (!BEAST_FACES[name]) throw new Error(`${kind}: no face "${name}"`); face.show(open ? name + '_o' : name); Bt.expr = name; },
    /** p: y, lean (deg, + = nose down), headYaw, headPitch, headRoll, legs [fl, fr, hl, hr] swing (deg, + forward), tail (deg), tailUp, lie (0..1: lying down), stretch (0..1). */
    pose(p = {}) {
      const lie = p.lie ?? 0, st = p.stretch ?? 0;
      hop.position.set(0, (p.y ?? 0) - lie * (B.leg - 0.05) - st * B.leg * 0.25, 0);
      tilt.rotation.set(rad((p.lean ?? 0) + st * 12), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.8, 0, rad(p.headRoll ?? 0));
      const sw = p.legs || [0, 0, 0, 0];
      // [near front, far front, near hind, far hind]: lying, the front legs fold forward and the hind legs back; stretching, the front legs reach
      const front = [legs[0], legs[1]], hind = [legs[2], legs[3]];
      front.forEach((l, i) => { l.rotation.x = -rad(sw[i] + lie * 84 + st * 55); });
      hind.forEach((l, i) => { l.rotation.x = -rad(sw[i + 2] - lie * 84 - st * 10); });
      tailP.rotation.set(-rad(p.tailUp ?? 0), rad(p.tail ?? 0), 0);
    },
    headPoint(x = 0, y = -0.2, z = 0.1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, ZF + z)); },
    clips: () => clips(g),
  };
  Bt.setFace('none'); Bt.pose({});
  return Bt;
}
