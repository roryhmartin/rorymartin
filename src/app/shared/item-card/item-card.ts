import { Component, input } from '@angular/core';
import { Texture } from '../../data/models/texture';

// An inventory item: a glyph stamped on a textured plate, with its name and flavour text.
@Component({
  selector: 'app-item-card',
  templateUrl: './item-card.html',
  styleUrl: './item-card.scss',
  host: { class: 'card' },
})
export class ItemCard {
  readonly name = input.required<string>();
  readonly glyph = input.required<string>();
  readonly flavour = input.required<string>();
  readonly texture = input<Texture>('hatch');
}
