#!/usr/bin/env python3
"""sheets.py - contact sheets of a native tale, shot from the running page on its fixed clock.

    build/native_venv/bin/python tools/native/sheets.py <tale> lines        [--scenes R01_nap,R02_walk] [--at 0.5]
    build/native_venv/bin/python tools/native/sheets.py <tale> times 3 12.5 40 ...
    build/native_venv/bin/python tools/native/sheets.py <tale> expressions
    common: [--size 1180x820] [--cols 4] [--cell 560] [--out FILE.jpg] [--pages N]

lines        one frame per kept line (at --at of the line: 0.5 = mid-line), in order, the speaker and the line's text
             under each, the scene's card where a scene begins -> artifacts/native/<tale>/sheet_lines.jpg
times        one frame per time given (seconds on the tale's clock), labelled with the time, the line and the shot
expressions  every expression of the cast through the film's lens and light, labelled: the tale exposes
             window.__tale.expressions() -> [{ label, still }] (see tales/lion_mouse/tale.js)
--pages N    also write the sheet cut into N-row pages next to it (<name>_p1.jpg ...), for reading at full size.
Line and time frames are the page as the reader sees it (caption panel, scene tab, buttons); --bare hides those.
Expression stills are always bare. The text under a frame is the line itself.
"""
import argparse, asyncio, json, os, sys
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shoot import serve, open_tale, REPO  # noqa: E402

FONTS = ['/System/Library/Fonts/AppleSDGothicNeo.ttc', '/System/Library/Fonts/Supplemental/AppleGothic.ttf', '/Library/Fonts/NanumGothic.ttf']


def font(px):
    for f in FONTS:
        if os.path.exists(f):
            try: return ImageFont.truetype(f, px)
            except Exception: pass
    return ImageFont.load_default()


def wrap(draw, text, fnt, width):
    out, line = [], ''
    for ch in text:
        if ch == '\n' or draw.textlength(line + ch, font=fnt) > width:
            out.append(line); line = '' if ch == '\n' else ch
        else: line += ch
    if line: out.append(line)
    return out


