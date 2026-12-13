// native tales / director: one deterministic timeline for a tale that plays straight through.
//
//   script.json (tools/native/import_read.py)  ->  timeline: every line and seg gets its start from the measured clip
//   lengths + the gaps (700 ms between lines, 1500 ms at a scene end, as 톡톡 times its read mode) + the tale's own
//   pads (time an action needs before or after a line) and scene leads (the pop-up fold between two scenes).
//
// Everything hangs on that one clock:
//   - the visuals step in fixed 1/60 s steps (the papercraft harness's clock) and every pose is a function of time
//   - voice, effects, ambience and music are scheduled once, on the audio clock, at their timeline times
//   - live, the audio clock is the master: each frame the film takes as many fixed steps as the audio has advanced,
//     so picture and sound cannot drift; the tab hidden suspends the audio context and with it the film
//   - ?capture: no sound, no start card; capture tools drive window.__papercraft.step and read window.__tale
//
// A tale: const D = await createDirector({ base, staging }); build the world with D.timeline's times; D.attach(H, hooks);
// H.start(); D.ready().
import * as THREE from 'three';

const Q = new URLSearchParams(location.search);
const $ = (id) => document.getElementById(id);
const dB = (v) => Math.pow(10, v / 20);
const MP3_DELAY = 1105;        // LAME encoder delay in samples: a looped mp3 loops over its real samples only

export function buildTimeline(script, staging = {}) {
  const gaps = { line: 0.7, scene: 1.5, seg: 0.12, ...(script.gaps || {}), ...(staging.gaps || {}) };
  const tl = { scenes: [], lines: [], segs: [], byId: {}, gaps };
  let t = staging.opening ?? 2.8;                       // the world rises before the first word
  script.scenes.filter((s) => s.staged).forEach((sc, si) => {
    const lead = si === 0 ? 0 : (staging.leads?.[sc.key] ?? 3.2);
    const S = { key: sc.key, card: sc.card, set: sc.set, enter: sc.enter, index: si, tIn: t, lead, lines: [] };
    t += lead; S.tFirst = t;
    sc.lines.forEach((ln, li) => {
      const pad = staging.pads?.[ln.id] || {};
      t += pad.pre || 0;
      // together: a chorus line (톡톡 `simultaneous`: the sisters, the dwarfs say it at once): every seg starts with the line
      const L = { id: ln.id, scene: S, index: tl.lines.length, text: ln.text, before: ln.before, after: ln.after, t0: t, segs: [], together: !!ln.simultaneous };
      let end = t;
      ln.segs.forEach((sg, k) => {
        if (k && !L.together) t += pad.seg?.[k] ?? gaps.seg;
        const s0 = L.together ? L.t0 : t;
        const G = { ...sg, line: L, k, t0: s0, t1: s0 + sg.dur, mouth: mouthOf(sg.env) };
        if (!L.together) t += sg.dur;
        end = Math.max(end, G.t1); L.segs.push(G); tl.segs.push(G);
      });
      t = Math.max(t, end);
      L.t1 = t; t += pad.post || 0;
      t += li === sc.lines.length - 1 ? gaps.scene : gaps.line;
      S.lines.push(L); tl.lines.push(L); tl.byId[L.id] = L;
    });
    S.tOut = t; tl.scenes.push(S); tl.byId[S.key] = S;
  });
  tl.duration = t + (staging.tail ?? 2.5);
  tl.envHz = script.envHz || 30;
  return tl;
}
// a mouth that opens on the loud samples of the clip's own envelope, held at least 3 samples (0.1 s) either way
function mouthOf(env = '') {
  const raw = [...env].map((c) => (Number(c) >= 4 ? 1 : 0)), out = raw.slice();
  for (let i = 1; i < out.length - 1; i++) if (out[i] !== out[i - 1] && out[i] !== out[i + 1]) out[i] = out[i - 1];
  for (let i = 0; i < out.length;) { let j = i; while (j < out.length && out[j] === out[i]) j++; if (j - i < 3 && i > 0) for (let k = i; k < j; k++) out[k] = out[i - 1]; i = j; }
  return out;
}

