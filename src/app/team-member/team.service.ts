import { Injectable } from '@angular/core';
import {  ActivatedRoute } from '@angular/router';
import { BranchService } from '../branch/branch.service';

export interface Team {
  id: string;
  name: string;
  members: Member[];
}
export interface Member {
  name: string;
  title: string;
  photoUrl: string;
  bio: Bio;
  teamid?: string;
  id: string | number;
}
export interface Bio {
  column1: string;
  column2: string;

}



@Injectable({
  providedIn: 'root',

})


export class TeamService {

  selectedTeam!: Team | { id: string; name: string; teamid: string;};
  Team!: Team[] | [];
  members: { name: string; title: string; photoUrl: string; bio: string; teamid?: string; }[] = [];
  teamid: string | undefined;
  name: any;
  title: number | undefined;

  constructor(
    public route: ActivatedRoute,
    public branchService: BranchService,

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
            bio:{
              column1: 'Principal Engineer',
              column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

             },
          teamid: 'team1',
          id: 1},

          { name: 'Soffi Westin',
            title: 'Teammedlem',
            photoUrl: 'assets/Soffi_Westin_profileimg.jpg',
            bio:{
              column1: 'Principal Engineer',
              column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

             },
            teamid: 'team1',
            id: 2},

            { name: 'Asbjørn Rike',
            title: 'Teammedlem',
            photoUrl: 'assets/Asbjorn_Rike_profileimg.jpg',
            bio:{
              column1: 'Principal Engineer',
              column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

             },
            teamid: 'team1',
            id: 3},

            { name: 'Thor Sverre Gabrielsen',
            title: 'Teammedlem',
            photoUrl: '...',
            bio:{
              column1: 'Principal Engineer',
              column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

             },
            teamid: 'team1',
            id: 4},

            { name: 'Jakob Söderberg ',
            title: 'Teammedlem',
            photoUrl: 'assets/Jakob_Soderberge_profileimg.jpg',
            bio:{
              column1: 'Principal Engineer',
              column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

             },
            teamid: 'team1',
            id: 5},

            { name: 'Finn Sverre Lislevand',
            title: 'Teammedlem',
            photoUrl: 'assets/Finn_Sverre_profileimg.jpg',
            bio:{
              column1: 'Principal Engineer',
              column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

             },
          teamid: 'team1',
          id: 6},

          { name: 'Finn Sverre Lislevand',
          title: 'Teammedlem',
          photoUrl: 'assets/Finn_Sverre_profileimg.jpg',
          bio:{
            column1: 'Principal Engineer',
            column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

           },
        teamid: 'team1',
        id: 6},

        { name: 'Finn Sverre Lislevand',
        title: 'Teammedlem',
        photoUrl: 'assets/Finn_Sverre_profileimg.jpg',
        bio:{
          column1: 'Principal Engineer',
          column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

         },
      teamid: 'team1',
      id: 6},

      { name: 'Finn Sverre Lislevand',
      title: 'Teammedlem',
      photoUrl: 'assets/Finn_Sverre_profileimg.jpg',
      bio:{
        column1: 'Principal Engineer',
        column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

       },
    teamid: 'team1',
    id: 6},

    { name: 'Finn Sverre Lislevand',
    title: 'Teammedlem',
    photoUrl: 'assets/Finn_Sverre_profileimg.jpg',
    bio:{
      column1: 'Principal Engineer',
      column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

     },
  teamid: 'team1',
  id: 6},
            
        ]
       },  
        { 
          id: '2',
          name: 'Infrastruktur og Identitet', 
          members: [
            { name: 'Tor Magne Lindeberg, TIS',
              title: 'Team-eier', 
              photoUrl: 'assets/Tor_Magne_Lindeberg_profileimg.jpg',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              teamid: 'team2',
              id: 1},

            { name: 'Håkon Klausen',
              title: 'Teammedlem',
              photoUrl: 'assets/Haakon_Klausen_profileimg.jpg',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              teamid: 'team2',
              id: 2},

              { name: 'Kay Åge Lian',
              title: 'Teammedlem',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              photoUrl: 'assets/Kay_Aage_Lian_profileimg.jpg',
              teamid: 'team2',
              id: 3},

              { name: 'Lisabeth Rasmussen Solheim',
              title: 'Teammedlem',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              photoUrl: 'assets/Lisabeth_Rasmussen_Solheim_profileimg.jpg',
              teamid: 'team2',
              id: 4},

              { name: 'Jonny Hjortland ',
              title: 'Teammedlem',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              photoUrl: 'assets/Jonny_Hjortland_profileimg.jpg',
              teamid: 'team2',
              id: 5},

              { name: 'Trond Forgaard ',
              title: 'Teammedlem',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              photoUrl: 'assets/Trond_Forgaard_profileimg.jpg',
              teamid: 'team2',
              id: 6}
          ]
        },
        { 
          id: '3',
          name: 'AI', 
          members: [
            { name: 'Kristin',
              title: 'Team-eier', 
              photoUrl: '...',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              teamid: 'team3',
              id: 1},


            { name: 'Julie',
              title: 'Teammedlem',
              photoUrl: '...',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              teamid: 'team3',
              id: 2},
              
          ],
          
          
        },
        { 
          id: '4',
          name: 'DevEx', 
          members: [
            { name: 'Arne Marius Hallum ',
              title: 'Team-eier', 
              photoUrl: 'assets/Arne_Marius_Hallum_profileimg.jpg',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              teamid: 'team4',
              id: 1},

            { name: 'Sondre Bjellås',
              title: 'Teammedlem',
              photoUrl: 'assets/Sondre_Bjellaas_profileimg.jpg',
              bio:{
               column1: 'Principal Engineer',
               column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',

              }, 
              teamid: 'team4',
              id: 2},

              { name: 'Dag Efjestad',
              title: 'Teammedlem',
              bio:{
                column1: 'Principal Engineer',
                column2: 'Kvalifikasjoner og fagkunnskaper: Angular, .Net, Visual Studio, Typescript',
 
               },
              photoUrl: 'assets/Dag_Efjestad_profileimg.jpg',
              teamid: 'team4',
              id: 3},
 
          ]
      }
    ];


      getTeams() {
        return this.teams;
      }
    
      getTeam(name: string): Team | undefined {
        return this.teams.find(team => team && team.name === name);
      }
      getMembersByTeamId(teamId: string): Member[] {
        const team = this.teams.find(team => team && team.id === teamId);
        if (team) {
          return team.members.map(member => ({ ...member, id: member.id.toString() }));
        } else {
          return [];
        }
      }

      setSelectedTeam(team: Team): void {
        this.selectedTeam = team;
      }

      getMemberByName(teamName: string, memberName: string): Member | undefined {
        const team = this.getTeam(teamName);
        console.log(`Found team: ${JSON.stringify(team)}`); 
        console.log(`Looking for member: ${memberName}`)
        return team ? team.members.find(member => member && member.name === memberName) : undefined;
      }
    
      sortTeamsbyTitle() {
        this.teams.forEach(team => {
          team.members.sort((a, b) => {
            if (a.title === 'Team-Eier' && b.title === 'Teammedlem') {
              return -1;
            }
            if (a.title === 'Teammedlem' && b.title === 'Team-Eier') {
              return 1;
            }
            return 0;
          })
        })
      }
      getMemberByTitleId(title: string | number){
        for (let team of this.teams) {
            for (let member of team.members) {
                if (member.title === title) {
                  console.log(member.title)
                    return member;
                    
                }
            }
        }
        console.log(title)
        return null;
    }
    }