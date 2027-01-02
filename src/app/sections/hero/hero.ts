import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { EMAIL, SOCIAL_LINKS } from '../../data/contact';
import { INTRO_SKILLS, INTRO_STORY } from '../../data/intro';
import { ContactIcon } from '../../shared/contact-icon/contact-icon';
import { CharacterCard } from '../character-card/character-card';
import { NoticeBoard } from '../notice-board/notice-board';

const LETTER_MS = 45;
const RUNES_MS = 1600;

export function greetingFor(hour: number): string {
  let partOfDay = 'evening';
  if (hour >= 5 && hour < 12) {
    partOfDay = 'morning';
  } else if (hour >= 12 && hour < 18) {
    partOfDay = 'afternoon';
  }
  return `Good ${partOfDay}, traveller. This is the tale of`;
}

@Component({
  selector: 'app-hero',
  imports: [ContactIcon, NoticeBoard, CharacterCard],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly story = INTRO_STORY;
  protected readonly skills = INTRO_SKILLS;
  protected readonly email = EMAIL;
  protected readonly socialLinks = SOCIAL_LINKS;

  // The greeting written so far, one letter at a time.
  protected readonly greeting = signal('');

  // True while the runes sweep across the name, just after the greeting is written.
  protected readonly casting = signal(false);

  private writingTimer?: ReturnType<typeof setInterval>;
  private runesTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    // The visitor's time of day is only known in the browser, not when the page is prerendered.
    afterNextRender(() => this.writeGreeting());
    inject(DestroyRef).onDestroy(() => {
      clearInterval(this.writingTimer);
      clearTimeout(this.runesTimer);
    });
  }

  private writeGreeting(): void {
    const fullGreeting = greetingFor(new Date().getHours());

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.greeting.set(fullGreeting);
      return;
    }

    let letters = 0;
    this.writingTimer = setInterval(() => {
      letters++;
      this.greeting.set(fullGreeting.slice(0, letters));
      if (letters === fullGreeting.length) {
        clearInterval(this.writingTimer);
        this.castRunes();
      }
    }, LETTER_MS);
  }

  private castRunes(): void {
    this.casting.set(true);
    this.runesTimer = setTimeout(() => this.casting.set(false), RUNES_MS);
  }
}
