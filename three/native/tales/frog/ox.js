// 황소와 개구리 / the ox: a paper model built in code (no generated images). Who he is follows 톡톡 동화극장's ox (its
// notes, never its art): a big, gentle brown ox with cream horns, a tan muzzle, dark hooves and a tufted tail.
//
// Construction (papercraft mechanisms.md section 12: a model, never one flat card), about 6.4 units to the horn tips:
//   body   two flank cards and ONE strip creased over the back from the chest to the rump (a folded volume)
//   legs   four, each a cross of two slotted cards (a profile and a front) on a hip pivot, dark hooves printed
//   head   on a neck pivot: a frontal face card (eyes), ears and horns behind it, the skull's profile running back into
//          the chest (a T: it is the neck from the side), a muzzle plate on a stand-off; faces and muzzles are
//          REPLACEMENT cards per expression
//   tail   a long ribbon with a tuft on a pivot at the rump, turned off the centre plane
//   rise   the whole ox stands up from flat on the page on a hinge along his feet (a pop-up's rise), never scaled
// The model faces +z; -x is its near side when he faces +x in the film.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const OX_FACES = {
  calm:   { face: 'open',    muzzle: 'smile', talk: 'open' },
  kind:   { face: 'kind',    muzzle: 'smile', talk: 'open' },
  wide:   { face: 'wide',    muzzle: 'o',     talk: 'o' },
  strain: { face: 'squeeze', muzzle: 'grit',  talk: 'grit' },
  laugh:  { face: 'kind',    muzzle: 'grin',  talk: 'grin' },
};

