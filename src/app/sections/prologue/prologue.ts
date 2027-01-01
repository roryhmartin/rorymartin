import { Component, afterNextRender, computed, signal } from '@angular/core';

@Component({
  selector: 'app-prologue',
  templateUrl: './prologue.html',
  styleUrl: './prologue.scss',
})
export class Prologue {
  // Null until the browser reports the visitor's local hour.
  private readonly hour = signal<number | null>(null);

  protected readonly greeting = computed(() => {
    const hour = this.hour();
    const light =
      hour === null ? 'Pale' : hour < 12 ? 'Morning' : hour < 18 ? 'Afternoon' : 'Evening';
    return `${light} light falls through the bars of your cell. You are a visitor to the website of Rory Martin, and there is no turning back.`;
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
