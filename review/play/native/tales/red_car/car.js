// 나의 빨간 자동차 / the cars: ONE parameterised paper-model vehicle (no generated images). A car is folded the way a
// paper toy car is: two printed SIDE cards carry its silhouette (body, cabin, windows, wheel arches), and a strip of
// cross panels runs round that profile between them (bumper, hood, windshield, roof, rear window, back, floor), so the
// car is a closed folded tube with no gaps. The face sits on the front: EYES printed on the windshield panel and the
// MOUTH on the bumper panel, both replacement cards (one per expression, swapped like a stop-motion puppet's face).
// Four disc wheels on axle pivots turn with the distance driven. Extras per kind ride on the roof or the bed: a light
// bar (police), a ladder and a hose (fire), a beacon and a back door on a hinge (ambulance), a crane boom and a hook
// (tow truck). The model faces +z, its origin on the ground under its middle.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** Expressions: eyes on the windshield + mouth on the bumper; `talk` = the mouth on a loud syllable. */
export const CAR_FACES = {
  look:  { eyes: 'dot',   mouth: 'smile', talk: 'open' },
  happy: { eyes: 'arc',   mouth: 'grin',  talk: 'grin' },
  wow:   { eyes: 'wide',  mouth: 'o',     talk: 'wow' },
  firm:  { eyes: 'firm',  mouth: 'flat',  talk: 'shout' },
  sad:   { eyes: 'sad',   mouth: 'frown', talk: 'cry' },
  tired: { eyes: 'tired', mouth: 'wavy',  talk: 'cry' },
  sleep: { eyes: 'shut',  mouth: 'smile', talk: 'open' },
};
const EYES = ['dot', 'arc', 'wide', 'firm', 'sad', 'tired', 'shut'];
const MOUTHS = ['smile', 'grin', 'o', 'flat', 'frown', 'wavy', 'open', 'wow', 'shout', 'cry'];

/** The kinds: profile (front-bottom, up over the top, down to back-bottom; x along the car, y up), wheels, inks. */
export const CAR_KINDS = {
  red: { W: 0.78, wheels: [0.4, -0.4], r: 0.17, body: '#d9433a', lit: '#ec6a55', deep: '#a8302c', win: '#cfe3e8', trim: '#fbf3dc',
    prof: [[0.64, 0.1], [0.66, 0.4], [0.3, 0.5], [0.13, 0.82], [-0.3, 0.84], [-0.52, 0.52], [-0.66, 0.45], [-0.65, 0.1]], wind: 2 },
  police: { W: 0.8, wheels: [0.44, -0.44], r: 0.17, body: '#f4efe3', lit: '#fffaf0', deep: '#2f3f6e', win: '#cfe3e8', trim: '#2f3f6e',
    prof: [[0.7, 0.1], [0.71, 0.42], [0.32, 0.5], [0.15, 0.8], [-0.34, 0.82], [-0.56, 0.52], [-0.71, 0.46], [-0.7, 0.1]], wind: 2, band: true },
  fire: { W: 0.84, wheels: [0.58, -0.5], r: 0.18, body: '#e2552e', lit: '#f27a4c', deep: '#b33a22', win: '#cfe3e8', trim: '#f6e7b4',
    prof: [[0.88, 0.1], [0.89, 0.48], [0.64, 0.53], [0.52, 0.9], [0.18, 0.92], [0.16, 0.64], [-0.88, 0.64], [-0.88, 0.1]], wind: 2 },
  amb: { W: 0.84, wheels: [0.47, -0.47], r: 0.17, body: '#f6f1e6', lit: '#fffaf2', deep: '#d9443a', win: '#cfe3e8', trim: '#d9443a',
    prof: [[0.76, 0.1], [0.77, 0.45], [0.56, 0.52], [0.38, 0.92], [-0.76, 0.95], [-0.76, 0.1]], wind: 2, cross: true },
  tow: { W: 0.82, wheels: [0.5, -0.5], r: 0.18, body: '#ef8a2c', lit: '#f8a64c', deep: '#c0661c', win: '#cfe3e8', trim: '#3c3a44',
    prof: [[0.82, 0.1], [0.83, 0.47], [0.56, 0.52], [0.44, 0.9], [0.06, 0.92], [0.04, 0.5], [-0.82, 0.5], [-0.82, 0.1]], wind: 2 },
};

