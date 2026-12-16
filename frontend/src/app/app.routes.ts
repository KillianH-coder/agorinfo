import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Inventory } from './inventory/inventory';
import { Playbook } from './playbook/playbook';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'inventory', component: Inventory },
  { path: 'playbook', component: Playbook },
  { path: '**', redirectTo: 'dashboard' },
];