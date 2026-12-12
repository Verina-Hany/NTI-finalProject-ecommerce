import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product, Testimonial } from '../../core/models';
import { stars } from '../../core/status';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { TestimonialService } from '../../core/services/testimonial.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-product-details',
  imports: [FormsModule, RouterLink, DecimalPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private testimonialService = inject(TestimonialService);
  private cart = inject(CartService);
  auth = inject(AuthService);
  stars = stars;                                        

  product = signal<Product | null>(null);
  notFound = signal(false);
  reviews = signal<Testimonial[]>([]);

  qty = 1;
  cartInfo = signal('');
  cartError = signal('');

  rating = 5;
  message = '';
  reviewInfo = signal('');
  reviewError = signal('');

  constructor() {
    this.route.paramMap.subscribe(params => {           
      const slug = params.get('slug') ?? '';
      this.productService.getOne(slug).subscribe({
        next: res => {
          this.product.set(res.data);
          this.testimonialService.forProduct(res.data._id).subscribe(r => this.reviews.set(r.data));
        },
        error: () => this.notFound.set(true)
      });
    });
  }

  imageUrl() {
    const img = this.product()?.imgURL;
    return img ? environment.baseUrl + '/' + img : '';
  }

  addToCart() {
    this.cartInfo.set('');
    this.cartError.set('');
    const qty = Math.floor(Number(this.qty));
    if (!qty || qty < 1) {
      this.cartError.set('Choose a quantity of 1 or more');
      return;
    }
    this.cart.add(this.product()!, qty).subscribe({
      next: () => this.cartInfo.set('Added to your cart'),
      error: err => this.cartError.set(err.error?.error || 'Could not add to the cart')
    });
  }

  sendReview() {
    this.reviewInfo.set('');
    this.reviewError.set('');
    this.testimonialService.add({ productId: this.product()!._id, rating: this.rating, message: this.message }).subscribe({
      next: res => {
        this.reviewInfo.set(res.message);               
        this.message = '';
      },
      error: err => this.reviewError.set(err.error?.error || 'Could not send your review')
    });
  }
}
