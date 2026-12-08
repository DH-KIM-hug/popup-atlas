// 은혜 갚은 까치 / people: ONE parameterised paper puppet for the scholar (선비) and the lady (the serpent's wife in
// human form). Built in code, no generated images; who they are follows 톡톡 동화극장's designs (never its art).
//   outfit 'scholar': a pale jade 도포 with a navy collar and a red sash cord, black shoes, a black horsehair gat
//   outfit 'lady'   : a white 저고리 with a plum ribbon, a long deep-green 치마, black hair in a low bun with a gold pin;
//                     her serpent's tail can peek out from under the hem (tail: true, from the line that says so)
// Construction (papercraft mechanisms.md section 12), ~3.4 units tall with the gat (toy proportions, a big head):
//   body   a frontal card (robe / skirt) with its profile card right behind it (a T); shoe pads on the page
//   arms   wide sleeves on shoulder pivots beside the body (a hand at the cuff); a prop can ride a hand (handL / handR)
//   head   on a neck pivot: a frontal FACE card (one replacement card per expression and per open mouth), the skull's
//          profile right behind it (a T); the scholar's gat: a flat brim card above the brow and a crown T on it
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes + mouth, and the mouth on a loud syllable. */
export const PERSON_FACES = {
  calm:      { eyes: 'dot',    mouth: 'smile', talk: 'open' },
  happy:     { eyes: 'arc',    mouth: 'grin',  talk: 'grin' },
  surprised: { eyes: 'wide',   mouth: 'o',     talk: 'o' },
  brave:     { eyes: 'firm',   mouth: 'flat',  talk: 'open' },
  worried:   { eyes: 'sad',    mouth: 'wavy',  talk: 'cry' },
  scared:    { eyes: 'fear',   mouth: 'wavy',  talk: 'cry' },
  sleep:     { eyes: 'shut',   mouth: 'smile', talk: 'smile' },
  moved:     { eyes: 'shiny',  mouth: 'wavy',  talk: 'cry' },
  sly:       { eyes: 'narrow', mouth: 'smirk', talk: 'open' },
  stern:     { eyes: 'cold',   mouth: 'flat',  talk: 'open' },
  soft:      { eyes: 'shut',   mouth: 'smile', talk: 'open' },
};

/**
 * buildPerson(H, { outfit, faces, name, scale }): faces = the expressions this person needs (PERSON_FACES keys).
 * Returns { group, setFace(name, open), pose(p), headPoint(x, y, z), handL, handR, tail, clips }.
 */
