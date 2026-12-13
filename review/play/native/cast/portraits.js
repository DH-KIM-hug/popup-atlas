// Portraits fitted to the neck pivots of the first set of native tales. Each original
// face/mouth switch owns its new print, so speech and costume cues have one clock.
import * as THREE from 'three';
import { paperKit, shade, D2 } from './paper.js';
import { buildHead } from './person.js';
import { drawFace, drawMouth, PERSON_FACES, INK } from './faces.js';

const chestnut = '#794229', black = '#382328', gold = '#e1a03b', silver = '#d4c7b7';
const straw = '#f2c466', ginger = '#ad532d', raven = '#271f28', ash = '#776062';
// Only the named people get human portraits. Masks, animals and toys have their own prints.
const people = {
  beauty_beast: { belle: chestnut, father: silver, 'sister a': black, 'sister b': ginger, prince: chestnut },
  bremen: { miller: silver, boss: black, robber: chestnut, robber3: ash },
  byeoljubu: { sage: silver },
  cinderella: { cind: gold, sisa: raven, sisb: ginger, step: ash, fairy: silver, prince: chestnut, coachman: ash, footman: chestnut },
  elves_shoemaker: { shoe: silver, wife: silver, custa: chestnut, custb: ginger, custc: black, elfa: gold, elfb: ginger },
  frog_prince: { princess: gold, king: silver, prince: chestnut },
  gingerbread: { granny: silver, grandpa: silver, thresha: black, threshb: chestnut, mowa: ginger, mowb: ash },
  goldilocks: { goldi: straw },
  hansel: { hans: chestnut, gret: gold, step: black, father: chestnut, witch: silver },
  heungbu: { heung: black, nol: raven, hwife: raven, nwife: black, kid1: chestnut, kid2: black },
  kkultteok: { 다현: chestnut, 이현: black, 은우: raven },
  little_mermaid: { mer: '#bf4938', sisa: gold, sisb: chestnut, sisc: black, sisd: '#995878', sise: ginger, granny: silver, prince: black, lady: gold },
  magic_jar: { farmer: black, wife: raven, rich: black, father: silver, boy: chestnut, girl: black },
  magpie: { scholar: raven, lady: black },
  night_before: { child: chestnut },
  nutcracker: { clara: chestnut, fritz: ginger, godfather: ash, prince: chestnut, fairy: gold },
  princess_pea: { king: silver, queen: ash, prince: chestnut, princess: gold },
  red_car: { kid: chestnut },
  sleeping_beauty: { king: ash, queen: chestnut, princess: gold, fred: ginger, forange: gold, fyellow: chestnut, fgreen: black, fblue: ash, fpurple: raven, young: gold, old: silver, granny: silver, grandpa: silver, prince: chestnut, cook: ash, kid: chestnut },
  snow_white: { snow: raven, queen: black, hunter: chestnut, prince: chestnut },
  ugly_duckling: { farmer: chestnut, grandma: silver },
  unicorn: { kid: chestnut },
};
const mood = {
  wide: 'surprised', wow: 'surprised', wonder: 'surprised', fear: 'scared', big: 'curious', puzzle: 'curious',
  arc: 'joy', excited: 'joy', laugh: 'joy', shut: 'sleep', closed: 'sleep', half: 'sleep', worried: 'worry',
  cry: 'sad', tear: 'sad', teary: 'sad', down: 'sad', sorry: 'sad', ashamed: 'sad', soft: 'kind',
};
function lookFor(key) {
  const look = PERSON_FACES[mood[key] || key] || PERSON_FACES.happy;
  if (/angry|firm|stern|cross|greedy|grumpy|snooty|sly|sulk|brave/.test(key))
    return { ...look, brow: [1.55, -0.87, 0.2], mouth: /greedy|sly/.test(key) ? 'smile' : 'frown' };
  return look;
}
const expression = m => m.name.match(/\(([^)]+)\)$/)?.[1] || 'calm';
const spoken = /(:[ot]|_o|\/o|\+)$/;
const lips = { open: 'smileOpen', talk: 'smileOpen', wow: 'gasp', shout: 'gasp', oh: 'oBig', oo: 'oBig',
  grin: 'grin', small: 'o', wail: 'gasp', sadopen: 'frownOpen', cry: 'gasp', teeth: 'eek', yawn: 'gasp', down: 'frown', pout: 'flat' };

