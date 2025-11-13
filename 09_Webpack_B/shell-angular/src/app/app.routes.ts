import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: 'kpi',
    loadComponent: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './KpiWidget',
      }).then((m) => m.KpiWidgetComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'kpi' },
];
