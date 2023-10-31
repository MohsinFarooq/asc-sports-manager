import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { PopupComponent } from '../popup/popup.component';

const routes: Routes = [{ path: '', component: HomeComponent },{ 
  path: 'popup', component: PopupComponent
 },];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeRoutingModule {}
