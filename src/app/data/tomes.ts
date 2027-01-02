import { Tome } from './models/tome';

// Qualifications, newest first.
export const TOMES: Tome[] = [
  {
    name: 'Software Developer Apprenticeship',
    where: 'Level 4',
    grade: 'Merit',
    note: 'The trial that turned a career changer into a developer.',
    texture: 'hatch-dense',
  },
  {
    name: 'Computer Games Design',
    where: 'BSc (Hons) · University',
    grade: 'Upper Second',
    note: 'Sculpting, UI, environments and game engines. Named best game engineer at college.',
    texture: 'hatch',
  },
  {
    name: 'Programmable Logic Controllers',
    where: 'EAL Level 3 · College',
    grade: 'Ladder logic',
    note: 'Programming and fault finding Siemens and Allen Bradley PLCs.',
    texture: 'stipple',
  },
];
