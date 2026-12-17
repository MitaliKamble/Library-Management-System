import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Library } from './app/library';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  users: any[] = [];
  books: any[] = [];
  loans: any[] = [];

  selectedUserId = '';
  searchText = '';
  message = '';
  errorMessage = '';
  loading = false;

  constructor(private libraryService: Library) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadBooks();
  }

  get selectedUser(): any {
    return this.users.find(
      user => user._id === this.selectedUserId
    );
  }

  get isLibrarian(): boolean {
    return this.selectedUser?.role === 'librarian';
  }

  loadUsers(): void {
    this.libraryService.getUsers().subscribe({
      next: (response) => {
        this.users = response.users || [];

        if (this.users.length > 0) {
          this.selectedUserId = this.users[0]._id;
          this.loadLoans();
        }
      },
      error: (error) => this.showError(error)
    });
  }

  loadBooks(): void {
    this.libraryService.getBooks(this.searchText).subscribe({
      next: (response) => {
        this.books = response.books || [];
      },
      error: (error) => this.showError(error)
    });
  }

  onSearch(): void {
    this.loadBooks();
  }

  onUserChange(): void {
    this.message = '';
    this.errorMessage = '';
    this.loadLoans();
  }

  loadLoans(): void {
    if (!this.selectedUserId) return;

    this.loading = true;

    const request = this.isLibrarian
      ? this.libraryService.getAllLoans(this.selectedUserId)
      : this.libraryService.getMyLoans(this.selectedUserId);

    request.subscribe({
      next: (response) => {
        this.loans = response.loans || [];
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.showError(error);
      }
    });
  }

  borrowBook(bookId: string): void {
    if (!this.selectedUserId || this.isLibrarian) return;

    this.message = '';
    this.errorMessage = '';

    this.libraryService.borrowBook(
      this.selectedUserId,
      bookId
    ).subscribe({
      next: (response) => {
        this.message = response.message;
        this.loadBooks();
        this.loadLoans();
      },
      error: (error) => this.showError(error)
    });
  }

  returnBook(loanId: string): void {
    this.message = '';
    this.errorMessage = '';

    this.libraryService.returnBook(
      this.selectedUserId,
      loanId
    ).subscribe({
      next: (response) => {
        this.message = response.message;
        this.loadBooks();
        this.loadLoans();
      },
      error: (error) => this.showError(error)
    });
  }

  private showError(error: any): void {
    this.errorMessage =
      error.error?.message || 'Something went wrong. Please try again.';
  }
}