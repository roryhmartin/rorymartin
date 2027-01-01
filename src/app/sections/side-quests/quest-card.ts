import { Component, input } from '@angular/core';
import { Quest } from '../../data/models/quest';

// The inside of a Side Quests card. The section wraps it in a link or a plain article.
@Component({
  selector: 'app-quest-card',
  templateUrl: './quest-card.html',
  styleUrl: './quest-card.scss',
})
export class QuestCard {
  readonly quest = input.required<Quest>();
}
