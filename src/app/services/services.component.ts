import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceBlock {
  title: string;
  description: string;
  deliverables: string[];
}

interface EngagementModel {
  title: string;
  description: string;
}

@Component({
  selector: 'app-hmr-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  imports: [RouterLink]
})
export class ServicesComponent {
  readonly capabilityStatementUrl = 'assets/HuginnMuninnCapabilityStatement.pdf';

  readonly services: ServiceBlock[] = [
    {
      title: 'Software & data engineering',
      description:
        'Designing and building architectures, data pipelines, APIs and deployment workflows that remain understandable after handover.',
      deliverables: [
        'Python, Java, SQL, C++ and Scala',
        'Docker, Kubernetes, Azure and GCP',
        'RESTful APIs and data warehouses',
        'Automated reporting and dashboard tools'
      ]
    },
    {
      title: 'Data science & AI',
      description:
        'Predictive modelling and LLM-assisted workflows built with explicit validation, so results can be challenged and defended.',
      deliverables: [
        'Machine-learning pipelines with train/test and cross-validation',
        'Predictive analytics and risk models',
        'Fine-tuned and deployed language models for report workflows',
        'Dashboards for informed decisions'
      ]
    },
    {
      title: 'Physics & engineering simulation',
      description:
        'Rigid-body dynamics, low-temperature materials physics and experimental design grounded in validation against real trials.',
      deliverables: [
        'Maritime rigid-body simulation',
        'Experiment formulation and data capture',
        'Uncertainty and sensitivity analysis',
        'Techno-economic modelling for energy investments'
      ]
    },
    {
      title: 'Technical advisory',
      description:
        'Senior technical leadership for feasibility studies, cost estimates, bid support and difficult architectural decisions.',
      deliverables: [
        'Feasibility studies and cost estimation',
        'Client-facing technical presentations',
        'Training in software development and data science',
        'Research and innovation leadership'
      ]
    }
  ];

  readonly engagementModels: EngagementModel[] = [
    {
      title: 'Advisory sprint',
      description:
        'A focused two-week diagnostic: understand the problem, inspect the data, identify the highest-value next step and write it up.'
    },
    {
      title: 'Embedded technical leadership',
      description:
        'Working alongside your team to set technical direction, review designs and raise delivery quality without taking over the organisation.'
    },
    {
      title: 'End-to-end delivery',
      description:
        'From architecture through implementation, validation and deployment, with clear trade-offs made explicit at each stage.'
    }
  ];
}
