import { CUSTOM_ELEMENTS_SCHEMA, Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  
  showSuggestions: boolean = true;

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
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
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
  this.suggestions = [];
}


search($event: Event){
  event?.preventDefault();
  if(this.selectedTeam || this.selectedMember){
    this.router.navigate(['/team', this.selectedTeam, 'member', this.selectedMember])
      .then(success => {
        this.searchTerm = '';
        this.selectedTeam = false;
        this.selectedMember = false;
        location.reload();
      })
      .catch(error => console.log('Navigation error:', error));
   
  } else {

    console.log('Invalid team or member');

  }
}


onSearchInput(event: Event): void {
  this.searchTerm = (event.target as HTMLInputElement).value.trim();
  this.updateSuggestions();
  this.cdr.detectChanges();
}

updateSuggestions(): void {
  this.selectedTeam = undefined;
  this.selectedMember = undefined;
  this.suggestions = this.teamService['teams']

    .flatMap((team: Team) => team.members)
    .map((member: Member) => member.name)
    .filter((name: string) => {
      if(!this.searchTerm){
        return true;
      }

      const match = name.toLowerCase().trim().startsWith(this.searchTerm.toLowerCase().trim());
      return match;
    });

  if (this.suggestions.length > 0) {
    this.selectedMember = this.suggestions[0];
    const foundTeam = this.teamService['teams'].find((team: Team) => team && team.members && team.members.some(member => member && member.name === this.selectedMember));
    if (foundTeam && foundTeam.id) {
      this.selectedTeam = foundTeam.id;
    }
  }
}

onEnter(event: KeyboardEvent) {
  event.preventDefault(); 
  this.updateSuggestions();
  this.searchTerm = '';

}

selectSuggestion(suggestion: any){
  this.searchTerm = suggestion;
  this.updateSuggestions();
  this.showSuggestions = false;
  const foundTeam = this.teamService['teams'].find((team: Team) => team && team.members && team.members.some(member => member && member.name === suggestion));
  if (foundTeam && foundTeam.id) {
    this.router.navigate(['/team', foundTeam.id, 'member', suggestion]); // Navigate to the new URL
  }
  console.log(suggestion)
}

onActivate(event: any) {
  console.log('Activating a new component:', event);
}

onDeactivate(event: any) {
  console.log('Deactivating a component:', event);
}

}
