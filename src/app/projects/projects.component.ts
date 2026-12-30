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
      title: 'Predictive Services for Unpiggable Pipelines',
      domain: 'Oil & Gas / Machine Learning',
      description:
        'Architecture and implementation of complex machine learning and deployment pipelines for predictive maintenance and integrity assessment, integrated with existing ROSEN software through RESTful APIs.'
    },
    {
      title: 'Client-Facing Analytics Dashboard Migration',
      domain: 'Data Visualisation / Cloud',
      description:
        'Led the migration of an analytics dashboard between IaaS providers while adding features and fixing defects across Python data ingestion, C# data access and JavaScript front-end components.'
    },
    {
      title: 'Electricity and Water Network Audits',
      domain: 'Engineering / Field Data',
      description:
        'Developed databases, graphical tools, simulations and mobile data-collection applications to support audits of electricity and water networks in Oman and the UAE.'
    },
    {
      title: 'Maritime Rigid-Body Simulation',
      domain: 'Physics Simulation / Defence',
      description:
        'Designed and conducted experiments and analysed trial and simulation data for maritime rigid-body dynamics and land-warfare concept development.'
    },
    {
      title: 'Public Service Software Delivery',
      domain: 'Software Engineering',
      description:
        'Delivered and led development of Java and Scala services used by more than 60 million people, working across agile scrum teams in the public sector.'
    }
  ];
}
