import { Component } from '@angular/core';
import { JOBS } from '../../data/jobs';
import { TOMES } from '../../data/tomes';
import { ChapterHeading } from '../../shared/chapter-heading/chapter-heading';
import { JobCard } from '../../shared/job-card/job-card';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-past-deeds',
  imports: [ChapterHeading, JobCard, Reveal],
  templateUrl: './past-deeds.html',
  styleUrl: './past-deeds.scss',
})
export class PastDeeds {
  protected readonly jobs = JOBS;
  protected readonly tomes = TOMES;
}