export async function createDirector({ base, staging = {}, speakers = {} }) {
  const CAPTURE = Q.has('capture'), MUTE = CAPTURE || Q.has('mute');
  // &embed: opened from the player's shelf in an iframe; the shelf tap resumed the player's AudioContext (iOS needs a
  // gesture), which this page then plays on, so the film starts with no second tap.
  const EMBED = Q.has('embed') && window.parent !== window;
  const url = (p) => new URL(p, base).href;
  const lib = new URL('../../', base);                   // the native folder (sound/, lib/)
  const script = await (await fetch(url('script.json'))).json();
  const manifest = await (await fetch(new URL('sound/manifest.json', lib))).json();
  // 톡톡's own music and effects (tools/native/tt_sound.py writes tales/<tale>/sound.json and lists the tale in
  // sound/tt/tales.json): they replace the tale's D.sound / D.loop calls. ?ownsound plays the tale's own instead.
  const ttList = Q.has('ownsound') ? [] : await fetch(new URL('sound/tt/tales.json', lib)).then((r) => (r.ok ? r.json() : [])).catch(() => []);
  const tt = ttList.includes(script.tale) ? await fetch(url('sound.json')).then((r) => (r.ok ? r.json() : null)).catch(() => null) : null;
  // with 톡톡's sound the pop-up's own sounds play too, mixed under it (user 2026-12-13: "효과음 좀 섞여도되지 않나..?",
  // "팝업 자체의 배경음도 넣어야할거같은데"), all but its music (two songs at once): paper, steps, beds, birds, effects
  const OWN = { 'paper.flap_up': 'paper', 'paper.fold_down': 'paper', 'paper.pat': 'paper', 'sm.paper_rustle': 'paper', 'foot.pig.grass': 'step', 'wg.tiptoe': 'step', 'sm.scurry': 'step',
    'amb.breeze': 'bed', 'amb.birds_day': 'bed', 'amb.gust': 'fx', 'spk.bird_finch': 'fx', 'spk.bird_robin': 'fx' };
  const OWN_DB = { paper: -3, step: 0, bed: -3, fx: -3 };   // under 톡톡's (paper ~12 dB, steps ~24 dB below its effects)
  const DAY_BIRDS = new Set(['amb.birds_day', 'spk.bird_finch', 'spk.bird_robin']);
  // one thing, one sound (user: "동시에 나오는 곳은 조정해야지.. 문소리 같은건"): an effect of the pop-up's own is left out
  // when 톡톡 has an effect within CLASH s of it, or one of the same kind (KIN: its file name) within KIN_S s
  const CLASH = 0.3, KIN_S = 1.0, KIN = { 'wg.snore': /snore|sleepy/, 'wc.boing': /boing|bounce|spring/, 'ui.pop': /pop/, 'wg.pop': /pop/,
    'wc.bubble': /bubble/, 'wolf.flop': /thud|flop|bonk|fall|plop/, 'build.brick': /brick|hammer|stone|thud/, 'house.brick_hold': /brick|hammer|stone|thud/,
    'tn.squeak': /squeak|mouse/, 'rp.slide': /slide|whoosh|swish/, 'tn.rustle': /rustle|leaves/, 'amb.gust': /wind|gust|whoosh/,
    'spk.bird_finch': /bird|chirp|swallow/, 'spk.bird_robin': /bird|chirp|swallow/ };
  const ownKind = (id) => (manifest[id]?.bus === 'Music' ? null : OWN[id] || 'fx');
  const tl = buildTimeline(script, staging);
  const plan = [];                                       // every sound of the film: { url, key, t, dur, gain, bus, loop, stop, fadeIn, fadeOut, rate }
  for (const g of tl.segs) plan.push({ url: url(g.clip), key: g.clip, t: g.t0, dur: g.dur, gain: g.line.together ? 1 / Math.sqrt(g.line.segs.length) : 1, bus: 'Voice', seg: g });
  const picks = {};
  const D = {
    script, timeline: tl, capture: CAPTURE, flags: Q, plan, log: [], speakers, tt, ownSounds: [], ttSteps: [], ttBirds: new Set(), night: new Set(tt?.night || []),
    /** The line with this id ('R02_walk:3'): { t0, t1, segs: [{ who, t0, t1, mouth }] }; D.S(key) the scene. */
    L: (id) => tl.byId[id] || (() => { throw new Error(`director: no line or scene "${id}" in the timeline`); })(),
    /** A time inside a line: at('R02_walk:3', 0.5) = halfway through; at(id, 's1') = the start of its 2nd seg; + offset. */
    at(id, k = 0, off = 0) {
      const L = D.L(id);
      if (typeof k === 'string') { const g = L.segs[Number(k.slice(1))]; return (k[0] === 'e' ? g.t1 : g.t0) + off; }
      return (L.t0 ?? L.tFirst) + ((L.t1 ?? L.tOut) - (L.t0 ?? L.tFirst)) * k + off;
    },
    /** One effect from the sound library (sound/manifest.json) at time t. opts: gain_db (added to the catalog's), rate. */
    sound(id, t, { gain_db = 0, rate = 1, pick = null } = {}) {
      const m = manifest[id]; if (!m) throw new Error(`director: no sound "${id}" in sound/manifest.json (tools/native/copy_sounds.py)`);
      // with 톡톡's sound (sound.json) the pop-up's own effects play under it (OWN above); a step inside a run of 톡톡's own
      // footsteps is left out, so nobody walks twice; no day bird sings at night
      const own = tt ? ownKind(id) : null;
      if (tt && (!own || (own === 'step' && D.ttSteps.some(([a, b]) => t > a - 0.5 && t < b + 0.5)) || (DAY_BIRDS.has(id) && D.night.has(D.sceneAt(t)?.key))
          || (own === 'fx' && plan.some((p) => p.tt && !p.loop && p.bus !== 'Music' && p.bus !== 'Voice' && (Math.abs(p.t - t) < CLASH || (KIN[id] && Math.abs(p.t - t) < KIN_S && KIN[id].test(p.key))))))) {
        D.ownSounds.push({ id, t }); return;
      }
      const i = pick ?? ((picks[id] = (picks[id] ?? -1) + 1) % m.files.length);
      plan.push({ url: new URL('sound/' + m.files[i], lib).href, key: 'sound/' + m.files[i], t, dur: m.dur[i] / rate, gain: dB(m.gain_db + gain_db + (own ? OWN_DB[own] : 0)), bus: m.bus === 'Ambience' ? 'Ambience' : m.bus === 'Music' ? 'Music' : 'SFX', rate });
    },
    /** A looping bed or a music track from t0 to t1, faded in and out. */
    loop(id, t0, t1, { gain_db = 0, fadeIn = 1.5, fadeOut = 2.0 } = {}) {
      const m = manifest[id]; if (!m) throw new Error(`director: no sound "${id}" in sound/manifest.json`);
      const push = (a, b, fi, fo, extra = 0) => plan.push({ url: new URL('sound/' + m.files[0], lib).href, key: 'sound/' + m.files[0], t: a, dur: b - a, src: m.dur[0],
        gain: dB(m.gain_db + gain_db + extra), bus: m.bus === 'Music' ? 'Music' : 'Ambience', loop: true, stop: b, fadeIn: fi, fadeOut: fo });
      if (!tt) { push(t0, t1, fadeIn, fadeOut); return; }
      // with 톡톡's sound: the pop-up's own beds under it, its music never (two songs at once); its day birds stay out of
      // night scenes and of scenes 톡톡's own birds already fill (cut at those scenes' edges, with short fades)
      const own = ownKind(id);
      if (!own) { D.ownSounds.push({ id, t: t0, t1 }); return; }
      if (!DAY_BIRDS.has(id)) { push(t0, t1, fadeIn, fadeOut, OWN_DB[own] ?? OWN_DB.fx); return; }
      let a = null, any = false;
      for (const S of tl.scenes) {
        const s0 = Math.max(t0, S.tIn), s1 = Math.min(t1, S.tOut); if (s1 <= s0) continue;
        const ok = !D.night.has(S.key) && !D.ttBirds.has(S.key);
        if (ok && a == null) a = s0;
        if (!ok && a != null) { push(a, s0, a === t0 ? fadeIn : 1.5, 1.5, OWN_DB.bed); a = null; any = true; }
      }
      if (a != null) { push(a, t1, a === t0 ? fadeIn : 1.5, fadeOut, OWN_DB.bed); any = true; }
      if (!any) D.ownSounds.push({ id, t: t0, t1 });
    },
    /** Who speaks at time t: { who, seg, line, level 0..1, open (the mouth) } or null. Narration counts (who 'nar'). */
    speaking(t) {
      for (const g of tl.segs) if (t >= g.t0 && t < g.t1) {
        const i = Math.min(g.mouth.length - 1, Math.max(0, Math.floor((t - g.t0) * tl.envHz)));
        return { who: g.who, seg: g, line: g.line, level: Number(g.env[i] || 0) / 9, open: !!g.mouth[i] };
      }
      return null;
    },
    /** Every seg sounding at t (a chorus line has several): [{ who, seg, level, open }]. */
    speakingAll(t) {
      const out = [];
      for (const g of tl.segs) if (t >= g.t0 && t < g.t1) {
        const i = Math.min(g.mouth.length - 1, Math.max(0, Math.floor((t - g.t0) * tl.envHz)));
        out.push({ who: g.who, seg: g, line: g.line, level: Number(g.env[i] || 0) / 9, open: !!g.mouth[i] });
      }
      return out;
    },
    lineAt(t) { let cur = null; for (const L of tl.lines) { if (t >= L.t0) cur = L; else break; } return cur; },
    sceneAt(t) { let cur = tl.scenes[0]; for (const S of tl.scenes) { if (t >= S.tIn + S.lead * 0.5) cur = S; else break; } return cur; },
  };
  // voice ducks the music and the ambience about 7 dB: one interval per run of segs closer than 1.1 s
  D.ducks = () => {
    const iv = [];
    for (const g of tl.segs) { const last = iv[iv.length - 1]; if (last && g.t0 - last[1] < 1.1) last[1] = Math.max(last[1], g.t1); else iv.push([g.t0, g.t1]); }
    return iv;
  };
  D.duck = { Music: staging.duck?.Music ?? -7, Ambience: staging.duck?.Ambience ?? -7, attack: 0.12, hold: 0.2, release: 0.55 };
  if (tt) {
    if (tt.duck) Object.assign(D.duck, tt.duck);
    // a pin (tools/native/tt_sound.py): { at: line id, k: 's0' | 'e0', off } a seg's start or end; { scene, off } a scene's
    // start; { t } the film's; lo / hi / frac: the gap it sat in, so a shorter gap here squeezes it in proportion
    const segT = (id, k) => { const L = tl.byId[id], g = L && L.segs && L.segs[Number(String(k).slice(1))]; return g ? (k[0] === 'e' ? g.t1 : g.t0) : null; };
    const when = (a) => {
      if (!a) return null;
      if (a.t != null) return a.t;
      let t = null;
      if (a.scene) { const S = tl.byId[a.scene]; if (S && S.tIn != null) t = S.tIn + (a.off || 0); }
      else { const x = segT(a.at, a.k); if (x != null) t = x + (a.off || 0); }
      if (a.lo && a.hi) {
        const lo = segT(...a.lo), hi = segT(...a.hi);
        if (lo != null && hi != null) { if (t == null || t < lo || t > hi) t = lo + (a.frac ?? 0.5) * (hi - lo); }
        else if (t == null) t = lo ?? hi;
      }
      return t == null ? null : Math.max(0, t);
    };
    const end = tl.duration - 0.3; let lost = 0;
    // a quick run of sounds (쿵, 쿵, 쿵 as the animals land) keeps its rhythm: a one-shot that came at most RUN s after the
    // one before it in 톡톡, in the same gap between lines, follows it by the same time here, however much the gap shrank;
    // a run longer than its gap goes on under the next line, but no more than SPILL s into it (the rest is left out)
    const RUN = 1.5, SPILL = 2.5, sameGap = (a, b) => !!(a && b && a.lo && b.lo && a.hi && b.hi && a.lo.join() === b.lo.join() && a.hi.join() === b.hi.join());
    let prev = null, spilled = 0;
    for (const it of tt.items) {
      const u = new URL('sound/' + it.file, lib).href, key = 'sound/' + it.file;
      if (it.loop) {
        const t0 = when(it.from), t1 = it.to ? when(it.to) : end;
        if (t0 == null || t1 == null || t1 <= t0 + 0.05) { lost++; continue; }
        const env = (it.env || []).map(([a, g, r]) => [when(a), g, r]).filter((e) => e[0] != null && e[0] > t0 && e[0] < t1).sort((x, y) => x[0] - y[0]);
        plan.push({ url: u, key, t: t0, dur: t1 - t0, src: it.src, gain: it.gain, bus: it.bus, loop: true, stop: t1, fadeIn: it.fadeIn ?? 1.5, fadeOut: it.fadeOut ?? 1.5, env, tt: it.why });
      } else {
        let t = when(it.at); if (t == null) { lost++; continue; }
        const inRun = prev && it.tt != null && prev.tt != null && it.tt >= prev.tt && it.tt - prev.tt <= RUN && sameGap(it.at, prev.at);
        if (inRun) t = prev.t + (it.tt - prev.tt);
        prev = { tt: it.tt, at: it.at, t };                // the run goes on from here even when this one is left out
        if (inRun) { const hi = segT(...it.at.hi); if (hi != null && t > hi + SPILL) { spilled++; continue; } }
        const rate = it.rate || 1, dur = it.dur ?? (it.len - (it.off || 0)) / rate;
        plan.push({ url: u, key, t, dur, gain: it.gain, bus: it.bus, rate, off: it.off || 0, fadeIn: it.fadeIn || 0, fadeOut: it.fadeOut || 0, cut: it.dur != null, tt: it.why, pk: it.pk });
      }
    }
    // a pile of effects at one instant (a door and a thud, four animals at once) must not add up past full scale: the
    // file peaks (pk, tools/native/tt_sound.py) times the gains of effects starting within PILE s of each other may sum
    // to 1 at most, else the whole pile is turned down together (a few dB, only there)
    const PILE = 0.12, fx = plan.filter((p) => p.pk && !p.loop && p.bus === 'SFX').sort((a, b) => a.t - b.t);
    for (let i = 0; i < fx.length;) {
      let j = i + 1; while (j < fx.length && fx[j].t - fx[j - 1].t <= PILE) j++;
      const sum = fx.slice(i, j).reduce((v, p) => v + p.gain * p.pk, 0);
      if (j - i > 1 && sum > 1) for (let k = i; k < j; k++) fx[k].gain /= sum;
      i = j;
    }
    if (lost) console.warn(`director: ${lost} 톡톡 sounds lost their line (script changed since tools/native/tt_sound.py)`);
    if (spilled) console.info(`director: ${spilled} 톡톡 sounds left out at the end of runs longer than their gap`);
    // scenes that 톡톡's own birds or night crickets fill at least half of (the pop-up's day birds stay out: D.loop, D.sound)
    for (const S of tl.scenes) {
      const cover = (re) => plan.filter((p) => p.tt && p.loop && p.bus === 'Ambience' && re.test(p.key))
        .reduce((v, p) => v + Math.max(0, Math.min(p.stop, S.tOut) - Math.max(p.t, S.tIn)), 0) >= 0.5 * (S.tOut - S.tIn);
      if (cover(/birds_chirp|morning_birds/)) D.ttBirds.add(S.key);
      if (cover(/night|cricket/)) D.night.add(S.key);
    }
    // 톡톡's own footsteps (step_grass, tiptoe, a sneak): runs of them, so the pop-up's steps stay out (D.sound)
    for (const x of plan.filter((p) => p.tt && /step|tiptoe|sneak|footstep/.test(p.key)).map((p) => p.t).sort((a, b) => a - b)) {
      const w = D.ttSteps[D.ttSteps.length - 1]; if (w && x - w[1] < 1.0) w[1] = x; else D.ttSteps.push([x, x]);
    }
  }

  // ---- the page: captions, the scene tab, the two chip buttons, the start card --------------------------------------
  let capKey = null, tabKey = null, subsOff = Q.get('cap') === '0';
  const ui = (t) => {
    const sp = D.speaking(t), g = sp ? sp.seg : null;
    // a caption stays up for the short gap between the segs of one line and a moment after the line
    let show = g;
    if (!show) for (const s of tl.segs) if (t >= s.t1 && t < s.t1 + 0.45 && !(s.line.segs[s.k + 1] && t >= s.line.segs[s.k + 1].t0)) show = s;
    const key = show ? show.line.id + ':' + show.k : '';
    if (key !== capKey) {
      capKey = key;
      const el = $('cap');
      if (!show) el.classList.remove('on');
      else {
        el.innerHTML = '';
        const name = speakers[show.who];
        if (name) { const c = document.createElement('span'); c.className = 'chip'; c.textContent = name; el.appendChild(c); }
        const s = document.createElement('span'); s.className = 'txt'; s.textContent = show.text; el.appendChild(s);
        el.classList.add('on');
      }
    }
    const S = t < tl.duration - 0.6 && t > 0.5 ? D.sceneAt(t) : null, tk = S ? S.key : '';
    if (tk !== tabKey) { tabKey = tk; const el = $('tab'); el.textContent = S ? S.card : ''; el.classList.toggle('on', !!S); }
  };
  $('cap').classList.toggle('off', subsOff); $('subs').textContent = subsOff ? '자막 꺼짐' : '자막 켜짐';
  $('subs').addEventListener('click', (e) => { e.stopPropagation(); subsOff = !subsOff; $('cap').classList.toggle('off', subsOff); $('subs').textContent = subsOff ? '자막 꺼짐' : '자막 켜짐'; });

  // ---- sound: every clip decoded up front, the whole film scheduled once on the audio clock ------------------------
  const audio = { ctx: null, buffers: new Map(), decoded: {}, nodes: [], bus: {}, t0: 0, state: 'none', ended: [] };
  async function loadAudio(onProgress) {
    if (MUTE) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) { audio.state = 'unsupported'; return; }
    const shared = EMBED ? (() => { try { return window.parent.__nativeAudioCtx || null; } catch (e) { return null; } })() : null;
    audio.ctx = shared || new AC({ latencyHint: 'playback' }); audio.shared = !!shared;
    const urls = [...new Set(plan.map((p) => p.url))]; let done = 0;
    await Promise.all(urls.map(async (u) => {
      const key = plan.find((p) => p.url === u).key;
      try {
        let data = await (await fetch(u)).arrayBuffer();
        if (audio.shared) { const W = window.parent, c = new W.ArrayBuffer(data.byteLength); new W.Uint8Array(c).set(new Uint8Array(data)); data = c; }   // the parent's context decodes the parent's bytes
        const buf = await new Promise((ok, no) => { const r = audio.ctx.decodeAudioData(data, ok, no); if (r && r.then) r.then(ok, no); });
        audio.buffers.set(u, buf); audio.decoded[key] = +buf.duration.toFixed(3);
      } catch (e) { audio.decoded[key] = false; console.warn('director: could not decode ' + key, e); }
      onProgress?.(++done, urls.length);
    }));
    audio.state = audio.ctx.state;
  }
  function stopAudio() { for (const n of audio.nodes) { try { n.stop(); } catch (e) { /* not started */ } n.disconnect(); } audio.nodes.length = 0; }
  function scheduleAudio(from = 0) {
    const ctx = audio.ctx; if (!ctx) return;
    stopAudio(); audio.ended.length = 0;
    const t0 = ctx.currentTime + 0.18 - from; audio.t0 = t0;
    const master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    for (const b of ['Voice', 'SFX', 'Music', 'Ambience']) { const g = ctx.createGain(); g.connect(master); audio.bus[b] = g; }
    for (const b of ['Music', 'Ambience']) {
      const g = audio.bus[b].gain, low = dB(D.duck[b]), now = ctx.currentTime;
      g.setValueAtTime(1, now);
      for (const [a, z] of D.ducks()) {
        const a0 = Math.max(now, t0 + a - D.duck.attack), a1 = Math.max(now, t0 + a), z0 = t0 + z + D.duck.hold, z1 = z0 + D.duck.release;
        if (z1 <= now) continue;
        g.setValueAtTime(a1 > a0 ? 1 : low, a0); g.linearRampToValueAtTime(low, a1 + 1e-3);
        g.setValueAtTime(low, Math.max(z0, a1 + 2e-3)); g.linearRampToValueAtTime(1, Math.max(z1, a1 + 3e-3));
      }
    }
    for (const p of plan) {
      const buf = audio.buffers.get(p.url); if (!buf) continue;
      const end = p.loop ? p.stop + p.fadeOut : p.t + p.dur;
      if (end <= from) continue;
      const src = ctx.createBufferSource(); src.buffer = buf; src.playbackRate.value = p.rate || 1;
      const g = ctx.createGain(); src.connect(g); g.connect(audio.bus[p.bus]);
      const when = Math.max(ctx.currentTime, t0 + Math.max(p.t, from)), late = Math.max(0, from - p.t);   // a clip already running at `from` joins there, on the film's clock
      if (p.loop) {
        const ls = MP3_DELAY / buf.sampleRate, le = Math.min(buf.duration, ls + p.src);
        src.loop = true; src.loopStart = ls; src.loopEnd = le;
        // the level at `from`: the fade-in, then each dip / volume change (톡톡 music) already passed
        let last = p.gain, tAt = when + 0.02;
        const env = (p.env || []).filter(([et, eg, er]) => { if (t0 + et + er <= when) { last = eg; return false; } return true; });
        g.gain.setValueAtTime(late > p.fadeIn ? last : 0, when); g.gain.linearRampToValueAtTime(last, Math.max(tAt, t0 + p.t + p.fadeIn));
        for (const [et, eg, er] of env) {
          const a = Math.max(tAt + 0.005, t0 + et), z = a + Math.max(0.05, er);
          g.gain.setValueAtTime(last, a); g.gain.linearRampToValueAtTime(eg, z); last = eg; tAt = z;
        }
        g.gain.setValueAtTime(last, Math.max(tAt + 0.01, t0 + p.stop)); g.gain.linearRampToValueAtTime(0, Math.max(tAt + 0.02, t0 + p.stop + p.fadeOut));
        src.start(when, ls + (late % (le - ls))); src.stop(t0 + p.stop + p.fadeOut + 0.05);
      } else if (p.cut || p.fadeIn || p.fadeOut) {
        const a = t0 + p.t, z = t0 + p.t + p.dur, inFade = p.fadeIn && late < p.fadeIn;
        g.gain.setValueAtTime(inFade ? 0 : p.gain, when);
        if (inFade) g.gain.linearRampToValueAtTime(p.gain, Math.max(when + 0.01, a + p.fadeIn));
        if (p.fadeOut) { g.gain.setValueAtTime(p.gain, Math.max(when + 0.02, z - p.fadeOut)); g.gain.linearRampToValueAtTime(0, Math.max(when + 0.03, z)); }
        src.start(when, (p.off || 0) + late * (p.rate || 1)); src.stop(Math.max(when + 0.04, z + 0.02));
      } else {
        g.gain.value = p.gain;
        src.start(when, (p.off || 0) + late * (p.rate || 1));
      }
      if (p.seg) { const id = p.seg.line.id, k = p.seg.k; src.onended = () => audio.ended.push({ id, k, at: +(ctx.currentTime - audio.t0).toFixed(3) }); }
      audio.nodes.push(src);
    }
  }

  // ---- the clock -----------------------------------------------------------------------------------------------------
  let H = null, hooks = {}, playing = false, raf = 0, wall0 = 0, wallPause = 0, mode = 'idle', taleTime = 0, lastSegLogged = -1;
  const frames = [];                       // ms between rendered frames, live
  const now = () => (mode === 'audio' ? audio.ctx.currentTime - audio.t0 : mode === 'wall' ? performance.now() / 1000 - wall0 : 0);
  function tick() {
    raf = requestAnimationFrame(tick);
    if (!playing || document.hidden) return;
    const want = Math.min(Math.floor(now() * 60), Math.ceil(tl.duration * 60)), have = Math.round(taleTime * 60), n = want - have;
    if (n <= 0) return;
    window.__papercraft.step(Math.min(n, 900) / 60, 60);          // n fixed 1/60 s steps, one render
    const tnow = performance.now(); if (tick.last) frames.push(tnow - tick.last); tick.last = tnow;
    if (Q.has('hud')) { const f = fps(); $('hud').textContent = `${taleTime.toFixed(2)} s  ${f.median} fps (p5 ${f.p5})  ${mode}`; }
    if (taleTime >= tl.duration - 1e-6) finish();
  }
  function fps() {
    const d = frames.slice(-3600).sort((a, b) => a - b); if (!d.length) return { median: 0, p5: 0, frames: 0 };
    const q = (k) => d[Math.min(d.length - 1, Math.floor(d.length * k))];
    return { median: +(1000 / q(0.5)).toFixed(1), p5: +(1000 / q(0.95)).toFixed(1), frames: frames.length, worstMs: +d[d.length - 1].toFixed(1) };
  }
  function seekTo(t) { window.__papercraft.restart(); if (t > 0) window.__papercraft.step(t, 60); else window.__papercraft.step(1e-6, 60); }
  async function play(from = 0) {
    $('start').classList.remove('on'); $('end').classList.remove('on'); document.body.classList.remove('idle');
    D.log.length = 0; lastSegLogged = -1; frames.length = 0; tick.last = 0; D.finished = false;
    seekTo(from);
    if (audio.ctx) {
      try { await audio.ctx.resume(); } catch (e) { /* stays suspended: the wall clock runs the film */ }
      audio.state = audio.ctx.state;
    }
    if (audio.ctx && audio.ctx.state === 'running') { scheduleAudio(from); mode = 'audio'; }
    else { wall0 = performance.now() / 1000 + 0.18 - from; mode = 'wall'; }
    playing = true; D.playedFrom = from;
  }
  function finish() { playing = false; $('end').classList.add('on'); D.finished = true; }
  function stop() { playing = false; D.finished = false; stopAudio(); mode = 'idle'; $('end').classList.remove('on'); $('cap').classList.remove('on'); capKey = null; document.body.classList.add('idle'); seekTo(0); $('start').classList.add('on'); }
  document.addEventListener('visibilitychange', () => {
    if (mode === 'audio') { if (document.hidden) audio.ctx.suspend(); else audio.ctx.resume(); }
    else if (mode === 'wall') { if (document.hidden) wallPause = performance.now() / 1000; else if (wallPause) { wall0 += performance.now() / 1000 - wallPause; wallPause = 0; } }
  });

  /** Hook the film to the harness: hooks.update(t, dt) poses the world; hooks.speakerPoint(who) -> [x, y, z] (the head). */
  D.attach = (harness, h = {}) => {
    H = harness; hooks = h;
    H.onStep((time, dt) => {
      taleTime = time;
      hooks.update?.(time, dt);
      for (let i = lastSegLogged + 1; i < tl.segs.length && tl.segs[i].t0 <= time + 1e-9; i++) {
        const g = tl.segs[i]; lastSegLogged = i;
        D.log.push({ id: g.line.id, k: g.k, who: g.who, t0: +g.t0.toFixed(3), at: +time.toFixed(3), audio: mode === 'audio' ? +(audio.ctx.currentTime - audio.t0).toFixed(3) : null });
      }
      ui(time);
    });
    H.onRestart(() => { taleTime = 0; lastSegLogged = -1; D.log.length = 0; hooks.restart?.(); });
  };

  // ---- the lens, as numbers: is a point on screen, and how soft does the lens make it? ------------------------------
  const _p = new THREE.Vector3(), _v = new THREE.Vector3(), _f = new THREE.Vector3(), _rc = new THREE.Raycaster();
  /** { ndc: [x, y], onScreen, cocPx (blur radius, px at a 1080 px short side), sharp } for a world point, now. */
  D.lensAt = (x, y, z) => {
    const post = window.__papercraft.post, cam = H.camera, o = post.o; cam.updateMatrixWorld();
    _p.set(x, y, z).project(cam); const zv = -_v.set(x, y, z).applyMatrix4(cam.matrixWorldInverse).z;
    const fp = _f.copy(post.focus).project(cam), fy = THREE.MathUtils.clamp(fp.y * 0.5 + 0.5, 0.1, 0.9);
    const fz = Math.max(0.01, -_v.copy(post.focus).applyMatrix4(cam.matrixWorldInverse).z);
    cam.getWorldDirection(_v); const pitch = Math.max(0.05, Math.asin(Math.min(0.999, -_v.y))), fov = THREE.MathUtils.degToRad(cam.fov);
    const kD = Math.min(9, 1 / (fov * (Math.cos(pitch) / Math.sin(pitch)))), bs = post.bandScale ?? 1;
    const c = THREE.MathUtils.lerp(_p.y * 0.5 + 0.5 - fy, (zv - fz) / fz * kD, o.depthWeight);
    let a = THREE.MathUtils.clamp((Math.abs(c) - o.focusBand * bs * 0.5) / Math.max(0.02, o.ramp * bs), 0, 1); a = a * a * (3 - 2 * a) * 0.35 + a * 0.65;
    const coc = Math.min(a * (c < 0 ? o.nearGain : o.farGain), 1) * o.maxBlur;
    return { ndc: [+_p.x.toFixed(3), +_p.y.toFixed(3)], onScreen: Math.abs(_p.x) < 0.94 && Math.abs(_p.y) < 0.94 && zv > 0, cocPx: +coc.toFixed(2), sharp: coc <= 1.5 };
  };
  /** Is anything that is not `own` (a group) between the lens and the point? -> the name of what hides it, or null. */
  D.hiddenBy = (x, y, z, own) => {
    const cam = H.camera; cam.updateMatrixWorld(); H.scene.updateMatrixWorld(true);
    _v.set(x, y, z); const dist = _v.distanceTo(cam.position); _rc.set(cam.position, _v.sub(cam.position).normalize()); _rc.near = cam.near; _rc.far = dist - 0.05;
    for (const hit of _rc.intersectObjects(H.scene.children, true)) {
      let o = hit.object, skip = !o.visible || !o.isMesh || o.isInstancedMesh || (o.geometry.type === 'PlaneGeometry');
      for (let q = o; q && !skip; q = q.parent) if (q === own || q.name === 'life' || q.visible === false) skip = true;
      if (!skip) return o.name || o.parent?.name || 'a card';
    }
    return null;
  };
  /** The speaker of the seg playing now, through the lens: on screen, sharp, hidden by what. null while nobody (or the narrator) speaks. */
  D.probe = () => {
    const sp = D.speaking(taleTime); if (!sp || !speakers[sp.who] || !hooks.speakerPoint) return { t: taleTime, who: sp ? sp.who : null };
    const pts = hooks.speakerPoint(sp.who), own = hooks.speakerGroup?.(sp.who);   // the head centre, then points round it
    const lens = D.lensAt(...pts[0]);
    const hidden = pts.map((p) => D.hiddenBy(p[0], p[1], p[2], own));
    return { t: +taleTime.toFixed(3), who: sp.who, id: sp.line.id, k: sp.seg.k, ...lens, seen: +(hidden.filter((h) => !h).length / pts.length).toFixed(2), hiddenBy: [...new Set(hidden.filter(Boolean))] };
  };

  // ---- ready: the capture hook, or the start card ---------------------------------------------------------------------
  D.ready = async () => {
    const plain = { duration: +tl.duration.toFixed(3), gaps: tl.gaps,
      scenes: tl.scenes.map((S) => ({ key: S.key, card: S.card, set: S.set, tIn: +S.tIn.toFixed(3), tFirst: +S.tFirst.toFixed(3), tOut: +S.tOut.toFixed(3), lines: S.lines.map((L) => L.id) })),
      lines: tl.lines.map((L) => ({ id: L.id, scene: L.scene.key, text: L.text, t0: +L.t0.toFixed(3), t1: +L.t1.toFixed(3), together: L.together,
        segs: L.segs.map((g) => ({ who: g.who, text: g.text, clip: g.clip, dur: g.dur, t0: +g.t0.toFixed(3), t1: +g.t1.toFixed(3) })) })) };
    window.__tale = { tale: script.tale, title: script.title, speakers, timeline: plain, log: D.log, probe: D.probe, lensAt: D.lensAt, fps, audio,
      /** The film's sound as data, for the offline mix (tools/native/mix_audio.py): the same list the page schedules. */
      plan: () => ({ duration: plain.duration, duck: D.duck, ducks: D.ducks().map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)]), master: 0.9,
        items: plan.map((p) => ({ file: p.key.startsWith('sound/') ? p.key : `tales/${script.tale}/${p.key}`, t: +p.t.toFixed(3), dur: +p.dur.toFixed(3), gain: +p.gain.toFixed(4), bus: p.bus,
          loop: !!p.loop, src: p.src ?? null, stop: p.stop ?? null, fadeIn: p.fadeIn ?? 0, fadeOut: p.fadeOut ?? 0, rate: p.rate || 1,
          off: p.off || 0, cut: !!p.cut, env: p.env || null, tt: p.tt || null })) }),
      ownLeft: () => D.ownSounds.map((o) => o.id),          // the pop-up's own sounds left out under 톡톡's (D.sound, D.loop)
      play, stop, get time() { return taleTime; }, get mode() { return mode; }, get playing() { return playing; }, get finished() { return !!D.finished; },
      ...(hooks.expose || {}), ready: false };
    $('startTitle').textContent = script.title;
    ui(0);
    if (CAPTURE) { $('load').classList.add('off'); document.body.classList.remove('idle'); window.__tale.ready = true; return; }
    window.__papercraft.step(1e-6, 60);                 // the harness's own loop off: the director steps the film
    await loadAudio((n, of) => { $('load').textContent = `불러오는 중… ${Math.round(100 * n / of)}%`; });
    $('load').classList.add('off');
    const bad = Object.entries(audio.decoded).filter(([, v]) => v === false).map(([k]) => k);
    if (bad.length) $('startNote').textContent = `소리 ${bad.length}개를 열지 못했어요`;
    const go = () => { if (!playing) play(Number(Q.get('t')) || 0); };
    $('start').addEventListener('click', go);
    $('again').addEventListener('click', (e) => { e.stopPropagation(); play(0); });
    $('back').addEventListener('click', (e) => {   // back to the player's shelf (threejs/index.html)
      e.stopPropagation(); stop();
      if (EMBED) { try { window.parent.__closeNative(); return; } catch (err) { /* not the player */ } }
      location.href = '../';
    });
    raf = requestAnimationFrame(tick);
    if (EMBED && audio.ctx && audio.ctx.state === 'running') go(); else $('start').classList.add('on');
    window.__tale.ready = true;
  };
  return D;
}
