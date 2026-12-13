// 사자와 생쥐 / the night (R06-R07): the hunters' net, built in code. It lies flat round the lion when the night set
// rises, springs up over him ("앗, 사자가 그물에 걸렸어요!"), and is held shut by four lashings the mouse gnaws through
// one by one; with the last one it falls open on both sides ("스르르 풀렸어요").
//   construction  two halves, each a side panel hinged on the ground beside him and a top panel creased on it (a net
//                 laid over a lying lion like a blanket), die-cut with a staggered diamond mesh: real holes, so the
//                 lion shows through and the strands read as rope. The lashings are rope strips over the near half;
//                 a cut one is swapped for its two loose ends (replacement cards, like the faces).
//   frame         the lion's own frame at his resting place (+z his nose, -x his near side, the camera's side); the
//                 tale sets root's transform once and lifts it with him while he struggles.
// A function with options (rope colours, the mesh, the size) so it can move into a shared prop library.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { D2 } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180;

/** The net over a lying animal. dims: ground (|x| of the hinge lines), crease (|x| of the top creases), top (y of the
 *  top panels), z0..z1 (its length), bands (z of the lashings), cutAt (how far up the near panel a lashing is cut). */
export function buildNet(H, { ground = 2.55, crease = 1.75, top = 3.82, z0 = -5.0, z1 = 1.8, bands = [1.15, -0.5, -1.45, -3.15], cutAt = 1.75,
  rope = '#e8d6ac', ropeLit = '#f6ead0', ropeDeep = '#b89a6a', knot = '#8a6a44', lashing = '#f2c98e', ridge = 14, cell = 0.86, strand = 0.058, ppu = 64, seed = 7100 } = {}) {
  const root = new THREE.Group(); root.name = 'net';
  const lenZ = z1 - z0, sideLen = Math.hypot(ground - crease, top - 0.03), topW = crease - 0.035;
  const angUp = Math.atan2(top - 0.03, ground - crease) * 180 / Math.PI;       // the side panel's slope when shut (deg)
  let sd = seed;
  const mesh = (L) => {                                           // diamond holes on a staggered lattice, clear of the hems
    const hw = cell / 2 - strand, holes = [], knots = [];
    for (let j = 0; ; j++) {
      const cy = 0.2 + hw + j * cell / 2; if (cy + hw > L - 0.16) break;
      for (let i = 0; ; i++) {
        const cx = 0.22 + hw + (i + (j % 2 ? 0.5 : 0)) * cell; if (cx + hw > lenZ - 0.22) break;
        holes.push([[cx, cy - hw], [cx + hw, cy], [cx, cy + hw], [cx - hw, cy]]);
        knots.push([cx + cell / 2, cy]);
      }
    }
    return { holes, knots };
  };
  const ropePaint = (L, knots) => (P) => {
    P.fill(rope);
    P.draw((g) => {
      g.fillStyle = P2.rgba(ropeLit, 0.7); g.fillRect(0, L - 0.16, lenZ, 0.1); g.fillRect(0, 0.04, lenZ, 0.1);     // the hems
      g.fillStyle = P2.rgba(ropeDeep, 0.85); for (const [x, y] of knots) D2.ell(g, x, y, 0.07, 0.06);               // knots where four strands meet
      g.fillStyle = P2.rgba(knot, 0.5); for (const [x, y] of knots) D2.ell(g, x + 0.015, y - 0.02, 0.035, 0.03);
    });
    P.marks('tick', { color: ropeDeep, alpha: 0.35, size: 0.05, density: 0.6, angle: 0.8, width: 1.2 });          // the twist of the rope
    P.innerShade('#3a2410', { alpha: 0.18, blurPx: 5 });
  };
  const card = (pts, paint, holes = null, name = '') => {
    const m = makeCard(pts, { paint, paper: H.paper, thickness: 0.03, edgeWidth: 0.012, edgeColor: ropeLit, pxPerUnit: ppu, seed: ++sd, back: 'mirror', folds: [], contact: null, holes, tone: 0.02 });
    m.rotation.y = -Math.PI / 2; m.position.z = z0; m.name = name; return m;   // its x runs along the lion (+z), its y up the panel
  };
  const strip = (y0, y1, z, name, fray0 = false, fray1 = false) => {
    const w = 0.24, pts = [[z - w / 2, y0], [z + w / 2, y0], ...(fray1 ? [[z + w / 2, y1 - 0.06], [z + 0.03, y1], [z - 0.02, y1 - 0.07], [z - w / 2, y1 - 0.02]] : [[z + w / 2, y1], [z - w / 2, y1]])];
    if (fray0) pts.splice(0, 2, [z - w / 2, y0 + 0.02], [z - 0.03, y0 + 0.07], [z + 0.02, y0], [z + w / 2, y0 + 0.06]);
    const m = makeCard(pts.map(([x, y]) => [x - z0, y]), { paint: (P) => { P.fill(lashing); P.marks('tick', { color: knot, alpha: 0.75, size: 0.07, density: 1.4, angle: 0.7, width: 1.8 }); P.innerShade('#2a1608', { alpha: 0.16, blurPx: 4 }); },
      paper: H.paper, thickness: 0.035, edgeWidth: 0.01, edgeColor: rope, pxPerUnit: ppu * 1.5, seed: ++sd, back: 'mirror', folds: [], contact: null, tone: 0.02 });
    m.rotation.y = -Math.PI / 2; m.position.set(-0.065, 0, z0); m.name = name; return m;
  };
  const halves = [-1, 1].map((sx) => {
    const hinge = new THREE.Group(); hinge.position.set(sx * ground, 0.03, 0); hinge.name = `net half ${sx}`;
    const S = mesh(sideLen), T = mesh(topW);
    const side = card([[0, 0], [lenZ, 0], [lenZ, sideLen], [0, sideLen]], ropePaint(sideLen, S.knots), S.holes, `net side ${sx}`);
    const topG = new THREE.Group(); topG.position.y = sideLen;
    const topC = card([[0, 0], [lenZ, 0], [lenZ, topW], [0, topW]], ropePaint(topW, T.knots), T.holes, `net top ${sx}`);
    hinge.add(side, topG); topG.add(topC); root.add(hinge);
    return { sx, hinge, topG };
  });
  // the lashings over the near half: whole, and each one's two loose ends once it is cut
  const near = halves[0];
  const lash = bands.map((z, i) => {
    const whole = strip(0.02, sideLen, z, `net lashing ${i}`), top = strip(0.0, topW, z, `net lashing top ${i}`);
    const lo = strip(0.02, cutAt - 0.13, z, `net lashing ${i} (cut, lower)`, false, true), hi = strip(cutAt + 0.13, sideLen, z, `net lashing ${i} (cut, upper)`, true, false);
    lo.visible = hi.visible = false;
    near.hinge.add(whole, lo, hi); near.topG.add(top);
    return { z, whole, lo, hi };
  });
  const net = {
    root, sideLen, cutAt, bands, ground, crease, top, z0, z1,
    /** 0 = lying flat open on the ground either side, 1 = shut over him. */
    set(p) {
      const k = Math.max(0, Math.min(1.02, p));
      for (const h of halves) {
        const th = h.sx < 0 ? 180 - (180 - angUp) * k : (180 - angUp) * k;   // the side panel's direction in the cross-section (deg from +x)
        h.hinge.rotation.z = rad(th - 90);
        h.topG.rotation.z = rad((h.sx < 0 ? ridge * k : 180 - ridge * k) - th);   // the top panel: folded back on the side when flat, a low ridge over his back when shut
      }
    },
    /** Lashing i cut (true) or whole. */
    cut(i, on) { const L = lash[i]; L.whole.visible = !on; L.lo.visible = L.hi.visible = !!on; },
    /** A point on the near panel's outer face (shut): s up the panel, at z, `off` out of it. Root frame. */
    nearPoint(s, z, off = 0.1) {
      const a = rad(angUp), nx = -Math.sin(a), ny = Math.cos(a);                 // outward normal of the near side (pointing -x, a little up)
      return [-ground + Math.cos(a) * s + nx * off, 0.03 + Math.sin(a) * s + ny * off, z];
    },
  };
  net.set(0);
  return net;
}
