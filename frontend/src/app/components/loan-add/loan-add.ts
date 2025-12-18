import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { LoanService } from '../../services/loan';
import { BookService } from '../../services/book';
import { ClientService } from '../../services/client';
import { Emprunt } from '../../models/emprunt';
import { Book } from '../../models/book';
import { Client } from '../../models/client';

@Component({
  selector: 'app-loan-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './loan-add.html',
  styleUrl: './loan-add.css'
})
export class LoanAddComponent implements OnInit {
  loan: Emprunt = {
    id: 0,
    clientId: 0,
    bookId: 0,
    dateEmprunt: '',
    dateRetourPrevu: ''
  };
  isEditMode = false;

  // Search States
  clients: Client[] = [];
  books: Book[] = [];
  clientSearchTerm = '';
  bookSearchTerm = '';
  selectedClient: Client | null = null;
  selectedBook: Book | null = null;

  constructor(
    private loanService: LoanService,
    private bookService: BookService,
    private clientService: ClientService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.loanService.getLoan(id).subscribe(data => {
        this.loan = data;
        // Fetch details for display if needed, though APIs update by ID
        // Ideally we would fetch the specific Client/Book to show their names
        this.loadSelectedDetails();
        this.cd.detectChanges();
      });
    }
  }

  loadSelectedDetails() {
    if (this.loan.clientId) {
      this.clientService.getClient(this.loan.clientId).subscribe(c => this.selectedClient = c);
    }
    if (this.loan.bookId) {
      this.bookService.getBook(this.loan.bookId).subscribe(b => this.selectedBook = b);
    }
  }

  searchClients() {
    if (!this.clientSearchTerm.trim()) return;
    this.clientService.searchClients(this.clientSearchTerm).subscribe(data => {
      this.clients = data;
      this.cd.detectChanges();
    });
  }

  searchBooks() {
    if (!this.bookSearchTerm.trim()) return;
    this.bookService.searchBooks(this.bookSearchTerm).subscribe(data => {
      this.books = data;
      this.cd.detectChanges();
    });
  }

  selectClient(client: Client) {
    this.selectedClient = client;
    this.loan.clientId = client.id;
    this.clients = []; // clear search results
    this.clientSearchTerm = '';
  }

  selectBook(book: Book) {
    this.selectedBook = book;
    this.loan.bookId = book.id;
    this.books = []; // clear search results
    this.bookSearchTerm = '';
  }

  saveLoan() {
    if (this.isEditMode) {
      this.loanService.updateLoan(this.loan.id, this.loan).subscribe(() => {
        this.router.navigate(['/loans']);
      });
    } else {
      this.loanService.saveLoan(this.loan).subscribe(() => {
        this.router.navigate(['/loans']);
      });
    }
  }
}
