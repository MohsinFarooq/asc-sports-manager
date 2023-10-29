import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryRoutingModule } from './inventory-routing.module';
import { InventoryComponent } from './inventory.component';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { AddItemComponent } from './components/add-item/add-item.component';
import { SharedModule } from '../../../shared/shared.module';

@NgModule({
  declarations: [InventoryComponent, AddItemComponent],
  imports: [
    CommonModule,
    InventoryRoutingModule,
    NzTableModule,
    NzDividerModule,
    NzPopconfirmModule,
    NzInputNumberModule,
    FormsModule,
    NzDropDownModule,
    NzInputModule,
    NzFormModule,
    NzModalModule,
    ReactiveFormsModule,
    NzButtonModule,
    NzIconModule,
    SharedModule,
  ],
})
export class InventoryModule {}
