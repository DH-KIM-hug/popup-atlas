#!/usr/bin/env python3
"""tt_capture.py - what 톡톡 동화극장 plays while it reads a tale aloud: every sound call and every voice clip, with times.

    build/native_venv/bin/python tools/native/tt_capture.py <tale> [--src ~/projects/2026/patjuk-game] [--out FILE]
                                                             [--limit SECONDS] [--mix a,b]

Serves the 톡톡 repo read-only on a free local port (this process only), opens tales/<tale>/index.html?read=1 in headless
Chrome (sound muted, real time), wraps the page's AudioFX calls and its voice elements BEFORE the tale's code runs,
presses 읽어 주기 and waits for the reading to finish (window.__READ.done). Writes the trace to
artifacts/native/<tale>/tt_trace.json:

    { tale, captured, seconds, read: {lines, said, missing, unknown, timeouts},
      events: [ { t, k: 'fx', fn, a: [args], id, ret, depth }      an AudioFX call (sfx, bgm, ambient, music, animal ...)
                { t, k: 'h', of: id, m: 'stop'|'dip'|'setVol', a }  a method of the handle call `id` returned (same: the id of
                                                                     the handle a call returned again, a re-called bgm)
                { t, k: 'media', e: 'play'|'playing'|'ended'|'pause', src, ct, dur } ] }   a voice clip

Nothing is written to the 톡톡 repo and nothing is recorded: tools/native/tt_sound.py turns the trace into a tale's
sound.json. The reading runs in real time (a tale takes its own length, 4 to 9 minutes).
"""
import argparse, asyncio, datetime, functools, http.server, json, os, sys, threading

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

