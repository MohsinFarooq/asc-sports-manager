import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { User } from '../../../../models';

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.scss'],
})
export class CreateUserComponent {
  @Input() isVisible = false;
  @Input() listOfUsers: User[] = [];
  @Output() modalClosed = new EventEmitter<User>();
  createUserForm: UntypedFormGroup;

  handleCancel(): void {
    this.modalClosed.emit();
    this.isVisible = false;
  }

  constructor(private formBuilder: UntypedFormBuilder) {
    this.createUserForm = this.formBuilder.group({
      user_name: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  submitForm() {
    const controls = this.createUserForm.controls;
    const userExists = this.listOfUsers.find(
      (user) => controls['user_name'].value === user.user_name,
    );
    if (this.createUserForm.valid) {
      if (userExists) {
        this.createUserForm.setErrors({ notUnique: true });
      } else {
        this.modalClosed.emit(this.createUserForm.value);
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
