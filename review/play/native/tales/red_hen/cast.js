// 빨간 암탉 / the cast: ONE parameterised paper model for every farm animal (hen, chick, cat, dog, pig are presets of
// buildCritter), built in code in the manner of lion_mouse's mouse (papercraft mechanisms.md section 12). The designs
// follow 톡톡 동화극장's PLAN (who they are, never its art): the hen cherry red with a cream apron and a blue dotted
// headscarf, an orange comb, a marigold beak; chicks sunny yellow with a red / blue / green ribbon; the cat dust grey
// with slate stripes and a yellow collar with a bell; the dog kraft tan with cocoa patches, floppy ears, a blue collar;
// the pig blossom pink with salmon snout and ears, cocoa mud spots and a curly tail.
//
// Construction (a toy on two legs, faces +z):
//   body   a frontal card (body, legs, belly or apron) with its profile card right behind it (a T)
//   head   on a neck pivot: a frontal FACE card (one per expression: replacement faces) with the skull's profile behind
//          it (a T), a muzzle or beak plate on a stand-off (one per mouth: closed / open), ears or a comb behind
//   limbs  wings or arms on shoulder pivots beside the body (a prop rides in the hand: critter.hand(i))
//   tail   its own pivot, turned off the centre plane so it is never edge-on
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

export const INK = {
  ink: '#2e1d14', white: '#fffaf0', mouth: '#8c2f28', tongue: '#f0918a', cheek: '#f6c4cc',
  hen: '#d94a3a', henLit: '#e8634f', henDeep: '#a93b32', comb: '#e8703a', beak: '#f2b134', leg: '#f28c28', apron: '#f6ecd8', apronDeep: '#e6d7bb', scarf: '#3e7cb1', pocket: '#3e7cb1',
  chick: '#f2c94e', chickLit: '#f7d977', chickDeep: '#e0b13a',
  cat: '#c6bfb4', catLit: '#d6d0c6', catDeep: '#a9a196', stripe: '#5a554e', catBelly: '#f4f1ea', catNose: '#e9a0aa', collarY: '#f2c94e', bell: '#f2b134',
  dog: '#c9a574', dogLit: '#d8b789', dogDeep: '#ad8a5a', cocoa: '#5a3d28', dogChest: '#f6ecd8', collarB: '#3e7cb1',
  pig: '#f2a7b5', pigLit: '#f7bcc7', pigDeep: '#df8f9f', snout: '#f4a27a', snoutDeep: '#d9845e', mud: '#6b4a34',
};

/** Expressions: the face card (eyes, brows) + the mouth plate; `talk` = the plate on a loud syllable. */
export const FACES = {
  calm:   { eyes: 'dot',  mouth: 'smile', talk: 'open' },
  happy:  { eyes: 'arc',  mouth: 'smile', talk: 'grin' },
  up:     { eyes: 'big',  mouth: 'smile', talk: 'wow' },     // toneup: bright, eager
  down:   { eyes: 'low',  mouth: 'flat',  talk: 'open' },    // tonedown: low lids, a small sigh
  sleepy: { eyes: 'shut', mouth: 'flat',  talk: 'yawn' },
  wide:   { eyes: 'wide', mouth: 'o',     talk: 'wow' },     // surprised
  sniff:  { eyes: 'shut', mouth: 'smile', talk: 'open' },
};
const EYE_KINDS = ['dot', 'arc', 'big', 'low', 'shut', 'wide'];
const MOUTHS = ['smile', 'flat', 'o', 'open', 'grin', 'wow', 'yawn'];

/**
 * buildCritter(H, kind, opts): kind 'hen' | 'chick' | 'cat' | 'dog' | 'pig'. opts: size (height to the head top, world
 * units), ribbon (a chick's ribbon colour), name. Returns { group, setFace(name, open), pose(p), hand(i), headPoint(),
 * clips() }.
 */
