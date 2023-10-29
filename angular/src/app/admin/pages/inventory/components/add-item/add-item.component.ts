import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { Item } from '../../../../models';

@Component({
  selector: 'app-add-item',
  templateUrl: './add-item.component.html',
  styleUrls: ['./add-item.component.scss'],
})
export class AddItemComponent {
  @Input() isVisible = false;
  @Input() listOfItems: Item[] = [];
  @Output() modalClosed = new EventEmitter<Item>();
  addItemForm: UntypedFormGroup;

  constructor(private formBuilder: UntypedFormBuilder) {
    this.addItemForm = this.formBuilder.group({
      item: [null, [Validators.required]],
      game: [null, [Validators.required]],
      quantity: [0, [Validators.required]],
      price: [0, [Validators.required]],
    });
  }

  handleCancel(): void {
    this.modalClosed.emit();
    this.isVisible = false;
  }

  submitForm(): void {
    const controls = this.addItemForm.controls;
    const itemExists = this.listOfItems.find(
      (item) =>
        controls['item'].value === item.item &&
        controls['game'].value === item.game,
    );
    if (this.addItemForm.valid) {
      if (itemExists) {
        this.addItemForm.setErrors({ notUnique: true });
      } else {
        this.modalClosed.emit(this.addItemForm.value);
        this.isVisible = false;
      }
    } else {
      Object.values(controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }
}
