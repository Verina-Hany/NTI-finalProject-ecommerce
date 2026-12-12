import { Component, computed, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Dashboard as DashboardData, SalesReport } from '../../core/models';
import { AdminService } from '../../core/services/admin.service';

const day = (daysAgo: number) => {                         
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().slice(0, 10);
};

@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule, RouterLink, DecimalPipe],
  templateUrl: './admin-dashboard.html',
})
export class AdminDashboard {
  private admin = inject(AdminService);

  data = signal<DashboardData | null>(null);
  report = signal<SalesReport | null>(null);
  error = signal('');

  from = day(30);
  to = day(0);

 
  maxDay = computed(() => Math.max(1, ...(this.report()?.current.byDay.map(d => d.total) ?? [0])));

  constructor() {
    this.admin.dashboard().subscribe(res => this.data.set(res.data));
    this.loadReport();
  }

  loadReport() {
    this.error.set('');
    this.admin.sales(this.from, this.to).subscribe({
      next: res => this.report.set(res.data),
      error: err => this.error.set(err.error?.error || 'Could not load the report')
    });
  }
}
