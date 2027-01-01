import { Component, computed, input, signal } from '@angular/core';
import { Job } from '../../data/models/job';

@Component({
  selector: 'app-job-card',
  templateUrl: './job-card.html',
  styleUrl: './job-card.scss',
})
export class JobCard {
  readonly job = input.required<Job>();

  protected readonly open = signal(false);
  protected readonly pointsId = computed(() => `job-${this.job().id}-points`);

  protected toggle(): void {
    this.open.update((isOpen) => !isOpen);
  }
}
