import {Component, OnInit} from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';
import { StudentuserService } from '../studentuser.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  currentTime: number = Date.now()
  data:any;
  constructor(
    private authService: AuthService,
    private router: Router,
    private userService: StudentuserService,
  ) {}

  openPopup(event: Event | undefined) {
    if (event) {
      event.preventDefault();
      this.router.navigate(['/event']);
    }
  }
  openNewPageClick() {
    this.openPopup(event);
  }

  openNewuser() {
    const useremail = localStorage.getItem('email');
    console.log(useremail);
    this.router.navigate(['/userprofile']);
  }

  logout() {
    const id = localStorage.getItem('userId');
    if (id) {
      this.authService.logout({ id }).subscribe(
        () => {
          localStorage.removeItem('userId');
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          this.router.navigate(['/auth']);
        },
        (err) => {
          console.log(err);
        },
      );
    }
  }

  ngOnInit(): void {
    this.userService.getuser().subscribe((response) => {
      this.data = response

    })

  }
}
