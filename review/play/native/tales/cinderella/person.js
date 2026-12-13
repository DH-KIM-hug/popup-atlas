// 신데렐라 / a person: ONE paper model with options, built in code (no generated images). Cinderella, the two
// stepsisters (one model, two colourings), the stepmother, the fairy godmother and the prince are all this function.
// The designs follow 톡톡 동화극장's cast (who they are, never its art): toy proportions, a big round head (37 % of the
// height), a bell dress or a coat and legs, round cheeks, replacement faces.
//
// Construction (papercraft mechanisms.md section 12: a model, never one flat card), canonical height 3 units:
//   body   a frontal dress (or coat) card with its profile card right behind it (a T); a coat-wearer has two legs
//          on hip pivots (they swing to walk, fold to kneel)
//   arms   ribbon cards on shoulder pivots beside the body, turned a little about their length (never edge-on)
//   head   on a neck pivot: a frontal FACE card (one per expression: eyes, brows, cheeks), the skull's profile behind
//          it (a T), a hair card behind (the silhouette), a fringe layer in front, a MOUTH card (one per mouth shape:
//          the mouth follows the clip envelope); hats, crowns, bows and tiaras are their own small cards
//   looks  replacement outfits (Cinderella's rags and her gown): dress, sleeves and hair are swapped as sets
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes card + mouth card; `talk` = the mouth on a loud syllable. */
export const FACES = {
  calm:    { eyes: 'calm',    mouth: 'smile', talk: 'talk' },
  smile:   { eyes: 'calm',    mouth: 'smile', talk: 'grin' },
  joy:     { eyes: 'happy',   mouth: 'grin',  talk: 'grin' },
  sad:     { eyes: 'sad',     mouth: 'frown', talk: 'wail' },
  cry:     { eyes: 'cry',     mouth: 'wail',  talk: 'wail' },
  wow:     { eyes: 'wide',    mouth: 'o',     talk: 'talk' },
  snooty:  { eyes: 'snooty',  mouth: 'smirk', talk: 'talk' },
  cross:   { eyes: 'firm',    mouth: 'flat',  talk: 'talk' },
  kind:    { eyes: 'kind',    mouth: 'smile', talk: 'talk' },
  worried: { eyes: 'worried', mouth: 'flat',  talk: 'talk' },
  sorry:   { eyes: 'down',    mouth: 'frown', talk: 'talk' },
};
const EYES = ['calm', 'happy', 'sad', 'cry', 'wide', 'snooty', 'firm', 'kind', 'worried', 'down'];
const MOUTHS = { smile: 0, flat: 0, frown: 0, o: 0.05, smirk: 0, grin: 0.07, talk: 0.08, wail: 0.07 };
const HEAD_R = 0.55, HEAD_Y = 2.42, NECK_Y = 1.88;

/**
 * buildPerson(H, opts): opts = { name, scale, skin, cheek, faces: [expression names to build] (default all),
 *   looks: { [name]: { dress, dressDeep, dressLit, hem (half width), waist, trim, apron, patches, sleeve, coat (true:
 *   coat + legs), trouser, boot, hair: { style: 'bun'|'curls'|'tall'|'short'|'hood'|'updo', color, deep }, kerchief,
 *   tiara, crown, ears ('mouse'), tail ('lizard'), collar } }, bow (a bow card on the hair), wand (a star wand in the
 *   right hand) }. Returns the rig: { group, setFace(name, open), setLook(name), pose(p), headPoint(), clips() }.
 */
