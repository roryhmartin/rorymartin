import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemeToggle } from './theme-toggle';

describe('ThemeToggle', () => {
  let fixture: ComponentFixture<ThemeToggle>;
  let button: HTMLButtonElement;
  const html = document.documentElement;

  beforeEach(async () => {
    delete html.dataset['theme'];
    localStorage.clear();
    fixture = TestBed.createComponent(ThemeToggle);
    await fixture.whenStable();
    button = fixture.nativeElement.querySelector('button');
  });

  afterEach(() => delete html.dataset['theme']);

  it('starts on Ink', () => {
    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(html.dataset['theme']).toBeUndefined();
  });

  it('switches to Neon and remembers the choice', async () => {
    button.click();
    await fixture.whenStable();

    expect(html.dataset['theme']).toBe('neon');
    expect(localStorage.getItem('theme')).toBe('neon');
    expect(button.getAttribute('aria-pressed')).toBe('true');
  });

  it('switches back to Ink on a second click', async () => {
    button.click();
    await fixture.whenStable();
    button.click();
    await fixture.whenStable();

    expect(html.dataset['theme']).toBeUndefined();
    expect(localStorage.getItem('theme')).toBe('ink');
    expect(button.getAttribute('aria-pressed')).toBe('false');
  });
});
