// 요술 항아리 / the village's children and their dog (R05: "아이들은 깡충깡충 뛰고, 강아지도 멍멍"): two small people from
// the one person model (only the faces they use) and a paper dog with an open-mouth twin for its bark.
import * as THREE from 'three';
import { blob, line, ribbon, D2, pivot } from '../../lib/actor.js';
import { buildPerson, STYLES } from './person.js';

export function buildKids(H, PK) {
  const boy = buildPerson(H, 'boy', { ...STYLES.farmer, top: '#f0c94a', topDeep: '#d9b03a', pants: '#5d7fb0', pantsDeep: '#4b6a96', tie: '#d2493c', hair: 'kid', scale: 0.62, edge: '#f0dca0', faces: ['joy', 'smile'] });
  const girl = buildPerson(H, 'girl', { ...STYLES.wife, top: '#f4a6b8', topDeep: '#e08ea2', skirt: '#e8c04a', skirtDeep: '#d0a838', tie: '#5d7fb0', scale: 0.6, edge: '#f4d0d8', faces: ['joy', 'smile'] });
  const dogPiece = (open) => PK.piece((c, ink) => {
    c.fillStyle = ink('#f3ead8'); blob(c, [[-0.42, 0.18], [-0.4, 0.42], [0.2, 0.46], [0.3, 0.42], [0.34, 0.2], [0.3, 0.16], [-0.36, 0.14]]);   // body
    for (const x of [-0.34, -0.2, 0.14, 0.26]) D2.rect(c, x - 0.04, 0.0, 0.08, 0.2, 0.03);                                                          // legs
    c.fillStyle = ink('#f3ead8'); blob(c, [[0.18, 0.44], [0.26, 0.66], [0.44, 0.7], [0.6, 0.58], open ? [0.6, 0.5] : [0.58, 0.48], [0.36, 0.42]]);   // head
    if (open) { c.fillStyle = ink('#8c3a2e'); blob(c, [[0.42, 0.5], [0.62, 0.52], [0.6, 0.42], [0.44, 0.44]]); }
    c.fillStyle = ink('#b07a4a'); blob(c, [[0.24, 0.66], [0.3, 0.74], [0.36, 0.7], [0.34, 0.56], [0.26, 0.58]]);                                       // ear
    c.fillStyle = ink('#b07a4a'); ribbon(c, [[-0.4, 0.38], [-0.5, 0.5], [-0.46, 0.6]], 0.06, 0.04);                                                   // tail
    c.fillStyle = ink('#2b1a12', 'print'); D2.ell(c, 0.46, 0.62, 0.025, 0.028); D2.ell(c, 0.6, 0.57, 0.03, 0.025);
    c.fillStyle = ink('#b07a4a', 'print'); D2.ell(c, -0.1, 0.34, 0.1, 0.07);
  }, 1.2, 0.8, `dog ${open ? 'bark' : 'shut'}`, { layer: { depth: 0.5 } });
  const dog = new THREE.Group(); dog.name = 'dog';
  const shut = PK.card(dogPiece(false), { name: 'dog', back: 'mirror', parent: dog }), bark = PK.card(dogPiece(true), { name: 'dog bark', back: 'mirror', parent: dog });
  bark.visible = false;
  H.scene.add(boy.group, girl.group, dog);
  return { boy, girl, dog, bark: (on) => { bark.visible = on; shut.visible = !on; } };
}
