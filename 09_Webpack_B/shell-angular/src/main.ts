import { importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { loadRemoteEntry } from '@angular-architects/module-federation';

async function bootstrap() {
  // Carica dinamicamente i remoti PRIMA del bootstrap
  await Promise.all([
    loadRemoteEntry({
      type: 'module',
      remoteEntry: 'http://localhost:4300/remoteEntry.js', // React widget
    }),
    loadRemoteEntry({
      type: 'module',
      remoteEntry: 'http://localhost:4201/remoteEntry.js', // Angular widget
    }),
  ]);

  await bootstrapApplication(App, {
    providers: [provideRouter(routes)],
  });
}

bootstrap().catch((err) => console.error(err));
