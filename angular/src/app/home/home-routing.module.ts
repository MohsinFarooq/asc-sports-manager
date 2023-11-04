import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { EventComponent } from '../event/event.component';
import { UserprofileComponent } from '../userprofile/userprofile.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'event',
    component: EventComponent,
  },
  {
    path: 'userprofile',
    component: UserprofileComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
