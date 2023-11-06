import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminGuard, UserGuard, UserAuthGuard } from '../guards';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: 'users',
        loadChildren: () =>
          import('./pages/user/user.module').then((m) => m.UserModule),
        canActivate: [AdminGuard],
      },
      {
        path: 'students',
        loadChildren: () =>
          import('./pages/student/student.module').then((m) => m.StudentModule),
        canActivate: [UserGuard],
      },
      {
        path: 'events',
        loadChildren: () =>
          import('./pages/event/event.module').then((m) => m.EventModule),
        canActivate: [UserGuard],
      },
      {
        path: 'inventory',
        loadChildren: () =>
          import('./pages/inventory/inventory.module').then(
            (m) => m.InventoryModule,
          ),
        canActivate: [UserGuard],
      },
      {
        path: 'expenses',
        loadChildren: () =>
          import('./pages/expense/expense.module').then((m) => m.ExpenseModule),
        canActivate: [UserGuard],
      },
      {
        path: '',
        loadChildren: () =>
          import('./pages/login/login.module').then((m) => m.LoginModule),
        canActivate: [UserAuthGuard],
      },
      {
        path: 'participants',
        loadChildren: () =>
          import('./pages/participants/participants.module').then(
            (m) => m.ParticipantsModule,
          ),
        canActivate: [UserGuard],
      },
      {
        path: 'teams',
        loadChildren: () =>
          import('./pages/teams/teams.module').then((m) => m.TeamsModule),
        canActivate: [UserGuard],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
