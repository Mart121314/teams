import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule, NgIf, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TeamMemberComponent } from './team-member/team-member.component';
import { TeamPageComponent } from './team-member/team-page.components';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    FormsModule,
    NgIf,
    NgFor,
    TeamMemberComponent,
    RouterModule,
    TeamPageComponent,
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
[x: string]: any;
  title = 'teams';
}

schemas: [CUSTOM_ELEMENTS_SCHEMA]

export { TeamPageComponent };
