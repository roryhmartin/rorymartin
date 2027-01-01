import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FACTS } from '../../data/facts';
import { DieFace } from '../../data/models/die-face';
import { DiceService } from '../../services/dice-service';
import { Die } from '../../shared/die/die';

const TUMBLE_MS = 500;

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
  protected readonly rolling = signal(false);

  private tumbleTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.tumbleTimer));
  }

  protected roll(): void {
    // Never repeat the last face, so every click changes something.
    let next: DieFace;
    do {
      next = this.dice.roll();
    } while (next === this.face());

    this.face.set(next);
    this.fact.set(`You rolled a ${next}. ${FACTS[next]}`);

    this.rolling.set(true);
    clearTimeout(this.tumbleTimer);
    this.tumbleTimer = setTimeout(() => this.rolling.set(false), TUMBLE_MS);
  }
}
