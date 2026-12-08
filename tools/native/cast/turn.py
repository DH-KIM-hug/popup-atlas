#!/usr/bin/env python3
"""turn.py - turnaround sheets of a tale's cast: one row per figure or pose, the model turned in front of a fixed lens
(front, both three-quarters, profile, back three-quarter, back). Look at EVERY view: a character must read from all
of them, with no card a knife-thin sliver and nothing cutting through anything.

  build/native_venv/bin/python tools/native/cast/turn.py TALE OUT_DIR [--rows FILE.json] [--at X,Z | NAME+DX,DZ] [--t SEC] [row ...]

Writes OUT_DIR/turn_<row>.png and prints the row's clips (checked in the front view).
  --rows   a JSON file of rows (see rows.example.json). Without it: every figure at rest, and once more wearing
           everything it can wear.
           A row: { "who": name, "face": name, "wear": { part: true }, "pose": { rig pose keys }, "y": lift,
                    "t": its own film time (over --t: when the hands are empty, or hold the other thing) }
           or, for several figures in one picture (a hug): { "figs": [{ "who", "x", "z", "yaw", "face", "wear",
           "pose", "y" }, ...], "wide": 1.3 }   (x, z, yaw in the group's own frame; the group turns as one)
  --at     where on the page they stand: stage x,z, or a spot the tale exposes (__tale.spots) plus an offset,
           e.g. HD+3.2,5. Pick clear ground in front of the film's lens position at --t.
  --t      the film time the page is held at (which sets are up, what is in the hands). Default 1.
Run from the repo root, one Playwright tool at a time."""
import argparse, asyncio, json, math, os, sys
sys.dont_write_bytecode = True      # leave no __pycache__ in the cast folder
from _page import open_page, shot, print_clips, note_clips, Image

YAWS = [0, 40, -40, 90, 140, 180]


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('out'); ap.add_argument('names', nargs='*')
    ap.add_argument('--rows'); ap.add_argument('--at', default='0,0'); ap.add_argument('--t', type=float, default=1.0); ap.add_argument('--ss', type=int, default=2)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    from playwright.async_api import async_playwright
    errors = []
    async with async_playwright() as p:
        srv, b, pg = await open_page(p, a.tale, errors, a.ss)
        cast = await pg.evaluate('window.__tale.cast()')
        if a.at[0].isalpha():
            name, off = a.at.split('+'); sp = (await pg.evaluate('window.__tale.spots'))[name]; dx, dz = (float(v) for v in off.split(','))
            at = [sp[0] + dx, sp[1] + dz]
        else: at = [float(v) for v in a.at.split(',')]
        if a.rows: rows = json.load(open(a.rows))
        else:
            rows = {}
            for k, c in cast.items():
                rows[k] = {'who': k, 'face': c['faces'][0], 'wear': {w: False for w in c['wear']}}
                if c['wear']: rows[f'{k}_worn'] = {'who': k, 'face': c['faces'][0], 'wear': {w: True for w in c['wear']}}
        for name in (a.names or list(rows)):
            row = rows[name]; figs = row.get('figs') or [{**row, 'x': 0, 'z': 0, 'yaw': 0}]
            h = max(cast[f['who']]['height'] for f in figs); wide = row.get('wide', 1.0); tiles = []
            for yaw in YAWS:
                c, s = math.cos(math.radians(yaw)), math.sin(math.radians(yaw)); spec = {k: {'visible': False} for k in cast}
                for f in figs:
                    x, z = f.get('x', 0), f.get('z', 0)
                    spec[f['who']] = {'visible': True, 'at': [at[0] + c * x + s * z, at[1] - s * x + c * z], 'y': f.get('y', 0), 'yaw': yaw + f.get('yaw', 0),
                                      'face': f.get('face', cast[f['who']]['faces'][0]), 'open': f.get('open', False), 'wear': f.get('wear', {}), 'pose': f.get('pose', {})}
                still = {'t': row.get('t', a.t), 'cam': {'at': [at[0], h * 0.52, at[1]], 'yaw': 0, 'pitch': 14, 'dist': (h * 3.3 + 1.2) * wide, 'band': 2.0}, 'cast': spec}
                await pg.evaluate(f'window.__tale.still({json.dumps(still)})')
                if yaw == 0: seen = {}; await note_clips(pg, 0, seen); print(name); print_clips(seen)
                im = await shot(pg); w, hh = im.size; cw = int(hh * 0.62 * wide ** 0.5)
                tiles.append(im.crop(((w - cw) // 2, int(hh * 0.06), (w + cw) // 2, int(hh * 0.94))))
            sheet = Image.new('RGB', (sum(t.width for t in tiles) + 6 * (len(tiles) - 1), tiles[0].height), '#222')
            x = 0
            for t in tiles: sheet.paste(t, (x, 0)); x += t.width + 6
            k = min(1, 4 / (3 * a.ss))
            sheet = sheet.resize((round(sheet.width * k), round(sheet.height * k)), Image.LANCZOS)
            path = os.path.join(a.out, f'turn_{name}.png'); sheet.save(path); print(' ', path, sheet.size)
        print('page errors:', len(errors))
        for e in errors[:5]: print('ERR', e[:400])
        await b.close(); srv.shutdown()

asyncio.run(main())
