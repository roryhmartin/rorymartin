import { Texture } from './texture';

// A qualification card in Tomes of Learning.
export interface Tome {
  name: string;
  where: string;
  grade: string;
  note: string;
  texture: Texture;
}
