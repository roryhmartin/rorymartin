import { Component, input } from '@angular/core';

// Chapter title between two double rules. The title text is projected in with <ng-content>.
@Component({
  selector: 'app-chapter-heading',
  templateUrl: './chapter-heading.html',
  styleUrl: './chapter-heading.scss',
})
export class ChapterHeading {
  // Lets the parent section point at this heading with aria-labelledby.
  readonly headingId = input.required<string>();
}
