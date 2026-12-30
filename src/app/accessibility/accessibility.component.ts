import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '../_data/site';

@Component({
  selector: 'app-hmr-accessibility',
  templateUrl: './accessibility.component.html',
  styleUrls: ['./accessibility.component.css'],
  imports: [RouterLink]
})
export class AccessibilityComponent {
  readonly email = SITE.email;
}
