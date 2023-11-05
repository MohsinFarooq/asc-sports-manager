import { Component, OnDestroy } from '@angular/core';
import { AdminService } from '../../../admin/admin.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-nav-bar',
  templateUrl: './nav-bar.component.html',
  styleUrls: ['./nav-bar.component.scss'],
})
export class NavBarComponent implements OnDestroy {
  isAuthenticated = false;
  isAdmin = false;
  subscriptions: Subscription[] = [];

  logout() {
    localStorage.removeItem('adminId');
    localStorage.removeItem('adminToken');
    this.isAuthenticated = false;
    this.isAdmin = false;
  }

  constructor(
    private service: AdminService,
              ) {
    const adminId = localStorage.getItem('adminId');
    const adminToken = localStorage.getItem('adminToken');
    if (adminId && adminToken) {
      this.subscriptions.push(
        this.service
          .isAuthenticated(adminId, adminToken)
          .subscribe((response) => (this.isAuthenticated = response)),
      );
      this.subscriptions.push(
        this.service
          .isAdmin(adminId, adminToken)
          .subscribe((response) => (this.isAdmin = response)),
      );
    }
  }

  ngOnDestroy() {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }
}
