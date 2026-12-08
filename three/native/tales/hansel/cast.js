// 헨젤과 그레텔 / the cast: paper models built in code (no generated images), in the lion / mouse manner (papercraft
// mechanisms.md section 12). Two parameterised kinds cover the whole cast, so they can move into a shared library:
//   buildPerson(H, o)  hans, gret, father, step, witch: one rig with options (height, proportions, skin, hair style,
//                      clothes, dress, hat, nose). Body = a frontal card with its profile card behind (a T); legs and
//                      arms on pivots; the head on a neck pivot: hair behind, a REPLACEMENT face card per eye kind, a
//                      replacement chin plate per mouth kind (the mouth on the clip envelope), the skull's profile (T).
//   buildBird(H, o)    bird (a sparrow) and duck (a big white duck the children ride): a profile body crossed by a
//                      breast card, a head with replacement eyes and a beak that opens, wings on pivots.
//   buildOwl(H, o)     the owl in the dark wood: a prop with blinking eye cards.
// Every model faces +z, feet at y = 0. Inks are authored a step cooler and paler: the grade warms them.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;
export const INK = { ink: '#3a2414', eye: '#2b1a12', white: '#fffaf0', mouth: '#8c2f28', tongue: '#f0918a', tooth: '#fbf3dc', cheek: '#f2a093', tear: '#bfe0ee' };

