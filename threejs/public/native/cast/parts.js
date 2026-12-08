// cast / parts: the pieces a standing character is built from, shared by the person and the standing animal:
// garment(o) paints a folded tube (colour blocks, a hem, an apron, a belt, buttons, a collar, dots, a front panel),
// limbs (arms with elbows, legs with knees, hands, shoes or paws) as folded tubes on the rig's pivots.
// Joints: the lower part's top is capped, tapers above the pin and stops short of the upper part's open end (a thin
// dark joint line), so an elbow or a knee folds to about 100 degrees with nothing cutting through.
import { D2, shade, lerp, clamp } from './paper.js';

const hwAt = (f, ly) => lerp(f.h0 ?? f.hw, f.h1 ?? f.hw, clamp(f.L ? ly / f.L : 0));
const scallops = (c, f, y, s, x0 = -f.hw - s, x1 = f.hw + s) => { for (let x = Math.ceil(x0 / s) * s; x <= x1; x += s) D2.ell(c, x, y, s * 0.5, s * 0.5); };

/**
 * garment(o) -> a tube's painter. Heights are the tube's own (its rings' y).
 *   color                     the cloth          blocks [[fromY, colour], ...]   colour blocks, each from its y up
 *   dots { color, r, gap }    printed dots       stripes { color, gap, w }       printed hoops
 *   hem { y, color, scallop } a band from the bottom up to y, its top edge scalloped
 *   apron { color, top, bottom, k (share of the front), scallop, wrap }   a layer on the front
 *   panel { color, top, bottom, k }  a rounded front panel (a belly, a bib)
 *   belt { y, h, color, buckle }     a band right round; a buckle on the front
 *   collar { y, color, points }      a band from y up; points = two lapels on the front
 *   buttons { color, ys, r }   yoke { y, color, scallop }  a band from y up with a scalloped lower edge
 *   cap                        the caps' colour   draw(P, S)   anything else
 */
