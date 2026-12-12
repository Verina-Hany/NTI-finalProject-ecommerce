import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Category } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { CategoryService } from '../../core/services/category.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  auth = inject(AuthService);
  cart = inject(CartService);
  private router = inject(Router);
  categories = signal<Category[]>([]);

  constructor() {
    inject(CategoryService).getAll().subscribe({
      next: res => this.categories.set(res.data),
      error: () => {}                                 
    });
    this.cart.load();                                 
  }

  logout() {
    this.auth.logout();
    this.cart.load();                                  
    this.router.navigate(['/home']);
  }
}
