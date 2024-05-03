import { RouterModule, Routes } from '@angular/router';
import { BranchComponent } from './branch/branch.component';
import { NgModule } from '@angular/core';
import { AppComponent, TeamPageComponent } from './app.component';


export const routes: Routes = [
  { path: '', component: AppComponent},
  { path: 'branch/:id', component: BranchComponent },
  { path: 'team/:teamName', component: TeamPageComponent }

];

  @NgModule({
    imports: [RouterModule.forRoot(routes),
    ],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }



