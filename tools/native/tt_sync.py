#!/usr/bin/env python3
"""tt_sync.py - follow 톡톡 동화극장: capture its read-aloud sound for many tales and turn each into sound.json.

    build/native_venv/bin/python tools/native/tt_sync.py [tale ...] [--jobs 4] [--src ~/projects/2026/patjuk-game]

With no tale, every native tale that has a script.json. Runs tools/native/tt_capture.py (real time: 4 to 9 minutes a
tale, --jobs at once, each in its own headless Chrome) and then tools/native/tt_sound.py, and checks the lines with
tools/native/check_lines.py --source, so a line 톡톡 rewrote shows up here (re-import it with tools/native/import_read.py;
a removed or added line shifts the line ids the staging uses: look before re-importing). Tales that pick a round at
random in 톡톡 (byeoljubu, red_hen, witch_candy) are captured with the round this tale stages (?mix=).
Writes artifacts/native/tt_sync.json (one row per tale) and prints it.
"""
import argparse, concurrent.futures as cf, json, os, subprocess, sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
NATIVE = os.path.join(REPO, 'threejs', 'public', 'native')
PY = os.path.join(REPO, 'build', 'native_venv', 'bin', 'python')


def mix_of(tale, src):
    """The rounds this tale stages, for 톡톡's ?mix= (scene keys end in the round's key: R07_gate_mid, R04_pumpkin_r1)."""
    rs = json.load(open(os.path.join(src, 'tales', tale, 'read_script_el.json'), encoding='utf-8'))
    keys = (rs.get('variants') or {}).get('keys') or []
    if not rs.get('rounds') or not keys: return ''
    sc = json.load(open(os.path.join(NATIVE, 'tales', tale, 'script.json'), encoding='utf-8'))['scenes']
    got = []
    for s in sc:
        if not s.get('staged', True): continue
        for k in keys:
            if (s['key'].endswith('_' + k) or ('_' + k + '_r') in s['key']) and k not in got: got.append(k)
    return ','.join(got)


def one(tale, src):
    row = {'tale': tale}
    mix = mix_of(tale, src)
    cmd = [PY, os.path.join(REPO, 'tools', 'native', 'tt_capture.py'), tale, '--src', src] + (['--mix', mix] if mix else [])
    for attempt in (1, 2):                                # a page that loaded too slowly next to the others: once more
        r = subprocess.run(cmd, capture_output=True, text=True)
        last = (r.stdout.strip().splitlines() or [''])[-1]
        try: cap = json.loads(last)
        except Exception: cap = {'error': (r.stderr or r.stdout)[-400:]}
        if cap.get('done'): break
    row['capture'] = {k: cap.get(k) for k in ('done', 'seconds', 'said', 'lines', 'fx', 'unknown', 'timeouts', 'pageErrors', 'error') if k in cap}
    if mix: row['mix'] = mix
    if cap.get('done'):
        r = subprocess.run([PY, os.path.join(REPO, 'tools', 'native', 'tt_sound.py'), tale, '--src', src], capture_output=True, text=True)
        try: row['sound'] = json.loads((r.stdout.strip().splitlines() or [''])[-1])
        except Exception: row['sound'] = {'error': (r.stderr or r.stdout)[-400:]}
    r = subprocess.run([PY, os.path.join(REPO, 'tools', 'native', 'check_lines.py'), tale, '--source', src], capture_output=True, text=True)
    row['lines'] = 'PASS' if r.returncode == 0 else [l for l in r.stdout.splitlines() if 'FAIL' in l or 'differ' in l.lower()][:6]
    print(json.dumps(row, ensure_ascii=False), flush=True)
    return row


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('tales', nargs='*'); ap.add_argument('--jobs', type=int, default=4); ap.add_argument('--src', default='~/projects/2026/patjuk-game')
    a = ap.parse_args()
    src = os.path.expanduser(a.src)
    tales = a.tales or sorted(t for t in os.listdir(os.path.join(NATIVE, 'tales')) if os.path.isfile(os.path.join(NATIVE, 'tales', t, 'script.json')))
    with cf.ThreadPoolExecutor(a.jobs) as ex: rows = list(ex.map(lambda t: one(t, src), tales))
    out = os.path.join(REPO, 'artifacts', 'native', 'tt_sync.json')
    json.dump(rows, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    bad = [r['tale'] for r in rows if not (r.get('capture') or {}).get('done')]
    print(json.dumps({'tales': len(rows), 'captureFailed': bad, 'linesDiffer': [r['tale'] for r in rows if r['lines'] != 'PASS'], 'out': out}, ensure_ascii=False))
    return 1 if bad else 0


if __name__ == '__main__':
    sys.exit(main())
