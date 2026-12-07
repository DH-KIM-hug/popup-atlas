// Straight-through play check (the player's default, docs/THREEJS.md): opens the shelf, taps a tale's book once,
// never taps again, and waits for the end.
//   node tools/threejs/check_straight.mjs <base url> <tale> <outdir>
// Passes when the tale reaches its end with no tap from the user, no ring ever shows, every spoken line except the
// tap prompts (threejs/src/straight.js) starts on time, no tap prompt is spoken, and no caption shows a tap prompt.
// `musicHeld` counts the prompt slots where the music was kept from ducking (it should equal `prompts`).
// Writes <outdir>/<tale>.json and a screenshot 1.3 s into each tap prompt's old slot (<tale>_p<n>.jpg).
import { webkit } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const [base, tale, out] = process.argv.slice(2);
const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, '../../threejs/src/straight.js'), 'utf8');
const MUTE = JSON.parse(src.match(/TAP_LINES = (\{[\s\S]*?\});/)[1])[tale] || [];
fs.mkdirSync(out, { recursive: true });

const b = await webkit.launch();
const page = await (await b.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
await page.goto(base, { waitUntil: 'load' });
await page.waitForSelector(`[data-tale="${tale}"]`, { timeout: 60000 });
await page.click(`[data-tale="${tale}"]`); // the only tap: the book on the shelf
await page.waitForFunction(() => window.__pilot && (window.__pilot.ready || window.__pilot.errors.length), null, { timeout: 120000 });
const idx = await (await fetch(new URL(`data/tales/${tale}/index.json`, base))).json();
const len = await page.evaluate(() => window.__pilot.timeline.tEnd);
const shots = idx.lines.filter(([id]) => MUTE.includes(id)).map(([id, t]) => ({ id, t: t + 1.3 }));
const seen = [];
let ringShown = 0, ok = false;
const t0 = Date.now();
while (Date.now() - t0 < (len * 1.5 + 120) * 1000) {
  const s = await page.evaluate(() => {
    const p = window.__pilot, cap = document.getElementById('cap');
    return { t: p.t, state: p.state, ring: getComputedStyle(document.getElementById('ring')).display,
      cap: cap.classList.contains('on') ? cap.textContent : '' };
  });
  if (s.ring !== 'none') ringShown++;
  while (shots.length && s.t >= shots[0].t) {
    const sh = shots.shift();
    await page.screenshot({ path: `${out}/${tale}_p${seen.length}.jpg`, type: 'jpeg', quality: 70 });
    seen.push({ line: sh.id, t: +s.t.toFixed(2), caption: s.cap });
  }
  if (s.state === 'done') { ok = true; break; }
  await page.waitForTimeout(250);
}
const r = await page.evaluate(() => {
  const p = window.__pilot;
  return { state: p.state, t: p.t, tEnd: p.timeline.tEnd, lineCheck: p.lineCheck, tapped: p.tapped, lines: p.lines, errors: p.errors, stalls: p.stalls, duckHolds: p.duckHolds || [] };
});
const spoken = new Set(r.lines.map((l) => l[3])); // clip paths that started
const clipsOf = (id) => (idx.line_clips || {})[id] || [];
const res = {
  tale, reachedEnd: ok, t: +r.t.toFixed(2), tEnd: +r.tEnd.toFixed(2),
  userTaps: r.tapped.filter((x) => x[2] === 'tap' || x[2] === 'press').length, waitsAuto: r.tapped.length,
  musicHeld: r.duckHolds.length, prompts: MUTE.length, ringShown, promptsSpoken: MUTE.filter((id) => clipsOf(id).some((c) => spoken.has(c))),
  promptCaptions: seen.filter((s) => s.caption).map((s) => s.line + ': ' + s.caption),
  lineCheck: r.lineCheck, stalls: r.stalls, errors: [...r.errors, ...errors], shots: seen,
};
res.pass = ok && res.userTaps === 0 && ringShown === 0 && !res.promptsSpoken.length && !res.promptCaptions.length
  && res.musicHeld === MUTE.length && r.lineCheck && r.lineCheck.missing.length === 0 && r.lineCheck.noBuffer.length === 0 && !res.errors.length;
fs.writeFileSync(`${out}/${tale}.json`, JSON.stringify(res, null, 1));
console.log(JSON.stringify({ ...res, shots: seen.length }));
await b.close();
process.exit(res.pass ? 0 : 1);
