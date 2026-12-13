#!/usr/bin/env python3
"""tt_sound.py - a tale's music and effects from 톡톡 동화극장, moved onto this tale's own timeline.

    build/native_venv/bin/python tools/native/tt_sound.py <tale> [--src ~/projects/2026/patjuk-game] [--trace FILE]

Reads the trace of 톡톡's read-aloud mode (artifacts/native/<tale>/tt_trace.json, made by tools/native/tt_capture.py)
and this tale's script.json, writes tales/<tale>/sound.json and copies every sound file it names from the 톡톡 repo
(read-only) into native/sound/tt/ (shared by all tales, with 톡톡's CREDITS.md). lib/director.js plays sound.json in
place of the tale's own D.sound / D.loop calls (add ?ownsound to the address to hear the old ones).

Timing. 톡톡 and this film read the same recordings, so every 톡톡 voice clip this tale also has is a knot: a sound
that starts while a clip plays is pinned to that clip ({at: line id, k: 's<seg>', off}); a sound between two clips is
pinned to the nearer one, or, at a scene change, to the new scene's start ({scene, off}) when it comes after 톡톡's page
turn; each pin also carries the gap it sat in (lo, hi, frac), so a shorter gap here squeezes it in proportion. Sounds
inside a line this tale cut are dropped; music and beds keep running across it.

What becomes what:
    sfx / animal / animalNote / slice / named sounds (thud, pop, whoosh ... with a file) / sting   a one-shot
    ambient (loop)                     a bed looped from its call to its stop (stopAmbient, a scene change, its dur)
    ambient (loop: false) / music      a one-shot cut at its stop, with its fades
    bgm                                a music loop to its stop or the next bgm (crossfade), with every dip / setVol
Synthesized sounds without a file (note, tone, jingle, miss, fanfare ...) are listed under 'unplayed'.
Prints a JSON report; exit 1 when fewer than 90 % of this tale's voice clips were found in the trace.
"""
import argparse, collections, datetime, json, os, re, shutil, subprocess, sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
NATIVE = os.path.join(REPO, 'threejs', 'public', 'native')
NEAR = 1.0          # a sound this close to a line's start or end stays pinned to it
VOICE_FNS = {'playUrl', 'playTogether', 'voice', 'stopNarration', 'narStopped', 'voiceIdle', 'mediaNarration', 'prefetchClips', 'narHold'}
SKIP_FNS = {'preloadSfx', 'preloadMusic', 'preloadAll', 'unlock', 'hasSting', 'countBeat', 'countPop', 'stopBgm', 'stopAmbient',
            'bgmNow', 'narInfo', 'stingKinds', 'ready', 'muted', 'isMuted', 'setMuted', 'mute'}


def audio_tables(src):
    """SFX (name -> 'sfx/x'), VARIANTS ('sfx/knock' -> 2), STINGS (kind -> [[name, when, vol, dur?]]), STING_VOL from audio.js."""
    s = open(os.path.join(src, 'audio.js'), encoding='utf-8').read()
    blk = lambda name: s[s.index('const ' + name):s.index('};', s.index('const ' + name)) + 1]
    sfx = dict(re.findall(r"(\w+):\s*'((?:sfx|animals)/[\w/]+)'", blk('SFX')))
    variants = {k: int(v) for k, v in re.findall(r"'((?:sfx|animals)/\w+)':\s*(\d+)", blk('VARIANTS'))}
    stings = {}
    for kind, body in re.findall(r"(\w+):\s*\[(\[.*?\])\],", blk('STINGS')):
        stings[kind] = [[x.strip().strip("'") if i == 0 else float(x) for i, x in enumerate(part.split(','))] for part in re.findall(r"\[([^\[\]]+)\]", body)]
    vol = float(re.search(r'STING_VOL\s*=\s*([\d.]+)', s).group(1))
    return sfx, variants, stings, vol


