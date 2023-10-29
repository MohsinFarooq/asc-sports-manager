import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AdminService } from '../admin/admin.service';
import { map, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AdminGuard implements CanActivate {
  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  canActivate() {
    const adminId = localStorage.getItem('adminId');
    const adminToken = localStorage.getItem('adminToken');

    if (adminId && adminToken) {
      return this.adminService.isAdmin(adminId, adminToken).pipe(
        map((isAdmin) => {
          if (isAdmin) {
            return true;
          } else {
            return this.router.createUrlTree(['/admin/students']);
          }
        }),
      );
    } else {
      return of(this.router.createUrlTree(['/admin/students']));
    }
  }
}
