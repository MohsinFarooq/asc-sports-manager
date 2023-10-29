import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService, LoginResponse } from '../../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private auth: AuthService,
    private router: Router,
  ) {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required]),
    });
  }

  onSubmit() {
    Object.values(this.loginForm.controls).forEach((control) => {
      control.markAsDirty();
    });
    if (this.loginForm.valid) {
      this.auth.login(this.loginForm.value).subscribe(
        (response: LoginResponse) => {
          localStorage.setItem('userId', response.id);
          localStorage.setItem('accessToken', response.accessToken);

          this.router.navigate(['/']).then();
        },
        () => {
          this.loginForm.setErrors({ invalidCredentials: true });
        },
      );
    }
  }
}
