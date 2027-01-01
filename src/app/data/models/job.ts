import { Texture } from './texture';

// A job card in Past Deeds.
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
