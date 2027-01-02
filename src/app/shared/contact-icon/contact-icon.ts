import { Component, input } from '@angular/core';
import { IconName } from '../../data/models/icon-name';

// A line icon for a contact link. Decorative: the link around it carries the name.
@Component({
  selector: 'app-contact-icon',
  templateUrl: './contact-icon.html',
  styleUrl: './contact-icon.scss',
})
export class ContactIcon {
  readonly name = input.required<IconName>();
}
