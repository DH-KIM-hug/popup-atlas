#!/usr/bin/env python3
"""render.py - a native tale's film as an mp4: every frame from the page's fixed clock, the sound from its plan.

    build/native_venv/bin/python tools/native/render.py <tale> [--size 1180x820] [--fps 30] [--from 0] [--to END]
                                                        [--mb 26] [--out artifacts/native/<tale>/film.mp4] [--bare]

Opens native/index.html?tale=<tale>&capture (Chrome, headless, GPU), mixes the sound offline (mix_audio.py), then
steps the film 1/fps at a time on the fixed 1/60 s clock and screenshots the page (the caption panel and the scene tab
are part of the picture; --bare hides them). Frames go straight into ffmpeg (a near-lossless master), which is then
encoded in two passes to land under --mb megabytes with the mix as AAC, and the master is deleted.
The same film every run: nothing here depends on the wall clock. Prints the mix's levels and the file's size.
"""
import argparse, asyncio, json, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shoot import serve, open_tale, REPO, PUBLIC  # noqa: E402
from mix_audio import mix, write_wav  # noqa: E402


async def run(a):
    from playwright.async_api import async_playwright
    size = tuple(int(v) for v in a.size.lower().split('x'))
    out = a.out or os.path.join(REPO, 'artifacts', 'native', a.tale, 'film.mp4')
    work = os.path.join(REPO, 'artifacts', 'native', a.tale, 'work'); os.makedirs(work, exist_ok=True)
    master, wav, plog = os.path.join(work, 'render_master.mp4'), os.path.join(work, 'render_mix.wav'), os.path.join(work, 'render_2pass')
    srv, port = serve(); errors = []
    async with async_playwright() as p:
        b, pg = await open_tale(p, port, a.tale, size, 1, '', errors, quiet=True)
        if a.bare: await pg.evaluate("document.body.classList.add('bare')")
        plan = await pg.evaluate('window.__tale.plan()')
        t0, t1 = a.start, (a.to or plan['duration']); n = int(round((t1 - t0) * a.fps)) + 1
        x, rep = mix(plan, os.path.join(PUBLIC, 'native'))
        x = x[int(t0 * 48000):int(t1 * 48000) + 4800]
        write_wav(x, wav); print('mix', json.dumps(rep), flush=True)
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-r', str(a.fps), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '10',
                               '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', master], stdin=subprocess.PIPE)
        w0 = time.time()
        await pg.evaluate(f'(() => {{ window.__papercraft.restart(); window.__papercraft.step({t0 if t0 > 0 else 1e-6}, 60); }})()')
        for i in range(n):
            if i: await pg.evaluate(f'window.__papercraft.step({1 / a.fps}, 60)')
            ff.stdin.write(await pg.screenshot(type='jpeg', quality=94))
            if i % 300 == 0: print(f'frame {i}/{n}  {time.time() - w0:.0f} s', flush=True)
        ff.stdin.close(); ff.wait()
        await b.close()
    srv.shutdown()
    if errors: print('page errors:', errors[:5]); sys.exit(2)
    dur = n / a.fps; vk = int(a.mb * 8 * 1024 * 1024 / dur / 1000 - 136)
    base = ['ffmpeg', '-y', '-v', 'error', '-i', master]; enc = ['-c:v', 'libx264', '-preset', 'slow', '-b:v', f'{vk}k', '-pix_fmt', 'yuv420p', '-passlogfile', plog]
    subprocess.run(base + enc + ['-pass', '1', '-an', '-f', 'null', os.devnull], check=True)
    subprocess.run(base + ['-i', wav] + enc + ['-pass', '2', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', out], check=True)
    for f in [master, plog + '-0.log', plog + '-0.log.mbtree']:
        if os.path.exists(f): os.remove(f)
    info = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration,size:stream=codec_name,width,height,r_frame_rate', '-of', 'json', out], capture_output=True, text=True).stdout
    j = json.loads(info); mb = int(j['format']['size']) / 1048576
    print(json.dumps({'out': out, 'mb': round(mb, 2), 'seconds': float(j['format']['duration']), 'frames': n, 'videoKbps': vk, 'streams': j['streams'], 'renderS': round(time.time() - w0)}))
    sys.exit(0 if mb < 30 else 1)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('--size', default='1180x820'); ap.add_argument('--fps', type=int, default=30)
    ap.add_argument('--from', dest='start', type=float, default=0); ap.add_argument('--to', type=float, default=0)
    ap.add_argument('--mb', type=float, default=26); ap.add_argument('--out', default=''); ap.add_argument('--bare', action='store_true')
    asyncio.run(run(ap.parse_args()))