export const garment = (o) => (P, S) => {
  const side = (f) => f.kind !== 'cap';
  S.fill(P, (f) => { if (f.kind === 'cap') return o.cap ?? (o.blocks ? o.blocks.filter(([y]) => y <= f.y0 + 1e-6).map((b) => b[1]).pop() : null) ?? o.color; return o.color; });
  if (o.blocks) S.print(P, (c, f) => { if (!side(f)) return; for (const [y, col] of o.blocks) { c.fillStyle = col; c.fillRect(-9, f.Y(y), 18, 9); } });
  if (o.stripes) S.print(P, (c, f) => { if (!side(f)) return; c.fillStyle = o.stripes.color; for (let y = Math.ceil(f.y0 / o.stripes.gap) * o.stripes.gap; y < f.y1; y += o.stripes.gap) c.fillRect(-9, f.Y(y), 18, f.Y(y + o.stripes.w) - f.Y(y)); });
  if (o.dots) S.print(P, (c, f) => {
    if (!side(f)) return; c.fillStyle = o.dots.color; const g = o.dots.gap, top = o.dots.top ?? 9, bot = o.dots.bottom ?? -9;
    for (let k = Math.ceil(Math.max(bot, f.y0) / g); k * g <= Math.min(top, f.y1); k++) for (let x = -Math.ceil(f.hw / g) * g + (k & 1 ? g / 2 : 0); x <= f.hw; x += g) D2.ell(c, x, f.Y(k * g), o.dots.r, o.dots.r);
  });
  if (o.panel) S.layer(P, o.panel.color, (c, f) => {
    if (f.side !== 'f') return; const yb = f.Y(Math.max(o.panel.bottom, f.y0 - 0.2)), yt = f.Y(Math.min(o.panel.top, f.y1 + 0.2)), k = o.panel.k ?? 0.8; if (yt <= yb) return;
    c.beginPath(); c.moveTo(-k * hwAt(f, yb), yb); c.lineTo(k * hwAt(f, yb), yb); c.lineTo(k * hwAt(f, yt), yt); c.lineTo(-k * hwAt(f, yt), yt); c.closePath(); c.fill();
    if (o.panel.top <= f.y1) D2.ell(c, 0, yt, k * hwAt(f, yt), k * hwAt(f, yt) * 0.5); if (o.panel.bottom >= f.y0) D2.ell(c, 0, yb, k * hwAt(f, yb), k * hwAt(f, yb) * 0.4);
  }, { lip: 0.7 });
  if (o.hem) S.layer(P, o.hem.color, (c, f) => { if (!side(f)) return; const y = f.Y(o.hem.y); c.fillRect(-9, -1, 18, y + 1); if (o.hem.scallop && y > -0.5) scallops(c, f, y, o.hem.scallop); });
  if (o.yoke) S.layer(P, o.yoke.color, (c, f) => { if (!side(f)) return; const y = f.Y(o.yoke.y); c.fillRect(-9, y, 18, 9); if (o.yoke.scallop && y > -0.5 && y < f.L + 0.5) scallops(c, f, y, o.yoke.scallop); });
  if (o.apron) S.layer(P, o.apron.color, (c, f) => {
    const a = o.apron, wrap = a.wrap ?? 0; if (!side(f) || !(f.side === 'f' || (wrap && (f.side === 'fl' || f.side === 'fr')))) return;
    const yb = f.Y(Math.max(a.bottom, f.y0 - 0.3)), yt = f.Y(Math.min(a.top, f.y1 + 0.3)); if (yt <= yb) return;
    if (f.side === 'f') { const k = wrap ? 1.2 : a.k ?? 0.82; c.beginPath(); c.moveTo(-k * hwAt(f, yb), yb); c.lineTo(k * hwAt(f, yb), yb); c.lineTo(k * hwAt(f, yt), yt); c.lineTo(-k * hwAt(f, yt), yt); c.closePath(); c.fill(); if (a.scallop && a.bottom >= f.y0) scallops(c, f, yb, a.scallop, -k * hwAt(f, yb) + a.scallop * 0.5, k * hwAt(f, yb) - a.scallop * 0.5); }
    else { const s = f.side === 'fr' ? -1 : 1, x = s * f.hw * (1 - 2 * wrap); c.fillRect(Math.min(x, s * 9), yb, Math.abs(s * 9 - x), yt - yb); if (a.scallop && a.bottom >= f.y0) scallops(c, f, yb, a.scallop, Math.min(x, s * f.hw) + a.scallop * 0.5, Math.max(x, s * f.hw)); }
  }, { lip: 0.8 });
  if (o.belt) { S.layer(P, o.belt.color, (c, f) => { if (side(f)) c.fillRect(-9, f.Y(o.belt.y), 18, f.Y(o.belt.y + o.belt.h) - f.Y(o.belt.y)); }, { lip: 0.6 });
    if (o.belt.buckle) S.layer(P, o.belt.buckle, (c, f) => { if (f.side === 'f' && o.belt.y >= f.y0 - 0.05 && o.belt.y <= f.y1) { const y = f.Y(o.belt.y), hh = f.Y(o.belt.y + o.belt.h) - y; D2.rect(c, -hh * 0.75, y - hh * 0.14, hh * 1.5, hh * 1.28, hh * 0.2); } }, { lip: 0.6 }); }
  if (o.collar) S.layer(P, o.collar.color, (c, f) => {
    if (!side(f)) return; const y = f.Y(o.collar.y); c.fillRect(-9, y, 18, 9);
    if (o.collar.points && f.side === 'f' && y < f.L + 0.3) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, y + 0.01); c.lineTo(s * f.hw * 1.2, y + 0.01); c.lineTo(s * f.hw * 0.62, y - o.collar.points); c.closePath(); c.fill(); }
    if (o.collar.scallop && y > -0.5 && y < f.L + 0.5) scallops(c, f, y, o.collar.scallop);
  }, { lip: 0.7 });
  if (o.buttons) S.layer(P, o.buttons.color, (c, f) => { if (f.side !== 'f') return; for (const y of o.buttons.ys) if (y >= f.y0 && y <= f.y1) D2.ell(c, o.buttons.x ?? 0, f.Y(y), o.buttons.r ?? 0.022, o.buttons.r ?? 0.022); }, { lip: 0.5, depth: 0.15 });
  if (o.draw) o.draw(P, S);
};

/**
 * Arms on the rig's shoulder and elbow pivots. A = { w (the upper arm's half width), wF (the forearm's), sleeve,
 * foreColor (the forearm's, default the sleeve), cuff { color, h }, skin (the hand), hand (its half width), handLen,
 * pads (a paw's pads colour) }.
 */
export function buildArms(K, R, name, A) {
  const { M } = R, w = A.w ?? 0.05, wF = A.wF ?? w * 0.9, hw = A.hand ?? wF * 1.2, hl = A.handLen ?? 0.11, j = wF + 0.012, ch = (v) => v * 0.34;
  const wrist = -(M.fore - hl * 0.45), foreCol = A.foreColor ?? A.sleeve;
  const paintU = garment({ color: A.sleeve, cap: A.sleeve, ...(A.upperPaint || {}) });
  const paintF = garment({ color: A.skin, blocks: [[-9, A.skin], [wrist, foreCol]], ...(A.cuff ? { belt: { y: wrist, h: A.cuff.h ?? 0.04, color: A.cuff.color } } : {}),
    draw: A.pads ? (P, S) => S.print(P, (c, f) => { if (f.side !== 'f' || f.i !== 0) return; c.fillStyle = A.pads; for (const x of [-0.5, 0, 0.5]) D2.ell(c, x * f.hw, f.L * 0.55, f.hw * 0.16, f.L * 0.3); }) : null });
  const out = { upper: [], fore: [] };
  R.arms.forEach((arm, i) => {
    out.upper.push(K.tube(`${name} arm ${i}`, [[-(M.upper - j), wF * 1.1, wF * 1.1, ch(wF)], [-0.03, w, w, ch(w)], [0.035, w * 0.66, w * 0.66, ch(w) * 0.66]], { parent: arm, capTop: true, paint: paintU, tint: A.sleeve, materials: i ? out.upper[0].material : null }));
    out.fore.push(K.tube(`${name} forearm ${i}`, [[-(M.fore + hl * 0.55), hw * 0.66, hw * 0.6, ch(hw) * 0.7], [-(M.fore + hl * 0.05), hw, hw * 0.9, ch(hw)], [wrist, wF * 0.94, wF * 0.94, ch(wF)], [0, wF, wF, ch(wF)], [wF, wF * 0.7, wF * 0.7, ch(wF) * 0.7]], { parent: R.elbows[i], capTop: true, capBottom: true, paint: paintF, tint: foreCol, materials: i ? out.fore[0].material : null }));
  });
  return out;
}

