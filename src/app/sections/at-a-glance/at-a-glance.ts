import { Component } from '@angular/core';
import { EMAIL, SOCIAL_LINKS } from '../../data/contact';
import { GLANCE_SKILLS, GLANCE_SUMMARY } from '../../data/glance';

@Component({
  selector: 'app-at-a-glance',
  templateUrl: './at-a-glance.html',
  styleUrl: './at-a-glance.scss',
})
export class AtAGlance {
  protected readonly summary = GLANCE_SUMMARY;
  protected readonly skills = GLANCE_SKILLS;
  protected readonly email = EMAIL;
  protected readonly socialLinks = SOCIAL_LINKS;
}