export function buildPerson(H, o = {}) {
  const name = o.name || 'person', skin = o.skin || INK.skin, skinDeep = P2.shade(skin, -0.1);
  const K = actorKit(H, { T: 0.035, ppu: 150, edge: 0.012, edgeColor: P2.shade(skin, 0.06), depth: 0.35, shade: '#4a2a18' });
  const T = K.T, GAP = 0.014, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0, 0, `${name} tilt`);
  const fabric = (col, k = 0.05, ticks = 0) => (P) => {
    P.gradient(P2.shade(col, -k), P2.shade(col, k), 0);
    if (ticks) P.marks('tick', { color: P2.shade(col, -0.18), alpha: ticks, size: 0.06, units: true, density: 0.3, angle: 1.4, width: 1.6 });
    P.innerShade('#3a2010', { alpha: 0.2, blurPx: 7 });
  };
  const looks = {}, lookNames = Object.keys(o.looks || { main: {} });
  // shoulder and hip pivots are shared by every look; each look puts its own cards on them
  const shoulders = [-1, 1].map((sd) => pivot(tilt, sd * 0.33, 1.76, 0.15, `${name} shoulder ${sd}`));
  const hips = [-1, 1].map((sd) => pivot(tilt, sd * 0.15, 1.02, -0.07, `${name} hip ${sd}`));
  const neck = pivot(tilt, 0, NECK_Y, 0.0, `${name} neck`), head = pivot(neck, 0, HEAD_Y - NECK_Y, 0, `${name} head`);
  const hands = shoulders.map((s, i) => pivot(s, 0, -0.8, 0.02, `${name} hand ${i}`));

  for (const ln of lookNames) {
    const L = (o.looks || {})[ln] || {}, grp = []; looks[ln] = grp;
    const dress = L.dress || '#8d9bb0', deep = L.dressDeep || P2.shade(dress, -0.12), lit = L.dressLit || P2.shade(dress, 0.08);
    const keep = (m) => { grp.push(m); return m; };
    if (!L.coat) {
      // ---- a bell dress: front card + its profile behind (a T) ----------------------------------------------------
      const hem = L.hem ?? 0.6, waist = L.waist ?? 0.2;
      const front = K.piece((c, ink) => {
        c.fillStyle = ink(dress);
        blob(c, sym([[0, 1.95], [0.2, 1.93], [0.31, 1.82], [0.29, 1.62], [waist, 1.32], [waist + 0.08, 1.05], [hem * 0.72, 0.5], [hem, 0.06], [hem * 0.5, 0.02], [0, 0.02]]), 0.9);
        if (L.bodice) { c.fillStyle = ink(L.bodice); blob(c, sym([[0, 1.9], [0.18, 1.88], [0.27, 1.78], [0.25, 1.6], [waist - 0.01, 1.34], [0, 1.3]])); }
        if (L.apron) { c.fillStyle = ink(L.apron); blob(c, sym([[0, 1.3], [0.24, 1.3], [0.3, 0.9], [0.36, 0.34], [0.2, 0.28], [0, 0.27]])); }
        if (L.patches) { c.fillStyle = ink(L.patches); D2.rect(c, -0.47, 0.22, 0.17, 0.15, 0.02); D2.rect(c, 0.36, 0.5, 0.13, 0.13, 0.02); }
        if (L.trim) { c.fillStyle = ink(L.trim); blob(c, sym([[0, 0.16], [hem * 0.5, 0.15], [hem * 0.98, 0.17], [hem * 1.0, 0.06], [hem * 0.5, 0.03], [0, 0.03]])); blob(c, sym([[0, 1.36], [waist + 0.01, 1.36], [waist + 0.02, 1.27], [0, 1.27]])); }
        if (L.lace) { c.fillStyle = ink(L.lace); blob(c, sym([[0, 1.96], [0.17, 1.95], [0.22, 1.86], [0.12, 1.78], [0, 1.74]])); }
        if (L.sash) { c.fillStyle = ink(L.sash); blob(c, sym([[0, 1.38], [waist + 0.02, 1.38], [waist + 0.04, 1.24], [0, 1.24]])); }
        if (L.sparkle) { c.fillStyle = ink(L.sparkle, 'print'); for (const [x, y] of [[-0.3, 0.4], [0.2, 0.7], [-0.1, 0.25], [0.42, 0.3], [-0.42, 0.75], [0.05, 1.0], [0.3, 1.12], [-0.2, 1.0]]) { D2.ell(c, x, y, 0.035, 0.035); } }
      }, hem * 2 + 0.3, 2.1, `${name} dress ${ln}`, { layer: { depth: 0.5 } });
      const fm = keep(K.card(front, { z: 0.06, parent: tilt, name: `${name} dress ${ln}`, back: fabric(deep, 0.03) }));
      const side = [[hem * 0.62, 0.04], [hem * 0.44, 0.5], [0.17, 1.0], [0.12, 1.34], [0.17, 1.7], [0.08, 1.92], [-0.12, 1.92], [-0.22, 1.7], [-0.18, 1.34], [-0.26, 1.0], [-hem * 0.62, 0.5], [-hem * 0.82, 0.04]];
      const sm = keep(K.card([side, fabric(P2.shade(dress, -0.05))], { z: 0.06, ry: PROFILE, parent: tilt, name: `${name} dress side ${ln}` }));
      slotted(9450 + lookNames.indexOf(ln), fm, sm);
    } else {
      // ---- a coat on two legs: the coat card + its profile, legs on hip pivots ------------------------------------
      const front = K.piece((c, ink) => {
        c.fillStyle = ink(dress); blob(c, sym([[0, 1.95], [0.2, 1.93], [0.33, 1.82], [0.31, 1.55], [0.27, 1.25], [0.4, 0.86], [0.3, 0.82], [0, 0.88]]), 0.9);
        if (L.trim) { c.fillStyle = ink(L.trim); D2.rect(c, -0.035, 0.9, 0.07, 1.0, 0.02); blob(c, sym([[0, 1.3], [0.29, 1.3], [0.3, 1.2], [0, 1.2]])); }
        if (L.collar) { c.fillStyle = ink(L.collar); blob(c, sym([[0, 1.97], [0.15, 1.96], [0.22, 1.86], [0.08, 1.74], [0, 1.7]])); }
        if (L.buttons) { c.fillStyle = ink(L.buttons, 'print'); for (const y of [1.65, 1.5, 1.38]) { D2.ell(c, -0.12, y, 0.03, 0.03); D2.ell(c, 0.12, y, 0.03, 0.03); } }
      }, 1.0, 2.1, `${name} coat ${ln}`, { layer: { depth: 0.5 } });
      const fm = keep(K.card(front, { z: 0.06, parent: tilt, name: `${name} coat ${ln}`, back: fabric(deep, 0.03) }));
      const sm = keep(K.card([[[0.26, 0.86], [0.17, 1.3], [0.19, 1.7], [0.08, 1.92], [-0.12, 1.92], [-0.22, 1.7], [-0.2, 1.3], [-0.3, 0.86]], fabric(P2.shade(dress, -0.05))], { z: 0.06, ry: PROFILE, parent: tilt, name: `${name} coat side ${ln}` }));
      slotted(9460 + lookNames.indexOf(ln), fm, sm);
      const legP = K.piece((c, ink) => {
        c.translate(0, 1.04);
        c.fillStyle = ink(L.trouser || INK.trouser); ribbon(c, [[0, 0], [0, -0.55], [0, -0.78]], 0.2, 0.17);
        c.fillStyle = ink(L.boot || INK.boot); ribbon(c, [[0, -0.6], [0, -0.9], [0.04, -0.99]], 0.2, 0.2); D2.ell(c, 0.06, -0.98, 0.13, 0.06);
        c.translate(0, -1.04);
      }, 0.4, 1.1, `${name} leg ${ln}`, { layer: { depth: 0.5 } });
      hips.forEach((hp, i) => keep(K.card(legP, { y: -1.04, z: 0, ry: (i ? -1 : 1) * rad(24), parent: hp, name: `${name} leg ${i} ${ln}`, back: fabric(P2.shade(L.trouser || INK.trouser, -0.1), 0.02) })));
      if (L.tail) {   // a lizard footman's tail, behind
        const tp = K.piece((c, ink) => { c.fillStyle = ink('#7fae5a'); ribbon(c, [[0, 0.5], [-0.3, 0.3], [-0.6, 0.1], [-0.82, 0.18]], 0.2, 0.05); }, 1.1, 0.7, `${name} tail`, { layer: { depth: 0.4 } });
        keep(K.card(tp, { y: 0.4, z: -0.15, ry: PROFILE, parent: tilt, name: `${name} tail` }));
      }
    }
    // ---- sleeves: one arm card per side on the shared shoulder pivots --------------------------------------------
    const sleeve = L.sleeve || dress;
    const armP = K.piece((c, ink) => {
      c.translate(0, 0.86);
      c.fillStyle = ink(sleeve); ribbon(c, [[0, 0], [0.02, -0.35], [0, -0.62]], L.puff ? 0.3 : 0.22, 0.17);
      c.fillStyle = ink(skin); D2.ell(c, 0, -0.76, 0.1, 0.11); ribbon(c, [[0, -0.6], [0, -0.7]], 0.12, 0.12);
      c.translate(0, -0.86);
    }, 0.42, 0.98, `${name} arm ${ln}`, { layer: { depth: 0.5 } });
    shoulders.forEach((s, i) => keep(K.card(armP, { y: -0.86, ry: (i ? 1 : -1) * rad(14), parent: s, name: `${name} arm ${i} ${ln}`, back: fabric(P2.shade(sleeve, -0.1), 0.02) })));
    // ---- hair: the silhouette behind the head and the fringe in front ----------------------------------------------
    const hs = L.hair || { style: 'bun', color: INK.cindHair };
    const hc = hs.color, hd = hs.deep || P2.shade(hc, -0.14), R = HEAD_R;
    const backP = K.piece((c, ink) => {
      c.translate(0, 1.0);
      c.fillStyle = ink(hc);
      if (hs.style === 'bun' || hs.style === 'updo') { D2.ell(c, 0, 0.02, R + 0.07, R + 0.06); D2.ell(c, 0, R + 0.2, hs.style === 'updo' ? 0.3 : 0.24, 0.22); }
      else if (hs.style === 'curls') { D2.ell(c, 0, 0.0, R + 0.1, R + 0.08); for (const sx of [-1, 1]) for (const [x, y, r] of [[0.58, -0.25, 0.2], [0.6, -0.55, 0.18], [0.5, 0.25, 0.2]]) D2.ell(c, sx * x, y, r, r); }
      else if (hs.style === 'tall') { D2.ell(c, 0, 0.0, R + 0.08, R + 0.06); blob(c, sym([[0, 1.25], [0.2, 1.2], [0.34, 0.95], [0.36, 0.6], [0.3, 0.4], [0, 0.35]])); }
      else if (hs.style === 'hood') { c.fillStyle = ink(hs.hood || INK.fairy); blob(c, sym([[0, R + 0.32], [0.36, R + 0.22], [R + 0.18, 0.12], [R + 0.2, -0.45], [R + 0.08, -0.7], [0, -0.66]])); }
      else D2.ell(c, 0, 0.04, R + 0.05, R + 0.04);   // short
      c.translate(0, -1.0);
    }, 1.7, 2.5, `${name} hair ${ln}`, { layer: { depth: 0.5 } });
    keep(K.card(backP, { y: -1.0, z: -0.1, parent: head, name: `${name} hair ${ln}`, back: fabric(hd, 0.03) }));
    const fringeP = K.piece((c, ink) => {
      c.translate(0, -0.05);
      c.fillStyle = ink(hs.style === 'hood' ? (hs.fringe || INK.fairyHair) : hc);
      c.beginPath(); c.moveTo(-R - 0.03, 0.12);
      if (hs.style === 'short') { c.bezierCurveTo(-R, 0.55, -0.25, R + 0.06, 0, R + 0.06); c.bezierCurveTo(0.25, R + 0.06, R, 0.55, R + 0.03, 0.12); c.lineTo(R - 0.05, 0.22); c.quadraticCurveTo(0.25, 0.32, 0.1, 0.24); c.quadraticCurveTo(-0.1, 0.38, -R + 0.05, 0.22); }
      else { c.bezierCurveTo(-R, 0.55, -0.25, R + 0.06, 0, R + 0.06); c.bezierCurveTo(0.25, R + 0.06, R, 0.55, R + 0.03, 0.12); c.quadraticCurveTo(0.32, 0.3, 0.06, 0.3); c.lineTo(0, 0.24); c.lineTo(-0.06, 0.3); c.quadraticCurveTo(-0.32, 0.3, -R - 0.03, 0.12); }
      c.closePath(); c.fill();
      if (L.kerchief) { c.fillStyle = ink(L.kerchief); c.beginPath(); c.moveTo(-R - 0.05, 0.3); c.bezierCurveTo(-R + 0.05, 0.75, R - 0.05, 0.75, R + 0.05, 0.3); c.quadraticCurveTo(0, 0.5, -R - 0.05, 0.3); c.closePath(); c.fill(); c.fillStyle = ink(P2.shade(L.kerchief, 0.1), 'print'); for (const x of [-0.25, 0, 0.25]) D2.ell(c, x, 0.5, 0.03, 0.03); }
      c.translate(0, 0.05);
    }, 1.4, 0.8, `${name} fringe ${ln}`, { layer: { depth: 0.4 } });
    keep(K.card(fringeP, { y: 0.05, z: 0.12, parent: head, name: `${name} fringe ${ln}`, back: fabric(hd, 0.02) }));
    if (L.tiara || L.crown) {
      const col = L.crown ? INK.gold : INK.silver, deepC = L.crown ? INK.goldDeep : INK.glassDeep;
      const cp = K.piece((c, ink) => {
        c.fillStyle = ink(col);
        if (L.crown) D2.poly(c, [[-0.26, 0], [0.26, 0], [0.3, 0.3], [0.15, 0.14], [0, 0.34], [-0.15, 0.14], [-0.3, 0.3]]);
        else { blob(c, [[-0.3, 0.0], [-0.2, 0.12], [0, 0.22], [0.2, 0.12], [0.3, 0.0], [0, 0.07]]); }
        c.fillStyle = ink(L.crown ? INK.coral : INK.glass, 'print'); D2.ell(c, 0, L.crown ? 0.12 : 0.1, 0.045, 0.045);
        c.fillStyle = ink(deepC, 'print'); if (L.crown) D2.rect(c, -0.26, 0, 0.52, 0.05);
      }, 0.7, 0.42, `${name} ${L.crown ? 'crown' : 'tiara'}`, { layer: { depth: 0.3 }, soft: 0.1 });
      keep(K.card(cp, { y: R - 0.04, z: L.crown ? 0.0 : 0.175, rx: L.crown ? 0 : -0.25, parent: head, name: `${name} ${L.crown ? 'crown' : 'tiara'} ${ln}` }));
    }
    if (L.ears === 'mouse') {
      const ep = K.piece((c, ink) => { c.fillStyle = ink('#a9927f'); D2.ell(c, 0, 0.2, 0.2, 0.2); c.fillStyle = ink('#f5b1a9'); D2.ell(c, 0, 0.21, 0.13, 0.13); }, 0.44, 0.44, `${name} ear`, { layer: { depth: 0.3 } });
      for (const sd of [-1, 1]) keep(K.card(ep, { x: sd * 0.42, y: 0.32, z: -0.04, rz: -sd * 0.4, parent: head, name: `${name} ear ${sd}` }));
    }
    if (L.hat) {
      const hp = K.piece((c, ink) => { c.fillStyle = ink(L.hat); D2.rect(c, -0.5, 0, 1.0, 0.1, 0.04); D2.rect(c, -0.3, 0.06, 0.6, 0.42, 0.06); c.fillStyle = ink(INK.gold, 'print'); D2.rect(c, -0.3, 0.1, 0.6, 0.06); }, 1.1, 0.55, `${name} hat`, { layer: { depth: 0.4 } });
      keep(K.card(hp, { y: R - 0.12, z: 0.0, parent: head, name: `${name} hat ${ln}` }));
    }
  }
  // the skull's profile behind the face (a T): the head has depth and reads from the side
  const skull = K.card([[[0, -0.5], [0, 0.5], [-0.2, 0.52], [-0.42, 0.36], [-0.5, 0.05], [-0.42, -0.3], [-0.2, -0.48]], fabric(skinDeep, 0.03)], { z: 0.06 - T / 2 - GAP, ry: PROFILE, parent: head, name: `${name} skull` });
  for (const ln of lookNames) for (const m of looks[ln]) if (/ hair /.test(m.name + ' ')) slotted(9400, skull, m);

  // ---- the face: one card per expression (eyes, brows, cheeks); the mouth is its own card ----------------------------
  const want = o.faces || Object.keys(FACES), eyeSet = [...new Set(want.map((f) => FACES[f].eyes))], mouthSet = [...new Set(want.flatMap((f) => [FACES[f].mouth, FACES[f].talk]))];
  const EX = 0.2, EY = 0.04;
  const brow = (c, ink, sx, tilt, lift = 0) => line(c, ink, o.brow || INK.brow, 0.035, [[sx * EX - sx * 0.08, EY + 0.17 + lift + tilt * 0.04], [sx * EX + sx * 0.08, EY + 0.17 + lift - tilt * 0.04]], false);
  const dot = (c, ink, sx, r = 0.062) => { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, sx * EX, EY, r * 0.86, r); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, sx * EX - 0.02, EY + 0.025, 0.02, 0.022); };
  const EYE = {
    calm: (c, ink, s) => { dot(c, ink, s); brow(c, ink, s, 0.1); },
    happy: (c, ink, s) => { line(c, ink, INK.eye, 0.035, [[s * EX - 0.07, EY - 0.02], [s * EX, EY + 0.06], [s * EX + 0.07, EY - 0.02]]); brow(c, ink, s, 0.3, 0.04); },
    sad: (c, ink, s) => { dot(c, ink, s, 0.058); brow(c, ink, s, 1.1, 0.02); c.fillStyle = ink('#a8d4ea', 'print'); D2.ell(c, s * EX - s * 0.02, EY - 0.1, 0.022, 0.032); },
    cry: (c, ink, s) => { line(c, ink, INK.eye, 0.035, [[s * EX - 0.07, EY + 0.03], [s * EX, EY - 0.03], [s * EX + 0.07, EY + 0.03]]); brow(c, ink, s, 1.2, 0.02); c.fillStyle = ink('#a8d4ea', 'print'); D2.ell(c, s * EX + s * 0.04, EY - 0.1, 0.025, 0.04); D2.ell(c, s * EX + s * 0.05, EY - 0.2, 0.02, 0.03); },
    wide: (c, ink, s) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, s * EX, EY, 0.085, 0.095); c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, s * EX, EY, 0.05, 0.056); c.fillStyle = ink(INK.white, 'print'); D2.ell(c, s * EX - 0.015, EY + 0.02, 0.016, 0.016); brow(c, ink, s, -0.2, 0.08); },
    snooty: (c, ink, s) => { dot(c, ink, s); c.fillStyle = ink(skinDeep, 'print'); D2.rect(c, s * EX - 0.08, EY + 0.005, 0.16, 0.08); line(c, ink, INK.eye, 0.03, [[s * EX - 0.075, EY + 0.006], [s * EX + 0.075, EY + 0.006]], false); brow(c, ink, s, s > 0 ? -0.4 : 0.5, 0.05); },
    firm: (c, ink, s) => { dot(c, ink, s, 0.058); brow(c, ink, s, -0.9, -0.01); },
    kind: (c, ink, s) => { line(c, ink, INK.eye, 0.032, [[s * EX - 0.06, EY - 0.01], [s * EX, EY + 0.045], [s * EX + 0.06, EY - 0.01]]); brow(c, ink, s, 0.5, 0.03); },
    worried: (c, ink, s) => { dot(c, ink, s, 0.058); brow(c, ink, s, 1.0, 0.03); },
    down: (c, ink, s) => { c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, s * EX, EY - 0.02, 0.05, 0.045); brow(c, ink, s, 1.0, 0.0); },
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, 0.62);
    c.fillStyle = ink(skin); D2.ell(c, 0, 0, HEAD_R, HEAD_R + 0.01);
    c.fillStyle = ink(o.cheek || INK.cheek, 'print'); D2.ell(c, -0.32, -0.12, 0.09, 0.065); D2.ell(c, 0.32, -0.12, 0.09, 0.065);
    c.fillStyle = ink(skinDeep, 'print'); D2.ell(c, 0, -0.08, 0.04, 0.03);
    if (o.whiskers) for (const sx of [-1, 1]) for (const dy of [0, -0.05]) line(c, ink, '#6a5444', 0.015, [[sx * 0.12, -0.1 + dy], [sx * 0.34, -0.06 + dy * 2]], false);
    if (o.wrinkles) for (const sx of [-1, 1]) line(c, ink, skinDeep, 0.02, [[sx * 0.3, 0.02], [sx * 0.36, -0.04]], false);
    EYE[kind](c, ink, -1); EYE[kind](c, ink, 1);
    c.translate(0, -0.62);
  }, 1.24, 1.26, `${name} face ${kind}`, { layer: { depth: 0.4 }, res: 300 });
  const face = K.faces(eyeSet, facePiece, { parent: head, z: 0.06, y: -0.62, k: 1.8, name: `${name} face`, back: fabric(skinDeep, 0.02) });
  const MY = -0.24;
  const mouthPiece = (m) => {
    const drop = MOUTHS[m];
    return K.piece((c, ink) => {
      c.translate(0, 0.16);
      c.fillStyle = ink(skin); D2.ell(c, 0, -0.012 - drop * 0.4, 0.13, 0.085 + drop * 0.5);              // the mouth plate (a replacement part)
      if (m === 'smile') line(c, ink, INK.eye, 0.03, [[-0.08, 0.02], [0, -0.04], [0.08, 0.02]]);
      else if (m === 'flat') line(c, ink, INK.eye, 0.03, [[-0.06, -0.01], [0.06, -0.01]], false);
      else if (m === 'frown') line(c, ink, INK.eye, 0.03, [[-0.07, -0.04], [0, 0.01], [0.07, -0.04]]);
      else if (m === 'smirk') line(c, ink, INK.eye, 0.03, [[-0.07, -0.02], [0.02, -0.03], [0.08, 0.02]]);
      else {
        const w = { o: 0.04, grin: 0.1, talk: 0.065, wail: 0.08 }[m];
        c.fillStyle = ink(INK.mouth);
        if (m === 'grin') { c.beginPath(); c.moveTo(-w, 0.02); c.lineTo(w, 0.02); c.bezierCurveTo(w, -drop * 1.6, -w, -drop * 1.6, -w, 0.02); c.closePath(); c.fill(); }
        else if (m === 'wail') blob(c, [[-w, -0.03], [-w * 0.5, 0.01], [0, 0.0], [w * 0.5, 0.01], [w, -0.03], [w * 0.5, -0.03 - drop], [0, -0.035 - drop], [-w * 0.5, -0.03 - drop]]);
        else D2.ell(c, 0, -drop * 0.5, w, drop * 0.6 + 0.02);
        if (m !== 'o') { c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, -drop * 0.75, w * 0.5, 0.02); }
      }
      c.translate(0, -0.16);
    }, 0.32, 0.3, `${name} mouth ${m}`, { layer: { depth: 0.25 }, soft: 0.06, res: 320 });
  };
  const mouth = K.faces(mouthSet, mouthPiece, { parent: head, z: 0.06 + T + GAP, y: MY - 0.16, k: 1.8, name: `${name} mouth`, back: false });

  // ---- props in the hands and on the hair ----------------------------------------------------------------------------
  let bow = null, wand = null, held = {};
  if (o.bow) {
    const bp = K.piece((c, ink) => { c.fillStyle = ink(INK.bow); blob(c, [[0, 0.12], [-0.28, 0.3], [-0.3, -0.06], [0, 0.1], [0.3, -0.06], [0.28, 0.3]]); c.fillStyle = ink(P2.shade(INK.bow, -0.15)); D2.ell(c, 0, 0.12, 0.07, 0.07); }, 0.7, 0.5, `${name} bow`, { layer: { depth: 0.35 } });
    bow = K.card(bp, { x: 0.36, y: 0.42, z: -0.02, rz: -0.4, parent: head, name: `${name} bow` }); bow.visible = false;
  }
  if (o.wand) {
    const wp = K.piece((c, ink) => {
      c.fillStyle = ink(INK.goldDeep); ribbon(c, [[0, 0], [0, 0.75]], 0.05, 0.04);
      c.fillStyle = ink(INK.star); const pts = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.08 : 0.19; pts.push([Math.cos(a) * r, 0.84 + Math.sin(a) * r]); } D2.poly(c, pts);
      c.fillStyle = ink(INK.starLit, 'print'); D2.ell(c, -0.03, 0.87, 0.04, 0.04);
    }, 0.5, 1.2, `${name} wand`, { layer: { depth: 0.3 } });
    wand = K.card(wp, { y: -0.05, z: 0.08, rx: -0.5, parent: hands[1], name: `${name} wand` });
  }
  /** Something held in a hand: hold(key, piece-card) is placed by the tale; here only the slots. */
  const rig = {
    group: g, hop, tilt, neck, head, shoulders, hips, hands, face, mouth, looks, bow, wand, held, expr: null, look: null, mouthOpen: false, K,
    setFace(f, open = false) {
      const F = FACES[f] || FACES.calm;
      face.show(face.cards[F.eyes] ? F.eyes : face.names[0]);
      const m = open ? F.talk : F.mouth; mouth.show(mouth.cards[m] ? m : mouth.names[0]);
      rig.expr = f; rig.mouthOpen = open;
    },
    setLook(ln) { if (ln === rig.look) return; if (!looks[ln]) throw new Error(`${name}: no look "${ln}"`); for (const [k, ms] of Object.entries(looks)) for (const m of ms) m.visible = k === ln; rig.look = ln; },
    /**
     * Pose. p: y (hop), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ = down) / headRoll (deg),
     * armL / armR: [swing (deg, + forward and up), out (deg away from the body)], legL / legR (deg, + forward: coat
     * only), turn (deg: the body turns on the spot, added to the group's yaw by the tale).
     */
    pose(p = {}) {
      hop.position.set(p.dx ?? 0, p.y ?? 0, p.dz ?? 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; shoulders[i].rotation.set(-rad(Math.max(-8, a[0])), 0, sd * rad(8 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      hips[0].rotation.x = -rad(p.legL ?? 0); hips[1].rotation.x = -rad(p.legR ?? 0);
    },
    headPoint(x = 0, y = 0, z = 0.1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    handPoint(i = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return hands[i].localToWorld(out.set(0, 0, 0)); },
    clips: () => clips(g),
  };
  g.scale.setScalar(o.scale ?? 1);
  rig.setLook(lookNames[0]); rig.setFace(want[0]); rig.pose({});
  return rig;
}
