import { Component, DestroyRef, inject, signal } from '@angular/core';
import { EMAIL, SOCIAL_LINKS } from '../../data/contact';
import { FACTS } from '../../data/facts';
import { DieFace } from '../../data/models/die-face';
import { DiceService } from '../../services/dice-service';
import { Die } from '../../shared/die/die';

const FLIPS = 8;
const FLIP_MS = 70;

@Component({
  selector: 'app-boss',
  imports: [Die],
  templateUrl: './boss.html',
  styleUrl: './boss.scss',
})
export class Boss {
  private readonly dice = inject(DiceService);

  protected readonly email = EMAIL;
  protected readonly socialLinks = SOCIAL_LINKS;

  protected readonly face = signal<DieFace>(6);
  protected readonly fact = signal('');
  protected readonly rolling = signal(false);

  private flipTimer?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.flipTimer));
  }

  protected roll(): void {
    // Ignore clicks while the die is still flipping.
    if (this.flipTimer) {
      return;
    }

    // Never repeat the last face, so every click changes something.
    let next = this.dice.roll();
    while (next === this.face()) {
      next = this.dice.roll();
    }

    this.rolling.set(true);

    if (prefersReducedMotion()) {
      this.land(next);
      return;
    }

    // Flick through the faces in turn before landing. At this speed it reads as random.
    let flips = 0;
    this.flipTimer = setInterval(() => {
      flips++;
      this.face.set((((next + flips - 1) % 6) + 1) as DieFace);
      if (flips === FLIPS) {
        clearInterval(this.flipTimer);
        this.flipTimer = undefined;
        this.land(next);
      }
    }, FLIP_MS);
  }

  private land(face: DieFace): void {
    this.face.set(face);
    this.fact.set(`You rolled a ${face}. ${FACTS[face]}`);
  }
}

function prefersReducedMotion(): boolean {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}
