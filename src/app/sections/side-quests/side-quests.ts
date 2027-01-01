import { Component } from '@angular/core';
import { QUESTS } from '../../data/quests';
import { ChapterHeading } from '../../shared/chapter-heading/chapter-heading';
import { QuestCard } from '../../shared/quest-card/quest-card';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-side-quests',
  imports: [ChapterHeading, QuestCard, Reveal],
  templateUrl: './side-quests.html',
  styleUrl: './side-quests.scss',
})
export class SideQuests {
  protected readonly quests = QUESTS;
}
