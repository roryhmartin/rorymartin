import { Component } from '@angular/core';
import { EMAIL, SOCIAL_LINKS } from '../../data/contact';
import { INTRO_SKILLS, INTRO_STORY } from '../../data/intro';
import { ContactIcon } from '../../shared/contact-icon/contact-icon';

@Component({
  selector: 'app-hero',
  imports: [ContactIcon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly story = INTRO_STORY;
  protected readonly skills = INTRO_SKILLS;
  protected readonly email = EMAIL;
  protected readonly socialLinks = SOCIAL_LINKS;
}
