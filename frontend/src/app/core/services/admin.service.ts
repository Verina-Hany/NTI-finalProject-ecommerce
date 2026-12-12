import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  AdminProduct, AdminTestimonial, ApiRes, Category, ContactMsg, Dashboard, Order, SalesReport
} from '../models';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);
  private api = environment.apiUrl;

  dashboard() { return this.http.get<ApiRes<Dashboard>>(this.api + '/admin/dashboard'); }
  sales(from: string, to: string) {
    return this.http.get<ApiRes<SalesReport>>(this.api + '/admin/sales', { params: { from, to } });
  }

  orders(status = '') {
    return this.http.get<ApiRes<Order[]>>(this.api + '/order', { params: status ? { status } : {} });
  }
  setOrderStatus(id: string, status: string) {
    return this.http.put(this.api + '/order/' + id + '/status', { status });
  }

  products() { return this.http.get<ApiRes<AdminProduct[]>>(this.api + '/product/admin/list'); }
  addProduct(form: FormData) { return this.http.post(this.api + '/product', form); }
  updateProduct(slug: string, form: FormData) { return this.http.put(this.api + '/product/' + slug, form); }
  deleteProduct(slug: string) { return this.http.delete(this.api + '/product/' + slug); }

  categories() { return this.http.get<ApiRes<Category[]>>(this.api + '/category/admin/all'); }
  addCategory(body: { name: string; slug: string }) { return this.http.post(this.api + '/category', body); }
  addSub(body: { name: string; slug: string; categorySlug: string }) { return this.http.post(this.api + '/category/sub', body); }
  updateCategory(slug: string, body: { name?: string; isActive?: boolean }) { return this.http.put(this.api + '/category/' + slug, body); }
  deleteCategory(slug: string) { return this.http.delete(this.api + '/category/' + slug); }
  updateSub(slug: string, body: { name?: string; isActive?: boolean }) { return this.http.put(this.api + '/category/sub/' + slug, body); }
  deleteSub(slug: string) { return this.http.delete(this.api + '/category/sub/' + slug); }

  reviews(status = '') {
    return this.http.get<ApiRes<AdminTestimonial[]>>(this.api + '/testimonial', { params: status ? { status } : {} });
  }
  setReviewStatus(id: string, status: string) {
    return this.http.put(this.api + '/testimonial/' + id + '/status', { status });
  }

  messages() { return this.http.get<ApiRes<ContactMsg[]>>(this.api + '/contact'); }
  markSeen(id: string) { return this.http.put(this.api + '/contact/' + id + '/seen', {}); }
}
