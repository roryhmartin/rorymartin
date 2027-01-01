import { Component } from '@angular/core';

@Component({
  selector: 'app-site-nav',
  styleUrl: './site-nav.scss',
  templateUrl: './site-nav.html',
})
export class SiteNav {
  protected readonly links = [
    { href: '#past-deeds', label: 'I · Experience' },
    { href: '#inventory', label: 'II · Items' },
    { href: '#side-quests', label: 'III · Projects' },
    { href: '#boss', label: 'IV · Contact' },
  ];
}
