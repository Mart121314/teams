
import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { TeamService } from './team.service';
import { CommonModule, Location } from '@angular/common';
import { Team } from './team.service';
import { Bio } from './team.service';
import { Member } from './team.service'; 

@Component({
  selector: 'app-team-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
  ],
  templateUrl: './team-member.component.html',
  styleUrls: ['./team-member.component.css'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class TeamPageComponent implements OnInit {
  searchTerm: string = " ";
  filteredMembers: Member[] = [];
  name : string | undefined;
  team: any;
  teams: Team[] = [];
  members: Member[] = [];
  teamid: any[] | undefined;
  constructor(
   
    private route: ActivatedRoute,
    private teamService: TeamService,
    private router: Router,
    private location: Location,
    
  ) { 
    this.filteredMembers = this.members;
  }

  ngOnChanges(){
    this.filteredMembers = this.members.filter(member=>
      member.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      member.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    )
  }

 

  ngOnInit() {
    this.route.paramMap.subscribe((params =>{
    const id = params.get('id');
    if(id !== null){
    this.teams = this.teamService.getTeams();
    this.teamService.sortTeamsbyTitle()
    this.team = this.teams.find((team: any) => team.id === id);
    this.members = this.team ? this.team.members : [];
    console.log(this.members);
    }
    }));
  }
  goBack() {
    this.location.back();
  }
}
