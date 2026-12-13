// Species-specific folded heads. Keep the jaw, beak, ears and their pivots from the film.
// Coordinates are relative to the print: one unit across the face.
import * as THREE from 'three';
import { paperKit, shade, mix, D2, blob, sym } from './paper.js';
import { drawDotEye } from './eyes.js';

function palette(tale, name) {
  switch (tale) {
    case 'ant_grasshopper': return name === 'hop' ? '#9cb941' : '#b35b32';
    case 'bremen': return { donkey: '#af9b8e', dog: '#c88647', cat: '#eb9242', rooster: '#d65437' }[name];
    case 'byeoljubu': return { jara: '#8fac48', rabbit: '#ffefd4', squirrel: '#c78038', boar: '#754835' }[name];
    case 'fox_crane': return { fox: '#e67834', crane: '#fff7e6' }[name];
    case 'goldilocks': return { dad: '#94592e', mom: '#c18249', baby: '#dc9d56' }[name];
    case 'lion_mouse': return name === 'lion' ? '#f2b447' : '#ab8c76';
    case 'magpie': return /magpie|chick/.test(name) ? (name.includes('chick') ? '#6f6170' : '#343447') : null;
    case 'nutcracker': return name === 'mouse' ? '#918394' : null;
    case 'rabbit': return { rabbit: '#fff0db', turtle: '#8db049' }[name];
    case 'red_hen': return { cat: '#c7ac8f', dog: '#ca8e56', pig: '#f1a19a', hen: '#c7563a' }[name] || '#ffcc4d';
    case 'ugly_duckling': return /grey|young/.test(name) ? '#afa092' : /duckling/.test(name) ? '#ffce4d' :
      /duck|swan|goose|hen|rooster/.test(name) ? '#fff4dc' : null;
    case 'unicorn': return { sheep: '#a78063', deer: '#ce8b4b', horse: '#af7042', unicorn: '#fff6ea' }[name];
  }
}
function eyeKind(key) {
  if (/shut|sleep|closed|squeeze/.test(key)) return 'shut';
  if (/arc|amused|happy|joy/.test(key)) return 'arc';
  if (/worry|sorry|sad|fear|droop|tear/.test(key)) return 'sad';
  if (/sly|smug|firm|stern|grumpy|side|lazy|half|cross/.test(key)) return 'sly';
  if (/wide|surprise/.test(key)) return 'wide';
  if (/big|shiny|cry/.test(key)) return 'shiny';
  return 'dot';
}
export function critterHead(H, tale, parent, cards) {
  if (!parent.name.endsWith(' head')) return false;
  const name = parent.name.slice(0,-5), fur = palette(tale, name);
  const faces = cards.filter(m => /\bface \(/.test(m.name));
  if (!fur || !faces.length) return false;
  const face = faces[0];
  face.geometry.computeBoundingBox();
  const B = face.geometry.boundingBox, width = B.max.x - B.min.x;
  const h = (B.max.y - B.min.y)/width, d = Math.min(0.39, h*0.44);
  const group = new THREE.Group();
  group.name = name + ' cheeks';
  group.position.copy(face.position);
  group.position.x += (B.max.x + B.min.x)/2;
  group.position.y += B.min.y;
  group.position.z -= width * (d + 0.014);
  group.scale.setScalar(width);
  parent.add(group);
  const K = paperKit(H, { T: 0.021, ppu: 178, seed: 9381 + name.charCodeAt(0) });
  const pale = mix(fur, '#fff4dc', 0.63);
  const ring = (y, w, depth) => [y*h,w,depth*d,Math.min(w*0.46,d*0.53),0,d*(1-depth),0.066];
  K.tube(name+' crown', [ring(0,0.31,0.7), ring(0.23,0.46,0.94), ring(0.52,0.49,1),
    ring(0.8,0.43,0.92), ring(0.96,0.29,0.67), ring(1,0.15,0.46)], {
    parent:group, capTop:true, capBottom:true, tint:fur, paint: (P,S) => {
      S.fill(P,f => f.i === 0 ? mix(fur,pale,0.45) : fur);
      S.layer(P,shade(fur,-0.075),(c,f) => {
        if (f.kind !== 'cap' && f.i === 3) c.fillRect(-f.hw,0,2*f.hw,0.014);
      });
    }
  });
  for (const card of cards) if (/\bskull$/.test(card.name)) card.layers.disable(0);
  const mask = /fox|cat|magpie|dog|baby|deer|squirrel/.test(name);
  for (const m of faces) {
    const key = m.name.split('(').at(-1), kind = eyeKind(key);
    const piece = K.piece((c, ink) => {
      c.fillStyle = ink(fur);
      blob(c, sym([[0,h*0.97],[0.28,h*0.9],[0.43,h*0.72],[0.49,h*0.4],[0.4,h*0.14],[0.21,h*0.025],[0,h*0.015]]));
      if (name === 'crane') {
        c.fillStyle = ink('#c53528');
        blob(c, sym([[0,0.99*h],[0.2,0.94*h],[0.23,0.84*h],[0,0.79*h]]));
        c.fillStyle = ink('#302729');
        blob(c, sym([[0,0.23*h],[0.26,0.14*h],[0.18,0.045*h],[0,0.01*h]]));
      }
      if (mask) {
        c.fillStyle = ink(pale);
        blob(c, sym([[0,h*0.33],[0.29,h*0.47],[0.46,h*0.45],[0.38,h*0.17],[0.21,h*0.05],[0,h*0.03]]));
      }
      for (const sx of [-1,1]) {
        c.fillStyle = ink('#ef947e','print'); D2.ell(c, sx*0.326,h*0.405,0.072,h*0.046);
        c.save(); c.translate(sx*0.206,h*0.593); c.scale(-sx,1);
        drawDotEye(c,ink,kind,{ r:Math.min(0.091,h*0.106), fur, brow:shade(fur,-0.54) });
        c.restore();
      }
      if (/cat|fox|lion|dog|deer/.test(name)) {
        c.fillStyle = ink(shade(fur,-0.15),'print');
        for (const i of [-1,0,1]) D2.ell(c,i*0.081,h*0.865,0.024,h*(i ? 0.044 : 0.073),i*0.21);
      }
    },1.16,h+0.08,m.name,{layer:{depth:0.2},soft:0.06});
    const print = K.card(piece,{parent:m,name:m.name+' new print',back:false,tint:fur,thick:0.015});
    print.position.copy(group.position).sub(m.position); print.position.z += width*(d+0.014);
    print.scale.copy(group.scale);
    m.layers.disable(0);
  }
  return true;
}

export function frogCups(H, head, scale, x, y, z, r, body) {
  const K = paperKit(H, { T: 0.016, ppu: 240 });
  const ring = (at, size) => [r*at, r*size, r*size, r*size*0.54];
  for (const sign of [-1,1]) {
    const cup = K.tube('frog eye cup', [ring(-1.56,0.42),ring(-1.14,0.92),ring(-0.44,1.07),ring(-0.06,0.98)], {
      parent: head, rx: Math.PI/2, x: sign*x*scale, y: y*scale, z: z*scale,
      capBottom: true, tint: body, paint: (P,S) => S.fill(P,f => f.i === 2 ? shade(body,0.15) : body)
    });
    cup.scale.setScalar(scale);
  }
}
