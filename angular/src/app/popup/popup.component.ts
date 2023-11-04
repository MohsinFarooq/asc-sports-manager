import { Component } from '@angular/core';
import { StudentuserService } from '../studentuser.service';
import { EventRegFormComponent } from '../event-reg-form/event-reg-form.component';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss'],
})
export class PopupComponent {
  events: any;
  constructor(private userService: StudentuserService) {}
  ngOnInit(): void {
    this.userService.getEvents().subscribe((event) => {
      this.events = event;
    });
  }

  showEventRegForm: boolean[] = [];

  toggleEventRegForm(index: number) {
    if (this.showEventRegForm[index]) {
      this.showEventRegForm[index] = false;
      setTimeout(() => {
        this.showEventRegForm[index] = true;
      });
    } else {
      this.showEventRegForm = new Array(this.events.length).fill(false);

      this.showEventRegForm[index] = true;
    }
  }
}
