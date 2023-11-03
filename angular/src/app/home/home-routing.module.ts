import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { PopupComponent } from '../popup/popup.component';
import { UserprofileComponent } from '../userprofile/userprofile.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'popup',
    component: PopupComponent,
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
