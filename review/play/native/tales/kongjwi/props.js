// 콩쥐팥쥐 / props: each a function with options (sizes, colours) returning a THREE.Group (or [outline, print] for a
// pop-up card), so they can move into a shared library. The onggi jar with the hole the toad plugs is the key prop.
import * as THREE from 'three';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold } from 'papercraft/lib/paperkit-3d.js';
import { blob, ribbon, sym, D2, line } from '../../lib/actor.js';
import { C } from './world.js';

export function makeProps(H) {
  let seed = 7000;
  const opt = (o = {}) => ({ paper: H.paper, thickness: o.thick ?? 0.05, edgeWidth: o.edge ?? 0.025, edgeColor: 'auto', pxPerUnit: o.ppu ?? 90, seed: ++seed, back: o.back ?? 'mirror', folds: [], contact: null, tone: 0.02 });
  const drawn = (draw, w, h, name, depth = 0.6) => { const [pts, base] = P2.drawnPiece(draw, { w, h, res: Math.min(260, Math.max(60, 340 / Math.max(w, h))), simplify: 0.7, finish: false, layer: { depth, lip: 0.5, lipColor: '#f6ecd4' }, name }); return [pts, (P) => { base(P); P.innerShade('#3a2410', { alpha: 0.2, blurPx: 7 }); }]; };
  const disc = (rx, rz, paint, o = {}) => { const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; pts.push([Math.cos(a) * rx, Math.sin(a) * rz]); } const m = makeCard(pts, { ...opt(o), paint, back: false }); m.rotation.x = -Math.PI / 2; return m; };
  const P = {
    /** The big onggi jar: a cross of its bulging profile, its mouth on top (dark inside, or water to the brim), a hole
     *  near its foot on the lens side (a dark opening with a shadowed lip), a leak (three puddle sizes), a pour stream. */
    jar({ h = 2.2, r = 1.0 } = {}) {
      const g = new THREE.Group(); g.name = 'onggi jar';
      const prof = sym([[0, h], [r * 0.5, h], [r * 0.56, h - 0.12], [r * 0.82, h * 0.78], [r, h * 0.55], [r * 0.9, h * 0.25], [r * 0.62, 0.02], [0, 0]]);
      const paint = (hole) => (Pp) => { Pp.gradient(C.onggiDeep, C.onggiLit, 0.3); Pp.layer((c) => { c.lineWidth = 0.05; for (let k = 0; k < 3; k++) { c.beginPath(); for (let x = -r; x <= r; x += 0.1) c.lineTo(x, h * 0.62 + k * 0.1 + Math.sin(x * 9) * 0.04); c.strokeStyle = '#c9a070'; c.stroke(); } }, '#c9a070', { depth: 0.3 }); Pp.layer((c) => D2.rect(c, -r * 0.5, h - 0.14, r, 0.14, 0.04), C.onggiDeep, { depth: 0.5 });
        if (hole) Pp.layer((c) => { D2.ell(c, r * 0.18, h * 0.16, 0.17, 0.12); }, '#1e120a', { depth: 0.6 });   // the hole: dark, its upper lip shadowed
        Pp.innerShade('#1e120a', { alpha: 0.3, blurPx: 10 }); };
      const body = crossCard(prof, { ...opt({ ppu: 80, thick: 0.06 }), paint: paint(true), second: { paint: paint(false) } });
      g.add(body);
      const mouthDark = disc(r * 0.5, r * 0.5, (Pp) => { Pp.fill('#2a1a10'); Pp.innerShade('#000', { alpha: 0.4, blurPx: 6 }); }); mouthDark.position.y = h + 0.012; g.add(mouthDark);
      const water = disc(r * 0.48, r * 0.48, (Pp) => { Pp.gradient(C.waterDeep, C.waterLit, 0.5); Pp.draw(() => { const c = Pp.g; c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.03; for (let k = 1; k < 3; k++) { c.beginPath(); c.ellipse(0, 0, r * 0.15 * k, r * 0.12 * k, 0, 0, 7); c.stroke(); } }); }); water.position.y = h + 0.02; g.add(water); water.visible = false;
      const puddles = [0.5, 0.9, 1.3].map((s, i) => { const m = disc(s, s * 0.6, (Pp) => { Pp.fill(C.water); Pp.innerShade(C.waterDeep, { alpha: 0.4, blurPx: 8 }); }, { thick: 0.02 }); m.position.set(r * 0.2, 0.035 + i * 0.002, r * 0.95 + s * 0.5); m.visible = false; g.add(m); return m; });
      const leak = makeCard(drawn((c, ink) => { c.fillStyle = ink(C.water); ribbon(c, [[0, 0.36], [0.06, 0.2], [0.18, 0.0]], 0.1, 0.16); }, 0.5, 0.5, 'leak')[0], { ...opt(), paint: drawn((c, ink) => { c.fillStyle = ink(C.water); ribbon(c, [[0, 0.36], [0.06, 0.2], [0.18, 0.0]], 0.1, 0.16); }, 0.5, 0.5, 'leak')[1] });
      leak.position.set(r * 0.18, h * 0.16 - 0.36, r * 0.86); leak.visible = false; g.add(leak);
      const holeAt = new THREE.Vector3(r * 0.18, h * 0.16, r * 0.84);
      return { group: g, water, mouthDark, puddles, leak, holeAt, h, r,
        /** state: level 0..1 (shown as water at the brim when full), leak 0..3 (puddle size), leaking (the stream from the hole). */
        set({ full = false, puddle = 0, leaking = false } = {}) { water.visible = full; mouthDark.visible = !full; puddles.forEach((m, i) => { m.visible = i === puddle - 1; }); leak.visible = leaking; } };
    },
    /** A round stone well: a 10-sided drum of stones with dark water inside and a gourd dipper on the rim. */
    well({ r = 1.2, h = 1.1 } = {}) {
      const fp = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 - i / 10 * Math.PI * 2 + Math.PI / 10; fp.push([Math.cos(a) * r, Math.sin(a) * r]); }
      const g = new THREE.Group();
      const drum = prismFold(fp, { h, roof: 'none', paper: H.paper, thickness: 0.08, edgeWidth: 0.04, center: true, print: { pxPerUnit: 70 }, paints: { wall: (Pp) => { Pp.fill(C.stoneDeep); Pp.layer((c) => { const { box } = Pp; for (let yy = box.y0 + 0.15; yy < box.y1; yy += 0.3) for (let xx = box.x0; xx < box.x1; xx += 0.42) D2.ell(c, xx + (yy * 5 % 0.3), yy, 0.19, 0.12); }, C.stone, { depth: 0.5 }); Pp.innerShade('#2a2010', { alpha: 0.25, blurPx: 6 }); } } });
      g.add(drum);
      const w = disc(r * 0.85, r * 0.85, (Pp) => { Pp.gradient('#1e3a4a', '#3a6a80', 0.5); }); w.position.y = h * 0.55; g.add(w);
      return { group: g };
    },
    /** A hand prop as a card: kind 'broom' | 'hoe' | 'pail' | 'fan' | 'shoe' | 'fanR'. Returns a group to put in a hand. */
    hand(kind, o = {}) {
      const g = new THREE.Group(); g.name = kind; let pc;
      if (kind === 'broom') pc = drawn((c, ink) => { c.fillStyle = ink(C.woodDeep); D2.rect(c, -0.04, 0.6, 0.08, 1.4, 0.03); c.fillStyle = ink(C.straw); blob(c, [[-0.06, 0.66], [-0.34, 0.2], [-0.4, 0.0], [0.4, 0.0], [0.34, 0.2], [0.06, 0.66]], 0.7); c.fillStyle = ink(C.strawDeep, 'print'); for (let x = -0.3; x <= 0.3; x += 0.1) { c.fillRect(x, 0.02, 0.02, 0.4); } c.fillStyle = ink(C.red); D2.rect(c, -0.08, 0.58, 0.16, 0.06, 0.02); }, 1.0, 2.1, 'broom');
      if (kind === 'hoe') pc = drawn((c, ink) => { c.fillStyle = ink(C.woodLit); D2.rect(c, -0.05, 0.3, 0.1, 0.6, 0.04); c.fillStyle = ink('#6a6a70'); D2.poly(c, [[-0.05, 0.32], [0.3, 0.0], [0.05, 0.38]]); D2.poly(c, [[-0.02, 0.34], [0.36, -0.06], [0.42, 0.04], [0.04, 0.4]]); }, 0.8, 1.0, 'hoe');
      if (kind === 'pail') pc = drawn((c, ink) => { c.fillStyle = ink(C.onggi); blob(c, sym([[0, 0.62], [0.16, 0.62], [0.2, 0.55], [0.34, 0.36], [0.3, 0.1], [0.18, 0.0], [0, 0.0]]), 0.7); c.fillStyle = ink(C.onggiLit); D2.ell(c, -0.36, 0.38, 0.06, 0.1); D2.ell(c, 0.36, 0.38, 0.06, 0.1); c.fillStyle = ink('#c9a070', 'print'); D2.rect(c, -0.28, 0.3, 0.56, 0.04, 0); }, 0.9, 0.7, 'pail');
      if (kind === 'fan') pc = drawn((c, ink) => { c.fillStyle = ink(C.woodDeep); D2.rect(c, -0.03, 0, 0.06, 0.4, 0.02); c.fillStyle = ink(o.col || C.red); D2.ell(c, 0, 0.66, 0.32, 0.32); c.fillStyle = ink('#3a6ab0'); c.beginPath(); c.arc(0, 0.66, 0.32, 0, Math.PI); c.fill(); c.fillStyle = ink(C.gold); D2.ell(c, 0, 0.66, 0.08, 0.08); }, 0.8, 1.0, 'fan');
      if (kind === 'shoe') pc = drawn((c, ink) => { c.fillStyle = ink('#e86a8a'); blob(c, [[-0.3, 0.02], [0.28, 0.02], [0.36, 0.1], [0.3, 0.2], [0.0, 0.16], [-0.24, 0.2], [-0.32, 0.12]], 0.7); c.fillStyle = ink('#fbe9ef', 'print'); D2.ell(c, 0.18, 0.12, 0.05, 0.04); D2.ell(c, 0.24, 0.12, 0.05, 0.04); c.fillStyle = ink(C.gold, 'print'); D2.ell(c, -0.12, 0.1, 0.04, 0.04); }, 0.8, 0.3, 'shoe');
      if (kind === 'cake') pc = drawn((c, ink) => { c.fillStyle = ink('#f8f2e2'); D2.rect(c, -0.2, 0, 0.4, 0.12, 0.04); c.fillStyle = ink('#f2a6c4'); D2.rect(c, -0.18, 0.12, 0.36, 0.1, 0.04); c.fillStyle = ink('#a8d08a'); D2.rect(c, -0.16, 0.22, 0.32, 0.1, 0.04); }, 0.5, 0.36, 'rice cake');
      const s = o.scale ?? 1, m = makeCard(pc[0], { ...opt({ ppu: 160 }), paint: pc[1] }); m.scale.setScalar(s); m.position.set(o.x ?? 0, o.y ?? 0, o.z ?? 0); m.rotation.set(o.rx ?? 0, o.ry ?? 0, o.rz ?? 0); g.add(m);
      return g;
    },
    /** The straw mat (멍석) with two grain heaps: gold husked grain that swaps to white rice. */
    mat({ r = 2.3 } = {}) {
      const g = new THREE.Group();
      const m = disc(r, r * 0.75, (Pp) => { Pp.fill(C.straw); Pp.draw(() => { const c = Pp.g; c.strokeStyle = C.strawDeep; c.lineWidth = 0.05; for (let k = 1; k < 12; k++) { c.beginPath(); c.ellipse(0, 0, r * k / 12, r * 0.75 * k / 12, 0, 0, 7); c.stroke(); } }); Pp.innerShade('#4a3010', { alpha: 0.3, blurPx: 10 }); }, { thick: 0.04, ppu: 50 });
      m.position.y = 0.03; g.add(m);
      const heap = (col) => { const pc = drawn((c, ink) => { c.fillStyle = ink(col); blob(c, [[-0.9, 0], [-0.6, 0.36], [0, 0.56], [0.6, 0.36], [0.9, 0]], 0.7); c.fillStyle = ink(P2.shade(col, -0.12), 'print'); for (let k = 0; k < 30; k++) D2.ell(c, (Math.random() - 0.5) * 1.4, Math.random() * 0.4, 0.03, 0.02); }, 2, 0.7, 'grain'); return crossCard(pc[0], { ...opt({ ppu: 90 }), paint: pc[1] }); };
      const gold = [heap('#d9a640'), heap('#d9a640')], white = [heap('#f8f2e2'), heap('#f8f2e2')];
      [[-0.8, 0.2], [0.9, -0.1]].forEach(([x, z], i) => { for (const hh of [gold[i], white[i]]) { hh.position.set(x, 0.04, z); g.add(hh); } white[i].visible = false; });
      return { group: g, set(k) { gold.forEach((h, i) => { h.visible = k <= i; }); white.forEach((h, i) => { h.visible = k > i; }); } };
    },
    /** A loom (베틀): two side frames (profiles), a beam and the warp, the cloth growing as three replacement lengths. */
    loom() {
      const g = new THREE.Group();
      const side = drawn((c, ink) => { c.fillStyle = ink(C.wood); ribbon(c, [[-0.9, 0], [-0.6, 1.0], [-0.2, 1.9]], 0.14, 0.12); ribbon(c, [[0.9, 0], [0.6, 0.8]], 0.14, 0.12); D2.rect(c, -0.9, 0.5, 1.8, 0.12, 0.04); D2.rect(c, -0.4, 1.4, 1.0, 0.1, 0.04); }, 2.2, 2.1, 'loom side');
      for (const sx of [-0.85, 0.85]) { const m = makeCard(side[0], { ...opt({ ppu: 80 }), paint: side[1] }); m.rotation.y = -Math.PI / 2; m.position.x = sx; g.add(m); }
      const beam = makeCard([[-1.0, -0.06], [1.0, -0.06], [1.0, 0.06], [-1.0, 0.06]], { ...opt({ ppu: 60 }), paint: (Pp) => Pp.fill(C.woodDeep) }); beam.position.set(0, 1.4, -0.2); g.add(beam);
      const warp = makeCard([[-0.7, 0], [0.7, 0], [0.7, 1.0], [-0.7, 1.0]], { ...opt({ ppu: 70 }), paint: (Pp) => { Pp.fill('#f6efe0'); Pp.draw(() => { const c = Pp.g; c.strokeStyle = 'rgba(160,130,90,0.5)'; c.lineWidth = 0.015; for (let x = -0.7; x <= 0.7; x += 0.06) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 1); c.stroke(); } }); } });
      warp.position.set(0, 0.55, 0.2); warp.rotation.x = -0.5; g.add(warp);
      const cloths = [0.25, 0.5, 0.8].map((L) => { const m = makeCard([[-0.7, 0], [0.7, 0], [0.7, L], [-0.7, L]], { ...opt({ ppu: 70 }), paint: (Pp) => { Pp.fill('#fbf8f0'); Pp.innerShade('#8a7050', { alpha: 0.2, blurPx: 6 }); } }); m.position.set(0, 0.62, 0.62); m.rotation.x = -1.2; m.visible = false; g.add(m); return m; });
      const shuttle = makeCard([[-0.2, -0.04], [0.2, -0.04], [0.24, 0], [0.2, 0.04], [-0.2, 0.04], [-0.24, 0]], { ...opt({ ppu: 100 }), paint: (Pp) => Pp.fill(C.woodLit) }); shuttle.position.set(0, 0.8, 0.45); g.add(shuttle);
      return { group: g, shuttle, set(k) { cloths.forEach((m, i) => { m.visible = i === k - 1; }); } };
    },
    /** A barrel drum (북) on a stand, a janggu and a gong frame: the feast's music (they jump on their beats). */
    drum({ kind = 'buk' } = {}) {
      let pc;
      if (kind === 'buk') pc = drawn((c, ink) => { c.fillStyle = ink(C.woodDeep); D2.rect(c, -0.62, 0, 0.12, 1.2, 0); D2.rect(c, 0.5, 0, 0.12, 1.2, 0); c.fillStyle = ink(C.red); D2.ell(c, 0, 1.3, 0.7, 0.62); c.fillStyle = ink('#f3e6c8'); D2.ell(c, 0, 1.3, 0.5, 0.46); c.fillStyle = ink('#3a6ab0'); c.beginPath(); c.arc(0, 1.3, 0.3, 0, Math.PI); c.fill(); c.fillStyle = ink(C.red); c.beginPath(); c.arc(0, 1.3, 0.3, Math.PI, Math.PI * 2); c.fill(); }, 1.6, 2.0, 'buk');
      if (kind === 'janggu') pc = drawn((c, ink) => { c.fillStyle = ink(C.red); D2.poly(c, [[-0.9, 0.2], [-0.15, 0.4], [0.15, 0.4], [0.9, 0.2], [0.9, 0.9], [0.15, 0.7], [-0.15, 0.7], [-0.9, 0.9]]); c.fillStyle = ink('#f3e6c8'); D2.ell(c, -0.9, 0.55, 0.12, 0.38); D2.ell(c, 0.9, 0.55, 0.12, 0.38); c.fillStyle = ink(C.gold, 'print'); for (let x = -0.8; x <= 0.8; x += 0.2) D2.rect(c, x, 0.3, 0.02, 0.5, 0); }, 2.2, 1.1, 'janggu');
      if (kind === 'gong') pc = drawn((c, ink) => { c.fillStyle = ink(C.woodDeep); D2.rect(c, -0.6, 0, 0.08, 1.6, 0); D2.rect(c, 0.52, 0, 0.08, 1.6, 0); D2.rect(c, -0.6, 1.5, 1.2, 0.08, 0); c.fillStyle = ink('#d9b04a'); D2.ell(c, 0, 0.95, 0.42, 0.42); c.fillStyle = ink('#f0d070'); D2.ell(c, -0.06, 1.0, 0.28, 0.28); c.fillStyle = ink(C.red); D2.rect(c, -0.02, 1.37, 0.04, 0.14, 0); }, 1.4, 1.8, 'gong');
      return pc;
    },
    /** A low table with a heap of rice cakes (떡) and two candles: the wedding's. */
    table() {
      const g = new THREE.Group();
      const top = makeCard([[-1.4, -0.6], [1.4, -0.6], [1.4, 0.6], [-1.4, 0.6]], { ...opt({ ppu: 50, thick: 0.1 }), paint: (Pp) => { Pp.fill(C.red); Pp.innerShade('#3a0a0a', { alpha: 0.3, blurPx: 8 }); } }); top.rotation.x = -Math.PI / 2; top.position.y = 0.8; g.add(top);
      const front = makeCard([[-1.4, 0], [1.4, 0], [1.4, 0.8], [-1.4, 0.8]], { ...opt({ ppu: 50, thick: 0.08 }), paint: (Pp) => { Pp.fill(C.woodDeep); Pp.layer((c) => { D2.rect(c, -1.3, 0.1, 2.6, 0.5, 0.05); }, C.wood, { depth: 0.4 }); } }); front.position.z = 0.6; g.add(front);
      const back = front.clone(); back.position.z = -0.6; back.rotation.y = Math.PI; g.add(back);
      for (const sx of [-1, 1]) { const s = makeCard([[-0.6, 0], [0.6, 0], [0.6, 0.8], [-0.6, 0.8]], { ...opt({ ppu: 40 }), paint: (Pp) => Pp.fill(C.woodDeep) }); s.rotation.y = Math.PI / 2; s.position.x = sx * 1.4; g.add(s); }
      const cakes = drawn((c, ink) => { for (let k = 0; k < 4; k++) { c.fillStyle = ink(['#f8f2e2', '#f2a6c4', '#a8d08a', '#f8f2e2'][k]); D2.rect(c, -0.6 + k * 0.05, k * 0.16, 1.2 - k * 0.1, 0.16, 0.04); } c.fillStyle = ink('#f0c44e'); D2.ell(c, 0, 0.7, 0.1, 0.08); }, 1.4, 0.9, 'rice cakes');
      const cc = crossCard(cakes[0], { ...opt({ ppu: 110 }), paint: cakes[1] }); cc.position.set(0, 0.85, 0); g.add(cc);
      for (const [x, col] of [[-1.0, C.red], [1.0, '#3a6ab0']]) { const cnd = makeCard([[-0.06, 0], [0.06, 0], [0.06, 0.55], [0, 0.66], [-0.06, 0.55]], { ...opt({ ppu: 120 }), paint: (Pp) => { Pp.fill(col); Pp.layer((c) => D2.ell(c, 0, 0.6, 0.04, 0.06), C.gold, { depth: 0.3 }); } }); cnd.position.set(x, 0.85, -0.2); g.add(cnd); }
      return { group: g };
    },
  };
  return P;
}
