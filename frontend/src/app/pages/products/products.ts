import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Category, Product } from '../../core/models';
import { CategoryService } from '../../core/services/category.service';
import { ProductService } from '../../core/services/product.service';
import { ProductCard } from '../../shared/product-card/product-card';

@Component({
  selector: 'app-products',
  imports: [RouterLink, ProductCard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private categoryService = inject(CategoryService);

  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  loading = signal(true);

  constructor() {
    this.categoryService.getAll().subscribe(res => this.categories.set(res.data));

    this.route.queryParamMap.subscribe(q => {
      this.loading.set(true);
      this.productService
        .getAll({ category: q.get('category') ?? '', sub: q.get('sub') ?? '' })
        .subscribe(res => {
          this.products.set(res.data);
          this.loading.set(false);
        });
    });
  }
}
