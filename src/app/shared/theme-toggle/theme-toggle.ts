import { DOCUMENT } from '@angular/common';
import { Component, afterNextRender, inject, signal } from '@angular/core';
import { Theme } from '../../data/models/theme';

// Switches between the Ink and Neon palettes by setting data-theme on <html>.
// A script in index.html applies a saved choice before the page first paints.
@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.scss',
})
export class ThemeToggle {
  private readonly html = inject(DOCUMENT).documentElement;

  protected readonly theme = signal<Theme>('ink');

  constructor() {
    // Read the palette the page started with (only known in the browser).
    afterNextRender(() => this.theme.set(this.html.dataset['theme'] === 'neon' ? 'neon' : 'ink'));
  }

  protected toggle(): void {
    const next: Theme = this.theme() === 'ink' ? 'neon' : 'ink';
    this.theme.set(next);

    if (next === 'neon') {
      this.html.dataset['theme'] = 'neon';
    } else {
      delete this.html.dataset['theme'];
    }

    // Some private browsing modes block storage; the toggle still works, it just is not remembered.
    try {
      localStorage.setItem('theme', next);
    } catch {}
  }
}
