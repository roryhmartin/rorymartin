import { Component, afterNextRender, computed, signal } from '@angular/core';
import { Castle } from '../../shared/castle/castle';

// The light through the cell window for a given hour, or null before the browser reports one.
export function lightFor(hour: number | null): string {
  if (hour === null) return 'Pale light';
  if (hour >= 22 || hour < 5) return 'Moonlight';
  if (hour < 12) return 'Morning light';
  if (hour < 18) return 'Afternoon light';
  return 'Evening light';
}

@Component({
  selector: 'app-prologue',
  imports: [Castle],
  templateUrl: './prologue.html',
  styleUrl: './prologue.scss',
})
export class Prologue {
  // Null until the browser reports the visitor's local hour.
  private readonly hour = signal<number | null>(null);

  // Recalculates when hour changes.
  protected readonly greeting = computed(() => {
    const light = lightFor(this.hour());
    return `${light} falls through the bars of your cell. You are a visitor to the website of Rory Martin, and there is no turning back.`;
  });

  protected readonly choices = [
    { href: '#past-deeds', turn: 'Turn to I', text: 'If you would know of past deeds' },
    { href: '#inventory', turn: 'Turn to II', text: 'If you would inspect the inventory' },
    { href: '#boss', turn: 'Turn to IV', text: 'If you would hire this developer' },
  ];

  constructor() {
    // The page is prerendered at build time, so the real time of day is only known in the browser.
    afterNextRender(() => this.hour.set(new Date().getHours()));
  }
}
