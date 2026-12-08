import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((c) => c.Home),
    pathMatch: 'full',
    data: {
      title: 'Wilson Oliveira | Desenvolvedor Full Stack',
      description: 'Portfólio de Wilson Oliveira — Desenvolvedor Full Stack.',
    },
  },
  { path: '**', redirectTo: '' },
];
