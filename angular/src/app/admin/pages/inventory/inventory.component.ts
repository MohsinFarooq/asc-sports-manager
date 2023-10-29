import { Component } from '@angular/core';
import { ColumnItemItem, Item } from '../../models';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { AdminService } from '../../admin.service';

@Component({
  selector: 'app-inventory',
  templateUrl: './inventory.component.html',
  styleUrls: ['./inventory.component.scss'],
})
export class InventoryComponent {
  editCache: { [key: string]: { edit: boolean; data: Item } } = {};
  listOfItems: Item[] = [];
  searchValue = '';
  searchVisible = false;
  itemModalVisible = false;
  priceModalVisible = false;
  listOfDisplayItems = [...this.listOfItems];
  sortItem: ColumnItemItem = {
    name: 'Quantity',
    sortOrder: null,
    sortFn: (a: Item, b: Item) => a.quantity - b.quantity,
    sortDirections: ['ascend', 'descend', null],
    listOfFilter: [],
    filterFn: null,
    filterMultiple: false,
  };
  priceForm: UntypedFormGroup;
  itemId = '';

  startEdit(id: string): void {
    this.editCache[id].edit = true;
  }

  cancelEdit(id: string): void {
    const index = this.listOfItems.findIndex((item) => item.id === id);
    this.editCache[id] = {
      data: { ...this.listOfItems[index] },
      edit: false,
    };
  }

  updateEditCache(): void {
    this.listOfItems.forEach((item) => {
      this.editCache[item.id] = {
        edit: false,
        data: { ...item },
      };
    });
  }

  deleteRow(item: Item): void {
    this.service.deleteItem(item.item, item.game).subscribe(() => {
      this.listOfItems = this.listOfItems.filter((d) => d.id !== item.id);
      this.listOfDisplayItems = this.listOfItems;
    });
  }

  reset(): void {
    this.searchValue = '';
    this.search();
  }

  search(): void {
    this.searchVisible = false;
    this.listOfDisplayItems = this.listOfItems.filter(
      (item) => item.item.indexOf(this.searchValue) !== -1,
    );
  }

  showItemModal() {
    this.itemModalVisible = true;
  }

  closeItemModal(item?: Item) {
    if (item) {
      this.service
        .addItem(item.item, item.game, item.quantity, item.price)
        .subscribe(() => {
          this.listOfItems = [item, ...this.listOfItems];
          this.listOfDisplayItems = [...this.listOfItems];
          this.updateEditCache();
        });
    }
    this.itemModalVisible = false;
  }

  showPriceModal(id: string) {
    this.itemId = id;
    this.priceModalVisible = true;
  }

  saveEdit(id: string): void {
    const index = this.listOfItems.findIndex((item) => item.id === id);
    Object.assign(this.listOfItems[index], this.editCache[id].data);
    this.editCache[id].edit = false;
    this.priceModalVisible = false;
  }

  closePriceModal(saveEdit = false, id?: string, expense?: boolean) {
    if (saveEdit && id) {
      const item = this.editCache[id].data;
      item.quantity = Number(item.quantity);
      if (expense) {
        if (this.priceForm.valid) {
          item.price = this.priceForm.controls['price'].value;
          this.service.updateItem(item).subscribe(() => {
            this.saveEdit(id);
          });
        } else {
          Object.values(this.priceForm.controls).forEach((control) => {
            if (control.invalid) {
              control.markAsDirty();
              control.updateValueAndValidity({ onlySelf: true });
            }
          });
        }
      } else {
        this.service.updateItem(item).subscribe(() => {
          this.saveEdit(id);
        });
      }
    } else {
      this.priceModalVisible = false;
    }
  }

  constructor(
    private formBuilder: UntypedFormBuilder,
    private service: AdminService,
  ) {
    this.service.getInventory().subscribe((data: any) => {
      this.listOfItems = data;
      this.listOfDisplayItems = data;
      this.updateEditCache();
    });
    this.priceForm = this.formBuilder.group({
      price: [null, [Validators.required]],
    });
  }
}
