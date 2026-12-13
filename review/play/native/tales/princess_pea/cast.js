// 완두콩 공주 / the cast: ONE paper person model with options (the king, the queen, the prince and the princess are the
// same build with other colours, hair and crowns), in the manner of lion_mouse's mouse (papercraft mechanisms.md 12):
//   body   a frontal robe card with its profile card right behind it (a T); a cape card behind both (optional)
//   head   on a neck pivot: a frontal face card (REPLACEMENT cards, one per eye kind) with a mouth plate in front of it
//          (replacement cards: each expression's closed mouth and its open, talking mouth), the hair behind, a skull
//          profile slotted across it (a T: it reads from the side), a crown or tiara above (optional), a beard (optional)
//   limbs  arms on shoulder pivots beside the body, flat shoe pads under the hem
// The model faces +z, stands on y = 0, about 3.6 units tall (scaled per person). No generated images.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: the eyes (face card) + the mouth plate when quiet and when on a loud syllable. */
export const PERSON_FACES = {
  calm:      { eyes: 'dot',    mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'arc',    mouth: 'grin',  talk: 'grin' },
  sad:       { eyes: 'sad',    mouth: 'down',  talk: 'sadOpen' },
  whisper:   { eyes: 'wink',   mouth: 'smirk', talk: 'o' },
  sleepy:    { eyes: 'half',   mouth: 'flat',  talk: 'o' },
  surprised: { eyes: 'wide',   mouth: 'o',     talk: 'wow' },
  asleep:    { eyes: 'closed', mouth: 'flat',  talk: 'o' },
  puzzled:   { eyes: 'puzzle', mouth: 'wavy',  talk: 'o' },
};
const EYE_KINDS = ['dot', 'arc', 'sad', 'wink', 'half', 'wide', 'closed', 'puzzle'];
const MOUTHS = ['smile', 'open', 'grin', 'down', 'sadOpen', 'smirk', 'o', 'flat', 'wow', 'wavy'];

/**
 * buildPerson(H, opts): opts = { name, robe, robeDeep, cape (colour or null), ermine (bool: a white fur trim), hair,
 * hairDeep, hairStyle ('short' | 'long' | 'bun' | 'bald'), beard (colour or null), crown ('crown' | 'tiara' | 'circlet' | null),
 * shoe, scale (1 = 3.6 units), skin }. Returns { group, setFace(name, open), pose(p), headPoint(x, y, z), clips }.
 */
