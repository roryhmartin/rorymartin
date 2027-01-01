import { Component } from '@angular/core';

// Every Roman numeral, largest first. The pairs like 900 (CM) and 4 (IV) are
// where a smaller numeral goes before a larger one to subtract from it.
const NUMERALS = [
  { value: 1000, numeral: 'M' },
  { value: 900, numeral: 'CM' },
  { value: 500, numeral: 'D' },
  { value: 400, numeral: 'CD' },
  { value: 100, numeral: 'C' },
  { value: 90, numeral: 'XC' },
  { value: 50, numeral: 'L' },
  { value: 40, numeral: 'XL' },
  { value: 10, numeral: 'X' },
  { value: 9, numeral: 'IX' },
  { value: 5, numeral: 'V' },
  { value: 4, numeral: 'IV' },
  { value: 1, numeral: 'I' },
];

// Turns a year into Roman numerals, e.g. 2027 into MMXXVII.
// Take the biggest numeral that fits, subtract its value, and repeat until nothing is left:
// 2027 → M (1027 left) → M (27 left) → X (17 left) → X (7 left) → V (2 left) → I → I
export function toRoman(year: number): string {
  let remaining = year;
  let result = '';

  for (const { value, numeral } of NUMERALS) {
    while (remaining >= value) {
      result += numeral;
      remaining -= value;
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