export function buildPerson(H, { outfit = 'scholar', faces: want = Object.keys(PERSON_FACES), name = outfit, scale = 1 } = {}) {
  const LADY = outfit === 'lady';
  const K = actorKit(H, { T: 0.05, ppu: 150, edge: 0.016, edgeColor: LADY ? '#d8d0c0' : '#c9d6cc', depth: 0.5, shade: '#3a2a20' });
  const T = K.T, GAP = 0.016, g = new THREE.Group(); g.name = name;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.1, 0, `${name} tilt`);
  const Y = (y) => y - 0.1;
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#3a2a20', { alpha: 0.18, blurPx: 7 }); };
  const ROBE = LADY ? INK.chima : INK.robe, ROBE_D = LADY ? INK.chimaDeep : INK.robeDeep, ROBE_L = LADY ? INK.chimaLit : INK.robeLit;

  // ---- the body: robe or skirt (frontal) and its profile behind it (a T) ------------------------------------------------
  const ZB = 0.14, HEM = 0.1;
  const OUT = LADY ? sym([[0, 1.74], [0.26, 1.72], [0.46, 1.6], [0.5, 1.36], [0.6, 1.0], [0.76, 0.4], [0.84, 0.04], [0.8, 0], [0, 0]])
    : sym([[0, 1.74], [0.3, 1.72], [0.5, 1.6], [0.56, 1.3], [0.62, 0.7], [0.72, 0.1], [0.72, 0], [0, 0]]);
  const front = K.piece((c, ink) => {
    c.fillStyle = ink(ROBE); blob(c, OUT, 0.6);
    if (LADY) {
      c.fillStyle = ink(ROBE_L); blob(c, [[-0.12, 1.3], [0.22, 1.3], [0.42, 0.6], [0.5, 0.04], [0.1, 0.04], [-0.05, 0.7]]);          // the lit fold of the skirt
      c.fillStyle = ink(INK.jeogori); blob(c, sym([[0, 1.74], [0.26, 1.72], [0.46, 1.6], [0.5, 1.4], [0.42, 1.24], [0, 1.2]]));     // the short jacket
      c.fillStyle = ink(INK.goreum); ribbon(c, [[-0.24, 1.7], [-0.04, 1.42], [0.12, 1.3]], 0.1, 0.09);                                 // the collar band
      ribbon(c, [[0.08, 1.32], [0.14, 1.0], [0.18, 0.78]], 0.1, 0.12); ribbon(c, [[0.06, 1.32], [-0.02, 1.08], [-0.06, 0.92]], 0.09, 0.1);   // the ribbon's two tails
      c.fillStyle = ink(INK.white, 'print'); ribbon(c, [[-0.2, 1.71], [-0.06, 1.52]], 0.05, 0.04);
      c.fillStyle = ink(ROBE_D, 'print'); for (const x of [-0.5, -0.25, 0.3, 0.56]) ribbon(c, [[x * 0.55, 1.15], [x, 0.06]], 0.025, 0.04);
    } else {
      c.fillStyle = ink(ROBE_L); blob(c, [[-0.1, 1.66], [0.2, 1.4], [0.42, 0.6], [0.5, 0.04], [0.06, 0.04], [-0.06, 0.9]]);             // the front panel that overlaps
      c.fillStyle = ink(INK.collar); ribbon(c, [[-0.3, 1.72], [-0.06, 1.44], [0.22, 1.16]], 0.13, 0.12); ribbon(c, [[0.3, 1.72], [0.16, 1.56]], 0.12, 0.1);
      c.fillStyle = ink(INK.white); ribbon(c, [[-0.26, 1.74], [-0.12, 1.6]], 0.07, 0.06);
      c.fillStyle = ink(INK.sash); ribbon(c, [[-0.58, 1.04], [0, 1.0], [0.58, 1.04]], 0.09, 0.09);                                       // the red sash cord and its tassels
      ribbon(c, [[0.16, 1.0], [0.18, 0.7], [0.2, 0.5]], 0.05, 0.05); ribbon(c, [[0.26, 1.0], [0.3, 0.74], [0.33, 0.58]], 0.05, 0.05);
      c.fillStyle = ink(INK.sashDeep); D2.ell(c, 0.2, 0.46, 0.06, 0.09); D2.ell(c, 0.33, 0.54, 0.055, 0.085);
      c.fillStyle = ink(ROBE_D, 'print'); for (const x of [-0.42, -0.2, 0.34]) ribbon(c, [[x * 0.7, 0.95], [x, 0.06]], 0.025, 0.035);
      c.fillStyle = ink(ROBE_D); D2.rect(c, -0.72, 0, 1.44, 0.07);
    }
  }, 1.8, 1.8, `${name} body`, { layer: { depth: 0.8 } });
  K.card(front, { y: Y(HEM), z: ZB, parent: tilt, name: `${name} body`, back: flat(ROBE_D) });
  const SIDE = LADY ? [[0, 0], [0, 1.72], [-0.12, 1.78], [-0.34, 1.7], [-0.46, 1.4], [-0.6, 0.6], [-0.78, 0]]
    : [[0, 0], [0, 1.72], [-0.12, 1.78], [-0.36, 1.7], [-0.5, 1.3], [-0.55, 0.6], [-0.64, 0]];
  const side = K.card([SIDE, (P) => { flat(P2.shade(ROBE, -0.04))(P); if (LADY) P.layer((c) => blob(c, [[0, 1.74], [-0.3, 1.72], [-0.44, 1.4], [-0.3, 1.22], [0, 1.2]]), INK.jeogori, { depth: 0.8 }); else P.layer((c) => D2.rect(c, -0.6, 0.98, 0.62, 0.08), INK.sash, { depth: 0.6 }); }],
    { y: Y(HEM), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });

  // ---- the shoes: flat pads on the page, under the hem -----------------------------------------------------------------
  const shoe = K.piece((c, ink) => { c.fillStyle = ink(LADY ? '#e9e0d0' : INK.shoe); blob(c, [[-0.11, 0], [-0.13, 0.2], [-0.06, 0.4], [0, 0.44], [0.06, 0.4], [0.13, 0.2], [0.11, 0]]); c.fillStyle = ink(LADY ? INK.goreum : '#5a4844', 'print'); D2.ell(c, 0, 0.34, 0.05, 0.05); }, 0.32, 0.46, `${name} shoe`, { layer: { depth: 0.5 }, soft: 0.1 });
  const feet = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.22, 0.03, ZB - 0.1, `${name} foot ${sd}`); K.card(shoe, { parent: p, rx: Math.PI / 2, name: `${name} shoe ${sd}`, back: false, rim: 0.01 }); return p; });

  // ---- the arms: wide sleeves on shoulder pivots ---------------------------------------------------------------------------
  const SLV = LADY ? INK.jeogori : INK.robe, CUFF = LADY ? INK.goreum : INK.robeDeep;
  const sleeve = K.piece((c, ink) => {
    c.translate(0, 1.05);
    c.fillStyle = ink(SLV); blob(c, [[-0.13, 0.04], [0.13, 0.04], [0.24, -0.4], [0.26, -0.8], [0.04, -0.86], [-0.2, -0.8], [-0.17, -0.4]]);
    c.fillStyle = ink(CUFF); blob(c, [[-0.2, -0.72], [0.26, -0.7], [0.26, -0.82], [0.04, -0.88], [-0.2, -0.82]]);
    c.fillStyle = ink(INK.skin); D2.ell(c, 0.04, -0.93, 0.1, 0.1);
    c.fillStyle = ink(P2.shade(SLV, -0.12), 'print'); ribbon(c, [[-0.02, -0.1], [0.0, -0.6]], 0.025, 0.03);
    c.translate(0, -1.05);
  }, 0.6, 1.12, `${name} sleeve`, { layer: { depth: 0.7 } });
  const handL = new THREE.Group(), handR = new THREE.Group();
  const arms = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * 0.56, Y(HEM + 1.6), ZB + T + GAP + 0.03, `${name} arm ${sd}`);
    K.card(sleeve, { parent: p, y: -1.05, ry: sd * rad(18), name: `${name} sleeve ${sd}`, back: flat(P2.shade(SLV, -0.08), 0.02) });
    const hand = sd < 0 ? handL : handR; hand.position.set(0.04 * sd, -0.98, 0.08); p.add(hand);
    return p;
  });

  // ---- the head --------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(HEM + 1.72), 0.06, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.2, EY = 0.56, EX = 0.2, MY = 0.3;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EY, hi = (r, dx = -0.022, dy = 0.026) => { c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x + dx, y + dy, r, r); };
    const brow = (lift, tl, w = 0.032) => line(c, ink, LADY ? INK.hair : INK.brow, w, [[x - sx * 0.08, y + lift + tl * 0.04], [x + sx * 0.08, y + lift - tl * 0.04]], false);   // tl > 0: inner end up
    if (kind === 'arc') { line(c, ink, INK.eye, 0.034, [[x - 0.075, y - 0.02], [x, y + 0.07], [x + 0.075, y - 0.02]]); return; }
    if (kind === 'shut') { line(c, ink, INK.eye, 0.032, [[x - 0.075, y + 0.02], [x, y - 0.045], [x + 0.075, y + 0.02]]); if (!LADY) brow(0.15, 0); return; }
    if (kind === 'wide' || kind === 'fear') {
      c.fillStyle = ink(INK.white); D2.ell(c, x, y, 0.095, 0.105);
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y + (kind === 'fear' ? 0.01 : 0), kind === 'fear' ? 0.042 : 0.05, kind === 'fear' ? 0.048 : 0.056); hi(0.016, -0.014, 0.03);
      brow(kind === 'wide' ? 0.18 : 0.16, kind === 'wide' ? -0.2 : 1.1); return;
    }
    if (kind === 'narrow' || kind === 'cold') {
      c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y - 0.012, 0.07, 0.04);
      line(c, ink, INK.eye, 0.03, [[x - 0.085, y + 0.03], [x + 0.085, y + 0.03 - sx * 0.0]], false);
      brow(0.14, kind === 'cold' ? -0.7 : 0.25); return;
    }
    const r = kind === 'shiny' ? 0.078 : 0.066;
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x, y, r * 0.92, r * 1.08); hi(kind === 'shiny' ? 0.026 : 0.02); if (kind === 'shiny') hi(0.013, 0.024, -0.03);
    if (kind === 'firm') brow(0.14, -0.6, 0.036);
    if (kind === 'sad' || kind === 'shiny') brow(0.15, 1.0);
    if (kind === 'dot' && !LADY) brow(0.16, 0.1);
  };
  const mouthOf = (c, ink, kind) => {
    const col = LADY ? INK.lip : INK.mouth, y = MY;
    if (kind === 'smile') line(c, ink, LADY ? INK.lip : INK.eye, 0.03, [[-0.08, y + 0.02], [0, y - 0.04], [0.08, y + 0.02]]);
    else if (kind === 'smirk') line(c, ink, LADY ? INK.lip : INK.eye, 0.03, [[-0.08, y], [0.02, y - 0.02], [0.09, y + 0.04]]);
    else if (kind === 'flat') line(c, ink, LADY ? INK.lip : INK.eye, 0.03, [[-0.07, y], [0.07, y]], false);
    else if (kind === 'wavy') line(c, ink, INK.eye, 0.028, [[-0.09, y - 0.005], [-0.045, y + 0.02], [0, y - 0.01], [0.045, y + 0.02], [0.09, y - 0.005]], false);
    else if (kind === 'o') { c.fillStyle = ink(col, 'print'); D2.ell(c, 0, y - 0.01, 0.04, 0.05); }
    else {
      const w = { open: 0.07, grin: 0.1, cry: 0.085 }[kind] ?? 0.07, top = y + 0.025, bot = y - 0.075;
      c.fillStyle = ink(col, 'print');
      if (kind === 'grin') { c.beginPath(); c.moveTo(-w, top); c.lineTo(w, top); c.bezierCurveTo(w, bot - 0.02, -w, bot - 0.02, -w, top); c.closePath(); c.fill(); }
      else if (kind === 'cry') blob(c, [[-w, top - 0.02], [0, top], [w, top - 0.02], [w * 0.6, bot], [-w * 0.6, bot]]);
      else D2.ell(c, 0, (top + bot) / 2, w, (top - bot) / 2);
      c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, bot + 0.022, w * 0.5, 0.022);
    }
  };
  const FACE = sym([[0, 0.97], [0.3, 0.96], [0.46, 0.84], [0.52, 0.62], [0.5, 0.4], [0.4, 0.18], [0.22, 0.05], [0, 0.02]]);
  const facePiece = (key) => {
    const [ex, open] = key.split(':'), f = PERSON_FACES[ex];
    return K.piece((c, ink) => {
      c.fillStyle = ink(INK.skin); blob(c, FACE, 0.8);
      c.fillStyle = ink(INK.skin); D2.ell(c, -0.52, 0.52, 0.08, 0.12); D2.ell(c, 0.52, 0.52, 0.08, 0.12);                       // ears
      c.fillStyle = ink(INK.skinLit); blob(c, sym([[0, 0.92], [0.24, 0.9], [0.34, 0.76], [0.26, 0.66], [0, 0.62]]));
      if (LADY) {
        c.fillStyle = ink(INK.hair); blob(c, [[-0.5, 0.56], [-0.47, 0.8], [-0.3, 0.95], [0, 0.98], [0.3, 0.95], [0.47, 0.8], [0.5, 0.56], [0.36, 0.76], [0.04, 0.84], [0, 0.8], [-0.04, 0.84], [-0.36, 0.76]]);
      } else {
        c.fillStyle = ink(INK.hair); blob(c, [[-0.5, 0.62], [-0.46, 0.86], [-0.3, 0.97], [0.3, 0.97], [0.46, 0.86], [0.5, 0.62], [0.42, 0.8], [0.22, 0.86], [-0.22, 0.86], [-0.42, 0.8]]);
        c.fillStyle = ink(INK.gat); D2.rect(c, -0.47, 0.86, 0.94, 0.1, 0.04);                                                         // the 망건 band under the gat
      }
      c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.3, 0.4, 0.075, 0.055); D2.ell(c, 0.3, 0.4, 0.075, 0.055);
      line(c, ink, INK.skinDeep, 0.022, [[-0.03, 0.47], [0.0, 0.42], [0.03, 0.47]]);                                                 // the nose
      eye(c, ink, f.eyes, -1); eye(c, ink, f.eyes, 1);
      mouthOf(c, ink, open ? f.talk : f.mouth);
      if (f.eyes === 'shiny') { c.fillStyle = ink('#bfe3f0', 'print'); D2.ell(c, 0.27, 0.43, 0.025, 0.04); }
    }, 1.24, 1.0, `${name} face ${key}`, { layer: { depth: 0.7 } });
  };
  const keys = []; for (const e of want) { keys.push(e); if (PERSON_FACES[e].talk !== PERSON_FACES[e].mouth) keys.push(e + ':t'); }
  const face = K.faces(keys, facePiece, { parent: head, z: ZF, name: `${name} face`, back: flat(INK.hair, 0.03) });
  const SKULL = LADY ? [[0, 0.06], [0, 0.97], [-0.3, 1.0], [-0.6, 0.9], [-0.74, 0.66], [-0.95, 0.6], [-1.02, 0.42], [-0.92, 0.26], [-0.7, 0.24], [-0.5, 0.08]]
    : [[0, 0.06], [0, 0.97], [-0.3, 0.98], [-0.58, 0.9], [-0.72, 0.62], [-0.66, 0.3], [-0.42, 0.08]];
  const skull = K.card([SKULL, (P) => {
    flat(INK.skin, 0.03)(P);
    P.layer((c) => blob(c, LADY ? [[0, 0.97], [-0.3, 1.0], [-0.6, 0.9], [-0.74, 0.66], [-0.95, 0.6], [-1.02, 0.42], [-0.92, 0.26], [-0.7, 0.28], [-0.5, 0.44], [-0.2, 0.7], [0, 0.78]] : [[0, 0.97], [-0.3, 0.98], [-0.58, 0.9], [-0.72, 0.62], [-0.6, 0.4], [-0.3, 0.7], [0, 0.82]]), INK.hair, { depth: 0.8 });
    P.layer((c) => D2.ell(c, -0.3, 0.5, 0.08, 0.12), INK.skinDeep, { depth: 0.5 });
    if (LADY) P.layer((c) => ribbon(c, [[-0.66, 0.5], [-1.1, 0.4]], 0.05, 0.05), INK.pin, { depth: 0.6 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(9500 + (LADY ? 1 : 0), side, skull);
  let hat = null;
  if (!LADY) {
    hat = new THREE.Group(); hat.name = `${name} gat`; head.add(hat);
    const brim = K.piece((c, ink) => { c.fillStyle = ink(INK.gat); D2.ell(c, 0, 0.82, 0.98, 0.8); c.fillStyle = ink(INK.gatLit); D2.ell(c, -0.1, 0.9, 0.7, 0.55); c.fillStyle = ink(INK.gat); D2.ell(c, 0, 0.82, 0.38, 0.34); }, 2.0, 1.66, `${name} gat brim`, { layer: { depth: 0.5 } });
    K.card(brim, { parent: hat, y: 0.99, z: 0.62, rx: -Math.PI / 2, name: `${name} gat brim`, back: flat(INK.gat, 0.02) });
    const crown = K.piece((c, ink) => { c.fillStyle = ink(INK.gat); blob(c, sym([[0, 0.46], [0.22, 0.45], [0.28, 0.36], [0.3, 0.0], [0, 0]])); c.fillStyle = ink(INK.gatLit); blob(c, [[-0.22, 0.04], [-0.24, 0.36], [-0.12, 0.42], [-0.06, 0.06]]); c.fillStyle = ink('#6a5a52', 'print'); D2.rect(c, -0.3, 0.02, 0.6, 0.06); }, 0.66, 0.5, `${name} gat crown`, { layer: { depth: 0.6 } });
    const cf = K.card(crown, { parent: hat, y: 1.0, z: 0.02, name: `${name} gat crown`, back: flat(INK.gat, 0.02) });
    const cs = K.card([[[0, 0], [0, 0.45], [-0.2, 0.47], [-0.42, 0.4], [-0.46, 0]], flat(INK.gat, 0.03)], { parent: hat, y: 1.0, z: 0.02 - T / 2 - GAP, ry: PROFILE, name: `${name} gat crown side` });
    slotted(9510, cf, cs);
  }

  // ---- the lady's secret: her serpent's tail under the hem -----------------------------------------------------------------
  let tail = null;
  if (LADY) {
    tail = pivot(hop, 0.62, 0.02, -0.25, `${name} tail`);
    const tp = K.piece((c, ink) => {
      c.fillStyle = ink(INK.snake); ribbon(c, [[0, 0.06], [0.3, 0.08], [0.58, 0.16], [0.74, 0.34], [0.7, 0.52], [0.6, 0.58]], (u) => 0.2 * (1 - 0.8 * u));
      c.fillStyle = ink(INK.snakeBelly, 'print'); ribbon(c, [[0.02, 0.0], [0.3, 0.02], [0.56, 0.1]], 0.05, 0.03);
      c.fillStyle = ink(INK.snakeMark, 'print'); for (const [x, y] of [[0.12, 0.08], [0.32, 0.1], [0.5, 0.16], [0.66, 0.3]]) D2.ell(c, x, y, 0.04, 0.03, 0.5);
    }, 1.6, 0.68, `${name} tail`, { layer: { depth: 0.6 } });
    K.card(tp, { parent: tail, ry: -rad(40), name: `${name} tail`, back: flat(INK.snakeDeep, 0.03) });
    tail.visible = false;
  }

  g.scale.setScalar(scale);
  const P = {
    group: g, hop, tilt, neck, head, arms, feet, face, handL, handR, tail, hat, expr: null,
    faces: want,
    /** The expression by name (PERSON_FACES); open = the mouth on a loud syllable. */
    setFace(n, open = false) {
      if (!PERSON_FACES[n]) throw new Error(`${name}: no expression "${n}"`);
      const k = open && face.cards[n + ':t'] ? n + ':t' : n;
      face.show(face.cards[k] ? k : want[0]); P.expr = n;
    },
    /**
     * p: y (hop), lean (deg forward), sway (deg sideways), headYaw / headPitch (+ down) / headRoll (deg), armL / armR:
     * [swing (deg, + forward and up), out (deg away from the body)], step (-1..1: the shoes apart), sit (0..1: sunk
     * down, as kneeling on the floor), shake [dx, dz].
     */
    pose(p = {}) {
      const sit = p.sit ?? 0;
      hop.position.set(p.shake ? p.shake[0] : 0, (p.y ?? 0) - 0.45 * sit, p.shake ? p.shake[1] : 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-12, a[0])), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      for (let i = 0; i < 2; i++) { feet[i].position.z = ZB - 0.1 + (i ? 1 : -1) * 0.16 * (p.step ?? 0) + 0.25 * sit; feet[i].position.y = 0.03 + 0.45 * sit; feet[i].visible = sit < 0.5; }
    },
    headPoint(x = 0, y = 0.55, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  P.setFace(want[0]); P.pose({});
  return P;
}
