// Shapes for the site's content. TypeScript checks every data file against these at build time.

export type Texture = 'hatch' | 'hatch-dense' | 'crosshatch' | 'stipple';

export interface Job {
  id: string;
  org: string;
  era: string;
  title: string;
  texture: Texture;
  intro: string;
  points: string[];
  skills: string[];
}

export interface Item {
  name: string;
  glyph: string;
  flavour: string;
  texture: Texture;
}

export interface Quest {
  name: string;
  description: string;
  stack: string;
  texture: Texture;
  // Optional: quests without a public link render as plain cards.
  href?: string;
}

export interface Tome {
  name: string;
  where: string;
  grade: string;
  note: string;
  texture: Texture;
}
