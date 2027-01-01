import { Component, computed, input } from '@angular/core';

export type DieFace = 1 | 2 | 3 | 4 | 5 | 6;

// Which of the nine grid spots (0 to 8, left to right, top to bottom) hold a pip.
const PIP_LAYOUT: Record<DieFace, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

@Component({
  selector: 'app-die',
  templateUrl: './die.html',
  styleUrl: './die.scss',
  host: {
    // With a label it is announced as an image; without one it is decorative.
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() ?? null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
  },
})
export class Die {
  readonly face = input.required<DieFace>();
  readonly label = input<string>();

  protected readonly spots = computed(() => {
    const filled = PIP_LAYOUT[this.face()];
    return Array.from({ length: 9 }, (_, spot) => filled.includes(spot));
  });
}
