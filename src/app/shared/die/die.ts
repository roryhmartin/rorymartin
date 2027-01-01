import { Component, computed, input } from '@angular/core';
import { DieFace } from '../../data/models/die-face';

// Each face drawn as a 3 by 3 grid: 1 is a pip, 0 is empty.
const FACES: Record<DieFace, number[][]> = {
  1: [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0],
  ],
  2: [
    [1, 0, 0],
    [0, 0, 0],
    [0, 0, 1],
  ],
  3: [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ],
  4: [
    [1, 0, 1],
    [0, 0, 0],
    [1, 0, 1],
  ],
  5: [
    [1, 0, 1],
    [0, 1, 0],
    [1, 0, 1],
  ],
  6: [
    [1, 0, 1],
    [1, 0, 1],
    [1, 0, 1],
  ],
};

// Draws a die face. Where it is used decides how screen readers treat it
// (aria-hidden when decorative, role="img" and aria-label when it matters).
@Component({
  selector: 'app-die',
  templateUrl: './die.html',
  styleUrl: './die.scss',
})
export class Die {
  readonly face = input.required<DieFace>();

  // Recalculates whenever face changes.
  protected readonly grid = computed(() => FACES[this.face()]);
}
