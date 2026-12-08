# Native tales (papercraft, built in code)

The remaining tales are built directly in three.js with xikhar's papercraft kit, not exported from Godot. This
follows the user's 2026-12-08 request: "나머지 동화도 다 만들어줘. 식카르의 스킬 잘 써서".
- Tales play straight through, with no taps.
- Script and voice come from the 톡톡 동화극장 read-aloud scripts (`tales/<id>/read_script_el.json`) and their
  recordings, so nothing is re-recorded.

**Trial.** 「사자와 생쥐」 (lion_mouse), Phase A: scenes R01–R04, about 154 s, everything in code with no generated
images.

**Open decision.** The user is choosing between:
- sets in code with GPT-drawn character cards (matches the existing 8 tales), or
- everything in code (faster; the characters read as paper toys).

Compare: `artifacts/native/lion_mouse/compare_existing.jpg` and `phaseA.mp4` (artifacts are git-ignored).

## Layout

| Path | What |
| --- | --- |
| `threejs/public/native/index.html` | the page. `?tale=<id>` loads `tales/<id>/tale.js`. The caption strip, scene tab and chip buttons copy the exported player's, so both kinds of tale look alike. |
| `threejs/public/native/vendor/` | three r187 (MIT, `three-LICENSE.txt`). With the import map, the page runs offline. |
| `threejs/public/native/kit/` | the papercraft kit, byte-identical copies (MIT, `kit/LICENSE.txt`, `kit/README.txt`). Never patched: a tale changes its behaviour only from outside (below). |
| `threejs/public/native/lib/` | shared plumbing (next section) |
| `threejs/public/native/sound/` | a subset of `game/audio` as mp3, plus `manifest.json` (`tools/native/copy_sounds.py`) |
| `threejs/public/native/tales/<id>/` | one tale: `tale.js` (paper spec + harness setup), `world.js` (sets), cast models (`lion.js`, `mouse.js`), `staging.js` (what happens when), `script.json` + `voice/` (imported) |
| `tools/native/` | import, checks, stills, sheets, film (see Checks) |
| `artifacts/native/<id>/` | review output (ignored by git) |

## How a tale is built

1. **Script.** `python3 tools/native/import_read.py <tale>`:
   - reads the 톡톡 read script and its clip map (read-only);
   - applies `tools/native/tale_cuts.json` (scenes and lines the book leaves out: quizzes, counting, morals);
   - measures every clip and copies it to `voice/`;
   - writes `script.json`.
2. **Clock.** `lib/director.js` turns `script.json` into one deterministic timeline:
   - gaps follow 톡톡 read mode: 700 ms between lines, 1500 ms at a scene end;
   - the tale adds its own pads and scene leads.
   - Pictures step at a fixed 1/60 s. Sound is scheduled once on the audio clock, and live playback follows the audio
     clock, so picture and voice cannot drift.
   - `?capture` turns off sound and the start card; tools drive `window.__papercraft.step` and read `window.__tale`.
3. **Staging.** All staging is a pure function of tale time, so a capture at T, a seek to T and live play all show the
   same picture:
   - `lib/tracks.js`: keys read at time t;
   - `lib/stage.js`: sets that rise or fold in waves on the kit's hinges;
   - `lib/camera.js`: one continuous camera path built from shots;
   - `lib/actor.js`: paper-actor helpers, with replacement face cards per expression and a clipping check.
4. **Cast.** Each character is a small 3D paper model, not one flat card (papercraft `mechanisms.md` §12):
   - folded volumes and T-cards;
   - limbs on pivots;
   - one replacement face card per expression.

## What a tale adjusts in the kit (from outside)

lion_mouse's lens comes within 6–30 units of the cards; the kit is tuned for about 66. So `tale.js`:
- calls `setPrintScale(1.5)`;
- flattens the print tooth to 30 % before the first print;
- redraws the harness paper sheet finer and quieter (fibres 0.9, mottle 0.02, grain 0.018, tooth 0.02, tile 1.3
  units). Up close, the default reads as plush.

