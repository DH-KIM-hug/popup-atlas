#!/usr/bin/env python3
"""check_lines.py - the line check of a native tale, read from the running page.

    build/native_venv/bin/python tools/native/check_lines.py <tale> [--live] [--size 1180x820] [--coc 1.5]
                                                              [--source ~/projects/2026/patjuk-game] [--from SECONDS]

What it proves (exit 1 if any of it fails; the report goes to artifacts/native/<tale>/check_lines.json):

  files     every seg of every staged line has its clip on disk, and the clip is as long as script.json says
  script    (--source) the staged lines are the 톡톡 lines word for word, minus exactly what tools/native/tale_cuts.json
            cuts; the source repo is only read
  order     stepping the page's fixed clock from 0 to the end (?capture), every seg starts exactly once, in script
            order, within one step (1/60 s) of its scheduled time
  overlap   no two voice clips overlap: each seg starts after the one before has ended (the smallest gap is printed)
  speaker   while a character speaks (three moments of every character seg) its head is on screen, inside the lens's
            sharp band (blur radius <= --coc px at a 1080 px frame) and not hidden behind a card
  live      (--live) the page played for real, start card clicked, sound on: every clip decoded, the film ran on the
            audio clock, every seg began within 50 ms of its time on that clock and each voice clip ended once

The page side is lib/director.js (window.__tale.log / probe / audio); nothing here is specific to one tale.
"""
import argparse, asyncio, json, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shoot import serve, open_tale, REPO, PUBLIC  # noqa: E402


def ffdur(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True, check=True).stdout.strip())


def check_files(tale_dir, script):
    bad, n = [], 0
    for sc in script['scenes']:
        if not sc.get('staged'): continue
        for ln in sc['lines']:
            for g in ln['segs']:
                n += 1; f = os.path.join(tale_dir, g['clip'])
                if not os.path.exists(f): bad.append(f"{ln['id']}: missing {g['clip']}"); continue
                d = ffdur(f)
                if abs(d - g['dur']) > 0.03: bad.append(f"{ln['id']}: {g['clip']} is {d:.3f} s, script says {g['dur']}")
    return {'segs': n, 'bad': bad, 'ok': not bad}


def check_source(tale, script, src):
    cuts = json.load(open(os.path.join(REPO, 'tools', 'native', 'tale_cuts.json'), encoding='utf-8')).get(tale, {})
    own = os.path.join(REPO, 'tools', 'native', 'cuts', tale + '.json')   # the per-tale cuts file, as import_read.py reads it
    if os.path.exists(own): cuts = {**cuts, **json.load(open(own, encoding='utf-8'))}
    source = json.load(open(os.path.join(os.path.expanduser(src), 'tales', tale, 'read_script_el.json'), encoding='utf-8'))
    from import_read import js_objects                     # the line -> recording table, as the importer reads it
    clips = js_objects(os.path.join(os.path.expanduser(src), 'tales', tale, 'read_narration_el.js')).get('NARRATION_CLIPS', {})
    clips.update(cuts.get('clips', {}))
    retrimmed = []
    cut_scenes, cut_lines = set(cuts.get('scenes', [])), set(cuts.get('lines', []))       # scene keys; lines by their exact text
    bad, kept, dropped = [], 0, []
    ours = {sc['key']: sc for sc in script['scenes']}
    for sc in source['scenes']:
        key = sc['key']
        if key in cut_scenes:
            if key in ours: bad.append(f'{key}: cut by tale_cuts.json but present in script.json')
            continue
        if key not in ours: bad.append(f'{key}: missing from script.json'); continue
        want = [ln for ln in sc['lines'] if ln['text'] not in cut_lines]
        dropped += [ln['text'] for ln in sc['lines'] if ln['text'] in cut_lines]
        have = ours[key]['lines']
        if len(want) != len(have): bad.append(f'{key}: {len(have)} lines, the source minus cuts has {len(want)}'); continue
        for w, h in zip(want, have):
            kept += 1
            if w['text'] != h['text']: bad.append(f"{h['id']}: the line differs from the source")
            # a chorus line listed with no segs gets one seg per voice from the importer (each says the line's text)
            want_segs = [g[1] for g in w['segs']] if w['segs'] else [w['text']] * len(h['segs'])
            if want_segs != [g['text'] for g in h['segs']]: bad.append(f"{h['id']}: the segs differ from the source")
            rec = clips.get(w['text'])                       # 톡톡 re-trimmed or re-recorded a line: a new clip under the same text
            rec = [os.path.basename(r) for r in (rec if isinstance(rec, list) else [rec])] if rec else None
            if rec and len(rec) == len(h['segs']) and rec != [os.path.basename(g['clip']) for g in h['segs']]:
                bad.append(f"{h['id']}: the recording changed in the source (re-import: import_read.py {tale})"); retrimmed.append(h['id'])
    # a cut line the source no longer has (톡톡 dropped its spoken morals on 2026-12-08) is a stale cut, not a fault:
    # a line still in the source and missing here is caught above by the line count
    stale = sorted(cut_lines - set(dropped))
    return {'lines': kept, 'cutScenes': sorted(cut_scenes), 'cutLines': len(dropped), 'staleCuts': stale, 'newClips': retrimmed, 'bad': bad, 'ok': not bad}


