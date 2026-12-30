import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '../_data/site';

@Component({
  selector: 'app-hmr-privacy',
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.css'],
  imports: [RouterLink]
})
export class PrivacyComponent {
  readonly email = SITE.email;
}
