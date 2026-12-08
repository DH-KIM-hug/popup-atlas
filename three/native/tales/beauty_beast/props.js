// 미녀와 야수 / props: the things the story hands round, each a small card model built by a function with options
// (broom, rose, ring, book, the dropped hat, the mirror's glass) and three little pop-up sets that rise when the
// story reaches them (the vases of roses in belle's room, the dream cloud, the sparkle of the change).
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { actorKit, blob, ribbon, D2 } from '../../lib/actor.js';
import { C, GARDEN, HALL, COT } from './world.js';
import { buildHat } from './cast.js';
import { lerp, clamp, ease } from '../../lib/tracks.js';

const rad = (d) => d * Math.PI / 180;

export function buildProps(H, stage, world, cast, times) {
  const K = actorKit(H, { T: 0.025, ppu: 220, edge: 0.01, edgeColor: '#d9c3a6', depth: 0.3 });
  const [gx, gz] = GARDEN, [hx, hz] = HALL, [cx, cz] = COT;
  // ---- held props (children of an arm pivot: they move with the hand) ---------------------------------------------------
  const broom = K.card(K.piece((c, ink) => { c.fillStyle = ink(C.wood); D2.rect(c, -0.035, 0.3, 0.07, 1.5); c.fillStyle = ink(C.straw); blob(c, [[-0.06, 0.34], [-0.26, 0.02], [0.26, 0.02], [0.06, 0.34]], 0.3); c.fillStyle = ink(C.strawDeep, 'print'); for (const x of [-0.14, 0, 0.14]) D2.rect(c, x - 0.01, 0.04, 0.02, 0.24); c.fillStyle = ink('#8c2f28'); D2.rect(c, -0.07, 0.3, 0.14, 0.06); }, 0.6, 1.85, 'broom', { layer: { depth: 0.6 } }), { name: 'broom' });
  broom.position.set(0, -1.9, 0.06); cast.belle.arms[1].add(broom); broom.visible = false;
  const roseHeld = K.card(K.piece((c, ink) => { c.fillStyle = ink(C.hedge); ribbon(c, [[0, 0], [0.02, 0.3], [0, 0.5]], 0.04, 0.035); P2.fillLeaf(c, 0.02, 0.24, 0.14, 0.6, 0.4); c.fillStyle = ink(C.roseDeep); D2.ell(c, 0, 0.56, 0.09, 0.08); c.fillStyle = ink(C.rose); D2.ell(c, 0, 0.58, 0.065, 0.055); }, 0.4, 0.7, 'rose (held)', { layer: { depth: 0.6 } }), { name: 'rose held' });
  const roseG = new THREE.Group(); roseG.position.set(0, -0.64, 0.08); roseG.rotation.x = rad(-25); roseG.add(roseHeld); cast.father.arms[1].add(roseG); roseG.visible = false;
  const ringPiece = (sz) => { const pts = [], hole = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; pts.push([Math.cos(a) * 0.13 * sz, 0.13 * sz + Math.sin(a) * 0.13 * sz]); hole.unshift([Math.cos(a) * 0.075 * sz, 0.13 * sz + Math.sin(a) * 0.075 * sz]); } pts.splice(6, 0, [0.05 * sz, 0.27 * sz], [0, 0.32 * sz], [-0.05 * sz, 0.27 * sz]); return { pts, hole }; };
  const ringCard = (sz) => { const { pts, hole } = ringPiece(sz); return makeCard(pts, { paper: H.paper, seed: 881, thickness: 0.02, edgeWidth: 0.008, pxPerUnit: 400, effects: 1, back: 'mirror', folds: [], contact: null, holes: [hole], paint: (P) => { P.gradient('#d9a838', '#f6d470', 0.8); P.layer((g) => D2.ell(g, 0, 0.3 * sz, 0.035 * sz, 0.03 * sz), '#e2445c', { depth: 0.4 }); P.innerShade('#6a4a10', { alpha: 0.2, blurPx: 3 }); } }); };
  const ringTable = ringCard(1.8); ringTable.position.set(hx + 6.45, 0.93, hz + 1.15); ringTable.rotation.y = -0.2; H.scene.add(ringTable); ringTable.visible = false;
  const ringBeast = ringCard(1.2); ringBeast.position.set(0, -0.72, 0.1); cast.beast.arms[1].add(ringBeast); ringBeast.visible = false;
  const ringBelle = ringCard(1.2); ringBelle.position.set(0, -0.72, 0.1); cast.belle.arms[1].add(ringBelle); ringBelle.visible = false;
  const book = K.card(K.piece((c, ink) => { c.fillStyle = ink('#a8323e'); D2.rect(c, -0.32, 0, 0.64, 0.42, 0.03); c.fillStyle = ink(C.cloth); D2.rect(c, -0.29, 0.03, 0.27, 0.36, 0.02); D2.rect(c, 0.02, 0.03, 0.27, 0.36, 0.02); c.fillStyle = ink('#8a7a6a', 'print'); for (let i = 0; i < 4; i++) { D2.rect(c, -0.25, 0.3 - i * 0.07, 0.2, 0.012); D2.rect(c, 0.06, 0.3 - i * 0.07, 0.2, 0.012); } }, 0.7, 0.45, 'book', { layer: { depth: 0.5 } }), { name: 'book' });
  const bookG = new THREE.Group(); bookG.position.set(0, 1.2, 0.5); bookG.rotation.x = rad(-20); bookG.add(book); cast.belle.tilt.add(bookG); bookG.visible = false;
  const hat = buildHat(H, { size: cast.father.S }); H.scene.add(hat); hat.visible = false;
  // ---- the mirror's glass: plain, or home far away (a replacement card in the frame) -----------------------------------
  const mg = new THREE.Group(); mg.position.set(0, 2.2 - 1.06, 0.05); world.hall.mirrorHinge.pivot.children[0].add(mg);   // in the frame card's own frame: it rises and folds with it
  const glass = {}; for (const k of ['plain', 'home']) { const [pts, paint] = world.glass(k); glass[k] = makeCard(pts, { paint, paper: H.paper, seed: 870 + k.length, thickness: 0.02, edgeWidth: 0.008, pxPerUnit: 160, effects: 1, back: false, folds: [], contact: null }); glass[k].scale.setScalar(0.98); mg.add(glass[k]); }
  // ---- pop-up props (each its own little set) ----------------------------------------------------------------------------
  const lifted = [];
  const lift = (h, y) => { h.group.position.y += y; lifted.push(h); return h; };   // a piece held up in the air: hidden while it lies folded (it would float flat)
  const piece = world.piece;
  const vase = (n = 3, col = '#5f86c4') => piece((g, ink) => { g.fillStyle = ink(C.hedge); for (let i = 0; i < n; i++) ribbon(g, [[0, 0.4], [(i - (n - 1) / 2) * 0.16, 0.8]], 0.05, 0.04); g.fillStyle = ink(col); blob(g, [[-0.16, 0], [-0.22, 0.2], [-0.12, 0.46], [0.12, 0.46], [0.22, 0.2], [0.16, 0]], 0.6); for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.17; g.fillStyle = ink(C.roseDeep); D2.ell(g, x, 0.86, 0.1, 0.09); g.fillStyle = ink(C.rose); D2.ell(g, x, 0.88, 0.07, 0.06); } }, 0.9, 1.0, 'vase of roses', { depth: 0.6 });
  stage.build('vases', () => {
    lift(H.popup(...vase(3), { x: hx + 6.0, z: hz + 0.75, yaw: 0, edge: 0.02, sway: 0.1 }), 0.9);
    H.popup(...vase(4, '#e8bf4a'), { x: hx + 5.4, z: hz + 1.6, yaw: 0.1, edge: 0.02, sway: 0.1, scale: 1.0 });
    H.popup(...vase(5, '#a8323e'), { x: hx + 7.5, z: hz + 1.0, yaw: -0.2, edge: 0.02, sway: 0.1, scale: 1.1 });
    H.popup(...vase(3, '#6f8b52'), { x: hx + 4.0, z: hz - 4.8, yaw: 0.2, edge: 0.02, sway: 0.1, scale: 1.05 });
  });
  stage.build('dream', () => {
    const cloud = piece((g, ink) => {
      g.fillStyle = ink('#eef0fa'); blob(g, [[-1.3, 0.2], [-1.45, 0.75], [-1.0, 1.3], [-0.3, 1.5], [0.4, 1.45], [1.05, 1.25], [1.45, 0.7], [1.25, 0.15], [0.5, -0.05], [-0.4, -0.02]], 1);
      g.fillStyle = ink('#c9d2e8'); blob(g, [[-1.05, 0.3], [-1.12, 0.75], [-0.6, 1.15], [0.4, 1.2], [1.1, 0.8], [0.95, 0.32], [0.2, 0.18], [-0.5, 0.2]], 1);
      g.fillStyle = ink(C.water); D2.ell(g, 0.45, 0.48, 0.42, 0.14); g.fillStyle = ink(C.stone); D2.rect(g, 0.03, 0.34, 0.84, 0.1, 0.04);
      g.fillStyle = ink('#8a5a36'); blob(g, [[-0.85, 0.36], [-0.8, 0.56], [-0.3, 0.6], [0.05, 0.52], [0.12, 0.38]], 0.8); g.fillStyle = ink('#3e4f8c'); D2.ell(g, -0.45, 0.46, 0.25, 0.1); g.fillStyle = ink('#efe2c4'); D2.ell(g, 0.06, 0.62, 0.08, 0.04);
      g.fillStyle = ink('#eef0fa'); D2.ell(g, -0.95, -0.3, 0.16, 0.13); D2.ell(g, -1.2, -0.62, 0.1, 0.08);
    }, 3.2, 2.4, 'dream cloud', { depth: 0.7, gap: '#9aa4c8' });
    lift(H.popup(...cloud, { x: cx + 0.4, z: -2.7, yaw: 0, edge: 0.02, sway: 0.15 }), 1.9);
  });
  stage.build('sparkle', () => {
    const star = (col) => piece((g, ink) => { g.fillStyle = ink(col); const p = []; for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.16 : 0.4; p.push([Math.cos(a) * r, 0.42 + Math.sin(a) * r]); } blob(g, p, 0.3); }, 0.9, 0.9, 'star', { depth: 0.5 });
    for (const [dx, y, dz, col] of [[-1.2, 2.6, 0.3, C.gold], [1.1, 3.1, 0.2, '#fff2b0'], [-0.4, 3.6, -0.3, C.gold], [0.7, 1.7, 0.6, '#fff2b0'], [-1.5, 1.3, 0.5, '#f6d470'], [1.6, 2.2, -0.2, C.gold], [0.1, 4.2, 0.1, '#fff2b0']]) lift(H.popup(...star(col), { x: gx + 2.4 + dx, z: gz + 4.4 + dz + 0.6, yaw: 0, edge: 0.02, sway: 0.4 }), y);
  });
  const T = times;
  return {
    update(t, { posOf, stateOf }) {
      const sb = stateOf('belle', t), sf = stateOf('father', t), sbe = stateOf('beast', t);
      broom.visible = !!sb.sweep && sb.vis !== false;
      roseG.visible = !!sf.rose && sf.vis !== false;
      bookG.visible = !!sb.book && sb.vis !== false;
      ringTable.visible = t > T.ring0 && t < T.ring1; ringBeast.visible = !!sbe.offer && sbe.vis !== false && t < T.ring0; ringBelle.visible = !!sb.ring && sb.vis !== false;
      glass.home.visible = t > T.home0 && t < T.home1; glass.plain.visible = !glass.home.visible;
      // the plucked rose leaves its bush
      for (const h of lifted) h.group.visible = (h.p ?? 0) > 0.04;
      world.roses.forEach((h, i) => { h.group.visible = (h.p ?? 0) > 0.04 && !(i === 2 && t > T.pluck && t < T.R06); });
      // the hat falls
      if (t > T.hat && t < T.R05) {
        const p = posOf.father; hat.visible = !!p;
        if (p) { const k = ease.in(clamp((t - T.hat) / 0.4)), yaw = rad(sf.yawNow || 0); hat.position.set(p[0] + Math.sin(yaw) * 0.55 + Math.cos(yaw) * 0.3, lerp(2.15 * cast.father.S, 0.02, k), p[2] + Math.cos(yaw) * 0.55); hat.rotation.set(-Math.PI / 2 * k, yaw, 0.3 * k); }
      } else hat.visible = false;
    },
  };
}
