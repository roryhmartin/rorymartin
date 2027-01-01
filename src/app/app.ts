import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteFooter } from './sections/site-footer/site-footer';
import { SiteNav } from './sections/site-nav/site-nav';

@Component({
  selector: 'app-root',
  imports: [SiteNav, RouterOutlet, SiteFooter],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
