import { Component } from '@angular/core';
import { INTRO_SKILLS, INTRO_STORY } from '../../data/intro';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly story = INTRO_STORY;
  protected readonly skills = INTRO_SKILLS;
}
