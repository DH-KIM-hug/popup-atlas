#!/usr/bin/env python3
"""shoot.py - review stills of a native tale, through the real lens and light.

    build/native_venv/bin/python tools/native/shoot.py <tale> [--size 1600x900] [--ss 1] [--out DIR] [--bare]
                                                       [--query 'test'] [--plan plan.json] [NAME@SECONDS ...]

Serves threejs/public on a free port of its own, opens native/index.html?tale=<tale>&capture in Chrome (headless, GPU)
and runs each step on the page's fixed clock (window.__tale, lib/director.js), then saves <out>/<NAME>.png:

    NAME@12.5            the film at 12.5 s (restart, step there: the same picture every time), captions included
    plan.json            [{ "name": "...", "t": 12.5 } | { "name": "...", "still": { lion, mouse, cam, sets } }
                          | { "name": "...", "js": "expression" }, ...]   (still: the tale's __tale.still(spec))
    --query test         the tale's test card (?test): one step named by --name (default "test")

--bare hides the caption and the chip buttons. Prints one JSON line per step (the page's answer, the clipping check
of the cast when the tale exposes __tale.clips) and every console error. Exits non-zero on a page error.
Python Playwright with the system Chrome (channel "chrome") is all it needs: build/native_venv has it.
"""
import argparse, asyncio, functools, http.server, json, os, sys, threading

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
PUBLIC = os.path.join(REPO, 'threejs', 'public')


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256   # the default backlog of 5 reset connections when many pages load at once (parallel builds)
    daemon_threads = True


def serve(root=PUBLIC):
    srv = Server(('127.0.0.1', 0), functools.partial(Quiet, directory=root))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, srv.server_address[1]


async def open_tale(p, port, tale, size, ss=1, query='', errors=None, quiet=False):
    """-> (browser, page) with the tale built and window.__tale.ready."""
    from playwright.async_api import TimeoutError as PWTimeout
    args = ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-webgpu', '--autoplay-policy=no-user-gesture-required']
    try: b = await p.chromium.launch(channel='chrome', headless=True, args=args)
    except Exception: b = await p.chromium.launch(headless=True, args=args)
    pg = await b.new_page(viewport={'width': size[0], 'height': size[1]})
    def on_console(m):
        if m.type == 'error' or (m.type == 'warning' and 'papercraft' in m.text and 'runs off its box' not in m.text):
            if errors is not None and m.type == 'error': errors.append(m.text)
            if not quiet: print(f'[{m.type}] {m.text[:700]}', file=sys.stderr)
    pg.on('console', on_console)
    pg.on('pageerror', lambda e: (errors.append(str(e)) if errors is not None else None, print('[pageerror]', str(e)[:1500], file=sys.stderr)))
    q = f'tale={tale}&capture&size={size[0]}x{size[1]}' + (f'&ss={ss}' if ss > 1 else '') + (('&' + query) if query else '')
    await pg.goto(f'http://127.0.0.1:{port}/native/index.html?{q}')
    try:
        await pg.wait_for_function('window.__tale && window.__tale.ready', timeout=180000)
    except PWTimeout:
        print('shoot: the page never became ready (see the errors above)', file=sys.stderr); await b.close(); sys.exit(2)
    return b, pg


async def run(a):
    from playwright.async_api import async_playwright
    size = tuple(int(v) for v in a.size.lower().split('x'))
    steps = []
    if a.plan: steps += json.load(open(a.plan, encoding='utf-8'))
    for s in a.steps:
        name, _, t = s.partition('@'); steps.append({'name': name, 't': float(t)})
    if not steps: steps = [{'name': a.name, 'js': 'window.__papercraft.step(1.2, 60)'}]
    os.makedirs(a.out, exist_ok=True)
    srv, port = serve(); errors = []
    async with async_playwright() as p:
        b, pg = await open_tale(p, port, a.tale, size, a.ss, a.query, errors)
        info = await pg.evaluate('({ buildMs: window.__papercraft.buildMs, pieces: window.__papercraft.pieces, cards: window.__tale.cardCount ? window.__tale.cardCount() : null, duration: window.__tale.timeline.duration, frame: window.__papercraft.frame })')
        print(json.dumps({'ready': info}, ensure_ascii=False))
        if a.bare: await pg.evaluate("document.body.classList.add('bare')")
        for s in steps:
            if 't' in s: r = await pg.evaluate(f"window.__tale.seek({float(s['t'])})")
            elif 'still' in s: r = await pg.evaluate(f"window.__tale.still({json.dumps(s['still'])})")
            else: r = await pg.evaluate(s['js'])
            out = {'name': s['name'], 'result': r}
            if a.clips: out['clips'] = await pg.evaluate('window.__tale.clips ? window.__tale.clips() : null')
            if a.probe: out['probe'] = await pg.evaluate('window.__tale.probe()')
            path = os.path.join(a.out, s['name'] + '.png')
            await pg.screenshot(path=path)
            print(json.dumps(out, ensure_ascii=False)[:1800])
        await b.close()
    srv.shutdown()
    if errors: print(f'shoot: {len(errors)} page error(s)', file=sys.stderr); sys.exit(1)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('steps', nargs='*')
    ap.add_argument('--size', default='1600x900'); ap.add_argument('--ss', type=int, default=1)
    ap.add_argument('--out', default=None); ap.add_argument('--plan'); ap.add_argument('--query', default=''); ap.add_argument('--name', default='test')
    ap.add_argument('--bare', action='store_true'); ap.add_argument('--clips', action='store_true'); ap.add_argument('--probe', action='store_true')
    a = ap.parse_args()
    a.out = a.out or os.path.join(REPO, 'artifacts', 'native', a.tale, 'frames')
    asyncio.run(run(a))
