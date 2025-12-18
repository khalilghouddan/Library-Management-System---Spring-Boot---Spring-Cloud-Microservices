import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LoanService } from '../../services/loan';
import { Emprunt } from '../../models/emprunt';

@Component({
  selector: 'app-loan-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './loan-add.html',
  styleUrl: './loan-add.css'
})
export class LoanAddComponent {
  loan: Emprunt = {
    id: 0,
    dateEmprunt: new Date().toISOString().split('T')[0],
    dateRetourPrevu: '',
    bookId: 0,
    clientId: 0
  };

  constructor(private loanService: LoanService, private router: Router) { }

  saveLoan() {
    this.loanService.saveLoan(this.loan).subscribe(() => {
      this.router.navigate(['/loans']);
    });
  }
}
