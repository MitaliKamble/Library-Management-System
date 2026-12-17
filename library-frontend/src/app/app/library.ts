import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Library {
  private apiUrl = 'https://library-management-system-br00.onrender.com/api';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`);
  }

  getBooks(search: string = ''): Observable<any> {
    const params = new HttpParams().set('search', search);
    return this.http.get(`${this.apiUrl}/books`, { params });
  }

  getMyLoans(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/loans/my`, {
      headers: this.getHeaders(userId)
    });
  }

  getAllLoans(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/loans`, {
      headers: this.getHeaders(userId)
    });
  }

  borrowBook(userId: string, bookId: string): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/loans`,
      { bookId },
      { headers: this.getHeaders(userId) }
    );
  }

  returnBook(userId: string, loanId: string): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}/loans/${loanId}/return`,
      {},
      { headers: this.getHeaders(userId) }
    );
  }

  private getHeaders(userId: string): HttpHeaders {
    return new HttpHeaders({
      'X-User-Id': userId
    });
  }
}