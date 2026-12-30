import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BLOG_HIGHLIGHTS } from '../_data/blog-highlights';
import { CASE_STUDIES } from '../_data/case-studies';
import { CAPABILITIES, DOMAINS, SITE } from '../_data/site';

@Component({
  selector: 'app-hmr-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [RouterLink]
})
export class HomeComponent {
  readonly positioning = SITE.positioning;
  readonly proofPoints = SITE.proofPoints;
  readonly capabilities = CAPABILITIES;
  readonly domains = DOMAINS;
  readonly selectedWork = CASE_STUDIES.slice(0, 3);
  readonly latestArticles = BLOG_HIGHLIGHTS.slice(0, 3);
}
