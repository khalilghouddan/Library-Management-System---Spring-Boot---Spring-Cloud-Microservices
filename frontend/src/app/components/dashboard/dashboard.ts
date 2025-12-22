import { Component, OnInit, ElementRef, ViewChild, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book';
import { ClientService } from '../../services/client';
import { LoanService } from '../../services/loan';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit, AfterViewInit {
    @ViewChild('loanChart') loanChartRef!: ElementRef;

    totalBooks: number = 0;
    totalClients: number = 0;
    activeLoans: number = 0;

    chart: any;
    loading: boolean = true;

    constructor(
        private bookService: BookService,
        private clientService: ClientService,
        private loanService: LoanService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit() {
        this.loadStats();
    }

    ngAfterViewInit() {
        // Chart will be initialized after data loads
    }

    loadStats() {
        this.loading = true;

        // Fetch Books
        this.bookService.getBooks().subscribe(books => {
            this.totalBooks = books.length;
            this.cdr.detectChanges(); // Force update
        });

        // Fetch Clients
        this.clientService.getClients().subscribe(clients => {
            this.totalClients = clients.length;
            this.cdr.detectChanges(); // Force update
        });

        // Fetch Loans and Setup Chart
        this.loanService.getLoans().subscribe(loans => {
            this.activeLoans = loans.filter(l => !l.dateRetourEffective).length;
            this.initChart(loans);
            this.loading = false;
            this.cdr.detectChanges(); // Force update
        });
    }

    initChart(loans: any[]) {
        if (!this.loanChartRef) return;

        // Aggregate loans by date
        const loanCounts: { [date: string]: number } = {};
        loans.forEach(loan => {
            const date = loan.dateEmprunt; // Assuming YYYY-MM-DD
            loanCounts[date] = (loanCounts[date] || 0) + 1;
        });

        const sortedDates = Object.keys(loanCounts).sort();
        const dataPoints = sortedDates.map(date => loanCounts[date]);

        const ctx = this.loanChartRef.nativeElement.getContext('2d');

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: sortedDates,
                datasets: [{
                    label: 'Loans per Day',
                    data: dataPoints,
                    borderColor: '#8b5cf6', // Violet-500
                    backgroundColor: 'rgba(139, 92, 246, 0.2)',
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#7c3aed',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1,
                            precision: 0
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
}
