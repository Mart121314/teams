import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamPageComponent } from './team-member/team-member.components';
import { BranchService } from './branch/branch.service';
import { Router } from '@angular/router';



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
    
   
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent {
constructor(
  private router: Router,
  public branchService: BranchService

) {}
  
[x: string]: any;
  title = 'teams';
}


export { TeamPageComponent };
