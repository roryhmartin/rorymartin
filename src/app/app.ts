import { Component } from '@angular/core';
import { Boss } from './sections/boss/boss';
import { CharacterCard } from './sections/character-card/character-card';
import { Inventory } from './sections/inventory/inventory';
import { PastDeeds } from './sections/past-deeds/past-deeds';
import { Prologue } from './sections/prologue/prologue';
import { SideQuests } from './sections/side-quests/side-quests';
import { SiteFooter } from './sections/site-footer/site-footer';
import { SiteNav } from './sections/site-nav/site-nav';

@Component({
  selector: 'app-root',
  imports: [SiteNav, Prologue, CharacterCard, PastDeeds, Inventory, SideQuests, Boss, SiteFooter],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
