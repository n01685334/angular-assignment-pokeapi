import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home').then(m => m.Home)
  },
  {
    path: 'api-data',
    loadComponent: () => import('./components/api/api').then(m => m.Api)
  },
  {
    path: 'form',
    loadComponent: () => import('./components/form/form').then(m => m.Form)
  },
  { path: '**', redirectTo: '' }
];
