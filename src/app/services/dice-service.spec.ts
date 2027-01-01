import { TestBed } from '@angular/core/testing';
import { DiceService } from './dice-service';

describe('DiceService', () => {
  let dice: DiceService;

  beforeEach(() => {
    dice = TestBed.inject(DiceService);
  });

  afterEach(() => vi.restoreAllMocks());

  it('rolls a 1 at the bottom of the random range', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(dice.roll()).toBe(1);
  });

  it('rolls a 6 at the top of the random range', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9999);
    expect(dice.roll()).toBe(6);
  });

  it('only ever rolls whole numbers from 1 to 6', () => {
    for (let i = 0; i < 200; i++) {
      const face = dice.roll();
      expect(Number.isInteger(face)).toBe(true);
      expect(face).toBeGreaterThanOrEqual(1);
      expect(face).toBeLessThanOrEqual(6);
    }
  });
});
