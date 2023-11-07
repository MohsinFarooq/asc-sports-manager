import { Component, OnInit } from '@angular/core';
import { TeamsService } from './teams.service';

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

  constructor(private teamsService: TeamsService) {}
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
}
