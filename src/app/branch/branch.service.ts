// branch.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BranchService {
  branches = [
    // Your branches array...
  ];

  getBranch(id: number) {
    return this.branches[id - 1];
  }
}