import { Component } from '@angular/core';
import { SiteNav } from './sections/site-nav/site-nav';

@Component({
  selector: 'app-root',
  imports: [SiteNav],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