export function buildCar(H, kind = 'red', opts = {}) {
  const S = { ...CAR_KINDS[kind], ...opts }, { W, prof, r } = S;
  const K = actorKit(H, { T: 0.022, ppu: 260, edge: 0.008, edgeColor: P2.shade(S.body, 0.12), depth: 0.3, shade: '#3a2010', bump: 0.5 });
  const T = K.T, g = new THREE.Group(); g.name = `car ${kind}`;
  const hop = pivot(g, 0, 0, 0, `${kind} hop`), body = pivot(hop, 0, 0, 0, `${kind} body`);   // body: rocks and tilts about the middle
  const ext = prof.reduce((e, [x, y]) => ({ x0: Math.min(e.x0, x), x1: Math.max(e.x1, x), y1: Math.max(e.y1, y) }), { x0: 9, x1: -9, y1: 0 });
  const plain = (col, k = 0.04) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0.3); P.innerShade('#3a2010', { alpha: 0.18, blurPx: 6 }); };

  // ---- the side cards: the silhouette, printed (windows, arches, door, stripe, marks) ----------------------------------
  const inset = (pts, d) => { const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length; return pts.map(([x, y]) => [cx + (x - cx) * (1 - d), cy + (y - cy) * (1 - d)]); };
  // the windows: the part of the profile above the belt line, shrunk
  const belt = Math.max(prof[1][1], prof[prof.length - 2][1]) + 0.02;
  const winPoly = (() => { const top = prof.filter(([, y]) => y > belt + 0.05); if (top.length < 2) return null; const xs = top.map((p) => p[0]); return [[Math.max(...xs) + 0.06, belt + 0.03], ...top.map(([x, y]) => [x, y - 0.06]), [Math.min(...xs) - 0.02, belt + 0.03]]; })();
  const sidePaint = (P) => {
    P.gradient(S.deep, S.body, 0.55);
    P.layer(inset(prof, 0.06), S.body, { depth: 0.5 });
    if (S.band) P.layer([[ext.x0 + 0.05, 0.14], [ext.x1 - 0.04, 0.14], [ext.x1 - 0.04, 0.3], [ext.x0 + 0.05, 0.3]], S.deep, { depth: 0.6 });
    P.layer([[ext.x0 + 0.06, belt - 0.07], [ext.x1 - 0.06, belt - 0.07], [ext.x1 - 0.06, belt - 0.035], [ext.x0 + 0.06, belt - 0.035]], S.lit, { depth: 0.4 });   // a lit stripe along the belt
    if (winPoly) {
      // cabin windows split by a pillar
      const xs = winPoly.map((p) => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), mid = (x0 + x1) / 2;
      P.layer(winPoly, P2.shade(S.trim, -0.05), { depth: 0.5 });
      P.layer(inset(winPoly, 0.12), S.win, { depth: 0.6 });
      P.layer((c) => D2.rect(c, mid - 0.025, belt, 0.05, 0.5), P2.shade(S.trim, -0.05), { depth: 0.5 });
      P.layer((c) => { c.beginPath(); c.moveTo(mid + 0.06, belt + 0.07); c.lineTo(mid + 0.13, belt + 0.07); c.lineTo(mid + 0.2, belt + 0.22); c.lineTo(mid + 0.13, belt + 0.22); c.closePath(); c.fill(); }, '#f4fbfb', { depth: 0.3 });   // a glint
    }
    for (const wx of S.wheels) P.layer((c) => { c.beginPath(); c.arc(wx, 0.1, r * 1.22, 0, Math.PI); c.closePath(); c.fill(); }, '#3a2a2a', { depth: 0.6 });   // wheel arches
    P.layer((c) => D2.rect(c, S.wheels[1] + r * 1.4, 0.2, (S.wheels[0] - S.wheels[1]) - r * 2.8, 0.035, 0.015), S.deep, { depth: 0.3 });   // the sill
    P.layer((c) => D2.rect(c, (S.wheels[0] + S.wheels[1]) / 2 + 0.02, belt - 0.15, 0.1, 0.03, 0.015), S.trim, { depth: 0.3 });   // a door handle
    if (S.cross) { const cx = -0.25, cy = 0.55; P.layer((c) => { D2.rect(c, cx - 0.16, cy - 0.05, 0.32, 0.1, 0.02); D2.rect(c, cx - 0.05, cy - 0.16, 0.1, 0.32, 0.02); }, '#d9443a', { depth: 0.7 }); P.layer((c) => D2.rect(c, ext.x0 + 0.04, 0.3, ext.x1 - ext.x0 - 0.1, 0.05), '#d9443a', { depth: 0.5 }); }
    if (kind === 'police') P.layer((c) => { const cx = 0.05, cy = 0.22, R0 = 0.07, R1 = 0.03; c.beginPath(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R1 : R0; c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } c.closePath(); c.fill(); }, '#f2c84a', { depth: 0.6 });
    if (kind === 'fire') { P.layer((c) => D2.rect(c, ext.x0 + 0.04, 0.3, 1.0, 0.06), '#f6e7b4', { depth: 0.5 }); for (let i = 0; i < 4; i++) P.layer((c) => D2.rect(c, -0.8 + i * 0.22, 0.4, 0.16, 0.16, 0.02), S.deep, { depth: 0.5 }); }
    if (kind === 'tow') for (let i = 0; i < 5; i++) P.layer((c) => { c.beginPath(); const x = -0.78 + i * 0.16; c.moveTo(x, 0.36); c.lineTo(x + 0.08, 0.36); c.lineTo(x + 0.16, 0.46); c.lineTo(x + 0.08, 0.46); c.closePath(); c.fill(); }, '#3c3a44', { depth: 0.4 });
    P.innerShade('#3a2010', { alpha: 0.22, blurPx: 6 });
  };
  for (const sd of [-1, 1]) K.card([prof, sidePaint], { x: sd * W / 2, ry: PROFILE, parent: body, name: `${kind} side ${sd}` });

  // ---- the cross panels round the profile (and the floor): a closed folded tube ---------------------------------------
  const loop = [...prof, prof[0]];
  const panels = [];
  for (let i = 0; i < loop.length - 1; i++) {
    const [ax, ay] = loop[i], [bx, by] = loop[i + 1], len = Math.hypot(bx - ax, by - ay); if (len < 0.02) continue;
    const th = Math.atan2(bx - ax, by - ay);       // about the car's x axis: local +y runs from a to b
    panels.push({ i, a: [ax, ay], b: [bx, by], len, th, mid: [(ax + bx) / 2, (ay + by) / 2] });
  }
  const wP = W - T * 1.2;
  // a panel's frame: origin at a, local +y toward b, normal outward. Built as a pivot at a, turned about x.
  const frameAt = (p, name, parent = body) => { const pv = pivot(parent, 0, p.a[1], p.a[0], name); pv.rotation.x = Math.atan2(p.b[0] - p.a[0], p.b[1] - p.a[1]); return pv; };
  const isFront = (p) => p.i === 0, isWind = (p) => p.i === S.wind, isBack = (p) => p.i === prof.length - 2;
  let eyes = null, mouth = null, backDoor = null, roofAt = null;
  const roof = panels.reduce((best, p) => (Math.abs(p.b[1] - p.a[1]) < 0.05 && (p.a[1] + p.b[1]) / 2 > (best ? (best.a[1] + best.b[1]) / 2 : 0) ? p : best), null);
  for (const p of panels) {
    const fr = frameAt(p, `${kind} panel ${p.i}`);
    const rect = P2.shape.rect(wP, p.len);
    if (isFront(p)) {
      // the bumper: headlights, grille, the mouth (replacement)
      const mouthPiece = (m) => [rect, (P) => { plain(S.body)(P); bumper(P, wP, p.len, m); }];
      mouth = K.faces(MOUTHS, mouthPiece, { parent: fr, name: `${kind} mouth`, back: plain(S.deep) });
    } else if (isWind(p)) {
      const eyesPiece = (e) => [rect, (P) => { P.fill(P2.shade(S.trim, -0.05)); P.layer(P2.shape.rect(wP - 0.08, p.len - 0.07).map(([x, y]) => [x, y + 0.035]), S.win, { depth: 0.6 }); eyesOn(P, wP, p.len, e); P.innerShade('#2a3a40', { alpha: 0.18, blurPx: 6 }); }];
      eyes = K.faces(EYES, eyesPiece, { parent: fr, name: `${kind} eyes`, back: plain(S.deep) });
    } else if (isBack(p) && kind === 'amb') {
      // the back door: a panel on a hinge at its left edge (it swings open for the dolls)
      const hp = pivot(fr, -wP / 2, 0, 0, 'amb door hinge');
      K.card([rect.map(([x, y]) => [x + wP / 2, y]), (P) => { plain(S.body)(P); P.layer((c) => { D2.rect(c, wP / 2 - 0.12, p.len * 0.45, 0.24, 0.07); D2.rect(c, wP / 2 - 0.035, p.len * 0.45 - 0.085, 0.07, 0.24); }, '#d9443a', { depth: 0.6 }); P.layer((c) => D2.rect(c, wP * 0.5 - 0.2, p.len * 0.16, 0.4, 0.12, 0.02), S.win, { depth: 0.5 }); }], { parent: hp, name: 'amb door', back: plain('#5a4a44') });
      backDoor = hp;
      // the dark inside, seen through the open door
      K.card([rect, (P) => { P.fill('#4a3430'); P.innerShade('#1a1010', { alpha: 0.5, blurPx: 10 }); }], { parent: fr, z: -0.05, name: 'amb inside', back: false });
    } else {
      const glass = p.len > 0.15 && Math.abs(p.b[1] - p.a[1]) > 0.15 && p.mid[1] > belt;   // a slanted pane: the rear window
      K.card([rect, glass ? (P) => { P.fill(P2.shade(S.trim, -0.05)); P.layer(P2.shape.rect(wP - 0.08, p.len - 0.07).map(([x, y]) => [x, y + 0.035]), S.win, { depth: 0.6 }); } : plain(p.i === panels.length - 1 ? '#4a3a36' : S.body)], { parent: fr, name: `${kind} panel ${p.i}`, back: plain(S.deep) });
    }
    if (p === roof) roofAt = fr;
  }
  function bumper(P, w, h, m) {
    P.layer((c) => D2.rect(c, -w / 2 + 0.03, 0.02, w - 0.06, 0.07, 0.03), S.trim, { depth: 0.5 });   // the bumper bar
    for (const sx of [-1, 1]) { P.layer((c) => D2.ell(c, sx * (w / 2 - 0.1), h * 0.62, 0.065, 0.065), '#fbf0c8', { depth: 0.7 }); P.layer((c) => D2.ell(c, sx * (w / 2 - 0.1), h * 0.62, 0.035, 0.035), '#fff8e2', { depth: 0.3 }); }   // headlamps
    const my = h * 0.5, ink = (col) => col;
    P.draw((c) => {
      c.save();
      const mw = 0.13;
      const fillM = (pts) => { c.fillStyle = '#5a1e1e'; blob(c, pts); };
      c.strokeStyle = '#3a1a14'; c.lineWidth = 0.022; c.lineCap = 'round';
      if (m === 'smile') { c.beginPath(); c.moveTo(-mw, my + 0.02); c.quadraticCurveTo(0, my - 0.07, mw, my + 0.02); c.stroke(); }
      else if (m === 'flat') { c.beginPath(); c.moveTo(-mw * 0.8, my - 0.01); c.lineTo(mw * 0.8, my - 0.01); c.stroke(); }
      else if (m === 'frown') { c.beginPath(); c.moveTo(-mw * 0.9, my - 0.04); c.quadraticCurveTo(0, my + 0.04, mw * 0.9, my - 0.04); c.stroke(); }
      else if (m === 'wavy') { c.beginPath(); c.moveTo(-mw, my - 0.01); c.bezierCurveTo(-mw * 0.5, my + 0.04, -mw * 0.2, my - 0.05, 0, my - 0.01); c.bezierCurveTo(mw * 0.2, my + 0.04, mw * 0.5, my - 0.05, mw, my - 0.01); c.stroke(); }
      else if (m === 'o') { c.fillStyle = '#5a1e1e'; D2.ell(c, 0, my - 0.01, 0.035, 0.042); }
      else if (m === 'grin') { fillM([[-mw * 1.1, my + 0.03], [mw * 1.1, my + 0.03], [mw * 0.7, my - 0.06], [0, my - 0.085], [-mw * 0.7, my - 0.06]]); c.fillStyle = '#f08a80'; D2.ell(c, 0, my - 0.055, 0.05, 0.02); }
      else if (m === 'open') { fillM([[-mw * 0.8, my + 0.02], [mw * 0.8, my + 0.02], [mw * 0.5, my - 0.06], [-mw * 0.5, my - 0.06]]); c.fillStyle = '#f08a80'; D2.ell(c, 0, my - 0.045, 0.04, 0.016); }
      else if (m === 'wow') { c.fillStyle = '#5a1e1e'; D2.ell(c, 0, my - 0.02, 0.055, 0.07); c.fillStyle = '#f08a80'; D2.ell(c, 0, my - 0.06, 0.035, 0.018); }
      else if (m === 'shout') { fillM([[-mw, my + 0.035], [mw, my + 0.035], [mw * 0.6, my - 0.08], [-mw * 0.6, my - 0.08]]); c.fillStyle = '#fbf3dc'; D2.rect(c, -mw * 0.8, my + 0.005, mw * 1.6, 0.025); }
      else if (m === 'cry') { fillM([[-mw, my - 0.04], [-mw * 0.4, my + 0.02], [0, my], [mw * 0.4, my + 0.02], [mw, my - 0.04], [mw * 0.5, my - 0.08], [-mw * 0.5, my - 0.08]]); }
      c.restore();
    });
    P.layer((c) => { D2.ell(c, -w / 2 + 0.2, h * 0.38, 0.05, 0.03); D2.ell(c, w / 2 - 0.2, h * 0.38, 0.05, 0.03); }, '#f2a093', { depth: 0.2 });   // cheeks
  }
  function eyesOn(P, w, h, e) {
    const ex = w * 0.2, ey = h * 0.5, R = Math.min(0.085, h * 0.26);
    P.draw((c) => {
      for (const sx of [-1, 1]) {
        const x = sx * ex;
        c.lineCap = 'round'; c.lineJoin = 'round';
        if (e === 'arc') { c.strokeStyle = '#2b1a12'; c.lineWidth = 0.028; c.beginPath(); c.moveTo(x - R * 0.8, ey - R * 0.2); c.quadraticCurveTo(x, ey + R * 1.2, x + R * 0.8, ey - R * 0.2); c.stroke(); continue; }
        if (e === 'shut') { c.strokeStyle = '#2b1a12'; c.lineWidth = 0.026; c.beginPath(); c.moveTo(x - R * 0.8, ey + R * 0.1); c.quadraticCurveTo(x, ey - R * 0.8, x + R * 0.8, ey + R * 0.1); c.stroke(); continue; }
        c.fillStyle = '#fffaf0'; D2.ell(c, x, ey, R * (e === 'wide' ? 1.15 : 1), R * (e === 'wide' ? 1.25 : 1.1));
        c.fillStyle = '#2b1a12'; D2.ell(c, x + sx * 0.005, ey - (e === 'tired' ? R * 0.25 : 0.0), R * 0.55, R * 0.62);
        c.fillStyle = '#ffffff'; D2.ell(c, x - R * 0.2, ey + R * 0.25, R * 0.2, R * 0.2);
        if (e === 'tired' || e === 'sad') { c.fillStyle = P2.shade(S.trim, -0.05); c.beginPath(); c.moveTo(x - R * 1.2, ey + R * 1.3); c.lineTo(x + R * 1.2, ey + R * 1.3); c.lineTo(x + R * 1.2, ey + (e === 'tired' ? R * 0.1 : R * 0.5) - sx * (e === 'sad' ? -R * 0.4 : 0)); c.lineTo(x - R * 1.2, ey + (e === 'tired' ? R * 0.1 : R * 0.5) + sx * (e === 'sad' ? -R * 0.4 : 0)); c.closePath(); c.fill(); }
        if (e === 'firm') { c.strokeStyle = '#2b1a12'; c.lineWidth = 0.024; c.beginPath(); c.moveTo(x - sx * R, ey + R * 1.5); c.lineTo(x + sx * R, ey + R * 1.15); c.stroke(); }
        if (e === 'wide') { c.strokeStyle = '#2b1a12'; c.lineWidth = 0.02; c.beginPath(); c.moveTo(x - R * 0.8, ey + R * 1.6); c.quadraticCurveTo(x, ey + R * 2.0, x + R * 0.8, ey + R * 1.6); c.stroke(); }
      }
    });
  }

  // ---- the wheels: discs on axle pivots, a hubcap and spokes so the turn reads -------------------------------------------
  const wheelPiece = K.piece((c, ink) => {
    c.fillStyle = ink('#2e2a2e'); D2.ell(c, 0, r, r, r);
    c.fillStyle = ink('#e9e2d2'); D2.ell(c, 0, r, r * 0.55, r * 0.55);
    c.fillStyle = ink(S.body); D2.ell(c, 0, r, r * 0.3, r * 0.3);
    c.fillStyle = ink('#6a6066', 'print'); for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; D2.ell(c, Math.cos(a) * r * 0.42, r + Math.sin(a) * r * 0.42, r * 0.07, r * 0.07); }
  }, r * 2.2, r * 2.2, `${kind} wheel`, { layer: { depth: 0.5 }, soft: 0.1 });
  const wheels = [];
  for (const wx of S.wheels) for (const sd of [-1, 1]) {
    const ax = pivot(body, sd * (W / 2 + T * 1.6), r, wx, `${kind} wheel`);
    K.card(wheelPiece, { parent: ax, y: -r, ry: PROFILE, name: `${kind} wheel ${sd}`, back: 'mirror' });
    wheels.push(ax);
  }

  // ---- extras ---------------------------------------------------------------------------------------------------------------
  const box = (parent, w, h, d, col, name, { x = 0, y = 0, z = 0 } = {}) => {   // a tiny closed block: 4 walls + a lid
    const grp = pivot(parent, x, y, z, name);
    for (const [ww, px, pz, ry] of [[w, 0, d / 2, 0], [w, 0, -d / 2, Math.PI], [d, w / 2, 0, Math.PI / 2], [d, -w / 2, 0, -Math.PI / 2]]) {
      const pv = pivot(grp, px, 0, pz, name); pv.rotation.y = ry;
      K.card([P2.shape.rect(ww, h), plain(col, 0.06)], { parent: pv, name: `${name} wall`, back: false });
    }
    K.card([P2.shape.rect(w, d).map(([px, py]) => [px, py - d / 2]), plain(P2.shade(col, 0.08))], { parent: grp, y: h, rx: -Math.PI / 2, name: `${name} lid`, back: false });
    return grp;
  };
  const top = roof ? roof.a[1] : ext.y1, roofZ = roof ? (roof.a[0] + roof.b[0]) / 2 : 0;
  const extra = {};
  if (kind === 'police') { extra.lightR = box(body, 0.2, 0.09, 0.14, '#e0483e', 'police light red', { x: -0.12, y: top + 0.005, z: roofZ }); extra.lightB = box(body, 0.2, 0.09, 0.14, '#3f6fc8', 'police light blue', { x: 0.12, y: top + 0.005, z: roofZ }); }
  if (kind === 'amb') extra.light = box(body, 0.16, 0.09, 0.12, '#e0483e', 'amb beacon', { y: top + 0.005, z: 0.2 });
  if (kind === 'fire') {
    // a ladder on a pivot at the back of the bed (it lifts to spray), a hose nozzle at its tip, the water arc
    const lp = pivot(body, 0, 0.66, -0.8, 'fire ladder');
    const ladder = K.piece((c, ink) => { c.fillStyle = ink('#f6e7b4'); D2.rect(c, -0.2, 0, 0.06, 1.25, 0.02); D2.rect(c, 0.14, 0, 0.06, 1.25, 0.02); for (let k = 0; k < 7; k++) D2.rect(c, -0.17, 0.08 + k * 0.17, 0.34, 0.04, 0.01); }, 0.5, 1.3, 'fire ladder', { layer: { depth: 0.5 }, soft: 0.1 });
    const lad = K.card(ladder, { parent: lp, rx: Math.PI / 2, y: 0.03, name: 'fire ladder', back: 'mirror' });
    extra.ladder = lp;
    const wp = pivot(lp, 0, 0.03, 1.25, 'fire water');
    const water = K.piece((c, ink) => { c.translate(0, 0.55); c.fillStyle = ink('#bfe0ec'); ribbon(c, [[0, 0], [0.7, 0.35], [1.6, 0.25], [2.3, -0.4]], 0.07, 0.16); c.fillStyle = ink('#eaf6fa'); ribbon(c, [[0.1, 0.03], [0.75, 0.36], [1.55, 0.26]], 0.025, 0.04); }, 5.2, 1.4, 'fire water', { layer: { depth: 0.4 }, soft: 0.05 });
    extra.water = K.card(water, { parent: wp, ry: PROFILE, y: -0.55, name: 'fire water', back: 'mirror' });
    extra.water.visible = false;
  }
  if (kind === 'tow') {
    // the crane boom (a profile card on the bed) and the hook hanging from its tip on a pivot
    const boom = K.piece((c, ink) => { c.fillStyle = ink('#3c3a44'); ribbon(c, [[0, 0], [-0.35, 0.3], [-0.78, 0.58]], 0.12, 0.08); c.fillStyle = ink('#f2c84a'); D2.ell(c, 0, 0.03, 0.09, 0.09); }, 1.8, 0.8, 'tow boom', { layer: { depth: 0.5 } });
    K.card(boom, { parent: body, y: 0.47, z: -0.18, ry: PROFILE, name: 'tow boom', x: 0 });
    const hk = pivot(body, 0, 1.04, -0.97, 'tow hook');
    const hook = K.piece((c, ink) => { c.translate(0, 0.6); c.fillStyle = ink('#5a5560'); D2.rect(c, -0.012, -0.42, 0.024, 0.42); c.fillStyle = ink('#3c3a44'); ribbon(c, [[0, -0.4], [0, -0.52], [0.06, -0.56], [0.1, -0.5]], 0.04, 0.035); }, 0.3, 0.7, 'tow hook', { layer: { depth: 0.4 }, soft: 0.05 });
    K.card(hook, { parent: hk, ry: PROFILE, y: -0.6, name: 'tow hook', back: 'mirror' });
    extra.hook = hk;
  }

  const car = {
    kind, group: g, hop, body, wheels, eyes, mouth, extra, backDoor, L: ext.x1 - ext.x0, W, front: ext.x1, back: ext.x0, top: ext.y1, expr: null,
    /** The expression by name (CAR_FACES); open = the mouth on a loud syllable. */
    setFace(name, open = false) { const f = CAR_FACES[name]; if (!f) throw new Error(`car: no expression "${name}"`); eyes.show(f.eyes); mouth.show(open ? f.talk : f.mouth); car.expr = name; },
    /** p: roll (the distance driven, units: turns the wheels), y (a hop), pitch / rock / lean (deg), door (deg open), ladder (deg up), water (bool), hook (deg swing). */
    pose(p = {}) {
      const a = (p.roll ?? 0) / r;
      for (const w of wheels) w.rotation.x = a;
      hop.position.y = p.y ?? 0;
      body.rotation.set(rad(-(p.pitch ?? 0)), 0, rad(p.rock ?? 0));
      body.position.y = (p.squash ?? 0) * -0.03;
      if (backDoor) backDoor.rotation.y = -rad(p.door ?? 0);
      if (extra.ladder) { extra.ladder.rotation.x = -rad(p.ladder ?? 0); extra.water.visible = !!p.water; }
      if (extra.hook) extra.hook.rotation.x = rad(p.hook ?? 0);
    },
    /** World point in the car's frame (x across, y up, z forward). */
    point(x, y, z, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return body.localToWorld(out.set(x, y, z)); },
    /** The face: the windshield's middle. */
    facePoint(out = new THREE.Vector3()) { const p = panels.find((q) => q.i === S.wind); return car.point(0, p.mid[1], p.mid[0] + 0.03, out); },
    clips: () => clips(g),
  };
  car.setFace('look'); car.pose({});
  return car;
}
