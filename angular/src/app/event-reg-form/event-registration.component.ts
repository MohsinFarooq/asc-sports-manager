import {Component} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {EventParticipantService} from "./event-participant.service";

@Component({
  selector: 'app-event-registration',
  templateUrl: './event-registration.component.html',
  styleUrls: ['./event-registration.component.scss'],
})
export class EventRegistrationComponent {
  isOpen: boolean = true;
  participantForm: FormGroup;


  constructor(
    private fb: FormBuilder,
    private participantService: EventParticipantService
  )
  {
    this.participantForm = this.fb.group({
      fullname: ['', [Validators.required]],
      agegroup: ['', [Validators.required]],
      position: ['', [Validators.required]],
      hasplayed: [, [Validators.required]],

    })
  }






  closeForm() {
    this.isOpen = false;
  }

  submitForm() {
    const eventId = parseInt(localStorage.getItem('eventId') ?? '0');
    const userId = parseInt(localStorage.getItem('userId') ?? '0');

    const participantData = this.participantForm.value;
    const {fullname, agegroup, position, hasplayed} = participantData;
    const hasPlayed = hasplayed === "Yes"; // converting the raw value: string into a boolean
    const ageGroup = parseInt(agegroup) // converting the raw value : string into number
    this.participantService.postParticipants(fullname, ageGroup, position, hasPlayed, userId, eventId).subscribe(
      (response)=> {
        console.log('success')

    },
      (error) => {
        console.log(error)
        console.log('failed');

      }
    )

  }
}
