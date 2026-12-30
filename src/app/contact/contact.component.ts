import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '../_data/site';

@Component({
  selector: 'app-hmr-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  imports: [RouterLink]
})
export class ContactComponent {
  readonly email = SITE.email;
  readonly checklist = [
    'The problem you are trying to decide, build or fix',
    'What data you have and how accessible it is',
    'Your timescale and any fixed deadlines',
    'Technical, commercial or regulatory constraints',
    'Who will make the decision and who will use the result'
  ];

  onSubmit(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();

    const subject = `Project enquiry: ${value('organisation') || value('name') || 'Huginn // Muninn'}`;
    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Organisation: ${value('organisation') || 'Not specified'}`,
      '',
      'Problem / objective:',
      value('problem'),
      '',
      `Data availability: ${value('dataAvailability') || 'Not specified'}`,
      `Timescale: ${value('timescale') || 'Not specified'}`,
      '',
      'Constraints:',
      value('constraints') || 'None stated',
      '',
      'Decision-maker / stakeholders:',
      value('decisionMaker') || 'Not specified'
    ].join('\n');

    window.location.href = `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
