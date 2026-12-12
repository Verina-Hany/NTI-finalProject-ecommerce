import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  product = input.required<Product>();            

  imageUrl() {
    const img = this.product().imgURL;
    return img ? environment.baseUrl + '/' + img : '';
  }
}
