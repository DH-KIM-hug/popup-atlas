#!/usr/bin/env python3
"""mix_audio.py - a native tale's sound, mixed offline from the page's own plan.

    build/native_venv/bin/python tools/native/mix_audio.py <tale> [--out artifacts/native/<tale>/work/mix.wav]

The page schedules every sound of the film once on its audio clock (lib/director.js: voice clips at their line times,
effects, looped beds and music, the Music and Ambience buses ducked under each run of voice). window.__tale.plan()
hands the same list out as data; this script plays it into a 48 kHz stereo WAV with numpy (ffmpeg decodes), so the
review film carries exactly what the page plays, and the levels can be measured without anybody listening:

    peak        of the whole mix, dBFS (the page has no limiter: it must stay under 0) and of each bus
    loudness    integrated LUFS of the voice bus alone and of the whole mix (ffmpeg ebur128)
    bed         RMS of music + ambience while a voice speaks, against the voice's RMS there (voice on top by N dB)

mix(plan, native_dir) -> (samples, report) is what tools/native/render.py imports.
"""
import argparse, asyncio, json, os, re, subprocess, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
SR = 48000
MP3_DELAY = 1105          # as lib/director.js: a looped mp3 loops over its real samples only


def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').reshape(-1, 2).astype(np.float32)


def source_rate(path):
    return int(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=sample_rate', '-of', 'csv=p=0', path], capture_output=True, text=True, check=True).stdout.strip())


def db(x): return round(20 * float(np.log10(max(1e-9, x))), 2)


def lufs(x):
    """Integrated loudness (EBU R128) of float stereo samples, by ffmpeg."""
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'ebur128', '-f', 'null', '-'], input=x.astype('<f4').tobytes(), capture_output=True)
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr.decode('utf-8', 'replace'))
    return float(m[-1]) if m else None


def mix(plan, native_dir):
    n = int((plan['duration'] + 0.25) * SR)
    bus = {b: np.zeros((n, 2), np.float32) for b in ['Voice', 'SFX', 'Music', 'Ambience']}
    cache = {}
    for it in plan['items']:
        f = os.path.join(native_dir, it['file'])
        if f not in cache: cache[f] = decode(f)
        x = cache[f]
        if it['loop']:
            ls = int(round(MP3_DELAY / source_rate(f) * SR)); le = min(len(x), ls + int(round(it['src'] * SR)))
            total = int(round((it['stop'] + it['fadeOut'] - it['t']) * SR))
            y = np.tile(x[ls:le], (total // (le - ls) + 1, 1))[:total]
            t = np.arange(total) / SR
            env = np.minimum(np.clip(t / max(1e-3, it['fadeIn']), 0, 1), np.clip(1 - (t - (it['stop'] - it['t'])) / max(1e-3, it['fadeOut']), 0, 1))
            g = np.full(total, it['gain'])
            if it.get('env'):                            # 톡톡 music: each dip / volume change, a ramp from the level before
                xs, ys, last = [0.0], [it['gain']], it['gain']
                for et, eg, er in it['env']:
                    a = max(xs[-1] + 1e-3, et - it['t']); xs += [a, a + max(0.05, er)]; ys += [last, eg]; last = eg
                g = np.interp(t, xs, ys)
            y = y * (env * g)[:, None].astype(np.float32)
        else:
            if it['rate'] != 1:                          # playbackRate: faster and higher together
                idx = np.arange(0, len(x) - 1, it['rate']); i0 = idx.astype(int); fr = (idx - i0)[:, None].astype(np.float32)
                x = x[i0] * (1 - fr) + x[i0 + 1] * fr
            y = x[int(round(it.get('off', 0) * SR / it['rate'])):]
            if it.get('cut') or it.get('fadeIn') or it.get('fadeOut'):   # 톡톡 sounds: cut at their stop, with fades
                y = y[:max(1, int(round(it['dur'] * SR)))]
                t = np.arange(len(y)) / SR; env = np.ones(len(y))
                if it.get('fadeIn'): env = np.minimum(env, np.clip(t / it['fadeIn'], 0, 1))
                if it.get('fadeOut'): env = np.minimum(env, np.clip((len(y) / SR - t) / it['fadeOut'], 0, 1))
                y = y * env[:, None].astype(np.float32)
            y = y * np.float32(it['gain'])
        a = int(round(it['t'] * SR))
        if a < 0: y = y[-a:]; a = 0
        b = min(n, a + len(y))
        if b > a: bus[it['bus']][a:b] += y[:b - a]
    t = np.arange(n) / SR; w = np.zeros(n)
    d = plan['duck']
    for a, z in plan['ducks']:
        w = np.maximum(w, np.interp(t, [a - d['attack'], a, z + d['hold'], z + d['hold'] + d['release']], [0, 1, 1, 0], left=0, right=0))
    for b in ['Music', 'Ambience']:
        bus[b] *= (1 - (1 - 10 ** (d[b] / 20)) * w)[:, None].astype(np.float32)
    out = (bus['Voice'] + bus['SFX'] + bus['Music'] + bus['Ambience']) * np.float32(plan.get('master', 1))
    voiced = w > 0.999
    rms = lambda x, m: float(np.sqrt(np.mean(np.square(x[m])) + 1e-12)) if m.any() else 0.0
    bed = bus['Music'] + bus['Ambience']
    rep = {
        'seconds': round(n / SR, 2), 'items': len(plan['items']), 'byBus': {b: sum(1 for it in plan['items'] if it['bus'] == b) for b in bus},
        'peakDb': db(np.abs(out).max()), 'busPeakDb': {b: db(np.abs(v).max() * plan.get('master', 1)) for b, v in bus.items()},
        'clippedSamples': int((np.abs(out) >= 1).sum()),
        'lufs': {'mix': lufs(out), 'voice': lufs(bus['Voice'] * np.float32(plan.get('master', 1)))},
        'underVoice': {'voiceRmsDb': db(rms(bus['Voice'], voiced)), 'bedRmsDb': db(rms(bed, voiced)), 'sfxRmsDb': db(rms(bus['SFX'], voiced))},
        'betweenVoice': {'bedRmsDb': db(rms(bed, ~voiced))}, 'duckDb': {'Music': d['Music'], 'Ambience': d['Ambience']}, 'duckIntervals': len(plan['ducks']),
    }
    rep['voiceOverBedDb'] = round(rep['underVoice']['voiceRmsDb'] - rep['underVoice']['bedRmsDb'], 1)
    return out, rep


def write_wav(x, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', path], input=np.clip(x, -1, 1).astype('<f4').tobytes(), check=True)


async def plan_of(tale):
    from playwright.async_api import async_playwright
    from shoot import serve, open_tale
    srv, port = serve(); errors = []
    async with async_playwright() as p:
        b, pg = await open_tale(p, port, tale, (640, 400), 1, '', errors, quiet=True)
        plan = await pg.evaluate('window.__tale.plan()')
        await b.close()
    srv.shutdown()
    return plan


if __name__ == '__main__':
    from shoot import REPO, PUBLIC
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('--out', default='')
    a = ap.parse_args()
    plan = asyncio.run(plan_of(a.tale))
    x, rep = mix(plan, os.path.join(PUBLIC, 'native'))
    out = a.out or os.path.join(REPO, 'artifacts', 'native', a.tale, 'work', 'mix.wav')
    write_wav(x, out)
    json.dump(rep, open(os.path.splitext(out)[0] + '.json', 'w'), indent=1)
    print(json.dumps(rep)); print(out)
    sys.exit(0 if rep['clippedSamples'] == 0 else 1)
