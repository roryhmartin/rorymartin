import { Component, input } from '@angular/core';
import { Quest } from '../../data/models/quest';

@Component({
  selector: 'app-quest-card',
  templateUrl: './quest-card.html',
  styleUrl: './quest-card.scss',
})
export class QuestCard {
  readonly quest = input.required<Quest>();
}
