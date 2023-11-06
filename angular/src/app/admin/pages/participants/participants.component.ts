import { Component, OnInit } from '@angular/core';
import { EventParticipantService } from 'src/app/event-reg-form/event-participant.service';
import {
  ColumnItemParticipants,
  Participants,
} from '../../models/participants.model';

interface ItemData {
  id: number;
}

@Component({
  selector: 'app-participants',
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.scss'],
})
export class ParticipantsComponent implements OnInit {
  data: any;
  selectedRowData: any = null;
  listOfColumns: ColumnItemParticipants[] = [
    {
      name: 'Sports',
      sortOrder: null,
      sortFn: null,
      sortDirections: [],
      filterMultiple: false,
      listOfFilter: [
        { text: 'Cricket', value: 'Cricket' },
        { text: 'Football', value: 'Football' },
      ],
      filterFn: (list: string[], item: Participants) =>
        list.some((sports) => item.sports.indexOf(sports) !== -1),
    },
  ];

  checked = false;
  indeterminate = false;
  listOfCurrentPageData: readonly ItemData[] = [];
  listOfData: readonly ItemData[] = [];
  setOfCheckedId = new Set<number>();

  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
      this.selectedRowData = this.data.find((data: any) => data.id === id);
      console.log(this.selectedRowData);
    } else {
      this.setOfCheckedId.delete(id);
      this.selectedRowData = null;
    }
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(value: boolean): void {
    this.listOfCurrentPageData.forEach((item) =>
      this.updateCheckedSet(item.id, value),
    );
    this.refreshCheckedStatus();
  }

  onCurrentPageDataChange($event: readonly ItemData[]): void {
    this.listOfCurrentPageData = $event;
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    this.checked = this.listOfCurrentPageData.every((item) =>
      this.setOfCheckedId.has(item.id),
    );
    this.indeterminate =
      this.listOfCurrentPageData.some((item) =>
        this.setOfCheckedId.has(item.id),
      ) && !this.checked;
  }

  ParticipantData: any[] = [{}];

  constructor(private EventParticipantService: EventParticipantService) {}

  ngOnInit() {
    this.EventParticipantService.getParticipants().subscribe((response) => {
      this.data = response;
    });
  }
}
