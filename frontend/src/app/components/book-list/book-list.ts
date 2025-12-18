import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookListComponent implements OnInit {
  books: Book[] = [];

  constructor(private bookService: BookService, private cd: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe({
      next: (data) => {
        this.books = data;
        console.log('Books loaded:', data);
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error loading books:', err);
      }
    });
  }

  searchBooks(keyword: string) {
    if (!keyword.trim()) {
      this.loadBooks();
      return;
    }
    this.bookService.searchBooks(keyword).subscribe({
      next: (data) => {
        this.books = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  filterBooks(availableStr: string) {
    if (availableStr === '') {
      this.loadBooks();
      return;
    }
    const available = availableStr === 'true';
    this.bookService.filterBooks(available).subscribe({
      next: (data) => {
        this.books = data;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }

  deleteBook(id: number) {
    if (confirm('Are you sure?')) {
      this.bookService.deleteBook(id).subscribe(() => {
        this.loadBooks();
      });
    }
  }
}