/** Expressions: eye card + chin plate (mouth); talk = the plate on a loud syllable. */
export const PERSON_FACES = {
  calm:      { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'dot',   mouth: 'grin',  talk: 'grin' },
  joy:       { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
  yum:       { eyes: 'arc',   mouth: 'chew',  talk: 'open' },
  worried:   { eyes: 'worry', mouth: 'wavy',  talk: 'open' },
  sad:       { eyes: 'sad',   mouth: 'frown', talk: 'open' },
  cry:       { eyes: 'teary', mouth: 'wavy',  talk: 'open' },
  scared:    { eyes: 'wide',  mouth: 'wavy',  talk: 'o' },
  surprised: { eyes: 'wide',  mouth: 'o',     talk: 'o' },
  stern:     { eyes: 'flat',  mouth: 'flat',  talk: 'open' },
  grumpy:    { eyes: 'angry', mouth: 'frown', talk: 'shout' },
  sly:       { eyes: 'sly',   mouth: 'smirk', talk: 'grin' },
  clever:    { eyes: 'sly',   mouth: 'smile', talk: 'grin' },
  brave:     { eyes: 'firm',  mouth: 'smile', talk: 'open' },
  panic:     { eyes: 'wide',  mouth: 'shout', talk: 'shout' },
  cackle:    { eyes: 'arc',   mouth: 'teeth', talk: 'teeth' },
  sleep:     { eyes: 'shut',  mouth: 'small', talk: 'small' },
};
const EYE_KINDS = ['dot', 'arc', 'worry', 'sad', 'teary', 'wide', 'flat', 'angry', 'sly', 'firm', 'shut'];
const MOUTH_KINDS = ['smile', 'grin', 'open', 'wavy', 'frown', 'o', 'flat', 'shout', 'smirk', 'teeth', 'small', 'chew'];

/**
 * buildPerson(H, o): o = { name, height (world units), legH, torsoH, torsoW, headR (card units of a 1-unit-tall
 * figure), skin, hair, hairStyle ('boy' | 'braids' | 'beard' | 'bun' | 'witch'), top, top2 (trim), bottom, shoe,
 * dress (bool), apron, hat ('witch' | null), hatCol, nose ('button' | 'long'), cheeks, ribbon }.
 * Returns { group, setFace(name, open), pose(p), headPoint(), hand(i), hat, clips() }.
 */
export function buildPerson(H, o = {}) {
  const S = o.height ?? 1.9, legH = o.legH ?? 0.27, torsoH = o.torsoH ?? 0.3, TW = o.torsoW ?? 0.34, HR = o.headR ?? 0.2;
  const skin = o.skin ?? '#f3cfae', skinD = P2.shade(skin, -0.1), hair = o.hair ?? '#7a4a26', hairD = P2.shade(hair, -0.18), top = o.top ?? '#5f86b8', top2 = o.top2 ?? P2.shade(top, 0.2);
  const bottom = o.bottom ?? '#6d5a48', shoe = o.shoe ?? '#5a3a22', name = o.name ?? 'person';
  const K = actorKit(H, { T: 0.018, ppu: 520, edge: 0.007, edgeColor: P2.shade(skin, -0.25), depth: 0.3, shade: '#4a2a14' });
  const T = K.T, GAP = 0.008, g = new THREE.Group(); g.name = name; g.scale.setScalar(S);
  const root = pivot(g, 0, 0, 0, `${name} root`), hop = pivot(root, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, legH, 0, `${name} tilt`);
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a2a14', { alpha: 0.18, blurPx: 6 }); };
  const ZB = 0.05;

  // ---- legs: on hip pivots (they swing in a walk); shoes printed at the foot ---------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, legH);
    c.fillStyle = ink(o.dress ? (o.stocking ?? P2.shade(skin, -0.05)) : bottom); ribbon(c, [[0, 0.02], [0, -legH * 0.5], [0, -legH + 0.05]], o.dress ? 0.07 : 0.11, o.dress ? 0.06 : 0.095);
    c.fillStyle = ink(shoe); D2.ell(c, 0, -legH + 0.035, 0.065, 0.04);
    c.translate(0, -legH);
  }, 0.2, legH + 0.06, `${name} leg`, { layer: { depth: 0.7 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.07, legH, ZB - 0.03, `${name} leg ${sd}`); K.card(legPiece, { parent: p, y: -legH, ry: sd * rad(28), name: `${name} leg ${sd}`, back: flat(P2.shade(o.dress ? skin : bottom, -0.12)) }); return p; });

  // ---- the body: a frontal card (shirt, or dress to the shins) and its profile right behind it (a T) ------------------------
  const skirt = o.dress ? legH * 0.82 : 0, BO = skirt + 0.04;
  const bodyFront = K.piece((c, ink) => {
    c.translate(0, BO);
    if (o.dress) { c.fillStyle = ink(o.skirt ?? top); blob(c, sym([[0, 0.06], [TW * 0.4, 0.04], [TW * 0.62, -skirt * 0.6], [TW * 0.72, -skirt + 0.01], [0, -skirt]])); }
    else { c.fillStyle = ink(bottom); blob(c, sym([[0, 0.05], [TW * 0.42, 0.06], [TW * 0.44, -0.03], [0, -0.035]])); }
    c.fillStyle = ink(top); blob(c, sym([[0, torsoH + 0.005], [TW * 0.32, torsoH], [TW * 0.5, torsoH - 0.06], [TW * 0.46, torsoH * 0.45], [TW * 0.4, 0.02], [0, 0.0]]));
    if (o.apron) { c.fillStyle = ink(o.apron); blob(c, sym([[0, torsoH * 0.6], [TW * 0.22, torsoH * 0.58], [TW * 0.3, 0.0], [TW * 0.4, -skirt * 0.75], [0, -skirt * 0.8]])); }
    c.fillStyle = ink(top2); blob(c, sym([[0, torsoH - 0.01], [TW * 0.2, torsoH - 0.005], [TW * 0.12, torsoH - 0.07], [0, torsoH - 0.09]]));       // the collar
    if (!o.dress) { c.fillStyle = ink(o.belt ?? '#5a3a22'); D2.rect(c, -TW * 0.4, 0.02, TW * 0.8, 0.035, 0.01); }
    c.fillStyle = ink(P2.shade(top, -0.25), 'print'); for (let k = 0; k < 3; k++) D2.ell(c, 0, torsoH * (0.3 + k * 0.2), 0.012, 0.012);   // buttons
    c.translate(0, -BO);
  }, TW * 1.6 + 0.1, torsoH + BO + 0.04, `${name} body`, { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: -BO, z: ZB, parent: tilt, name: `${name} body`, back: flat(P2.shade(top, -0.12)) });
  const D = TW * 0.62;
  const SIDE = [[0, -skirt], [0, torsoH + 0.02], [-D * 0.35, torsoH + 0.03], [-D * 0.8, torsoH - 0.03], [-D * 0.85, torsoH * 0.3], [-D * (o.dress ? 1.0 : 0.8), -skirt + 0.005]];
  const bodySide = K.card([SIDE, (P) => { flat(P2.shade(top, -0.06))(P); if (o.dress) P.layer((c) => D2.rect(c, -D * 1.1, -skirt, D * 1.2, skirt, 0), o.skirt ?? top, { depth: 0.6 }); }],
    { z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });

  // ---- arms: on shoulder pivots beside the body; a hand frame to hold things --------------------------------------------
  const armL = torsoH * 0.95;
  const armPiece = K.piece((c, ink) => {
    c.translate(0, armL + 0.04);
    c.fillStyle = ink(top); ribbon(c, [[0, 0], [0.008, -armL * 0.5], [0, -armL + 0.04]], 0.085, 0.07);
    c.fillStyle = ink(top2); D2.ell(c, 0, -armL + 0.045, 0.042, 0.022);
    c.fillStyle = ink(skin); D2.ell(c, 0, -armL + 0.005, 0.042, 0.045);
    c.translate(0, -armL - 0.04);
  }, 0.16, armL + 0.1, `${name} arm`, { layer: { depth: 0.7 } });
  const hands = [];
  const arms = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * (TW * 0.5 + 0.012), torsoH - 0.035, ZB + T + GAP + 0.01, `${name} arm ${sd}`);
    K.card(armPiece, { parent: p, y: -armL - 0.04, ry: sd * rad(30), name: `${name} arm ${sd}`, back: flat(P2.shade(top, -0.12)) });
    hands.push(pivot(p, 0, -armL + 0.005, 0.03, `${name} hand ${sd}`));
    return p;
  });

  // ---- the head ------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, torsoH, 0.02, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.07, CY = HR * 0.98;                                // the face plane; the face's centre above the neck
  const FACE = (() => { const pts = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, k = 1 + 0.06 * Math.cos(2 * a) - 0.05 * Math.sin(a); pts.push([Math.cos(a) * HR * 1.04 * k, CY + Math.sin(a) * HR * (Math.sin(a) < 0 ? 0.95 : 1)]); } return pts; })();
  // hair behind the face: a bigger silhouette (and the style's own shape)
  const st = o.hairStyle ?? 'boy';
  const OFF = HR * 0.6;
  const hairBack = K.piece((c, ink) => {
    c.translate(0, OFF);
    c.fillStyle = ink(hairD);
    if (st === 'braids') { D2.ell(c, 0, CY + 0.02, HR * 1.12, HR * 1.1); for (const sx of [-1, 1]) { ribbon(c, [[sx * HR * 0.9, CY], [sx * HR * 1.05, CY - HR * 0.8], [sx * HR * 0.95, CY - HR * 1.45]], 0.09, 0.06); } }
    else if (st === 'bun') { D2.ell(c, 0, CY + 0.02, HR * 1.1, HR * 1.08); D2.ell(c, 0, CY + HR * 1.12, HR * 0.5, HR * 0.42); }
    else if (st === 'witch') { blob(c, [[-HR * 1.2, CY - HR * 0.9], [-HR * 1.25, CY + 0.2 * HR], [-HR * 0.8, CY + HR * 1.05], [HR * 0.8, CY + HR * 1.05], [HR * 1.25, CY + 0.2 * HR], [HR * 1.2, CY - HR * 0.9], [HR * 0.9, CY - HR * 1.2], [0, CY - HR * 0.4], [-HR * 0.9, CY - HR * 1.2]]); }
    else D2.ell(c, 0, CY + 0.025, HR * 1.1, HR * 1.06);
    if (st === 'braids') { c.fillStyle = ink(o.ribbon ?? '#d8545a'); for (const sx of [-1, 1]) D2.ell(c, sx * HR * 0.95, CY - HR * 1.35, 0.045, 0.03); }
    c.translate(0, -OFF);
  }, HR * 3, HR * 3.4, `${name} hair`, { layer: { depth: 0.8 } });
  K.card(hairBack, { parent: head, z: ZF - 0.05, y: -OFF, name: `${name} hair back`, back: flat(hairD) });
  // the face: one card per eye kind (skin, fringe, ears, cheeks, nose, brows, eyes)
  const EX = HR * 0.42, EY = CY + HR * 0.08;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EY, hi = (r, dx = -0.006, dy = 0.008) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl, w = 0.011) => line(c, ink, hairD, w, [[x - sx * 0.035, y + lift + tl * 0.016], [x + sx * 0.035, y + lift - tl * 0.016]], false);   // tl > 0: inner end up
    const r = HR * 0.13;
    switch (kind) {
      case 'arc': line(c, ink, INK.eye, 0.012, [[x - 0.03, y - 0.01], [x, y + 0.026], [x + 0.03, y - 0.01]]); brow(0.055, 0); return;
      case 'shut': line(c, ink, INK.eye, 0.011, [[x - 0.03, y + 0.004], [x, y - 0.018], [x + 0.03, y + 0.004]]); return;
      case 'flat': c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.004, r * 0.9, r * 0.75); c.fillStyle = ink(skin, 'print'); D2.rect(c, x - r * 1.2, y + 0.0, r * 2.4, r * 1.2); line(c, ink, INK.eye, 0.01, [[x - r * 1.1, y + 0.002], [x + r * 1.1, y + 0.002]], false); brow(0.04, -0.1); return;
      case 'wide': c.fillStyle = ink(INK.white); D2.ell(c, x, y, r * 1.35, r * 1.45); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.75, r * 0.8); hi(r * 0.3); brow(0.06, -0.3); return;
      default: {
        c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.92, r * 1.08); hi(kind === 'teary' ? r * 0.42 : r * 0.32);
        if (kind === 'teary') { hi(r * 0.22, 0.008, -0.01); c.fillStyle = ink(INK.tear, 'print'); D2.ell(c, x + sx * 0.005, y - r * 1.6, r * 0.38, r * 0.55); }
        if (kind === 'worry' || kind === 'teary') brow(0.046, 1.0);
        if (kind === 'sad') { brow(0.042, 1.2); }
        if (kind === 'angry') brow(0.036, -1.3, 0.013);
        if (kind === 'firm') brow(0.04, -0.6, 0.012);
        if (kind === 'sly') { c.fillStyle = ink(skin, 'print'); D2.rect(c, x - r * 1.2, y + r * 0.15, r * 2.4, r * 1.2); line(c, ink, INK.eye, 0.009, [[x - r * 1.1, y + r * 0.15], [x + r * 1.1, y + r * 0.15]], false); brow(0.044, sx > 0 ? -0.6 : 0.3); }
        if (kind === 'dot') brow(0.046, 0);
      }
    }
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, OFF);
    c.fillStyle = ink(skin); for (const sx of [-1, 1]) D2.ell(c, sx * HR * 1.02, CY - HR * 0.02, HR * 0.17, HR * 0.21);     // ears
    c.fillStyle = ink(skin); blob(c, FACE);
    if (st === 'beard') { c.fillStyle = ink(hair); blob(c, sym([[0, CY - HR * 1.12], [HR * 0.62, CY - HR * 0.9], [HR * 0.98, CY - HR * 0.25], [HR * 0.86, CY - HR * 0.05], [HR * 0.55, CY - HR * 0.3], [0, CY - HR * 0.25]])); }
    c.fillStyle = ink(hair);                                                                                               // the fringe
    if (st === 'witch') blob(c, [[-HR * 1.05, CY + HR * 0.15], [-HR * 0.7, CY + HR * 0.85], [0, CY + HR * 1.02], [HR * 0.7, CY + HR * 0.85], [HR * 1.05, CY + HR * 0.15], [HR * 0.6, CY + HR * 0.55], [0, CY + HR * 0.62], [-HR * 0.6, CY + HR * 0.55]]);
    else if (st === 'braids' || st === 'bun') blob(c, [[-HR * 1.06, CY + HR * 0.05], [-HR * 0.8, CY + HR * 0.8], [0, CY + HR * 1.06], [HR * 0.8, CY + HR * 0.8], [HR * 1.06, CY + HR * 0.05], [HR * 0.75, CY + HR * 0.5], [HR * 0.15, CY + HR * 0.6], [0, CY + HR * 0.42], [-HR * 0.15, CY + HR * 0.6], [-HR * 0.75, CY + HR * 0.5]]);
    else blob(c, [[-HR * 1.08, CY + HR * 0.1], [-HR * 0.85, CY + HR * 0.85], [0, CY + HR * 1.1], [HR * 0.85, CY + HR * 0.85], [HR * 1.08, CY + HR * 0.1], [HR * 0.7, CY + HR * 0.45], [HR * 0.35, CY + HR * 0.62], [HR * 0.05, CY + HR * 0.46], [-HR * 0.3, CY + HR * 0.6], [-HR * 0.7, CY + HR * 0.4]]);
    if (o.cheeks !== false) { c.fillStyle = ink(INK.cheek); for (const sx of [-1, 1]) D2.ell(c, sx * HR * 0.62, CY - HR * 0.28, HR * 0.17, HR * 0.12); }
    if ((o.nose ?? 'button') === 'button') { c.fillStyle = ink(skinD, 'print'); D2.ell(c, 0, CY - HR * 0.12, HR * 0.1, HR * 0.08); }
    if (o.wrinkles) for (const sx of [-1, 1]) line(c, ink, skinD, 0.007, [[sx * HR * 0.62, CY + HR * 0.02], [sx * HR * 0.72, CY - 0.0], [sx * HR * 0.8, CY + HR * 0.04]]);
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -OFF);
  }, HR * 2.8, HR * 2.8, `${name} face ${kind}`, { layer: { depth: 0.8 } });
  const face = K.faces(EYE_KINDS, facePiece, { parent: head, z: ZF, y: -OFF, name: `${name} face`, back: flat(hairD) });
  // the chin plate: the face's lower layer with the mouth on it (the father's beard carries his)
  const MY = CY - HR * 0.48;
  const chinPiece = (kind) => K.piece((c, ink) => {
    c.translate(0, OFF);
    const beard = st === 'beard', base = beard ? hair : skin, w = HR * 0.56, top0 = MY + HR * 0.22;
    c.fillStyle = ink(base); blob(c, beard ? sym([[0, top0 + 0.01], [w * 0.95, top0], [w * 1.25, MY - HR * 0.05], [w * 0.8, MY - HR * 0.5], [0, MY - HR * 0.62]]) : sym([[0, top0], [w * 0.9, top0 - 0.005], [w * 1.05, MY - HR * 0.05], [w * 0.6, MY - HR * 0.36], [0, MY - HR * 0.42]]));
    const m = MY, mw = HR * 0.26;
    const dark = (f) => { c.fillStyle = ink(INK.mouth); f(); };
    switch (kind) {
      case 'smile': line(c, ink, INK.eye, 0.011, [[-mw, m + 0.008], [0, m - 0.022], [mw, m + 0.008]]); break;
      case 'flat': line(c, ink, INK.eye, 0.011, [[-mw * 0.8, m], [mw * 0.8, m]], false); break;
      case 'frown': line(c, ink, INK.eye, 0.011, [[-mw * 0.9, m - 0.014], [0, m + 0.01], [mw * 0.9, m - 0.014]]); break;
      case 'wavy': line(c, ink, INK.eye, 0.01, [[-mw, m - 0.004], [-mw * 0.5, m + 0.008], [0, m - 0.004], [mw * 0.5, m + 0.008], [mw, m - 0.004]], false); break;
      case 'smirk': line(c, ink, INK.eye, 0.011, [[-mw * 0.8, m - 0.002], [mw * 0.3, m - 0.012], [mw * 1.0, m + 0.016]]); break;
      case 'small': dark(() => D2.ell(c, 0, m, mw * 0.25, mw * 0.18)); break;
      case 'o': dark(() => D2.ell(c, 0, m - 0.006, mw * 0.42, mw * 0.55)); break;
      case 'chew': dark(() => D2.ell(c, mw * 0.2, m - 0.002, mw * 0.55, mw * 0.3)); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, mw * 0.2, m - 0.008, mw * 0.3, mw * 0.12); break;
      case 'open': dark(() => D2.ell(c, 0, m - 0.008, mw * 0.62, mw * 0.5)); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, m - 0.02, mw * 0.4, mw * 0.18); break;
      case 'shout': dark(() => blob(c, [[-mw * 0.9, m + 0.01], [0, m + 0.016], [mw * 0.9, m + 0.01], [mw * 0.5, m - 0.045], [-mw * 0.5, m - 0.045]])); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, m - 0.032, mw * 0.4, mw * 0.16); break;
      case 'teeth': case 'grin': dark(() => { c.beginPath(); c.moveTo(-mw, m + 0.01); c.lineTo(mw, m + 0.01); c.bezierCurveTo(mw, m - 0.045, -mw, m - 0.045, -mw, m + 0.01); c.closePath(); c.fill(); });
        if (kind === 'teeth') { c.fillStyle = ink(INK.tooth, 'print'); D2.rect(c, -mw * 0.7, m - 0.004, mw * 1.4, 0.013, 0.004); } else { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, m - 0.022, mw * 0.5, mw * 0.16); } break;
    }
    c.translate(0, -OFF);
  }, HR * 1.8, HR * 1.9, `${name} chin ${kind}`, { layer: { depth: 0.6 }, soft: 0.1 });
  const chin = K.faces(MOUTH_KINDS, chinPiece, { parent: head, z: ZF + T + GAP, name: `${name} chin`, back: flat(skinD) });
  for (const k of MOUTH_KINDS) chin.cards[k].position.y = -OFF;
  // the skull's profile behind the face (a T): the head has depth from the side
  const skull = K.card([[[0, CY - HR * 0.9], [0, CY + HR * 0.95], [-HR * 0.6, CY + HR * 1.05], [-HR * 1.05, CY + HR * 0.55], [-HR * 1.1, CY - HR * 0.3], [-HR * 0.7, CY - HR * 0.95]], (P) => {
    flat(hairD, 0.04)(P);
    P.layer((c) => blob(c, [[0, CY - HR * 0.85], [0, CY + HR * 0.5], [-HR * 0.35, CY + HR * 0.3], [-HR * 0.4, CY - HR * 0.6]]), skin, { depth: 0.6 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(7000 + (o.seed ?? 1), bodySide, skull);
  // a long nose (the witch): a small profile card out of the face
  let nose = null;
  if (o.nose === 'long') {
    nose = K.card([[[0, -0.04], [0.05, -0.02], [0.12, -0.03], [0.14, -0.05], [0.06, -0.075], [0, -0.07]], flat(skinD, 0.04)], { parent: head, y: CY + 0.01, z: ZF + T + GAP * 2, ry: PROFILE, name: `${name} nose` });
    K.card([[sym([[0, 0.03], [0.022, 0.025], [0.03, 0], [0.02, -0.03], [0, -0.035]]), flat(skinD, 0.05)]][0], { parent: head, y: CY - 0.035, z: ZF + T * 2 + GAP * 3, name: `${name} nose tip` });
  }
  // the witch's hat: a cone (front card + profile behind it, a T) on a brim; it can fly off (hat group, head frame)
  let hat = null;
  if (o.hat === 'witch') {
    hat = pivot(head, 0, CY + HR * 0.72, ZF - 0.03, `${name} hat`);
    const hc = o.hatCol ?? '#4a3a6a';
    const cone = K.piece((c, ink) => { c.fillStyle = ink(hc); blob(c, [[-HR * 0.8, 0.0], [-HR * 0.42, HR * 1.2], [-HR * 0.05, HR * 2.1], [HR * 0.5, HR * 2.35], [HR * 0.22, HR * 1.6], [HR * 0.62, 0.0]]); c.fillStyle = ink(o.hatBand ?? '#c99a3e'); D2.rect(c, -HR * 0.74, 0.0, HR * 1.34, HR * 0.24, 0.01); }, HR * 2.2, HR * 2.6, `${name} hat cone`, { layer: { depth: 0.8 } });
    const hf = K.card(cone, { parent: hat, name: `${name} hat`, back: flat(P2.shade(hc, -0.15)) });
    const hs = K.card(cone, { parent: hat, z: -T / 2 - GAP, x: 0, ry: PROFILE, name: `${name} hat side`, back: flat(P2.shade(hc, -0.15)) });
    hs.position.z = 0.0;
    const brim = K.card([sym([[0, HR * 0.95], [HR * 0.8, HR * 0.8], [HR * 1.35, 0.0], [HR * 0.8, -HR * 0.8], [0, -HR * 0.95]]), flat(P2.shade(hc, 0.05))], { parent: hat, rx: -Math.PI / 2, y: 0.004, name: `${name} hat brim` });
    slotted(7100 + (o.seed ?? 1), hf, hs, brim);
  }

  const P = {
    group: g, root, hop, tilt, neck, head, arms, legs, hands, hat, face, chin, expr: null, S, height: S,
    /** The expression by name (PERSON_FACES); open = the mouth on a loud syllable. */
    setFace(n, open = false) { const f = PERSON_FACES[n]; if (!f) throw new Error(`${name}: no expression "${n}"`); face.show(f.eyes); chin.show(open ? f.talk : f.mouth); P.expr = n; },
    /**
     * pose: y (hop, card units), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ down) / headRoll,
     * armL / armR [swing (deg, + forward/up), out (deg away from the body)], step (-1..1: legs apart), kneel (0..1).
     */
    pose(p = {}) {
      hop.position.set(p.x ?? 0, p.y ?? 0, 0);
      tilt.rotation.set(rad(p.lean ?? 0), rad(p.twist ?? 0), rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-40, a[0])), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const s = p.step ?? 0; legs[0].rotation.x = rad(28 * s); legs[1].rotation.x = -rad(28 * s);
    },
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  P.setFace('calm'); P.pose({});
  return P;
}

/** Bird expressions: eye card + beak (closed / open). */
export const BIRD_FACES = { happy: { eye: 'dot', beak: 'shut', talk: 'open' }, joy: { eye: 'arc', beak: 'open', talk: 'open' }, cheeky: { eye: 'wink', beak: 'shut', talk: 'open' }, calm: { eye: 'dot', beak: 'shut', talk: 'open' } };
/**
 * buildBird(H, o): o = { name, kind 'bird' | 'duck', size (world units, body length), body, belly, wing, beak, legs }.
 * Returns { group, setFace, pose({ flap, headYaw, headPitch, bob, tilt }), headPoint, beakFrame, clips }.
 */
export function buildBird(H, o = {}) {
  const duck = o.kind === 'duck', name = o.name ?? (duck ? 'duck' : 'bird'), S = o.size ?? (duck ? 2.8 : 0.55);
  const body = o.body ?? (duck ? '#f4f1ea' : '#9a7350'), belly = o.belly ?? (duck ? '#fbf8f0' : '#efe0c4'), wingC = o.wing ?? (duck ? '#e6e1d6' : '#7d5a3e'), beakC = o.beak ?? (duck ? '#f0a02e' : '#e8a23c');
  const K = actorKit(H, { T: 0.02, ppu: duck ? 260 : 600, edge: 0.008, edgeColor: P2.shade(body, -0.25), depth: 0.35, shade: '#4a3a2a' });
  const T = K.T, GAP = 0.008, g = new THREE.Group(); g.name = name; g.scale.setScalar(S);
  const bob = pivot(g, 0, 0, 0, `${name} bob`), tilt = pivot(bob, 0, duck ? 0.12 : 0.18, 0, `${name} tilt`);
  const flat = (col, k = 0.05) => (Pp) => { Pp.gradient(P2.shade(col, -k), P2.shade(col, k), 0); Pp.innerShade('#4a3a2a', { alpha: 0.16, blurPx: 6 }); };
  // the body in profile (its +x = forward): a plump teardrop with the tail up behind
  const side = K.piece((c, ink) => {
    c.fillStyle = ink(body); blob(c, duck ? [[0.42, 0.18], [0.3, 0.32], [0.0, 0.34], [-0.3, 0.3], [-0.52, 0.42], [-0.5, 0.2], [-0.3, 0.02], [0.1, -0.02], [0.36, 0.04]]
      : [[0.36, 0.2], [0.24, 0.36], [-0.05, 0.36], [-0.3, 0.28], [-0.62, 0.44], [-0.6, 0.32], [-0.3, 0.06], [0.05, 0.0], [0.3, 0.06]]);
    c.fillStyle = ink(belly); blob(c, duck ? [[0.38, 0.12], [0.2, 0.2], [-0.1, 0.16], [-0.2, 0.06], [0.1, 0.0], [0.34, 0.04]] : [[0.32, 0.16], [0.16, 0.22], [-0.1, 0.16], [-0.15, 0.05], [0.1, 0.02], [0.3, 0.07]]);
    if (duck) { c.fillStyle = ink(P2.shade(body, -0.06), 'print'); for (let k = 0; k < 4; k++) D2.ell(c, -0.1 - k * 0.09, 0.24, 0.05, 0.022, 0.4); }
  }, 1.3, 0.6, `${name} body`, { layer: { depth: 0.8 } });
  const bodySide = K.card(side, { parent: tilt, ry: PROFILE, y: -0.02, name: `${name} body side`, back: 'mirror' });
  // the breast across it (a cross): from the front the bird is round
  const breast = K.card([sym([[0, 0.36], [0.14, 0.33], [0.22, 0.2], [0.2, 0.06], [0.1, 0.0], [0, -0.01]]), (Pp) => { flat(belly)(Pp); }], { parent: tilt, z: 0.12, y: -0.02, name: `${name} breast`, back: flat(body) });
  slotted(7200 + (duck ? 1 : 0), bodySide, breast);
  // wings: on pivots at the shoulders, a plane aside of the body each
  const wingPiece = K.piece((c, ink) => { c.fillStyle = ink(wingC); blob(c, [[0.1, 0.02], [0.0, 0.08], [-0.25, 0.06], [-0.48, -0.06], [-0.3, -0.12], [-0.05, -0.1]]); c.fillStyle = ink(P2.shade(wingC, -0.12), 'print'); for (let k = 0; k < 3; k++) D2.ell(c, -0.3 - k * 0.06, -0.06 + k * 0.01, 0.07, 0.018, -0.3); }, 0.7, 0.3, `${name} wing`, { layer: { depth: 0.7 } });
  const wings = [-1, 1].map((sd) => { const p = pivot(tilt, sd * (duck ? 0.2 : 0.23), duck ? 0.24 : 0.25, -0.03, `${name} wing ${sd}`); K.card(wingPiece, { parent: p, ry: PROFILE, y: 0.06, name: `${name} wing ${sd}`, back: 'mirror' }); return p; });
  // the head on a neck pivot: a profile card, a frontal face (replacement eyes), the beak (replacement: shut / open)
  const neck = pivot(tilt, 0, duck ? 0.3 : 0.3, duck ? 0.28 : 0.22, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const HR = duck ? 0.14 : 0.15, HY = duck ? 0.28 : 0.1;
  if (duck) K.card([[[0.08, -0.12], [0.06, 0.22], [-0.1, 0.24], [-0.12, -0.1]], flat(body)], { parent: head, ry: PROFILE, name: `${name} neck card`, back: 'mirror' });
  K.card([(() => { const p = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; p.push([Math.cos(a) * HR * 1.05, HY + Math.sin(a) * HR]); } return p; })(), flat(body)], { parent: head, ry: PROFILE, name: `${name} head side`, back: 'mirror' });
  const eyeP = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(body); D2.ell(c, 0, HY, HR * 0.95, HR * 0.92);
    if (!duck) { c.fillStyle = ink(belly); D2.ell(c, 0, HY - HR * 0.35, HR * 0.6, HR * 0.4); }
    for (const sx of [-1, 1]) {
      const x = sx * HR * 0.45, y = HY + HR * 0.15;
      if (kind === 'arc' || (kind === 'wink' && sx > 0)) line(c, ink, INK.eye, 0.016, [[x - 0.035, y - 0.01], [x, y + 0.025], [x + 0.035, y - 0.01]]);
      else { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, HR * 0.17, HR * 0.2); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.008, y + 0.01, HR * 0.06, HR * 0.06); }
    }
    c.fillStyle = ink(INK.cheek); for (const sx of [-1, 1]) D2.ell(c, sx * HR * 0.62, HY - HR * 0.2, HR * 0.16, HR * 0.1);
  }, HR * 2.4, HR * 2.4 + HY, `${name} face`, { layer: { depth: 0.7 } });
  const face = K.faces(['dot', 'arc', 'wink'], eyeP, { parent: head, z: HR * 1.07, name: `${name} face`, back: flat(body) });
  const beakP = (kind) => K.piece((c, ink) => {
    const op = kind === 'open';
    c.fillStyle = ink(beakC); if (duck) blob(c, [[0, 0.03], [0.12, 0.04], [0.2, 0.02], [0.2, -0.01], [0.1, -0.005], [0, -0.01]]); else blob(c, [[0, 0.03], [0.1, 0.0], [0, -0.025]]);
    if (op) { c.fillStyle = ink(P2.shade(beakC, -0.1)); if (duck) blob(c, [[0, -0.02], [0.18, -0.05], [0.17, -0.075], [0.0, -0.055]]); else blob(c, [[0, -0.03], [0.08, -0.06], [0, -0.06]]); c.fillStyle = ink(INK.mouth); D2.ell(c, 0.03, -0.03, 0.03, 0.012); }
  }, 0.5, 0.24, `${name} beak ${kind}`, { layer: { depth: 0.6 }, soft: 0.1 });
  const beak = K.faces(['shut', 'open'], beakP, { parent: head, z: HR * 1.07 + T + GAP, y: HY - HR * 0.15, ry: PROFILE, name: `${name} beak` });
  // a frontal beak tip too, so it reads from the front
  K.card([sym([[0, duck ? 0.04 : 0.03], [duck ? 0.08 : 0.04, 0.0], [0, duck ? -0.04 : -0.03]]), flat(beakC)], { parent: head, z: HR * 1.07 + T * 2 + GAP * 2, y: HY - HR * 0.15, name: `${name} beak front` });
  // legs (the sparrow): two thin cards with toes
  if (!duck) for (const sd of [-1, 1]) K.card([[[-0.015, 0.2], [0.015, 0.2], [0.015, 0.03], [0.05, 0.0], [-0.05, 0.0], [-0.015, 0.03]], flat('#c48a4a')], { parent: bob, x: sd * 0.07, z: 0.0, ry: PROFILE * 0.5, name: `${name} leg ${sd}` });
  const beakFrame = pivot(head, 0, HY - HR * 0.15, HR * 0.6 + 0.12, `${name} beak frame`);
  const B = {
    group: g, head, neck, wings, tilt, bob, face, beak, beakFrame, S,
    setFace(n, open = false) { const f = BIRD_FACES[n] || BIRD_FACES.happy; face.show(f.eye); beak.show(open ? f.talk : f.beak); },
    pose(p = {}) {
      bob.position.y = p.bob ?? 0; tilt.rotation.set(rad(p.tilt ?? 0), 0, rad(p.roll ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0); head.rotation.x = rad(p.headPitch ?? 0);
      const f = p.flap ?? 0; wings[0].rotation.z = -rad(10 + f * 70); wings[1].rotation.z = rad(10 + f * 70);
    },
    headPoint(x = 0, y = HY, z = HR * 0.5, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  B.setFace('happy'); B.pose({});
  return B;
}

/** buildOwl(H, o): an owl on a branch, front-facing; eyes blink (replacement cards). Returns { group, blink(open) }. */
export function buildOwl(H, o = {}) {
  const S = o.size ?? 1.1, col = o.col ?? '#8a6a4e', belly = o.belly ?? '#d9c39a';
  const K = actorKit(H, { T: 0.02, ppu: 360, edge: 0.008, edgeColor: P2.shade(col, -0.25), depth: 0.4 });
  const g = new THREE.Group(); g.name = 'owl'; g.scale.setScalar(S);
  const flat = (c0) => (Pp) => { Pp.gradient(P2.shade(c0, -0.05), P2.shade(c0, 0.05), 0); Pp.innerShade('#3a2a1a', { alpha: 0.18, blurPx: 6 }); };
  K.card(K.piece((c, ink) => {
    c.fillStyle = ink('#6a4a32'); ribbon(c, [[-0.7, 0.02], [0, 0.0], [0.7, 0.04]], 0.07, 0.05);
    c.fillStyle = ink(col); blob(c, [[0, 0.62], [0.16, 0.66], [0.22, 0.58], [0.26, 0.3], [0.2, 0.06], [0, 0.02], [-0.2, 0.06], [-0.26, 0.3], [-0.22, 0.58], [-0.16, 0.66]]);
    c.fillStyle = ink(belly); blob(c, sym([[0, 0.36], [0.12, 0.32], [0.15, 0.16], [0.08, 0.06], [0, 0.05]]));
    c.fillStyle = ink(P2.shade(belly, -0.2), 'print'); for (let k = 0; k < 6; k++) D2.ell(c, ((k % 3) - 1) * 0.06, 0.12 + Math.floor(k / 3) * 0.08, 0.018, 0.01);
    c.fillStyle = ink('#c48a3a'); for (const sx of [-1, 1]) D2.ell(c, sx * 0.05, 0.03, 0.03, 0.018);
  }, 1.6, 0.72, 'owl body'), { parent: g, name: 'owl body', back: flat(col) });
  const eyes = K.faces(['open', 'shut'], (k) => K.piece((c, ink) => {
    c.fillStyle = ink(P2.shade(col, 0.12)); D2.ell(c, 0, 0.47, 0.19, 0.11);
    for (const sx of [-1, 1]) {
      c.fillStyle = ink('#f3e2b0'); D2.ell(c, sx * 0.085, 0.48, 0.075, 0.075);
      if (k === 'open') { c.fillStyle = ink('#f0b030', 'print'); D2.ell(c, sx * 0.085, 0.48, 0.05, 0.05); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, sx * 0.085, 0.48, 0.028, 0.03); }
      else line(c, ink, INK.eye, 0.014, [[sx * 0.085 - 0.04, 0.48], [sx * 0.085, 0.462], [sx * 0.085 + 0.04, 0.48]]);
    }
    c.fillStyle = ink('#c48a3a'); blob(c, [[0, 0.44], [0.025, 0.42], [0, 0.38], [-0.025, 0.42]]);
  }, 0.4, 0.6, `owl eyes ${k}`), { parent: g, z: 0.03, name: 'owl eyes' });
  return { group: g, blink(open) { eyes.show(open ? 'open' : 'shut'); } };
}
