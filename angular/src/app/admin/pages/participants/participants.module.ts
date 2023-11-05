import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ParticipantsComponent } from './participants.component';
import { ParticipantsRoutingModule } from './participants-routing.module';
import {SharedModule} from "../../../shared/shared.module";

@NgModule({
  declarations: [ParticipantsComponent],
    imports: [CommonModule, ParticipantsRoutingModule, SharedModule],
})
export class ParticipantsModule {}
