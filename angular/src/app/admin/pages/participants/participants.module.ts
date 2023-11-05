import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParticipantsComponent } from './participants.component';
import { ParticipantsRoutingModule } from './participants-routing.module';
<<<<<<< HEAD
import { SharedModule } from 'src/app/shared/shared.module';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';

@NgModule({
  declarations: [ParticipantsComponent],
  imports: [
    CommonModule,
    ParticipantsRoutingModule,
    SharedModule,
    NzTableModule,
    NzIconModule,
    NzPopconfirmModule,
    NzDropDownModule,
    NzInputModule,
    NzButtonModule,
    NzModalModule,
  ],
=======
import {SharedModule} from "../../../shared/shared.module";

@NgModule({
  declarations: [ParticipantsComponent],
    imports: [CommonModule, ParticipantsRoutingModule, SharedModule],
>>>>>>> 6bb399f4c3986b6bfad4a722cc2275d9445c816c
})
export class ParticipantsModule {}
