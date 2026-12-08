// 빨간 암탉 / staging: who stands where, who speaks with which face, what appears, which set stands and where the lens
// looks, as pure functions of the tale time (every time comes from the timeline: a re-timed line moves its action).
//   R01 yard      the hen and chicks; the seed appears; the three lounge (bale, kennel, mud) and refuse
//   R02 field     the sack opens; she plants along the row with the can; sprouts, then the wheat rise
//   R03 field     the three at the field's edge refuse (chorus); the wheat falls row by row; sheaves rise
//   R04 field/mill  the three refuse; the hen at the mill, sails turning; the flour sack
//   R05 kitchen   at the table; the three at the window refuse and go; bowl, dough, tin into the oven
//   R06 kitchen   the oven glows; the loaf; outside, the three sniff
//   R07 kitchen   "내가!" at the window; "아니."; the hen and chicks eat; the three watch
//   R08 yard      morning: the hen at her door with a loaf; the three run in with tomato, cheese, lettuce
//   R09 yard      the sandwich is built on the hay bale
//   R10 yard      all on a paper cloth under the big tree; milk cups
import * as THREE from 'three';
import { clamp, lerp, ease, pulse } from '../../lib/tracks.js';
import { PATCH_Y, SPOTS, KIT } from './world.js';
import { buildProps } from './props.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;
const EMO = { happy: 'happy', toneup: 'up', tonedown: 'down' };

