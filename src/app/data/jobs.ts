import { Job } from './models';

// Newest first. Add a job by adding an object to the top of this list.
export const JOBS: Job[] = [
  {
    id: 'dfe',
    org: 'Department for Education',
    era: 'Now',
    title: 'Software Developer',
    texture: 'hatch-dense',
    intro:
      'You are half of the team bringing NCCIS, the National Client Caseload Information System, in house.',
    points: [
      'Works in a Clean Architecture codebase using CQRS.',
      'Ships through Azure DevOps with a team that reviews every change.',
    ],
    skills: ['C#', '.NET', 'CQRS', 'EF Core', 'Service Fabric', 'Azure DevOps'],
  },
  {
    id: 'mhr',
    org: 'MHR',
    era: 'Previous',
    title: 'Junior Software Engineer',
    texture: 'hatch',
    intro:
      'You worked the full stack of People First, a SaaS HR and payroll platform, in its core HRM module.',
    points: [
      'Built User Management: users, roles and occupancies.',
      'Designed a multi-select and bulk-action feature now used across modules.',
      'Supported the Super App and the AI Career Coach.',
      'Applied SOLID, OOP and DDD, and reviewed code with the team.',
    ],
    skills: ['C#', 'ASP.NET', 'NHibernate', 'SQL Server', 'Angular', 'TypeScript', 'DDD'],
  },
  {
    id: 'apex',
    org: 'Apex Electrical',
    era: 'The forge years',
    title: 'Electrician',
    texture: 'hatch-dense',
    intro:
      'Self-employed, you wired homes and businesses: rewires, consumer units, fault finding, EV chargers, inspection and testing.',
    points: [
      'Part P registered with NAPIT.',
      'Qualified in BS 7671 18th Edition wiring regulations.',
      '2391-52 Initial Verification and Periodic Inspection and Testing.',
    ],
    skills: ['BS 7671', '2391-52', 'BS 5839-1', 'BS 5266-1', 'EV Installs'],
  },
  {
    id: 'dial',
    org: 'The Dial',
    era: 'The tavern years',
    title: 'Social Media Manager',
    texture: 'stipple',
    intro:
      'Before the code, you kept a busy venue in the public eye, planning its campaigns and its content calendar.',
    points: [
      'Planned content calendars, posting schedules and campaigns.',
      'Created the content and answered comments, messages and reviews.',
      'Looked after the WordPress site: tools, content, layout and features.',
    ],
    skills: ['Content Creation', 'WordPress', 'Premiere Pro', 'Photography', 'Community'],
  },
  {
    id: 'eurocom',
    org: 'Eurocom',
    era: 'The first quest',
    title: 'QA Tester, then 3D Artist',
    texture: 'hatch',
    intro:
      'You began testing Disney games for a games studio, then made the leap to 3D artist until the studio closed its doors.',
    points: [
      'Found, logged and re-tested bugs in DevTrack for the Disney franchise.',
      'Modelled objects and characters in 3ds Max, Maya and ZBrush.',
      'Textured models in Photoshop and Illustrator and brought them into the engine.',
    ],
    skills: ['3D Modelling', 'ZBrush', '3ds Max', 'Unreal Engine', 'QA'],
  },
];
