// 은혜 갚은 까치 / the magpies: ONE parameterised paper bird for the mother, the father and the chicks (kind: 'mom' |
// 'dad' | 'chick'). Built in code; who they are follows 톡톡 동화극장 (blue-black magpies with white bellies and
// shoulder patches, a green-blue sheen on wings and tail; the mother wears a pink ribbon; the chicks are grey fluff
// with yellow beaks), never its art.
// Construction (papercraft mechanisms.md section 12), an adult ~1.1 units tall, a chick ~0.6:
//   body   a frontal card (the white belly under a black bib) with its profile card right behind it (a T)
//   head   on a neck pivot: a frontal FACE card (one replacement card per expression), the skull's profile behind it, a
//          beak plate on a stand-off (one replacement per beak: shut / open / wide) with a fin behind it
//   wings  on shoulder pivots, in the profile's plane: folded at the sides, spread and flapping in flight
//   tail   a long profile card on its own pivot (it bobs); legs on the page, tucked up in flight
// The model faces +z.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { actorKit, blob, sym, line, ribbon, D2, PROFILE, pivot, clips, slotted } from '../../lib/actor.js';
import { INK } from './ink.js';

const rad = (d) => d * Math.PI / 180;

export const BIRD_FACES = {
  calm:  { eyes: 'dot',  beak: 'shut', talk: 'open' },
  happy: { eyes: 'arc',  beak: 'shut', talk: 'open' },
  sad:   { eyes: 'sad',  beak: 'shut', talk: 'open' },
  alarm: { eyes: 'wide', beak: 'open', talk: 'wide' },
  brave: { eyes: 'firm', beak: 'shut', talk: 'open' },
  tired: { eyes: 'half', beak: 'shut', talk: 'open' },
  sleep: { eyes: 'shut', beak: 'shut', talk: 'shut' },
  chirp: { eyes: 'arc',  beak: 'wide', talk: 'wide' },
};

