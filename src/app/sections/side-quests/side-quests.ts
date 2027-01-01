import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { QUESTS } from '../../data/quests';
import { ChapterHeading } from '../../shared/chapter-heading/chapter-heading';

@Component({
  selector: 'app-side-quests',
  imports: [ChapterHeading, NgTemplateOutlet],
  templateUrl: './side-quests.html',
  styleUrl: './side-quests.scss',
})
export class SideQuests {
  protected readonly quests = QUESTS;
}
