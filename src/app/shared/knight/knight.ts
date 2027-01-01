import { Component } from '@angular/core';

// The character portrait. The template is the hand-drawn SVG itself, inlined into the page.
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
