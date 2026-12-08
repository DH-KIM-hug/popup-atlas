#!/usr/bin/env python3
"""covers.py - book covers for the native tales on the player's shelf, shot from each tale through its own lens.

    build/native_venv/bin/python tools/native/covers.py [TALE[@SECONDS] ...]

For each tale (default: every threejs/public/native/tales/<id>/ with a tale.js) opens native/index.html?tale=<id>&capture
(shoot.py's server and page), hides the page's chrome, seeks to SECONDS (default: the middle of the first scene,
from window.__tale.timeline) and saves the frame, cropped to the shelf board's shape (1217:1293) and 600 px wide, as
threejs/public/native/tales/<id>/cover.webp. Then writes threejs/public/native/shelf.json, which threejs/src/app.js
appends to the shelf after the exported tales:

    { "tales": [ { "id", "name" (script.json title), "cloth", "cloth_dark" (from the cover's colours), "art_img",
                   "t" (the cover's time), "bytes" (voice + code of the tale) } ] }

A tale whose page fails to open is left out of shelf.json and reported. Reads only; writes cover.webp and shelf.json.
"""
import asyncio, colorsys, io, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shoot import serve, open_tale, PUBLIC

TALES = os.path.join(PUBLIC, 'native', 'tales')
BOARD = 1217 / 1293


def cloth_of(img):
    """A book cloth colour from the cover: its mean hue, deepened and kept saturated."""
    small = img.resize((32, 32)).convert('RGB')
    px = list(small.get_flattened_data()) if hasattr(small, "get_flattened_data") else list(small.getdata())
    r, g, b = (sum(p[i] for p in px) / len(px) / 255 for i in range(3))
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    hexc = lambda rgb: '#%02x%02x%02x' % tuple(round(c * 255) for c in rgb)
    return hexc(colorsys.hsv_to_rgb(h, max(0.42, min(0.7, s * 1.4)), 0.5)), hexc(colorsys.hsv_to_rgb(h, max(0.42, min(0.7, s * 1.4)), 0.34))


def tale_bytes(tid):
    root = os.path.join(TALES, tid)
    return sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(root) for f in fs if f != 'cover.webp')


async def main():
    from PIL import Image
    from playwright.async_api import async_playwright
    want = sys.argv[1:] or sorted(d for d in os.listdir(TALES) if os.path.isfile(os.path.join(TALES, d, 'tale.js')))
    shelf_path = os.path.join(PUBLIC, 'native', 'shelf.json')
    old = {t['id']: t for t in json.load(open(shelf_path, encoding='utf-8'))['tales']} if os.path.exists(shelf_path) else {}
    srv, port = serve()
    done, failed = dict(old), []
    async with async_playwright() as p:
        for spec in want:
            tid, _, at = spec.partition('@')
            errors = []
            try:
                b, pg = await asyncio.wait_for(open_tale(p, port, tid, (1180, 820), ss=2, errors=errors, quiet=True), 240)
            except (Exception, SystemExit) as e:
                failed.append((tid, f'page did not open: {e}')); continue
            try:
                tl = await pg.evaluate('window.__tale.timeline')
                s0 = tl['scenes'][0]
                t = float(at) if at else s0['tFirst'] + 0.55 * (s0['tOut'] - s0['tFirst'])
                await pg.evaluate("document.body.classList.add('bare')")
                await pg.evaluate(f'window.__tale.seek({t})')
                png = await pg.locator('canvas').first.screenshot()
                img = Image.open(io.BytesIO(png)).convert('RGB')
                w, h = img.size
                cw = min(w, round(h * BOARD)); x0 = (w - cw) // 2
                cover = img.crop((x0, 0, x0 + cw, h)).resize((600, round(600 / BOARD)), Image.LANCZOS)
                cover.save(os.path.join(TALES, tid, 'cover.webp'), 'WEBP', quality=82, method=6)
                cloth, dark = cloth_of(cover)
                title = json.load(open(os.path.join(TALES, tid, 'script.json'), encoding='utf-8'))['title']
                done[tid] = {'id': tid, 'name': title, 'cloth': cloth, 'cloth_dark': dark, 'art_img': f'native/tales/{tid}/cover.webp',
                             't': round(t, 2), 'bytes': tale_bytes(tid)}
                print(json.dumps({'tale': tid, 't': round(t, 2), 'errors': errors[:3]}, ensure_ascii=False))
                if errors: failed.append((tid, f'{len(errors)} page errors'))
            except Exception as e:
                failed.append((tid, str(e)[:300]))
            await b.close()
    srv.shutdown()
    ok = [t for t in done.values() if os.path.isfile(os.path.join(TALES, t['id'], 'cover.webp'))]
    ok.sort(key=lambda t: t['name'])
    json.dump({'tales': ok}, open(shelf_path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'shelf.json: {len(ok)} native tales')
    for tid, why in failed: print('FAILED', tid, why)

asyncio.run(main())
