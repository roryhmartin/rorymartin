import { Texture } from './texture';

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
