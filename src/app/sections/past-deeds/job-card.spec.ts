import { TestBed } from '@angular/core/testing';
import { JOBS } from '../../data/jobs';
import { JobCard } from './job-card';

describe('JobCard', () => {
  async function render() {
    const fixture = TestBed.createComponent(JobCard);
    fixture.componentRef.setInput('job', JOBS[0]);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      button: element.querySelector('button')!,
      points: element.querySelector('.points') as HTMLElement,
    };
  }

  it('starts closed with the points hidden', async () => {
    const { button, points } = await render();

    expect(points.hidden).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.textContent).toContain('Read the card');
  });

  it('shows the points when the button is clicked, and hides them again', async () => {
    const { fixture, button, points } = await render();

    button.click();
    await fixture.whenStable();
    expect(points.hidden).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.textContent).toContain('Close the card');

    button.click();
    await fixture.whenStable();
    expect(points.hidden).toBe(true);
  });
});
