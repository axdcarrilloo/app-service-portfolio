import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
    title: 'Alex Carrillo — Senior Fullstack & AI Engineer',
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services-page').then(m => m.ServicesPage),
    title: 'Servicios | Alex Carrillo',
  },
  {
    path: 'experience',
    loadComponent: () => import('./features/experience/experience-page').then(m => m.ExperiencePage),
    title: 'Experiencia | Alex Carrillo',
  },
  {
    path: 'stack',
    loadComponent: () => import('./features/stack/stack-page').then(m => m.StackPage),
    title: 'Tech Stack | Alex Carrillo',
  },
  {
    path: 'ai-lab',
    loadComponent: () => import('./features/ai-lab/ai-lab-page').then(m => m.AiLabPage),
    title: 'AI Lab | Alex Carrillo',
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact-page').then(m => m.ContactPage),
    title: 'Contacto | Alex Carrillo',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
