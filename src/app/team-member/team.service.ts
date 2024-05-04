import { Injectable } from '@angular/core';
import {  ActivatedRoute } from '@angular/router';
import { BranchService } from '../branch/branch.service';



@Injectable({
  providedIn: 'root',

})

export class TeamService {
  selectedTeam: any;
  Team: any;
  members: any[] | undefined;
  teamid: any[] | undefined;
  constructor(
    public route: ActivatedRoute,
    public branchService: BranchService    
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
            bio: '...',
          teamid: 1},

          { name: 'Soffi Westin',
            title: '...',
            photoUrl: '...',
            bio: '...',
          teamid: 1},

            { name: 'Asbjørn Rike',
            title: '...',
            photoUrl: '...',
            bio: '...',
          teamid: 1},

            { name: 'Thor Sverre Gabrielsen',
            title: '...',
            photoUrl: '...',
            bio: '...',
          teamid: 1},

            { name: 'Jakob Söderberg ',
            title: '...',
            photoUrl: '...',
            bio: '...',
          teamid: 1},
            { name: 'Finn Sverre Lislevand',
            title: '...',
            photoUrl: '...',
            bio: '...',
          teamid: 1},
            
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
            { name: 'Kristin',
              title: 'teamleder', 
              photoUrl: '...',
              bio: '...'},
            { name: 'Julie',
              title: 'Assistant Manager',
              photoUrl: '...',
              bio: '...'},
          ],
          
          
        },
        { 
          id: '4',
          name: 'DevEx', 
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
      }
    ];

      loadTeam() {
        const branchId = this.route.snapshot.paramMap.get('branchId');
        const branch = branchId ? this.branchService.getBranchById(Number(branchId)) : null;
        this.Team = this.getTeam(branchId?.toString() ?? ''); 
      }

      getTeams() {
        return this.teams;
      }
    
      getTeam(id: string) {
        return this.teams.find(team => team && team.id === id);
      }
      getMembersByTeamId(teamId: string) {
        if (this.members) {
          return this.members.filter(member => member && member.teamId === teamId);
        } else {
          return [];
        }
      }

      setSelectedTeam(team: Team) {
        this.selectedTeam = team;
      }
    }
    interface Team {
      id: string;
      name: string;
      teamid: string;
  
    }
   

