// 콩쥐팥쥐 / the toad 「두꺼비」: a squat lime-green toad (톡톡's design: darker round spots, a big cream belly, two big
// eye domes, pink cheeks, a very wide smiling mouth), about 0.9 high on stage. It hops in and plugs the jar's hole.
import { buildFrog } from './cast_frog.js';

export const TOAD = { kind: 'frog', name: 'toad', height: 0.92, seed: 7400, ppu: 210,
  skin: '#9cc24e', skinDeep: '#6f9a34', skinLit: '#b9d46e', belly: '#f3e8bc', cheek: '#f4a3a8', lip: '#4f6a22',
  faces: ['happy', 'joy'] };

/** The toad: { group, pose({ leap, crouch, lean, y, jaw ... }), setFace('happy' | 'joy', open, level), speakerPoints(), clips() } */
export const buildToad = (H) => buildFrog(H, TOAD);
