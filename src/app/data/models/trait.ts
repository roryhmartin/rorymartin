import { DieFace } from './die-face';

// A trait on the character card, scored with a die face.
export interface Trait {
  name: string;
  description: string;
  score: DieFace;
}
