import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Project {
  title: string;
  domain: string;
  description: string;
}

@Component({
  selector: 'app-hmr-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css'],
  imports: [RouterLink]
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'Pipeline Integrity Predictive Analytics',
      domain: 'Oil & Gas / Machine Learning & AI',
      description:
        'Leading the technical development and sale of an industry-leading predictive analytics solution for pipeline integrity, with machine-learning pipelines and new revenue streams estimated at £16m annually.'
    },
    {
      title: 'Automated Report Creator',
      domain: 'Software Product Development',
      description:
        'Developed from scratch a major new software solution for GHD Digital and delivered this capability to GHD clients, supporting engineers in producing client reports.'
    },
    {
      title: 'Techno-Economic Modelling for UK Wind Energy',
      domain: 'Energy / Economic Modelling',
      description:
        'Delivered techno-economic modelling to inform major UK investments in wind energy, as part of regional leadership across energy and asset management.'
    },
    {
      title: 'Electricity and Water Network Audits',
      domain: 'Engineering / Field Data',
      description:
        'Developed databases, GUIs, simulations and data collection applications to support audits of electricity and water networks in Oman and the UAE.'
    },
    {
      title: 'Maritime Rigid-Body Simulation',
      domain: 'Physics Simulation / Defence',
      description:
        'Designed and conducted experiments and analysed data from trials and simulations for maritime rigid-body dynamics and land-warfare concept development.'
    },
    {
      title: 'Public Service Software Delivery',
      domain: 'Software Engineering',
      description:
        'Delivered and led development of Java and Scala services used by more than 60 million people, working across agile scrum teams in the public sector.'
    }
  ];
}
