import { Component } from '@angular/core';

// The template is the SVG drawing itself.
@Component({
  selector: 'app-castle',
  templateUrl: './castle.svg',
  styleUrl: './castle.scss',
  host: { class: 'hatch' },
})
export class Castle {}
