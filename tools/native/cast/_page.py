"""Shared by the cast tools: finds the repo, opens a native tale in headless Chrome (tools/native/shoot.py) and tiles
pictures. The tale's page must answer the review hooks listed in threejs/public/native/cast/README.md (section 10) (still, seek, clips, where, cast)."""
import io, os, sys


def repo():
    d = os.path.dirname(os.path.abspath(__file__))
    while d != os.path.dirname(d) and not os.path.exists(os.path.join(d, 'tools', 'native', 'shoot.py')): d = os.path.dirname(d)
    return d


sys.path.insert(0, os.path.join(repo(), 'tools', 'native'))
from shoot import serve, open_tale  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

SIZE = (1180, 820)


async def open_page(p, tale, errors, ss=1):
    """-> (server, browser, page): the tale loaded, its buttons and caption hidden."""
    srv, port = serve()
    b, pg = await open_tale(p, port, tale, SIZE, ss, '', errors)
    await pg.evaluate("document.body.classList.add('bare')")
    return srv, b, pg


async def shot(pg):
    return Image.open(io.BytesIO(await pg.screenshot())).convert('RGB')


def label(im, text):
    ImageDraw.Draw(im).text((6, 4), text, fill='#fff')
    return im


def grid(tiles, cols, gap=4):
    tw, th = tiles[0].size
    rows = (len(tiles) + cols - 1) // cols
    sh = Image.new('RGB', (cols * tw + (cols - 1) * gap, rows * th + (rows - 1) * gap), '#222')
    for i, t in enumerate(tiles): sh.paste(t, ((i % cols) * (tw + gap), (i // cols) * (th + gap)))
    return sh


async def note_clips(pg, t, seen):
    """Add the cast's clips at this moment to seen: { 'a x b kind': [times] }."""
    for _who, cl in (await pg.evaluate('window.__tale.clips()')).items():
        for c in cl:
            pair, rest = c.rsplit(' (', 1)
            seen.setdefault(f'{pair} {rest.split(" ")[0]}', []).append(round(t, 2))


def print_clips(seen, top=20):
    for k, v in sorted(seen.items(), key=lambda kv: -len(kv[1]))[:top]: print('  ', len(v), k, v[:6])
    if not seen: print('   no clips')
