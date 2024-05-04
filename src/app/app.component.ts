import { CUSTOM_ELEMENTS_SCHEMA, Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamPageComponent } from './team-member/team-member.component';
import { BranchService } from './branch/branch.service';
import { Router } from '@angular/router';
import { TeamService } from './team-member/team.service';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    FormsModule,
    NgIf,
    NgFor,
    RouterModule,
    TeamPageComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent implements OnInit {
branches: any[] | undefined;
  constructor(
  private router: Router,
  public branchService: BranchService,
  public teamService: TeamService

) {}
  
title = 'teams';
ngOnInit() {
  this.branches = this.branchService.getBranches();
}
}
