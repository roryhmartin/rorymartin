import { TestBed } from '@angular/core/testing';
import { Home } from './home';

describe('Home', () => {
  it('should render the title', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent).toContain('Rory Martin');
  });
});
