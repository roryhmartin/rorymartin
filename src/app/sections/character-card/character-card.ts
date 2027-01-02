import { Component } from '@angular/core';
import { STATS } from '../../data/stats';
import { TRAITS } from '../../data/traits';
import { Die } from '../../shared/die/die';
import { Knight } from '../../shared/knight/knight';

@Component({
  selector: 'app-character-card',
  imports: [Knight, Die],
  templateUrl: './character-card.html',
  styleUrl: './character-card.scss',
})
export class CharacterCard {
  protected readonly stats = STATS;
  protected readonly traits = TRAITS;
}
