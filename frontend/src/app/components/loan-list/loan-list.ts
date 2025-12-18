import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LoanService } from '../../services/loan';
import { Emprunt } from '../../models/emprunt';

@Component({
  selector: 'app-loan-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './loan-list.html',
  styleUrl: './loan-list.css'
})
export class LoanListComponent implements OnInit {
  loans: Emprunt[] = [];

  constructor(private loanService: LoanService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadLoans();
  }

  loadLoans() {
    this.loanService.getLoans().subscribe({
      next: (data) => {
        this.loans = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  deleteLoan(id: number) {
    if (confirm('Are you sure?')) {
      this.loanService.deleteLoan(id).subscribe(() => {
        this.loadLoans();
      });
    }
  }
}