async def run(a):
    from playwright.async_api import async_playwright
    size = tuple(int(v) for v in a.size.lower().split('x'))
    tale_dir = os.path.join(PUBLIC, 'native', 'tales', a.tale)
    script = json.load(open(os.path.join(tale_dir, 'script.json'), encoding='utf-8'))
    rep = {'tale': a.tale, 'size': a.size, 'files': check_files(tale_dir, script)}
    if a.source:
        try: rep['script'] = check_source(a.tale, script, a.source)
        except Exception as e: rep['script'] = {'ok': False, 'bad': [f'could not read the source: {e}']}
    srv, port = serve(); errors = []
    async with async_playwright() as p:
        # ---- the fixed clock, stepped from 0 to the end ---------------------------------------------------------------
        b, pg = await open_tale(p, port, a.tale, size, 1, '', errors)
        tl = await pg.evaluate('window.__tale.timeline'); names = await pg.evaluate('window.__tale.speakers || {}')
        segs = [dict(g, id=ln['id'], k=k) for ln in tl['lines'] for k, g in enumerate(ln['segs'])]
        together = {ln['id']: ln.get('together') for ln in tl['lines']}
        chorus = {ln['id']: {g['who'] for g in ln['segs']} for ln in tl['lines'] if ln.get('together')}
        samples = []
        for g in segs:
            if g['who'] in names:
                d = g['t1'] - g['t0']
                for t in ([g['t0'] + 0.12, (g['t0'] + g['t1']) / 2, g['t1'] - 0.12] if d > 0.6 else [(g['t0'] + g['t1']) / 2]): samples.append((t, g))
        samples.sort(key=lambda s: s[0])
        await pg.evaluate('window.__papercraft.restart()')
        probes = []
        for t, g in samples:
            r = await pg.evaluate(f'(() => {{ const d = {t} - window.__tale.time; if (d > 1e-6) window.__papercraft.step(d, 60); return window.__tale.probe(); }})()')
            probes.append({'id': g['id'], 'k': g['k'], 'who': g['who'], 't': round(t, 2), 'onScreen': r.get('onScreen'), 'cocPx': r.get('cocPx'), 'seen': r.get('seen'), 'hiddenBy': r.get('hiddenBy'), 'ndc': r.get('ndc'),
                           'ok': bool((r.get('who') == g['who'] or r.get('who') in chorus.get(g['id'], ())) and r.get('onScreen') and (r.get('cocPx') or 0) <= a.coc and (r.get('seen') or 0) >= 0.5)})
        log = await pg.evaluate(f'(() => {{ const d = {tl["duration"]} - window.__tale.time; if (d > 1e-6) window.__papercraft.step(d, 60); return window.__tale.log.map((e) => ({{ id: e.id, k: e.k, t0: e.t0, at: e.at }})); }})()')
        await b.close()
        want = [(g['id'], g['k']) for g in segs]; got = [(e['id'], e['k']) for e in log]
        late = [e for e in log if abs(e['at'] - e['t0']) > 1 / 60 + 1e-3]
        rep['order'] = {'segs': len(segs), 'lines': len(tl['lines']), 'started': len(log), 'inOrder': got == want, 'once': len(set(got)) == len(got) == len(want),
                        'worstStartErrorMs': round(1000 * max([abs(e['at'] - e['t0']) for e in log] or [0]), 1), 'late': late, 'ok': got == want and not late}
        # a chorus line (together) sounds as one span: its segs overlap on purpose
        spans = []
        for g in segs:
            if spans and spans[-1]['together'] and spans[-1]['id'] == g['id']:
                sp = spans[-1]; sp['t1'] = max(sp['t1'], g['t1']); sp['end'] = max(sp['end'], g['t0'] + g['dur'])
            else: spans.append({'id': g['id'], 't0': g['t0'], 't1': g['t1'], 'end': g['t0'] + g['dur'], 'together': bool(together.get(g['id']))})
        gaps = [(round(spans[i + 1]['t0'] - spans[i]['t1'], 3), spans[i]['id'], spans[i + 1]['id']) for i in range(len(spans) - 1)] or [(0, '', '')]
        clipgaps = [(round(spans[i + 1]['t0'] - spans[i]['end'], 3), spans[i]['id'], spans[i + 1]['id']) for i in range(len(spans) - 1)] or [(0, '', '')]
        rep['overlap'] = {'smallestGap': min(gaps), 'smallestGapByClipLength': min(clipgaps), 'ok': min(gaps)[0] >= 0 and min(clipgaps)[0] >= 0}
        badp = [q for q in probes if not q['ok']]
        rep['speaker'] = {'samples': len(probes), 'characterSegs': len({(q['id'], q['k']) for q in probes}), 'worstCocPx': max([q['cocPx'] or 0 for q in probes] or [0]),
                          'leastSeen': min([q['seen'] if q['seen'] is not None else 0 for q in probes] or [1]), 'bad': badp, 'ok': not badp, 'cocLimitPx': a.coc}
        rep['probes'] = probes
        # ---- the page played for real, with sound ---------------------------------------------------------------------
        if a.live:
            args = ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required']
            try: b = await p.chromium.launch(channel='chrome', headless=True, args=args)
            except Exception: b = await p.chromium.launch(headless=True, args=args)
            pg = await b.new_page(viewport={'width': size[0], 'height': size[1]})
            pg.on('pageerror', lambda e: errors.append(str(e)))
            pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
            await pg.goto(f'http://127.0.0.1:{port}/native/index.html?tale={a.tale}' + (f'&t={a.start}' if a.start else ''))
            if a.start: want = [(g['id'], g['k']) for g in segs if g['t0'] >= a.start]     # a short run for debugging: only the segs after --from
            await pg.wait_for_function('window.__tale && window.__tale.ready', timeout=240000)
            await pg.click('#start')
            await pg.wait_for_function('window.__tale.finished', timeout=int((tl['duration'] - a.start + 60) * 1000))
            live = await pg.evaluate('({ mode: window.__tale.mode, log: window.__tale.log.map((e) => ({ id: e.id, k: e.k, t0: e.t0, at: e.at, audio: e.audio })), decoded: window.__tale.audio.decoded, ended: window.__tale.audio.ended, state: window.__tale.audio.state, fps: window.__tale.fps() })')
            await b.close()
            undecoded = [k for k, v in live['decoded'].items() if not v]
            drift = [abs(e['audio'] - e['t0']) for e in live['log'] if e['audio'] is not None and e['t0'] >= a.start]
            got = [(e['id'], e['k']) for e in live['log'] if e['t0'] >= a.start]; ended = [(e['id'], e['k']) for e in live['ended']]
            if a.start: ended = [e for e in ended if e in want]
            byseg = {(g['id'], g['k']): g for g in segs}
            endErr = [abs(e['at'] - byseg[(e['id'], e['k'])]['t1']) for e in live['ended'] if (e['id'], e['k']) in byseg]
            rep['live'] = {'mode': live['mode'], 'audioState': live['state'], 'clips': len(live['decoded']), 'undecoded': undecoded, 'started': len(got), 'inOrder': got == want,
                           'worstAudioClockErrorMs': round(1000 * max(drift or [9]), 1), 'voiceEnded': len(ended), 'endedOnce': sorted(ended) == sorted(want), 'worstEndErrorMs': round(1000 * max(endErr or [9]), 1), 'fps': live['fps'],
                           'ok': live['mode'] == 'audio' and not undecoded and got == want and max(drift or [9]) <= 0.05 and sorted(ended) == sorted(want)}
    srv.shutdown()
    rep['pageErrors'] = errors
    rep['ok'] = all(v.get('ok', True) for v in rep.values() if isinstance(v, dict)) and not errors
    out = os.path.join(REPO, 'artifacts', 'native', a.tale, 'check_lines.json'); os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump(rep, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for k in ['files', 'script', 'order', 'overlap', 'speaker', 'live']:
        if k in rep: print(f"{'PASS' if rep[k]['ok'] else 'FAIL'}  {k:8s} " + json.dumps({q: v for q, v in rep[k].items() if q not in ('ok', 'bad', 'late', 'cut') or (q in ('bad', 'late') and v)}, ensure_ascii=False)[:1500])
    if errors: print('FAIL  page errors:', errors[:5])
    print(('PASS' if rep['ok'] else 'FAIL') + f'  -> {out}')
    sys.exit(0 if rep['ok'] else 1)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('--size', default='1180x820'); ap.add_argument('--coc', type=float, default=1.5)
    ap.add_argument('--live', action='store_true'); ap.add_argument('--source', default=''); ap.add_argument('--from', dest='start', type=float, default=0)
    asyncio.run(run(ap.parse_args()))
