import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Address, ApiRes, Order } from '../models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);

  getAddresses() {
    return this.http.get<ApiRes<Address[]>>(environment.apiUrl + '/user/addresses');
  }

  addAddress(details: string, isDefault = false) {
    return this.http.post<ApiRes<Address[]>>(environment.apiUrl + '/user/addresses', { details, isDefault });
  }

  placeOrder(body: { addressId: string; phone?: string }) {
    return this.http.post<ApiRes<Order>>(environment.apiUrl + '/order', body);
  }

  myOrders() {
    return this.http.get<ApiRes<Order[]>>(environment.apiUrl + '/order/my');
  }

  cancel(orderId: string) {
    return this.http.put<ApiRes<Order>>(environment.apiUrl + '/order/' + orderId + '/cancel', {});
  }
}
