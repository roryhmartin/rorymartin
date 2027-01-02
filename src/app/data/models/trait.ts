import { DieFace } from './die-face';

export interface Trait {
  name: string;
  description: string;
  score: DieFace;
}
