import { Routes } from '@angular/router';
import { Home } from '../pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  // A 404 só é baixada quando alguém cai numa rota inexistente.
  { path: '404', loadComponent: () => import('../pages/notfound/notfound').then((m) => m.Notfound) },
  { path: '**', redirectTo: '404' },
];
