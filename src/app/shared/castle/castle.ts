import { Component } from '@angular/core';

// Ink castle under the moon, on a hatched sky. The template is the SVG drawing itself.
// It keeps the drawing's shape at any width, so it can be dropped in anywhere.
@Component({
  selector: 'app-castle',
  templateUrl: './castle.svg',
  styleUrl: './castle.scss',
  host: { class: 'hatch' },
})
export class Castle {}
