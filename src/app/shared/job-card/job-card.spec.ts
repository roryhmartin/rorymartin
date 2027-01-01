import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JOBS } from '../../data/jobs';
import { JobCard } from './job-card';

describe('JobCard', () => {
  let fixture: ComponentFixture<JobCard>;
  let button: HTMLButtonElement;
  let points: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(JobCard);
    fixture.componentRef.setInput('job', JOBS[0]);
    await fixture.whenStable();

    const element: HTMLElement = fixture.nativeElement;
    button = element.querySelector('button')!;
    points = element.querySelector('.points')!;
  });

  it('starts closed with the points hidden', () => {
    expect(points.hidden).toBe(true);
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(button.textContent).toContain('Read the card');
  });

  it('shows the points when the button is clicked', async () => {
    button.click();
    await fixture.whenStable();

    expect(points.hidden).toBe(false);
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.textContent).toContain('Close the card');
    expect(fixture.nativeElement.classList).toContain('open');
  });

  it('hides the points again on a second click', async () => {
    button.click();
    await fixture.whenStable();
    button.click();
    await fixture.whenStable();

    expect(points.hidden).toBe(true);
  });
});
