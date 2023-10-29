import { Component, Input } from '@angular/core';
import { ColumnItemStudent, Student } from '../../../../models';
import { AdminService } from '../../../../admin.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-requests',
  templateUrl: './request.component.html',
  styleUrls: ['./request.component.scss'],
})
export class RequestComponent {
  @Input('filterList') listOfColumns: ColumnItemStudent[] = [];
  listOfRequests: Student[] = [];
  listOfDisplayRequests: Student[] = [...this.listOfRequests];
  searchValue = '';
  searchVisible = false;
  modalVisible = false;
  request: Student = {} as Student;
  subscription: Subscription = new Subscription();

  constructor(private service: AdminService) {
    this.getRequests();
  }

  search() {
    this.searchVisible = false;
    this.listOfDisplayRequests = this.listOfRequests.filter(
      (item: Student) => item.full_name.indexOf(this.searchValue) !== -1,
    );
  }

  reset(): void {
    this.searchValue = '';
    this.search();
  }

  deleteRow(email: string) {
    this.listOfRequests = this.listOfRequests.filter(
      (data) => data.email !== email,
    );
    this.listOfDisplayRequests = this.listOfRequests;
  }

  getRequests() {
    this.subscription = this.service.getRequests().subscribe((data) => {
      this.listOfRequests = data;
      this.listOfDisplayRequests = this.listOfRequests;
    });
  }

  showModal(request: Student) {
    this.request = request;
    this.modalVisible = true;
  }

  closeModal(requestHandled: boolean) {
    this.modalVisible = false;
    if (requestHandled) this.deleteRow(this.request.email);
  }
}
