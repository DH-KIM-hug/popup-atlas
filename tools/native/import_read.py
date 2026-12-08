#!/usr/bin/env python3
"""import_read.py - 톡톡 동화극장 read script -> a native tale's script.json (+ its voice clips).

    python3 tools/native/import_read.py <tale> [--src ~/projects/2026/patjuk-game] [--out threejs/public/native/tales]

Reads (never writes) the 톡톡 repo:
    tales/<tale>/read_script_el.json     scenes -> lines -> segs [speaker, text, emotion, direction], before / after verbs
    tales/<tale>/read_narration_el.js    line text -> clip path, or a list of clip paths (one per seg, in order)
    tales/<tale>/narration_el.js         VOICE_LINES: the extra shouts the script calls with vo:<id>
Applies tools/native/tale_cuts.json and tools/native/cuts/<tale>.json (its keys win) (scenes and lines the book leaves out: quizzes, counting, morals), measures every
clip with ffprobe / ffmpeg (length, the voiced span, a 30 Hz loudness envelope for the mouth), copies the clips to
<out>/<tale>/voice/ and writes <out>/<tale>/script.json:

    { tale, title, source, gaps: { line, scene, seg }, scenes: [ { key, card, set, enter, staged, lines: [ { id, text,
      before, after, segs: [ { who, text, emotion, direction, clip, dur, lead, tail, env } ] } ] } ], vo: { id: {clip, dur} },
      cut: { scenes, lines } }

dur = the clip's length in seconds (the timeline is built from it); lead / tail = silence before the first and after
the last voiced sample (above -45 dBFS); env = RMS per 1/30 s, 0..9 as one digit each (a mouth opens on the loud ones).
No paid service is called and nothing is recorded: a line without a recording is an error.
"""
import argparse, json, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
ENV_HZ = 30


def js_objects(path):
    """The object literals of `Object.assign(NAME, {...});` in a 톡톡 narration file, by NAME."""
    src = open(path, encoding='utf-8').read()
    out = {}
    for m in re.finditer(r'Object\.assign\((\w+),\s*', src):
        i = m.end(); depth = 0; j = i; in_str = False; esc = False
        while j < len(src):
            ch = src[j]
            if in_str:
                if esc: esc = False
                elif ch == '\\': esc = True
                elif ch == '"': in_str = False
            elif ch == '"': in_str = True
            elif ch == '{': depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0: j += 1; break
            j += 1
        out.setdefault(m.group(1), {}).update(json.loads(src[i:j]))
    return out


