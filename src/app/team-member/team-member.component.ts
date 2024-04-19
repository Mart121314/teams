import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Input } from '@angular/core';
import { TeamPageComponent } from './team-page.components';


@Component({
  selector: 'app-team-member',
  standalone: true,
  imports: [
    CommonModule, 
    TeamPageComponent
  ],
  templateUrl: './team-member.component.html',
  styleUrl: './team-member.component.css'
})
export class TeamMemberComponent {
  @Input() name?: string;
  @Input() title?: string;
  @Input() photoUrl?: string;
  @Input() bio?: string;
branches: any;
}