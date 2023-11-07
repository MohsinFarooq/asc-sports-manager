import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  ChangeDetectorRef,
} from '@angular/core';
import { EventParticipantService } from 'src/app/event-reg-form/event-participant.service';
import {
  ColumnItemParticipants,
  Participants,
} from '../../models/participants.model';
import { ParticipantsService } from './participants.service';
import emailjs from '@emailjs/browser';
import { Router } from '@angular/router';

interface ItemData {
  id: number;
}

@Component({
  selector: 'app-participants',
  templateUrl: './participants.component.html',
  styleUrls: ['./participants.component.scss'],
})
export class ParticipantsComponent implements OnInit {
  constructor(
    private EventParticipantService: EventParticipantService,
    private participantService: ParticipantsService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}
  data: any;
  selectedRow: any = null;
  selectedRows: any[] = [];
  maxParticipantsPerSport = 15;
  participantsBySport: any = {};
  listOfColumns: ColumnItemParticipants[] = [
    {
      name: 'Sports',
      sortOrder: null,
      sortFn: null,
      sortDirections: [],
      filterMultiple: false,
      listOfFilter: [
        { text: 'Cricket', value: 'Cricket' },
        { text: 'Football', value: 'Football' },
      ],
      filterFn: (list: string[], item: Participants) =>
        list.some((sports) => item.sports.indexOf(sports) !== -1),
    },
  ];

  checked = false;
  indeterminate = false;
  listOfCurrentPageData: readonly ItemData[] = [];
  listOfData: readonly ItemData[] = [];
  setOfCheckedId = new Set<number>();

  updateCheckedSet(id: number, checked: boolean): void {
    if (checked) {
      this.setOfCheckedId.add(id);
      this.selectedRow = this.data.find((data: any) => data.id === id);

      if (this.selectedRow) {
        this.selectedRows.push(this.selectedRow);
      }
    } else {
      this.setOfCheckedId.delete(id);
      this.selectedRows = this.selectedRows.filter((row: any) => row.id !== id);
    }
  }

  submitParticipants() {
    this.selectedRows.forEach((participant) => {
      
    
      
      const transformedData = {
        fullname: participant.fullname,
        userEmail: participant.userEmail,
        agegroup: participant.agegroup,
        hasplayed: participant.hasplayed,
        sports: participant.sports,
        position: participant.position,
      };

      this.participantService
        .submitParticipants(transformedData)
        .subscribe((response) => {
          emailjs.send(
            'service_q3t8h1g',
            'template_9b043fn',
            {
              to_name: participant.fullname,
              to_email: participant.userEmail,
            },
            'P9R5lJWmagLnNOgzx',
          );
          
          this.participantService
            .deleteParticipant(participant.userEmail)
            .subscribe(
              (deleteResponse) => {
                console.log('Participant data deleted:', deleteResponse);
              },
              (deleteError) => {
                console.error('Error deleting participant data:', deleteError);
              },
            );
            
          setTimeout(() => {
            this.router.routeReuseStrategy.shouldReuseRoute = () => false;
            this.router.onSameUrlNavigation = 'reload';
            this.router.navigate([this.router.url]);

          }, 2000)
         

        });
      
    });
  

    this.displaySuccessAlert();
  
  }

  onItemChecked(id: number, checked: boolean): void {
    this.updateCheckedSet(id, checked);
    this.refreshCheckedStatus();
  }

  onAllChecked(value: boolean): void {
    this.listOfCurrentPageData.forEach((item) =>
      this.updateCheckedSet(item.id, value),
    );
    this.refreshCheckedStatus();
  }

  onCurrentPageDataChange($event: readonly ItemData[]): void {
    this.listOfCurrentPageData = $event;
    this.refreshCheckedStatus();
  }

  refreshCheckedStatus(): void {
    this.checked = this.listOfCurrentPageData.every((item) =>
      this.setOfCheckedId.has(item.id),
    );
    this.indeterminate =
      this.listOfCurrentPageData.some((item) =>
        this.setOfCheckedId.has(item.id),
      ) && !this.checked;
  }

  ParticipantData: any[] = [{}];

  ngOnInit() {
    this.EventParticipantService.getParticipants().subscribe((response) => {
      this.data = response;
      this.cdr.detectChanges();
    });
  }

  displaySuccessAlert() {
    const alertPlaceholder = document.getElementById('successAlert');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = [
      `<div class="alert alert-success alert-dismissible" role="alert">`,
      `   <div class="text-center"> Participants have been successfully selected for teams. Please navigate
      to the Teams tab for further details.</div>`,
      '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
      '</div>',
    ].join('');

    alertPlaceholder?.append(wrapper);
  }
  deleteParticipants(){
    this.selectedRows.forEach((participant) => {
     this.participantService.deleteAllParticipant(participant.sports)
     .subscribe(
      (deleteResponse) => {
        console.log('Participant data deleted:', deleteResponse);
      },
      (deleteError) => {
        console.error('Error deleting participant data:', deleteError);
      },
    );
    setTimeout(() => {
      this.router.routeReuseStrategy.shouldReuseRoute = () => false;
      this.router.onSameUrlNavigation = 'reload';
      this.router.navigate([this.router.url]);

    }, 1000)
  });
  }
}

