import { TestBed } from '@angular/core/testing';
import { NotFound } from './not-found';

describe('NotFound', () => {
  it('should explain the page is missing and link back home', async () => {
    const fixture = TestBed.createComponent(NotFound);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent).toContain('You have wandered off the map');
    expect(element.querySelector('a.choice')?.getAttribute('href')).toBe('/');
  });
});
