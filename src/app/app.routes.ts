import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
    title: 'Huginn // Muninn'
  },
  {
    path: 'cv',
    loadComponent: () => import('./cv/cv.component').then((m) => m.CvComponent),
    title: 'CV | Huginn // Muninn'
  },
  {
    path: 'projects',
    loadComponent: () => import('./projects/projects.component').then((m) => m.ProjectsComponent),
    title: 'Projects | Huginn // Muninn'
  },
  {
    path: 'blog',
    loadComponent: () => import('./blog/blog.component').then((m) => m.BlogComponent),
    title: 'Blog | Huginn // Muninn'
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact | Huginn // Muninn'
  },
  {
    path: '**',
    loadComponent: () => import('./no-page/no-page.component').then((m) => m.NoPageComponent),
    title: 'Page Not Found | Huginn // Muninn'
  }
];
