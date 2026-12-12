import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Order } from '../../core/models';
import { ORDER_STATUSES, statusClass } from '../../core/status';
import { AdminService } from '../../core/services/admin.service';

@Component({
  selector: 'app-admin-orders',
  imports: [FormsModule, DatePipe, DecimalPipe],
  templateUrl: './admin-orders.html',
})
export class AdminOrders {
  private admin = inject(AdminService);
  statuses = ORDER_STATUSES;
  statusClass = statusClass;

  orders = signal<Order[]>([]);
  filter = signal('');
  error = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.admin.orders(this.filter()).subscribe(res => this.orders.set(res.data));
  }

  onFilter(status: string) {
    this.filter.set(status);
    this.load();
  }

  setStatus(order: Order, status: string) {
    this.error.set('');
    this.admin.setOrderStatus(order._id, status).subscribe({
      next: () => this.load(),
      error: err => this.error.set(err.error?.error || 'Could not change the status')
    });
  }
}
