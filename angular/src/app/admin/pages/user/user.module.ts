import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { UserComponent } from './user.component';
import { NzTableModule } from 'ng-zorro-antd/table';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { CreateUserComponent } from './components/create-user/create-user.component';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { SharedModule } from '../../../shared/shared.module';

@NgModule({
  declarations: [UserComponent, CreateUserComponent],
  imports: [
    CommonModule,
    UserRoutingModule,
    NzTableModule,
    FormsModule,
    NzPopconfirmModule,
    NzInputModule,
    NzButtonModule,
    NzModalModule,
    NzFormModule,
    NzGridModule,
    NzInputNumberModule,
    ReactiveFormsModule,
    SharedModule,
  ],
})
export class UserModule {}
