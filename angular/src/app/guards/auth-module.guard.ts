import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthModuleGuard implements CanActivate {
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
            return this.router.createUrlTree(['/']);
          } else return true;
        }),
      );
    } else return true;
  }
}
