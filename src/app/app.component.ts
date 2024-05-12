import { CUSTOM_ELEMENTS_SCHEMA, Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterModule, ActivatedRoute } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamPageComponent } from './team-member/team-member.component';
import { BranchService } from './branch/branch.service';
import { Router } from '@angular/router';
import { TeamService } from './team-member/team.service';
import { Team } from './team-member/team.service';
import { Member } from './team-member/team.service';
import { Subscription } from 'rxjs';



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
  
  searchTerm: string = " ";
  branches: any[] | undefined;
  suggestions: string[] = [];
  originalTeams: any[] | [] = [];
  selectedMember: any;
  selectedTeam: any;
  team: Team[] = [];
  member: Member[] = [];
  private routeSub: Subscription = new Subscription();
  constructor(
    private router: Router,
    public branchService: BranchService,
    public teamService: TeamService,
    private route: ActivatedRoute
  ) {
    
  }
    
  title = 'teams';
ngOnInit(): void {
  this.route.params.subscribe(params => {
    this.selectedTeam = params['teamId'];
    this.selectedMember = params['memberName'];
  
  });
}
ngOnDestroy(){
  this.routeSub.unsubscribe();
}
updateComponent(teamId: string, memberName: string){
  this.router.navigate(['/team', teamId, 'member', memberName]);
}
onEnter(event: KeyboardEvent) {
  event.preventDefault(); // Prevent the default action

  console.log('teams:', this.teamService['teams']);
  this.suggestions = this.teamService['teams']
    .flatMap(team => team.members)
    .map(member => member.name)
    .filter(name => {
      const match = name.toLowerCase().trim().startsWith(this.searchTerm.toLowerCase().trim());
      console.log('checking name:', name, 'match:', match);
      return match;
    });
  console.log('suggestions:', this.suggestions);

  if (this.suggestions.length > 0) {
    this.selectedMember = this.suggestions[0];
    const foundTeam = this.teamService['teams'].find(team => team.members.some(member => member.name === this.selectedMember));
    if (foundTeam) {
      this.selectedTeam = foundTeam.id;
    } else {
      console.log('Team not found')
      this.selectedTeam = undefined;
    }
  } else {
    this.selectedTeam = undefined;
    this.selectedMember = undefined;
  }

  // Clear the search term
  this.searchTerm = '';
}



search($event: Event){
  console.log('search triggered');
  console.log('selectedTeam:', this.selectedTeam);
  console.log('selectedMember:', this.selectedMember);

  if(this.selectedTeam && this.selectedMember){
    console.log('navigating to team member');
    this.router.navigate(['/team', this.selectedTeam, 'member', this.selectedMember])
      .then(success => {
        console.log('Navigation success:', success);
        // Reset the selected team and member after navigation
        this.selectedTeam = undefined;
        this.selectedMember = undefined;
      })
      .catch(error => console.log('Navigation error:', error));
    $event.preventDefault();
  } else {
    // Handle the case when selectedTeam or selectedMember are undefined
    console.log('Invalid team or member');
    // Navigate to a default route or show an error message to the user
    // this.router.navigate(['/']);
  }
}


onSearchInput(event: Event): void {
  this.searchTerm = (event.target as HTMLInputElement).value.trim();
  this.updateSuggestions();

}

updateSuggestions(): void {
  const team = this.team.find(t => t.members.some(m => m.name === this.searchTerm));
  const member = team?.members.find(m => m.name === this.searchTerm);

  if (team || member) {
    // If the team and member were found, set the selected team and member.
    this.selectedTeam = team?.id;
    this.selectedMember = member?.name;
    this.router.navigate(['/Team', this.selectedTeam, 'member', this.selectedMember]);
  } else {
    // If the team or member were not found, clear the selected team and member.
    this.selectedTeam = undefined;
    this.selectedMember = undefined;
  }
  

  console.log('teams:', this.teamService['teams']);
  this.suggestions = this.teamService['teams']
  .flatMap((team: Team) => team.members)
  .map((member: Member) => member.name)
  .filter((name: any) => {
    const match = name.toLowerCase().trim().startsWith(this.searchTerm.toLowerCase().trim());
    return match;
  });

  if (this.suggestions.length > 0) {
    this.selectedMember = this.suggestions[0];
    if (this.teamService && this.teamService['teams']) {
      const foundTeam = this.teamService['teams'].find((team: Team) => team && team.members && team.members.some(member => member && member.name === this.selectedMember));
      if (foundTeam && foundTeam.id) {
        this.selectedTeam = foundTeam.id;
      } else {
        this.selectedTeam = undefined;
      }
    }
  } else {
    this.selectedTeam = undefined;
    this.selectedMember = undefined;
  }
}

onActivate(event: any) {
  console.log('Activating a new component:', event);
}

onDeactivate(event: any) {
  console.log('Deactivating a component:', event);
}

}
