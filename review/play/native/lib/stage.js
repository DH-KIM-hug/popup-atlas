// native tales / stage: the sets of a pop-up tale. A set is a named group of pop-up pieces; a scene change is a WAVE:
// the set folds flat or rises piece by piece (the nearest card lies on top of the flat stack, so it rises first and
// folds last), scheduled on the tale clock. The pieces move on the kit's own hinge springs; the waves make no sound
// of their own (the tale places its paper sounds on the timeline).
export function createStage(H) {
  const sets = {};
  const stage = {
    sets,
    /** Collect every popup made inside fn() into the set `name` (call it again to add more). */
    build(name, fn) { const n0 = H.hinges.length; fn(); (sets[name] ||= []).push(...H.hinges.slice(n0)); return sets[name]; },
    /** At tale time t the set rises (open) or folds flat. spread stretches the stagger. Returns how long the wave
     *  takes to settle (s). */
    wave(name, t, open = true, { spread = 1, settle = 1.0 } = {}) {
      const hs = sets[name]; if (!hs || !hs.length) throw new Error(`stage: no set "${name}"`);
      const lo = Math.min(...hs.map((h) => h.order)), hi = Math.max(...hs.map((h) => h.order)), step = (open ? 0.09 : 0.045) * spread;
      H.cue(t, () => { for (const h of hs) h.set(open ? 1 : 0, 0.05 + (open ? h.order - lo : hi - h.order) * step + h.jit); });
      return 0.05 + (hi - lo) * step + settle;
    },
    /** How far the set stands, 0..1 (the mean of its hinges): for sounds, life and checks. */
    up(name) { const hs = sets[name]; let s = 0; for (const h of hs) s += h.p ?? 0; return hs.length ? s / hs.length : 0; },
  };
  return stage;
}
