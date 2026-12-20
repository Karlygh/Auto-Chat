import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/landing/landing.component').then((m) => m.LandingComponent),
    title: 'Auto-Chat · Tu WhatsApp atiende y agenda por ti',
  },
  {
    path: 'condiciones',
    loadComponent: () =>
      import('@features/terms/terms.component').then((m) => m.TermsComponent),
    title: 'Condiciones de uso · Auto-Chat',
  },
  { path: '**', redirectTo: '' },
];
