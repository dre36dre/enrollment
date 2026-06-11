import type { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'cadastro',
    loadComponent: () =>
      import('./pages/cadastro/cadastro').then((m) => m.Cadastro),
  },
  {
    path: 'cursos',
    loadComponent: () =>
      import('./pages/cursos/cursos').then((m) => m.Cursos),
  },
  { path: '**', redirectTo: 'login' },
];
