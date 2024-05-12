import { RouterModule, Routes } from '@angular/router';
import { BranchComponent } from './branch/branch.component';
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component'
import { TeamPageComponent } from './team-member/team-member.component';
import { MemberDetailsComponent } from './member-details/member-details.component';
import { HomeComponent } from './home/home.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'team/:id', component: TeamPageComponent },
  { path: 'branch/:id', component: BranchComponent },
  { path: 'team/:teamId/member/:memberName', component: MemberDetailsComponent },
  { path: '**', redirectTo: '/', pathMatch: 'full' } // fallback route
];

  @NgModule({
    imports: [RouterModule.forRoot(routes),
    ],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }



