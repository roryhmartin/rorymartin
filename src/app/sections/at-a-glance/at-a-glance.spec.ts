import { TestBed } from '@angular/core/testing';
import { GLANCE_SKILLS, GLANCE_SUMMARY } from '../../data/glance';
import { AtAGlance } from './at-a-glance';

describe('AtAGlance', () => {
  it('shows the summary, the main skills and the contact links', async () => {
    const fixture = TestBed.createComponent(AtAGlance);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('p')?.textContent).toContain(GLANCE_SUMMARY);
    expect(element.querySelectorAll('.tag').length).toBe(GLANCE_SKILLS.length);

    const links = [...element.querySelectorAll('.contact a')].map((a) => a.getAttribute('href'));
    expect(links).toEqual([
      'mailto:rorymartin3d@gmail.com',
      'https://github.com/roryhmartin',
      'https://www.linkedin.com/in/rory-martin-26398070/',
    ]);
  });
});
