import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Completed } from './pages/completed/completed';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'completed', component: Completed }
];