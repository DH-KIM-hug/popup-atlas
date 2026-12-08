#!/usr/bin/env python3
"""film.py - motion tiles through the film's own lens, several windows in one run, and the cast's clips met on the way.

  build/native_venv/bin/python tools/native/cast/film.py TALE OUT_DIR name:t0:t1 [name:t0:t1 ...] [--fps 3] [--cols 6] [--h 260] [--prefix film] [--noimg]

Writes OUT_DIR/<prefix>_<name>.jpg (one tile per frame, its time in the corner) and prints, per window, the pairs of cards
that cut into each other and when ('through' = one passes through the other, 'overlap' = closer than their
thickness). --noimg: no pictures, only the clips (a quick scan of a long stretch: all:0:400 --fps 2).
Run from the repo root, one Playwright tool at a time. Windows are played in order of time (the film is simulated
from 0 to the first window, then stepped on), so late windows cost more."""
import argparse, asyncio, os, sys
sys.dont_write_bytecode = True      # leave no __pycache__ in the cast folder
from _page import open_page, shot, label, grid, note_clips, print_clips, Image


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('out'); ap.add_argument('windows', nargs='+')
    ap.add_argument('--fps', type=float, default=3); ap.add_argument('--cols', type=int, default=6); ap.add_argument('--h', type=int, default=260); ap.add_argument('--noimg', action='store_true'); ap.add_argument('--prefix', default='film')
    a = ap.parse_args()
    wins = sorted([(n, float(t0), float(t1)) for n, t0, t1 in (x.split(':') for x in a.windows)], key=lambda w: w[1])
    os.makedirs(a.out, exist_ok=True)
    from playwright.async_api import async_playwright
    errors = []
    async with async_playwright() as p:
        srv, b, pg = await open_page(p, a.tale, errors)
        cur = None
        for name, t0, t1 in wins:
            seen, tiles = {}, []
            for i in range(int(round((t1 - t0) * a.fps)) + 1):
                t = t0 + i / a.fps
                if cur is None or t < cur: await pg.evaluate(f'window.__tale.seek({t})')
                elif t > cur: await pg.evaluate(f'window.__papercraft.step({t - cur}, 60)')
                cur = t
                await note_clips(pg, t, seen)
                if not a.noimg:
                    im = await shot(pg)
                    tiles.append(label(im.resize((im.width * a.h // im.height, a.h), Image.LANCZOS), f'{t:.2f}'))
            if tiles:
                path = os.path.join(a.out, f'{a.prefix}_{name}.jpg'); sh = grid(tiles, a.cols); sh.save(path, quality=86); print(path, sh.size)
            else: print(name, f'{t0}..{t1}')
            print_clips(seen)
        print('page errors:', len(errors))
        for e in errors[:5]: print('ERR', e[:300])
        await b.close(); srv.shutdown()

asyncio.run(main())
