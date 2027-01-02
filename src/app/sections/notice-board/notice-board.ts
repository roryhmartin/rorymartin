import { Component } from '@angular/core';
import { EMAIL } from '../../data/contact';
import { NOTICE_POINTS } from '../../data/notice';

@Component({
  selector: 'app-notice-board',
  templateUrl: './notice-board.html',
  styleUrl: './notice-board.scss',
})
export class NoticeBoard {
  protected readonly email = EMAIL;
  protected readonly points = NOTICE_POINTS;
}
