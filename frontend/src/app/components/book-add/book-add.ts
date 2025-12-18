import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BookService } from '../../services/book';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-add.html',
  styleUrl: './book-add.css'
})
export class BookAddComponent {
  book: Book = {
    id: 0,
    title: '',
    author: '',
    isbn: '',
    description: '',
    price: 0
  };

  constructor(private bookService: BookService, private router: Router) { }

  saveBook() {
    this.bookService.saveBook(this.book).subscribe(() => {
      this.router.navigate(['/books']);
    });
  }
}
