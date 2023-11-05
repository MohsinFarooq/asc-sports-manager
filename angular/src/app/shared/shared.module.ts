import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {NzMenuModule} from "ng-zorro-antd/menu";
import {NzIconModule} from "ng-zorro-antd/icon";

@NgModule({
  declarations: [NavBarComponent],
  imports: [CommonModule, RouterLink, RouterLinkActive, NzMenuModule, NzIconModule],
  exports: [NavBarComponent],
})
export class SharedModule {}
