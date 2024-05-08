import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BranchService } from './branch.service';
import { NgIf, NgFor } from '@angular/common';
import { TeamService } from '../team-member/team.service';
import { TeamPageComponent } from '../team-member/team-member.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-branch',
  standalone: true,
  templateUrl: './branch.component.html',
  imports: [ 
    RouterModule,
    NgIf,
    NgFor,
    TeamPageComponent,
    ],
  styleUrls: ['./branch.component.css']
})
export class BranchComponent implements OnInit {
  branch: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private branchService: BranchService,
    private teamService: TeamService,
    private location: Location
    
  ) {}

  ngOnInit() {
    this.route.params.subscribe(_params => {
      const id = this.route.snapshot.paramMap.get('id');
      this.branch = this.branchService.getBranchById(id as any) ;
    });
  }

  onPicutreClick(branchId: string){
    this.router.navigate(['/team', branchId]);
  }
  onTeamClick(team: any) {
    this.teamService.setSelectedTeam(team);
    this.router.navigate(['/team', team.name]);
  }

  toggleWorkers(leader: any) {
    leader.showWorkers = !leader.showWorkers;
  }
  ngOnDestroy(){
    this.branch = null;
  }
  goBack() {
    this.location.back();
  }
}