import { Component, OnInit } from '@angular/core';
import { EventParticipantService } from 'src/app/event-reg-form/event-participant.service';
import {ColumnItemParticipants, Participants} from "../../models/participants.model";

@Component({
  selector: 'app-participants',
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.scss'],
})
export class ParticipantsComponent implements OnInit {
  data: any;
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
  ]
  constructor(private EventParticipantService: EventParticipantService) {}

  ngOnInit() {
    this.EventParticipantService.getParticipants().subscribe((response) => {
      this.data = response;
      console.log(this.data);
    });
  }
}
