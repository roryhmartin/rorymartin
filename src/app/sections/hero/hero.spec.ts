import { greetingFor } from './hero';

describe('greetingFor', () => {
  it.each([
    [0, 'Good evening'],
    [4, 'Good evening'],
    [5, 'Good morning'],
    [11, 'Good morning'],
    [12, 'Good afternoon'],
    [17, 'Good afternoon'],
    [18, 'Good evening'],
    [23, 'Good evening'],
  ])('hour %i starts with %s', (hour, start) => {
    expect(greetingFor(hour)).toBe(`${start}, traveller. This is the tale of`);
  });
});
