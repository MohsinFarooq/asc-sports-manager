import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { map, of } from 'rxjs';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  canActivate() {
    const userId = localStorage.getItem('userId');
    const accessToken = localStorage.getItem('accessToken');

    if (userId && accessToken) {
      return this.authService.isAuthenticated({ id: userId }, accessToken).pipe(
        map((isAuthenticated) => {
          if (isAuthenticated) {
            return true;
          } else {
            return this.router.createUrlTree(['/auth']);
          }
        }),
      );
    } else {
      return of(this.router.createUrlTree(['/auth']));
    }
  }
}
