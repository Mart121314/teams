import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { TeamService} from '../team-member/team.service';
import { CommonModule } from '@angular/common';
import { TeamPageComponent } from '../team-member/team-member.component';
import { Location } from '@angular/common';
import { Bio } from '../team-member/team.service';


@Component({
  selector: 'app-member-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    TeamPageComponent
  ],
  templateUrl: './member-details.component.html',
  styleUrl: './member-details.component.css'
})
export class MemberDetailsComponent implements OnInit {

  name : string | undefined;
  team: any;
  bio: { column1: string; column2: string; } | undefined;
  member?: { name: string; title: string; photoUrl: string; bio: Bio; teamid?: string; } | null;
  teamid: any[] | undefined;


  constructor(
    private route: ActivatedRoute,
    private teamService: TeamService,
    private router: Router,
    private location: Location
  ) { }

  ngOnInit() {
    const teamId = this.route.snapshot.paramMap.get('teamId');
    const memberName = this.route.snapshot.paramMap.get('memberName');
    if (teamId !== null && memberName !== null) {
      const members = this.teamService.getMembersByTeamId(teamId);
      this.member = members.find(member => member.name.trim() === memberName.trim());
      if (!this.member) {
        console.error(`No member found with name ${memberName}`);
        this.router.navigate(['/']); // navigate to a fallback route
      }
    } else {
      console.error('No teamId or memberName parameter found in route');
      this.router.navigate(['/']); // navigate to a fallback route
    }
  }
  goBack() {
    this.location.back();
  }
}