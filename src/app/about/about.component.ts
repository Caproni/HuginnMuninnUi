import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '../_data/site';

@Component({
  selector: 'app-hmr-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  imports: [RouterLink]
})
export class AboutComponent {
  readonly linkedin = SITE.linkedin;
  readonly email = SITE.email;

  readonly principles = [
    {
      title: 'Intellectual honesty',
      description:
        'Openness about problems and issues, including when the evidence does not support the preferred answer.'
    },
    {
      title: 'The principle of least action',
      description:
        'Balancing effort against value and opportunity cost while making decisions — choosing the simplest solution that genuinely solves the problem.'
    },
    {
      title: 'Practical collaboration',
      description:
        'Working alongside domain specialists and client teams, articulating technical concepts clearly and leaving capability behind.'
    },
    {
      title: 'Fail fast, client first',
      description:
        'Short feedback loops and use-cases defined by customer benefit, backed by Professional Scrum Master (PSM I) practice.'
    }
  ];
}
