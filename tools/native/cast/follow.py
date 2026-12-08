#!/usr/bin/env python3
"""follow.py - motion tiles of ONE figure in the film, through a lens that goes with it (the film's own lens is often
too far to judge a walk: are the feet planted, does the body face the way it goes, do the arms swing?).

  build/native_venv/bin/python tools/native/cast/follow.py TALE OUT.jpg WHO T0 T1 [--fps 8] [--cols 8] [--side 90] [--dist 1] [--pitch 12] [--fix]

--side: the lens's yaw from the figure's heading (90 = from its side, 0 = from in front, 180 = from behind);
--fix: keep the lens's yaw fixed in the world (from the first frame) instead of turning with the figure;
--dist: x the default distance. Prints where the figure was (first, middle, last frame) and the cast's clips met.
Uses __tale.still({ t, cam }) per frame: cheap at any time of the film."""
import argparse, asyncio, json, os, sys
sys.dont_write_bytecode = True      # leave no __pycache__ in the cast folder
from _page import open_page, shot, label, grid, note_clips, print_clips, Image


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('out'); ap.add_argument('who'); ap.add_argument('t0', type=float); ap.add_argument('t1', type=float)
    ap.add_argument('--fps', type=float, default=8); ap.add_argument('--cols', type=int, default=8); ap.add_argument('--side', type=float, default=90)
    ap.add_argument('--dist', type=float, default=1); ap.add_argument('--pitch', type=float, default=12); ap.add_argument('--fix', action='store_true'); ap.add_argument('--h', type=int, default=330)
    a = ap.parse_args()
    from playwright.async_api import async_playwright
    errors, seen, tiles, track, yaw0 = [], {}, [], [], None
    async with async_playwright() as p:
        srv, b, pg = await open_page(p, a.tale, errors)
        h = (await pg.evaluate('window.__tale.cast()'))[a.who]['height']
        for i in range(int(round((a.t1 - a.t0) * a.fps)) + 1):
            t = a.t0 + i / a.fps
            await pg.evaluate(f'window.__tale.still({json.dumps({"t": t})})')
            w = await pg.evaluate(f'window.__tale.where("{a.who}")')
            if yaw0 is None or not a.fix: yaw0 = w['yaw']
            cam = {'at': [w['at'][0], w['y'] + h * 0.5, w['at'][1]], 'yaw': yaw0 + a.side, 'pitch': a.pitch, 'dist': (h * 3.0 + 1.6) * a.dist, 'band': 3.0}
            await pg.evaluate(f'window.__tale.still({json.dumps({"t": t, "cam": cam})})')
            await note_clips(pg, t, seen)
            track.append((round(t, 2), round(w['at'][0], 2), round(w['at'][1], 2), round(w['yaw'], 1)))
            im = await shot(pg); W, Hh = im.size; cw = int(Hh * 0.66)
            im = im.crop(((W - cw) // 2, int(Hh * 0.08), (W + cw) // 2, int(Hh * 0.96)))
            tiles.append(label(im.resize((im.width * a.h // im.height, a.h), Image.LANCZOS), f'{t:.2f}'))
        await b.close(); srv.shutdown()
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    sh = grid(tiles, a.cols); sh.save(a.out, quality=88); print(a.out, sh.size)
    print('t, x, z, yaw:', track[0], track[len(track) // 2], track[-1])
    print_clips(seen)
    print('page errors:', len(errors))
    for e in errors[:5]: print('ERR', e[:300])

asyncio.run(main())
