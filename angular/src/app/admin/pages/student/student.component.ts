import { Component, OnDestroy } from '@angular/core';
import { AdminService } from '../../admin.service';
import { ColumnItemStudent, Student } from '../../models';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-students',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
})
export class StudentComponent implements OnDestroy {
  searchValue = '';
  visible = false;
  listOfColumns: ColumnItemStudent[] = [
    {
      name: 'Gender',
      sortOrder: null,
      sortFn: null,
      sortDirections: [],
      filterMultiple: false,
      listOfFilter: [
        { text: 'male', value: 'male' },
        { text: 'female', value: 'female' },
      ],
      filterFn: (list: string[], item: Student) =>
        list.some((gender) => item.gender.indexOf(gender) !== -1),
    },
    {
      name: 'Batch',
      sortOrder: null,
      sortFn: (a: Student, b: Student) => a.batch - b.batch,
      sortDirections: ['ascend', 'descend', null],
      listOfFilter: [],
      filterFn: null,
      filterMultiple: false,
    },
  ];
  listOfStudents: Student[] = [];
  listOfDisplayStudents = [...this.listOfStudents];
  subscription: Subscription = new Subscription();

  constructor(private service: AdminService) {
    this.getStudents();
  }

  reset(): void {
    this.searchValue = '';
    this.search();
  }

  search(): void {
    this.visible = false;
    this.listOfDisplayStudents = this.listOfStudents.filter(
      (item: Student) => item.full_name.indexOf(this.searchValue) !== -1,
    );
  }

  deleteRow(email: string): void {
    this.service.deleteStudent(email).subscribe(() => {});
    this.listOfStudents = this.listOfStudents.filter(
      (data) => data.email !== email,
    );
    this.listOfDisplayStudents = this.listOfStudents;
  }

  getStudents() {
    this.subscription.unsubscribe();
    this.service.getStudents().subscribe((res) => {
      this.listOfStudents = res;
      this.listOfDisplayStudents = res;
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
