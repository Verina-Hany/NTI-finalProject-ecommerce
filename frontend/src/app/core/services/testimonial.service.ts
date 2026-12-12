import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ApiRes, Testimonial } from '../models';

@Injectable({ providedIn: 'root' })
export class TestimonialService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/testimonial';

  forProduct(productId: string) {
    return this.http.get<ApiRes<Testimonial[]>>(this.url + '/product/' + productId);
  }

  add(body: { productId: string; rating: number; message: string }) {
    return this.http.post<{ message: string }>(this.url, body);
  }
}