export function stageTale({ D, H, stage, cast, world, chorusLines }) {
  const tl = D.timeline, at = D.at, Sc = (k) => tl.byId[k], Y0 = PATCH_Y + 0.005, END = tl.duration;
  const has = (id) => !!tl.byId[id];
  const A = { hen: cast.hen, c0: cast.chicks[0], c1: cast.chicks[1], c2: cast.chicks[2], cat: cast.cat, dog: cast.dog, pig: cast.pig };
  const NAMES = Object.keys(A), ROLE = { hen: 'hen', c0: 'chick', c1: 'chick', c2: 'chick', cat: 'cat', dog: 'dog', pig: 'pig' };
  const props = buildProps(H);

  // ---- blocks: where everyone stands in each scene ([x, z, yaw deg (0 = toward the lens), y]) ---------------------
  const OFF = [60, 30, 0];                                       // off stage (behind the far hills: never in frame)
  const B = {
    R01_seed: { hen: [-1.2, 2.4, 20], c0: [-2.7, 3.5, 15], c1: [-1.9, 4.4, 5], c2: [-0.4, 4.1, -10], cat: [2.6, -1.0, -25, 0.95], dog: [7.3, 2.3, -40], pig: [4.6, 4.2, -40], cam: 0, idle: { cat: 'sleepy', dog: 'sleepy', pig: 'sleepy' } },
    R02_plant: { hen: [-15.8, 7.3, 15], c0: [-14.2, 8.0, 5], c1: [-13.5, 7.3, -5], c2: [-14.8, 8.7, 0], cat: OFF, dog: OFF, pig: OFF, cam: -6 },
    R03_reap: { hen: [-15.8, 7.3, 25], c0: [-14.2, 8.0, 5], c1: [-13.5, 7.3, -5], c2: [-14.8, 8.7, 0], cat: [-11.0, 8.5, -40], dog: [-8.2, 7.5, -50], pig: [-9.6, 8.0, -45], cam: -4, idle: { cat: 'sleepy', dog: 'sleepy', pig: 'sleepy' } },
    R04_mill: { hen: [-15.8, 7.3, 30], c0: [-14.2, 8.0, 5], c1: [-13.5, 7.3, -5], c2: [-14.8, 8.7, 0], cat: [-11.0, 8.5, -40], dog: [-8.2, 7.5, -50], pig: [-9.6, 8.0, -45], cam: -4, idle: { cat: 'sleepy', dog: 'sleepy', pig: 'sleepy' } },
    R05_dough: { hen: [29.4, -1.0, 0], c0: [28.5, 0.75, 12, 1.0], c1: [29.4, 1.0, 0, 1.0], c2: [30.3, 0.75, -12, 1.0], cat: [29.5, -3.55, 0, 0.25], dog: [30.7, -3.6, 0, 0], pig: [31.8, -3.55, 0, 0.2], cam: 0, idle: { cat: 'sleepy', dog: 'down', pig: 'sleepy' } },
    R06_oven: { hen: [31.9, 0.7, 55], c0: [30.4, 1.3, 35], c1: [31.0, 2.0, 25], c2: [30.0, 2.1, 30], cat: [38.2, 1.8, -60], dog: [39.8, 0.6, -60], pig: [41.0, 2.2, -70], cam: 0 },
    R07_nobody: { hen: [29.4, -1.0, 0], c0: [28.5, 0.75, 12, 1.0], c1: [29.4, 1.0, 0, 1.0], c2: [30.3, 0.75, -12, 1.0], cat: [29.5, -3.55, 0, 0.25], dog: [30.7, -3.6, 0, 0], pig: [31.8, -3.55, 0, 0.2], cam: 0, idle: { cat: 'up', dog: 'up', pig: 'up' } },
    R08_sandwich: { hen: [-6.2, -3.3, 15], c0: [-7.7, -2.2, 10], c1: [-4.9, -2.0, -5], c2: [-6.7, -1.2, 0], cat: [6.0, 4.0, -70], dog: [7.6, 3.4, -70], pig: [4.5, 4.6, -70], cam: 0, idle: { hen: 'happy', cat: 'happy', dog: 'happy', pig: 'calm' } },
    R09_sandwich: { hen: [2.6, -2.9, 0], c0: [1.85, -1.0, 15, 0.95], c1: [3.35, -1.0, -15, 0.95], c2: [3.95, 0.5, -10], cat: [4.7, -1.7, -55], dog: [0.4, -1.5, 50], pig: [4.6, 0.6, -40], cam: 0, idle: { hen: 'happy', cat: 'happy', dog: 'happy', pig: 'happy' } },
    R10_feast: { hen: [5.3, -3.2, 15], c0: [5.5, 0.45, 12], c1: [6.4, 0.7, 0], c2: [7.3, 0.45, -12], cat: [7.6, -3.2, -15], dog: [9.1, -1.1, -65], pig: [3.7, -1.2, 65], cam: 0, idle: { hen: 'happy', cat: 'happy', dog: 'happy', pig: 'happy', c0: 'happy', c1: 'happy', c2: 'happy' } },
  };
  const scenes = tl.scenes;
  // keys per actor: { t, p, walk: dur } (a walk eases from where they were to p over dur seconds)
  const KEYS = Object.fromEntries(NAMES.map((n) => [n, []]));
  const key = (who, t, p, walk = 0) => KEYS[who].push({ t, p, walk });
  for (const S of scenes) { const b = B[S.key]; if (!b) continue; const tj = S.index ? S.tIn + S.lead * 0.5 : 0; for (const n of NAMES) if (b[n]) key(n, tj, b[n]); }
  const L = (id) => tl.byId[id];
  // actions inside scenes (walks)
  if (has('R02_plant:3')) { const l = L('R02_plant:3'); key('hen', l.t0 - 0.3, [-17.6, 5.0, 80], 1.2); key('hen', l.t0 + 1.0, [-12.8, 5.0, 85], l.t1 - l.t0 - 0.8); key('hen', l.t1 + 0.6, [-15.8, 7.3, 15], 1.4); }
  if (has('R04_mill:4')) { const l = L('R04_mill:4'); key('hen', l.t0 + 0.9, [-22.4, -11.4, 25]); }
  if (has('R05_dough:3')) { const l = L('R05_dough:3'); for (const [n, x] of [['cat', 26.6], ['dog', 25.8], ['pig', 25.2]]) key(n, l.t0 - 0.2, [x, -4.6, -90], 1.6); for (const n of ['cat', 'dog', 'pig']) key(n, l.t0 + 1.6, OFF); }
  if (has('R05_dough:5')) { const l = L('R05_dough:5'); key('c1', l.t0 + 0.05, [28.85, 0.1, 12, 1.0], 0.6); }   // the middle chick hops back: the bowl takes the front of the table
  if (has('R05_dough:8')) { const l = L('R05_dough:8'); key('hen', l.t0 - 0.6, [32.2, 0.3, 60], 1.1); }
  if (has('R06_oven:4')) { const l = L('R06_oven:4'); key('hen', l.t0 + 0.2, [31.6, 0.9, 30], 0.6); }
  if (has('R07_nobody:1')) { const l = L('R07_nobody:1'); for (const n of ['cat', 'dog', 'pig']) key(n, Sc('R07_nobody').tIn + Sc('R07_nobody').lead * 0.5 + 0.01, OFF); const w = B.R07_nobody; key('cat', l.t1 + 0.1, w.cat); key('dog', l.t1 + 0.1, w.dog); key('pig', l.t1 + 0.1, w.pig); }
  if (has('R08_sandwich:2')) { const l = L('R08_sandwich:2'); for (const [n, p] of [['cat', [-2.4, -1.4, -50]], ['dog', [-0.9, -0.7, -55]], ['pig', [-3.9, -0.3, -45]]]) key(n, l.t0 + 0.1, p, l.t1 - l.t0 + 0.2); }
  for (const n of NAMES) KEYS[n].sort((a, b) => a.t - b.t);
  const posAt = (who, t) => {
    const ks = KEYS[who]; let cur = ks[0].p, walking = 0;
    for (const k of ks) {
      if (k.t > t) break;
      if (k.walk > 0 && t < k.t + k.walk) { const u = ease.io(clamp((t - k.t) / k.walk)), a = cur, b = k.p; const p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u), b[2], lerp(a[3] ?? 0, b[3] ?? 0, u)]; const dir = deg(Math.atan2(b[0] - a[0], b[1] - a[1])); return { p, walking: 1, dir, dist: u * Math.hypot(b[0] - a[0], b[1] - a[1]) }; }
      cur = k.p;
    }
    return { p: cur, walking: 0 };
  };

  // ---- the chorus (zero-seg lines played from the tale's own table) -------------------------------------------------
  const mouthOf = (env) => { const raw = [...env].map((c) => (Number(c) >= 4 ? 1 : 0)), out = raw.slice(); for (let i = 1; i < out.length - 1; i++) if (out[i] !== out[i - 1] && out[i] !== out[i + 1]) out[i] = out[i - 1]; return out; };
  const CH = chorusLines.filter((c) => has(c.id)).map((c) => ({ ...c, t0: L(c.id).t0, t1: L(c.id).t0 + c.dur, mouth: mouthOf(c.env) }));
  for (const c of CH) D.plan.push({ url: new URL(c.clip, new URL('./', import.meta.url)).href, key: c.clip, t: c.t0, dur: c.dur, gain: 1, bus: 'Voice' });
  const baseDucks = D.ducks;
  D.ducks = () => { const iv = [...baseDucks(), ...CH.map((c) => [c.t0, c.t1])].sort((a, b) => a[0] - b[0]), out = []; for (const v of iv) { const l = out[out.length - 1]; if (l && v[0] - l[1] < 1.1) l[1] = Math.max(l[1], v[1]); else out.push([...v]); } return out; };
  const chorusAt = (t) => { for (const c of CH) if (t >= c.t0 && t < c.t1) { const i = Math.min(c.mouth.length - 1, Math.floor((t - c.t0) * 30)); return { ...c, open: !!c.mouth[i] }; } return null; };
  const CHIP = { 'cat,dog,pig': '고양이·개·돼지' };
  let capChorus = null, chorusUp = null;
  const capEl = typeof document !== 'undefined' ? document.getElementById('cap') : null;
  // the director's caption pass runs after update(): when its own line ends it takes the panel down, which on a seek straight
  // into a chorus line would hide the chorus caption; this puts it back in the same microtask (before the frame is drawn)
  if (capEl && typeof MutationObserver !== 'undefined') new MutationObserver(() => { if (chorusUp && !capEl.classList.contains('on')) capEl.classList.add('on'); }).observe(capEl, { attributes: true, attributeFilter: ['class'] });
  const chorusCaption = (t) => {
    const el = capEl; if (!el) return;
    const c = CH.find((q) => t >= q.t0 && t < q.t1 + 0.45) || null, id = c ? c.id : null; chorusUp = id;
    if (id === capChorus) return; capChorus = id;
    if (!c) { if (!D.speaking(t)) el.classList.remove('on'); return; }
    el.innerHTML = ''; const chip = document.createElement('span'); chip.className = 'chip'; chip.textContent = CHIP[c.who.join(',')] || '다 같이'; el.appendChild(chip);
    const s = document.createElement('span'); s.className = 'txt'; s.textContent = c.text; el.appendChild(s); el.classList.add('on');
  };

  // ---- faces ----------------------------------------------------------------------------------------------------------
  const idleOf = (who, S) => (B[S.key]?.idle?.[who]) || 'calm';
  const FACE_AT = [];                                                  // [t0, t1, who, face]: story beats
  const beat = (id, k0, k1, who, face) => { if (has(id)) FACE_AT.push([at(id, k0), at(id, k1), who, face]); };
  beat('R01_seed:7', 0, 0.45, 'hen', 'down'); beat('R01_seed:7', 0.45, 1, 'hen', 'up');
  beat('R01_seed:4', 0, 1, 'cat', 'sleepy');
  beat('R06_oven:5', 0, 1, 'cat', 'sniff'); beat('R06_oven:5', 0, 1, 'dog', 'sniff'); beat('R06_oven:5', 0, 1, 'pig', 'sniff');
  beat('R07_nobody:5', 0, 1, 'cat', 'wide'); beat('R07_nobody:5', 0, 1, 'dog', 'wide'); beat('R07_nobody:5', 0, 1, 'pig', 'wide');
  beat('R07_nobody:6', 0, 1, 'cat', 'down'); beat('R07_nobody:6', 0, 1, 'dog', 'down'); beat('R07_nobody:6', 0, 1, 'pig', 'down');
  for (const n of ['cat', 'dog', 'pig']) { beat('R07_nobody:7', 0, 1, n, 'down'); beat('R07_nobody:8', 0, 1.6, n, 'down'); }
  for (const n of ['hen', 'c0', 'c1', 'c2']) beat('R07_nobody:7', 0, 1, n, 'happy');

  // ---- props: when they show and where --------------------------------------------------------------------------------
  const tw = (id, k = 0, off = 0) => (has(id) ? at(id, k, off) : Infinity);
  const PROPS = [];
  const show = (obj, t0, t1, where) => PROPS.push({ obj, t0, t1, where });
  const handOf = (who, i = 1, dx = 0, dy = 0, dz = 0) => (t) => { const v = A[who].hand(i).localToWorld(new THREE.Vector3(dx, dy, dz)); return [v.x, v.y, v.z, A[who].group.rotation.y]; };
  const fixed = (x, y, z, yaw = 0) => () => [x, y, z, yaw];
  show(props.seed, tw('R01_seed:2', 0.45), tw('R01_seed:3'), fixed(-0.6, Y0, 3.4));
  show(props.seed, tw('R01_seed:3'), tw('R02_plant:1'), handOf('hen', 1, 0, -0.02, 0.06));
  show(props.sack, tw('R02_plant:1'), tw('R02_plant:1', 0.6), fixed(-16.8, Y0, 7.6, 0.3));
  show(props.sackOpen, tw('R02_plant:1', 0.6), tw('R03_reap:3'), fixed(-16.8, Y0, 7.6, 0.3));
  show(props.can, tw('R02_plant:3', 0, -0.3), tw('R02_plant:4', 0, 0.5), handOf('hen', 1, 0.0, -0.1, 0.1));
  show(props.sickle, tw('R03_reap:3'), tw('R03_reap:5'), handOf('hen', 1, 0.0, -0.05, 0.08));
  show(props.flour, tw('R04_mill:5', 0, -0.4), tw('R05_dough:5'), (t) => (t < (has('R05_dough') ? Sc('R05_dough').tIn + 1 : Infinity) ? [-21.4, Y0, -10.8, 0.2] : [27.2, Y0, -1.6, 0.1]));
  show(props.bowl, tw('R05_dough:5', 0.3), tw('R05_dough:7'), fixed(29.55, 1.0, 0.85));
  show(props.tin, tw('R05_dough:7'), tw('R05_dough:8', 0, -0.6), fixed(29.55, 1.0, 0.85));
  show(props.tin, tw('R05_dough:8', 0, -0.6), tw('R05_dough:8', 0, 1.0), handOf('hen', 1, 0.0, -0.08, 0.12));
  show(props.loaf, tw('R06_oven:4', 0, 0.3), tw('R07_nobody:7'), (t) => (t < tw('R07_nobody') ? handOf('hen', 1, 0, -0.06, 0.14)(t) : [29.4, 1.0, 0.35, 0]));
  show(props.half, tw('R07_nobody:7'), tw('R07_nobody:8', 1, 1.2), fixed(29.4, 1.0, 0.35));
  show(props.loaf, tw('R08_sandwich:1'), tw('R09_sandwich:1'), handOf('hen', 1, 0, -0.06, 0.14));
  show(props.tomato, tw('R08_sandwich:2', 0.2), tw('R09_sandwich:2'), handOf('dog', 1, 0, -0.04, 0.1));
  show(props.cheese, tw('R08_sandwich:2', 0.2), tw('R09_sandwich:2'), handOf('cat', 1, 0, -0.04, 0.1));
  show(props.lettuce, tw('R08_sandwich:2', 0.2), tw('R09_sandwich:2'), handOf('pig', 1, 0, -0.04, 0.1));
  // water from the can's spout while she waters ("쪼르르"): four drops falling in turn
  const drops = [0, 1, 2, 3].map(() => props.drop.clone()); for (const d of drops) H.scene.add(d);
  const tW0 = tw('R02_plant:3', 0.45), tW1 = tw('R02_plant:3', 1, 0.3);
  drops.forEach((d, i) => show(d, tW0, tW1, (t) => { const s = handOf('hen', 1, 0.0, -0.1, 0.1)(t), u = ((t - tW0) * 1.6 + i / 4) % 1, yaw = s[3]; return [s[0] + Math.sin(yaw) * 0.55, Math.max(Y0, s[1] + 0.35 - u * 1.1), s[2] + Math.cos(yaw) * 0.55, yaw]; }));
  // the fresh loaf is hot: steam rises from it out of the oven (R06:4) until she says no (R07:5), and from the next morning's loaf
  const steamSrc = new THREE.Object3D(); steamSrc.name = 'loaf steam'; H.scene.add(steamSrc);
  const tSt0 = tw('R06_oven:4', 0, 0.5), tSt1 = tw('R07_nobody:5'), tSt2 = tw('R08_sandwich:1'), tSt3 = tw('R08_sandwich:6');
  const SW = [2.6, 0.97, -1.15], LY = props.layers;
  const stackAt = (dy) => fixed(SW[0], SW[1] + dy, SW[2]);
  show(LY.breadB, tw('R09_sandwich:1', 0.3), tw('R10_feast'), stackAt(0));
  show(LY.lettuce, tw('R09_sandwich:2', 0.12), tw('R10_feast'), stackAt(0.14));
  show(LY.tomato, tw('R09_sandwich:2', 0.38), tw('R10_feast'), stackAt(0.22));
  show(LY.cheese, tw('R09_sandwich:2', 0.66), tw('R10_feast'), stackAt(0.29));
  show(LY.egg, tw('R09_sandwich:3', 0.15), tw('R10_feast'), stackAt(0.35));
  show(LY.breadT, tw('R09_sandwich:4', 0.6), tw('R10_feast'), stackAt(0.42));
  const PIC = [6.4, Y0 + 0.02, -1.4];
  for (const [k, o] of [['breadB', 0], ['lettuce', 0.14], ['tomato', 0.22], ['cheese', 0.29], ['egg', 0.35], ['breadT', 0.42]]) show(LY[k], tw('R10_feast'), END + 1, fixed(PIC[0], PIC[1] + o, PIC[2]));
  const cups = [0, 1, 2].map(() => props.cup.clone()); for (const c of cups) H.scene.add(c);
  [[5.3, -0.9], [7.5, -1.0], [6.4, -0.5]].forEach(([x, z], i) => show(cups[i], tw('R10_feast:2', 0.4 + i * 0.12), END + 1, fixed(x, Y0, z)));

  // ---- the sets --------------------------------------------------------------------------------------------------------
  stage.wave('farm', 0.3, true);
  const tSprout = tw('R02_plant:4', 0, 0.3), tGrow = tw('R02_plant:4', 0, 2.6), tReap = tw('R03_reap:4', 0, 0.1), tReap1 = tw('R03_reap:4', 1, 0.3);
  if (isFinite(tSprout)) { stage.wave('sprouts', tSprout, true, { spread: 0.4 }); stage.wave('sprouts', tGrow + 0.4, false, { spread: 0.3 }); stage.wave('wheat', tGrow, true, { spread: 0.6 }); }
  if (isFinite(tReap)) {
    const xs = world.wheat.map((h) => h.wx), x0 = Math.max(...xs), x1 = Math.min(...xs);
    H.cue(tReap, () => { for (const h of world.wheat) h.set(0, (x0 - h.wx) / (x0 - x1) * (tReap1 - tReap) * 0.9 + h.row * 0.06); });
    stage.wave('sheaves', tReap1 - 0.8, true, { spread: 2.5 });
  }
  if (has('R05_dough')) { stage.wave('kitchen', Sc('R05_dough').tIn + 0.4, true, { spread: 2 }); }
  if (has('R08_sandwich')) { stage.wave('kitchen', Sc('R08_sandwich').tIn + 0.2, false); stage.wave('sheaves', Sc('R08_sandwich').tIn + 0.2, false); }

  // ---- the light: day; the sun goes down and up again over the field (R02 "해가 뜨고 지고, 또 뜨고"); a warm late
  // afternoon in the kitchen while the bread bakes (R06-R07); a peach morning (R08) brightening to day ----------------
  const tN0 = tw('R02_plant:4', 0, 0.1), tN1 = tw('R02_plant:4', 1, -0.1);
  const mid = (k) => (has(k) ? Sc(k).tIn + Sc(k).lead * 0.5 : Infinity);
  const tK0 = mid('R06_oven'), tM0 = has('R08_sandwich') ? Sc('R08_sandwich').tIn : Infinity, tM1 = mid('R08_sandwich'), tM2 = tw('R08_sandwich:3');
  const moodAt = (t) => {
    if (t > tN0 && t < tN1) { const u = (t - tN0) / (tN1 - tN0); return u < 0.25 ? ['day', 'dusk', u / 0.25] : u < 0.45 ? ['dusk', 'night', (u - 0.25) / 0.2] : u < 0.7 ? ['night', 'golden', (u - 0.45) / 0.25] : ['golden', 'day', (u - 0.7) / 0.3]; }
    if (t >= tK0 - 1 && t < tM0) return ['day', 'golden', 0.4 * clamp((t - tK0 + 1) / 1.5)];
    if (t >= tM0 && t < tM1) return ['day', 'golden', lerp(0.4, 1, clamp((t - tM0) / (tM1 - tM0)))];
    if (t >= tM1 && t < tM2) return ['golden', 'day', ease.io(clamp((t - tM1) / (tM2 - tM1)))];
    return ['day', 'day', 0];
  };
  let moodKey = '';
  const applyMood = (t) => { const [a, b, k] = moodAt(t), key = `${a}${b}${k.toFixed(3)}`; if (key !== moodKey && H.mixMood) { moodKey = key; H.mixMood(a, b, k); } };

  // ---- one moment ------------------------------------------------------------------------------------------------------
  const sceneOf = (t) => { let cur = scenes[0]; for (const S of scenes) { if (t >= S.tIn + S.lead * 0.5) cur = S; else break; } return cur; };
  const _v = new THREE.Vector3();
  const update = (t) => {
    const S = sceneOf(t), sp = D.speaking(t), ch = chorusAt(t);
    const speakerName = sp && sp.who !== 'nar' ? sp.who : null;
    const lookAt = (() => { if (ch) return null; if (!speakerName) return null; const n = speakerName === 'chick' ? 'c1' : speakerName; return posAt(n, t).p; })();
    for (const n of NAMES) {
      const c = A[n], role = ROLE[n], ps = posAt(n, t), p = ps.p;
      c.group.visible = p !== OFF;
      c.group.position.set(p[0], Y0 + (p[3] ?? 0), p[1]);
      let yaw = ps.walking ? ps.dir * 0.72 : p[2];                    // a walk turns most of the way: the face stays readable
      c.group.rotation.y = rad(yaw);
      const speaking = sp && sp.who === role, inChorus = ch && ch.who.includes(role);
      let face = idleOf(n, S);
      for (const [t0, t1, w, f] of FACE_AT) if (w === n && t >= t0 && t < t1) face = f;
      if (speaking) face = EMO[sp.seg.emotion] || (face === 'sleepy' && role !== 'hen' ? 'down' : face === 'sleepy' ? 'calm' : face);
      if (inChorus) face = S.key.startsWith('R0') && Number(S.key[2]) <= 5 ? 'down' : 'up';
      const open = speaking ? sp.open : inChorus ? ch.open : false;
      c.setFace(face, open);
      // head: toward the speaker, else toward the lens
      let hy = 0;
      const toLens = clamp(-yaw * 0.6, -50, 50);
      if (lookAt && !speaking) { const dx = lookAt[0] - p[0], dz = lookAt[1] - p[1], want = ((deg(Math.atan2(dx, dz)) - yaw + 540) % 360) - 180; hy = Math.abs(want) < 75 ? clamp(want, -55, 55) : toLens; }
      else hy = toLens;
      const walkS = ps.walking ? ps.dist / 0.32 : 0, swing = ps.walking ? 26 * Math.sin(Math.PI * walkS) : 0;
      const talk = speaking || inChorus ? (open ? 1 : 0) : 0;
      const breathe = Math.sin(t * 2.1 + n.length);
      c.pose({
        y: ps.walking ? 0.05 * Math.abs(Math.sin(Math.PI * walkS)) : 0, lean: ps.walking ? 6 : talk * 2,
        headYaw: hy, headPitch: (face === 'sleepy' ? 10 : face === 'sniff' ? -14 : -4) + talk * -3 + breathe, headRoll: face === 'down' ? 6 : 0,
        armL: [swing + (speaking ? 18 * talk : 0), 0], armR: [-swing + (speaking ? 28 : 0) + (inChorus ? 30 : 0), 6], tail: 8 * Math.sin(t * (role === 'dog' ? 7 : 2)), ear: role === 'dog' ? 0 : 4 * breathe,
      });
    }
    // props
    for (const q of PROPS) q.obj.visible = false;
    for (const q of PROPS) if (t >= q.t0 && t < q.t1) { const w = q.where(t); q.obj.visible = true; q.obj.position.set(w[0], w[1], w[2]); q.obj.rotation.set(0, w[3] || 0, 0); }
    const hot = props.loaf.visible && ((t >= tSt0 && t < tSt1) || (t >= tSt2 && t < tSt3));
    if (hot) { steamSrc.position.set(props.loaf.position.x, props.loaf.position.y + 0.5, props.loaf.position.z); steamSrc.rotation.set(0, 0, 0); } else steamSrc.rotation.set(Math.PI / 2, 0, 0);
    // the field and kitchen pieces show only from their first wave on (a flat card would lie in the way before)
    const vis = (hs, on) => { for (const h of hs) h.group.visible = on; };
    vis(world.sprouts, t >= tSprout - 0.05 && t < tGrow + 3);
    vis(world.wheat, t >= tGrow - 0.05);
    vis(world.sheaves, t >= tReap1 - 0.85 && (!has('R08_sandwich') || t < Sc('R08_sandwich').tIn + 3));
    const kOn = has('R05_dough') && t >= Sc('R05_dough').tIn + 0.35 && (!has('R08_sandwich') || t < Sc('R08_sandwich').tIn + 2.4);
    vis(stage.sets.kitchen, kOn); world.floor.visible = kOn;
    const glow = world.ovenGlow(); if (glow) glow.visible = t >= tw('R05_dough:8', 0, 0.6) && t < tw('R07_nobody', 0, 0);
    const sails = world.sails(); if (sails) sails.rotation.z = -t * (t > tw('R04_mill:4', 0, -1) && t < tw('R05_dough') ? 1.4 : 0.35);
    props.cloth.visible = t >= tw('R10_feast', 0, -0.5) || (has('R10_feast') && t >= Sc('R10_feast').tIn);
    props.cloth.position.set(6.4, Y0 + 0.01, -1.4);
    chorusCaption(t);
    applyMood(t);
  };

  // ---- the lens: a shot per line (or run of lines) on whoever speaks --------------------------------------------------
  // every shot looks at heads computed from the keys alone (pure functions of t, no rig), frozen outside the shot's own
  // span: an actor who leaves the stage between scenes never pulls the lens, and a capture at T repeats
  const HH = {}; for (const n of NAMES) { const c = A[n]; c.group.position.set(0, 0, 0); c.group.rotation.set(0, 0, 0); c.pose({}); HH[n] = c.headPoint().y; }
  const posHead = (n, t) => { const p = posAt(n, t).p; return p === OFF ? null : [p[0], Y0 + (p[3] ?? 0) + HH[n], p[1]]; };
  const shotAt = (ns, dy, t0, t1) => (t) => {
    const tt = clamp(t, t0, t1), pts = ns.map((n) => posHead(n, tt)).filter(Boolean); if (!pts.length) pts.push(posHead('hen', tt) || [0, 1, 0]);
    const o = [0, 0, 0]; for (const q of pts) { o[0] += q[0] / pts.length; o[1] += q[1] / pts.length; o[2] += q[2] / pts.length; } return [o[0], o[1] + dy, o[2]];
  };
  const NAR = {
    'R01_seed:1': ['hen', 'c0', 'c1', 'c2'], 'R01_seed:2': ['hen'], 'R01_seed:7': ['hen'],
    'R02_plant:1': ['hen'], 'R02_plant:3': ['hen'], 'R02_plant:4': 'field',
    'R03_reap:4': 'field', 'R04_mill:4': 'mill',
    'R05_dough:5': ['hen', 'c1'], 'R05_dough:6': ['hen', 'c1'],
    'R06_oven:1': ['hen', 'c1'], 'R06_oven:4': ['hen'], 'R06_oven:5': ['cat', 'dog', 'pig'],
    'R07_nobody:7': ['hen', 'c0', 'c2'], 'R07_nobody:8': ['cat', 'dog', 'pig'],
    'R08_sandwich:1': ['hen'], 'R08_sandwich:2': ['cat', 'dog', 'pig'],
    'R09_sandwich:2': 'sandwich', 'R10_feast:1': 'feast',
  };
  const NARD = { 'R08_sandwich:2': 11 };                                 // a narrated shot's distance, where the default is too far
  const PLACES = { field: { at: [-14.8, 1.0, 4.6], dist: 21, pitch: 34 }, mill: { at: [-23.2, 3.6, -12.8], dist: 24, pitch: 22, yaw: 14 }, sandwich: { at: [2.6, 1.3, -1.1], dist: 9.5, pitch: 34 }, feast: { at: [6.4, 1.1, -1.1], dist: 14, pitch: 34 } };
  const shots = [{ name: 'wide: the farm rises', t: 0, move: 0, at: [-2, 1.5, 0], yaw: -3, pitch: 42, dist: 44, drift: { dist: -0.25, yaw: 0.1 } }];
  const DIST = { hen: 8.6, chick: 5.6, cat: 8.0, dog: 8.4, pig: 7.8 };
  let last = null, flip = 1;
  for (const S of scenes) {
    const b = B[S.key] || {}, yaw0 = b.cam ?? 0;
    // an establishing move for every scene: the place, wide
    const est = { R01_seed: [['hen', 'cat', 'dog', 'pig'], 22], R02_plant: [['hen', 'c1'], 15], R03_reap: [['hen', 'cat'], 20], R04_mill: [['hen', 'dog'], 19], R05_dough: [['hen', 'dog'], 13], R06_oven: [['hen', 'c1'], 12], R07_nobody: [['hen', 'c1'], 12], R08_sandwich: [['hen', 'c1'], 22], R09_sandwich: [['hen', 'cat', 'dog'], 13], R10_feast: [['hen', 'dog', 'c1'], 15] }[S.key];
    if (S.index && est) { shots.push({ name: `${S.key}: the place`, t: S.tIn + 0.1, move: Math.max(1.6, S.lead * 0.85), at: shotAt(est[0], -0.6, S.tIn + S.lead * 0.5 + 0.05, S.tFirst + 1.5), yaw: yaw0, pitch: 34, dist: est[1], band: 0.4, drift: { dist: -0.2, yaw: 0.15 } }); last = null; }
    for (const Ln of S.lines) {
      const ch = CH.find((c) => c.id === Ln.id), who = ch ? 'chorus' : Ln.segs[0]?.who || 'nar';
      let ns, dist, pitch = 27, place = null;
      if (who === 'chorus') { ns = ch.who.length > 3 ? ['hen', 'cat', 'dog', 'pig'] : ['cat', 'dog', 'pig']; dist = ch.who.length > 3 ? 15 : 11.5; }
      else if (who === 'nar') { const v = NAR[Ln.id]; if (typeof v === 'string') place = PLACES[v]; else ns = v || null; dist = NARD[Ln.id] ?? (ns ? (ns.length > 2 ? 14 : 10.5) : 16); pitch = 32; }
      else { ns = [who === 'chick' ? 'c1' : who]; dist = DIST[who]; }
      if (!ns && !place) ns = est ? est[0] : ['hen'];
      const tag = place ? JSON.stringify(place.at) : ns.join(',');
      if (tag === last) continue;
      last = tag; flip = -flip;
      shots.push(place ? { name: `${Ln.id} ${who}`, t: Ln.t0 - 0.8, move: 1.4, at: place.at, yaw: place.yaw ?? yaw0, pitch: place.pitch, dist: place.dist, band: 0.42, drift: { dist: -0.1, yaw: 0.2 } }
        : { name: `${Ln.id} ${who}`, t: Ln.t0 - 0.75, move: 1.1, at: shotAt(ns, ns.length > 1 ? -0.5 : -0.25, Ln.t0 - 0.75, Ln.t1 + 0.8), yaw: yaw0 + flip * 7, pitch, dist, band: ns.length > 1 ? 0.46 : 0.42, drift: { dist: -0.06, yaw: 0.15 * flip } });
    }
  }
  shots.push({ name: 'wide: the farm at the end', t: END - 3.6, move: 3.2, at: [4, 1.5, -1], yaw: -4, pitch: 40, dist: 34, band: 0.4, drift: { dist: 0.3, yaw: -0.1 } });
  shots.sort((a, b) => a.t - b.t);
  // two shots may not start within one move of each other: the later wins, the earlier is dropped
  for (let i = shots.length - 2; i >= 1; i--) if (shots[i + 1].t - shots[i].t < 0.9) shots.splice(i, 1);
  const base = { band: 0.4, ramp: 0.3, blur: 16, exposure: 0.82, near: 1 };

  // ---- the sound -------------------------------------------------------------------------------------------------------
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -5, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('amb.birds_day', 0, END - 0.4, { gain_db: -7, fadeIn: 2.0, fadeOut: 2.4 });
  // music: home for the farm, build while she works alone (R02-R06), home again from the bread on
  const tWork0 = has('R02_plant') ? Sc('R02_plant').tIn : END, tWork1 = has('R07_nobody') ? Sc('R07_nobody').tIn : END;
  D.loop('music.home', 0.4, tWork0 + 0.6, { gain_db: -6, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', tWork0 + 1.4, tWork1 + 0.4, { gain_db: -8, fadeIn: 1.8, fadeOut: 1.8 });
  D.loop('music.home', tWork1 + 1.2, END - 0.6, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.6 });
  const snd = (id, t, g = 0, o = {}) => { if (isFinite(t)) D.sound(id, t, { gain_db: g, ...o }); };
  snd('spk.bird_finch', 2.4, -5); snd('spk.bird_robin', tw('R08_sandwich', 0, -2.5), -4);                  // morning birds
  snd('ui.pop', tw('R01_seed:2', 0.45), -4);                                                                   // the seed
  snd('wg.snore', tw('R01_seed:5', 1, 0.4), -9); snd('wg.snore', tw('R01_seed:6', 1, 0.5), -11);              // the dog naps again
  snd('sm.paper_rustle', tw('R02_plant:1', 0.6), -2);                                                          // the sack opens
  for (let k = 0; k < 4; k++) snd('wc.bubble', tw('R02_plant:3', 0.62, k * 0.32), -9 - k);                   // 쪼르르
  snd('tn.rustle', tGrow + 0.3, -4); snd('tn.rustle', tReap + 0.2, -3); snd('tn.rustle', tReap + 1.4, -5);
  for (let k = 0; k < 4; k++) snd('paper.pat', tReap1 - 0.6 + k * 0.22, -3);                                // sheaves stand
  snd('sm.paper_rustle', tw('R04_mill:4', 0, 0.4), -6); snd('ui.pop', tw('R04_mill:5', 0, -0.35), -3);       // the mill; the flour
  snd('paper.pat', tw('R05_dough:5', 0.3), -2); snd('paper.pat', tw('R05_dough:7'), -3); snd('ui.pop', tw('R05_dough:8', 0, 0.75), -2);   // bowl, tin, 쏙
  snd('ui.pop', tw('R06_oven:4', 0, 0.3), -3);                                                                 // the loaf
  snd('sm.scurry', tw('R07_nobody:1', 1, 0.15), -4);                                                           // to the window
  snd('sm.scurry', tw('R08_sandwich:2', 0, 0.2), -2); snd('sm.scurry', tw('R08_sandwich:2', 0, 1.4), -5);    // they run in
  for (const [id, k] of [['R09_sandwich:1', 0.3], ['R09_sandwich:2', 0.12], ['R09_sandwich:2', 0.38], ['R09_sandwich:2', 0.66], ['R09_sandwich:3', 0.15], ['R09_sandwich:4', 0.6]]) snd('paper.pat', tw(id, k), -3);
  for (let k = 0; k < 3; k++) snd('paper.pat', tw('R10_feast:2', 0.4 + k * 0.12), -5);
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { if (!isFinite(t)) return; for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(tSprout, 2, 'paper.flap_up', -6); flaps(tGrow, 3, 'paper.flap_up', -4); flaps(tReap, 3, 'paper.fold_down', -4);
  if (has('R05_dough')) flaps(Sc('R05_dough').tIn + 0.4, 3); if (has('R08_sandwich')) flaps(Sc('R08_sandwich').tIn + 0.2, 2, 'paper.fold_down', -5);

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => { const c = who === 'chick' ? A.c1 : A[who]; const r = c.headR * 0.5; return [[0, 0], [-r, 0], [r, 0], [0, -r * 0.6]].map(([x, y]) => c.headPoint(x / c.size, (c.headR * 1.12 + y) / c.size, undefined, _h).toArray()); };
  const speakerGroup = (who) => (who === 'chick' ? A.c1.group : A[who].group);
  return { update, shots, base, speakerPoint, speakerGroup, steamSrc };
}