/** buildMagpie(H, { kind, name, scale }) -> { group, setFace(name, open), pose(p), headPoint(), clips }. */
export function buildMagpie(H, { kind = 'mom', name = kind, scale = 1 } = {}) {
  const CH = kind === 'chick', K = actorKit(H, { T: CH ? 0.022 : 0.03, ppu: CH ? 300 : 240, edge: 0.008, edgeColor: CH ? '#b9aea6' : '#5a6070', depth: 0.3, shade: '#20202a' });
  const T = K.T, GAP = 0.01, g = new THREE.Group(); g.name = name;
  const BODY = CH ? INK.chick : INK.bird, LIT = CH ? INK.chickLit : INK.birdLit, BELLY = CH ? INK.chickBelly : INK.belly, BEAK = CH ? INK.chickBeak : INK.beak;
  const hop = pivot(g, 0, 0, 0, `${name} hop`), tilt = pivot(hop, 0, 0.3, 0, `${name} tilt`);
  const Y = (y) => y - 0.3;
  const flat = (col, k = 0.05) => (P) => { P.gradient(P2.shade(col, -k), P2.shade(col, k), 0); P.innerShade('#1a1a22', { alpha: 0.18, blurPx: 6 }); };
  const S = CH ? 0.62 : 1;                                      // the chick's body is smaller; its head is not much smaller

  // ---- legs: two short stalks with toes on the page ------------------------------------------------------------------------
  const legP = K.piece((c, ink) => { c.fillStyle = ink(INK.leg); ribbon(c, [[0, 0.26], [0, 0.04]], 0.05, 0.045); blob(c, [[-0.09, 0.0], [0.09, 0.0], [0.07, 0.05], [0, 0.07], [-0.07, 0.05]]); }, 0.22, 0.3, `${name} leg`, { layer: { depth: 0.4 }, soft: 0.08 });
  const legs = [-1, 1].map((sd) => { const p = pivot(hop, sd * 0.1 * S, 0, 0.02, `${name} leg ${sd}`); K.card(legP, { parent: p, name: `${name} leg ${sd}`, back: flat(INK.leg), rim: 0.005 }); return p; });

  // ---- the body ----------------------------------------------------------------------------------------------------------------
  const ZB = 0.1 * S;
  const front = K.piece((c, ink) => {
    c.fillStyle = ink(BODY); D2.ell(c, 0, 0.34, 0.3, 0.33);
    c.fillStyle = ink(BELLY); blob(c, sym([[0, 0.46], [0.18, 0.43], [0.27, 0.3], [0.22, 0.12], [0.1, 0.03], [0, 0.02]]));
    c.fillStyle = ink(CH ? P2.shade(BELLY, -0.06) : INK.bellyDeep, 'print'); for (const [x, y] of [[-0.1, 0.2], [0.08, 0.28], [0.0, 0.12], [0.14, 0.16], [-0.14, 0.32]]) D2.ell(c, x, y, 0.03, 0.02);
    if (!CH) { c.fillStyle = ink(LIT); blob(c, [[-0.2, 0.6], [-0.08, 0.66], [0.06, 0.64], [-0.06, 0.56]]); }
  }, 0.66, 0.7, `${name} body`, { layer: { depth: 0.8 } });
  const bf = K.card(front, { y: Y(0.2 * S + 0.02), z: ZB, parent: tilt, name: `${name} body`, back: flat(BODY), k: 1 });
  bf.scale.setScalar(S);
  const SIDE = [[0, 0.05], [0, 0.62], [-0.15, 0.68], [-0.4, 0.62], [-0.58, 0.44], [-0.64, 0.3], [-0.5, 0.12], [-0.25, 0.02]];
  const side = K.card([SIDE, (P) => {
    flat(BODY)(P);
    P.layer((c) => blob(c, [[0, 0.06], [0, 0.4], [-0.2, 0.36], [-0.4, 0.2], [-0.25, 0.05]]), BELLY, { depth: 0.8 });
    if (!CH) P.layer((c) => blob(c, [[-0.12, 0.55], [-0.3, 0.6], [-0.5, 0.46], [-0.36, 0.42]]), INK.belly, { depth: 0.8 });   // the white shoulder patch
  }], { y: Y(0.2 * S + 0.02), z: ZB - T / 2 - GAP, ry: PROFILE, parent: tilt, name: `${name} body side` });
  side.scale.setScalar(S);

  // ---- the tail -------------------------------------------------------------------------------------------------------------------
  const tailP = pivot(tilt, 0, Y((0.2 + 0.36) * S), ZB - 0.56 * S, `${name} tail`);
  const tailPc = CH ? K.piece((c, ink) => { c.fillStyle = ink(BODY); blob(c, [[0.02, 0.1], [-0.2, 0.16], [-0.3, 0.1], [-0.2, 0.0], [0.02, 0.0]]); }, 0.7, 0.2, `${name} tail`, { layer: { depth: 0.5 } })
    : K.piece((c, ink) => {
      c.fillStyle = ink(INK.bird); blob(c, [[0.04, 0.06], [-0.3, 0.14], [-0.7, 0.24], [-0.98, 0.3], [-1.02, 0.22], [-0.7, 0.08], [-0.3, -0.02], [0.04, -0.04]]);
      c.fillStyle = ink(INK.sheen); blob(c, [[-0.2, 0.08], [-0.6, 0.2], [-0.9, 0.26], [-0.62, 0.1], [-0.24, 0.0]]);
      c.fillStyle = ink(INK.sheenLit, 'print'); ribbon(c, [[-0.3, 0.08], [-0.8, 0.22]], 0.02, 0.015);
    }, 2.1, 0.4, `${name} tail`, { layer: { depth: 0.6 } });
  K.card(tailPc, { parent: tailP, y: CH ? -0.05 : -0.06, ry: PROFILE, name: `${name} tail`, back: flat(INK.bird, 0.03) });

  // ---- the wings: on shoulder pivots, in the profile's plane -----------------------------------------------------------------------
  const wingP = K.piece((c, ink) => {
    c.translate(0, 0.62);
    c.fillStyle = ink(BODY); blob(c, [[0.0, 0.02], [-0.3, 0.0], [-0.56, -0.16], [-0.62, -0.42], [-0.4, -0.5], [-0.12, -0.4], [0.02, -0.18]]);
    if (!CH) {
      c.fillStyle = ink(INK.sheen); blob(c, [[-0.1, -0.06], [-0.4, -0.12], [-0.56, -0.38], [-0.3, -0.36], [-0.08, -0.22]]);
      c.fillStyle = ink(INK.belly); blob(c, [[-0.4, -0.3], [-0.58, -0.4], [-0.44, -0.47], [-0.3, -0.42]]);                              // the white primaries
      c.fillStyle = ink(INK.sheenLit, 'print'); for (let k = 0; k < 3; k++) ribbon(c, [[-0.12 - k * 0.1, -0.12 - k * 0.04], [-0.24 - k * 0.1, -0.34]], 0.016, 0.014);
    } else { c.fillStyle = ink(LIT); blob(c, [[-0.1, -0.06], [-0.36, -0.14], [-0.44, -0.34], [-0.2, -0.3]]); }
    c.translate(0, -0.62);
  }, 1.4, 0.7, `${name} wing`, { layer: { depth: 0.6 } });
  const wings = [-1, 1].map((sd) => {
    const p = pivot(tilt, sd * 0.27 * S, Y((0.2 + 0.56) * S), -0.04 * S, `${name} wing ${sd}`);
    const w = K.card(wingP, { parent: p, y: -0.62 * S, x: sd * 0.012, ry: PROFILE, name: `${name} wing ${sd}`, back: flat(P2.shade(BODY, -0.05), 0.03) }); w.scale.setScalar(S);
    return p;
  });

  // ---- the head -----------------------------------------------------------------------------------------------------------------------
  const neck = pivot(tilt, 0, Y((0.2 + 0.62) * S), 0.0, `${name} neck`), head = pivot(neck, 0, 0, 0, `${name} head`);
  const ZF = 0.13, HR = CH ? 0.25 : 0.22, EY = CH ? 0.25 : 0.24, EX = CH ? 0.1 : 0.088;
  const eye = (c, ink, kind, sx) => {
    const x = sx * EX, y = EY, r = CH ? 0.05 : 0.042;
    const brow = (lift, tl) => line(c, ink, CH ? '#5a504a' : INK.belly, 0.022, [[x - sx * 0.05, y + lift + tl * 0.025], [x + sx * 0.05, y + lift - tl * 0.025]], false);
    if (kind === 'arc') { line(c, ink, CH ? INK.eye : INK.white, 0.024, [[x - 0.045, y - 0.012], [x, y + 0.04], [x + 0.045, y - 0.012]]); return; }
    if (kind === 'shut') { line(c, ink, CH ? INK.eye : INK.white, 0.022, [[x - 0.045, y + 0.012], [x, y - 0.028], [x + 0.045, y + 0.012]]); return; }
    c.fillStyle = ink(INK.white); D2.ell(c, x, y, r * (kind === 'wide' ? 1.3 : 1.1), r * (kind === 'wide' ? 1.4 : 1.2));
    c.fillStyle = ink(INK.eye, 'print'); D2.ell(c, x + sx * 0.004, y - 0.004, r * 0.7, r * 0.8);
    c.fillStyle = ink(INK.white, 'print'); D2.ell(c, x - 0.012, y + 0.014, r * 0.28, r * 0.28);
    if (kind === 'half') { c.fillStyle = ink(BODY, 'print'); D2.rect(c, x - r * 1.3, y + 0.002, r * 2.6, r * 1.6); }
    if (kind === 'sad') brow(0.07, 1);
    if (kind === 'firm') brow(0.065, -0.8);
    if (kind === 'wide') brow(0.085, -0.2);
  };
  const facePiece = (ex) => K.piece((c, ink) => {
    c.fillStyle = ink(BODY); D2.ell(c, 0, 0.22, HR, HR * 0.98);
    if (CH) { c.fillStyle = ink(BODY); blob(c, [[-0.06, 0.4], [-0.02, 0.5], [0.02, 0.43], [0.07, 0.49], [0.08, 0.4]]); c.fillStyle = ink(INK.chickBelly); D2.ell(c, 0, 0.12, 0.15, 0.1); }
    else { c.fillStyle = ink(LIT); D2.ell(c, -0.06, 0.3, 0.12, 0.08); }
    if (kind === 'mom') { c.fillStyle = ink(INK.ribbon); blob(c, [[0.06, 0.4], [0.2, 0.48], [0.22, 0.36], [0.12, 0.38]]); blob(c, [[0.06, 0.4], [-0.06, 0.5], [-0.08, 0.38], [0.02, 0.37]]); c.fillStyle = ink(P2.shade(INK.ribbon, -0.2)); D2.ell(c, 0.06, 0.4, 0.035, 0.035); }
    c.fillStyle = ink(INK.cheek, 'print'); if (kind !== 'dad') { D2.ell(c, -0.15, 0.15, 0.04, 0.028); D2.ell(c, 0.15, 0.15, 0.04, 0.028); }
    eye(c, ink, BIRD_FACES[ex].eyes, -1); eye(c, ink, BIRD_FACES[ex].eyes, 1);
  }, 0.62, 0.56, `${name} face ${ex}`, { layer: { depth: 0.7 } });
  const FN = Object.keys(BIRD_FACES);
  const face = K.faces(FN, facePiece, { parent: head, z: ZF, name: `${name} face`, back: flat(BODY, 0.03) });
  const skull = K.card([[[0, 0.02], [0, 0.42], [-0.12, 0.46], [-0.3, 0.4], [-0.38, 0.22], [-0.3, 0.06], [-0.12, 0.0]], (P) => { flat(BODY, 0.03)(P); P.layer((c) => D2.ell(c, -0.06, 0.25, 0.035, 0.04), INK.white, { depth: 0.4 }); }],
    { parent: head, z: ZF - T / 2 - GAP, ry: PROFILE, name: `${name} skull` });
  slotted(9600 + (CH ? 2 : kind === 'dad' ? 1 : 0), side, skull);
  const BZ = ZF + 0.1, BL = CH ? 0.11 : 0.1;
  const beakPiece = (b) => K.piece((c, ink) => {
    const y = 0.12;
    if (b === 'shut') { c.fillStyle = ink(BEAK); blob(c, [[-BL, y + 0.04], [BL, y + 0.04], [0.02, y - 0.09], [-0.02, y - 0.09]], 0.4); }
    else {
      const gap = b === 'wide' ? 0.1 : 0.05;
      c.fillStyle = ink(INK.mouth); blob(c, [[-BL * 0.8, y + 0.02], [BL * 0.8, y + 0.02], [BL * 0.5, y - gap - 0.04], [-BL * 0.5, y - gap - 0.04]]);
      c.fillStyle = ink(BEAK); blob(c, [[-BL, y + 0.05], [BL, y + 0.05], [0.02, y - 0.03], [-0.02, y - 0.03]], 0.4);
      blob(c, [[-BL * 0.7, y - gap], [BL * 0.7, y - gap], [0.02, y - gap - 0.08], [-0.02, y - gap - 0.08]], 0.4);
    }
    if (CH) { c.fillStyle = ink(INK.chickBeakDeep, 'print'); D2.ell(c, -0.04, 0.155, 0.012, 0.008); D2.ell(c, 0.04, 0.155, 0.012, 0.008); }
  }, 0.3, 0.2, `${name} beak ${b}`, { layer: { depth: 0.5 }, soft: 0.1 });
  const beak = K.faces(['shut', 'open', 'wide'], beakPiece, { parent: head, z: BZ, y: 0.04, name: `${name} beak`, back: flat(BEAK, 0.03) });
  K.card([[[0, 0.1], [BZ - ZF - T - GAP * 1.6, 0.13], [BZ - ZF - T - GAP * 1.6, 0.2], [0, 0.22]], flat(BEAK, 0.03)], { parent: head, z: ZF + T / 2 + GAP * 0.5, ry: PROFILE, name: `${name} beak fin`, rim: 0.004 });
  head.scale.setScalar(CH ? 1.0 : 1);

  g.scale.setScalar(scale);
  const B = {
    group: g, hop, tilt, neck, head, wings, tail: tailP, legs, face, beak, kind, expr: null,
    setFace(n, open = false) { const f = BIRD_FACES[n]; if (!f) throw new Error(`${name}: no expression "${n}"`); face.show(n); beak.show(open ? f.talk : f.beak); B.expr = n; },
    /**
     * p: y (up, units of the model), lean (deg: + nose down), headYaw / headPitch (+ down) / headRoll, wing (0 folded ..
     * 1 spread), flap (deg added up/down while spread), tail (deg: + up), fly (0..1: legs tucked), lie (0..1: lying on
     * its side, asleep), bow (0..1: the head and body dip forward).
     */
    pose(p = {}) {
      const lie = p.lie ?? 0, bow = p.bow ?? 0;
      hop.position.set(0, (p.y ?? 0) / Math.max(1e-3, 1), 0);
      hop.rotation.set(0, 0, rad(82) * lie);
      tilt.rotation.set(rad((p.lean ?? 0) + 34 * bow), 0, 0);
      neck.rotation.y = rad(p.headYaw ?? 0);
      head.rotation.set(rad((p.headPitch ?? 0) + 30 * bow) - tilt.rotation.x * 0.5, 0, rad(p.headRoll ?? 0));
      const w = p.wing ?? 0;
      for (let i = 0; i < 2; i++) { const sd = i ? 1 : -1; wings[i].rotation.set(0, 0, sd * rad(6 + w * (84 + (p.flap ?? 0)))); }
      tailP.rotation.set(-rad(p.tail ?? 0), 0, 0);
      const fly = p.fly ?? 0; for (const l of legs) { l.visible = fly < 0.6; l.rotation.x = rad(60 * fly); }
    },
    headPoint(x = 0, y = 0.22, z = ZF, out = new THREE.Vector3()) { g.updateMatrixWorld(true); return head.localToWorld(out.set(x, y, z)); },
    clips: () => clips(g),
  };
  B.setFace('calm'); B.pose({});
  return B;
}
