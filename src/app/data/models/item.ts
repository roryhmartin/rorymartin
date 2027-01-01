import { Texture } from './texture';

// A skill card in the Inventory.
export interface Item {
  name: string;
  glyph: string;
  flavour: string;
  texture: Texture;
}
