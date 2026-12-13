// 호두까기 인형 / a person: ONE paper model with options for every human-shaped part of the cast (Clara, Fritz, the
// godfather, the nutcracker doll, the toy soldiers, the prince, the sugar-plum fairy). Built in code, no generated
// images; who each one is follows 톡톡 동화극장's cast (its designs as the brief, never its art).
//
// Construction (papercraft mechanisms.md section 12; the manner of lion_mouse's mouse), toy proportions: the head is a
// third of the height. Canonical size: about 2.3 units to the crown; `scale` sizes the whole model.
//   body   a frontal card (dress or coat, printed trim) with its profile card right behind it (a T)
//   legs   two leg cards on hip pivots (shoes printed), turned a little outward so they never go knife-thin
//   arms   sleeve cards on shoulder pivots, hands printed; a wand or nothing in the right hand
//   head   on a neck pivot: a frontal FACE card (one REPLACEMENT card per expression and mouth, the way stop-motion
//          paper puppets change face) with the skull's profile behind it (a T) and a back-hair card behind that;
//          hats, crowns, buns and plumes are cards of their own on the head
//   extras a cape or wings behind the body; the nutcracker's lever JAW on its own pivot (it drops on loud syllables,
//          falls askew when the big nut breaks it, and a blue handkerchief is tied round it)
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes, brows and the mouth shut / on a loud syllable. */
export const EXPR = {
  look:    { eyes: 'dot',   brows: 'soft', mouth: 'smile', talk: 'open' },
  happy:   { eyes: 'arc',   brows: 'soft', mouth: 'grin',  talk: 'grinOpen' },
  excited: { eyes: 'wide',  brows: 'up',   mouth: 'o',     talk: 'oOpen' },
  sad:     { eyes: 'dot',   brows: 'sad',  mouth: 'frown', talk: 'sadOpen' },
  calm:    { eyes: 'half',  brows: 'soft', mouth: 'smile', talk: 'open' },
  soft:    { eyes: 'half',  brows: 'sad',  mouth: 'small', talk: 'smallOpen' },
  sleep:   { eyes: 'shut',  brows: 'soft', mouth: 'small', talk: 'small' },
  wonder:  { eyes: 'wide',  brows: 'up',   mouth: 'smile', talk: 'oOpen' },
  stiff:   { eyes: 'paint', brows: 'none', mouth: 'none',  talk: 'none' },
};

