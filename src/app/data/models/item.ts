import { Texture } from './texture';

export interface Item {
  name: string;
  glyph: string;
  flavour: string;
  texture: Texture;
}
