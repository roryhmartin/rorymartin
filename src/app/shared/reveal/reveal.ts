import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

// Fades an element up into place the first time it scrolls into view.
// Use it as an attribute: <app-job-card appReveal />
@Directive({
  selector: '[appReveal]',
})
export class Reveal {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // Browser only, so the prerendered page is never hidden.
    afterNextRender(() => this.watch());
  }

  private watch(): void {
    // Older browsers and the test environment lack these, so just show the element.
    if (typeof IntersectionObserver === 'undefined' || typeof matchMedia === 'undefined') {
      return;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    // Already on screen when the page loads: leave it alone so nothing blinks.
    if (this.element.getBoundingClientRect().top < window.innerHeight) {
      return;
    }

    this.element.classList.add('reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          this.element.classList.add('revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(this.element);
    this.destroyRef.onDestroy(() => observer.disconnect());

    // Once it has risen, drop the classes so other transitions (like the hover lift) work normally.
    this.element.addEventListener(
      'transitionend',
      () => this.element.classList.remove('reveal', 'revealed'),
      { once: true },
    );
  }
}
