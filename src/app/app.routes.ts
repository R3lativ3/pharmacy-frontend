import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'drugs', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'drugs',
        loadComponent: () =>
          import('./features/drugs/drugs.component').then(m => m.DrugsComponent),
      },
      { path: 'reports',  redirectTo: 'dashboard' },
      { path: 'settings', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: '' },
];
