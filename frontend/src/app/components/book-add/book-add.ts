import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { BookService } from '../../services/book';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-add',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './book-add.html',
  styleUrl: './book-add.css'
})
export class BookAddComponent implements OnInit {
  book: Book = {
    id: 0,
    title: '',
    author: '',
    isbn: '',
    description: '',
    price: 0
  };
  isEditMode = false;

  constructor(
    private bookService: BookService,
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    if (id) {
      this.isEditMode = true;
      this.bookService.getBook(id).subscribe(data => {
        this.book = data;
        this.cd.detectChanges();
      });
    }
  }

  saveBook() {
    if (this.isEditMode) {
      this.bookService.updateBook(this.book.id, this.book).subscribe(() => {
        this.router.navigate(['/books']);
      });
    } else {
      this.bookService.saveBook(this.book).subscribe(() => {
        this.router.navigate(['/books']);
      });
    }
  }
}