`world.js` passes `edge` to `H.popup` per set: 0.05 on the savanna, 0.025 in the grass. The harness default (0.08)
printed a wide cream band round every grass blade, plus a pale blob in every notch, in the macro shots. That reads as
a sticker rim, which the user's rules forbid.

## Run and check

- **Live:** serve `threejs/public` (e.g. `npx vite` in `threejs/`) and open `/native/?tale=lion_mouse`.
  - `&t=SEC` starts there; `&hud` shows the clock and fps; `&test` shows the test card.
  - The start card is the one tap: it unlocks sound.
- **Python tools** run with `build/native_venv/bin/python` (Playwright + system Chrome):
  - `check_lines.py <tale>`:
    - every seg's clip is on disk;
    - the text matches 톡톡 minus the cuts;
    - every seg starts once, in order, within one step;
    - no voice overlaps;
    - the speaker is on screen and sharp.
  - `shoot.py <tale> NAME@SEC ...`: stills.
  - `sheets.py <tale> lines|times|expressions`: contact sheets.
  - `render.py <tale> --out FILE.mp4 --mb 26`: the film frame by frame with the offline mix (`mix_audio.py`). About
    3 minutes for Phase A.
- **iPad playthrough:** `node tools/native/play_ipad.mjs <tale>` plays it in WebKit at 1180×820 @2x and writes
  `play_ipad.json`.
  - Phase A: 154.4 s, 31 segs in order (worst start error 28 ms), median 58.8 fps (p5 55.6), no page errors.

## Size and memory (measured 2026-12-08, lion_mouse Phase A)

Download per tale, against the 8 exported tales (`threejs/public/data/tales/*.size.json`, wire bytes):

| | pictures | motion | voice + sound | per tale |
|---|---|---|---|---|
| exported tale (Godot export, GPT-drawn cards), mean of 8 | 12.5 MB textures | 13.0 MB recorded | 10.1 MB | 35.6 MB |
| native lion_mouse | 163 KB of code (53 KB gzip) for sets, cast and staging together | (in the code) | 3.8 MB voice: 60 clips, 235 s, every line of the tale, mp3 128 kbps mono | about 4 MB |

Shared once by every native tale: three r187 2.1 MB (420 KB gzip), kit + lib 0.4 MB (140 KB gzip), sound effects
and music 3.2 MB. The voice is nearly all of a native tale; at 64 kbps mono it would halve (not done, not listened to).
30 tales: about 120 MB in code, about 1.1 GB as exported tales.

GPU memory while it plays (iPad landscape, 2360x1640 drawing buffer; the same parts THREEJS.md counts): about 680 MB,
the same range as the exported tales (536–673 MB). Code saves download, not memory, because every card is printed into
its own canvas texture at load: 800 textures, 333 MB with mipmaps. Then render targets 320 MB (scene 4x MSAA half-float,
DOF half-float, the 4096² shadow map) and geometry 22 MB. Every set is built up front and stays resident for the whole
film, so each added set adds its prints. Before the whole tale (R06–R08: night_net, morning) goes on the shelf: build a
set when its scene comes and dispose it after it folds, and consider a 2048² shadow map and no MSAA under the DOF.
Measured with a read-only Playwright walk of `__papercraft.scene` / `post` (textures by size with mipmaps, attribute
buffers, render targets); the script is not kept.

## Known limits

- Phase A only. R05 is cut (a counting scene) and R06–R08 are not staged yet. The page is not on the player's shelf
  (`threejs/src` is untouched).
- `threejs/public` is copied into the vite build, so the next `tools/threejs/deploy.sh` publishes this page unlinked at
  `/three/native/`.
- The characters are simple, toy-like paper models. Whether to keep them or use GPT-drawn character cards is the
  user's open decision (above).
