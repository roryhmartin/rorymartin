import { Component } from '@angular/core';

// The template is the SVG drawing itself.
@Component({
  selector: 'app-knight',
  templateUrl: './knight.svg',
  styles: `
    :host {
      display: block;
    }

    svg {
      width: 100%;
      height: auto;
    }
  `,
})
export class Knight {}
