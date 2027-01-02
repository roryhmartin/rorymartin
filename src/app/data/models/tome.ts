import { Texture } from './texture';

export interface Tome {
  name: string;
  where: string;
  grade: string;
  note: string;
  texture: Texture;
}
