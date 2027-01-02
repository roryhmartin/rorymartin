import { Component } from '@angular/core';
import { Boss } from '../../sections/boss/boss';
import { Hero } from '../../sections/hero/hero';
import { Inventory } from '../../sections/inventory/inventory';
import { PastDeeds } from '../../sections/past-deeds/past-deeds';
import { Prologue } from '../../sections/prologue/prologue';
import { SideQuests } from '../../sections/side-quests/side-quests';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-home',
  imports: [Hero, Prologue, PastDeeds, Inventory, SideQuests, Boss, Reveal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
