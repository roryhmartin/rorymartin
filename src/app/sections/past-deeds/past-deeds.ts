import { Component } from '@angular/core';
import { JOBS } from '../../data/jobs';
import { ChapterHeading } from '../../shared/chapter-heading/chapter-heading';
import { JobCard } from './job-card';

@Component({
  selector: 'app-past-deeds',
  imports: [ChapterHeading, JobCard],
  templateUrl: './past-deeds.html',
  styleUrl: './past-deeds.scss',
})
export class PastDeeds {
  protected readonly jobs = JOBS;
}
