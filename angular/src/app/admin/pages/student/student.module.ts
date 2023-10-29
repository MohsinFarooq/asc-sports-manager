import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentComponent } from './student.component';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { RouterOutlet } from '@angular/router';
import { StudentRoutingModule } from './student-routing.module';
import { RequestComponent } from './components/request/request.component';
import { HandleRequestComponent } from './components/handle-request/handle-request.component';
import { SharedModule } from '../../../shared/shared.module';

@NgModule({
  declarations: [StudentComponent, RequestComponent, HandleRequestComponent],
  imports: [
    CommonModule,
    StudentRoutingModule,
    NzTableModule,
    NzIconModule,
    NzPopconfirmModule,
    NzDropDownModule,
    NzInputModule,
    FormsModule,
    NzButtonModule,
    NzModalModule,
    RouterOutlet,
    SharedModule,
  ],
})
export class StudentModule {}
