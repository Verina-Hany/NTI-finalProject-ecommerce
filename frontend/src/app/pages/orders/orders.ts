import { Component, inject, signal } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Order } from '../../core/models';
import { statusClass } from '../../core/status';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-orders',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  private orderService = inject(OrderService);
  statusClass = statusClass;

  orders = signal<Order[]>([]);
  loading = signal(true);
  error = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.orderService.myOrders().subscribe(res => {
      this.orders.set(res.data);
      this.loading.set(false);
    });
  }

  canCancel(order: Order) {
    return order.status === 'Pending' || order.status === 'Preparing';
  }

  cancel(order: Order) {
    if (!confirm('Cancel this order?')) return;
    this.error.set('');
    this.orderService.cancel(order._id).subscribe({
      next: () => this.load(),
      error: err => this.error.set(err.error?.error || 'Could not cancel the order')
    });
  }
}
