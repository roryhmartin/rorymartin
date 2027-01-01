import { Component } from '@angular/core';
import { Prologue } from './sections/prologue/prologue';
import { SiteNav } from './sections/site-nav/site-nav';

@Component({
  selector: 'app-root',
  imports: [SiteNav, Prologue],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
