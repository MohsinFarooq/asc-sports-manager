import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { map, of } from 'rxjs';
import { AdminService } from '../admin/admin.service';

@Injectable({
  providedIn: 'root',
})
export class UserGuard implements CanActivate {
  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  canActivate() {
    const adminId = localStorage.getItem('adminId');
    const adminToken = localStorage.getItem('adminToken');

    if (adminId && adminToken) {
      return this.adminService.isAuthenticated(adminId, adminToken).pipe(
        map((isAuthenticated) => {
          if (isAuthenticated) {
            return true;
          } else {
            return this.router.createUrlTree(['/admin']);
          }
        }),
      );
    } else {
      return of(this.router.createUrlTree(['/admin']));
    }
  }
}
