// 골디락스와 곰 세 마리 / staging: what the bears, Goldilocks, the cottage, the lens and the sound do at every moment, as
// pure functions of the tale time (every time is read from the timeline of measured clips, so a re-timed line moves its
// action with it). Scenes and sets: see the PAPER SPEC in tale.js.
import * as THREE from 'three';
import { clamp, lerp, ease, track, steps, pulse, quiver, lerpAngle } from '../../lib/tracks.js';
import { GOLDI_PATH, BEAR_PATH } from './world.js';
import { cardMaker } from './house.js';
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { ribbon } from '../../lib/actor.js';

const rad = (d) => d * Math.PI / 180, deg = (r) => r * 180 / Math.PI;

// the bears' hellos and Goldilocks's cut-scene shouts (톡톡's vo: clips) get room on the clock: [line, 'pre' | 'post', vo ids]
const VO = [['R01_bears:2', 'pre', ['hi_dad', 'hi_mom', 'hi_baby']], ['R05_bowls:3', 'post', ['cut_hot']], ['R05_bowls:5', 'post', ['cut_cold']],
  ['R06_chairs:8', 'post', ['cut_crack']], ['R09_bed:4', 'post', ['cut_eyes']], ['R09_bed:6', 'post', ['cut_skirt']]];
const VO_DUR = { hi_dad: 4.64, hi_mom: 2.08, hi_baby: 2.0, cut_hot: 2.48, cut_cold: 3.04, cut_crack: 2.16, cut_eyes: 2.72, cut_skirt: 2.32 };
const VO_WHO = { hi_dad: 'dad', hi_mom: 'mom', hi_baby: 'baby' };
const voPad = (ids) => ids.reduce((s, id) => s + VO_DUR[id] + 0.35, 0.25);

export const STAGING = {
  opening: 3.6,
  leads: { R02_hot: 1.6, R03_path: 5.0, R04_knock: 3.0, R05_bowls: 5.0, R06_chairs: 3.2, R07_beds: 2.6, R08_home: 4.2, R09_bed: 4.4, R10_sorry: 2.2, R11_eat: 4.2 },
  pads: {
    ...Object.fromEntries(VO.map(([id, w, ids]) => [id, { [w]: voPad(ids) }])),
    'R02_hot:6': { post: 2.4 }, 'R03_path:2': { post: 0.6 }, 'R04_knock:1': { post: 0.6 }, 'R04_knock:6': { post: 1.4 },
    'R06_chairs:3': { post: 0.6 }, 'R06_chairs:9': { post: 0.4 }, 'R07_beds:2': { post: 0.8 }, 'R08_home:1': { post: 1.6 }, 'R08_home:6': { post: 0.8 },
    'R09_bed:2': { post: 0.8 }, 'R09_bed:6': { post: 2.7 }, 'R10_sorry:2': { post: 0.8 }, 'R10_sorry:6': { post: 0.4 },
  },
  tail: 5.0,
};
STAGING.pads['R09_bed:6'] = { post: voPad(['cut_skirt']) + 0.6 };

