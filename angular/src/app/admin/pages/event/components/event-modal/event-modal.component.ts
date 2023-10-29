import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  UntypedFormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { SportsEvent } from '../../../../models/event.model';
import { endOfDay, isBefore } from 'date-fns';

@Component({
  selector: 'app-create-event',
  templateUrl: './event-modal.component.html',
  styleUrls: ['./event-modal.component.scss'],
})
export class EventModalComponent implements OnInit, OnChanges {
  @Input() isVisible = false;
  @Input() event?: SportsEvent = {} as SportsEvent;
  @Output() modalClosed = new EventEmitter<SportsEvent>();
  eventForm: UntypedFormGroup = {} as UntypedFormGroup;

  disabledDates = (current: Date) => {
    return isBefore(endOfDay(current), new Date());
  };

  handleCancel() {
    this.eventForm.reset();
    this.modalClosed.emit();
    this.isVisible = false;
  }

  submitForm() {
    const controls = this.eventForm.controls;
    if (this.eventForm.valid) {
      const date = this.getDateString(controls['last_date'].value);
      controls['last_date'].reset('');
      this.modalClosed.emit({
        ...this.eventForm.value,
        last_date: date,
        id: this.event?.id,
      });
      this.isVisible = false;
    } else {
      Object.values(controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  getDateString(date: Date) {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['event'] && this.eventForm.controls) {
      this.eventForm.patchValue({
        title: this.event?.title,
        description: this.event?.description,
      });
    }
  }

  ngOnInit() {
    this.eventForm = this.formBuilder.group({
      title: [this.event?.id, [Validators.required]],
      description: [this.event?.description, [Validators.required]],
      last_date: ['', [Validators.required]],
    });
  }

  constructor(private formBuilder: UntypedFormBuilder) {}
}