export function portrait(H, tale, parent, cards) {
  const name = parent.name.replace(/ head$/, ''), palette = people[tale];
  if (!palette || !Object.hasOwn(palette, name)) return false;
  const faces = cards.filter(m => /\bface( \(|$)/.test(m.name) && !m.name.includes('mud'));
  const eyes = cards.filter(m => /\beyes \(/.test(m.name));
  const mouths = cards.filter(m => /\b(mouth|chin) \(/.test(m.name));
  const print = faces[0];
  if (!print) return false;
  print.geometry.computeBoundingBox();
  const box = print.geometry.boundingBox, size = box.getSize(new THREE.Vector3());
  const scale = size.y / 0.83, w = THREE.MathUtils.clamp(size.x / scale * 0.46, 0.34, 0.49), h = 0.83;
  const d = w * 0.83, root = new THREE.Group();
  root.name = name + ' portrait';
  root.scale.setScalar(scale);
  root.position.set(print.position.x + (box.min.x + box.max.x)/2, print.position.y + box.min.y,
    print.position.z - scale * d * 0.72);
  parent.add(root);
  const K = paperKit(H, { T: 0.024, ppu: 190, seed: 8000 + name.charCodeAt(0) });
  const locks = cards.find(m => /\bhair\b/.test(m.name));
  const hair = locks?.userData.card.color || palette[name], hairDeep = shade(hair, -0.23);
  const elder = palette[name] === silver;
  const skin = elder ? '#edbd96' : /heung|farmer|miller|hunter|scholar|hans|shoe/.test(name) ? '#e9b48a' : '#f6cda9';
  const fringe = /kid|hans|gret|snow|clara|goldi|elf|은우|이현|다현/.test(name) ? 'bangs' :
    /step|queen|king|lady|wife|prince|scholar|rich|nol/.test(name) ? 'part' : 'swept';
  buildHead(K, root, name, { w, d, h, hair, hairDeep, cut: locks ? 'long' : 'short' }, skin);
  const F = { w, h, top: 0.9*h, hair, hairDeep, skin, fringe, wrinkles: elder,
    cheek: '#f59986', eye: INK.eye, brow: hairDeep, ex: 0.38*w, ey: 0.36*h, er: 0.084*h, my: 0.16*h };
  const z = d + 0.02;
  const hide = m => m.layers.disable(0);
  for (const m of cards) {
    if (/\b(skull|fringe)\b/.test(m.name)) hide(m);
    if (/\b(hair|bun|topknot)\b/.test(m.name)) m.position.z -= scale*d*0.8;
    if (/\b(beard|tiara|mud face|rice|glasses)\b/.test(m.name)) m.position.z += scale*d*0.36;
  }
  function mount(m, piece, y, depth, tint) {
    hide(m);
    const card = K.card(piece, { name: m.name + ' print', parent: m, back: false, tint, thick: 0.018 });
    card.position.copy(root.position).sub(m.position);
    card.position.y += scale*y;
    card.position.z += scale*depth;
    card.scale.copy(root.scale);
  }
  if (eyes.length) faces.forEach(hide);
  for (const m of eyes.length ? eyes : faces) {
    const key = expression(m), moodKey = key.replace(spoken, ''), look = lookFor(moodKey);
    const piece = K.piece((c, ink) => {
      c.translate(0, 0.02);
      drawFace(c, ink, F, mouths.length ? { ...look, mouth: 'none', talk: 'none' } : look, spoken.test(key));
      if (/cry|teary|tear/.test(moodKey)) {
        c.fillStyle = ink('#8bcde4', 'print');
        for (const s of [-1,1]) D2.ell(c, s*F.ex, F.ey-0.1, 0.021, 0.038);
      }
      c.translate(0, -0.02);
    }, 2*w + 0.17, h + 0.05, m.name, { layer: { depth: 0.23 }, soft: 0.1 });
    mount(m, piece, -0.02, z, skin);
  }
  for (const m of mouths) {
    const key = expression(m).toLowerCase(), shape = lips[key] || (['flat','frown','o','wavy'].includes(key) ? key : 'smile');
    const piece = K.piece((c, ink) => drawMouth(c, col => ink(col), { ...F, my: 0.135 }, shape), 0.32, 0.22, m.name, { soft: 0, res: 480 });
    mount(m, piece, F.my - 0.135, z + 0.024, INK.mouth);
  }
  return true;
}
