#!/usr/bin/env python3
"""held.py - a thing in a hand (a basket, a lantern, a bunch of flowers), over a window of the film: how close its lowest
point comes to the ground, and every clip the cast meets while it is carried.

  build/native_venv/bin/python tools/native/cast/held.py TALE NAME T0 T1 [--fps 4]

NAME is the prop's group name in the scene (its builder's group.name). Prints the eight lowest moments (world y, time;
only while the thing is visible) and the clips. A carried thing dips with every step (the hips drop, the arm swings),
and deepest in a bend: scan the whole time it is held at 4 fps, then every bend, hand-over and fast action at 12.
Uses __tale.still({ t }) per frame: cheap at any time of the film. Run from the repo root, one Playwright tool at a time."""
import argparse, asyncio, json, sys
sys.dont_write_bytecode = True      # leave no __pycache__ in the cast folder
from _page import open_page, note_clips, print_clips

LOWEST = """(name) => { const sc = window.__papercraft.scene, o = sc.getObjectByName(name); if (!o) return 'none'; sc.updateMatrixWorld(true); let lo = 1e9, vis = true;
  for (let q = o; q; q = q.parent) vis = vis && q.visible;
  o.traverse((m) => { if (!m.isMesh || !m.geometry.attributes.position || !m.visible) return; const p = m.geometry.attributes.position, e = m.matrixWorld.elements;
    for (let i = 0; i < p.count; i++) { const y = e[1] * p.getX(i) + e[5] * p.getY(i) + e[9] * p.getZ(i) + e[13]; if (y < lo) lo = y; } });
  return vis && lo < 1e8 ? +lo.toFixed(3) : null; }"""


async def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('name'); ap.add_argument('t0', type=float); ap.add_argument('t1', type=float); ap.add_argument('--fps', type=float, default=4)
    a = ap.parse_args()
    from playwright.async_api import async_playwright
    errors, seen, low = [], {}, []
    async with async_playwright() as p:
        srv, b, pg = await open_page(p, a.tale, errors)
        for i in range(int(round((a.t1 - a.t0) * a.fps)) + 1):
            t = a.t0 + i / a.fps
            await pg.evaluate(f'window.__tale.still({json.dumps({"t": t})})')
            await note_clips(pg, t, seen)
            v = await pg.evaluate(LOWEST, a.name)
            if v == 'none': print(f'no object named "{a.name}" in the scene'); break
            if v is not None: low.append((v, round(t, 2)))
        low.sort()
        print(a.name, f'{a.t0}..{a.t1}: seen in {len(low)} frames; lowest (y, t):', low[:8])
        print_clips(seen)
        print('page errors:', len(errors))
        for e in errors[:5]: print('ERR', e[:300])
        await b.close(); srv.shutdown()

asyncio.run(main())
