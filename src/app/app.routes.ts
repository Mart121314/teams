import { RouterModule, Routes } from '@angular/router';
import { BranchComponent } from './branch/branch.component';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component'
import { TeamPageComponent } from './team-member/team-member.component';


export const routes: Routes = [
  { path: 'branch/:id', component: BranchComponent },
  { path: 'team/:teamName', component: TeamPageComponent },
  
];

  @NgModule({
    imports: [RouterModule.forRoot(routes),
    ],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }



