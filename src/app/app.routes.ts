import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    data: { locale: 'en' },
  },
  {
    path: 'en',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    data: { locale: 'en' },
  },
  {
    path: 'sk',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    data: { locale: 'sk' },
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
