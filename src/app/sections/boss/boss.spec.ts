import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FACTS } from '../../data/facts';
import { DiceService } from '../../services/dice-service';
import { Boss } from './boss';

describe('Boss', () => {
  let fixture: ComponentFixture<Boss>;
  let element: HTMLElement;

  // Fake only the die's interval timer, so a test can fast-forward through the flips.
  // Angular's own timers stay real, or whenStable() would wait forever.
  beforeEach(() => vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] }));
  afterEach(() => vi.useRealTimers());

  // Creates the boss card with a fake dice service, so each test decides what gets rolled.
  async function createBoss(fakeDice: Partial<DiceService>) {
    TestBed.configureTestingModule({
      providers: [{ provide: DiceService, useValue: fakeDice }],
    });
    fixture = TestBed.createComponent(Boss);
    element = fixture.nativeElement;
    await fixture.whenStable();
  }

  // Clicks Roll for a fact and fast-forwards until the die has landed.
  async function clickRoll() {
    element.querySelector<HTMLButtonElement>('.roll button')!.click();
    vi.advanceTimersByTime(1000);
    await fixture.whenStable();
  }

  function dieLabel() {
    return element.querySelector('app-die')!.getAttribute('aria-label');
  }

  it('shows the fact for the rolled face and updates the die', async () => {
    await createBoss({ roll: vi.fn().mockReturnValue(1) });

    await clickRoll();

    expect(element.querySelector('.fact')!.textContent).toContain(`You rolled a 1. ${FACTS[1]}`);
    expect(dieLabel()).toBe('Die showing 1');
  });

  it('flicks through other faces before landing', async () => {
    await createBoss({ roll: vi.fn().mockReturnValue(1) });

    element.querySelector<HTMLButtonElement>('.roll button')!.click();
    vi.advanceTimersByTime(70);
    await fixture.whenStable();
    expect(dieLabel()).not.toBe('Die showing 1');
    expect(element.querySelector('.fact')!.textContent).toBe('');

    vi.advanceTimersByTime(1000);
    await fixture.whenStable();
    expect(dieLabel()).toBe('Die showing 1');
  });

  it('tumbles the die until its animation ends', async () => {
    await createBoss({ roll: vi.fn().mockReturnValue(3) });
    const die = element.querySelector('app-die')!;

    await clickRoll();
    expect(die.classList).toContain('tumbling');

    die.dispatchEvent(new Event('animationend'));
    await fixture.whenStable();
    expect(die.classList).not.toContain('tumbling');
  });

  it('never rolls the same face twice in a row', async () => {
    // The die starts on 6, so the first roll of 6 is thrown away and the 2 is used.
    await createBoss({ roll: vi.fn().mockReturnValueOnce(6).mockReturnValueOnce(2) });

    await clickRoll();

    expect(dieLabel()).toBe('Die showing 2');
  });
});
