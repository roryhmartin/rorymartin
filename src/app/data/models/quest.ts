import { Texture } from './texture';

export interface Quest {
  name: string;
  description: string;
  stack: string;
  texture: Texture;
  // Optional: quests without a public link render as plain cards.
  href?: string;
}
