import { Item } from './models/item';

// Skills shown as inventory items. The glyph is the short label stamped on the card.
export const ITEMS: Item[] = [
  { name: 'C#', glyph: 'C#', flavour: 'A trusty blade.', texture: 'hatch' },
  { name: '.NET', glyph: '.N', flavour: 'Armour for any quest.', texture: 'stipple' },
  { name: 'EF Core', glyph: 'EF', flavour: 'Binds data to will.', texture: 'hatch-dense' },
  { name: 'Razor', glyph: 'RZ', flavour: 'Carves pages from code.', texture: 'hatch' },
  { name: 'SQL Server', glyph: 'SQ', flavour: 'The vault beneath the keep.', texture: 'stipple' },
  { name: 'Angular', glyph: 'A', flavour: 'A shield of components.', texture: 'hatch-dense' },
  { name: 'TypeScript', glyph: 'TS', flavour: 'Wards off undefined.', texture: 'hatch' },
  { name: 'Vue', glyph: 'V', flavour: 'Light and quick to wield.', texture: 'stipple' },
  { name: 'Azure DevOps', glyph: 'AZ', flavour: 'Carries the build.', texture: 'hatch-dense' },
  { name: 'Docker', glyph: 'DK', flavour: 'A bag of holding for apps.', texture: 'hatch' },
  { name: 'NUnit', glyph: 'NU', flavour: 'Tests before battle.', texture: 'stipple' },
  { name: 'ZBrush', glyph: 'ZB', flavour: 'Shapes clay into monsters.', texture: 'hatch-dense' },
];