def probe(path):
    """(seconds, lead, tail, env digits) of a clip: decoded once to 16 kHz mono float."""
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype='<f4')
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True, check=True).stdout.strip())
    n = int(16000 / ENV_HZ)
    k = max(1, len(x) // n)
    rms = np.sqrt(np.mean(x[:k * n].reshape(k, n) ** 2, axis=1) + 1e-12)
    voiced = np.nonzero(np.abs(x) > 10 ** (-45 / 20))[0]
    lead = float(voiced[0] / 16000) if len(voiced) else 0.0
    tail = float(max(0.0, dur - voiced[-1] / 16000)) if len(voiced) else 0.0
    peak = float(np.percentile(rms, 95)) or 1.0
    env = ''.join(str(int(min(9, round(9 * min(1.0, v / peak))))) for v in rms)
    return round(dur, 3), round(lead, 3), round(tail, 3), env


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('tale')
    ap.add_argument('--src', default=os.path.expanduser('~/projects/2026/patjuk-game'))
    ap.add_argument('--out', default=os.path.join(REPO, 'threejs', 'public', 'native', 'tales'))
    ap.add_argument('--allow-missing', action='store_true', help='drop a line that has no recording (listed as SKIPPED) instead of failing')
    a = ap.parse_args()
    src_tale = os.path.join(a.src, 'tales', a.tale)
    script = json.load(open(os.path.join(src_tale, 'read_script_el.json'), encoding='utf-8'))
    clips = js_objects(os.path.join(src_tale, 'read_narration_el.js')).get('NARRATION_CLIPS', {})
    shouts = js_objects(os.path.join(src_tale, 'narration_el.js')).get('VOICE_LINES', {})
    cuts = json.load(open(os.path.join(HERE, 'tale_cuts.json'), encoding='utf-8')).get(a.tale, {})
    own = os.path.join(HERE, 'cuts', a.tale + '.json')   # one file per tale: tales made in parallel never edit one table
    if os.path.exists(own): cuts = {**cuts, **json.load(open(own, encoding='utf-8'))}
    cut_scenes, cut_lines, build = set(cuts.get('scenes', [])), set(cuts.get('lines', [])), cuts.get('build')
    clips.update(cuts.get('clips', {}))   # line text -> a 톡톡 clip path (or a list, one per seg) the narration table lacks
    out_dir = os.path.join(a.out, a.tale); voice_dir = os.path.join(out_dir, 'voice')
    os.makedirs(voice_dir, exist_ok=True)
    seen, problems, used_cut_lines = {}, [], set()

    def take(rel):
        """Copy one clip (read from the 톡톡 repo) and measure it once."""
        name = os.path.basename(rel)
        if name not in seen:
            p = os.path.join(a.src, rel)
            if not os.path.isfile(p):
                problems.append(f'missing recording: {rel}'); return None
            shutil.copyfile(p, os.path.join(voice_dir, name))
            seen[name] = probe(p)
        dur, lead, tail, env = seen[name]
        return {'clip': f'voice/{name}', 'dur': dur, 'lead': lead, 'tail': tail, 'env': env}

    scenes = []
    for sc in script['scenes']:
        if sc['key'] in cut_scenes: continue
        lines = []
        for k, ln in enumerate(sc['lines']):
            if ln['text'] in cut_lines: used_cut_lines.add(ln['text']); continue
            rec = clips.get(ln['text'])
            if rec is None:
                if a.allow_missing: print(f'SKIPPED {sc["key"]} line {k + 1} (no recording): {ln["text"]}'); continue
                problems.append(f'{sc["key"]} line {k + 1} has no recording: {ln["text"]}'); continue
            rec = rec if isinstance(rec, list) else [rec]
            if not ln['segs']:   # a chorus line listed with no segs (red_hen): one seg per clip, the speaker from the clip's name
                ln = {**ln, 'segs': [[os.path.basename(r).split('_')[0], ln['text'], None, None] for r in rec]}
            if len(rec) != len(ln['segs']):
                problems.append(f'{sc["key"]} line {k + 1}: {len(ln["segs"])} segs but {len(rec)} clips'); continue
            segs = []
            for seg, rel in zip(ln['segs'], rec):
                who, text, emotion, direction = (list(seg) + [None] * 4)[:4]   # some scripts leave out the direction
                c = take(rel)
                if c: segs.append({'who': who, 'text': text, 'emotion': emotion, 'direction': direction, **c})
            lines.append({'id': f'{sc["key"]}:{len(lines) + 1}', 'text': ln['text'], 'before': ln.get('before', []), 'after': ln.get('after', []), 'segs': segs,
                          **({'simultaneous': True} if ln.get('simultaneous') or ln.get('src') == 'chorus' else {})})   # a chorus: the director starts every seg with the line
        scenes.append({'key': sc['key'], 'card': sc.get('card') or sc['key'], 'set': sc.get('set'), 'enter': sc.get('enter', []),
                       'staged': (sc['key'] in build) if build is not None else True, 'lines': lines})
    # a cut line the source no longer has is a stale cut (톡톡 dropped its spoken morals on 2026-12-08), not a fault; if 톡톡
    # reworded a line the book cuts, the new wording comes in as a line: compare the line count with the last import
    for t in sorted(cut_lines - used_cut_lines): print(f'NOTE stale cut (the source no longer has this line): {t}')
    for k in cut_scenes - {s['key'] for s in script['scenes']}: problems.append(f'cut scene not found in the script: {k}')
    vo = {}
    for sc in script['scenes']:
        for ln in sc['lines']:
            for verb in ln.get('before', []) + ln.get('after', []):
                if verb.startswith('vo:') and verb[3:] not in vo:
                    rel = shouts.get(verb[3:])
                    rel = rel[0] if isinstance(rel, list) else rel
                    c = take(rel) if rel else None
                    if c: vo[verb[3:]] = c
    if problems:
        for p in problems: print('PROBLEM', p)
        sys.exit(1)
    doc = {'tale': a.tale, 'title': script['title'], 'source': f'톡톡 동화극장 tales/{a.tale}/read_script_el.json (voices: audio/el/{a.tale}/)',
           'gaps': {'line': 0.7, 'scene': 1.5, 'seg': 0.12}, 'envHz': ENV_HZ, 'scenes': scenes, 'vo': vo,
           'cut': {'scenes': sorted(cut_scenes), 'lines': sorted(cut_lines)}}
    json.dump(doc, open(os.path.join(out_dir, 'script.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    n_lines = sum(len(s['lines']) for s in scenes); n_segs = sum(len(l['segs']) for s in scenes for l in s['lines'])
    print(f'{a.tale}: {len(scenes)} scenes, {n_lines} lines, {n_segs} segs, {len(seen)} clips copied to {os.path.relpath(voice_dir, REPO)}')
    for s in scenes:
        t = sum(sg['dur'] for l in s['lines'] for sg in l['segs'])
        print(f'  {s["key"]:14s} {str(s["card"]):10s} set={str(s["set"]):10s} lines={len(s["lines"]):2d} voice={t:6.2f} s staged={s["staged"]}')
    print('  cut:', sorted(cut_scenes), [t[:18] + '…' for t in sorted(cut_lines)])


if __name__ == '__main__':
    main()
