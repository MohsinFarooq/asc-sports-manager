import { Component } from '@angular/core';
import { StudentuserService } from '../studentuser.service';
import { SharedModule } from '../shared/shared.module';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UniqueEmailValidator } from '../auth/unique-email.validator';

@Component({
  selector: 'app-userprofile',
  templateUrl: './userprofile.component.html',
  styleUrls: ['./userprofile.component.scss'],
})
export class UserprofileComponent {
  updateForm: FormGroup;
  users: any;
  constructor(
    private userService: StudentuserService,
    private router: Router,
    private fb: FormBuilder,
    emailUnique: UniqueEmailValidator,
  ) {
    this.updateForm = this.fb.group({
      email: [
        '',
        [Validators.required, Validators.email],
        [emailUnique.validate.bind(emailUnique)],
      ],
      address: ['', [Validators.required]],
      mobile: ['', [Validators.required]],
    });
  }
  ngOnInit(): void {
    this.userService.getuser().subscribe((user) => {
      this.users = user;
    });
  }

  getImageForUser(): string {
    return this.users.gender === 'male'
      ? 'assets/images/male.svg'
      : 'assets/images/female.svg';
  }

  editProfile: boolean = false;

  enableEditProfile(): boolean {
    return (this.editProfile = !this.editProfile);
  }

  updateUserData() {
    const profileData = this.updateForm.value;
    const { email, address, mobile } = profileData;
    this.userService.postUser(email, address, mobile).subscribe(
      (response) => {
        console.log('success');
      },
      (error) => {
        console.log(error, 'dafa gach');
      },
    );
  }
}
