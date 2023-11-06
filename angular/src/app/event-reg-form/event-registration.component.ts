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
      sports: ['', [Validators.required]]

    })
  }






  closeForm() {
    this.isOpen = false;
  }

  submitForm() {
    const eventId = parseInt(localStorage.getItem('eventId') ?? '0');
    const userEmail = (localStorage.getItem('userEmail') ?? '');

    const participantData = this.participantForm.value;
    const {fullname, agegroup, position, hasplayed, sports} = participantData;
    const hasPlayed = participantData.hasplayed === "Yes";
    const ageGroup = parseInt(participantData.agegroup, 10)
    this.participantService.postParticipants( userEmail ,eventId,fullname, ageGroup, position, hasPlayed, sports).subscribe(
      (response)=> {
        console.log('success')
        this.isOpen = false;
        this.displaySuccessAlert()

    },
      (error) => {
        console.log(error)
        console.log(eventId,userEmail);
        console.log('failed');


      }
    )


  }

  displaySuccessAlert() {

    const alertPlaceholder = document.getElementById('successAlert');
      const wrapper = document.createElement('div')
      wrapper.innerHTML = [
        `<div class="alert alert-${`success`} alert-dismissible" role="alert">`,
        `   <div class="text-center">Your registration is successful.</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
      ].join('')

      alertPlaceholder?.append(wrapper)
  }
}