export function stageTale({ D, H, stage, world, bears, goldi }) {
  const tl = D.timeline, at = D.at, L = (id) => tl.byId[id], S = (k) => tl.byId[k], END = tl.duration;
  const house = world.house, Pp = house.props;
  const HY = 0.05, F = 0.2, LOFT = house.HW + 0.12;                 // the floor's and the loft's top (world y), the house on its hinge
  const v3 = (v) => [v.x, v.y, v.z], mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const P3 = (x, y, z) => [x, y, z];

  // ---- the vo clips on the clock (their own mouths come from their envelopes) -------------------------------------------------
  const voAt = [];
  for (const [id, w, ids] of VO) {
    const Ln = L(id); let t = w === 'pre' ? Ln.t0 - voPad(ids) + 0.25 : Ln.t1 + 0.35;
    for (const v of ids) {
      const info = D.script.vo?.[v]; if (!info) { t += VO_DUR[v] + 0.35; continue; }
      D.plan.push({ url: new URL(info.clip, new URL('./', import.meta.url)).href, key: info.clip, t, dur: info.dur, gain: 1, bus: 'Voice' });
      voAt.push({ id: v, who: VO_WHO[v] || 'goldi', t0: t, t1: t + info.dur, env: info.env || '' });
      t += info.dur + 0.35;
    }
  }
  const vo = (k) => voAt.find((v) => v.id === k);
  const mouthOn = (who, t) => {
    const sp = D.speaking(t); if (sp && sp.who === who) return { open: sp.open, level: sp.level, talking: true };
    for (const v of voAt) if (v.who === who && t >= v.t0 && t < v.t1) { const i = Math.floor((t - v.t0) * 30), c = Number(v.env[i] || 0); return { open: c >= 4, level: c / 9, talking: true }; }
    return { open: false, level: 0, talking: false };
  };

  // ---- the times ----------------------------------------------------------------------------------------------------------------
  const R1 = S('R01_bears'), R2 = S('R02_hot'), R3 = S('R03_path'), R4 = S('R04_knock'), R5 = S('R05_bowls'), R6 = S('R06_chairs'), R7 = S('R07_beds'), R8 = S('R08_home'), R9 = S('R09_bed'), R10 = S('R10_sorry'), R11 = S('R11_eat');
  const tOpen1 = at('R01_bears:1', 0.35), tWalkOut = L('R02_hot:6').t0, tShut = R3.tIn + 0.6, tDoor = at('R04_knock:6', 0, 0.9), tIn = at('R04_knock:6', 's0', 2.4), tOpen2 = R5.tIn + 1.6;
  const tHi = ['hi_dad', 'hi_mom', 'hi_baby'].map((k) => vo(k)?.t0 ?? at('R01_bears:2', 0));

  // ---- the cottage: the front and the door ------------------------------------------------------------------------------------
  const FAC = track([[0, 0], [tOpen1, 0], [tOpen1 + 2.6, 1, 'io2'], [tShut, 1], [tShut + 2.4, 0, 'io2'], [tOpen2, 0], [tOpen2 + 2.6, 1, 'io2']]);
  const DOOR = track([[0, 0], [tDoor, 0], [tDoor + 1.4, 1, 'out'], [R5.tIn + 0.2, 1], [R5.tIn + 1.3, 0, 'io']]);
  stage.wave('wood', 0.3, true);

  // ---- the props' moments ---------------------------------------------------------------------------------------------------------
  const tEatBig = at('R05_bowls:3', 0.55), tEatMid = at('R05_bowls:5', 0.6), tEatSmall = at('R05_bowls:8', 's1', 0.5);
  const tCrack = at('R06_chairs:9', 0, 0.25), tFix0 = at('R10_sorry:6', 0, 0.5), tFix1 = at('R10_sorry:7', 0, 0.3);
  const tLift = at('R09_bed:4', 0.45), tWake = at('R09_bed:5', 0, 0.3), tRun = at('R09_bed:6', 0, 0.9), tSnag = at('R09_bed:7', 0, 0.5), tTurn = at('R09_bed:8', 0, 0.4), tFree = at('R10_sorry:1', 0.6);
  const tBowl4 = at('R11_eat:4', 0, 0.8), tFill = at('R11_eat:3', 0, 0.2);
  const BREAK = track([[0, 0], [tCrack, 0], [tCrack + 0.45, 1, 'snap'], [tFix0, 1], [tFix1, 0, 'io2']]);
  const QUILT = track([[0, 0], [tLift - 0.3, 0], [tLift + 0.6, 1, 'io2'], [tWake + 1.2, 1], [tWake + 2.0, 0.2]]);

  // ---- steam: paper curls over the hot porridge (only while it is hot: R02, the small bowl in R05, the new porridge in R11)
  const wispCard = cardMaker(H, { T: 0.02, ppu: 160, edge: 0.01, edgeColor: '#fffaf0' });
  const wispShape = (() => { const L = [], Rr = [], n = 22; for (let i = 0; i <= n; i++) { const u = i / n, y = u * 0.85, x = 0.09 * Math.sin(u * Math.PI * 2.2) * (0.4 + u), w = 0.075 * (1 - 0.75 * u) + 0.012; L.push([x - w, y]); Rr.push([x + w, y]); } return [...L, ...Rr.reverse()]; })();
  const wisps = Pp.bowls.concat([Pp.bowl4]).map((b, bi) => [0, 1].map((k) => { const m = wispCard(wispShape, (P) => { P.gradient('#f4ede0', '#fffaf2', 0.5); P.innerShade('#8a7a60', { alpha: 0.18, blurPx: 4 }); }, { parent: b, y: b.userData.h + 0.06, x: (k - 0.5) * b.userData.r * 0.6, name: 'steam', shadow: false }); m.userData.ph = k * 0.5 + bi * 0.21; m.visible = false; return m; }));
  const steamOn = (bi, t) => {
    if (t > at('R02_hot:2', 0, 1.0) && t < L('R02_hot:4').t1 + 0.2) return t < L('R02_hot:4').t0 ? 2 : 1;
    if (bi === 2 && t > R5.tIn && t < L('R05_bowls:7').t1 + 0.2) return 1;
    if (t > tFill + (bi === 3 ? tBowl4 - tFill : 0) && t < END) return 2;
    return 0;
  };
  const steamAt = (t) => wisps.forEach((ws, bi) => { const n = steamOn(bi, t); ws.forEach((m, k) => { const u = ((t / 2.6) + m.userData.ph) % 1; m.visible = k < n && u < 0.9 && (bi < 3 || Pp.bowl4.visible); m.position.y = Pp.bowls[0].userData && (m.parent.userData.h + 0.06 + u * 0.7); m.rotation.y = t * 0.8 + k * 1.7; m.rotation.z = 0.15 * Math.sin(t * 2.2 + k); }); });

  // ---- the cast's places --------------------------------------------------------------------------------------------------------
  const KIT = { dad: P3(-6.4, F, -7.4), mom: P3(-4.4, F, -7.4), baby: P3(-2.5, F, -7.1) };
  const KIT11 = { dad: P3(-6.6, F, -7.4), mom: P3(-4.6, F, -7.4), baby: P3(-3.0, F, -7.1), goldi: P3(-1.3, F, -6.9) };
  const PAR8 = { dad: P3(0.6, F, -2.6), mom: P3(-1.0, F, -1.2), baby: P3(2.4, F, -1.6) };
  const PAR10 = { dad: P3(1.0, F, -2.8), mom: P3(-0.6, F, -1.6), baby: P3(3.0, F, -1.2), goldi: P3(5.4, F, -2.2) };
  const LOFT9 = { dad: P3(-3.8, LOFT, -2.8), mom: P3(-1.2, LOFT, -2.4), baby: P3(6.1, LOFT, -8.4) };
  const BOWLX = [-6.2, -4.4, -2.6], CHX = [2.3, 5.0, 7.3], CHSEAT = [2.0, 1.35, 0.85], BEDX = [-5.4, -1.6, 4.0], BEDTOP = [1.43, 1.4, 1.05];
  const DOOR_IN = P3(0, F, 1.2), YARD = P3(0, F, 3.2), LADDER_FOOT = P3(7.8, F, 0.4), LADDER_TOP = P3(6.8, LOFT, -2.6);
  const gp = (u) => { const pts = GOLDI_PATH, f = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), k = f - i; return [lerp(pts[i][0], pts[i + 1][0], k), F - 0.12, lerp(pts[i][1], pts[i + 1][1], k)]; };
  const bp = (u) => { const pts = BEAR_PATH, f = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), k = f - i; return [lerp(pts[i][0], pts[i + 1][0], k), F - 0.12, lerp(pts[i][1], pts[i + 1][1], k)]; };

  // ---- a stage list per actor: [t0, fn(t) -> { p, yaw, face, pose, hide, lie }] ---------------------------------------------------
  const tracks = { dad: [], mom: [], baby: [], goldi: [] };
  const stg = (who, t0, fn) => tracks[who].push([t0, fn]);
  const hold = (p, yaw, pose = {}) => () => ({ p, yaw, pose });
  /** walk a polyline between t0 and t1 (eased in and out), turning along the way; then stand at the end facing `endYaw`. */
  const walk = (pts, t0, t1, { stepLen = 0.9, endYaw = null, bob = 0.06, lean = 4, pose = {} } = {}) => {
    const seg = [0]; for (let i = 1; i < pts.length; i++) seg.push(seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
    const total = seg[seg.length - 1] || 1;
    return (t) => {
      const k = ease.io(clamp((t - t0) / (t1 - t0))), d = k * total;
      let i = 1; while (i < pts.length - 1 && seg[i] < d) i++;
      const u = clamp((d - seg[i - 1]) / ((seg[i] - seg[i - 1]) || 1)), p = mix3(pts[i - 1], pts[i], u);
      const dir = deg(Math.atan2(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2])), mv = k > 0.001 && k < 0.999 ? 1 : 0, s = d / stepLen;
      const yaw = k >= 0.999 && endYaw !== null ? endYaw : dir;
      return { p: [p[0], p[1] + mv * bob * Math.abs(Math.sin(Math.PI * s)), p[2]], yaw, pose: { lean: lean * mv, step: mv * Math.sin(Math.PI * s), armL: [mv * 20 * Math.sin(Math.PI * s), 0], armR: [-mv * 20 * Math.sin(Math.PI * s), 0], ...pose } };
    };
  };
  /** after a walk: turn in place to `yaw` over `dur`. */
  const turnTo = (p, y0, y1, t0, dur = 0.6, pose = {}) => (t) => ({ p, yaw: deg(lerpAngle(rad(y0), rad(y1), ease.io(clamp((t - t0) / dur)))), pose });

  // R01-R02: the bears at home in the kitchen
  for (const b of ['dad', 'mom', 'baby']) stg(b, 0, (t) => {
    const i = ['dad', 'mom', 'baby'].indexOf(b), wave = pulse(t, tHi[i] - 0.2, tHi[i] + (vo(['hi_dad', 'hi_mom', 'hi_baby'][i])?.t1 - tHi[i] || 2) + 0.2, 0.35, 0.4);
    const blow = pulse(t, at('R02_hot:3', 0, -0.1), at('R02_hot:3', 1, 0.2), 0.3, 0.3), look = mouthOn(b, t).talking ? 1 : 0;
    return { p: KIT[b], yaw: 0, pose: { armR: [140 * wave + 18 * Math.sin(t * 9) * wave, -10 * wave], armL: [30 * blow, 30 * blow], lean: 8 * blow + 6 * Math.sin(t * 7) * blow * 0.3, headPitch: 10 * blow - 6 * look } };
  });
  // R02:6: out of the open front and off along the path to the right
  const outPts = (b) => [KIT[b], P3(KIT[b][0], F, -2.4), P3(lerp(KIT[b][0], 0, 0.6), F, 1.6), YARD, bp(0.25), bp(0.55), bp(0.85), bp(1.0)];
  ['dad', 'mom', 'baby'].forEach((b, i) => { const t0 = tWalkOut + 0.3 + i * 0.5; stg(b, t0, walk(outPts(b), t0, R3.tIn + 2.4 + i * 0.3, { stepLen: 1.0 })); stg(b, R3.tIn + 3.2 + i * 0.3, () => ({ p: bp(1), yaw: 60, hide: true, pose: {} })); });
  // R08: home along the path, into the kitchen, to the table; the parlour; up to the loft (R09); down to the parlour (R10); the table (R11)
  const homePts = (b) => [bp(1), bp(0.8), bp(0.5), bp(0.2), YARD, P3(lerp(KIT[b][0], 0, 0.6), F, 1.2), P3(KIT[b][0] * 0.4, F, -2.6), P3(KIT[b][0], F, -2.8), KIT[b]];
  const tHome0 = R8.tIn + 0.4, tHome1 = L('R08_home:1').t1 + 1.6;
  ['dad', 'mom', 'baby'].forEach((b, i) => {
    stg(b, tHome0 - 0.01, () => ({ p: bp(1), yaw: -110, hide: true, pose: {} }));
    stg(b, tHome0 + i * 0.6, walk(homePts(b), tHome0 + i * 0.6, tHome1 + i * 0.3, { stepLen: 1.0, endYaw: 0 }));
  });
  const t82 = L('R08_home:2').t0, t84 = L('R08_home:4').t0, t86 = L('R08_home:6').t0, t87 = L('R08_home:7').t0, t89 = L('R08_home:9').t0;
  for (const b of ['dad', 'mom', 'baby']) stg(b, tHome1 + 0.4 + (b === 'baby' ? 0.6 : b === 'mom' ? 0.3 : 0), (t) => {
    const tilt = b === 'mom' ? pulse(t, t84 + 0.3, L('R08_home:4').t1 + 0.4, 0.5, 0.5) * Math.sin((t - t84) * 2.4) : 0, peer = pulse(t, t82, L('R08_home:2').t1 + 0.3, 0.5, 0.5);
    const cry = b === 'baby' ? pulse(t, L('R08_home:5').t0 - 0.1, L('R08_home:5').t1 + 0.3, 0.2, 0.4) : 0;
    return { p: KIT[b], yaw: 0, pose: { headPitch: 22 * peer, headRoll: 14 * tilt, armL: [40 * cry, 50 * cry], armR: [40 * cry, 50 * cry], shake: [0.02 * cry * Math.sin(t * 40), 0] } };
  });
  ['dad', 'mom', 'baby'].forEach((b, i) => {
    const t0 = t86 + 0.6 + i * 0.3, t1 = t87 - 0.2 + i * 0.2;
    stg(b, t0, walk([KIT[b], P3(KIT[b][0] * 0.6, F, -2.6), PAR8[b]], t0, t1, { stepLen: 1.0, endYaw: b === 'mom' ? 50 : 40 }));
    stg(b, t1 + 0.01, (t) => {
      const frown = b === 'dad' ? pulse(t, at('R08_home:7', 0.4), L('R08_home:7').t1 + 0.4, 0.4, 0.4) : 0, cry = b === 'baby' ? pulse(t, L('R08_home:8').t0 - 0.2, L('R08_home:8').t1 + 0.3, 0.2, 0.4) : 0;
      const hug = pulse(t, t89 + 0.2, L('R08_home:9').t1 + 1.4, 0.8, 0.6);
      const p = b === 'mom' ? mix3(PAR8.mom, [PAR8.baby[0] - 1.7, F, PAR8.baby[2] + 0.5], hug) : PAR8[b];
      const up = ease.io(clamp((t - R9.tIn - 0.6) / 1.2));
      return { p, yaw: b === 'mom' ? lerp(50, 70, hug) : b === 'baby' ? lerp(12, -40, hug) : 40, pose: { headPitch: 10 * frown - 8 * cry - 24 * up, armL: [b === 'mom' ? 80 * hug : 40 * cry, b === 'mom' ? 50 * hug : 50 * cry], armR: [b === 'mom' ? 80 * hug : 40 * cry, b === 'mom' ? 50 * hug : 50 * cry], shake: [0.02 * cry * Math.sin(t * 40), 0], sway: b === 'mom' ? 4 * Math.sin(t * 2) * hug : 0 } };
    });
  });
  // R09: they climb the ladder while the lens holds on its foot (out of the top of the frame), then stand in the loft;
  // baby tiptoes to the small bed
  const t93 = L('R09_bed:3').t0, t92 = L('R09_bed:2').t0;
  ['dad', 'mom', 'baby'].forEach((b, i) => {
    const t0 = t92 - 0.2 + i * 1.0, tF = t0 + 1.3, t1 = tF + 2.0, spot = LOFT9[b === 'baby' ? 'mom' : b];
    stg(b, t0, walk([PAR8[b], LADDER_FOOT], t0, tF, { stepLen: 1.0, endYaw: 180 }));
    stg(b, tF + 0.01, (t) => { const c = clamp((t - tF) / (t1 - tF)); return { p: [LADDER_FOOT[0], lerp(F, 6.8, c), lerp(LADDER_FOOT[2] - 0.5, LADDER_TOP[2], c)], yaw: 180, hide: c > 0.97, pose: { armL: [150 + 20 * Math.sin(t * 8), 0], armR: [150 - 20 * Math.sin(t * 8), 0], step: Math.sin(t * 8) } }; });
    if (b === 'baby') { stg(b, t1 + 0.01, hold(spot, -30)); stg(b, t93 + 0.2, walk([LOFT9.mom, P3(6.2, LOFT, -4.6), LOFT9.baby], t93 + 0.2, at('R09_bed:3', 1, 0.2), { stepLen: 0.6, endYaw: -90, bob: 0.03, lean: 10, pose: { armL: [40, 20], armR: [40, 20] } })); }
    else stg(b, t1 + 0.01, (t) => ({ p: spot, yaw: 20, pose: { headYaw: 25, headPitch: 6 } }));
  });
  stg('baby', at('R09_bed:3', 1, 0.25), (t) => { const lift = QUILT(t), jump = pulse(t, tWake, tWake + 0.6, 0.1, 0.3); return { p: [LOFT9.baby[0], LOFT9.baby[1] + 0.3 * jump, LOFT9.baby[2]], yaw: -90, pose: { armR: [70 * lift, 0], armL: [40 * lift + 60 * jump, 30], lean: 12 * lift - 10 * jump, headPitch: 14 * lift - 10 * jump } }; });
  // R10: down to the parlour (behind the camera's move), the mending, the hug
  const t102 = L('R10_sorry:2').t0, tDown = t102 + 1.6;
  ['dad', 'mom', 'baby'].forEach((b, i) => {
    stg(b, tDown, walk([LADDER_FOOT, P3(lerp(LADDER_FOOT[0], PAR10[b][0], 0.5), F, -1.0), PAR10[b]], tDown + i * 0.4, L('R10_sorry:2').t1 + 0.6 + i * 0.2, { stepLen: 1.0, endYaw: 50 }));
    stg(b, L('R10_sorry:2').t1 + 0.9 + i * 0.2, (t) => {
      const ham = b === 'dad' ? pulse(t, tFix0, tFix1, 0.3, 0.3) : b === 'mom' ? pulse(t, tFix0 + 0.4, tFix1, 0.3, 0.3) : 0;
      const hug = b === 'baby' ? pulse(t, L('R10_sorry:8').t0 - 0.3, END, 0.6, 0.1) : 0, nod = b === 'dad' && mouthOn('dad', t).talking ? 1 : 0;
      const p = b === 'baby' ? mix3(PAR10.baby, [PAR10.goldi[0] - 1.5, F, PAR10.goldi[2] + 0.5], hug) : ham ? mix3(PAR10[b], [CHX[2] - (b === 'dad' ? 2.0 : 0.6), F, -3.6 + (b === 'mom' ? 0.6 : 0)], clamp(ham * 1.5)) : PAR10[b];
      return { p, yaw: ham ? lerp(50, b === 'dad' ? 40 : -10, clamp(ham * 1.5)) : b === 'baby' ? lerp(50, 28, hug) : 50, pose: { armR: [ham ? 60 + 50 * Math.abs(Math.sin(t * 7)) : 80 * hug, ham ? 10 : 40 * hug], armL: [80 * hug, 40 * hug], headPitch: 6 * nod * Math.sin(t * 6) + 10 * ham } };
    });
  });
  // R11: back to the table
  ['dad', 'mom', 'baby'].forEach((b, i) => {
    stg(b, R11.tIn + 0.2, walk([PAR10[b], P3(PAR10[b][0] * 0.3 - 1.2, F, -2.8), P3(KIT11[b][0], F, -2.9), KIT11[b]], R11.tIn + 0.2 + i * 0.3, R11.tIn + 3.6 + i * 0.2, { stepLen: 1.0, endYaw: 0 }));
    stg(b, R11.tIn + 3.9 + i * 0.2, (t) => { const eat = t > at('R11_eat:5', 0) ? Math.max(0, Math.sin(t * 5 + i)) : 0; return { p: KIT11[b], yaw: 0, pose: { armR: [70 * eat + 30, 30], headPitch: 8 + 6 * eat } }; });
  });

  // ---- Goldilocks ---------------------------------------------------------------------------------------------------------------
  const GH = goldi.height, gHip = goldi.hipY;
  stg('goldi', 0, () => ({ p: gp(0), yaw: 90, hide: true, pose: {} }));
  // R03: along the path, humming and skipping; flowers; she sees the house
  const t32 = L('R03_path:2').t0, t33 = L('R03_path:3').t0, t34 = L('R03_path:4').t0;
  stg('goldi', R3.tIn + 1.2, (t) => {
    const w = walk([gp(0.05), gp(0.2), gp(0.32)], R3.tIn + 1.2, t33 - 0.2, { stepLen: 0.8, bob: 0.16, pose: {} })(t);
    return { ...w, pose: { ...w.pose, headYaw: -40, headRoll: 6 * Math.sin(t * 3), armL: [w.pose.armL[0] + 20, 10], armR: [w.pose.armR[0] + 20, 10] } };
  });
  const FL = gp(0.4);
  stg('goldi', t33 - 0.2, (t) => {
    const w = walk([gp(0.32), FL], t33 - 0.2, t33 + 1.8, { stepLen: 0.8 })(t), pick = pulse(t, t33 + 2.0, t34 + 2.1, 0.5, 0.5);
    return { p: w.p, yaw: t < t33 + 1.8 ? w.yaw : lerp(w.yaw, -30, clamp((t - t33 - 1.8) / 0.5)), pose: t < t33 + 1.8 ? w.pose : { lean: 30 * pick, armR: [60 * pick, 10], headPitch: 20 * pick } };
  });
  stg('goldi', at('R03_path:4', 's1', -0.4), (t) => { const k = ease.io(clamp((t - at('R03_path:4', 's1', -0.4)) / 0.6)); return { p: FL, yaw: lerp(-30, 110, k), pose: { headYaw: -60 * k, headPitch: -8 * k, armR: [70 * k, 20 * k], armL: [10, 0] } }; });
  // R04: to the door; looks up; knocks; calls; the door creaks; she tiptoes in
  const t41 = L('R04_knock:1').t0, t42 = L('R04_knock:2').t0, t43 = L('R04_knock:3').t0, t44 = L('R04_knock:4').t0, t46 = L('R04_knock:6').t0;
  const DOORSTEP = P3(0.2, F, 2.6);
  stg('goldi', R4.tIn + 0.3, walk([FL, gp(0.6), gp(0.8), gp(0.92), DOORSTEP], R4.tIn + 0.3, L('R04_knock:1').t1 + 0.4, { stepLen: 0.8, endYaw: 180 }));
  stg('goldi', L('R04_knock:1').t1 + 0.45, (t) => {
    const look = pulse(t, t42 - 0.3, L('R04_knock:2').t1 + 0.5, 0.5, 0.5), knock = pulse(t, t43 + 0.1, t43 + 2.2, 0.2, 0.3), call = pulse(t, t44 - 0.3, L('R04_knock:5').t1, 0.4, 0.4);
    return { p: DOORSTEP, yaw: 180 - 40 * call - 165 * look, pose: { headPitch: -16 * look - 6 * call, armR: [95 * knock + 14 * Math.sin(t * 16) * knock, 0], armL: [30 * call, 50 * call], headYaw: 20 * call } };
  });
  stg('goldi', tDoor + 0.6, walk([DOORSTEP, P3(0.1, F, 0.8), P3(0, F, -1.2)], tDoor + 0.6, tIn, { stepLen: 0.45, bob: 0.03, lean: 12, pose: { armL: [40, 30], armR: [40, 30] } }));
  // R05: round the table to the bowls
  const GB = BOWLX.map((x) => P3(x, F, -6.9));
  stg('goldi', R5.tIn + 1.0, walk([P3(0, F, -1.2), P3(-0.4, F, -3.0), P3(-0.7, F, -6.9), GB[0]], R5.tIn + 1.0, at('R05_bowls:1', 1, 0.6), { stepLen: 0.8, endYaw: 0 }));
  const eatPose = (t, t0) => { const sp = pulse(t, t0 - 0.4, t0 + 0.9, 0.3, 0.3); return { armR: [80 * sp, 30 * sp], lean: 14 * sp, headPitch: 16 * sp }; };
  stg('goldi', at('R05_bowls:1', 1, 0.65), (t) => {
    const hot = pulse(t, at('R05_bowls:4', 0, -0.2), L('R05_bowls:4').t1 + 0.3, 0.2, 0.4), fan = hot * Math.sin(t * 14);
    const toMid = ease.io(clamp((t - (L('R05_bowls:4').t1 + 0.5)) / 1.2));
    return { p: mix3(GB[0], GB[1], toMid), yaw: 0, pose: { ...eatPose(t, tEatBig), armL: [100 * hot, 40 * hot + 10 * fan], armR: [100 * hot, 40 * hot - 10 * fan], y: 0.1 * hot * Math.abs(Math.sin(t * 9)) } };
  });
  stg('goldi', L('R05_bowls:4').t1 + 1.8, (t) => {
    const cold = pulse(t, at('R05_bowls:6', 0, -0.2), L('R05_bowls:6').t1 + 0.3, 0.2, 0.4), toSmall = ease.io(clamp((t - (L('R05_bowls:6').t1 + 0.4)) / 1.2));
    return { p: mix3(GB[1], GB[2], toSmall), yaw: 0, pose: { ...eatPose(t, tEatMid), armL: [60 * cold, 60 * cold], armR: [60 * cold, 60 * cold], shake: [0.05 * cold * Math.sin(t * 50), 0] } };
  });
  stg('goldi', L('R05_bowls:6').t1 + 1.7, (t) => { const yum = t > tEatSmall - 1 ? Math.max(0, Math.sin(t * 6)) : 0, joy = pulse(t, L('R05_bowls:8').t0 - 0.1, at('R05_bowls:8', 'e0', 0.3), 0.2, 0.3); return { p: GB[2], yaw: 0, pose: { ...eatPose(t, at('R05_bowls:7', 0.7)), armR: [70 * yum + 120 * joy, 30], armL: [120 * joy, 0], headPitch: 10 * yum } }; });
  // R06: the parlour: the big chair (legs dangle), the middle chair (sinks), the small chair (crack!)
  const seatP = (i, sink = 0) => P3(CHX[i], 0.1 + HY + CHSEAT[i] + 0.06 - gHip - sink, -5.4);
  const front = (i) => P3(CHX[i], F, -3.4);
  stg('goldi', R6.tIn + 0.3, walk([GB[2], P3(-0.8, F, -6.9), P3(0.2, F, -3.2), front(0)], R6.tIn + 0.3, at('R06_chairs:2', 1, 0.2), { stepLen: 0.8, endYaw: 180 }));
  const t63 = L('R06_chairs:3').t0, t65 = L('R06_chairs:5').t0, t67 = L('R06_chairs:7').t0;
  stg('goldi', t63 + 0.6, (t) => { const k = clamp((t - t63 - 0.6) / 2.6), e = ease.io(k); const p = mix3(front(0), seatP(0), e); p[1] += 0.6 * Math.sin(Math.PI * k); return { p, yaw: lerp(180, 360, ease.io(clamp((k - 0.5) * 2))), pose: { sit: e, armL: [80 * (1 - e), 0], armR: [80 * (1 - e), 0], lean: 20 * Math.sin(Math.PI * k) } }; });
  stg('goldi', t63 + 3.25, (t) => { const dang = Math.sin(t * 5); return { p: seatP(0), yaw: 0, pose: { sit: 1, kick: dang, armL: [20, 40], armR: [20, 40], headRoll: 5 * Math.sin(t * 2.5) } }; });
  stg('goldi', t65 - 0.2, (t) => { const k = clamp((t - t65 + 0.2) / 1.8), e = ease.io(k), p = mix3(seatP(0), seatP(1), e); p[1] += 0.5 * Math.sin(Math.PI * k); return { p, yaw: 0, pose: { sit: 1 - 0.6 * Math.sin(Math.PI * k) } }; });
  stg('goldi', t65 + 1.6, (t) => { const sink = 0.45 * ease.out(clamp((t - L('R06_chairs:6').t0 - 0.4) / 0.8)); return { p: seatP(1, sink), yaw: 0, pose: { sit: 1, armL: [60 * sink * 2, 60], armR: [60 * sink * 2, 60], headPitch: -8 } }; });
  stg('goldi', t67 + 0.2, (t) => { const k = clamp((t - t67 - 0.2) / 2.0), e = ease.io(k), p = mix3(seatP(1, 0.45), seatP(2), e); p[1] += 0.6 * Math.sin(Math.PI * k); return { p, yaw: 0, pose: { sit: 1 - 0.5 * Math.sin(Math.PI * k) } }; });
  stg('goldi', t67 + 2.25, (t) => {
    const fall = ease.in(clamp((t - tCrack) / 0.4)), bump = quiver(t, tCrack + 0.4, 1, 3, 5), p = seatP(2); p[1] = lerp(p[1], F + 0.06 - gHip * 0.8, fall);
    return { p, yaw: 0, pose: { sit: 1, armL: [130 * fall * (t < tCrack + 1.4 ? 1 : 0.4), 30], armR: [130 * fall * (t < tCrack + 1.4 ? 1 : 0.4), 30], lean: -10 * bump, y: 0 } };
  });
  // R07: she yawns, climbs to the loft, tries the beds, falls asleep in the small one
  const t71 = L('R07_beds:1').t0, t72 = L('R07_beds:2').t0, t73 = L('R07_beds:3').t0, t75 = L('R07_beds:5').t0, t77 = L('R07_beds:7').t0, t78 = L('R07_beds:8').t0;
  const FLOOR_SIT = (() => { const p = seatP(2); return [p[0], F + 0.06 - gHip * 0.8, p[2]]; })();
  stg('goldi', R7.tIn + 0.1, (t) => { const up = ease.io(clamp((t - R7.tIn - 0.1) / 1.2)), yawn = pulse(t, t71, at('R07_beds:1', 'e0', 0.2), 0.4, 0.5); return { p: mix3(FLOOR_SIT, P3(CHX[2] - 0.6, F, -3.6), up), yaw: lerp(0, -20, up), pose: { sit: 1 - up, armL: [150 * yawn, -10], armR: [150 * yawn, -10], lean: -6 * yawn } }; });
  const climb = (t0, t1, from) => (t) => { const k = clamp((t - t0) / (t1 - t0)); if (k < 0.25) return { p: mix3(from, LADDER_FOOT, k * 4), yaw: 140, pose: { step: Math.sin(t * 9) } }; if (k < 0.75) { const c = (k - 0.25) * 2; return { p: [LADDER_FOOT[0], lerp(F, LOFT, c), lerp(LADDER_FOOT[2], LADDER_TOP[2] + 0.4, c)], yaw: 180, pose: { armL: [150 + 20 * Math.sin(t * 8), 0], armR: [150 - 20 * Math.sin(t * 8), 0], step: Math.sin(t * 8) } }; } return { p: mix3([LADDER_FOOT[0], LOFT, LADDER_TOP[2] + 0.4], LADDER_TOP, (k - 0.75) * 4), yaw: -90, pose: {} }; };
  stg('goldi', t72 - 0.1, climb(t72 - 0.1, t72 + 3.2, P3(CHX[2] - 0.6, F, -3.6)));
  const bedFoot = (i) => P3(BEDX[i] + (i === 2 ? -1.8 : 1.9), LOFT, -5.2);
  stg('goldi', t72 + 3.25, walk([LADDER_TOP, P3(3.0, LOFT, -4.0), bedFoot(0)], t72 + 3.25, L('R07_beds:2').t1 + 0.7, { stepLen: 0.8, endYaw: 0 }));
  const LIE = 58, lieAt = (i, sink = 0) => { const headZ = -house.D + 0.25 + 0.95, y = LOFT + BEDTOP[i] + 0.04 - sink; return P3(BEDX[i], y - 0.1, headZ + 0.74 * GH * Math.sin(rad(LIE))); };
  const jumpIn = (i, t0, dur, from, sink = 0) => (t) => { const k = clamp((t - t0) / dur), e = ease.io(k), p = mix3(from, lieAt(i, sink), e); p[1] += 0.8 * Math.sin(Math.PI * k); return { p, yaw: 0, lie: LIE * e, pose: { armL: [40 * (1 - e), 30 * e], armR: [40 * (1 - e), 30 * e] } }; };
  stg('goldi', t73 + 0.3, jumpIn(0, t73 + 0.3, 1.0, bedFoot(0)));
  stg('goldi', t73 + 1.35, (t) => { const b = quiver(t, t73 + 1.35, 0.18, 3, 4); const p = lieAt(0); p[1] += Math.abs(b); return { p, yaw: 0, lie: LIE, pose: { armL: [10, 30], armR: [10, 30] } }; });
  stg('goldi', t75 - 0.3, (t) => { const k = clamp((t - t75 + 0.3) / 1.4), e = ease.io(k), p = mix3(lieAt(0), lieAt(1), e); p[1] += 1.0 * Math.sin(Math.PI * k); return { p, yaw: 0, lie: LIE * (1 - 0.7 * Math.sin(Math.PI * k)), pose: {} }; });
  stg('goldi', t75 + 1.15, (t) => { const sink = 0.4 * ease.out(clamp((t - t75 - 1.15) / 1.0)); return { p: lieAt(1, sink), yaw: 0, lie: LIE, pose: { armL: [30, 50], armR: [30, 50] } }; });
  stg('goldi', t77 - 0.2, (t) => { const k = clamp((t - t77 + 0.2) / 1.6), e = ease.io(k), p = mix3(lieAt(1, 0.4), lieAt(2), e); p[1] += 1.0 * Math.sin(Math.PI * k); return { p, yaw: 0, lie: LIE * (1 - 0.7 * Math.sin(Math.PI * k)), pose: {} }; });
  stg('goldi', t77 + 1.45, () => ({ p: lieAt(2), yaw: 0, lie: LIE, pose: { armL: [0, 20], armR: [0, 20] } }));
  // R09: she wakes, sits up, runs to the window and climbs on the chest; the skirt snags; she turns
  stg('goldi', tWake, (t) => { const k = ease.io(clamp((t - tWake) / 0.6)), p = lieAt(2); return { p, yaw: 0, lie: lerp(LIE, 8, k), pose: { armL: [60 * k, 30], armR: [60 * k, 30] } }; });
  const WIN = P3(1.0, LOFT + 1.02, -9.95);
  stg('goldi', tRun, (t) => { const k = clamp((t - tRun) / 1.4), e = ease.io(k), from = lieAt(2), p = mix3(from, WIN, e); p[1] += 0.9 * Math.sin(Math.PI * k); return { p, yaw: lerp(0, 180, e), lie: lerp(8, 0, e), pose: { step: Math.sin(t * 14) * (1 - e), armL: [60, 0], armR: [-30, 0] } }; });
  stg('goldi', tRun + 1.45, (t) => { const tug = t > tSnag ? Math.sin(t * 11) : 0, turn = ease.io(clamp((t - tTurn) / 0.9)); return { p: [WIN[0], WIN[1], WIN[2] + 0.1 * Math.abs(tug)], yaw: lerp(180, 360, turn), pose: { armL: [150 - 60 * turn, 0], armR: [150 - 60 * turn, 0], lean: 10 * (1 - turn), snag: t > tSnag && t < tFree, headPitch: 10 * turn } }; });
  // R10: she frees the skirt, comes down, says sorry, mends the chair, is hugged
  stg('goldi', tFree - 0.8, (t) => { const tugg = pulse(t, tFree - 0.8, tFree + 0.3, 0.3, 0.2); return { p: WIN, yaw: 0, pose: { armL: [40 + 30 * Math.sin(t * 10) * tugg, 40], armR: [40, 40], headPitch: 30 * tugg, snag: t < tFree } }; });
  stg('goldi', tDown, walk([LADDER_FOOT, P3(6.6, F, -1.4), PAR10.goldi], tDown + 0.2, L('R10_sorry:2').t1 + 0.6, { stepLen: 0.8, endYaw: -60 }));
  stg('goldi', L('R10_sorry:2').t1 + 0.65, (t) => {
    const fix = pulse(t, tFix0, tFix1, 0.3, 0.3), hug = pulse(t, L('R10_sorry:8').t0, END, 0.6, 0.1), offer = pulse(t, L('R10_sorry:5').t0 - 0.2, L('R10_sorry:5').t1 + 0.3, 0.3, 0.4);
    const p = fix ? mix3(PAR10.goldi, P3(CHX[2] + 0.2, F, -3.4), clamp(fix * 1.5)) : PAR10.goldi;
    return { p, yaw: fix ? lerp(-60, 200, clamp(fix * 1.5)) : -60, pose: { armR: [fix ? 50 + 40 * Math.abs(Math.sin(t * 6)) : 70 * offer + 60 * hug, 20], armL: [60 * hug + 30 * offer, 40 * hug], headPitch: -6 } };
  });
  // R11: to the table, the fourth bowl
  stg('goldi', R11.tIn + 0.4, walk([PAR10.goldi, P3(0.4, F, -3.0), P3(-0.4, F, -6.9), KIT11.goldi], R11.tIn + 0.4, R11.tIn + 3.8, { stepLen: 0.8, endYaw: 0 }));
  stg('goldi', R11.tIn + 3.85, (t) => { const eat = t > at('R11_eat:5', 0) ? Math.max(0, Math.sin(t * 5.6)) : 0, joy = pulse(t, tBowl4, tBowl4 + 1.5, 0.3, 0.4); return { p: KIT11.goldi, yaw: 0, pose: { armR: [70 * eat + 30 + 100 * joy, 30], armL: [100 * joy, 0], headPitch: 10 * eat } }; });

  for (const k of Object.keys(tracks)) tracks[k].sort((a, b) => a[0] - b[0]);
  const stateOf = (who, t) => { let fn = tracks[who][0][1]; for (const [t0, f] of tracks[who]) { if (t0 <= t) fn = f; else break; } return fn(t); };

  // ---- faces ----------------------------------------------------------------------------------------------------------------------
  const ln = (id, k = 0) => L(id).t0 + (k ? 0 : 0);
  const FACE = {
    dad: steps([[0, 'happy'], [at('R02_hot:3', 0, -0.1), 'blow'], [at('R02_hot:3', 1, 0.2), 'happy'], [L('R02_hot:5').t0, 'jolly'], [L('R02_hot:5').t1 + 0.4, 'happy'],
      [L('R08_home:2').t0, 'puzzled'], [L('R08_home:3').t0, 'grumpy'], [L('R08_home:4').t0, 'puzzled'], [L('R08_home:7').t0, 'grumpy'], [L('R08_home:9').t0, 'sad'],
      [L('R09_bed:1').t0, 'puzzled'], [tWake, 'surprised'], [L('R09_bed:8').t0, 'puzzled'], [L('R10_sorry:3').t0, 'happy'], [L('R10_sorry:4').t0, 'kind'], [L('R10_sorry:6').t0, 'jolly'], [L('R11_eat:5').t0, 'chew'], [L('R11_eat:6').t0, 'joy']]),
    mom: steps([[0, 'happy'], [at('R02_hot:3', 0, -0.1), 'blow'], [at('R02_hot:3', 1, 0.2), 'happy'], [L('R08_home:2').t0, 'puzzled'], [L('R08_home:5').t0, 'sad'], [L('R08_home:6').t0, 'puzzled'], [L('R08_home:9').t0, 'kind'],
      [L('R09_bed:1').t0, 'puzzled'], [tWake, 'surprised'], [L('R10_sorry:3').t0, 'kind'], [L('R10_sorry:6').t0, 'joy'], [L('R11_eat:5').t0, 'chew'], [L('R11_eat:6').t0, 'joy']]),
    baby: steps([[0, 'happy'], [tHi[2], 'joy'], [tHi[2] + 2.5, 'happy'], [at('R02_hot:3', 0, -0.1), 'blow'], [at('R02_hot:3', 1, 0.2), 'happy'], [L('R08_home:2').t0, 'puzzled'], [L('R08_home:5').t0, 'cry'], [L('R08_home:6').t0, 'sad'],
      [L('R08_home:8').t0, 'cry'], [L('R08_home:9').t1 + 0.5, 'sad'], [L('R09_bed:3').t0, 'puzzled'], [tWake, 'surprised'], [L('R10_sorry:3').t0, 'sad'], [L('R10_sorry:5').t0, 'happy'], [L('R10_sorry:7').t0, 'joy'], [L('R11_eat:5').t0, 'chew'], [L('R11_eat:6').t0, 'joy']]),
    goldi: steps([[0, 'happy'], [L('R03_path:2').t0, 'hum'], [L('R03_path:3').t0, 'happy'], [at('R03_path:4', 's1', -0.3), 'curious'], [L('R04_knock:2').t0, 'awe'], [L('R04_knock:3').t0, 'curious'], [L('R04_knock:4').t0, 'shy'],
      [L('R04_knock:5').t0, 'curious'], [L('R04_knock:6').t0, 'shy'], [L('R05_bowls:2').t0, 'curious'], [tEatBig, 'hot'], [L('R05_bowls:4').t1 + 0.6, 'happy'], [tEatMid, 'cold'], [L('R05_bowls:6').t1 + 0.6, 'happy'],
      [L('R05_bowls:7').t0, 'curious'], [L('R05_bowls:8').t0, 'delight'], [at('R05_bowls:8', 's1'), 'chew'], [L('R06_chairs:1').t0, 'happy'], [L('R06_chairs:3').t0, 'curious'], [L('R06_chairs:4').t0, 'whine'],
      [L('R06_chairs:5').t0, 'happy'], [L('R06_chairs:6').t0, 'startled'], [L('R06_chairs:7').t0, 'happy'], [L('R06_chairs:8').t0, 'delight'], [tCrack, 'startled'], [tCrack + 1.6, 'wince'],
      [R7.tIn, 'sleepy'], [L('R07_beds:3').t0, 'sleepy'], [t73 + 1.3, 'wince'], [L('R07_beds:5').t0, 'startled'], [L('R07_beds:6').t0, 'whine'], [L('R07_beds:7').t0, 'sleepy'], [L('R07_beds:8').t0 + 0.6, 'asleep'],
      [tWake, 'startled'], [tRun, 'scared'], [tSnag, 'scared'], [L('R09_bed:8').t0, 'sorry'], [L('R10_sorry:1').t0, 'sorry'], [L('R10_sorry:5').t0, 'hopeful'], [L('R10_sorry:6').t0, 'happy'], [L('R10_sorry:8').t0, 'delight'],
      [L('R11_eat:4').t0, 'delight'], [L('R11_eat:5').t0, 'chew'], [L('R11_eat:6').t0, 'delight']]),
  };

  // ---- one moment ------------------------------------------------------------------------------------------------------------------
  const ACT = { dad: bears.dad, mom: bears.mom, baby: bears.baby, goldi };
  const poseActor = (who, t) => {
    const a = ACT[who], s = stateOf(who, t), m = mouthOn(who, t);
    a.group.visible = !s.hide;
    a.group.position.set(s.p[0], s.p[1], s.p[2]);
    a.group.rotation.set(-rad(s.lie || 0), rad(s.yaw || 0), 0, 'YXZ');
    const pose = { ...(s.pose || {}) };
    if (m.talking) pose.headPitch = (pose.headPitch || 0) - 3 * m.level;
    pose.headRoll = (pose.headRoll || 0) + 1.2 * Math.sin(t * 0.8 + who.length);
    a.setFace(FACE[who](t), m.open);
    a.pose(pose);
    return s;
  };
  const update = (t) => {
    house.setOpen(FAC(t)); house.setDoor(DOOR(t));
    // props
    const brk = BREAK(t), ch = Pp.chairs[2].userData.parts;
    ch.front.rotation.x = rad(70) * brk; ch.front.position.y = 0; ch.back.rotation.x = -rad(65) * brk; ch.seat.position.y = lerp(Pp.chairs[2].userData.seat, 0.08, brk); ch.seat.rotation.z = rad(12) * brk;
    ch.sides[0].rotation.z = rad(80) * brk; ch.sides[1].rotation.z = -rad(80) * brk;
    Pp.bowls[0].userData.porridge.visible = t < tEatBig + 0.4 || t > tFill; Pp.bowls[1].userData.porridge.visible = t < tEatMid + 0.4 || t > tFill; Pp.bowls[2].userData.porridge.visible = t < tEatSmall + 2.5 || t > tFill;
    Pp.bowl4.visible = t > tBowl4;
    for (const [i, b] of Pp.beds.entries()) { const q = b.userData.quilt; const lying = i === 2 && t > t77 + 1.2 && t < tWake + 0.8; q.rotation.x = rad(i === 2 ? 34 * QUILT(t) + (lying ? 10 : 0) : 0); q.position.y = b.userData.top + 0.06 + (lying ? 0.12 : 0); }
    steamAt(t);
    for (const who of Object.keys(ACT)) poseActor(who, t);
  };

  // ---- the lens ------------------------------------------------------------------------------------------------------------------
  const head = (who, t) => { const s = stateOf(who, t), a = ACT[who], hh = (who === 'goldi' ? 0.74 : 0.8) * a.height + (s.pose?.y || 0), lie = rad(s.lie || 0); return [s.p[0], s.p[1] + hh * Math.cos(lie), s.p[2] - hh * Math.sin(lie)]; };
  const follow = (who, dy = 0, w = 0.6) => (t) => { const o = [0, 0, 0]; for (let i = 0; i < 4; i++) { const p = head(who, t - w * i / 3); o[0] += p[0] / 4; o[1] += p[1] / 4; o[2] += p[2] / 4; } o[1] += dy; return o; };
  const mid = (...pts) => pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length, a[2] + p[2] / pts.length], [0, 0, 0]);
  const base = { band: 0.34, ramp: 0.3, blur: 14, exposure: 0.84, near: 1 };
  const close = (who, t0, o = {}) => ({ name: `${who} close`, t: t0, move: 1.6, at: follow(who, -0.25), yaw: 6, pitch: 12, dist: who === 'goldi' ? 9.5 : who === 'baby' ? 9.5 : 12.5, band: 0.42, drift: { dist: -0.06, yaw: 0.2 }, ...o });
  const KITCHEN = { at: [-4.3, 2.6, -6.4], yaw: 3, pitch: 13, dist: 21, band: 0.42 };
  const PARLOUR = { at: [4.4, 2.2, -4.2], yaw: -12, pitch: 13, dist: 20, band: 0.42 };
  const LOFTV = { at: [-0.4, 8.3, -6.6], yaw: 2, pitch: 9, dist: 26, band: 0.45 };
  const OPEN = { at: [0, 5.2, -5.5], yaw: 0, pitch: 14, dist: 44, band: 0.5 };
  const W104 = track([[L('R10_sorry:4').t0 - 0.5, 0], [L('R10_sorry:4').t0 - 0.1, 1], [L('R10_sorry:5').t0 - 0.5, 1], [L('R10_sorry:5').t0 - 0.1, 0]]);
  const sh = (name, t, o) => ({ name, t, move: 1.8, drift: { dist: -0.1, yaw: 0.12 }, ...o });
  const shots = [
    sh('wide: the wood and the cottage', 0, { move: 0, at: [-2, 4.5, -2], yaw: -6, pitch: 26, dist: 66, drift: { dist: -0.4, yaw: 0.15 } }),
    sh('the cottage opens', tOpen1 - 0.8, { move: 2.8, ...OPEN }),
    sh('the bears at home', at('R01_bears:1', 1, -0.6), { move: 2.2, ...KITCHEN }),
    close('dad', tHi[0] - 0.9, { yaw: 8 }), close('mom', tHi[1] - 0.5, { yaw: 2 }), close('baby', tHi[2] - 0.5, { yaw: -4 }),
    sh('three bears', at('R01_bears:2', 0, 0.2), { move: 2.0, ...KITCHEN, dist: 19 }),
    close('dad', at('R01_bears:3', 0, -0.3), { dist: 11 }), close('baby', at('R01_bears:3', 0.5, -0.4), { dist: 8.5 }),
    sh('kitchen', R2.tIn, { move: 2.0, ...KITCHEN, at: [-4.3, 2.3, -6.2], dist: 18 }),
    sh('the porridge', at('R02_hot:2', 0.3), { move: 2.0, at: [-4.4, 1.9, -5.6], yaw: 2, pitch: 22, dist: 13, band: 0.42 }),
    sh('blowing', at('R02_hot:3', 0, -0.4), { move: 1.8, ...KITCHEN, dist: 17 }),
    close('dad', L('R02_hot:5').t0 - 0.5),
    sh('out they go', tWalkOut - 0.3, { move: 2.6, at: [6, 3.4, -1], yaw: 6, pitch: 18, dist: 36, band: 0.5 }),
    sh('wide: the cottage shuts', R3.tIn + 0.2, { move: 3.0, at: [-8, 4.2, 2], yaw: -16, pitch: 22, dist: 56, band: 0.5 }),
    sh('goldilocks on the path', R3.tIn + 2.6, { move: 2.6, at: follow('goldi', -0.6, 1.0), yaw: 48, pitch: 12, dist: 16, band: 0.42, drift: { dist: 0 } }),
    sh('flowers and butterflies', t33 - 0.2, { move: 2.2, at: (t) => add(head('goldi', t), [1.0, -1.0, 0]), yaw: 30, pitch: 16, dist: 13, band: 0.42 }),
    sh('she sees the house', at('R03_path:4', 's1', -0.6), { move: 2.4, at: (t) => add(head('goldi', t), [3.0, 0.6, -1.6]), focus: (t) => head('goldi', t), yaw: 40, pitch: 8, dist: 16, band: 0.5 }),
    sh('to the door', R4.tIn + 0.2, { move: 2.6, at: follow('goldi', 0.6, 1.0), yaw: -30, pitch: 14, dist: 22, band: 0.45, drift: { dist: 0 } }),
    sh('a big door', t42 - 0.6, { move: 2.0, at: [0.4, 2.9, 2.0], focus: (t) => head('goldi', t), yaw: -16, pitch: 6, dist: 15, band: 0.5 }),
    sh('knock knock', t43 - 0.4, { move: 1.6, at: (t) => add(head('goldi', t), [0.1, -0.3, 0]), yaw: -42, pitch: 10, dist: 10.5, band: 0.45 }),
    sh('no answer', L('R04_knock:5').t0 - 0.3, { move: 2.2, at: [0, 3.6, 1.2], focus: (t) => head('goldi', t), yaw: -24, pitch: 12, dist: 20, band: 0.5 }),
    sh('the door creaks', t46 - 0.2, { move: 2.0, at: [0.1, 2.4, 1.2], focus: (t) => head('goldi', t), yaw: -14, pitch: 10, dist: 14, band: 0.5 }),
    sh('into the house', R5.tIn + 0.4, { move: 3.0, ...OPEN, dist: 40 }),
    sh('to the table', R5.tIn + 3.4, { move: 2.6, ...KITCHEN, dist: 18 }),
    close('goldi', at('R05_bowls:3', 0, -0.4), { at: (t) => add(head('goldi', t), [0.3, -0.6, 0.5]), pitch: 18, dist: 11 }),
    close('goldi', at('R05_bowls:5', 0, -0.4), { at: (t) => add(head('goldi', t), [0.3, -0.6, 0.5]), pitch: 18, dist: 11 }),
    close('goldi', at('R05_bowls:7', 0, -0.4), { at: (t) => add(head('goldi', t), [0.3, -0.6, 0.5]), pitch: 18, dist: 10.5 }),
    sh('the parlour', R6.tIn + 0.2, { move: 2.6, ...PARLOUR }),
    close('goldi', at('R06_chairs:3', 0, 1.2), { at: follow('goldi', -0.4, 0.8), pitch: 14, dist: 13 }),
    sh('three chairs', at('R06_chairs:5', 0, -0.4), { move: 2.0, ...PARLOUR, at: [5.2, 2.0, -4.6], dist: 17 }),
    close('goldi', at('R06_chairs:6', 0, -0.2), { at: follow('goldi', -0.3, 0.6), pitch: 14, dist: 11 }),
    close('goldi', at('R06_chairs:7', 0, 0.5), { at: follow('goldi', -0.2, 0.6), yaw: -26, pitch: 14, dist: 11 }),
    sh('crack', tCrack - 0.8, { move: 1.4, ...PARLOUR, at: [6.6, 1.4, -4.6], yaw: -26, dist: 14 }),
    close('goldi', R7.tIn - 0.2, { at: follow('goldi', -0.2, 0.6), pitch: 12, dist: 10 }),
    sh('up the ladder', t72, { move: 2.6, at: [5.0, 6.6, -3.2], focus: (t) => head('goldi', t), yaw: -8, pitch: 10, dist: 24, band: 0.55 }),
    sh('three beds', at('R07_beds:2', 1, -0.6), { move: 2.2, ...LOFTV }),
    sh('the hard bed', t73 + 0.5, { move: 1.8, at: (t) => add(head('goldi', t), [1.2, -0.2, 1.6]), focus: (t) => head('goldi', t), yaw: 14, pitch: 10, dist: 13, band: 0.45 }),
    sh('the soft bed', t75 + 0.4, { move: 1.8, at: (t) => add(head('goldi', t), [0.4, -0.2, 1.6]), focus: (t) => head('goldi', t), yaw: 4, pitch: 14, dist: 12, band: 0.45 }),
    sh('the small bed', t77 + 0.3, { move: 2.0, at: (t) => add(head('goldi', t), [-0.4, -0.2, 1.6]), focus: (t) => head('goldi', t), yaw: -6, pitch: 12, dist: 12, band: 0.45 }),
    sh('asleep', t78 + 0.5, { move: 3.0, ...LOFTV, dist: 30, at: [0, 8.0, -6.4] }),
    sh('the bears come home', R8.tIn + 0.2, { move: 3.4, at: [10, 4.0, 2], yaw: 10, pitch: 18, dist: 48, band: 0.55, drift: { dist: -0.3 } }),
    sh('the bowls', at('R08_home:2', 0, -0.6), { move: 2.2, ...KITCHEN, dist: 18 }),
    close('dad', L('R08_home:3').t0 - 0.4),
    close('mom', L('R08_home:4').t0 - 0.2, { dist: 11.5 }),
    close('baby', L('R08_home:5').t0 - 0.4, { dist: 9 }),
    sh('to the parlour', t86 + 0.4, { move: 2.4, ...PARLOUR, at: [2.6, 2.4, -3.6], yaw: -10, dist: 21 }),
    close('baby', L('R08_home:8').t0 - 0.4, { dist: 10, yaw: 4 }),
    sh('a hug', t89 - 0.2, { move: 2.0, at: [1.6, 2.6, -1.4], yaw: -14, pitch: 12, dist: 15, band: 0.5 }),
    sh('snoring upstairs', R9.tIn + 0.3, { move: 3.0, ...LOFTV, dist: 40, at: [2.4, 5.4, -5.0] }),
    sh('up the ladder after the sound', L('R09_bed:2').t0 - 0.5, { move: 2.0, at: [6.4, 2.4, -1.6], focus: [7.6, 2.6, -1.4], yaw: -14, pitch: 6, dist: 17, band: 0.55 }),
    sh('baby tiptoes', t93 - 0.2, { move: 2.2, at: [3.4, 8.2, -6.6], focus: (t) => head('baby', t), yaw: -10, pitch: 11, dist: 18, band: 0.5 }),
    sh('the quilt', tLift - 1.0, { move: 1.6, at: [4.4, 7.9, -8.4], yaw: -6, pitch: 12, dist: 13, band: 0.5 }),
    sh('eyes meet', tWake - 0.6, { move: 1.8, ...LOFTV, at: [0.6, 8.4, -6.2], dist: 22 }),
    sh('to the window', tRun - 0.2, { move: 1.6, at: [1.4, 8.6, -8.6], focus: (t) => head('goldi', t), yaw: 4, pitch: 12, dist: 15, band: 0.5 }),
    close('goldi', at('R09_bed:8', 's1', -0.6), { at: follow('goldi', -0.2, 0.5), yaw: 8, pitch: 10, dist: 11 }),
    sh('the skirt freed', R10.tIn + 0.2, { move: 2.0, at: [1.0, 8.6, -8.2], focus: (t) => head('goldi', t), yaw: 6, pitch: 12, dist: 14, band: 0.5 }),
    sh('down to the parlour', t102 + 0.6, { move: 3.0, ...PARLOUR, at: [3.2, 2.4, -2.6], yaw: -6, dist: 22 }),
    sh('sorry, and forgiven', L('R10_sorry:3').t0 - 0.6, { move: 1.8, at: (t) => mid(head('goldi', t), head('dad', t)), focus: (t) => mix3(head('goldi', t), head('dad', t), W104(t)), yaw: 4, pitch: 10, dist: 17, band: 0.55, drift: { dist: -0.08, yaw: 0.1 } }),
    sh('mending', tFix0 - 0.6, { move: 2.0, ...PARLOUR, at: [6.0, 1.8, -3.6], yaw: -24, dist: 16 }),
    sh('the hug', L('R10_sorry:8').t0 - 0.6, { move: 1.8, at: (t) => mid(head('baby', t), head('goldi', t)), focus: (t) => head('baby', t), yaw: 14, pitch: 10, dist: 12, band: 0.5 }),
    sh('back to the table', R11.tIn + 0.3, { move: 2.6, ...KITCHEN, dist: 20 }),
    sh('a fourth bowl', at('R11_eat:4', 0, -0.4), { move: 1.8, at: [-1.6, 2.2, -5.8], yaw: -8, pitch: 18, dist: 12, band: 0.45 }),
    sh('all four', at('R11_eat:5', 0, -0.3), { move: 2.0, ...KITCHEN, dist: 19 }),
    sh('wide: friends', at('R11_eat:6', 0, -0.2), { move: 4.0, ...OPEN, dist: 50, drift: { dist: 0.35, yaw: 0.1 } }),
  ];

  // ---- the sound ----------------------------------------------------------------------------------------------------------------
  D.loop('amb.birds_day', 0, END - 0.4, { gain_db: -6, fadeIn: 2.0, fadeOut: 2.4 });
  D.loop('amb.breeze', 0, END - 0.4, { gain_db: -8, fadeIn: 1.2, fadeOut: 2.4 });
  D.loop('music.home', 0.4, R3.tIn + 0.6, { gain_db: -5, fadeIn: 1.5, fadeOut: 2.2 });
  D.loop('music.build', R3.tIn + 1.0, R8.tIn - 0.2, { gain_db: -6, fadeIn: 1.5, fadeOut: 1.4 });
  D.loop('music.wolf', R8.tIn + 0.4, L('R09_bed:8').t0, { gain_db: -8, fadeIn: 1.8, fadeOut: 1.4 });
  D.loop('music.home', L('R10_sorry:3').t0, END - 0.6, { gain_db: -5, fadeIn: 2.0, fadeOut: 2.6 });
  const flaps = (t, n, id = 'paper.flap_up', g = -3) => { for (let k = 0; k < n; k++) D.sound(id, t + 0.18 + k * 0.56, { gain_db: g - k * 2.5 }); };
  flaps(0.3, 4); flaps(tOpen1 + 0.2, 2, 'paper.flap_up', -2); flaps(tShut + 0.4, 2, 'paper.fold_down', -3); flaps(tOpen2 + 0.2, 2, 'paper.flap_up', -2);
  for (let k = 0; k < 3; k++) D.sound('paper.pat', at('R04_knock:3', 0, 0.25 + k * 0.35), { gain_db: 2 });
  for (let k = 0; k < 3; k++) D.sound('paper.pat', at('R04_knock:3', 0, 1.5 + k * 0.35), { gain_db: 1 });
  D.sound('tn.squeak', tDoor, { gain_db: -2, rate: 0.7 });
  D.sound('wg.tiptoe', tDoor + 0.7, { gain_db: -3 });
  D.sound('wc.boing', t63 + 1.6, { gain_db: -8 });
  D.sound('wolf.flop', at('R06_chairs:5', 0.5), { gain_db: -4 });
  D.sound('house.brick_hold', tCrack, { gain_db: 0 }); D.sound('wolf.flop', tCrack + 0.4, { gain_db: 0 });
  D.sound('wolf.flop', t73 + 1.3, { gain_db: -2 });
  D.sound('wg.snore', t78 + 1.4, { gain_db: -4 }); D.sound('wg.snore', R9.tIn + 0.5, { gain_db: -3 }); D.sound('wg.snore', L('R09_bed:1').t1 + 0.2, { gain_db: -4 });
  D.sound('sm.paper_rustle', tLift, { gain_db: -1 });
  D.sound('wg.pop', tWake + 0.1, { gain_db: -2 });
  D.sound('sm.scurry', tRun + 0.1, { gain_db: -2 });
  for (let k = 0; k < 6; k++) D.sound('build.brick', tFix0 + 0.3 + k * 0.55, { gain_db: -3 - (k % 2) * 2 });
  D.sound('ui.pop', tFix1, { gain_db: -2 });
  D.sound('spk.bird_finch', 2.4, { gain_db: -4 }); D.sound('spk.bird_robin', R3.tIn + 3.0, { gain_db: -5 }); D.sound('spk.bird_finch', R8.tIn + 1.2, { gain_db: -5 });
  for (let k = 0; k < 5; k++) D.sound('foot.pig.grass', R3.tIn + 1.6 + k * 0.6, { gain_db: -4 });

  const _h = new THREE.Vector3();
  const speakerPoint = (who) => { const a = ACT[who]; if (!a) return [[0, 0, 0]]; const R = a.headR || 0.155, c = who === 'goldi' ? 0.155 : R * 0.98;
    return [[0, c, 0.12], [-R * 0.6, c + R * 0.2, 0.1], [R * 0.6, c + R * 0.2, 0.1], [0, c - R * 0.6, 0.14]].map((p) => v3(a.headPoint(p[0], p[1], p[2], _h))); };
  return { update, shots, base, speakerPoint, stateOf };
}
