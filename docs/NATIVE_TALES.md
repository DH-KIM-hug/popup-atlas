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
| `threejs/public/native/sound/` | a subset of `game/audio` as mp3, plus `manifest.json` (`tools/native/copy_sounds.py`); `tt/`: 톡톡's music and effects the tales use (`music/`, `sfx/`, `animals/`, its `CREDITS.md`) and `tales.json`, the tales that have a `sound.json` |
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

## Cuts and imports per tale

`tools/native/import_read.py <tale>` reads `tools/native/tale_cuts.json` and then `tools/native/cuts/<tale>.json`, whose
keys win: `scenes` and `lines` (exact texts) left out (quizzes, counting, morals), `build` (the scenes staged so far;
absent = all), `clips` (a line text -> a 톡톡 clip path, or a list with one per seg, for a line the narration table
lacks). One file per tale, so tales built at the same time never edit one table. `--allow-missing` drops a line with
no recording and prints it as SKIPPED (elves_shoemaker 2, gingerbread 2, red_hen 7 on the first import). Some 톡톡
scripts leave out a seg's direction or a scene's set or card; the importer fills them with null (card: the key).

## Sound and lines from 톡톡

The user expects every tale's lines, music and effects to be 톡톡 동화극장's, and to follow 톡톡 as it changes
(2026-12-08). The 톡톡 repo is read only.

- `tools/native/tt_capture.py <tale>` serves the 톡톡 repo on a local port, opens `tales/<tale>/index.html?read=1` in
  headless Chrome (muted), presses 읽어 주기 and logs every AudioFX call (sfx, bgm, ambient, music, animal, sting,
  the named sounds), every stop / dip / setVol on a music handle and every voice clip, in real time (4 to 9 minutes),
  to `artifacts/native/<tale>/tt_trace.json`.
- `tools/native/tt_sound.py <tale>` pins each sound to the voice clip it played with (`{at: line id, k: 's0', off}`),
  or in a gap to the nearer clip, or after 톡톡's page turn to the new scene's start (`{scene, off}`), keeping the gap
  (lo, hi, frac) so a shorter gap here squeezes it. Sounds inside a line this tale cut are dropped. It writes
  `tales/<tale>/sound.json`, copies the files to `sound/tt/` and lists the tale in `sound/tt/tales.json`.
  Synthesized 톡톡 sounds with no file (note, tone, jingle, miss, fanfare ...) are reported as `unplayed`.
- `lib/director.js` plays `sound.json` in place of the tale's own `D.sound` / `D.loop` calls (they are still checked
  against the manifest; `?ownsound` plays them instead). One-shots can carry a start offset, a cut and fades; music
  loops carry 톡톡's dips and volume changes; the duck is 톡톡's (-6.9 dB). `tools/native/mix_audio.py` mixes the same.
- `tools/native/tt_sync.py [tale ...] --jobs 5` does both for many tales and runs `check_lines.py --source`, which
  shows a line 톡톡 rewrote and a line whose recording 톡톡 re-trimmed (`_t1` clips) or re-recorded (`newClips`).
  Re-import it with `import_read.py <tale>`: a reworded line or a new clip keeps its id (safe); an added or removed
  line shifts the ids the staging uses, so look first. Then run `tt_sound.py <tale>` again (the pins name clips).
- The capture serves the 톡톡 repo itself; the page preloads about a hundred files at once, so the server's backlog is
  raised (Python's default of 5 reset most requests: the read button stayed hidden, sounds were not loaded when
  called, and 톡톡 asked for its music again every second). `tt_sound.py` reports calls that found no loaded file
  (`notLoadedIn톡톡`); if music or a bed is among them, capture that tale again.
- A chorus (`playTogether`, every voice at once) counts as one voice event on its first voice's seg; the report's
  `lines` (matched / this tale's lines) is what passes or fails (90 %).
- The capture ends on `window.__READ.done` or on 톡톡's end screen (`#endScreen` shown): elves_shoemaker reads with its
  own scene code and never makes `window.__READ`.
- In the player (`lib/director.js`): a run of one-shots that came at most 1.5 s apart in one gap keeps 톡톡's rhythm
  instead of being squeezed with the gap (three thuds 0.3 s apart stay 0.3 s apart), going on under the next line for
  at most 2.5 s (the rest is left out); the same file twice at one instant is played once (`tt_sound.py` merges it);
  effects starting within 0.12 s of each other whose file peaks (`pk`) times gains sum past 1 are turned down
  together, so no tale clips (`mix_audio.py` peak, 2026-12-09: highest -0.3 dBFS, 30 tales). Tales that pick a round at random in 톡톡
  (byeoljubu, red_hen, witch_candy) are captured with the round the tale stages (`--mix`).
- Beds (user 2026-12-13: "팝업 자체의 배경음도 넣어야할거같은데"): 톡톡 lays a place's bed (birds, crickets, waves, rain,
  a stream, winter wind) under a scene's first seconds only; `tt_sound.py` runs it on to the scene's end, 3 dB lower
  after 톡톡's own stop, unless 톡톡 changes the bed within the scene. Beds tied to an action (a pot, a loom, steps in
  leaves) keep 톡톡's stop. A night scene (its key says night, its first line sets the night, its second says it is
  dark, or 톡톡's last bed there is crickets) without a bed of 톡톡's gets 톡톡's crickets, except in a wintry tale
  (two or more scenes with snow, winter or Christmas). `sound.json` lists the night scenes (`night`).
