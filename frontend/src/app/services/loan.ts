import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Emprunt } from '../models/emprunt';

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  private apiUrl = 'http://localhost:8080/gestion-emprinte-service/api/emprunts';

  constructor(private http: HttpClient) { }

  getLoans(): Observable<Emprunt[]> {
    return this.http.get<Emprunt[]>(this.apiUrl);
  }

  getLoan(id: number): Observable<Emprunt> {
    return this.http.get<Emprunt>(`${this.apiUrl}/${id}`);
  }

  saveLoan(loan: Emprunt): Observable<Emprunt> {
    return this.http.post<Emprunt>(this.apiUrl, loan);
  }

  deleteLoan(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  searchLoans(clientId: number): Observable<Emprunt[]> {
    return this.http.get<Emprunt[]>(`${this.apiUrl}/search?clientId=${clientId}`);
  }

  filterLoans(status: string): Observable<Emprunt[]> {
    return this.http.get<Emprunt[]>(`${this.apiUrl}/filter?status=${status}`);
  }

  updateLoan(id: number, loan: Emprunt): Observable<Emprunt> {
    return this.http.put<Emprunt>(`${this.apiUrl}/${id}`, loan);
  }
}