export function buildOx(H, { name = 'ox' } = {}) {
  const K = actorKit(H, { T: 0.07, ppu: 64, edge: 0.03, edgeColor: INK.oxLit, depth: 0.7, shade: '#3a2414' });
  const T = K.T, GAP = 0.02, root = new THREE.Group(); root.name = name;
  const hinge = pivot(root, 0, 0, 0, `${name} rise`), g = pivot(hinge, 0, 0, 0, `${name} model`);
  const body = pivot(g, 0, 0, 0, `${name} body`), HW = 1.2;
  const coat = (col, k = 0.04) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.marks('tick', { color: INK.oxDeep, alpha: 0.18, size: 0.12, units: true, density: 0.18, angle: 1.3, width: 2 }); P.innerShade('#3a2414', { alpha: 0.16, blurPx: 9 }); };
  // a strip creased along a chain of (z, y) points: one facet per segment (the lion's construction)
  const strip = (chain, half, paintFor, { parent, nm, slot }) => chain.slice(0, -1).map(([z0, y0], i) => {
    const [z1, y1] = chain[i + 1], L = Math.hypot(z1 - z0, y1 - y0), uz = (z1 - z0) / L, uy = (y1 - y0) / L, h = L / 2 - 0.02, off = T / 2 + 0.012;
    const m = K.card([[[-half, -h], [half, -h], [half, h], [-half, h]], paintFor(i)], { parent, back: false, rim: 0, name: `${nm} ${i}`, y: (y0 + y1) / 2 - uz * off, z: (z0 + z1) / 2 + uy * off, rx: Math.atan2(uz, uy) });
    m.userData.card.slot = slot; return m;
  });

  // ---- the body ---------------------------------------------------------------------------------------------------------
  const CHAIN = [[3.0, 1.85], [3.15, 2.7], [2.95, 3.45], [2.2, 3.95], [0.8, 3.9], [-0.8, 3.8], [-2.2, 3.95], [-3.1, 3.7], [-3.45, 2.95], [-3.4, 2.05]];
  const BELLY = [[-3.0, 1.7], [-1.5, 1.5], [0.5, 1.45], [2.2, 1.55]];
  const flank = [[...CHAIN, ...BELLY], (P) => {
    coat(INK.ox)(P);
    P.layer((c) => blob(c, [[-3.35, 2.1], [-3.3, 3.4], [-2.6, 3.7], [-1.7, 3.3], [-1.5, 2.3], [-2.2, 1.75], [-3.0, 1.75]]), INK.oxLit, { depth: 0.8 });     // the haunch
    P.layer((c) => blob(c, [[2.95, 1.9], [3.0, 2.9], [2.4, 3.4], [1.7, 2.9], [1.6, 2.0], [2.2, 1.6]]), INK.oxLit, { depth: 0.7 });                        // the shoulder
    P.layer((c) => blob(c, [[1.4, 1.5], [1.2, 1.9], [0.2, 2.0], [-1.2, 1.85], [-1.6, 1.5]]), INK.oxBelly, { depth: 0.6 });                                  // the belly
  }];
  K.card(flank, { x: -HW, ry: PROFILE, parent: body, name: `${name} flank near` });
  K.card(flank, { x: HW, ry: PROFILE, parent: body, name: `${name} flank far` });
  const back = strip(CHAIN, HW + T / 2, (i) => coat(P2.shade(INK.ox, 0.04 - 0.025 * (i % 3))), { parent: body, nm: `${name} back`, slot: 9500 });

  // ---- the legs: crosses of two slotted cards on hip pivots -------------------------------------------------------------
  const legDraw = (wTop) => (c, ink) => {
    c.translate(0, 2.02);
    c.fillStyle = ink(INK.ox); blob(c, [[-wTop, 0.4], [wTop, 0.4], [0.3, -1.0], [0.27, -1.75], [-0.27, -1.75], [-0.3, -1.0]]);
    c.fillStyle = ink(INK.hoof); D2.rect(c, -0.3, -2.0, 0.6, 0.32, 0.08);
    c.fillStyle = ink(INK.oxLit); D2.ell(c, -0.05, -0.2, 0.16, 0.5);
    c.fillStyle = ink(P2.shade(INK.hoof, 0.25), 'print'); D2.rect(c, -0.015, -2.0, 0.03, 0.3, 0.01);
    c.translate(0, -2.02);
  };
  const legSide = K.piece(legDraw(0.42), 1.0, 2.5, `${name} leg`, { layer: { depth: 0.7 } });
  const legFront = K.piece(legDraw(0.36), 0.9, 2.5, `${name} leg front`, { layer: { depth: 0.7 } });
  const LEGS = [[-1, 2.3], [1, 2.3], [-1, -2.55], [1, -2.55]];
  const legs = LEGS.map(([sd, z], i) => {
    const p = pivot(body, sd * (HW - 0.42), 2.0, z, `${name} leg ${i}`);
    const a = K.card(legSide, { parent: p, y: 0, ry: PROFILE, name: `${name} leg side ${i}` }), b = K.card(legFront, { parent: p, y: 0, name: `${name} leg front ${i}` });
    // each leg piece is drawn with its hip at y = 0 inside a 2.5 tall piece: lift it so the hoof stands on the page
    a.position.y = b.position.y = -2.02;
    slotted(9510 + i, a, b);
    return p;
  });

  // ---- the tail ------------------------------------------------------------------------------------------------------------
  const tailP = pivot(body, 0.15, 3.55, -3.42, `${name} tail`);
  const tailPiece = K.piece((c, ink) => {
    c.translate(0, 2.5);
    c.fillStyle = ink(INK.ox); ribbon(c, [[0, 0], [-0.25, -0.7], [-0.32, -1.5], [-0.2, -2.05]], 0.16, 0.1);
    c.fillStyle = ink(INK.tuft); blob(c, [[-0.2, -1.85], [-0.02, -2.1], [-0.05, -2.4], [-0.25, -2.5], [-0.42, -2.35], [-0.38, -2.05]]);
    c.translate(0, -2.5);
  }, 1.0, 2.6, `${name} tail`, { layer: { depth: 0.7 } });
  K.card(tailPiece, { parent: tailP, y: -2.5, ry: PROFILE + 0.35, name: `${name} tail` });

  // ---- the head --------------------------------------------------------------------------------------------------------------
  const neck = pivot(body, 0, 3.25, 2.9, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 1.5;
  const eye = (c, ink, kind, sx) => {
    const x = sx * 0.48, y = 0.18;
    if (kind === 'shut') { line(c, ink, INK.ink, 0.06, [[x - 0.17, y + 0.03], [x, y - 0.08], [x + 0.17, y + 0.03]]); return; }
    if (kind === 'kind') { line(c, ink, INK.ink, 0.065, [[x - 0.16, y - 0.04], [x, y + 0.08], [x + 0.16, y - 0.04]]); return; }
    if (kind === 'squeeze') { line(c, ink, INK.ink, 0.065, [[x - sx * 0.15, y + 0.12], [x + sx * 0.1, y], [x - sx * 0.15, y - 0.12]], false); return; }
    const r = kind === 'wide' ? 0.21 : 0.17;
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x, y, r, r * 1.08);
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + sx * 0.02, y - 0.02, kind === 'wide' ? 0.085 : 0.12, kind === 'wide' ? 0.09 : 0.13);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.04, y + 0.05, 0.04, 0.04);
    if (kind === 'wide') { line(c, ink, INK.tuft, 0.05, [[x - sx * 0.16, y + 0.36], [x + sx * 0.16, y + 0.4]], false); }
  };
  const facePiece = (kind) => K.piece((c, ink) => {
    c.translate(0, 1.0);
    c.fillStyle = ink(INK.ox); blob(c, sym([[0, 0.95], [0.55, 0.9], [0.85, 0.6], [0.88, 0.1], [0.7, -0.5], [0.55, -0.95], [0, -1.0]]));
    c.fillStyle = ink(INK.blaze); blob(c, sym([[0, 0.9], [0.18, 0.86], [0.24, 0.55], [0.14, 0.2], [0, 0.1]]));
    c.fillStyle = ink(INK.tuft); blob(c, sym([[0, 1.05], [0.2, 1.02], [0.32, 0.86], [0.14, 0.8], [0, 0.84]]));
    eye(c, ink, kind, -1); eye(c, ink, kind, 1);
    c.translate(0, -1.0);
  }, 1.9, 2.15, `${name} face`, { layer: { depth: 0.7 } });
  const face = K.faces(['open', 'kind', 'shut', 'wide', 'squeeze'], facePiece, { parent: head, z: ZF, y: -1.0, name: `${name} face`, back: coat(INK.oxDeep) });
  // ears and horns behind the face, in its plane's neighbourhood
  const earPiece = K.piece((c, ink) => {
    c.fillStyle = ink(INK.ox); D2.ell(c, 0, 0.3, 0.45, 0.2, 0.25);
    c.fillStyle = ink(INK.oxInner, 'print'); D2.ell(c, 0.02, 0.3, 0.3, 0.11, 0.25);
  }, 1.0, 0.62, `${name} ear`, { layer: { depth: 0.7 } });
  const hornPiece = K.piece((c, ink) => {
    c.translate(0, 0.2);
    c.fillStyle = ink(INK.horn); ribbon(c, [[0, 0.0], [0.5, 0.15], [0.75, 0.55], [0.7, 0.95]], 0.34, 0.08);
    c.fillStyle = ink(INK.hornDeep, 'print'); ribbon(c, [[0.05, -0.04], [0.45, 0.06]], 0.1, 0.06);
    c.translate(0, -0.2);
  }, 2.0, 1.25, `${name} horn`, { layer: { depth: 0.8 } });
  for (const sd of [-1, 1]) {
    K.card(earPiece, { parent: head, x: sd * 1.12, y: 0.0, z: ZF - T - GAP, ry: sd > 0 ? 0 : Math.PI, name: `${name} ear ${sd}`, back: 'mirror' });
    K.card(hornPiece, { parent: head, x: sd * 0.42, y: 0.58, z: ZF - 2 * (T + GAP), ry: sd > 0 ? 0 : Math.PI, name: `${name} horn ${sd}`, back: 'mirror' });
  }
  // the muzzle plate (mouths are replacement plates)
  const MZ = ['smile', 'open', 'o', 'grit', 'grin'];
  const muzzlePiece = (kind) => K.piece((c, ink) => {
    c.fillStyle = ink(INK.muzzle); D2.ell(c, 0, 0.4, 0.72, 0.42);
    c.fillStyle = ink(INK.nostril, 'print'); D2.ell(c, -0.3, 0.55, 0.09, 0.06, 0.3); D2.ell(c, 0.3, 0.55, 0.09, 0.06, -0.3);
    c.fillStyle = ink(INK.cheek, 'print'); D2.ell(c, -0.55, 0.42, 0.1, 0.06); D2.ell(c, 0.55, 0.42, 0.1, 0.06);
    const m = 0.24;
    if (kind === 'smile') line(c, ink, INK.ink, 0.05, [[-0.32, m + 0.04], [0, m - 0.07], [0.32, m + 0.04]]);
    else if (kind === 'grit') { c.fillStyle = ink(INK.mouth, 'print'); D2.rect(c, -0.3, m - 0.1, 0.6, 0.14, 0.05); c.fillStyle = ink(INK.white, 'print'); D2.rect(c, -0.26, m - 0.06, 0.52, 0.06, 0.02); }
    else if (kind === 'o') { c.fillStyle = ink(INK.mouth, 'print'); D2.ell(c, 0, m - 0.04, 0.09, 0.1); }
    else { const w = kind === 'grin' ? 0.34 : 0.22, d = kind === 'grin' ? 0.17 : 0.13; c.fillStyle = ink(INK.mouth, 'print'); c.beginPath(); c.moveTo(-w, m + 0.03); c.lineTo(w, m + 0.03); c.bezierCurveTo(w, m - d * 1.6, -w, m - d * 1.6, -w, m + 0.03); c.closePath(); c.fill(); c.fillStyle = ink(INK.tongue, 'print'); D2.ell(c, 0, m - d * 0.8, w * 0.45, 0.05); }
  }, 1.6, 0.9, `${name} muzzle ${kind}`, { layer: { depth: 0.7 }, soft: 0.14 });
  const muzzle = K.faces(MZ, muzzlePiece, { parent: head, y: -1.12, z: ZF + 0.14, name: `${name} muzzle`, back: (P) => P.fill(INK.muzzleDeep) });
  // the skull from the side: it runs back into the chest (the neck), between the flanks
  const skull = K.card([[[0, -1.0], [0, 0.85], [-0.45, 1.0], [-1.2, 0.8], [-2.3, 0.5], [-2.6, -0.4], [-2.0, -0.95], [-0.8, -1.15]], (P) => {
    coat(P2.shade(INK.ox, -0.02))(P);
    P.layer((c) => D2.ell(c, -0.25, 0.18, 0.13, 0.15), INK.eye, { depth: 0.5 });
    P.layer((c) => D2.ell(c, 0.0, -0.75, 0.25, 0.38), INK.muzzle, { depth: 0.6 });
  }], { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(9500, skull);

  const ox = {
    group: root, hinge, model: g, body, legs, neck, head, tail: tailP, face, muzzle, expr: null,
    setFace(n, open = false) { const f = OX_FACES[n]; if (!f) throw new Error(`ox: no expression "${n}"`); face.show(f.face); muzzle.show(open ? f.talk : f.muzzle); ox.expr = n; },
    /**
     * p: rise 0..1 (flat on the page .. standing), kneel 0..1 (lies down: the body low, legs folded under), lift (units,
     * the whole ox up: a jump), crouch 0..1, headYaw / headPitch (+ = down) / headRoll (deg), tail (deg sway), tailUp
     * (deg), stomp: [leg index, 0..1] (a hoof lifted).
     */
    pose(p = {}) {
      hinge.rotation.z = -Math.PI / 2 * (1 - (p.rise ?? 1));
      const kn = p.kneel ?? 0, cr = p.crouch ?? 0;
      body.position.y = -1.42 * kn - 0.32 * cr + (p.lift ?? 0);
      body.rotation.x = rad(4 * kn);
      legs.forEach((L, i) => {
        const front = i < 2; let a = front ? 92 * Math.pow(kn, 0.7) : -92 * Math.pow(kn, 0.7);
        a += (front ? -1 : 1) * 14 * cr;
        if (p.stomp && p.stomp[0] === i) a -= 28 * p.stomp[1];
        L.rotation.x = rad(a);
        L.position.y = 2.0 + (front ? 0 : 0) - 0.0;
      });
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad(p.headPitch ?? 0), 0, rad(p.headRoll ?? 0));
      tailP.rotation.set(-rad(p.tailUp ?? 0), 0, rad(p.tail ?? 0));
    },
    headPoint(x = 0, y = -0.2, z = ZF, out = new THREE.Vector3()) { root.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    point(obj, x, y, z, out = new THREE.Vector3()) { root.updateMatrixWorld(true); return obj.localToWorld(out.set(x, y, z)); },
    clips: () => clips(root),
  };
  ox.setFace('calm'); ox.pose({});
  return ox;
}