- Sounds the narration names (user 2026-12-13: "부엉이 부엉부엉 울때 ... 부엉이 소리가 들린다던지 그런게 하나도 없네?"):
  a narrator seg that says 부엉부엉, 꼬끼오, 멍멍, 야옹, 꿀꿀, 개굴, 히힝, 꽥, 어흥, 짹짹, 댕댕 / 뎅, 딸랑, 드르렁 / 쿨쿨,
  풍덩 / 첨벙, 휘잉 (wind) or 똑똑 두드 gets that sound from 톡톡's files next to the word, without stopping the story
  (user: "쉬지 않고 겹치게"): 0.15 s after the seg, running on under the next line, or, when the word opens the seg,
  0.6 s before it (squeezed into a shorter gap). A matching 톡톡 sound already in the gap before or after is enough;
  one 톡톡 starts together with the narration (where the voice hides it: bremen's and hansel's owls) is moved there.
  Long files (a rooster, a bell) play 2.2 s and fade. No 톡톡 file for a magpie's 까악, so none is added.
- The pop-up's own sounds (user 2026-12-13: "효과음 좀 섞여도되지 않나..?", "동시에 나오는 곳은 조정해야지.. 문소리
  같은건 그런데 나머진 다 넣어줘"): with a `sound.json` the tale's own `D.sound` / `D.loop` calls play too, 3 dB down
  (steps 0 dB), except its music (two songs at once). An own effect is left out where 톡톡 has an effect within 0.3 s
  of it, or one of the same kind (its file name: snore, pop, thud, wind ...) within 1 s: one thing, one sound. Its
  footsteps stay out of runs of 톡톡's own steps; its day birds stay out of night scenes and of scenes 톡톡's birds
  fill. `window.__tale.ownLeft()` lists what was left out; `?ownsound` plays the tale's own sounds only.

## On the shelf

`build/native_venv/bin/python tools/native/covers.py [TALE[@SECONDS] ...]` shoots each tale's cover (a frame of the
film, by default the middle of its first scene, cropped to the board's 1217:1293) to `tales/<id>/cover.webp` and
writes `native/shelf.json`. `threejs/src/app.js` appends those books after the exported tales; a native book opens
`native/index.html?tale=<id>&embed` in an iframe over the shelf. The shelf tap resumes the player's AudioContext (the
one gesture iOS needs) and the native director plays on it (`&embed`: the bytes are copied into the parent's realm
before decoding), so the film starts with no second tap, as the user asked (no taps from the shelf tap to the end).
책장 and 다른 동화 close the iframe and stop its sound. Opened on its own (no `&embed`), the page keeps its start card.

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

## The 30 tales (2026-12-08)

Built in one afternoon by 30 parallel agents, one tale each, from the brief in this doc's sections above (the
lion_mouse files as the template; each agent wrote only its own tale folder and cuts file; the main session committed,
shot covers and deployed). Every tale plays straight through, check_lines passes on all 30, GPU memory 457-694 MB,
no page errors. Download per tale 2.0-9.7 MB, 158 MB for all 30 (almost all voice). Each agent's report listed what
still looks off and the sounds it wished for; the common ones:

- People are flat paper models: seen edge-on they read as thin strips (walks across the frame, turns), and a back is a
  plain card. Sitting and lying poses are rough in several tales.
- Some narration lines frame the place, not the person they name; a few heads are cut by the frame edge on lines
  where that person is not speaking (check_lines only checks speakers).
- Doors in some sets are printed, so people appear at them; between sets some characters jump instead of walking.
- With a `sound.json` a tale plays 톡톡's music and effects and, under them, its own sounds but its music (see "Sound
  and lines from 톡톡"; paper about 12 dB and steps about 24 dB below 톡톡's effects). `?ownsound` plays the tale's own
  sounds only, as before 톡톡's.
- lib/camera.js: a shot aimed at a character keeps following it after the next shot starts, so a character parked
  off stage pulls the lens (princess_pea worked round it in its staging). Worth fixing in lib.
- Alternate versions in 톡톡 (byeoljubu's three doors, red_hen's three dishes) keep one version.

## Known limits

- christmas has no read-aloud script or recordings: not built (it needs new recording, the user's call).
- Every set is built at load and stays resident, so memory grows with sets (the largest tale is 694 MB). Building a set
  when its scene comes and disposing it after would leave more room on older iPads.
- Old voice clips stay in a tale's voice/ after a re-import that cut lines (import_read.py copies, never deletes).
- Films (render.py) were not rendered for the new tales; the deployed shelf is the way to watch them.
