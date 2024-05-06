import { RouterModule, Routes } from '@angular/router';
import { BranchComponent } from './branch/branch.component';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component'
import { TeamPageComponent } from './team-member/team-member.component';


export const routes: Routes = [
  {path: ' ', component: AppComponent},
  { path: 'team/:id', component: TeamPageComponent },
  { path: 'branch/:id', component: BranchComponent },
  { path: '', redirectTo: 'team/1', pathMatch: 'full' }
  
];

  @NgModule({
    imports: [RouterModule.forRoot(routes),
    ],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }



