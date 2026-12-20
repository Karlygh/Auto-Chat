import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Evita que el navegador (móvil/desktop) restaure el scroll anterior al entrar o recargar:
// la app siempre debe arrancar arriba, en la sección 1.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
