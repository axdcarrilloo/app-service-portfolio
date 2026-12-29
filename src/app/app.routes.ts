import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.Home),
    title: 'Alex Carrillo — Senior Fullstack & AI Engineer',
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesPage),
    title: 'Servicios | Alex Carrillo',
  },
  {
    path: 'experience',
    loadComponent: () => import('./pages/experience/experience.component').then(m => m.ExperiencePage),
    title: 'Experiencia | Alex Carrillo',
  },
  {
    path: 'stack',
    loadComponent: () => import('./pages/stack/stack.component').then(m => m.StackPage),
    title: 'Tech Stack | Alex Carrillo',
  },
  {
    path: 'ai-lab',
    loadComponent: () => import('./pages/ai-lab/ai-lab.component').then(m => m.AiLabPage),
    title: 'AI Lab | Alex Carrillo',
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactPage),
    title: 'Contacto | Alex Carrillo',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
