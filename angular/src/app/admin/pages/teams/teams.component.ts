import { Component, OnInit } from '@angular/core';
import { TeamsService } from './teams.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teams',
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.scss'],
})
export class TeamsComponent implements OnInit {
  searchValue = '';
  visible = false;
  cricketData: any[] = [];
  footballData: any[] = [];
  activeTab: string = 'cricket';

  constructor(private teamsService: TeamsService,private router:Router) {}
  ngOnInit() {
    this.teamsService.getTeams().subscribe((data) => {
      this.cricketData = data.filter(
        (item: { sports: string }) => item.sports === 'Cricket',
      );
      this.footballData = data.filter(
        (item: { sports: string }) => item.sports === 'Football',
      );
    });
  }
  setActiveTab(tabName: string) {
    this.activeTab = tabName;
  }
  deleteRow(fullname:string)
  {
    console.log(fullname);
    this.teamsService.deleteTeams(fullname).subscribe();
    setTimeout(() => {
      this.router.routeReuseStrategy.shouldReuseRoute = () => false;
      this.router.onSameUrlNavigation = 'reload';
      this.router.navigate([this.router.url]);

    }, 1000)
    this.displaySuccessAlert();
  }

  displaySuccessAlert() {

    const alertPlaceholder = document.getElementById('successAlert');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = [
      `<div class="alert alert-success alert-dismissible" role="alert">`,
      `   <div class="text-center"> You  have been successfully deleted  player from team. </div>`,
      '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
      '</div>',
    ].join('');

    alertPlaceholder?.append(wrapper);
  }
}
