// 팝업 동화 in three.js: the bookshelf, then a tale played back from its Godot export (player.js).
// A tale plays straight through, with no taps (docs/THREEJS.md); &taps=1 brings the live tap / hold waits back.
// URL: ?tale=<id> opens a tale straight away, &beat=<id> starts at that beat, &auto=1 plays unattended (taps simulated
// after 1 s, like Godot autoplay), &hud=1 shows draw calls / memory.
import * as THREE from 'three';
import { AudioPlayer } from './audio.js';
import { playTale } from './player.js';

const Q = new URLSearchParams(location.search);
const DATA = './data/';
const $ = (id) => document.getElementById(id);
const TAPS = Q.has('taps') && Q.get('taps') !== '0'; // off by default: tales play straight through (player.js)
const errors = [];
window.addEventListener('error', (e) => errors.push(String(e.message)));
window.addEventListener('unhandledrejection', (e) => errors.push(String(e.reason)));

const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Number(Q.get('dpr') || 2)));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the post pass writes display values itself
renderer.toneMapping = THREE.NoToneMapping;
renderer.info.autoReset = false;
renderer.debug.checkShaderErrors = Q.has('debug');
const audio = new AudioPlayer(DATA);
audio.ensure();
const app = { renderer, audio, Q, data: DATA, errors };
window.__audioLevel = () => audio.level();
window.__app = { errors, state: 'shelf' };

// ------------------------------------------------------------------ shelf
// Exported tales (data/tales.json) first, then the native papercraft tales (native/shelf.json, tools/native/covers.py):
// a native book opens native/index.html?tale=<id>, a page of its own (its 책장 chip comes back here).
let shelfData = null, nativeShelf = null;
async function showShelf() {
  window.__app.state = 'shelf';
  document.body.classList.add('shelf-on');
  $('shelf').classList.add('on');
  if (!shelfData) shelfData = await (await fetch(DATA + 'tales.json')).json();
  if (!nativeShelf) nativeShelf = await fetch('./native/shelf.json').then((r) => (r.ok ? r.json() : { tales: [] })).catch(() => ({ tales: [] }));
  const grid = $('books');
  grid.innerHTML = '';
  shelfData.tales.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'book' + (t.ready ? '' : ' off');
    b.style.setProperty('--cloth', t.cloth);
    b.style.setProperty('--cloth-dark', t.cloth_dark);
    b.style.setProperty('--tilt', `${[-2.2, 1.6, -1.2, 2.4, -1.8, 1.2, 1.9, -2.6][i % 8]}deg`);
    b.dataset.tale = t.id;
    const board = document.createElement('div');
    board.className = 'board';
    if (t.art_img) board.style.backgroundImage = `url(${DATA + t.art_img})`;
    if (t.title_img) {
      const ti = document.createElement('img');
      ti.className = 'title';
      ti.src = DATA + t.title_img;
      ti.alt = t.name;
      const [cx, cy, w] = t.title_rect;
      ti.style.left = (cx - w / 2) * 100 + '%';
      ti.style.width = w * 100 + '%';
      ti.style.top = cy * 100 + '%';
      board.appendChild(ti);
    }
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = t.name;
    b.append(board, name);
    if (t.ready) b.addEventListener('click', () => { audio.unlock(); openTale(t.id, { taps: TAPS }); });
    grid.appendChild(b);
  });
  nativeShelf.tales.forEach((t, j) => {
    const b = document.createElement('button');
    b.className = 'book native';
    b.style.setProperty('--cloth', t.cloth);
    b.style.setProperty('--cloth-dark', t.cloth_dark);
    b.style.setProperty('--tilt', `${[1.4, -2.0, 2.2, -1.4, 1.8, -2.4, 1.1, -1.7][j % 8]}deg`);
    b.dataset.tale = t.id;
    const board = document.createElement('div');
    board.className = 'board';
    board.style.backgroundImage = `url(./${t.art_img})`;
    const ti = document.createElement('div');
    ti.className = 'ntitle';
    ti.textContent = t.name;
    board.appendChild(ti);
    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = t.name;
    b.append(board, name);
    b.addEventListener('click', () => openNative(t));
    grid.appendChild(b);
  });
  window.__app.shelf = [...shelfData.tales.map((t) => [t.id, t.ready]), ...nativeShelf.tales.map((t) => [t.id, true])];
}

// ------------------------------------------------------------------ native tale (an iframe over the shelf)
// The shelf tap is the one gesture of the film: it resumes the player's AudioContext (iOS), which the native page
// plays on (native/lib/director.js &embed), so the tale starts straight away, like an exported one.
function openNative(t) {
  audio.unlock();
  window.__nativeAudioCtx = audio.ctx;
  $('shelf').classList.remove('on');
  document.body.classList.remove('shelf-on');
  window.__app.state = 'native';
  const f = document.createElement('iframe');
  f.id = 'native';
  f.title = t.name;
  f.allow = 'autoplay; fullscreen';
  f.src = `./native/index.html?tale=${encodeURIComponent(t.id)}&embed`;
  document.body.appendChild(f);
}
window.__closeNative = () => {
  const f = $('native');
  if (f) { try { f.contentWindow.__tale?.stop?.(); } catch (e) { /* page gone */ } f.remove(); }
  showShelf();
};

// ------------------------------------------------------------------ tale
let current = null;
async function openTale(id, opt) {
  $('shelf').classList.remove('on');
  document.body.classList.remove('shelf-on');
  $('load').classList.add('on');
  window.__app.state = 'tale';
  if (current) { current.dispose(); current = null; }
  try {
    current = await playTale(app, id, opt);
  } catch (e) {
    errors.push(String(e && e.stack || e));
    console.error(e);
  }
  $('load').classList.remove('on');
}
function backToShelf() {
  if (current) { current.dispose(); current = null; }
  audio.clear();
  if (Q.has('tale')) history.replaceState(null, '', location.pathname);
  showShelf();
}
$('back').addEventListener('click', (e) => { e.stopPropagation(); backToShelf(); });
$('again').addEventListener('click', (e) => { e.stopPropagation(); const t = window.__pilot && window.__pilot.tale; audio.unlock(); openTale(t, { taps: TAPS }); });
$('other').addEventListener('click', (e) => { e.stopPropagation(); backToShelf(); });
$('subs').addEventListener('click', (e) => {
  e.stopPropagation();
  const off = $('cap').classList.toggle('off');
  $('subs').textContent = off ? '자막 꺼짐' : '자막 켜짐';
});
document.addEventListener('pointerdown', () => audio.unlock(), { capture: true });

if (Q.get('tale')) openTale(Q.get('tale'), { beat: Q.get('beat') || '', auto: Q.has('auto') && Q.get('auto') !== '0', taps: TAPS });
else showShelf();
