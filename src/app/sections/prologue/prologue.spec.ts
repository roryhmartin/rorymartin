import { lightFor } from './prologue';

describe('lightFor', () => {
  it.each([
    [null, 'Pale light'],
    [0, 'Moonlight'],
    [4, 'Moonlight'],
    [5, 'Morning light'],
    [11, 'Morning light'],
    [12, 'Afternoon light'],
    [17, 'Afternoon light'],
    [18, 'Evening light'],
    [21, 'Evening light'],
    [22, 'Moonlight'],
    [23, 'Moonlight'],
  ])('hour %s gives %s', (hour, light) => {
    expect(lightFor(hour)).toBe(light);
  });
});
