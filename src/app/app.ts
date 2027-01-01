import { Component } from '@angular/core';
import { CharacterCard } from './sections/character-card/character-card';
import { Prologue } from './sections/prologue/prologue';
import { SiteNav } from './sections/site-nav/site-nav';

@Component({
  selector: 'app-root',
  imports: [SiteNav, Prologue, CharacterCard],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
