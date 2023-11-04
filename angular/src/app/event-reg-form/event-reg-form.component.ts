import { Component } from '@angular/core';

@Component({
  selector: 'app-event-reg-form',
  templateUrl: './event-reg-form.component.html',
  styleUrls: ['./event-reg-form.component.scss'],
})
export class EventRegFormComponent {
  isOpen: boolean = true;

  closeForm() {
    this.isOpen = false;
  }

  submitForm() {
    //user id //local storage
    //event id //clicked event
  }
}