/**
 * Legs on the rig's hip, knee and ankle pivots. Lg = { w (half width), ankle, color (the shin: a stocking, a trouser
 * leg), thigh (false under a skirt: it is never seen), thighW, thighColor, boot { color, y (its top, up the shin) },
 * shoe { color, len, w, sole, strap, toe (a paw's toes colour) } }.
 */
export function buildLegs(K, R, name, Lg) {
  const { M } = R, w = Lg.w ?? 0.05, wA = Lg.ankle ?? w * 0.74, wT = Lg.thighW ?? w * 1.2, j = w + 0.012, ch = (v) => v * 0.34, sh = Lg.shoe || {};
  const sw = sh.w ?? 0.075, sl = sh.len ?? 0.25, zo = sl / 2 - (sh.heel ?? 0.085), top = -0.018, soleC = sh.sole ?? shade(sh.color ?? '#6a3e2a', -0.3);
  const paintS = garment({ color: Lg.color, cap: Lg.color, ...(Lg.boot ? { blocks: [[-9, Lg.boot.color], [-(M.shin - Lg.boot.y), Lg.color]] } : {}), ...(Lg.shinPaint || {}) });
  const paintT = garment({ color: Lg.thighColor ?? Lg.color });
  const paintShoe = garment({ color: sh.color ?? '#6a3e2a', cap: sh.color ?? '#6a3e2a', hem: { y: -M.foot + 0.022, color: soleC },
    draw: (P, S) => {
      S.print(P, (c, f) => { if (f.side === 'bottom') { c.fillStyle = soleC; c.fillRect(-9, -9, 18, 18); } });
      if (sh.strap) S.layer(P, sh.strap, (c, f) => { if (f.side === 'top') c.fillRect(-9, -sl * 0.1, 18, 0.045); else if (f.i === 1 && (f.side === 'l' || f.side === 'r')) c.fillRect(-0.03 + (f.side === 'r' ? 0.05 : -0.05), 0, 0.045, 9); }, { lip: 0.5, depth: 0.15 });
      if (sh.toe) S.print(P, (c, f) => { if (f.side !== 'f' && f.side !== 'top') return; c.strokeStyle = sh.toe; c.lineWidth = 0.014; c.lineCap = 'round'; for (const x of [-0.33, 0.33]) { c.beginPath(); if (f.side === 'f') { c.moveTo(x * f.hw * 2, f.L * 0.15); c.lineTo(x * f.hw * 2, 9); } else { c.moveTo(x * sw * 1.5, -sl * 0.5); c.lineTo(x * sw * 1.5, -sl * 0.12); } c.stroke(); } });
    } });
  const out = { thigh: [], shin: [], shoe: [] };
  R.legs.forEach((leg, i) => {
    if (!Lg.hidden) out.thigh.push(K.tube(`${name} thigh ${i}`, [[-(M.thigh - j), w * 1.1, w * 1.1, ch(w)], [-M.thigh * 0.3, wT, wT, ch(wT)], [wT * 0.55, wT, wT * 0.92, ch(wT)], [wT * 1.05, wT * 0.56, wT * 0.5, ch(wT) * 0.5]], { parent: leg, capTop: true, paint: paintT, tint: Lg.thighColor ?? Lg.color, materials: i ? out.thigh[0].material : null }));
    out.shin.push(K.tube(`${name} shin ${i}`, [[-(M.shin - 0.018), wA, wA, ch(wA)], [-M.shin * 0.5, w, w, ch(w)], [0, w, w, ch(w)], [w, w * 0.7, w * 0.7, ch(w) * 0.7]], { parent: R.knees[i], capTop: true, paint: paintS, tint: Lg.color, materials: i ? out.shin[0].material : null }));
    out.shoe.push(K.tube(`${name} shoe ${i}`, [[-M.foot, sw * 0.94, sl / 2 * 0.97, 0.03, 0, zo], [-M.foot + 0.03, sw, sl / 2, 0.036, 0, zo], [top, sw * (sh.topW ?? 0.8), sl / 2 * (sh.topL ?? 0.64), 0.034, 0, zo - sl * (sh.topBack ?? 0.15)]], { parent: R.feet[i], capTop: true, capBottom: true, paint: paintShoe, tint: sh.color ?? '#6a3e2a', materials: i ? out.shoe[0].material : null }));
  });
  return out;
}
