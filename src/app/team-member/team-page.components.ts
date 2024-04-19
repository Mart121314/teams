import { Component } from '@angular/core';
import { NgFor } from '@angular/common';


@Component({
    selector: 'app-team-page',
    standalone: true,
    imports: [NgFor],
    templateUrl: 'team-member.component.html',
    styleUrl: './team-member.component.css'
  
})
export class TeamPageComponent {
    branches = [
      { 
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
        name: 'Branch 2', 
        members: [
          { name: 'Charlie',
            title: 'Manager', 
            photoUrl: '...',
            bio: '...'},
          { name: 'David',
            title: 'Assistant Manager',
            photoUrl: '...',
            bio: '...'}
        ]
      },
      { 
        name: 'Branch 3', 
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
  }