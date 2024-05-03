// team.service.ts
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Injectable, Component } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { BranchService } from '../branch/branch.service';

@Component({
  selector: 'app-team-member',
  standalone: true,
  imports: [
    CommonModule, 
    NgFor,
    NgIf,
    RouterModule,
   
  ],
  templateUrl: './team-member.component.html',
  styleUrl: './team-member.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})

@Injectable({
  providedIn: 'root',

})



export class TeamService {
  
  selectedTeam: any;
  Team: any;

  constructor(
    private route: ActivatedRoute,
    private branchService: BranchService    
  ) {
  
  }
      teams = [
        { 
        id: '1',
        name: 'Digitale leveranser', 
        members: [
          { name: 'Arne Marius Hallum',
            title: 'Team-eier', 
            photoUrl: 'assets/stockphoto.jpg',
            bio: '...'},
          { name: 'Soffi Westin',
            title: '...',
            photoUrl: '...',
            bio: '...'},
            { name: 'Asbjørn Rike',
            title: '...',
            photoUrl: '...',
            bio: '...'},
            { name: 'Thor Sverre Gabrielsen',
            title: '...',
            photoUrl: '...',
            bio: '...'},
            { name: 'Jakob Söderberg ',
            title: '...',
            photoUrl: '...',
            bio: '...'},
            { name: 'Finn Sverre Lislevand',
            title: '...',
            photoUrl: '...',
            bio: '...'},
            
        ]
       },  
        { 
          id: '2',
          name: 'Infrastruktur og Identitet', 
          members: [
            { name: 'Tor Magne Lindeberg, TIS',
              title: 'Leder', 
              photoUrl: '...',
              bio: '...'},
            { name: 'Håkon Klausen',
              title: 'Teamleder',
              photoUrl: '...',
              bio: '...'},
              { name: 'Kay-Åge Lian',
              title: 'Nettverk og Sikkerhet, MacOS',
              bio: '...',
              photoUrl: '...'},
              { name: 'Lisabeth Rasmussen Solheim',
              title: 'Identitet',
              bio: '...',
              photoUrl: '...'},
              { name: 'Jonny Hjortland ',
              title: 'Arkitektur og Sikkerhet',
              bio: '...',
              photoUrl: '...'},
              { name: 'Trond Forgaard ',
              title: 'Nettverksarkitekt sikkerhet og automasjon',

              }
          ]
        },
        { 
          id: '3',
          name: 'AI', 
          members: [
            { name: 'Eve',
              title: 'Manager', 
              photoUrl: '...',
              bio: '...'},
            { name: 'Frank',
              title: 'Assistant Manager',
              photoUrl: '...',
              bio: '...'}
          ]
        },
       
      ];

      loadTeam() {
        const branchId = this.route.snapshot.paramMap.get('branchId');
        const branch = branchId ? this.branchService.getBranchById(Number(branchId)) : null;
        this.Team = this.getTeam(branchId?.toString() ?? ''); 
      }

      getTeams() {
        return this.teams;
      }
    
      getTeam(branchId: string) {
        return this.teams.find((team) => team.id === branchId);
      }
    
      setSelectedTeam(team: Team) {
        this.selectedTeam = team;
      }
    }
      interface Team {
        id: string;
        name: string;
        members: any[];
        title: string;
        photoUrl: string;
        bio: string;
      
      }
   

