
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { TeamService } from './team.service';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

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

  teams: any;
  members: {teamid: string}[] | undefined;
  teamid: any[] | undefined;
  constructor(
    private route: ActivatedRoute,
    private teamService: TeamService
  ) { }

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id');
    this.teams = this.teamService.getTeams();
    const team = this.teams.find((team: any) => team.id === id);
    this.members = team ? this.teamService.getMembersByTeamId(team.id) : [];
  }

}
