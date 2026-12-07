#!/usr/bin/env python3
"""copy_sounds.py - the native tales' sound library: a subset of this repo's game/audio, as mp3 for every browser.

    python3 tools/native/copy_sounds.py

Reads game/audio/sound_catalog.json (never writes under game/), takes the ids listed in SOUNDS / MUSIC below plus the
paper flaps in game/audio/paper, encodes each file to mp3 128 kbit/s (Safari / WKWebView decode no Vorbis; the existing
three.js pack does the same) into threejs/public/native/sound/ and writes sound/manifest.json:

    { "<id>": { "files": ["x.mp3", ...], "dur": [seconds of the source, ...], "gain_db": catalog gain, "bus": "SFX|Ambience|Music",
                "loop": bool, "source": "game/audio/..." } }

dur is the SOURCE length: a looping mp3 is looped over [1105 samples, 1105 samples + dur] (the LAME encoder delay), the
way threejs/src/audio.js does it, so the seam stays where the source put it. Add an id here when a tale needs it.
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..'))
AUDIO = os.path.join(REPO, 'game', 'audio')
OUT = os.path.join(REPO, 'threejs', 'public', 'native', 'sound')

SOUNDS = ['amb.breeze', 'amb.birds_day', 'amb.gust', 'spk.bird_finch', 'spk.bird_robin', 'foot.pig.grass', 'ui.pop', 'wc.bubble',
          'wc.boing', 'tn.squeak', 'rp.slide', 'house.brick_hold', 'wolf.flop', 'build.brick', 'sm.scurry', 'tn.rustle',
          'wg.snore', 'wg.tiptoe', 'wg.pop', 'sm.paper_rustle']
MUSIC = ['home', 'wolf', 'build']
PAPER = {'paper.flap_up': ['flap_up_1.wav', 'flap_up_2.wav', 'flap_up_3.wav', 'flap_up_4.wav', 'flap_up_5.wav', 'flap_up_6.wav'],
         'paper.fold_down': ['fold_down_1.wav', 'fold_down_2.wav', 'fold_down_3.wav', 'fold_down_4.wav'],
         'paper.pat': ['pat_1.wav', 'pat_2.wav', 'pat_3.wav']}
LOOPS = {'amb.breeze', 'amb.birds_day'}


def seconds(path):
    return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                      capture_output=True, text=True, check=True).stdout.strip()), 4)


def encode(src, name):
    dst = os.path.join(OUT, name)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ar', '48000', '-codec:a', 'libmp3lame', '-b:a', '128k', dst], check=True)
    return name


def main():
    cat = json.load(open(os.path.join(AUDIO, 'sound_catalog.json'), encoding='utf-8'))
    os.makedirs(OUT, exist_ok=True)
    man = {}

    def add(sid, files, gain, bus, loop):
        names, durs = [], []
        for f in files:
            if not os.path.isfile(f): sys.exit(f'copy_sounds: missing {f}')
            names.append(encode(f, os.path.splitext(os.path.basename(f))[0] + '.mp3')); durs.append(seconds(f))
        man[sid] = {'files': names, 'dur': durs, 'gain_db': gain, 'bus': bus, 'loop': loop,
                    'source': [os.path.relpath(f, REPO) for f in files]}

    res = lambda p: os.path.join(AUDIO, p.replace('res://audio/', ''))
    for sid in SOUNDS:
        s = cat['sounds'].get(sid) or sys.exit(f'copy_sounds: {sid} is not in the catalog')
        add(sid, [res(p) for p in s['files']], s.get('gain_db', 0), s.get('bus', 'SFX'), sid in LOOPS)
    for mid in MUSIC:
        m = cat['music'].get(mid) or sys.exit(f'copy_sounds: music {mid} is not in the catalog')
        add('music.' + mid, [res(m['file'])], m.get('gain_db', 0), 'Music', bool(m.get('loop')))
    for sid, files in PAPER.items():
        add(sid, [os.path.join(AUDIO, 'paper', f) for f in files], -8, 'SFX', False)
    json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    size = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    print(f'{len(man)} sounds, {sum(len(v["files"]) for v in man.values())} files, {size / 1e6:.2f} MB -> {os.path.relpath(OUT, REPO)}')


if __name__ == '__main__':
    main()
