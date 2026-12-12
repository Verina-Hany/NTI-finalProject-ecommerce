import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ApiRes, Product } from '../models';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/product';

  getAll(filters: { section?: string; category?: string; sub?: string } = {}) {
    const params: Record<string, string> = {};
    for (const [key, value] of Object.entries(filters)) {
      if (value) params[key] = value;                 // skip empty filters
    }
    return this.http.get<ApiRes<Product[]>>(this.url, { params });
  }

  getOne(slug: string) {
    return this.http.get<ApiRes<Product>>(this.url + '/' + slug);
  }
}
