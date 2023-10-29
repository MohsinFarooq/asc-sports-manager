import { Component, OnDestroy } from '@angular/core';
import {
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  Validators,
} from '@angular/forms';
import { AdminService } from '../../admin.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-auth',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnDestroy {
  authForm: FormGroup<{
    userName: FormControl<string>;
    password: FormControl<string>;
  }> = this.fb.group({
    userName: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });
  subscription = new Subscription();

  submitForm(): void {
    if (this.authForm.valid) {
      this.subscription.unsubscribe();
      this.subscription = this.service
        .userLogin(this.authForm.value.userName!, this.authForm.value.password!)
        .subscribe(
          (response) => {
            localStorage.setItem('adminId', response.adminId);
            localStorage.setItem('adminToken', response.adminToken);
            this.router.navigate(['/admin/users']).then();
          },
          () => {
            this.authForm.setErrors({ invalidCredentials: true });
          },
        );
    } else {
      Object.values(this.authForm.controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  constructor(
    private fb: NonNullableFormBuilder,
    private service: AdminService,
    private router: Router,
  ) {}

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