export function buildCritter(H, kind, { size = 2, ribbon: ribbonCol = '#d94a3a', name = kind } = {}) {
  const bird = kind === 'hen' || kind === 'chick';
  const S = {
    hen:   { body: [0.36, 0.56], leg: 0.13, head: 0.24, col: INK.hen, lit: INK.henLit, deep: INK.henDeep, belly: INK.apron },
    chick: { body: [0.33, 0.44], leg: 0.1, head: 0.27, col: INK.chick, lit: INK.chickLit, deep: INK.chickDeep, belly: INK.chickLit },
    cat:   { body: [0.27, 0.46], leg: 0.12, head: 0.26, col: INK.cat, lit: INK.catLit, deep: INK.catDeep, belly: INK.catBelly },
    dog:   { body: [0.3, 0.5], leg: 0.13, head: 0.27, col: INK.dog, lit: INK.dogLit, deep: INK.dogDeep, belly: INK.dogChest },
    pig:   { body: [0.36, 0.48], leg: 0.11, head: 0.27, col: INK.pig, lit: INK.pigLit, deep: INK.pigDeep, belly: INK.pigLit },
  }[kind];
  // model units: the head top at about 1.0; the group is scaled to `size`
  const K = actorKit(H, { T: 0.025, ppu: 260 * Math.max(1, size / 2), edge: 0.008, edgeColor: P2.shade(S.col, 0.18), depth: 0.3, shade: '#4a2a18' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = name;
  const root = pivot(g, 0, 0, 0, `${name} root`); root.scale.setScalar(size);
  const hop = pivot(root, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.12, 0, `${name} tilt`);
  const Y = (y) => y - 0.12;
  const fur = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a2a18', { alpha: 0.18, blurPx: 7 }); };
  const [BW, BH] = S.body, LEG = S.leg, BY = LEG;                   // half width, height, where the body starts
  const top = BY + BH;

  // ---- the body: frontal card (body + legs + belly) and its profile (a T) -----------------------------------------
  const bodyFront = K.piece((c, ink) => {
    // legs first (they hang under the body)
    if (bird) { c.fillStyle = ink(INK.leg); for (const sx of [-1, 1]) { D2.rect(c, sx * BW * 0.38 - 0.028, 0.02, 0.056, LEG + 0.06, 0.02); blob(c, [[sx * BW * 0.38 - 0.09, 0.0], [sx * BW * 0.38 + 0.09, 0.0], [sx * BW * 0.38 + 0.05, 0.05], [sx * BW * 0.38 - 0.05, 0.05]]); } }
    else { c.fillStyle = ink(S.deep); for (const sx of [-1, 1]) { D2.rect(c, sx * BW * 0.45 - 0.07, 0.0, 0.14, LEG + 0.1, 0.06); } c.fillStyle = ink(kind === 'pig' ? INK.snoutDeep : kind === 'cat' ? INK.catBelly : INK.dogChest); for (const sx of [-1, 1]) D2.ell(c, sx * BW * 0.45, 0.035, 0.075, 0.04); }
    c.fillStyle = ink(S.col); blob(c, sym([[0, top], [BW * 0.62, top - 0.02], [BW * 0.95, top - BH * 0.3], [BW, BY + BH * 0.42], [BW * 0.86, BY + 0.06], [BW * 0.5, BY - 0.02], [0, BY - 0.03]]));
    if (kind === 'hen') {                                        // the cream apron with a blue pocket
      c.fillStyle = ink(INK.apron); blob(c, sym([[0, top - 0.06], [BW * 0.42, top - 0.08], [BW * 0.6, BY + BH * 0.45], [BW * 0.62, BY + 0.06], [0, BY + 0.02]]));
      c.fillStyle = ink(INK.pocket); D2.rect(c, -0.075, BY + BH * 0.22, 0.15, 0.11, 0.025);
      c.fillStyle = ink(INK.apronDeep, 'print'); D2.rect(c, -0.075, BY + BH * 0.32, 0.15, 0.016, 0.006);
    } else if (kind === 'cat') {
      c.fillStyle = ink(INK.catBelly); blob(c, sym([[0, top - 0.1], [BW * 0.42, top - 0.16], [BW * 0.55, BY + BH * 0.35], [0, BY + 0.02]]));
      c.fillStyle = ink(INK.stripe, 'print'); for (const sx of [-1, 1]) for (const yy of [0.35, 0.55, 0.75]) D2.rect(c, sx * BW * 0.92 - (sx > 0 ? 0.1 : 0), BY + BH * yy, 0.1, 0.035, 0.015);
    } else if (kind === 'dog') {
      c.fillStyle = ink(INK.dogChest); blob(c, sym([[0, top - 0.06], [BW * 0.4, top - 0.12], [BW * 0.5, BY + BH * 0.4], [0, BY + 0.04]]));
      c.fillStyle = ink(INK.cocoa); D2.ell(c, BW * 0.72, BY + BH * 0.62, 0.075, 0.09, 0.4);
    } else if (kind === 'pig') {
      c.fillStyle = ink(INK.pigLit); blob(c, sym([[0, top - 0.1], [BW * 0.45, top - 0.14], [BW * 0.55, BY + BH * 0.35], [0, BY + 0.03]]));
      c.fillStyle = ink(INK.mud, 'print'); D2.ell(c, -BW * 0.66, BY + BH * 0.4, 0.05, 0.035, 0.3); D2.ell(c, BW * 0.7, BY + BH * 0.7, 0.04, 0.03, -0.4);
    } else {
      c.fillStyle = ink(S.lit); blob(c, sym([[0, top - 0.08], [BW * 0.45, top - 0.12], [BW * 0.55, BY + BH * 0.35], [0, BY + 0.03]]));
    }
  }, BW * 2 + 0.3, top + 0.12, `${name} body`, { layer: { depth: 0.9 } });
  const ZB = 0.06;
  K.card(bodyFront, { y: Y(0), z: ZB, parent: tilt, name: `${name} body`, back: fur(S.deep) });
  const D = BW * 1.2;                                           // the body's depth (profile)
  const SIDE = bird
    ? [[0.02, BY], [0.04, top - 0.12], [0, top + 0.02], [-0.14, top + 0.02], [-D * 0.7, top - 0.06], [-D - 0.12, top + (kind === 'hen' ? 0.12 : 0.02)], [-D - 0.02, BY + BH * 0.42], [-D * 0.62, BY - 0.01], [-0.14, BY - 0.02]]
    : [[0.02, BY], [0.04, top - 0.1], [0, top], [-0.14, top + 0.01], [-D * 0.7, top - 0.04], [-D, BY + BH * 0.55], [-D * 0.9, BY + 0.02], [-0.14, BY - 0.02]];
  const bodySide = K.card([SIDE, (P) => {
    fur(P2.shade(S.col, -0.03))(P);
    if (bird) P.layer((c) => blob(c, [[-0.1, top - 0.1], [-D * 0.62, top - 0.08], [-D * 0.8, BY + BH * 0.4], [-D * 0.4, BY + BH * 0.25], [-0.12, BY + BH * 0.5]]), S.deep, { depth: 0.8 });   // the folded wing, printed on the side
    if (kind === 'hen') P.layer((c) => blob(c, [[0.0, top - 0.06], [-0.07, top - 0.08], [-0.09, BY + 0.06], [0.0, BY + 0.03]]), INK.apron, { depth: 0.7 });
  }], { y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });

  // ---- arms / wings -------------------------------------------------------------------------------------------
  const armLen = bird ? BH * 0.62 : BH * 0.6;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, armLen + 0.03);
    if (bird) { c.fillStyle = ink(S.deep); blob(c, [[0, 0.02], [0.07, -0.04], [0.09, -armLen * 0.55], [0.05, -armLen], [0.0, -armLen * 0.92], [-0.04, -armLen * 0.98], [-0.06, -armLen * 0.5], [-0.05, -0.04]]); c.fillStyle = ink(P2.shade(S.deep, 0.12), 'print'); for (const k of [0.4, 0.62]) D2.ell(c, 0.01, -armLen * k, 0.05, 0.012); }
    else { c.fillStyle = ink(S.col); ribbon(c, [[0, 0], [0.01, -armLen * 0.5], [0, -armLen + 0.04]], 0.1, 0.085); c.fillStyle = ink(kind === 'pig' ? INK.snoutDeep : kind === 'cat' ? INK.catBelly : INK.dogChest); D2.ell(c, 0, -armLen + 0.03, 0.05, 0.045); }
    c.translate(0, -armLen - 0.03);
  }, 0.24, armLen + 0.1, `${name} arm`, { layer: { depth: 0.7 } });
  const hands = [];
  const arms = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * (BW + 0.01), Y(top - 0.1), ZB + T + GAP + 0.02, `${name} arm ${sd}`);
    K.card(armPiece, { parent: p, y: -armLen - 0.03, ry: sd * rad(30), name: `${name} arm ${sd}`, back: fur(S.deep, 0.02) });
    hands.push(pivot(p, 0, -armLen + 0.02, 0.05, `${name} hand ${sd}`));
    return p;
  });

  // ---- the tail -----------------------------------------------------------------------------------------------
  const tailP = pivot(tilt, 0, Y(BY + BH * (bird ? 0.55 : 0.25)), ZB - T / 2 - GAP - D * 0.92, `${name} tail`);
  const tailPiece = K.piece((c, ink) => {
    if (kind === 'hen') { c.fillStyle = ink(S.deep); for (const [a, L] of [[2.0, 0.3], [2.35, 0.34], [2.7, 0.28]]) P2.fillLeaf(c, 0, 0, L, a, 0.42); }
    else if (kind === 'chick') { c.fillStyle = ink(S.deep); P2.fillLeaf(c, 0, 0, 0.12, 2.5, 0.5); }
    else if (kind === 'cat') { c.fillStyle = ink(S.col); ribbon(c, [[0, 0], [-0.18, 0.05], [-0.26, 0.25], [-0.2, 0.42]], 0.07, 0.06); c.fillStyle = ink(INK.stripe, 'print'); for (const k of [[-0.12, 0.05], [-0.24, 0.18], [-0.25, 0.32]]) D2.ell(c, k[0], k[1], 0.035, 0.02, 0.8); }
    else if (kind === 'dog') { c.fillStyle = ink(S.col); ribbon(c, [[0, 0], [-0.12, 0.08], [-0.18, 0.24]], 0.08, 0.05); c.fillStyle = ink(INK.cocoa); D2.ell(c, -0.18, 0.24, 0.04, 0.05); }
    else { c.fillStyle = ink(S.deep); ribbon(c, [[0, 0], [-0.08, 0.02], [-0.13, 0.08], [-0.1, 0.13], [-0.06, 0.1], [-0.08, 0.06]], 0.04, 0.03); }
  }, 0.8, 0.6, `${name} tail`, { layer: { depth: 0.6 } });
  K.card(tailPiece, { ry: PROFILE, parent: tailP, name: `${name} tail` });

  // ---- the head -----------------------------------------------------------------------------------------------
  const HR = S.head, NY = top - 0.04;
  const neck = pivot(tilt, 0, Y(NY), 0.03, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.12, FY = 0.0;
  const faceShape = kind === 'cat' ? sym([[0, HR * 2.0], [HR * 0.5, HR * 1.92], [HR * 0.92, HR * 1.6], [HR * 1.08, HR * 1.05], [HR * 1.0, HR * 0.5], [HR * 0.6, HR * 0.12], [0, 0]])
    : kind === 'dog' ? sym([[0, HR * 2.0], [HR * 0.62, HR * 1.9], [HR * 0.98, HR * 1.45], [HR, HR * 0.8], [HR * 0.72, HR * 0.2], [0, 0]])
    : sym([[0, HR * 2.0], [HR * 0.7, HR * 1.86], [HR, HR * 1.25], [HR * 0.95, HR * 0.6], [HR * 0.6, HR * 0.12], [0, 0]]);
  const EY = HR * 1.12, EX = HR * 0.42;
  const eye = (c, ink, kn, sx) => {
    const x = sx * EX, y = EY, r = HR * 0.13;
    const brow = (lift, tl, w = HR * 0.06) => line(c, ink, INK.ink, w, [[x - sx * r * 1.1, y + lift + tl * r * 0.5], [x + sx * r * 1.1, y + lift - tl * r * 0.5]], false);
    if (kn === 'arc') { line(c, ink, INK.ink, HR * 0.075, [[x - r, y - r * 0.3], [x, y + r * 0.8], [x + r, y - r * 0.3]]); return; }
    if (kn === 'shut') { line(c, ink, INK.ink, HR * 0.07, [[x - r, y + r * 0.2], [x, y - r * 0.6], [x + r, y + r * 0.2]]); return; }
    if (kn === 'wide') { c.fillStyle = ink(INK.white); D2.ell(c, x, y, r * 1.25, r * 1.35); c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x, y, r * 0.7, r * 0.78); brow(r * 2.0, -0.2); return; }
    const rr = kn === 'big' ? r * 1.1 : r;
    c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x, y, rr * 0.9, rr * 1.05);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - rr * 0.3, y + rr * 0.35, rr * 0.32, rr * 0.32);
    if (kn === 'big') D2.ell(c, x + rr * 0.3, y - rr * 0.35, rr * 0.16, rr * 0.16);
    if (kn === 'low') { c.fillStyle = ink(S.deep); c.beginPath(); c.moveTo(x - rr * 1.2, y + rr * 0.15); c.lineTo(x + rr * 1.2, y + rr * 0.15); c.lineTo(x + rr * 1.2, y + rr * 1.3); c.lineTo(x - rr * 1.2, y + rr * 1.3); c.closePath(); c.fill(); brow(r * 1.9, 0.7); }
    if (kn === 'big') brow(r * 2.0, -0.1);
  };
  const facePiece = (kn) => K.piece((c, ink) => {
    c.translate(0, FY);
    c.fillStyle = ink(S.col); blob(c, faceShape);
    if (kind === 'hen') {                                        // the blue dotted headscarf over the crown
      c.fillStyle = ink(INK.scarf); blob(c, sym([[0, HR * 2.04], [HR * 0.66, HR * 1.94], [HR * 0.98, HR * 1.6], [HR * 0.88, HR * 1.42], [0, HR * 1.6]]));
      c.fillStyle = ink(INK.white, 'print'); for (const [x, y] of [[-0.5, 1.78], [0, 1.88], [0.5, 1.78], [-0.25, 1.68], [0.28, 1.7]]) D2.ell(c, x * HR, y * HR, HR * 0.07, HR * 0.07);
    }
    if (kind === 'cat') { c.fillStyle = ink(INK.stripe, 'print'); for (const dx of [-0.18, 0, 0.18]) D2.rect(c, dx * HR - HR * 0.04, HR * 1.6, HR * 0.08, HR * 0.3, HR * 0.03); }
    if (kind === 'dog') { c.fillStyle = ink(INK.cocoa); blob(c, [[HR * 0.1, HR * 1.95], [HR * 0.62, HR * 1.86], [HR * 0.86, HR * 1.4], [HR * 0.55, HR * 1.2], [HR * 0.2, HR * 1.45]]); }
    c.fillStyle = ink(INK.cheek); D2.ell(c, -HR * 0.66, HR * 0.78, HR * 0.17, HR * 0.13); D2.ell(c, HR * 0.66, HR * 0.78, HR * 0.17, HR * 0.13);
    if (kind === 'pig') { c.fillStyle = ink(INK.mud, 'print'); D2.ell(c, HR * 0.5, HR * 1.62, HR * 0.07, HR * 0.05, 0.4); }
    eye(c, ink, kn, -1); eye(c, ink, kn, 1);
    c.translate(0, -FY);
  }, HR * 2.6, HR * 2.3, `${name} face`, { layer: { depth: 0.8 } });
  const face = K.faces(EYE_KINDS, facePiece, { parent: head, z: ZF, y: -FY, name: `${name} face`, back: fur(S.deep, 0.03) });
  const skull = K.card([[[0, HR * 0.1], [0, HR * 1.9], [-HR * 0.6, HR * 1.96], [-HR * 1.25, HR * 1.6], [-HR * 1.4, HR * 1.0], [-HR * 1.15, HR * 0.35], [-HR * 0.5, 0.0]], (P) => {
    fur(P2.shade(S.col, -0.03))(P);
    P.layer((c) => D2.ell(c, -HR * 0.25, EY, HR * 0.09, HR * 0.11), INK.ink, { depth: 0.5 });
    if (kind === 'hen') P.layer((c) => blob(c, [[0, HR * 1.6], [0, HR * 2.0], [-HR * 0.7, HR * 1.98], [-HR * 1.3, HR * 1.6], [-HR * 0.9, HR * 1.4]]), INK.scarf, { depth: 0.6 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  const collar = K.card([sym([[0, 0.1], [BW * 0.5, 0.09], [BW * 0.55, 0.0], [0, -0.012]]), (P) => {
    P.fill(kind === 'cat' ? INK.collarY : kind === 'dog' ? INK.collarB : P2.shade(S.col, -0.05));
    if (kind === 'cat') P.layer((c) => D2.ell(c, 0, -0.005, 0.04, 0.04), INK.bell, { depth: 0.6 });
  }], { parent: tilt, y: Y(top - 0.07), z: 0.0, name: `${name} collar`, back: fur(S.deep, 0.03), rim: 0.005 });
  slotted(9400 + name.length * 7 + kind.length, bodySide, skull, collar);

  // ears / comb
  const earCard = (pts, paint, x, y, rz, nm, back = fur(S.deep, 0.03)) => { const p = pivot(head, x, y, ZF - 0.05, nm); p.rotation.z = rz; K.card([pts, paint], { parent: p, name: nm, back }); return p; };
  const ears = [];
  if (kind === 'hen') {
    earCard([[-HR * 0.42, 0], [-HR * 0.5, HR * 0.3], [-HR * 0.25, HR * 0.5], [-HR * 0.08, HR * 0.34], [0, HR * 0.6], [HR * 0.14, HR * 0.36], [HR * 0.32, HR * 0.52], [HR * 0.48, HR * 0.24], [HR * 0.4, 0]], fur(INK.comb, 0.06), 0, HR * 1.86, 0, `${name} comb`);
  } else if (kind === 'chick') {
    earCard([[-HR * 0.08, 0], [-HR * 0.16, HR * 0.24], [0, HR * 0.2], [HR * 0.12, HR * 0.3], [HR * 0.1, 0]], fur(S.deep, 0.04), 0, HR * 1.9, 0, `${name} tuft`);
    earCard(sym([[0, HR * 0.2], [HR * 0.22, HR * 0.3], [HR * 0.32, HR * 0.12], [HR * 0.2, -HR * 0.06], [0, 0.02]]), fur(ribbonCol, 0.05), HR * 0.55, HR * 1.7, -0.5, `${name} ribbon`, fur(P2.shade(ribbonCol, -0.15), 0.03));
  } else {
    for (const sd of [-1, 1]) {
      const pts = kind === 'cat' ? [[-HR * 0.28, 0], [0, HR * 0.55], [HR * 0.28, 0]]
        : kind === 'dog' ? [[-HR * 0.18, 0.02], [HR * 0.22, 0.02], [HR * 0.3, -HR * 0.5], [HR * 0.12, -HR * 0.95], [-HR * 0.12, -HR * 0.85], [-HR * 0.22, -HR * 0.4]]
          : [[-HR * 0.24, 0], [-HR * 0.05, HR * 0.42], [HR * 0.24, 0]];
      const inner = kind === 'cat' ? INK.catNose : kind === 'pig' ? INK.snout : INK.cocoa;
      ears.push(earCard(pts, (P) => { fur(kind === 'dog' ? INK.cocoa : S.col, 0.05)(P); if (kind !== 'dog') P.layer((c) => blob(c, kind === 'cat' ? [[-HR * 0.14, 0.02], [0, HR * 0.36], [HR * 0.14, 0.02]] : [[-HR * 0.12, 0.02], [-HR * 0.03, HR * 0.26], [HR * 0.12, 0.02]]), inner, { depth: 0.6 }); },
        sd * HR * (kind === 'dog' ? 0.92 : 0.6), HR * (kind === 'dog' ? 1.62 : 1.82), -sd * (kind === 'dog' ? 0.25 : kind === 'pig' ? 0.45 : 0.3), `${name} ear ${sd}`));
    }
  }

  // the muzzle / beak plate: one card per mouth
  const MZ = { hen: [0.16, 0.13], chick: [0.13, 0.1], cat: [0.2, 0.16], dog: [0.24, 0.2], pig: [0.19, 0.15] }[kind].map((v) => v * HR / 0.27 * 1.4);
  const MOFF = MZ[1] * 2.4;                                     // the plate's own y = 0 sits this far up its piece (drawing space starts at 0)
  const mouthPiece = (mn) => K.piece((c0, ink) => { c0.save(); c0.translate(0, MOFF); mouthDraw(c0, ink, mn); c0.restore(); }, MZ[0] * 2.2, MZ[1] * 3.6, `${name} mouth`, { layer: { depth: 0.6 }, soft: 0.12 });
  const mouthDraw = (c, ink, mn) => {
    const [mw, mh] = MZ, open = { smile: 0, flat: 0, o: 0.25, open: 0.45, grin: 0.5, wow: 0.7, yawn: 0.9 }[mn];
    if (bird) {
      const bw = mw * 0.5, bh = mh * 0.62, drop = open * bh * 0.85;      // a small pointed beak (a hen, not a duck)
      if (kind === 'hen') { c.fillStyle = ink(INK.hen); D2.ell(c, -bw * 0.16, -bh * 0.74 - drop, bw * 0.22, bh * 0.36); D2.ell(c, bw * 0.16, -bh * 0.74 - drop, bw * 0.22, bh * 0.36); D2.ell(c, 0, -bh * 0.5 - drop, bw * 0.2, bh * 0.2); }   // the wattle: two small red lobes
      if (open > 0.05) { c.fillStyle = ink(INK.mouth); D2.poly(c, [[-bw * 0.8, bh * 0.05], [bw * 0.8, bh * 0.05], [0, -bh * 0.5 - drop]]); }
      c.fillStyle = ink(P2.shade(INK.beak, -0.12)); D2.poly(c, [[-bw * 0.7, -bh * 0.05 - drop * 0.6], [bw * 0.7, -bh * 0.05 - drop * 0.6], [0, -bh * 0.62 - drop]]);   // the lower beak
      c.fillStyle = ink(INK.beak); D2.poly(c, [[-bw, bh * 0.22], [bw, bh * 0.22], [0, -bh * 0.55]]);                                   // the upper beak, pointing down
      c.fillStyle = ink(P2.shade(INK.beak, 0.18), 'print'); D2.ell(c, -bw * 0.3, bh * 0.08, bw * 0.18, bh * 0.07);
      return;
    }
    const plate = kind === 'pig' ? INK.snout : kind === 'cat' ? INK.catBelly : INK.dogChest;
    if (kind === 'pig') {
      c.fillStyle = ink(plate); D2.ell(c, 0, mh * 0.35, mw * 0.62, mh * 0.42);
      c.fillStyle = ink(INK.snoutDeep, 'print'); D2.ell(c, -mw * 0.22, mh * 0.36, mw * 0.1, mh * 0.14); D2.ell(c, mw * 0.22, mh * 0.36, mw * 0.1, mh * 0.14);
    } else {
      c.fillStyle = ink(plate); blob(c, sym([[0, mh * 0.62], [mw * 0.5, mh * 0.52], [mw * 0.68, mh * 0.1], [mw * 0.5, -mh * 0.3 - open * mh * 0.42], [0, -mh * 0.38 - open * mh * 0.5]]));
      c.fillStyle = ink(kind === 'cat' ? INK.catNose : INK.ink); blob(c, sym([[0, mh * 0.6], [mw * 0.18, mh * 0.56], [mw * 0.14, mh * 0.4], [0, mh * 0.3]]));
      if (kind === 'cat') for (const sx of [-1, 1]) for (const dy of [0.25, 0.1]) line(c, ink, '#7a7166', 0.012, [[sx * mw * 0.3, mh * dy], [sx * mw * 0.95, mh * (dy + 0.05)]], false);
    }
    const my = kind === 'pig' ? -mh * 0.2 : mh * 0.1;
    if (mn === 'smile') line(c, ink, INK.ink, mw * 0.07, [[-mw * 0.25, my + mh * 0.05], [0, my - mh * 0.18], [mw * 0.25, my + mh * 0.05]]);
    else if (mn === 'flat') line(c, ink, INK.ink, mw * 0.07, [[-mw * 0.2, my - mh * 0.05], [mw * 0.2, my - mh * 0.05]], false);
    else if (mn === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, my - mh * 0.1, mw * 0.1, mh * 0.13); }
    else {
      const w = mw * (mn === 'grin' ? 0.32 : mn === 'yawn' ? 0.24 : 0.23), hh = mh * (0.16 + open * 0.33);     // talking, not shouting
      c.fillStyle = ink(INK.mouth); D2.ell(c, 0, my - hh * 0.6, w, hh);
      c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, my - hh * 1.1, w * 0.6, hh * 0.35);
    }
  };
  const MZY = bird ? EY - HR * 0.32 : kind === 'pig' ? EY - HR * 0.78 : EY - HR * 0.5;
  const mouth = K.faces(MOUTHS, mouthPiece, { parent: head, z: ZF + 0.04, y: MZY - MOFF, name: `${name} mouth`, back: fur(S.deep, 0.02) });
  K.card([[[0, -0.03], [0.04 - T, -0.03], [0.04 - T, 0.03], [0, 0.03]], fur(S.lit, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, y: MZY, ry: PROFILE, name: `${name} mouth fin`, rim: 0.004 });

  const c = {
    kind, group: g, root, hop, tilt, neck, head, arms, hands, tail: tailP, face, mouth, ears, expr: null, mouthOpen: false, size,
    setFace(nm, open = false) { const f = FACES[nm]; if (!f) throw new Error(`${name}: no expression "${nm}"`); face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); c.expr = nm; c.mouthOpen = open; },
    /** p: y (hop), lean, sway, headYaw / headPitch (+ down) / headRoll, armL / armR: [swing fwd+up, out] (deg), tail (deg), ear (deg), shake [dx, dz]. */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-5, a[0])), 0, sd * rad(8) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      tailP.rotation.set(rad(-(p.tailUp ?? 0)), rad(30 + (p.tail ?? 0)), 0);
      for (const e of ears) e.rotation.x = rad(p.ear ?? 0);
    },
    hand: (i) => hands[i],
    headPoint(x = 0, y = HR * 1.1, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    /** the head's radius in world units */
    headR: HR * size,
    clips: () => clips(g),
  };
  c.setFace('calm'); c.pose({});
  return c;
}
