import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Address } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, RouterLink, DecimalPipe],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  cart = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  addresses = signal<Address[]>([]);
  selectedId = signal('');
  newAddress = '';
  phone = '';
  error = signal('');
  placing = signal(false);

  constructor() {
    this.cart.load();
    this.orderService.getAddresses().subscribe(res => {
      this.addresses.set(res.data);
      const first = res.data.find(a => a.isDefault) || res.data[0];     
      if (first) this.selectedId.set(first._id);
    });
  }

  addAddress() {
    if (!this.newAddress.trim()) return;
    this.orderService.addAddress(this.newAddress.trim()).subscribe({
      next: res => {
        this.addresses.set(res.data);
        this.selectedId.set(res.data[res.data.length - 1]._id);         
        this.newAddress = '';
      },
      error: err => this.error.set(err.error?.error || 'Could not save the address')
    });
  }

  placeOrder() {
    this.error.set('');
    this.placing.set(true);
    this.orderService.placeOrder({ addressId: this.selectedId(), phone: this.phone.trim() || undefined }).subscribe({
      next: () => {
        this.cart.load();                                               
        this.router.navigate(['/orders']);
      },
      error: err => {
        this.error.set(err.error?.error || 'Could not place the order');
        this.placing.set(false);
        this.cart.load();
      }
    });
  }
}
