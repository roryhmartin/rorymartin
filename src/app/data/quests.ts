import { Quest } from './models/quest';

// Side projects. Add an href to make a card link somewhere.
export const QUESTS: Quest[] = [
  {
    name: 'PHP School',
    description:
      'Core developer on an open-source site that teaches PHP: Vue components, progress trackers, modals and bug fixes.',
    stack: 'Vue · Tailwind · JS',
    texture: 'hatch',
    href: 'https://www.phpschool.io/',
  },
  {
    name: 'DialedIn',
    description:
      'Employee-first scheduling for small UK hospitality venues, built by someone who has worked the shifts.',
    stack: 'Angular · .NET · EF Core',
    texture: 'stipple',
  },
  {
    name: 'Office Time Tracker',
    description: 'A small tool for tracking office days against a hybrid working target.',
    stack: 'Blazor WebAssembly',
    texture: 'hatch-dense',
    href: 'https://roryhmartin.github.io/OfficeTimeTracker/',
  },
  {
    name: '3D Art',
    description: 'Fantasy concepts and sculpts, to keep the creative side alive.',
    stack: 'ZBrush · Blender',
    texture: 'stipple',
    href: 'https://www.artstation.com/rorymartin',
  },
];