export function buildPerson(H, o = {}) {
  const robe = o.robe || INK.princeRobe, robeDeep = o.robeDeep || P2.shade(robe, -0.14), hair = o.hair || INK.hairBrown, hairDeep = o.hairDeep || P2.shade(hair, -0.18), skin = o.skin || INK.skin;
  const K = actorKit(H, { T: 0.05, ppu: 150, edge: 0.016, edgeColor: P2.shade(robe, 0.25), depth: 0.4, shade: '#4a2a1c' });
  const T = K.T, GAP = 0.014, g = new THREE.Group(); g.name = o.name || 'person';
  const hop = pivot(g, 0, 0, 0, `${g.name} hop`), tilt = pivot(hop, 0, 0.12, 0, `${g.name} tilt`);
  const Y = (y) => y - 0.12;
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2010', { alpha: 0.2, blurPx: 7 }); };

  // ---- the body: the robe (front) and its profile behind it (a T) ---------------------------------------------------------
  const ZB = 0.1, DEPTH = 0.5;
  const ROBE = sym([[0, 2.0], [0.2, 1.99], [0.46, 1.9], [0.56, 1.72], [0.46, 1.36], [0.42, 1.18], [0.56, 0.7], [0.72, 0.18], [0.76, 0.06], [0, 0.06]]);
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(robe); blob(c, ROBE);
    c.fillStyle = ink(P2.shade(robe, 0.08)); blob(c, sym([[0, 1.9], [0.14, 1.88], [0.3, 1.6], [0.26, 1.3], [0.2, 0.4], [0.24, 0.12], [0, 0.12]]));      // the front panel, a paler cut
    c.fillStyle = ink(o.belt || INK.gold); D2.rect(c, -0.44, 1.16, 0.88, 0.12, 0.04);                                                               // the belt
    if (o.ermine) { c.fillStyle = ink(INK.ermine); blob(c, sym([[0, 0.36], [0.4, 0.33], [0.7, 0.28], [0.78, 0.06], [0, 0.06]])); c.fillStyle = ink(INK.ermineDot, 'print'); for (const x of [-0.5, -0.17, 0.17, 0.5]) D2.ell(c, x, 0.2, 0.025, 0.04); }
    else { c.fillStyle = ink(robeDeep, 'print'); for (const y of [0.3, 0.42]) D2.rect(c, -0.7 + (0.42 - y) * 0.3, y, 1.4 - (0.42 - y) * 0.6, 0.03); }
    c.fillStyle = ink(P2.shade(robe, -0.2), 'print'); for (const y of [1.5, 1.7]) D2.ell(c, 0, y, 0.035, 0.035);                                  // buttons
    c.fillStyle = ink(skin); blob(c, sym([[0, 2.0], [0.16, 1.99], [0.13, 1.86], [0, 1.82]]));                                                     // the neck
  }, 1.6, 2.04, `${g.name} robe`, { layer: { depth: 0.9 } });
  K.card(bodyFront, { y: Y(0), z: ZB, parent: tilt, name: `${g.name} robe`, back: flat(robeDeep) });
  const SIDE = [[0, 0.06], [0, 1.95], [-0.12, 1.98], [-0.32, 1.86], [-0.4, 1.5], [-0.34, 1.2], [-0.42, 0.6], [-DEPTH, 0.06]];
  const bodySide = K.card([SIDE, flat(P2.shade(robe, -0.06))], { y: Y(0), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${g.name} robe side` });
  let cape = null;
  if (o.cape) {
    const capePiece = K.piece((c, ink) => {
      c.fillStyle = ink(o.cape); blob(c, sym([[0, 1.98], [0.42, 1.95], [0.72, 1.7], [0.82, 1.0], [0.94, 0.12], [0, 0.08]]));
      if (o.ermine) { c.fillStyle = ink(INK.ermine); blob(c, sym([[0, 2.06], [0.36, 2.02], [0.68, 1.86], [0.6, 1.7], [0.3, 1.82], [0, 1.84]])); c.fillStyle = ink(INK.ermineDot, 'print'); for (const x of [-0.45, -0.15, 0.15, 0.45]) D2.ell(c, x, 1.92, 0.022, 0.035); }
    }, 2.0, 2.12, `${g.name} cape`, { layer: { depth: 0.9 } });
    cape = K.card(capePiece, { y: Y(0), z: ZB - DEPTH - 0.06, parent: tilt, name: `${g.name} cape`, back: flat(P2.shade(o.cape, -0.1)) });
  }
  // long hair hangs behind the shoulders: a card of the body (it does not turn with the head), between the T and the cape
  if (o.hairStyle === 'long') {
    K.card(K.piece((c, ink) => { c.fillStyle = ink(hair); blob(c, sym([[0, 1.0], [0.42, 0.98], [0.58, 0.7], [0.62, 0.3], [0.5, 0.0], [0, 0.0]])); }, 1.3, 1.02, `${g.name} long hair`, { layer: { depth: 0.8 } }),
      { y: Y(1.3), z: ZB - DEPTH - 0.025, parent: tilt, name: `${g.name} long hair`, back: flat(hairDeep) });
  }

  // ---- the shoes: flat pads under the hem ----------------------------------------------------------------------------------
  const shoePiece = K.piece((c, ink) => { c.fillStyle = ink(o.shoe || INK.boot); D2.ell(c, 0, 0.18, 0.15, 0.18); }, 0.34, 0.38, `${g.name} shoe`, { layer: { depth: 0.6 }, soft: 0.12 });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.28, 0.025, 0.05, `${g.name} shoe ${sd}`); K.card(shoePiece, { parent: p, rx: Math.PI / 2, z: 0.0, name: `${g.name} shoe ${sd}`, back: false, rim: 0.012 }); return p; });

  // ---- the arms: on shoulder pivots beside the body --------------------------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 1.02);
    c.fillStyle = ink(o.sleeve || robe); ribbon(c, [[0, 0], [0.03, -0.42], [0, -0.82]], 0.26, 0.22);
    if (o.ermine) { c.fillStyle = ink(INK.ermine); D2.rect(c, -0.14, -0.86, 0.28, 0.12, 0.04); }
    c.fillStyle = ink(skin); D2.ell(c, 0, -0.9, 0.12, 0.12);
    c.translate(0, -1.02);
  }, 0.4, 1.06, `${g.name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.6, Y(1.84), ZB + T + GAP + 0.04, `${g.name} arm ${sd}`); K.card(armPiece, { parent: p, y: -1.02, ry: sd * rad(28), name: `${g.name} arm ${sd}`, back: flat(P2.shade(o.sleeve || robe, -0.12), 0.02) }); return p; });

  // ---- the head ------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(1.98), 0.06, `${g.name} neck`), head = pivot(neck, 0, 0, 0, `${g.name} head`);
  const ZF = 0.2, FR = 0.48, FC = 0.56;                     // face plane, face radius, face centre above the neck
  // the hair behind the face (its shape tells who it is), a skull profile slotted across it
  const hairBack = K.piece((c, ink) => {
    c.fillStyle = ink(hair);
    if (o.hairStyle === 'bun') { D2.ell(c, 0, FC + 0.05, FR + 0.08, FR + 0.06); D2.ell(c, 0, FC + FR + 0.12, 0.26, 0.2); }
    else if (o.hairStyle === 'long') blob(c, sym([[0, FC + FR + 0.1], [0.36, FC + FR + 0.02], [0.58, FC + 0.2], [0.62, FC - 0.3], [0.56, 0.02], [0, 0.0]]));
    else if (o.hairStyle === 'bald') D2.ell(c, 0, FC - 0.04, FR + 0.03, FR * 0.86);
    else blob(c, sym([[0, FC + FR + 0.1], [0.36, FC + FR + 0.02], [0.56, FC + 0.24], [0.54, FC - 0.08], [0.42, FC - 0.18], [0, FC - 0.12]]));
  }, 1.36, FC + FR + 0.36, `${g.name} hair`, { layer: { depth: 0.9 } });
  const hairCard = K.card(hairBack, { parent: head, z: 0.0, name: `${g.name} hair`, back: flat(hairDeep) });
  const skull = K.card([[[0.0, FC - 0.42], [0.0, FC + 0.44], [-0.16, FC + 0.5], [-0.34, FC + 0.36], [-0.4, FC + 0.04], [-0.3, FC - 0.3], [-0.12, FC - 0.42]], flat(hairDeep)],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${g.name} skull` });
  slotted(7000 + [...g.name].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) % 99991, hairCard, skull, bodySide);
  // the face: replacement cards, one per eye kind (the fringe printed on it)
  const EY = FC + 0.06, EX = 0.19;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EY, hi = (r, dx = -0.02, dy = 0.024) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tlt, w = 0.026) => line(c, ink, hairDeep, w, [[x - sx * 0.08, y + lift + tlt * 0.04], [x + sx * 0.08, y + lift - tlt * 0.04]], false);
    if (kind === 'arc') { line(c, ink, INK.ink, 0.034, [[x - 0.075, y - 0.02], [x, y + 0.06], [x + 0.075, y - 0.02]]); return; }
    if (kind === 'closed') { line(c, ink, INK.ink, 0.03, [[x - 0.075, y + 0.01], [x, y - 0.05], [x + 0.075, y + 0.01]]); return; }
    if (kind === 'wink' && sx > 0) { line(c, ink, INK.ink, 0.032, [[x - 0.075, y - 0.01], [x, y + 0.05], [x + 0.075, y - 0.01]]); brow(0.14, -0.3); return; }
    if (kind === 'half') { c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x, y - 0.012, 0.055, 0.04); c.fillStyle = ink(skin, 'print'); D2.rect(c, x - 0.08, y, 0.16, 0.08); line(c, ink, INK.ink, 0.028, [[x - 0.075, y + 0.004], [x + 0.075, y + 0.004]], false); return; }
    if (kind === 'wide') { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x, y, 0.08, 0.09); c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x, y, 0.045, 0.05); hi(0.016, -0.014, 0.024); brow(0.17, -0.2); return; }
    c.fillStyle = ink(INK.ink, 'print'); D2.ell(c, x, y, 0.058, 0.066); hi(0.02);
    if (kind === 'sad') brow(0.13, 1.0);
    if (kind === 'puzzle') brow(sx > 0 ? 0.16 : 0.11, sx > 0 ? -0.5 : 0.4);
    if (kind === 'wink') brow(0.14, 0.2);
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(skin); D2.ell(c, 0, FC, FR, FR * 0.98);
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.3, FC - 0.12, 0.085, 0.06); D2.ell(c, 0.3, FC - 0.12, 0.085, 0.06);
    c.fillStyle = ink(INK.skinDeep, 'print'); D2.ell(c, 0, FC - 0.05, 0.04, 0.03);                                                                // the nose
    if (o.hairStyle !== 'bald') { c.fillStyle = ink(hair); blob(c, sym([[0, FC + FR + 0.03], [0.3, FC + FR - 0.04], [0.47, FC + 0.24], [0.4, FC + 0.3], [0.2, FC + 0.3], [0.06, FC + 0.24], [0, FC + 0.3]])); }   // the fringe
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
  }, 1.1, FC + FR + 0.1, `${g.name} face`, { layer: { depth: 0.6 } });
  const face = K.faces(EYE_KINDS, facePiece, { parent: head, z: ZF, name: `${g.name} face`, back: flat(hairDeep), lit: P2.shade(skin, 0.06), rim: 0.012 });
  let beard = null;
  if (o.beard) {
    beard = K.card(K.piece((c, ink) => {
      c.fillStyle = ink(o.beard); blob(c, sym([[0, 0.42], [0.3, 0.44], [0.46, 0.34], [0.42, 0.14], [0.22, -0.0], [0, -0.06]].map(([x, y]) => [x, y + 0.08])));
      c.fillStyle = ink(P2.shade(o.beard, -0.08), 'print'); for (const x of [-0.18, 0, 0.18]) line(c, ink, P2.shade(o.beard, -0.12), 0.016, [[x, 0.36], [x * 1.1, 0.16]], false);
    }, 1.0, 0.56, `${g.name} beard`, { layer: { depth: 0.6 } }), { parent: head, z: ZF + 0.04, y: FC - 0.86, name: `${g.name} beard`, back: flat(P2.shade(o.beard, -0.1)), lit: P2.shade(o.beard, 0.04), rim: 0.01 });
  }
  // the mouth: a small plate in front of the face (on the beard for the king), one card per mouth kind
  const MY = 0.07, MW = 0.24;
  const mouthPiece = (name) => K.piece((c, ink) => {
    c.fillStyle = ink(o.beard ? P2.shade(o.beard, -0.04) : skin); D2.ell(c, 0, MY, MW / 2 + 0.02, 0.085);
    const y = MY;
    if (name === 'smile') line(c, ink, INK.ink, 0.024, [[-0.07, y + 0.015], [0, y - 0.035], [0.07, y + 0.015]]);
    else if (name === 'down') line(c, ink, INK.ink, 0.024, [[-0.06, y - 0.025], [0, y + 0.01], [0.06, y - 0.025]]);
    else if (name === 'flat') line(c, ink, INK.ink, 0.022, [[-0.05, y], [0.05, y]], false);
    else if (name === 'smirk') line(c, ink, INK.ink, 0.024, [[-0.07, y - 0.005], [0.02, y - 0.02], [0.075, y + 0.025]]);
    else if (name === 'wavy') line(c, ink, INK.ink, 0.02, [[-0.07, y - 0.005], [-0.035, y + 0.012], [0, y - 0.01], [0.035, y + 0.012], [0.07, y - 0.005]], false);
    else {
      const w = { open: 0.055, grin: 0.08, sadOpen: 0.05, o: 0.032, wow: 0.045 }[name], hgt = { open: 0.05, grin: 0.055, sadOpen: 0.04, o: 0.035, wow: 0.06 }[name];
      c.fillStyle = ink(INK.mouth, 'print');
      if (name === 'grin') { c.beginPath(); c.moveTo(-w, y + 0.02); c.lineTo(w, y + 0.02); c.bezierCurveTo(w, y - hgt * 1.4, -w, y - hgt * 1.4, -w, y + 0.02); c.closePath(); c.fill(); }
      else D2.ell(c, 0, y - 0.005, w, hgt);
      if (name !== 'o') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, y - hgt * 0.55, w * 0.55, hgt * 0.32); }
    }
  }, MW + 0.08, 0.2, `${g.name} mouth ${name}`, { layer: { depth: 0.0 }, soft: 0 });
  const mouth = K.faces(MOUTHS, mouthPiece, { parent: head, z: ZF + (o.beard ? 0.09 : 0.04), y: FC - 0.32, name: `${g.name} mouth`, back: false, rim: 0.002, lit: o.beard ? P2.shade(o.beard, -0.04) : skin, thick: 0.012 });
  // the crown, the tiara or the circlet: gold card above the fringe
  if (o.crown) {
    const hC = o.crown === 'crown' ? 0.42 : o.crown === 'tiara' ? 0.24 : 0.16, wC = o.crown === 'crown' ? 0.4 : o.crown === 'tiara' ? 0.28 : 0.36;
    K.card(K.piece((c, ink) => {
      c.fillStyle = ink(INK.gold);
      if (o.crown === 'crown') { c.beginPath(); c.moveTo(-wC, 0.0); c.lineTo(wC, 0.0); c.lineTo(wC + 0.04, hC); c.lineTo(wC * 0.5, hC * 0.55); c.lineTo(0, hC + 0.06); c.lineTo(-wC * 0.5, hC * 0.55); c.lineTo(-wC - 0.04, hC); c.closePath(); c.fill(); }
      else if (o.crown === 'tiara') { c.beginPath(); c.moveTo(-wC, 0.0); c.lineTo(wC, 0.0); c.quadraticCurveTo(wC * 0.5, hC * 0.6, 0, hC); c.quadraticCurveTo(-wC * 0.5, hC * 0.6, -wC, 0.0); c.closePath(); c.fill(); }
      else { D2.rect(c, -wC, 0.0, wC * 2, hC * 0.6, 0.03); c.beginPath(); c.moveTo(-0.08, hC * 0.5); c.lineTo(0, hC + 0.04); c.lineTo(0.08, hC * 0.5); c.closePath(); c.fill(); }
      c.fillStyle = ink(INK.goldDeep, 'print'); D2.rect(c, -wC, 0.02, wC * 2, 0.03);
      c.fillStyle = ink(o.gem || INK.gem, 'print'); D2.ell(c, 0, hC * 0.45, 0.05, 0.05); if (o.crown === 'crown') { D2.ell(c, -wC * 0.62, hC * 0.3, 0.035, 0.035); D2.ell(c, wC * 0.62, hC * 0.3, 0.035, 0.035); }
    }, wC * 2 + 0.16, hC + 0.12, `${g.name} crown`, { layer: { depth: 0.6 }, soft: 0.1 }), { parent: head, z: ZF - 0.07, y: FC + FR - 0.05, name: `${g.name} crown`, back: flat(INK.goldDeep) });
  }

  const person = {
    group: g, hop, tilt, neck, head, arms, feet, face, mouth, cape, expr: null, height: 3.6 * (o.scale || 1),
    setFace(name, open = false) { const f = PERSON_FACES[name] || PERSON_FACES.calm; face.show(f.eyes); mouth.show(open ? f.talk : f.mouth); person.expr = name; },
    /** p: y (hop), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ down) / headRoll, armL / armR: [swing
     *  (deg, + forward and up), out (deg away from the body)], step (-1..1, feet apart along the way), shake [dx, dz]. */
    pose(p = {}) {
      hop.position.set(p.shake ? p.shake[0] : 0, p.y ?? 0, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-20, a[0])), 0, sd * rad(6) + sd * rad(a[1] ?? 0), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      for (let i = 0; i < 2; i++) feet[i].position.z = 0.05 + (i ? 1 : -1) * 0.12 * (p.step ?? 0);
    },
    headPoint(x = 0, y = FC, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  g.scale.setScalar(o.scale || 1);
  person.setFace('calm'); person.pose({});
  return person;
}

/** The four of the tale. */
export const CAST = {
  king:   { name: 'king', robe: INK.kingRobe, cape: INK.kingCape, ermine: true, hair: INK.beard, hairDeep: INK.beardDeep, hairStyle: 'bald', beard: INK.beard, crown: 'crown', shoe: INK.boot, scale: 1.05 },
  queen:  { name: 'queen', robe: INK.queenRobe, cape: INK.queenCape, ermine: true, hair: INK.bun, hairDeep: INK.bunDeep, hairStyle: 'bun', crown: 'crown', gem: INK.gemBlue, shoe: INK.shoe, scale: 1.0 },
  prince: { name: 'prince', robe: INK.princeRobe, cape: INK.princeCape, hair: INK.hairBrown, hairDeep: INK.hairBrownDeep, hairStyle: 'short', crown: 'circlet', shoe: INK.boot, belt: INK.gold, scale: 0.98 },
  pea:    { name: 'princess', robe: INK.peaRobe, robeDeep: INK.peaRobeDeep, hair: INK.hairChestnut, hairDeep: INK.hairChestnutDeep, hairStyle: 'long', crown: 'tiara', shoe: INK.shoe, belt: '#f7d9df', scale: 0.92 },
};
