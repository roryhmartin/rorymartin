import { Component, inject, signal } from '@angular/core';
import { FACTS } from '../../data/facts';
import { DieFace } from '../../data/models/die-face';
import { DiceService } from '../../services/dice-service';
import { Die } from '../../shared/die/die';

@Component({
  selector: 'app-boss',
  imports: [Die],
  templateUrl: './boss.html',
  styleUrl: './boss.scss',
})
export class Boss {
  // Handed in by Angular's dependency injection, so tests can swap in a fake.
  private readonly dice = inject(DiceService);

  protected readonly face = signal<DieFace>(6);
  protected readonly fact = signal('');

  // True while the die's tumble animation plays. The template sets it back to
  // false when the browser reports the animation has ended.
  protected readonly rolling = signal(false);

  protected roll(): void {
    // Never repeat the last face, so every click changes something.
    let next = this.dice.roll();
    while (next === this.face()) {
      next = this.dice.roll();
    }

    this.face.set(next);
    this.fact.set(`You rolled a ${next}. ${FACTS[next]}`);
    this.rolling.set(true);
  }
}
