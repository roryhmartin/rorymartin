import { TestBed } from '@angular/core/testing';
import { EMAIL } from '../../data/contact';
import { NOTICE_POINTS } from '../../data/notice';
import { NoticeBoard } from './notice-board';

describe('NoticeBoard', () => {
  it('lists every point and links to email', async () => {
    const fixture = TestBed.createComponent(NoticeBoard);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelectorAll('.points li').length).toBe(NOTICE_POINTS.length);
    expect(element.querySelector('.ink-button')?.getAttribute('href')).toBe(`mailto:${EMAIL}`);
  });
});
