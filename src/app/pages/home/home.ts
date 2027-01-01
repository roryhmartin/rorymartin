import { Component } from '@angular/core';
import { Boss } from '../../sections/boss/boss';
import { CharacterCard } from '../../sections/character-card/character-card';
import { Inventory } from '../../sections/inventory/inventory';
import { PastDeeds } from '../../sections/past-deeds/past-deeds';
import { Prologue } from '../../sections/prologue/prologue';
import { SideQuests } from '../../sections/side-quests/side-quests';

@Component({
  selector: 'app-home',
  imports: [Prologue, CharacterCard, PastDeeds, Inventory, SideQuests, Boss],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
