import { AbstractControl, ValidatorFn } from '@angular/forms';

export function phoneNumberValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const mobileNumber = control.value;
    const isValid = /^\d{10}$/.test(mobileNumber); // Regular expression to match 10 digits

    return isValid ? null : { 'invalidPhoneNumber': { value: mobileNumber } };
  };
}
