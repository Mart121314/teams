import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BranchService } from './branch.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-branch',
  standalone: true,
  templateUrl: './branch.component.html',
  imports: [ 
    RouterModule,
    NgIf,
    NgFor],
  styleUrls: ['./branch.component.css']
})
export class BranchComponent implements OnInit {
  branch: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private branchService: BranchService,
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const branchId = params['branchId'];
      this.branch = this.branchService.getBranch(branchId);
    });
  }

  onPicutreClick(branchId: string){
    this.router.navigate(['/branch', branchId]);
  }

  toggleWorkers(leader: any) {
    leader.showWorkers = !leader.showWorkers;
  }
}