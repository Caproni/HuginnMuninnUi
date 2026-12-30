import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CASE_STUDIES } from '../_data/case-studies';

interface ProjectCard {
  title: string;
  domain: string;
  description: string;
  highlight?: string;
  slug?: string;
}

@Component({
  selector: 'app-hmr-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  imports: [RouterLink]
})
export class ProjectsComponent {
  readonly projects: ProjectCard[] = [
    ...CASE_STUDIES.map((study) => ({
      title: study.title,
      domain: study.domain,
      description: study.summary,
      highlight: study.highlight,
      slug: study.slug
    })),
    {
      title: 'Electricity and Water Network Audits',
      domain: 'Engineering / Field Data',
      description:
        'Developed databases, GUIs, simulations and data collection applications to support audits of electricity and water networks in Oman and the UAE.'
    },
    {
      title: 'Public Service Software Delivery',
      domain: 'Software Engineering',
      description:
        'Delivered and led development of Java and Scala services used by more than 60 million people, working across agile scrum teams in the public sector.'
    }
  ];
}
