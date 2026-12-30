import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
    title: 'Huginn // Muninn'
  },
  {
    path: 'services',
    loadComponent: () => import('./services/services.component').then((m) => m.ServicesComponent),
    title: 'Services | Huginn // Muninn'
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
    path: 'projects/:slug',
    loadComponent: () => import('./case-study/case-study.component').then((m) => m.CaseStudyComponent),
    title: 'Case Study | Huginn // Muninn'
  },
  {
    path: 'blog',
    loadComponent: () => import('./blog/blog.component').then((m) => m.BlogComponent),
    title: 'Blog | Huginn // Muninn'
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about.component').then((m) => m.AboutComponent),
    title: 'About | Huginn // Muninn'
  },
  {
    path: 'contact',
    loadComponent: () => import('./contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact | Huginn // Muninn'
  },
  {
    path: 'accessibility',
    loadComponent: () => import('./accessibility/accessibility.component').then((m) => m.AccessibilityComponent),
    title: 'Accessibility Statement | Huginn // Muninn'
  },
  {
    path: 'privacy',
    loadComponent: () => import('./privacy/privacy.component').then((m) => m.PrivacyComponent),
    title: 'Privacy Note | Huginn // Muninn'
  },
  {
    path: '**',
    loadComponent: () => import('./no-page/no-page.component').then((m) => m.NoPageComponent),
    title: 'Page Not Found | Huginn // Muninn'
  }
];
