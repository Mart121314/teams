// branch.service.ts
import { Injectable } from '@angular/core';
export interface Branches {
  id: any;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class BranchService {
  branches = [
    { id: 1, name: 'Digitale-leveranser' },
    { id: 2, name: 'Infrastruktur og Identitet' },
    { id: 3, name: 'AI '},
    { id: 4, name: 'DevEx'},
    { id: 5, name: 'Team Digital Hverdag'},
    { id: 6, name: 'Digital Strategi og Virksomhetsarkitektur'},
    { id: 7, name: 'Entelios Techteam'},
    { id: 8, name: 'FF DataOps'},
    { id: 9, name: 'RBC i FF'},
    { id: 10, name: 'Team infrastruktur og drift'},
    { id: 11, name: 'Team Frontend'},
    { id: 12, name: 'SOC'},
    { id: 13, name: 'Å Insite Dataplatform'},
    { id: 14, name: 'Å strøm kundeflate'},
  ];
 getBranches(){
  return this.branches;
 }

 getBranchById(id: number){
  return this.branches.find(branch => branch.id === id);
 }
}
