import { RouterModule, Routes } from '@angular/router';
import { BranchComponent } from './branch/branch.component';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: 'branch/:branchId', component: BranchComponent},
];

  @NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
  })
  export class AppRoutingModule { }


