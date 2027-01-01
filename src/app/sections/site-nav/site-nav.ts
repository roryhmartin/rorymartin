import { Component } from '@angular/core';
import { ThemeToggle } from '../../shared/theme-toggle/theme-toggle';

@Component({
  selector: 'app-site-nav',
  imports: [ThemeToggle],
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
})
export class SiteNav {
  protected readonly links = [
    { href: '/#past-deeds', label: 'I · Experience' },
    { href: '/#inventory', label: 'II · Items' },
    { href: '/#side-quests', label: 'III · Projects' },
    { href: '/#boss', label: 'IV · Contact' },
  ];
}
