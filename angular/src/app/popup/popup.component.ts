import { Component } from '@angular/core';
import { StudentuserService } from '../studentuser.service';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss']
})
export class PopupComponent {
  events: any;
  constructor(private userService: StudentuserService,) { }
  ngOnInit(): void {
    this.userService.getEvents().subscribe((event) => {
      this.events = event;
    });
  }

}