def probe(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout.strip()
    return round(float(out), 3) if out else None


PEAKS = {}
def peak_of(path):
    """A file's sample peak, linear (ffmpeg volumedetect), for the director's pile check."""
    if path not in PEAKS:
        err = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
        m = re.search(r'max_volume:\s*(-?[\d.]+) dB', err)
        PEAKS[path] = round(10 ** (float(m.group(1)) / 20), 3) if m else 1.0
    return PEAKS[path]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tale'); ap.add_argument('--src', default='~/projects/2026/patjuk-game'); ap.add_argument('--trace', default='')
    a = ap.parse_args()
    src = os.path.expanduser(a.src)
    trace = json.load(open(a.trace or os.path.join(REPO, 'artifacts', 'native', a.tale, 'tt_trace.json'), encoding='utf-8'))
    script = json.load(open(os.path.join(NATIVE, 'tales', a.tale, 'script.json'), encoding='utf-8'))
    SFX, VARIANTS, STINGS, STING_VOL = audio_tables(src)
    t_click = trace.get('clicked', 0)
    ev = [e for e in trace['events'] if e['t'] >= t_click]

    # ---- the voice in 톡톡: (clip name, start, end) in play order --------------------------------------------------------
    plays = [e for e in ev if e['k'] == 'media' and e['e'] == 'playing']
    ends = collections.defaultdict(list)
    for e in ev:
        if e['k'] == 'media' and e['e'] == 'ended': ends[e['src']].append(e['t'])
    used, tt = set(), []
    for e in ev:
        if e['k'] != 'fx' or not e['a']: continue
        if e['fn'] == 'playUrl' and isinstance(e['a'][0], str): urls = [e['a'][0]]
        elif e['fn'] == 'playTogether' and isinstance(e['a'][0], list): urls = [u for u in e['a'][0] if isinstance(u, str)]   # a chorus
        else: continue
        got = []
        for _ in urls:
            p = next((i for i, m in enumerate(plays) if i not in used and m['t'] >= e['t'] - 0.05 and m['t'] - e['t'] < 3), None)
            if p is None: break
            used.add(p); got.append(plays[p])
        if not urls or not got: continue
        end = max(next((x for x in ends[m['src']] if x >= m['t']), m['t'] + (m.get('dur') or 0)) for m in got)
        tt.append({'name': os.path.basename(urls[0].split('?')[0]), 't0': min(m['t'] for m in got), 't1': end})   # a chorus: its first voice

    # ---- this tale's segs, and the knots ----------------------------------------------------------------------------------
    segs = [(os.path.basename(g['clip']), L['id'], k, sc['key'], si) for si, sc in enumerate(script['scenes']) if sc.get('staged', True)
            for L in sc['lines'] for k, g in enumerate(L['segs'])]
    j = 0
    for c in tt:
        hit = next((i for i in range(j, min(len(segs), j + 14)) if segs[i][0] == c['name']), None)
        if hit is None: c['seg'] = None; continue
        c['seg'] = segs[hit]; j = hit + 1
    found = sum(1 for c in tt if c['seg'])
    knots = sorted([(c['t0'], c, 's') for c in tt if c['seg']] + [(c['t1'], c, 'e') for c in tt if c['seg']], key=lambda x: x[0])
    first_scene = segs[0][3] if segs else None
    page_turns = sorted(e['t'] for e in ev if e['k'] == 'fx' and e['depth'] == 0 and e['fn'] == 'sfx' and e['a'] and str(e['a'][0]).startswith('page_turn'))

    def ref(c, side): return [c['seg'][1], f"{side}{c['seg'][2]}"]

    def pin(t, oneshot=True):
        """Where a sound at 톡톡 time t goes on this film's timeline (None: inside a cut line, dropped)."""
        for c in tt:
            if c['t0'] <= t <= c['t1']:
                if c['seg']: return {'at': c['seg'][1], 'k': f"s{c['seg'][2]}", 'off': round(t - c['t0'], 3)}
                if oneshot: return None
        prev = next((k for k in reversed(knots) if k[0] <= t), None)
        nxt = next((k for k in knots if k[0] >= t), None)
        if prev is None and nxt is None: return {'t': 0}
        if prev is None:
            r = ref(nxt[1], nxt[2]); return {'at': r[0], 'k': r[1], 'off': round(t - nxt[0], 3)}
        if nxt is None:
            r = ref(prev[1], prev[2]); return {'at': r[0], 'k': r[1], 'off': round(t - prev[0], 3)}
        lo, hi = ref(prev[1], prev[2]), ref(nxt[1], nxt[2])
        tp, tn = prev[0], nxt[0]
        box = {'lo': lo, 'hi': hi, 'frac': round((t - tp) / max(1e-3, tn - tp), 4)}
        new_scene = prev[1]['seg'][4] != nxt[1]['seg'][4]
        card = next((x for x in page_turns if tp - 0.05 <= x <= tn), None) if new_scene else None
        if card is not None and t >= card - 0.05 and tn - t > NEAR:
            return {'scene': nxt[1]['seg'][3], 'off': round(max(0.0, t - card), 3), **box}
        if t - tp <= tn - t: return {'at': lo[0], 'k': lo[1], 'off': round(t - tp, 3), **box}
        return {'at': hi[0], 'k': hi[1], 'off': round(t - tn, 3), **box}

    # ---- sounds ---------------------------------------------------------------------------------------------------------
    files, items, unplayed, dropped, notloaded = {}, [], collections.Counter(), collections.Counter(), collections.Counter()
    turn = collections.Counter()

    def file_of(rel, rr=True):
        """'sfx/knock' -> 'tt/sfx/knock.mp3' (copied); variants taken in turn as 톡톡 varies them (never the same twice)."""
        base = rel[:-4] if rel.endswith('.mp3') else rel
        n = VARIANTS.get(base, 1) if rr else 1
        i = turn[base] % n; turn[base] += 1
        name = base + ('' if i == 0 else f'_{i + 1}') + '.mp3'
        if not os.path.isfile(os.path.join(src, 'sounds', name)): name = base + '.mp3'
        if not os.path.isfile(os.path.join(src, 'sounds', name)): return None, None
        files[name] = files.get(name) or probe(os.path.join(src, 'sounds', name))
        return 'tt/' + name, files[name]

    def one(rel, t, gain, bus='SFX', rate=1.0, dur=None, off=0.0, fadeIn=0.0, fadeOut=0.0, rr=True, why=''):
        f, ln = file_of(rel, rr)
        if not f: unplayed['missing file ' + rel] += 1; return
        at = pin(t)
        if at is None: dropped[why or rel] += 1; return
        it = {'file': f, 'bus': bus, 'gain': round(gain, 4), 'at': at, 'len': ln, 'pk': peak_of(os.path.join(src, 'sounds', f[3:]))}
        if rate != 1: it['rate'] = rate
        if dur: it['dur'] = round(dur, 3)
        if off: it['off'] = round(off, 3)
        if fadeIn: it['fadeIn'] = fadeIn
        if fadeOut: it['fadeOut'] = fadeOut
        it['tt'] = round(t - t_click, 2); it['why'] = why or rel
        items.append(it)

    hev = collections.defaultdict(list)                 # handle id -> its stop / dip / setVol calls
    for e in ev:
        if e['k'] == 'h': hev[e['of']].append(e)
    end_t = max(e['t'] for e in ev)

    def life(e, default_stop):
        """(stop time or None, its fade) of the handle a call made."""
        st = next((h for h in hev[e['id']] if h['m'] == 'stop'), None)
        if not st: return None, None
        f = st['a'][0] if st['a'] and isinstance(st['a'][0], (int, float)) else default_stop
        return st['t'], float(f)

    for e in ev:
        if e['k'] != 'fx' or e['depth'] != 0: continue
        fn, args, t = e['fn'], e.get('a') or [], e['t']
        if fn in VOICE_FNS or fn in SKIP_FNS: continue
        opt = args[1] if len(args) > 1 and isinstance(args[1], dict) else {}
        name = args[0] if args and isinstance(args[0], str) else None
        if e.get('ret') in (None, False) and fn in ('sfx', 'animal', 'ambient', 'bgm', 'music'): notloaded[f'{fn}:{name}'] += 1
        if fn == 'sfx' and name:
            vol = args[1] if len(args) > 1 and isinstance(args[1], (int, float)) else 0.9
            one('sfx/' + name, t, vol, why=f'sfx {name}')
        elif fn == 'animal' and name:
            vol = args[1] if len(args) > 1 and isinstance(args[1], (int, float)) else 0.9
            one('animals/' + name, t, vol, why=f'animal {name}')
        elif fn == 'animalNote' and name:
            rate = args[1] if len(args) > 1 and isinstance(args[1], (int, float)) else 1
            vol = args[2] if len(args) > 2 and isinstance(args[2], (int, float)) else 0.7
            when = args[3] if len(args) > 3 and isinstance(args[3], (int, float)) else 0
            dur = args[4] if len(args) > 4 and isinstance(args[4], (int, float)) else None
            one('animals/' + name, t + when, vol, rate=rate, dur=dur, rr=False, why=f'animalNote {name}')
        elif fn == 'slice' and name:
            off, dur = args[1], args[2]; vol = args[3] if len(args) > 3 and isinstance(args[3], (int, float)) else 0.7
            one('music/' + name, t, vol, bus='Music', off=off, dur=dur, fadeOut=0.06, rr=False, why=f'slice {name}')
        elif fn == 'sting' and name in STINGS:
            for layer in STINGS[name]:
                n, when, vol = layer[0], layer[1], layer[2]; dur = layer[3] if len(layer) > 3 else None
                one('sfx/' + n, t + when, vol * STING_VOL, dur=dur, fadeOut=0.06 if dur else 0, why=f'sting {name}')
        elif fn in SFX and not args:
            one(SFX[fn], t, 0.9, why=fn)
        elif fn == 'babyCry':
            one('sfx/baby_cry', t, args[0] if args and isinstance(args[0], (int, float)) else 0.8, why=fn)
        elif fn == 'popStep':
            k = max(1, min(8, int(args[0]) if args and isinstance(args[0], (int, float)) else 1))
            one('sfx/pop', t, args[1] if len(args) > 1 and isinstance(args[1], (int, float)) else 0.9, rate=round(2 ** ([0, 2, 4, 5, 7, 9, 11, 12][k - 1] / 12), 4), rr=False, why='popStep')
        elif fn in ('ambient', 'music') and name:
            rel = ('sfx/' if fn == 'ambient' else 'music/') + name
            f, ln = file_of(rel, False)
            if not f: unplayed['missing file ' + rel] += 1; continue
            if e.get('same'): continue
            vol = opt.get('vol', 0.3 if fn == 'ambient' else 0.7)
            loop = fn == 'ambient' and opt.get('loop', True)
            fade_in = opt.get('fadeIn', 0.8) if fn == 'ambient' else 0.3
            st, sf = life(e, 0.8 if fn == 'ambient' else 0.4)
            dur = opt.get('dur')
            if fn == 'music':                                # 톡톡: plays min(dur, file - offset) s, the last `fade` s fading,
                off = opt.get('offset', 0)                   # unless its handle is stopped first (fade f)
                ln_play = min(dur or ln, ln - off)
                if st is not None and st < t + ln_play - 0.05:
                    play, fade_out = min(ln_play, st - t + sf), sf
                else:
                    play, fade_out = ln_play, min(opt.get('fade', 1.2), max(0.0, ln_play - 0.3))
                it = {'file': f, 'bus': 'Music', 'gain': round(vol, 4), 'at': pin(t, oneshot=False), 'len': ln, 'dur': round(play, 3),
                      'fadeIn': fade_in, 'fadeOut': round(fade_out, 3), 'tt': round(t - t_click, 2), 'why': f'music {name}'}
                if off: it['off'] = off
                items.append(it)
                continue
            stops = [x for x in [st, (t + max(0, dur - 1.2)) if dur else None] if x is not None]
            stop_at = min(stops) if stops else None
            fade_out = sf if (st is not None and stop_at == st) else (min(1.2, dur / 2) if dur else 0.8)
            at = pin(t, oneshot=False)
            if not loop:
                play = min(ln, (stop_at - t + fade_out) if stop_at is not None else ln)
                items.append({'file': f, 'bus': 'Ambience', 'gain': round(vol, 4), 'at': at, 'len': ln, 'dur': round(play, 3),
                              'fadeIn': fade_in, 'fadeOut': round(fade_out, 3), 'tt': round(t - t_click, 2), 'why': f'{fn} {name}'})
            else:
                items.append({'file': f, 'bus': 'Ambience', 'gain': round(vol, 4), 'loop': True, 'src': ln, 'from': at,
                              'to': pin(stop_at, oneshot=False) if stop_at is not None else None, 'fadeIn': fade_in, 'fadeOut': round(fade_out, 3),
                              'tt': round(t - t_click, 2), 'why': f'ambient {name}'})
        elif fn == 'bgm' and name:
            if e.get('same'): continue                       # the same music asked again: its setVol is in the handle's calls
            if e.get('ret') in (None, False) and any(x['k'] == 'fx' and x['fn'] == 'bgm' and x['t'] > t and x.get('a') and x['a'][0] == name for x in ev):
                unplayed['bgm not loaded yet, asked again later'] += 1; continue   # 톡톡 asks again until the file is in
            f, ln = file_of('music/' + name, False)
            if not f: unplayed['missing file music/' + name] += 1; continue
            vol = opt.get('vol', 0.2)
            st, sf = life(e, 1.2)
            env, base = [], vol
            for h in hev[e['id']]:
                if st is not None and h['t'] > st: break
                if h['m'] == 'setVol':
                    v = h['a'][0] if h['a'] else base; sec = h['a'][1] if len(h['a']) > 1 else 1
                    base = v; env.append([pin(h['t'], oneshot=False), round(v, 4), sec, round(h['t'] - t_click, 2)])
                elif h['m'] == 'dip':
                    sec = h['a'][0] if h['a'] else 0; lev = h['a'][1] if len(h['a']) > 1 else 0; f2 = h['a'][2] if len(h['a']) > 2 else 0.8
                    env.append([pin(h['t'], oneshot=False), round(base * lev, 4), f2, round(h['t'] - t_click, 2)])
                    if sec and sec > 0 and (st is None or h['t'] + sec < st):
                        env.append([pin(h['t'] + sec, oneshot=False), round(base, 4), 1.5, round(h['t'] + sec - t_click, 2)])
            items.append({'file': f, 'bus': 'Music', 'gain': round(vol, 4), 'loop': True, 'src': ln, 'from': pin(t, oneshot=False),
                          'to': pin(st, oneshot=False) if st is not None else None, 'fadeIn': opt.get('fadeIn', 2), 'fadeOut': round(sf or 1.2, 3),
                          'env': env, 'tt': round(t - t_click, 2), 'why': f'bgm {name}'})
        else:
            unplayed[fn] += 1

    # ---- a background under every scene (user 2026-12-13: "팝업 자체의 배경음도 넣어야할거같은데") ---------------------
    # 톡톡 lays a place's bed (birds, crickets, waves, rain, a stream) under the first seconds of a scene only; here it goes
    # on to the scene's end (unless 톡톡 changes the bed within the scene), 3 dB lower after 톡톡's own stop. Beds tied to an
    # action (a pot boiling, a loom, footsteps in leaves) stop where 톡톡 stops them. A night scene (its lines say so, or
    # 톡톡's bed there is a night one) without a bed of 톡톡's gets 톡톡's crickets. lib/director.js lays the pop-up's own
    # beds (breeze, day birds) under the scenes left.
    staged = [sc for sc in script['scenes'] if sc.get('staged', True)]
    keys = [sc['key'] for sc in staged]
    nxt = {k: (keys[i + 1] if i + 1 < len(keys) else None) for i, k in enumerate(keys)}
    def scene_of(p):
        if not isinstance(p, dict): return None
        return p.get('scene') or (p['at'].split(':')[0] if p.get('at') else None)
    PLACE = re.compile(r'birds_chirp|crickets_night|waves|rain_|stream_|winter_wind|seagull|waterfall|bubbles|snow_wind')
    # night: the scene is named so, or its first line sets it (밤이 되자, 한밤중, 달빛 아래), or its second says it is dark
    NIGHT = re.compile(r'(한|깊은|그날|오늘|어느|온) ?밤|(?<!낮과 )밤(에|이(?! 지나)|중|하늘|마다|길|늦게)|캄캄|깜깜|어둑|달빛|별빛|자정')
    DARK = re.compile(r'캄캄|깜깜|밤이 되|밤이 깊|한밤중')
    night = {sc['key'] for sc in staged if 'night' in sc['key'].lower() or (sc['lines'] and NIGHT.search(sc['lines'][0]['text']))
             or (len(sc['lines']) > 1 and DARK.search(sc['lines'][1]['text']))}
    beds = [it for it in items if it.get('loop') and it['bus'] == 'Ambience']
    bedded, lengthened = set(), 0
    for it in beds:
        k = scene_of(it['from'])
        if k not in nxt: continue
        bedded.add(k)
        if any(o is not it and scene_of(o['from']) == k and (o.get('tt') or 0) > (it.get('tt') or 0) for o in beds): continue
        if re.search(r'night|cricket', it['file']): night.add(k)   # (a bed 톡톡 changes in the scene keeps its own stop)
        if not PLACE.search(it['file']) or it.get('to') is None or scene_of(it['to']) != k: continue
        it['toTT'] = it['to']
        it['to'] = {'scene': nxt[k], 'off': -0.2} if nxt[k] else None
        it['env'] = (it.get('env') or []) + [[it['toTT'], round(it['gain'] * 0.71, 4), 3.0]]
        it['fadeOut'] = max(it.get('fadeOut') or 0, 1.5)
        lengthened += 1
    added = []
    WINTER = re.compile(r'겨울|크리스마스|성탄|눈사람|썰매|함박눈|눈송이|눈이 (펑펑|소복|내리|쌓|하얗)|산타')
    wintry = sum(1 for sc in staged if any(WINTER.search(L['text']) for L in sc['lines'])) >= 2   # no crickets in snow
    for k in keys:
        if k in night and k not in bedded and not wintry:
            f, ln = file_of('sfx/crickets_night_1', False)
            if f:
                items.append({'file': f, 'bus': 'Ambience', 'gain': 0.2, 'loop': True, 'src': ln, 'from': {'scene': k, 'off': 1.0},
                              'to': {'scene': nxt[k], 'off': -0.2} if nxt[k] else None, 'fadeIn': 2.5, 'fadeOut': 1.5, 'env': [],
                              'tt': None, 'why': 'bed night (added: no bed in 톡톡)'})
                added.append(k)

    # ---- the same file twice at one instant (two code paths in 톡톡 asking for one thud) is one sound, not twice as loud --
    kept, merged = [], 0
    for it in items:
        if not it.get('loop') and any(not o.get('loop') and o['file'] == it['file'] and abs(o['tt'] - it['tt']) < 0.03
                                      and o.get('off') == it.get('off') and o.get('rate') == it.get('rate') for o in kept[-12:]):
            merged += 1; continue
        kept.append(it)
    items = kept

    # ---- a sound the narrator names is heard (user 2026-12-13: "부엉이 부엉부엉 울때 ... 부엉이 소리가 들린다던지 그런게
    # 하나도 없네?") ------------------------------------------------------------------------------------------------------
    # A narrator seg that says a sound (부엉부엉, 멍멍, 꼬끼오, 댕댕, 첨벙 ...) gets it, from 톡톡's files, next to the word
    # and without stopping the story (user: "쉬지 않고 겹치게"): just after the seg, running on under the next line, or,
    # when the word opens the seg, from the gap before it on into the voice. A matching sound of 톡톡's already in that gap
    # is enough; one 톡톡 starts with the narration, where the voice hides it, is moved there instead of adding a second.
    WORDS = [   # the word, what counts as its sound (file name), the file added (None: chosen below), its gain, a bed will do
        (r'부엉\s?부엉|부엉~', r'owl', 'animals/owl', 0.9, False),
        (r'꼬끼오|꼬꼬댁', r'rooster', 'animals/rooster', 0.9, False),
        (r'멍멍|왈왈|컹컹', r'animals/dog', 'animals/dog', 0.8, False),
        (r'야옹|냐옹', r'animals/cat|/cat_', 'animals/cat', 0.8, False),
        (r'음매|음메', r'cow', 'animals/cow', 0.8, False),
        (r'꿀꿀', r'animals/pig', 'animals/pig', 0.8, False),
        (r'개굴', r'frog', 'animals/frog', 0.75, False),
        (r'히힝|히잉', r'donkey|horse_neigh', None, 0.8, False),
        (r'매애|메에', r'sheep|goat', 'animals/sheep', 0.8, False),
        (r'꽥', r'duck', 'animals/duck', 0.8, False),
        (r'어흥', r'tiger|roar', 'animals/tiger', 0.8, False),
        (r'짹짹|지지배배', r'chirp|birds|swallow|sparrow', None, 0.45, False),
        (r'댕댕|댕—|댕~|뎅', r'bell|beomjong|gong|clock', None, 0.5, False),
        (r'딸랑', r'bell|jingle|rattle', 'sfx/el_jingle', 0.5, False),
        (r'드르렁|쿨쿨', r'snore|sleepy', 'sfx/el_snore', 0.45, False),
        (r'풍덩|첨벙', r'splash|plop', 'sfx/splash', 0.7, False),
        (r'휘잉|휘이|바람이 쌩쌩|바람이 쏴아', r'wind|gust', 'sfx/wind_gust', 0.6, True),
        (r'똑똑 두드', r'knock|tap', 'sfx/knock', 0.7, False),
    ]
    CUT = 2.2                                           # a long sound (a rooster, a bell) plays this long, fading
    def rel(it, lid, j, d):
        """Where a one-shot sits against seg j of line lid: in the gap before it ('pre') or after it ('post'), or starting
        while its voice plays ('under', hidden by it); None: elsewhere."""
        p = it.get('at') or {}
        if p.get('at') == lid and p.get('k') == f's{j}':
            off = p.get('off', 0)
            return 'pre' if off < -0.3 else ('under' if off <= d - 0.2 else 'post')
        if p.get('at') == lid and p.get('k') == f'e{j}':
            off = p.get('off', 0)
            return 'post' if off >= -0.2 else ('under' if off > -d else None)
        if p.get('lo') == [lid, f'e{j}']: return 'post'
        if p.get('hi') == [lid, f's{j}']: return 'pre'
        return None
    want = {}
    for sc in staged:
        for li, L in enumerate(sc['lines']):
            for j, g in enumerate(L['segs']):
                if g.get('who') != 'nar': continue
                text = g.get('text') or ''
                found = sorted([(m.start(), m.end(), row, m.group(0)) for row in WORDS for m in [re.search(row[0], text)] if m], key=lambda x: x[0])
                end = -99
                for a0, a1, row, word in found:   # a word early in the seg goes before it, else after; a run (히힝! 멍멍! 야옹!) together
                    side = 'pre' if a0 < 0.34 * max(1, len(text)) or (want.get((L['id'], j, 'pre')) and a0 - end <= 15) else 'post'
                    want.setdefault((L['id'], j, side), (sc, li, L, g, []))[4].append((a0, row, word)); end = a1
    wrep, wlog = collections.Counter(), []
    names = ' '.join(it['file'] for it in items)
    for (lid, j, side), (sc, li, L, g, found) in want.items():
        d, group = g['dur'], []
        for _, (rx_word, rx_match, add, gain, bed_ok), word in found:
            match = [it for it in items if not it.get('loop') and re.search(rx_match, it['file'])]
            if any(rel(it, lid, j, d) in ('pre', 'post') for it in match) or \
               (bed_ok and any(it.get('loop') and re.search(rx_match, it['file']) and scene_of(it['from']) == sc['key'] for it in items)):
                wrep['there already'] += 1; continue
            movers = [it for it in match if rel(it, lid, j, d) == 'under' and it not in group]
            if movers:
                for it in movers:
                    it['gain'] = round(max(it['gain'], gain), 4); it['why'] += ' (moved: from under the narration to the word)'
                group += movers; wrep['moved'] += len(movers); wlog.append(f'{lid} {word}: moved {len(movers)} {side}'); continue
            if add is None:
                if '히힝' in rx_word: add = 'animals/donkey' if 'donkey' in names else 'sfx/horse_neigh_1'
                elif '뎅' in rx_word: add = 'sfx/el_clock_midnight' if '시계' in L['text'] else 'sfx/church_bell_1'
                elif re.search(r'새들|새소리|지저귀', L['text']): add = 'sfx/el_nc_morning_birds'
                else: add, gain = 'sfx/el_swallow_chirp', 0.6
            f, ln = file_of(add, add.startswith('animals/'))
            if not f: unplayed['missing file ' + add] += 1; continue
            it = {'file': f, 'bus': 'SFX', 'gain': gain, 'len': ln, 'pk': peak_of(os.path.join(src, 'sounds', f[3:])), 'tt': None, 'why': f'word {word} (added)'}
            items.append(it); group.append(it); wrep['added'] += 1; wlog.append(f'{lid} {word}: +{f[3:]} {side}')
        if not group: continue
        for it in group:
            full = it.get('dur') or (it['len'] - (it.get('off') or 0))
            if full > CUT: it['dur'], it['fadeOut'] = CUT, 0.5
        for it in group:
            if side == 'post': it['at'] = {'at': lid, 'k': f'e{j}', 'off': 0.15}
            else:
                it['at'] = {'at': lid, 'k': f's{j}', 'off': -0.6}
                prev = [lid, f'e{j - 1}'] if j > 0 else ([sc['lines'][li - 1]['id'], f"e{len(sc['lines'][li - 1]['segs']) - 1}"] if li > 0 else None)
                if prev: it['at'].update(lo=prev, hi=[lid, f's{j}'], frac=0.2)   # a short gap: just after the voice before it

    # ---- copy the files, write sound.json --------------------------------------------------------------------------------
    dst = os.path.join(NATIVE, 'sound', 'tt')
    for rel in files:
        d = os.path.join(dst, rel); os.makedirs(os.path.dirname(d), exist_ok=True)
        s = os.path.join(src, 'sounds', rel)
        if not os.path.isfile(d) or os.path.getsize(d) != os.path.getsize(s): shutil.copyfile(s, d)
    cr = os.path.join(src, 'sounds', 'CREDITS.md')
    if os.path.isfile(cr): shutil.copyfile(cr, os.path.join(dst, 'CREDITS.md'))
    out = {'tale': a.tale, 'source': '톡톡 동화극장 읽어 주기 (tools/native/tt_capture.py, tools/native/tt_sound.py)',
           'captured': trace.get('captured'), 'made': datetime.datetime.now().isoformat(timespec='seconds'),
           'duck': {'Music': -6.9, 'Ambience': -6.9}, 'night': sorted(night, key=keys.index), 'items': items}
    path = os.path.join(NATIVE, 'tales', a.tale, 'sound.json')
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write('{\n' + ',\n'.join(f' {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in out.items() if k != 'items'))
        fh.write(',\n "items": [\n' + ',\n'.join('  ' + json.dumps(it, ensure_ascii=False) for it in items) + '\n ]\n}\n')
    idx = os.path.join(dst, 'tales.json')
    have = set(json.load(open(idx))) if os.path.isfile(idx) else set()
    json.dump(sorted(have | {a.tale}), open(idx, 'w'))
    lines = {g[1] for g in segs}; lines_hit = {c['seg'][1] for c in tt if c['seg']}
    rep = {'tale': a.tale, 'voiceClips': {'tt': len(tt), 'tale': len(segs), 'matched': found}, 'lines': {'tale': len(lines), 'matched': len(lines_hit)},
           'items': collections.Counter(it['why'].split(' ')[0] for it in items), 'files': len(files),
           'kb': round(sum(os.path.getsize(os.path.join(src, 'sounds', r)) for r in files) / 1024),
           'dropped (in cut lines)': dict(dropped), 'merged (one sound twice at once)': merged,
           'beds': {'lengthened': lengthened, 'night scenes': sorted(night, key=keys.index), 'night beds added': added},
           'words': {**wrep, 'log': wlog}, 'unplayed': dict(unplayed), 'notLoadedIn톡톡': dict(notloaded), 'out': path}
    print(json.dumps(rep, ensure_ascii=False))
    return 0 if lines and len(lines_hit) >= 0.9 * len(lines) else 1   # a chorus line is one 톡톡 play but a seg per voice here


if __name__ == '__main__':
    sys.exit(main())
