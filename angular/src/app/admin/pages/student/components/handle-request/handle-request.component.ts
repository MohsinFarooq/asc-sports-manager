import {
  Component,
  EventEmitter,
  Input,
  Output,
  OnDestroy,
} from '@angular/core';
import { Student } from '../../../../models';
import { AdminService } from '../../../../admin.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-handle-request',
  templateUrl: './handle-request.component.html',
  styleUrls: ['./handle-request.component.scss'],
})
export class HandleRequestComponent implements OnDestroy {
  @Input() isVisible = false;
  @Input() request: Student = {} as Student;
  @Output() modalClosed = new EventEmitter<boolean>();
  subscription: Subscription = new Subscription();

  constructor(private service: AdminService) {}

  handleRequest(approve?: boolean): void {
    this.subscription.unsubscribe();
    if (approve !== undefined) {
      this.subscription = this.service
        .handleRequests(this.request.email, approve)
        .subscribe(() => this.modalClosed.emit(true));
    } else {
      this.modalClosed.emit();
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
