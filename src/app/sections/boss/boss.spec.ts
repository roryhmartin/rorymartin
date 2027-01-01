import { TestBed } from '@angular/core/testing';
import { FACTS } from '../../data/facts';
import { Boss } from './boss';

describe('Boss', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows the fact for the rolled face and updates the die', async () => {
    // Math.random() of 0 rolls a 1.
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const fixture = TestBed.createComponent(Boss);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.roll button')!.click();
    await fixture.whenStable();

    expect(element.querySelector('.fact')!.textContent).toContain(`You rolled a 1. ${FACTS[1]}`);
    expect(element.querySelector('app-die')!.getAttribute('aria-label')).toBe('Die showing 1');
  });

  it('never rolls the same face twice in a row', async () => {
    // The die starts on 6. The first random value would roll 6 again, so it must reroll.
    vi.spyOn(Math, 'random').mockReturnValueOnce(0.99).mockReturnValueOnce(0.2);
    const fixture = TestBed.createComponent(Boss);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.roll button')!.click();
    await fixture.whenStable();

    expect(element.querySelector('app-die')!.getAttribute('aria-label')).toBe('Die showing 2');
  });
});
