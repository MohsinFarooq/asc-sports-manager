import {
  NzTableFilterFn,
  NzTableFilterList,
  NzTableSortFn,
  NzTableSortOrder,
} from 'ng-zorro-antd/table';

export interface Student {
  email: string;
  full_name: string;
  parentage: string;
  gender: string;
  mobile_number: string;
  address: string;
  cus_reg: string;
  roll_number: string;
  course: string;
  dob: string;
  batch: number;
}

export interface ColumnItemStudent {
  name: string;
  sortOrder: NzTableSortOrder | null;
  sortFn: NzTableSortFn<Student> | null;
  listOfFilter: NzTableFilterList;
  filterFn: NzTableFilterFn<Student> | null;
  filterMultiple: boolean;
  sortDirections: NzTableSortOrder[];
}