export function buildPerson(H, opt = {}) {
  const O = {
    name: 'person', scale: 1, skin: '#f6cfb0', cheek: '#f29a8e', eye: '#2b1a12', brow: '#6a4630',
    hair: '#7b4a2a', hairStyle: 'bob', body: '#e8879a', bodyDeep: null, trim: '#fbf3dc', skirt: true, legs: '#f6cfb0', shoes: '#8a3a2e',
    sleeve: null, buttons: null, belt: null, collar: null, hat: null, hatColor: '#2a2230', plume: '#e0473c', beard: null, patch: false,
    cape: null, wings: false, wand: false, jaw: false, scarf: null, faces: ['look', 'happy'], T: 0.032, ppu: 300, rim: '#d8c3b0', tall: 1, ...opt,
  };
  O.bodyDeep = O.bodyDeep || P2.shade(O.body, -0.16); O.sleeve = O.sleeve || O.body;
  const K = actorKit(H, { T: O.T, ppu: O.ppu, edge: 0.012, edgeColor: O.rim, depth: 0.3, shade: '#4a3020' });
  const T = K.T, GAP = 0.012, g = new THREE.Group(); g.name = O.name;
  const root = pivot(g, 0, 0, 0, `${O.name} root`); root.scale.setScalar(O.scale);
  const hop = pivot(root, 0, 0, 0, `${O.name} hop`), tilt = pivot(hop, 0, 0.5, 0, `${O.name} tilt`);   // leans about the hips
  const Y = (y) => y - 0.5;                                                                            // model height -> tilt-local
  const fill = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#4a3020', { alpha: 0.18, blurPx: 7 }); };
  const TL = O.tall;                                         // a longer body (the grown-ups)

  // ---- legs: on hip pivots, the shoes printed ------------------------------------------------------------------------
  const legPiece = K.piece((c, ink) => {
    c.translate(0, 0.5);
    c.fillStyle = ink(O.legs); ribbon(c, [[0, 0.02], [0, -0.2], [0, -0.42]], 0.13, 0.115);
    c.fillStyle = ink(O.shoes); D2.ell(c, 0.0, -0.45, 0.085, 0.06);
    c.fillStyle = ink(P2.shade(O.shoes, 0.25), 'print'); D2.ell(c, -0.02, -0.43, 0.03, 0.015);
    c.translate(0, -0.5);
  }, 0.24, 0.6, `${O.name} leg`, { layer: { depth: 0.6 } });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.1, 0.5, 0, `${O.name} leg ${sd}`); K.card(legPiece, { parent: p, y: -0.5, ry: sd * rad(24), name: `${O.name} leg ${sd}`, back: fill(P2.shade(O.legs, -0.1), 0.02) }); return p; });

  // ---- the body: frontal card + profile behind (a T) -----------------------------------------------------------------
  const top = 1.3 + (TL - 1) * 0.5, hem = O.skirt ? 0.42 : 0.5, HW = O.skirt ? 0.36 : 0.27;
  const bodyFront = K.piece((c, ink) => {
    c.fillStyle = ink(O.body); blob(c, sym([[0, top], [0.15, top - 0.005], [0.235, top - 0.06], [0.24, top - 0.25], [0.22, (top + hem) / 2], [HW * 0.9, hem + 0.05], [HW, hem], [0, hem - 0.01]]));
    if (O.collar) { c.fillStyle = ink(O.collar); blob(c, sym([[0, top + 0.01], [0.13, top], [0.17, top - 0.07], [0.09, top - 0.13], [0, top - 0.08]])); }
    if (O.belt) { c.fillStyle = ink(O.belt); D2.rect(c, -0.235, top - 0.42, 0.47, 0.07, 0.01); c.fillStyle = ink('#f0c44e', 'print'); D2.rect(c, -0.045, top - 0.425, 0.09, 0.08, 0.012); }
    if (O.skirt) { c.fillStyle = ink(O.trim); blob(c, sym([[0, hem + 0.1], [HW * 0.6, hem + 0.1], [HW * 0.97, hem + 0.06], [HW, hem], [0, hem - 0.01]])); }
    if (O.buttons) { c.fillStyle = ink(O.buttons, 'print'); for (let k = 0; k < 3; k++) D2.ell(c, 0, top - 0.17 - k * 0.12, 0.022, 0.022); }
    if (O.apron) { c.fillStyle = ink(O.apron); blob(c, sym([[0, top - 0.3], [0.12, top - 0.3], [0.16, hem + 0.16], [0, hem + 0.14]])); }
  }, 0.86, top + 0.08, `${O.name} body`, { layer: { depth: 1.0 } });
  K.card(bodyFront, { y: Y(0), z: 0.06, parent: tilt, name: `${O.name} body`, back: fill(O.bodyDeep) });
  const SIDE = [[0.0, hem], [0.0, top - 0.02], [-0.04, top + 0.12], [-0.13, top + 0.12], [-0.17, top - 0.05], [-0.2, (top + hem) / 2], [-0.22 - (O.skirt ? 0.08 : 0), hem]];
  const bodySide = K.card([SIDE, fill(P2.shade(O.body, -0.06))], { y: Y(0), z: 0.06 - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${O.name} body side` });

  // ---- a cape or wings behind the body --------------------------------------------------------------------------------
  if (O.cape) {
    const cp = K.piece((c, ink) => { c.fillStyle = ink(O.cape); blob(c, sym([[0, top + 0.02], [0.26, top - 0.02], [0.36, top - 0.4], [0.42, 0.25], [0.2, 0.2], [0, 0.22]])); c.fillStyle = ink(P2.shade(O.cape, 0.12), 'print'); blob(c, sym([[0, top - 0.05], [0.2, top - 0.08], [0.25, top - 0.3], [0, top - 0.25]])); }, 0.96, top + 0.1, `${O.name} cape`, { layer: { depth: 0.8 } });
    K.card(cp, { y: Y(0), z: -0.24, parent: tilt, name: `${O.name} cape`, back: fill(P2.shade(O.cape, -0.2)) });
  }
  let wings = null;
  if (O.wings) {
    const wp = K.piece((c, ink) => {
      c.translate(0, 0.32);
      c.fillStyle = ink('#eaf4fb'); blob(c, [[0, 0], [0.18, 0.22], [0.42, 0.44], [0.5, 0.3], [0.38, 0.06], [0.44, -0.12], [0.3, -0.28], [0.08, -0.12]]);
      c.fillStyle = ink('#cfe3f4', 'print'); blob(c, [[0.06, 0.02], [0.22, 0.2], [0.38, 0.32], [0.33, 0.12], [0.1, -0.02]]);
      c.fillStyle = ink('#f6c6dc', 'print'); for (const [x, y] of [[0.3, 0.26], [0.25, -0.12], [0.4, 0.0]]) D2.ell(c, x, y, 0.03, 0.03);
    }, 1.1, 0.9, `${O.name} wing`, { layer: { depth: 0.5 } });
    wings = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.06, Y(top - 0.2), -0.2, `${O.name} wing ${sd}`); K.card(wp, { parent: p, y: -0.32, rz: 0, ry: sd > 0 ? 0 : Math.PI, name: `${O.name} wing ${sd}`, back: fill('#dceaf5', 0.02) }); return p; });
  }

  // ---- arms: sleeves on shoulder pivots, the hands printed ----------------------------------------------------------
  const armPiece = K.piece((c, ink) => {
    c.translate(0, 0.46);
    c.fillStyle = ink(O.sleeve); ribbon(c, [[0, 0], [0.01, -0.18], [0, -0.36]], 0.14, 0.12);
    if (O.cuff) { c.fillStyle = ink(O.cuff); D2.rect(c, -0.065, -0.4, 0.13, 0.06, 0.02); }
    c.fillStyle = ink(O.skin); D2.ell(c, 0, -0.42, 0.065, 0.068);
    c.translate(0, -0.46);
  }, 0.22, 0.55, `${O.name} arm`, { layer: { depth: 0.7 } });
  const arms = [-1, 1].map((sd) => { const p = pivot(tilt, sd * 0.255, Y(top - 0.07), 0.07 + T + GAP + 0.02, `${O.name} arm ${sd}`); K.card(armPiece, { parent: p, y: -0.46, ry: sd * rad(28), name: `${O.name} arm ${sd}`, back: fill(P2.shade(O.sleeve, -0.14), 0.02) }); return p; });
  let wand = null;
  if (O.wand) {
    const wp = K.piece((c, ink) => { c.fillStyle = ink('#f0d070'); ribbon(c, [[0, 0], [0, 0.5]], 0.03, 0.03); c.fillStyle = ink('#f7d34a'); const st = []; for (let k = 0; k < 10; k++) { const a = Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 0.05 : 0.12; st.push([Math.cos(a) * r, 0.56 + Math.sin(a) * r]); } blob(c, st, 0.2); }, 0.3, 0.74, `${O.name} wand`, { layer: { depth: 0.6 } });
    wand = K.card(wp, { parent: arms[1], y: -0.44, z: 0.04, rx: -rad(70), name: `${O.name} wand` });
  }

  // ---- the head ------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y(top + 0.02), 0.03, `${O.name} neck`), head = pivot(neck, 0, 0, 0, `${O.name} head`);
  const ZF = 0.13, R0 = 0.4, CY = 0.4;                           // face plane; the face disc's radius and centre
  const hairFront = (c, ink) => {
    const hc = O.hair, s = O.hairStyle;
    c.fillStyle = ink(hc);
    if (s === 'bob') { blob(c, [[-0.43, 0.32], [-0.44, 0.6], [-0.3, 0.8], [0, 0.86], [0.3, 0.8], [0.44, 0.6], [0.43, 0.32], [0.33, 0.5], [0.12, 0.6], [-0.05, 0.55], [-0.2, 0.62], [-0.36, 0.5]]); }
    else if (s === 'short') { blob(c, [[-0.4, 0.42], [-0.41, 0.66], [-0.24, 0.84], [0.02, 0.88], [0.27, 0.84], [0.42, 0.66], [0.4, 0.42], [0.3, 0.6], [0.1, 0.64], [-0.1, 0.6], [-0.3, 0.62]]); }
    else if (s === 'white') { for (const sd of [-1, 1]) blob(c, [[sd * 0.36, 0.24], [sd * 0.47, 0.36], [sd * 0.46, 0.56], [sd * 0.34, 0.62], [sd * 0.3, 0.42]]); }
    else if (s === 'doll') { for (const sd of [-1, 1]) blob(c, [[sd * 0.34, 0.3], [sd * 0.45, 0.44], [sd * 0.44, 0.66], [sd * 0.3, 0.7], [sd * 0.28, 0.48]]); }
    else if (s === 'prince') { blob(c, [[-0.42, 0.36], [-0.43, 0.62], [-0.28, 0.82], [0.02, 0.87], [0.3, 0.8], [0.44, 0.6], [0.42, 0.36], [0.3, 0.56], [0.08, 0.66], [-0.16, 0.58], [-0.32, 0.56]]); }
    else if (s === 'updo') { blob(c, [[-0.42, 0.38], [-0.42, 0.62], [-0.26, 0.82], [0, 0.86], [0.26, 0.82], [0.42, 0.62], [0.42, 0.38], [0.28, 0.6], [0, 0.66], [-0.28, 0.6]]); }
    if (s !== 'white' && s !== 'doll' && s !== 'none') { c.fillStyle = ink(P2.shade(hc, 0.18), 'print'); blob(c, [[-0.24, 0.74], [-0.05, 0.82], [0.12, 0.8], [-0.04, 0.76]]); }
  };
  const eyeAt = (c, ink, kind, sx) => {
    const x = sx * 0.15, y = CY + 0.02;
    if (kind === 'arc') { line(c, ink, O.eye, 0.03, [[x - 0.055, y - 0.015], [x, y + 0.05], [x + 0.055, y - 0.015]]); return; }
    if (kind === 'shut') { line(c, ink, O.eye, 0.026, [[x - 0.055, y + 0.01], [x, y - 0.035], [x + 0.055, y + 0.01]]); return; }
    if (kind === 'half') { c.fillStyle = ink(O.eye, 'print'); D2.ell(c, x, y - 0.012, 0.045, 0.034); c.fillStyle = ink(O.skin, 'print'); D2.rect(c, x - 0.06, y + 0.0, 0.12, 0.06); line(c, ink, O.eye, 0.022, [[x - 0.055, y + 0.004], [x + 0.055, y + 0.004]], false); return; }
    if (kind === 'wide' || kind === 'paint') {
      c.fillStyle = ink('#fffaf0', 'print'); D2.ell(c, x, y, 0.07, 0.08);
      c.fillStyle = ink(kind === 'paint' ? '#2a3a6a' : O.eye, 'print'); D2.ell(c, x, y - 0.005, 0.042, 0.05);
      c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, x - 0.014, y + 0.018, 0.014, 0.014); return;
    }
    c.fillStyle = ink(O.eye, 'print'); D2.ell(c, x, y, 0.045, 0.055);
    c.fillStyle = ink('#ffffff', 'print'); D2.ell(c, x - 0.014, y + 0.02, 0.014, 0.014);
  };
  const browAt = (c, ink, kind, sx) => {
    if (kind === 'none') return;
    const x = sx * 0.15, y = CY + 0.14, k = { soft: 0.0, up: 0.0, sad: 0.9 }[kind] ?? 0, lift = kind === 'up' ? 0.03 : 0;
    line(c, ink, O.hairStyle === 'white' || O.hairStyle === 'doll' ? '#d8d0c8' : O.brow, 0.026, [[x - sx * 0.06, y + lift + k * 0.03], [x + sx * 0.06, y + lift - k * 0.02]], false);
  };
  const mouthAt = (c, ink, kind) => {
    const y = CY - 0.17, dark = '#8c2f28', tongue = '#f0918a';
    if (kind === 'none') return;
    if (kind === 'smile') line(c, ink, dark, 0.024, [[-0.07, y + 0.015], [0, y - 0.035], [0.07, y + 0.015]]);
    else if (kind === 'grin') line(c, ink, dark, 0.026, [[-0.1, y + 0.025], [0, y - 0.05], [0.1, y + 0.025]]);
    else if (kind === 'frown') line(c, ink, dark, 0.024, [[-0.06, y - 0.025], [0, y + 0.01], [0.06, y - 0.025]]);
    else if (kind === 'small') line(c, ink, dark, 0.02, [[-0.03, y], [0.03, y]], false);
    else if (kind === 'o') { c.fillStyle = ink(dark, 'print'); D2.ell(c, 0, y - 0.01, 0.03, 0.036); }
    else {
      const w = { open: 0.06, grinOpen: 0.09, oOpen: 0.045, sadOpen: 0.05, smallOpen: 0.03 }[kind] || 0.05, h = { open: 0.07, grinOpen: 0.07, oOpen: 0.07, sadOpen: 0.05, smallOpen: 0.04 }[kind] || 0.05;
      c.fillStyle = ink(dark, 'print');
      if (kind === 'oOpen' || kind === 'smallOpen') D2.ell(c, 0, y - 0.01, w, h * 0.6);
      else if (kind === 'sadOpen') blob(c, [[-w, y - 0.03], [0, y + 0.02], [w, y - 0.03], [0, y - 0.06]]);
      else { c.beginPath(); c.moveTo(-w, y + 0.02); c.lineTo(w, y + 0.02); c.bezierCurveTo(w, y - h, -w, y - h, -w, y + 0.02); c.closePath(); c.fill(); }
      if (kind !== 'sadOpen') { c.fillStyle = ink(tongue, 'print'); D2.ell(c, 0, y - h * 0.45, w * 0.5, 0.016); }
    }
  };
  const faceName = (e, open) => `${e}${open ? '+' : ''}`;
  const facePiece = (key) => {
    const open = key.endsWith('+'), E = EXPR[key.replace('+', '')];
    return K.piece((c, ink) => {
      c.fillStyle = ink(O.skin); D2.ell(c, -0.39, CY - 0.02, 0.07, 0.09); D2.ell(c, 0.39, CY - 0.02, 0.07, 0.09);   // ears
      c.fillStyle = ink(O.skin); D2.ell(c, 0, CY, R0 * 0.97, R0);
      c.fillStyle = ink(O.cheek, 'print'); D2.ell(c, -0.24, CY - 0.1, 0.07, 0.05); D2.ell(c, 0.24, CY - 0.1, 0.07, 0.05);
      c.fillStyle = ink(P2.shade(O.skin, -0.12), 'print'); D2.ell(c, 0, CY - 0.06, 0.035, 0.03);                    // nose
      hairFront(c, ink);
      for (const sx of [-1, 1]) { eyeAt(c, ink, E.eyes, sx); browAt(c, ink, E.brows, sx); }
      if (O.patch) { c.fillStyle = ink('#1e1a22', 'print'); D2.ell(c, 0.15, CY + 0.02, 0.085, 0.075); line(c, ink, '#1e1a22', 0.018, [[0.06, CY + 0.06], [-0.38, CY + 0.2]], false); line(c, ink, '#1e1a22', 0.018, [[0.23, CY + 0.07], [0.4, CY + 0.12]], false); }
      if (O.beard === 'moustache') { c.fillStyle = ink('#f4efe6'); blob(c, [[-0.17, CY - 0.13], [-0.08, CY - 0.08], [0, CY - 0.1], [0.08, CY - 0.08], [0.17, CY - 0.13], [0.08, CY - 0.15], [0, CY - 0.13], [-0.08, CY - 0.15]]); }
      if (!O.jaw) mouthAt(c, ink, open ? E.talk : E.mouth);
      else { c.fillStyle = ink('#3a1a14', 'print'); D2.rect(c, -0.13, CY - 0.27, 0.26, 0.13, 0.03); }       // the doll's mouth slot (the jaw covers it)
    }, 1.0, 1.0, `${O.name} face ${key}`, { layer: { depth: 0.8 } });
  };
  const keys = []; for (const e of O.faces) { keys.push(faceName(e, false)); if (!O.jaw && EXPR[e].talk !== EXPR[e].mouth) keys.push(faceName(e, true)); }
  const face = K.faces(keys, facePiece, { parent: head, z: ZF, y: 0, name: `${O.name} face`, back: fill(P2.shade(O.hair, -0.05), 0.03) });
  // the skull's profile behind the face (a T), the back hair behind that
  const skull = K.card([[[0, CY - 0.3], [0, CY + 0.36], [-0.14, CY + 0.42], [-0.3, CY + 0.36], [-0.38, CY + 0.12], [-0.33, CY - 0.18], [-0.15, CY - 0.33]], fill(O.hairStyle === 'white' || O.hairStyle === 'doll' ? P2.shade(O.skin, -0.04) : O.hair, 0.04)],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${O.name} skull` });
  if (O.hairStyle !== 'none') {
    const bh = K.piece((c, ink) => {
      c.fillStyle = ink(O.hairStyle === 'doll' ? '#f4efe6' : O.hair);
      if (O.hairStyle === 'bob') blob(c, [[-0.5, 0.05], [-0.52, 0.5], [-0.34, 0.84], [0, 0.92], [0.34, 0.84], [0.52, 0.5], [0.5, 0.05], [0.3, -0.02], [-0.3, -0.02]]);
      else if (O.hairStyle === 'updo') { blob(c, [[-0.47, 0.25], [-0.47, 0.6], [-0.3, 0.84], [0, 0.9], [0.3, 0.84], [0.47, 0.6], [0.47, 0.25]]); D2.ell(c, 0, 0.98, 0.2, 0.16); }
      else if (O.hairStyle === 'white' || O.hairStyle === 'doll') blob(c, [[-0.46, 0.15], [-0.48, 0.5], [-0.3, 0.7], [0.3, 0.7], [0.48, 0.5], [0.46, 0.15], [0.2, 0.05], [-0.2, 0.05]]);
      else blob(c, [[-0.45, 0.3], [-0.46, 0.6], [-0.3, 0.84], [0, 0.9], [0.3, 0.84], [0.46, 0.6], [0.45, 0.3]]);
    }, 1.12, 1.15, `${O.name} back hair`, { layer: { depth: 0.6 } });
    K.card(bh, { parent: head, z: ZF - 0.42, name: `${O.name} back hair`, back: fill(P2.shade(O.hair, -0.1), 0.03) });
  }
  if (O.bow) {   // a hair ribbon (Clara)
    const bp = K.piece((c, ink) => { c.translate(0, 0.1); c.fillStyle = ink(O.bow); blob(c, [[0, 0], [-0.16, 0.1], [-0.2, -0.06], [-0.04, -0.03]]); blob(c, [[0, 0], [0.16, 0.1], [0.2, -0.06], [0.04, -0.03]]); D2.ell(c, 0, 0, 0.045, 0.045); }, 0.46, 0.3, `${O.name} bow`, { layer: { depth: 0.6 } });
    K.card(bp, { parent: head, x: 0.26, y: CY + 0.26, z: ZF + 0.025, rz: -0.35, name: `${O.name} bow` });
  }
  // hats: a top hat, the tall shako with a plume, a crown, a small tiara; each a card on the head (a T with its side)
  let hat = null;
  if (O.hat) {
    const hc = O.hatColor;
    const hp = K.piece((c, ink) => {
      if (O.hat === 'top') { c.fillStyle = ink(hc); D2.rect(c, -0.42, 0, 0.84, 0.08, 0.04); D2.rect(c, -0.27, 0.04, 0.54, 0.5, 0.03); c.fillStyle = ink('#8a2a3a', 'print'); D2.rect(c, -0.27, 0.08, 0.54, 0.08); }
      else if (O.hat === 'shako') {
        c.fillStyle = ink(hc); blob(c, [[-0.33, 0], [-0.36, 0.62], [0, 0.66], [0.36, 0.62], [0.33, 0]]);
        c.fillStyle = ink('#f0c44e', 'print'); D2.rect(c, -0.33, 0.02, 0.66, 0.06); D2.ell(c, 0, 0.32, 0.1, 0.12);
        c.fillStyle = ink(O.plume); blob(c, [[-0.06, 0.6], [-0.1, 0.78], [-0.02, 0.96], [0.06, 0.82], [0.08, 0.62]]);
      } else if (O.hat === 'crown' || O.hat === 'tiara') {
        const h = O.hat === 'crown' ? 0.3 : 0.18, w = O.hat === 'crown' ? 0.3 : 0.24;
        c.fillStyle = ink('#f0c44e'); c.beginPath(); c.moveTo(-w, 0); c.lineTo(-w, h * 0.6); c.lineTo(-w * 0.6, h * 0.4); c.lineTo(-w * 0.3, h); c.lineTo(0, h * 0.5); c.lineTo(w * 0.3, h); c.lineTo(w * 0.6, h * 0.4); c.lineTo(w, h * 0.6); c.lineTo(w, 0); c.closePath(); c.fill();
        c.fillStyle = ink('#e0473c', 'print'); D2.ell(c, 0, h * 0.25, 0.035, 0.035); c.fillStyle = ink('#5aa0d8', 'print'); D2.ell(c, -w * 0.55, h * 0.22, 0.025, 0.025); D2.ell(c, w * 0.55, h * 0.22, 0.025, 0.025);
      }
    }, 1.0, O.hat === 'shako' ? 1.05 : 0.7, `${O.name} hat`, { layer: { depth: 0.7 } });
    const hy = O.hat === 'top' ? CY + 0.3 : O.hat === 'shako' ? CY + 0.24 : CY + 0.33;
    hat = K.card(hp, { parent: head, y: hy, z: ZF + 0.02, name: `${O.name} hat`, back: fill(P2.shade(hc, -0.1), 0.02) });
    if (O.hat === 'top' || O.hat === 'shako') {
      const sw = O.hat === 'top' ? [[0.06, 0], [0.06, 0.5], [-0.46, 0.5], [-0.46, 0]] : [[0.0, 0], [0.0, 0.6], [-0.5, 0.6], [-0.5, 0]];
      const side = K.card([sw.map(([x, y]) => [x, y + 0.04]), fill(P2.shade(hc, -0.05), 0.03)], { parent: head, y: hy, z: ZF + 0.02 - T / 2 - GAP, ry: PROFILE, name: `${O.name} hat side` });
      slotted(7700 + Math.round(Math.random() * 99), hat, side);
    }
  }
  // the nutcracker's lever jaw: a white beard and a chin with the teeth on top; it drops for a loud syllable
  let jaw = null, kerchief = null;
  if (O.jaw) {
    jaw = pivot(head, 0, CY - 0.13, ZF + T + GAP + 0.01, `${O.name} jaw`);
    const jp = K.piece((c, ink) => {
      c.translate(0, 0.36);
      c.fillStyle = ink('#f4efe6'); blob(c, [[-0.2, 0], [-0.22, -0.12], [-0.14, -0.28], [0, -0.34], [0.14, -0.28], [0.22, -0.12], [0.2, 0]]);
      c.fillStyle = ink('#fffaf0', 'print'); for (let k = -2; k <= 2; k++) D2.rect(c, k * 0.05 - 0.02, -0.06, 0.04, 0.05, 0.008);
      c.fillStyle = ink('#d8d0c8', 'print'); for (let k = 0; k < 4; k++) line(c, ink, '#d0c6bc', 0.012, [[-0.12 + k * 0.08, -0.14], [-0.1 + k * 0.07, -0.28]], false);
    }, 0.5, 0.42, `${O.name} jaw`, { layer: { depth: 0.6 } });
    K.card(jp, { parent: jaw, y: -0.36, name: `${O.name} jaw`, back: fill('#e4ddd2', 0.02) });
    // the blue handkerchief, tied round the head and under the jaw (shown from R04 on)
    const kp = K.piece((c, ink) => {
      c.translate(0, 0.5);
      c.fillStyle = ink('#4a7ec8'); blob(c, [[-0.46, 0.2], [-0.44, -0.18], [-0.24, -0.4], [0, -0.46], [0.24, -0.4], [0.44, -0.18], [0.46, 0.2], [0.3, 0.1], [0.2, -0.24], [0, -0.3], [-0.2, -0.24], [-0.3, 0.1]]);
      blob(c, [[0.3, 0.12], [0.52, 0.5], [0.66, 0.36], [0.5, 0.12]]); blob(c, [[0.3, 0.14], [0.36, 0.56], [0.56, 0.6], [0.48, 0.2]]); D2.ell(c, 0.4, 0.16, 0.1, 0.09);
      c.fillStyle = ink('#fbf3dc', 'print'); for (let k = 0; k < 9; k++) D2.ell(c, -0.38 + k * 0.095, -0.2 - Math.sin(k / 8 * Math.PI) * 0.2, 0.02, 0.02);
    }, 1.4, 1.3, `${O.name} handkerchief`, { layer: { depth: 0.6 } });
    kerchief = K.card(kp, { parent: head, y: CY - 0.08 - 0.5, z: ZF + T * 3 + GAP * 4 + 0.05, name: `${O.name} handkerchief`, back: fill('#3a64a8', 0.02) });
    kerchief.visible = false;
  }
  if (O.scarf) {   // the prince wears the blue handkerchief at his collar
    const sp = K.piece((c, ink) => { c.translate(0, 0.32); c.fillStyle = ink(O.scarf); blob(c, [[-0.2, 0.05], [0.2, 0.05], [0.12, -0.05], [0.04, -0.3], [-0.06, -0.26], [-0.12, -0.05]]); D2.ell(c, 0, 0.03, 0.07, 0.06); c.fillStyle = ink('#fbf3dc', 'print'); D2.ell(c, -0.01, -0.18, 0.02, 0.02); D2.ell(c, 0.05, -0.1, 0.02, 0.02); }, 0.5, 0.42, `${O.name} scarf`, { layer: { depth: 0.6 } });
    K.card(sp, { parent: tilt, y: Y(top - 0.02) - 0.32, z: 0.06 + T + GAP + 0.04, name: `${O.name} scarf` });
  }
  slotted(8100 + (O.name.length * 7) % 90, bodySide, skull);

  const P = {
    group: g, root, hop, tilt, neck, head, arms, legs, wings, jaw, kerchief, hat, face, expr: null, opts: O, faces: O.faces,
    /** The expression by name (EXPR); open = the mouth on a loud syllable (the doll's jaw drops). */
    setFace(name, open = false) {
      if (!O.faces.includes(name)) name = O.faces[0];
      const k = faceName(name, open && !O.jaw && EXPR[name].talk !== EXPR[name].mouth); face.show(face.cards[k] ? k : faceName(name, false)); P.expr = name;
      if (jaw && !P.jawOff) jaw.position.y = CY - 0.13 - (open ? 0.07 : 0);
    },
    /** Pose: y (hop), lean / sway (deg), headYaw / headPitch (+ down) / headRoll, armL / armR [swing fwd-up, out] (deg),
     *  step (-1..1 the legs apart), wing (deg flap), jawOff 0..1 (the broken jaw hangs), kneel 0..1 (sits / lies back). */
    pose(p = {}) {
      hop.position.set(p.dx ?? 0, p.y ?? 0, p.dz ?? 0); root.rotation.x = rad(p.lie ?? 0);
      tilt.rotation.set(rad(p.lean ?? 0), 0, rad(p.sway ?? 0));
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0) - tilt.rotation.x * 0.6, 0, rad(p.headRoll ?? 0));
      const arm = (i, a = [0, 0]) => { const sd = i ? 1 : -1; arms[i].rotation.set(-rad(Math.max(-30, a[0])), 0, sd * rad(6 + (a[1] ?? 0)), 'ZXY'); };
      arm(0, p.armL); arm(1, p.armR);
      const st = p.step ?? 0; legs[0].rotation.x = rad(28 * st); legs[1].rotation.x = -rad(28 * st);
      if (p.sit) { legs[0].rotation.x = legs[1].rotation.x = -rad(80 * p.sit); }
      if (wings) { const w = p.wing ?? 0; wings[0].rotation.y = rad(-20 - w); wings[1].rotation.y = rad(20 + w); }
      if (jaw) { const off = p.jawOff ?? 0; P.jawOff = off > 0.01; if (P.jawOff) { jaw.position.y = CY - 0.13 - 0.16 * off; jaw.rotation.z = rad(-24 * off); } else jaw.rotation.z = 0; }
    },
    /** World position of a point in the head's frame (x across, y up, z out of the face). */
    headPoint(x = 0, y = CY, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    handPoint(i = 1, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return arms[i].localToWorld(out.set(0, -0.42, 0.05)); },
    clips: () => clips(g),
    height: (top + 0.9) * O.scale,
  };
  P.setFace(O.faces[0]); P.pose({});
  return P;
}
