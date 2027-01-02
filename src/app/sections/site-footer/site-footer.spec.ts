import { toRoman } from './site-footer';

describe('toRoman', () => {
  it.each([
    [2026, 'MMXXVI'],
    [2027, 'MMXXVII'],
    [2049, 'MMXLIX'],
    [1994, 'MCMXCIV'],
  ])('turns %i into %s', (year, numeral) => {
    expect(toRoman(year)).toBe(numeral);
  });
});
