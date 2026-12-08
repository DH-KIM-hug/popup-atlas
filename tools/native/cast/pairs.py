#!/usr/bin/env python3
"""pairs.py - before | after, side by side, four pairs a sheet.

  build/native_venv/bin/python tools/native/cast/pairs.py BEFORE_DIR AFTER_DIR OUT_PREFIX [name ...]

Pairs BEFORE_DIR/<name>.png with AFTER_DIR/<name>.png (default: every png in AFTER_DIR) -> OUT_PREFIX_0.jpg, _1.jpg ..
Shoot the two folders with the same command (tools/native/shoot.py TALE --size 1180x820 --ss 2 --out DIR name@SEC ..):
the "before" BEFORE touching the cast."""
import os, sys
from PIL import Image

A, B, out = sys.argv[1:4]
names = sys.argv[4:] or sorted(f[:-4] for f in os.listdir(B) if f.endswith('.png'))
W = 760
for k in range(0, len(names), 4):
    rows = []
    for n in names[k:k + 4]:
        ims = [Image.open(os.path.join(d, n + '.png')).convert('RGB') for d in (A, B) if os.path.exists(os.path.join(d, n + '.png'))]
        ims = [im.resize((W, round(im.height * W / im.width)), Image.LANCZOS) for im in ims]
        row = Image.new('RGB', (W * len(ims) + 8 * (len(ims) - 1), ims[0].height), '#222')
        for i, im in enumerate(ims): row.paste(im, (i * (W + 8), 0))
        rows.append(row)
    sheet = Image.new('RGB', (max(r.width for r in rows), sum(r.height for r in rows) + 8 * (len(rows) - 1)), '#222')
    y = 0
    for r in rows: sheet.paste(r, (0, y)); y += r.height + 8
    p = f'{out}_{k // 4}.jpg'; sheet.save(p, quality=88); print(p, sheet.size)
