#!/usr/bin/env node
// play_ipad.mjs - a native tale played for real in Playwright WebKit at an iPad viewport, start to end.
//
//     node tools/native/play_ipad.mjs <tale> [--size 1180x820] [--dpr 2] [--from SECONDS] [--shots]
//
// Serves threejs/public on a free local port (this process only), opens native/index.html?tale=<tale>&hud in WebKit
// (the repo-root node Playwright has it; the Python one does not), taps the start card (the one tap of the film: it
// also unlocks sound), waits for the tale to finish and reports, to artifacts/native/<tale>/play_ipad.json:
//
//   pageErrors   uncaught errors and console errors (must be none)
//   fps          from the live loop (lib/director.js: ms between rendered frames): median, 5th percentile, worst frame
//   clock        'audio' when WebKit let the AudioContext run (the film follows the audio clock), else 'wall'
//   lines        every seg started once, in order; the worst distance from its scheduled time on the film's clock
//   wall         seconds the film took against its length (a film that falls behind its clock shows here)
//
// --shots also saves five stills of the live page (with captions) to artifacts/native/<tale>/frames/ipad_*.png.
// Exit 1 on a page error, a missing or late line, or a film that never finishes. Nothing here is specific to one tale.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(HERE, '..', '..'), PUBLIC = path.join(REPO, 'threejs', 'public');
const { webkit } = createRequire(path.join(REPO, 'package.json'))('playwright');
const argv = process.argv.slice(2), tale = argv.find((a) => !a.startsWith('--')) || 'lion_mouse';
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const [W, Hh] = opt('size', '1180x820').split('x').map(Number), DPR = Number(opt('dpr', 2)), FROM = Number(opt('from', 0)), SHOTS = argv.includes('--shots');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.css': 'text/css', '.txt': 'text/plain' };

const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname), file = path.join(PUBLIC, rel);
  if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  const data = fs.readFileSync(file), range = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  const head = { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' };
  if (range) { const a = Number(range[1]), b = range[2] ? Number(range[2]) : data.length - 1; res.writeHead(206, { ...head, 'Content-Range': `bytes ${a}-${b}/${data.length}`, 'Content-Length': b - a + 1 }); res.end(data.subarray(a, b + 1)); }
  else { res.writeHead(200, { ...head, 'Content-Length': data.length }); res.end(data); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const port = server.address().port, errors = [];
const browser = await webkit.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: W, height: Hh }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true,
  userAgent: 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
const page = await ctx.newPage();
page.on('pageerror', (e) => errors.push('pageerror: ' + (e.stack || e.message || e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
const out = path.join(REPO, 'artifacts', 'native', tale); fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
let rep = { tale, viewport: `${W}x${Hh} @${DPR}x`, engine: 'Playwright WebKit ' + browser.version(), ok: false };
try {
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${port}/native/index.html?tale=${tale}&hud` + (FROM ? `&t=${FROM}` : ''));
  await page.waitForFunction('window.__tale && window.__tale.ready', null, { timeout: 240000 });
  const info = await page.evaluate(() => ({ duration: window.__tale.timeline.duration, buildMs: window.__papercraft.buildMs, canvas: [window.__papercraft.post ? document.querySelector('canvas').width : 0, document.querySelector('canvas').height],
    segs: window.__tale.timeline.lines.flatMap((L) => L.segs.map((g, k) => ({ id: L.id, k, t0: g.t0 }))), clips: Object.keys(window.__tale.audio.decoded).length, undecoded: Object.entries(window.__tale.audio.decoded).filter(([, v]) => v === false).map(([k]) => k) }));
  rep = { ...rep, loadS: +((Date.now() - t0) / 1000).toFixed(1), buildMs: Math.round(info.buildMs), canvas: info.canvas, duration: info.duration, clips: info.clips, undecoded: info.undecoded };
  const w0 = Date.now();
  await page.tap('#start');
  if (SHOTS) for (const [i, t] of [8, 44, 70, 92, 128].filter((t) => t > FROM).entries()) {
    await page.waitForFunction(`window.__tale.time >= ${t}`, null, { timeout: (t - FROM + 60) * 1000 });
    await page.screenshot({ path: path.join(out, 'frames', `ipad_${i}_${t}s.png`) });
  }
  await page.waitForFunction('window.__tale.finished', null, { timeout: (info.duration - FROM + 90) * 1000 });
  const wall = (Date.now() - w0) / 1000;
  const live = await page.evaluate(() => ({ mode: window.__tale.mode, fps: window.__tale.fps(), state: window.__tale.audio.state, ended: window.__tale.audio.ended.length,
    log: window.__tale.log.map((e) => ({ id: e.id, k: e.k, t0: e.t0, at: e.at, audio: e.audio })) }));
  const want = info.segs.filter((g) => g.t0 >= FROM).map((g) => g.id + '#' + g.k), got = live.log.filter((e) => e.t0 >= FROM).map((e) => e.id + '#' + e.k);
  const errs = live.log.filter((e) => e.t0 >= FROM).map((e) => Math.abs((e.audio ?? e.at) - e.t0));
  rep = { ...rep, clock: live.mode, audioState: live.state, fps: live.fps, voiceClipsEnded: live.ended,
    lines: { segs: want.length, started: got.length, inOrder: JSON.stringify(want) === JSON.stringify(got), worstStartErrorMs: +(1000 * Math.max(0, ...errs)).toFixed(1) },
    wall: { filmS: +(info.duration - FROM).toFixed(1), tookS: +wall.toFixed(1) }, pageErrors: errors };
  rep.ok = !errors.length && rep.lines.inOrder && rep.lines.worstStartErrorMs <= 50 && !info.undecoded.length;
} catch (e) { rep.error = String(e.message || e); rep.pageErrors = errors; }
await browser.close(); server.close();
fs.writeFileSync(path.join(out, 'play_ipad.json'), JSON.stringify(rep, null, 1));
console.log(JSON.stringify(rep));
console.log((rep.ok ? 'PASS' : 'FAIL') + '  -> ' + path.join(out, 'play_ipad.json'));
process.exit(rep.ok ? 0 : 1);
