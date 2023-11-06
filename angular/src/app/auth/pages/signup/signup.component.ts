import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import {FormControl, FormGroup, ValidatorFn, Validators} from '@angular/forms';
import { passwordMatchValidator } from '../../password-match.validator';
import { UniqueEmailValidator } from '../../unique-email.validator';
import { AuthService } from '../../auth.service';
import {phoneNumberValidator} from "../../phoneNumber.validator";
import {debounceTime, distinctUntilChanged,Subscription} from "rxjs";
import { Student } from '../../../../../src/app/admin/models/student.model';

import emailjs from '@emailjs/browser';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent {
  current = 0;
  signupForm: FormGroup;
  @ViewChild('showDialogButton') showDialogButton: ElementRef | undefined;
  @ViewChild('errorDialogButton') errorDialogButton: ElementRef | undefined;
  @Input() request: Student = {} as Student;
  constructor(
    private authService: AuthService,
   
    emailUnique: UniqueEmailValidator,
  ) {

    this.signupForm = new FormGroup(
      {
        email: new FormControl(
          '',
          [Validators.required, Validators.email],
          [emailUnique.validate.bind(emailUnique)],
        ),
        password: new FormControl('', [
          Validators.required,
          Validators.minLength(8),
        ]),
        confirmPassword: new FormControl('', [
          Validators.required,
          Validators.minLength(8),
        ]),
        cusReg: new FormControl('', [Validators.required]),
        rollNumber: new FormControl('', [Validators.required]),
        course: new FormControl('', [Validators.required]),
        dob: new FormControl('', [Validators.required]),
        batch: new FormControl('', [Validators.required]),
        fullName: new FormControl('', [Validators.required]),
        parentage: new FormControl('', [Validators.required]),
        gender: new FormControl('', [Validators.required]),
        mobileNumber: new FormControl('', [Validators.required, phoneNumberValidator()]),
        address: new FormControl('', [Validators.required]),
      },
      { validators: passwordMatchValidator() },
    );
    this.signupForm?.get('password')?.valueChanges
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe(() => {
        this.signupForm?.get('confirmPassword')?.updateValueAndValidity();
      });
  }

  pre(): void {
    this.current--;
  }

  next(): void {
    if (this.current === 0) {
      Object.values(['email', 'password', 'confirmPassword']).forEach(
        (control) => {
          this.signupForm.controls[control].markAsDirty();
        },
      );
      if (this.areValidFields(['email', 'password', 'confirmPassword'])) {
        this.current++;
      }
    } else if (
      this.current === 1 &&
      this.areValidFields(['cusReg', 'rollNumber', 'course', 'dob', 'batch'])
    ) {
      this.current++;
    } else {
      this.signupForm.setErrors({ allRequired: true });
    }
  }

  onSubmit(): void {
    if (
      this.areValidFields([
        'fullName',
        'parentage',
        'gender',
        'mobileNumber',
        'address',
      ])
    ) {
      const signupBody = { ...this.signupForm.value };
      delete signupBody.confirmPassword;
      signupBody.batch = Number(signupBody.batch);
     
      this.authService.signup(signupBody).subscribe((response: any)  => {
        if (response.success) {
        this.showDialogButton?.nativeElement.click();
        emailjs.send("service_l4i9kbg","template_6mx224t",{
          to_name: this.request.full_name,
          to_email: this.signupForm.get('email')?.value,
        }, 'h1Vd9bsv2HMwk59d8');
    }else{
      this.showErrorDialog();
  
    }
  });
    } else {
      this.signupForm.setErrors({ allRequired: true });
    }
  }
  showErrorDialog() {
    this.errorDialogButton?.nativeElement.click();
   
  }

  areValidFields = (controls: string[]): boolean => {
    const validated = controls.every((control) => this.signupForm.controls[control].valid);

    if (validated) {
      const password = this.signupForm?.get('password')?.value;
      const confirmPassword = this.signupForm?.get('confirmPassword')?.value;

      if (password !== confirmPassword) {
        this.signupForm.get('confirmPassword')?.setErrors({ mismatch: true });
        return false;
      }
    }

    return validated;
  };

  numberInputChange(event: Event, length: number) {
    const input = event.target as HTMLInputElement;
    const sanitizedValue = input.value.replace(/[^0-9]/g, '');
    if (sanitizedValue.length > length) {
      input.value = sanitizedValue.slice(0, length);
    } else {
      input.value = sanitizedValue;
    }
  }
}
