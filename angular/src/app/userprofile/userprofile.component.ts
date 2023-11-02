import { Component } from '@angular/core';
import { StudentuserService } from '../studentuser.service';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-userprofile',
  templateUrl: './userprofile.component.html',
  styleUrls: ['./userprofile.component.scss']
})
export class UserprofileComponent {
  users:any;
  constructor(private userService: StudentuserService,) { }
  ngOnInit(): void {
    this.userService.getuser().subscribe((user) => {
      this.users = user;
    });
  }

  getImageForUser(): string {
    return this.users.gender === 'male' ? 'assets/images/male.svg' : 'assets/images/female.svg';
  }
}