HOOK = r"""
(() => {
  if (window.__TT) return;
  const L = window.__TT = { t0: performance.now(), ev: [], n: 0, depth: 0 };
  const now = () => Math.round(performance.now() - L.t0) / 1000;
  const log = (o) => { o.t = now(); L.ev.push(o); return o; };
  const safe = (v, d = 0) => {
    if (v == null || typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') return v;
    if (typeof v === 'function') return '[fn]';
    if (d > 3) return '[deep]';
    if (Array.isArray(v)) return v.slice(0, 40).map((x) => safe(x, d + 1));
    if (typeof v === 'object') { if (v instanceof Node) return '[node]'; const o = {}; let k = 0; for (const key in v) { if (k++ > 30) break; try { o[key] = safe(v[key], d + 1); } catch (e) { o[key] = '[err]'; } } return o; }
    return String(v);
  };
  // blob urls back to where they were fetched from (clips fetched ahead are played from blobs)
  const blobFrom = new WeakMap(), urlFrom = new Map();
  const rb = Response.prototype.blob;
  Response.prototype.blob = function () { const u = this.url; return rb.apply(this, arguments).then((b) => { try { blobFrom.set(b, u); } catch (e) {} return b; }); };
  const co = URL.createObjectURL;
  URL.createObjectURL = function (b) { const u = co.apply(this, arguments); try { if (blobFrom.has(b)) urlFrom.set(u, blobFrom.get(b)); } catch (e) {} return u; };
  const real = (u) => urlFrom.get(u) || u;
  // voice: the page's media elements
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    const el = this;
    if (!el.__tt) { el.__tt = true;
      for (const e of ['playing', 'ended', 'pause']) el.addEventListener(e, () => { const s = real(el.currentSrc || el.src || ''); if (s.startsWith('data:')) return; log({ k: 'media', e, src: s, ct: +el.currentTime.toFixed(3), dur: isFinite(el.duration) ? +el.duration.toFixed(3) : null }); });
    }
    const s = real(el.currentSrc || el.src || '');
    if (!s.startsWith('data:')) log({ k: 'media', e: 'play', src: s });
    return play.apply(this, arguments);
  };
  // every AudioFX call, as soon as audio.js has made it
  const QUIET = new Set(['narInfo', 'bgmNow', 'ready', 'now', 'ctx', 'unlock', 'resume', 'isMuted', 'muted', 'loaded', 'has']);
  const wrap = () => {
    let A; try { A = AudioFX; } catch (e) { return false; }
    if (!A) return false; if (A.__tt) return true;
    try { Object.defineProperty(A, '__tt', { value: true, enumerable: false }); } catch (e) { return true; }
    for (const k of Object.keys(A)) {
      const f = A[k]; if (typeof f !== 'function') continue;
      A[k] = function (...a) {
        const id = ++L.n, d = L.depth++; let r, err = null;
        const t = now();
        try { r = f.apply(this, a); } catch (e) { err = String(e).slice(0, 120); throw e; }
        finally {
          L.depth--;
          if (!QUIET.has(k)) {
            const o = { k: 'fx', fn: k, a: safe(a), id, depth: d, ret: r === true ? true : r === false ? false : r == null ? null : typeof r };
            if (err) o.err = err; o.t = t; L.ev.push(o);
            // a handle (bgm, ambient, music): its stop / dip / setVol calls, from the tale or from inside AudioFX, are logged
            // against the call that made it (a re-called bgm of the same name returns the same, already wrapped handle)
            if (r && typeof r === 'object' && typeof r.stop === 'function' && !r.__tt) {
              try {
                Object.defineProperty(r, '__tt', { value: id, enumerable: false });
                for (const m of ['stop', 'dip', 'setVol']) {
                  const f0 = r[m]; if (typeof f0 !== 'function') continue;
                  r[m] = function (...b) { log({ k: 'h', of: id, m, a: safe(b) }); return f0.apply(this, b); };
                }
              } catch (e) {}
            }
            if (r && typeof r === 'object' && r.__tt && r.__tt !== id) o.same = r.__tt;
          }
        }
        return r;
      };
    }
    return true;
  };
  if (!wrap()) { const iv = setInterval(() => { if (wrap()) clearInterval(iv); }, 1); document.addEventListener('DOMContentLoaded', wrap); }
})();
"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
    def do_POST(self): self.send_error(405)          # read-only
    do_PUT = do_DELETE = do_PATCH = do_POST


async def run(a):
    from playwright.async_api import async_playwright
    src = os.path.expanduser(a.src)
    class Server(http.server.ThreadingHTTPServer):
        request_queue_size = 512      # 톡톡 preloads ~100 files at once; the default backlog (5) reset most of them,
        daemon_threads = True         # so its read button stayed hidden or the read script failed to load
    srv = Server(('127.0.0.1', 0), functools.partial(Quiet, directory=src))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_address[1]
    errors = []
    async with async_playwright() as p:
        b = await p.chromium.launch(channel='chrome', headless=True, args=['--autoplay-policy=no-user-gesture-required', '--mute-audio'])
        ctx = await b.new_context(viewport={'width': 1180, 'height': 820})
        await ctx.add_init_script(HOOK)
        pg = await ctx.new_page()
        pg.on('pageerror', lambda e: errors.append(str(e)[:300]))
        q = '?read=1' + (f'&mix={a.mix}' if a.mix else '')
        await pg.goto(f'http://127.0.0.1:{port}/tales/{a.tale}/index.html{q}')
        await pg.wait_for_selector('#readBtn', state='visible', timeout=150000)   # several captures at once load slowly
        await pg.wait_for_timeout(3500)                       # the tale's own preloads (a sample not loaded yet does not sound)
        t_click = await pg.evaluate('(() => { const t = Math.round(performance.now() - window.__TT.t0) / 1000; window.__TT.ev.push({ k: "start", t }); return t; })()')
        await pg.click('#readBtn')
        done, t = False, 0
        while t < a.limit:
            await pg.wait_for_timeout(2000); t += 2
            # the end: readPlay's window.__READ.done, or the engine's end screen (a tale that reads with its own scene code,
            # elves_shoemaker, never makes window.__READ)
            st = await pg.evaluate('''(() => { const r = window.__READ, es = document.querySelector('#endScreen');
              return { done: !!(r && r.done), end: !!(es && !es.hidden), said: r ? r.said : null, lines: r ? r.lines : null }; })()''')
            if t % 60 == 0: print(f'  {a.tale} {t:4d} s', st, flush=True)
            if st['done'] or st['end']: done = True; break
        await pg.wait_for_timeout(4000 if done else 0)        # the closing music and the last stops
        out = await pg.evaluate('''(() => { const r = window.__READ || {}; return { events: window.__TT.ev, seconds: Math.round(performance.now() - window.__TT.t0) / 1000,
          read: { done: !!r.done, lines: r.lines, said: r.said, scenes: r.scenes, missing: r.missing, unknown: r.unknown, timeouts: r.timeouts, chosen: r.chosen } }; })()''')
        await b.close()
    srv.shutdown()
    out['read']['done'] = out['read']['done'] or done
    out = {'tale': a.tale, 'captured': datetime.datetime.now().isoformat(timespec='seconds'), 'clicked': t_click, **out, 'pageErrors': errors[:10]}
    path = a.out or os.path.join(REPO, 'artifacts', 'native', a.tale, 'tt_trace.json')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    json.dump(out, open(path, 'w', encoding='utf-8'), ensure_ascii=False)
    fx = [e for e in out['events'] if e['k'] == 'fx']
    print(json.dumps({'tale': a.tale, 'done': out['read']['done'], 'seconds': out['seconds'], 'said': out['read'].get('said'), 'lines': out['read'].get('lines'),
                      'fx': len(fx), 'media': sum(1 for e in out['events'] if e['k'] == 'media' and e['e'] == 'playing'),
                      'unknown': (out['read'].get('unknown') or [])[:8], 'timeouts': (out['read'].get('timeouts') or [])[:5], 'pageErrors': errors[:3], 'out': path}, ensure_ascii=False))
    return 0 if out['read']['done'] else 1


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('--src', default='~/projects/2026/patjuk-game'); ap.add_argument('--out', default='')
    ap.add_argument('--limit', type=int, default=1200); ap.add_argument('--mix', default='')
    sys.exit(asyncio.run(run(ap.parse_args())))
