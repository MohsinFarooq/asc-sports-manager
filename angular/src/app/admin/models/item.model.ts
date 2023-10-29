import {
  NzTableFilterFn,
  NzTableFilterList,
  NzTableSortFn,
  NzTableSortOrder,
} from 'ng-zorro-antd/table';
import { Student } from './student.model';

export interface Item {
  id: string;
  item: string;
  game: string;
  quantity: number;
  price?: number;
}

export interface ColumnItemItem {
  name: string;
  sortOrder: NzTableSortOrder | null;
  sortFn: NzTableSortFn<Item> | null;
  listOfFilter: NzTableFilterList;
  filterFn: NzTableFilterFn<Student> | null;
  filterMultiple: boolean;
  sortDirections: NzTableSortOrder[];
}
