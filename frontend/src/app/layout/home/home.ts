import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models';
import { ProductService } from '../../core/services/product.service';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productService = inject(ProductService);

  newArrivals = signal<Product[]>([]);
  bestSellers = signal<Product[]>([]);

  constructor() {                                  
    this.productService.getAll({ section: 'new' }).subscribe(res => this.newArrivals.set(res.data));
    this.productService.getAll({ section: 'best' }).subscribe(res => this.bestSellers.set(res.data));
  }
}