def sheet(cells, cols, cell_w, out, pages=0, title=''):
    """cells: [{ img: path, head: str, text: str }] -> a labelled contact sheet."""
    fh, ft = font(max(13, cell_w // 34)), font(max(14, cell_w // 30))
    probe = ImageDraw.Draw(Image.new('RGB', (8, 8)))
    ims = [Image.open(c['img']).convert('RGB') for c in cells]
    ch = round(cell_w * ims[0].height / ims[0].width)
    lines = [wrap(probe, c.get('text', ''), ft, cell_w - 16) for c in cells]
    lh = ft.size + 5
    th = fh.size + 12 + lh * max(1, max(len(x) for x in lines)) + 8
    pad, rows = 10, (len(cells) + cols - 1) // cols
    top = (fh.size + 18) if title else 0
    W, Hh = pad + cols * (cell_w + pad), top + pad + rows * (ch + th + pad)
    S = Image.new('RGB', (W, Hh), '#f3eee2'); d = ImageDraw.Draw(S)
    if title: d.text((pad, 8), title, fill='#3a2c1e', font=fh)
    for i, c in enumerate(cells):
        x, y = pad + (i % cols) * (cell_w + pad), top + pad + (i // cols) * (ch + th + pad)
        S.paste(ims[i].resize((cell_w, ch), Image.LANCZOS), (x, y))
        d.text((x + 4, y + ch + 5), c.get('head', ''), fill='#8a5a2a', font=fh)
        for k, ln in enumerate(lines[i]): d.text((x + 4, y + ch + fh.size + 11 + k * lh), ln, fill='#2a2018', font=ft)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    S.save(out, quality=88)
    if pages:
        per = pages * cols; base, ext = os.path.splitext(out)
        for p in range(0, len(cells), per):
            y0 = top + pad + (p // cols) * (ch + th + pad) - pad // 2
            y1 = min(Hh, y0 + pages * (ch + th + pad) + pad // 2)
            S.crop((0, max(0, y0), W, y1)).save(f'{base}_p{p // per + 1}{ext}', quality=88)
    return out


async def run(a):
    from playwright.async_api import async_playwright
    size = tuple(int(v) for v in a.size.lower().split('x'))
    art = os.path.join(REPO, 'artifacts', 'native', a.tale); tmp = os.path.join(art, 'frames', a.what)
    os.makedirs(tmp, exist_ok=True)
    srv, port = serve(); errors = []
    async with async_playwright() as p:
        b, pg = await open_tale(p, port, a.tale, size, 1, '', errors, quiet=True)
        if a.bare or a.what == 'expressions': await pg.evaluate("document.body.classList.add('bare')")
        tl = await pg.evaluate('window.__tale.timeline')
        cells = []
        names = await pg.evaluate('window.__tale.speakers || {}')
        said = lambda ln: ' / '.join((names.get(g['who'], '') + ': ' if names.get(g['who']) else '') + g['text'] for g in ln['segs'])
        cards = {sc['key']: sc for sc in tl['scenes']}
        if a.what == 'lines':
            want = set(a.scenes.split(',')) if a.scenes else None
            for ln in tl['lines']:
                if want and ln['scene'] not in want: continue
                sc = cards[ln['scene']]; t = ln['t0'] + (ln['t1'] - ln['t0']) * a.at
                await pg.evaluate(f'window.__tale.seek({t})')
                f = os.path.join(tmp, ln['id'].replace(':', '_') + '.png'); await pg.screenshot(path=f)
                cells.append({'img': f, 'head': (f"[{sc['card']}]  " if sc['lines'][0] == ln['id'] else '') + f"{ln['id']}  {t:.1f}s", 'text': said(ln)})
            out = a.out or os.path.join(art, 'sheet_lines.jpg')
        elif a.what == 'times':
            shots = await pg.evaluate('window.__tale.shots ? window.__tale.shots() : []')
            for t in [float(v) for v in a.args]:
                await pg.evaluate(f'window.__tale.seek({t})')
                f = os.path.join(tmp, f't{t:07.2f}.png'); await pg.screenshot(path=f)
                ln = next((l for l in tl['lines'] if l['t0'] - 0.01 <= t <= l['t1'] + 0.01), None)
                shot = next((sh['name'] for sh in reversed(shots) if sh['t'] <= t), '')
                cells.append({'img': f, 'head': f"{t:.2f}s  {ln['id'] if ln else ''}  shot: {shot}", 'text': said(ln) if ln else ''})
            out = a.out or os.path.join(art, 'sheet_times.jpg')
        else:
            plan = await pg.evaluate('window.__tale.expressions()')
            for i, e in enumerate(plan):
                await pg.evaluate(f"window.__tale.still({json.dumps(e['still'])})")
                f = os.path.join(tmp, f'e{i:02d}.png'); await pg.screenshot(path=f)
                cells.append({'img': f, 'head': e['label'], 'text': e.get('note', '')})
            await pg.evaluate('window.__tale.still(null)')
            out = a.out or os.path.join(art, 'expressions.jpg')
        await b.close()
    srv.shutdown()
    print(sheet(cells, a.cols, a.cell, out, a.pages, a.title or f'{a.tale} / {a.what} / {size[0]}x{size[1]}'), len(cells), 'frames')
    if errors: print(f'sheets: {len(errors)} page error(s): {errors[:3]}', file=sys.stderr); sys.exit(1)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('what', choices=['lines', 'times', 'expressions']); ap.add_argument('args', nargs='*')
    ap.add_argument('--size', default='1180x820'); ap.add_argument('--cols', type=int, default=4); ap.add_argument('--cell', type=int, default=560)
    ap.add_argument('--scenes', default=''); ap.add_argument('--at', type=float, default=0.5); ap.add_argument('--out'); ap.add_argument('--pages', type=int, default=0); ap.add_argument('--title', default=''); ap.add_argument('--bare', action='store_true')
    asyncio.run(run(ap.parse_args()))
