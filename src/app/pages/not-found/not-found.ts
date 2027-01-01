import { Component } from '@angular/core';
import { Castle } from '../../shared/castle/castle';

@Component({
  selector: 'app-not-found',
  imports: [Castle],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {}
