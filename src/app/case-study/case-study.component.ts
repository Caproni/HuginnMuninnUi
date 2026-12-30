import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { CASE_STUDIES } from '../_data/case-studies';

@Component({
  selector: 'app-hmr-case-study',
  templateUrl: './case-study.component.html',
  styleUrls: ['./case-study.component.css'],
  imports: [RouterLink]
})
export class CaseStudyComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);

  readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')));
  readonly study = computed(() => CASE_STUDIES.find((item) => item.slug === this.slug()));

  constructor() {
    effect(() => {
      const study = this.study();
      this.title.setTitle(study ? `${study.title} | Huginn // Muninn` : 'Case Study Not Found | Huginn // Muninn');
    });
  }
}
