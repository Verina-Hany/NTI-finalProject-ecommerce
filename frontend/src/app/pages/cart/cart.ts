import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartLine } from '../../core/models';
import { CartService } from '../../core/services/cart.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cart = inject(CartService);
  error = signal('');

  constructor() {
    this.cart.load();                  
  }

  imageUrl(line: CartLine) {
    return line.imgURL ? environment.baseUrl + '/' + line.imgURL : '';
  }

  change(line: CartLine, qty: number) {
    this.error.set('');
    this.cart.setQty(line, qty).subscribe({
      error: err => this.error.set(err.error?.error || 'Could not change the quantity')
    });
  }

  remove(line: CartLine) {
    this.cart.remove(line).subscribe();
  }
}
