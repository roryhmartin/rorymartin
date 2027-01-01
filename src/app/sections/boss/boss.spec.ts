import { TestBed } from '@angular/core/testing';
import { FACTS } from '../../data/facts';
import { DieFace } from '../../data/models/die-face';
import { DiceService } from '../../services/dice-service';
import { Boss } from './boss';

describe('Boss', () => {
  // A fake dice service that rolls the given faces in order.
  function renderWithRolls(...rolls: DieFace[]) {
    const fakeDice = { roll: () => rolls.shift()! };
    TestBed.configureTestingModule({
      providers: [{ provide: DiceService, useValue: fakeDice }],
    });

    const fixture = TestBed.createComponent(Boss);
    const element = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      rollButton: element.querySelector<HTMLButtonElement>('.roll button')!,
      fact: () => element.querySelector('.fact')!.textContent,
      dieLabel: () => element.querySelector('app-die')!.getAttribute('aria-label'),
    };
  }

  it('shows the fact for the rolled face and updates the die', async () => {
    const { fixture, rollButton, fact, dieLabel } = renderWithRolls(1);
    await fixture.whenStable();

    rollButton.click();
    await fixture.whenStable();

    expect(fact()).toContain(`You rolled a 1. ${FACTS[1]}`);
    expect(dieLabel()).toBe('Die showing 1');
  });

  it('tumbles the die until its animation ends', async () => {
    const { fixture, rollButton } = renderWithRolls(3);
    await fixture.whenStable();
    const die = (fixture.nativeElement as HTMLElement).querySelector('app-die')!;

    rollButton.click();
    await fixture.whenStable();
    expect(die.classList).toContain('tumbling');

    die.dispatchEvent(new Event('animationend'));
    await fixture.whenStable();
    expect(die.classList).not.toContain('tumbling');
  });

  it('never rolls the same face twice in a row', async () => {
    // The die starts on 6, so a 6 is rejected and the next roll is used.
    const { fixture, rollButton, dieLabel } = renderWithRolls(6, 2);
    await fixture.whenStable();

    rollButton.click();
    await fixture.whenStable();

    expect(dieLabel()).toBe('Die showing 2');
  });
});
