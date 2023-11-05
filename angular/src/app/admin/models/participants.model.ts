import {
  NzTableFilterFn,
  NzTableFilterList,
  NzTableSortFn,
  NzTableSortOrder,
} from 'ng-zorro-antd/table';

export interface Participants {
  name: string;
  email: string;
  agegroup: number;
  sports: string;
  position: string;
  hasplayed: boolean;
}

export interface ColumnItemParticipants {
  name: string;
  sortOrder: NzTableSortOrder | null;
  sortFn: NzTableSortFn<Participants> | null;
  listOfFilter: NzTableFilterList;
  filterFn: NzTableFilterFn<Participants> | null;
  filterMultiple: boolean;
  sortDirections: NzTableSortOrder[];
}
