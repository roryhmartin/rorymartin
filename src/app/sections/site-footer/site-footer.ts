import { Component } from '@angular/core';

const NUMERALS: [number, string][] = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
  [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
];

export function toRoman(year: number): string {
  let rest = year;
  let result = '';
  for (const [value, numeral] of NUMERALS) {
    while (rest >= value) {
      result += numeral;
      rest -= value;
    }
  }
  return result;
}

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  // Worked out at build time, so it stays current with each deploy.
  protected readonly year = toRoman(new Date().getFullYear());
}
