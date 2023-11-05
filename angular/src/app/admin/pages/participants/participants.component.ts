import { Component, OnInit } from '@angular/core';
import { EventParticipantService } from 'src/app/event-reg-form/event-participant.service';

@Component({
  selector: 'app-participants',
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.scss'],
})
export class ParticipantsComponent implements OnInit {
  data: any;
  constructor(private EventParticipantService: EventParticipantService) {}

  ngOnInit() {
    this.EventParticipantService.getParticipants().subscribe((response) => {
      this.data = response;
      console.log(this.data);
    });
  }
}
