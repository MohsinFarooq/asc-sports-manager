import { Component, OnDestroy } from '@angular/core';
import { User } from '../../models';
import { AdminService } from '../../admin.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss'],
})
export class UserComponent implements OnDestroy {
  listOfUsers: User[] = [];
  modalVisible = false;
  subscriptions = new Subscription();

  showModal() {
    this.modalVisible = true;
  }

  closeModal(user?: User) {
    if (user?.password) {
      this.service
        .createUser(user.user_name, user.password)
        .subscribe(() => (this.listOfUsers = [...this.listOfUsers, user]));
    }
    this.modalVisible = false;
  }

  deleteUser(userName: string): void {
    this.service
      .deleteUser(userName)
      .subscribe(
        () =>
          (this.listOfUsers = this.listOfUsers.filter(
            (d) => d.user_name !== userName,
          )),
      );
  }

  constructor(private service: AdminService) {
    this.subscriptions = service.getUsers().subscribe((data) => {
      this.listOfUsers = data;
    });
  }

  ngOnDestroy() {
    this.subscriptions.unsubscribe();
  }
}
