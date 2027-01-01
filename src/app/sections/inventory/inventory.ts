import { Component } from '@angular/core';
import { ITEMS } from '../../data/items';
import { ChapterHeading } from '../../shared/chapter-heading/chapter-heading';
import { ItemCard } from '../../shared/item-card/item-card';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-inventory',
  imports: [ChapterHeading, ItemCard, Reveal],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss',
})
export class Inventory {
  protected readonly items = ITEMS;
}
