import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FACTS } from '../../data/facts';
import { DiceService } from '../../services/dice-service';
import { Boss } from './boss';

describe('Boss', () => {
  let fixture: ComponentFixture<Boss>;
  let element: HTMLElement;

  // Creates the boss card with a fake dice service, so each test decides what gets rolled.
  async function createBoss(fakeDice: Partial<DiceService>) {
    TestBed.configureTestingModule({
      providers: [{ provide: DiceService, useValue: fakeDice }],
    });
    fixture = TestBed.createComponent(Boss);
    element = fixture.nativeElement;
    await fixture.whenStable();
  }

  async function clickRoll() {
    element.querySelector<HTMLButtonElement>('.roll button')!.click();
    await fixture.whenStable();
  }

  it('shows the fact for the rolled face and updates the die', async () => {
    await createBoss({ roll: vi.fn().mockReturnValue(1) });

    await clickRoll();

    expect(element.querySelector('.fact')!.textContent).toContain(`You rolled a 1. ${FACTS[1]}`);
    expect(element.querySelector('app-die')!.getAttribute('aria-label')).toBe('Die showing 1');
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

    expect(element.querySelector('app-die')!.getAttribute('aria-label')).toBe('Die showing 2');
  });
});
