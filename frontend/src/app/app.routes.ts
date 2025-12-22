import { Routes } from '@angular/router';
import { BookListComponent } from './components/book-list/book-list';
import { BookAddComponent } from './components/book-add/book-add';
import { ClientListComponent } from './components/client-list/client-list';
import { ClientAddComponent } from './components/client-add/client-add';
import { LoanListComponent } from './components/loan-list/loan-list';
import { LoanAddComponent } from './components/loan-add/loan-add';

import { DashboardComponent } from './components/dashboard/dashboard';

export const routes: Routes = [
    { path: '', component: DashboardComponent },
    { path: 'books', component: BookListComponent },
    { path: 'books/add', component: BookAddComponent },
    { path: 'books/edit/:id', component: BookAddComponent },
    { path: 'clients', component: ClientListComponent },
    { path: 'clients/add', component: ClientAddComponent },
    { path: 'clients/edit/:id', component: ClientAddComponent },
    { path: 'loans', component: LoanListComponent },
    { path: 'loans/add', component: LoanAddComponent },
    { path: 'loans/edit/:id', component: LoanAddComponent }
];
