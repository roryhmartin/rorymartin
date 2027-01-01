import { Texture } from './texture';

// A project card in Side Quests.
export interface Quest {
  name: string;
  description: string;
  stack: string;
  texture: Texture;
  // Optional: quests without a public link render as plain cards.
  href?: string;
}
