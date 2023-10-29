import { Component, OnDestroy } from '@angular/core';
import { SportsEvent } from '../../models/event.model';
import { EventService } from './event.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.scss'],
})
export class EventComponent implements OnDestroy {
  listOfEvents: SportsEvent[] = [];
  isVisible = false;
  editEvent?: SportsEvent = {} as SportsEvent;
  subscriptions: Subscription[] = [];

  showModal(event?: SportsEvent) {
    this.editEvent = event;
    this.isVisible = true;
  }

  closeModal(event?: SportsEvent) {
    if (event) {
      if (this.editEvent) {
        this.subscriptions = [
          this.service
            .updateEvent({
              id: event.id,
              title: event.title,
              description: event.description,
              lastDate: event.last_date,
            })
            .subscribe(
              () =>
                (this.listOfEvents = this.listOfEvents.map((data) =>
                  data.id === event.id ? event : data,
                )),
            ),
          ...this.subscriptions,
        ];
      } else {
        this.subscriptions = [
          this.service
            .createEvent({
              title: event.title,
              description: event.description,
              lastDate: event.last_date,
            })
            .subscribe(() => {
              this.listOfEvents = [event, ...this.listOfEvents];
            }),
          ...this.subscriptions,
        ];
      }
    }
    this.editEvent = undefined;
    this.isVisible = false;
  }

  deleteRow(id: number): void {
    this.subscriptions = [
      this.service
        .deleteEvent(id)
        .subscribe(
          () =>
            (this.listOfEvents = this.listOfEvents.filter(
              (event) => event.id !== id,
            )),
        ),
      ...this.subscriptions,
    ];
  }

  ngOnDestroy() {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }

  constructor(private service: EventService) {
    this.subscriptions = [
      this.service.getEvents().subscribe((data: SportsEvent[]) => {
        this.listOfEvents = data;
      }),
    ];
  }
}
