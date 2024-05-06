import { Injectable } from '@angular/core';
import {  ActivatedRoute } from '@angular/router';
import { BranchService } from '../branch/branch.service';

 export interface Team {
  id: string;
  name: string;
  members: {
    name: string;
    title: string;
    photoUrl: string;
    bio: string;
    teamid?: string;
  }[];
}
export interface Member {
  name: string;
  title: string;
  photoUrl: string;
  bio: string;
  teamid?: string;
}


@Injectable({
  providedIn: 'root',

})


export class TeamService {
  getTeamById(id: number): any {
    throw new Error('Method not implemented.');
  }
  selectedTeam!: Team | { id: string; name: string; teamid: string;};
  Team!: Team[] | [];
  members: { name: string; teamid: string; } | undefined
  teamid: string | undefined;
  name: any;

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
            photoUrl: 'assets/Arne_Marius_Hallum_profileimg.jpg',
            bio: '...',
          teamid: 'team1'},

          { name: 'Soffi Westin',
            title: 'Teammedlem',
            photoUrl: 'assets/Soffi_Westin_profileimg.jpg',
            bio: '...',
          teamid: 'team1'},

            { name: 'Asbjørn Rike',
            title: 'Teammedlem',
            photoUrl: 'assets/Asbjorn_Rike_profileimg.jpg',
            bio: '...',
          teamid: 'team1'},

            { name: 'Thor Sverre Gabrielsen',
            title: 'Teammedlem',
            photoUrl: '...',
            bio: '...',
          teamid: 'team1'},

            { name: 'Jakob Söderberg ',
            title: 'Teammedlem',
            photoUrl: 'assets/Jakob_Soderberge_profileimg.jpg',
            bio: '...',
          teamid: 'team1'},

            { name: 'Finn Sverre Lislevand',
            title: 'Teammedlem',
            photoUrl: 'assets/Finn_Sverre_profileimg.jpg',
            bio: '...',
          teamid: 'team1'},
            
        ]
       },  
        { 
          id: '2',
          name: 'Infrastruktur og Identitet', 
          members: [
            { name: 'Tor Magne Lindeberg, TIS',
              title: 'Leder', 
              photoUrl: 'assets/Tor_Magne_Lindeberg_profileimg.jpg',
              bio: '...',
              teamid: 'team2'},

            { name: 'Håkon Klausen',
              title: 'Teammedlem',
              photoUrl: 'assets/Haakon_Klausen_profileimg.jpg',
              bio: '...',
              teamid: 'team2'},

              { name: 'Kay Åge Lian',
              title: 'Nettverk og Sikkerhet, MacOS',
              bio: '...',
              photoUrl: 'assets/Kay_Aage_Lian_profileimg.jpg',
              teamid: 'team2'},

              { name: 'Lisabeth Rasmussen Solheim',
              title: 'Identitet',
              bio: '...',
              photoUrl: 'assets/Lisabeth_Rasmussen_Solheim_profileimg.jpg',
              teamid: 'team2'},

              { name: 'Jonny Hjortland ',
              title: 'Arkitektur og Sikkerhet',
              bio: '...',
              photoUrl: 'assets/Jonny_Hjortland_profileimg.jpg',
              teamid: 'team2'},

              { name: 'Trond Forgaard ',
              title: 'Nettverksarkitekt sikkerhet og automasjon',
              bio: '...',
              photoUrl: 'assets/Trond_Forgaard_profileimg.jpg',
              teamid: 'team2'}
          ]
        },
        { 
          id: '3',
          name: 'AI', 
          members: [
            { name: 'Kristin',
              title: 'teamleder', 
              photoUrl: '...',
              bio: '...',
              teamid: 'team3'},
            { name: 'Julie',
              title: 'Assistant Manager',
              photoUrl: '...',
              bio: '...',
              teamid: 'team3'
              },
          ],
          
          
        },
        { 
          id: '4',
          name: 'DevEx', 
          members: [
            { name: 'Arne Marius Hallum ',
              title: 'Leder', 
              photoUrl: 'assets/Arne_Marius_Hallum_profileimg.jpg',
              bio: '...',
              teamid: 'team4'},

            { name: 'Sondre Bjellås',
              title: 'Teammedlem',
              photoUrl: 'assets/Sondre_Bjellaas_profileimg.jpg',
              bio: '...',
              teamid: 'team4'},

              { name: 'Dag Efjestad',
              title: 'Teammedlem',
              bio: '...',
              photoUrl: 'assets/Dag_Efjestad_profileimg.jpg',
              teamid: 'team4'},

 
          ]
      }
    ];


      getTeams() {
        return this.teams;
      }
    
      getTeam(id: string): Team | undefined {
        return this.teams.find(team => team && team.id === id);
      }
      getMembersByTeamId(teamId: string): Member[] {
        const team = this.teams.find(team => team && team.id === teamId);
        return team ? team.members : [];
      }

      setSelectedTeam(team: Team): void {
        this.selectedTeam = team;
      }
    }
