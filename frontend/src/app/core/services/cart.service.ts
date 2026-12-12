import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, forkJoin, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiRes, CartLine, Product } from '../models';
import { AuthService } from './auth.service';
import { ProductService } from './product.service';

interface GuestItem {
  productId: string;
  slug: string;
  qty: number;
  priceAtAdd: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private http = inject(HttpClient);
  private auth = inject(AuthService);
  private productService = inject(ProductService);
  private url = environment.apiUrl + '/cart';
  private KEY = 'guestCart';

  items = signal<CartLine[]>([]);
  count = computed(() => this.items().reduce((n, i) => n + i.qty, 0));
  total = computed(() => this.items().reduce((sum, i) => sum + i.currentPrice * i.qty, 0));
  hasPriceChange = computed(() => this.items().some(i => i.isPriceChanged));

  load() {
    if (this.auth.isLoggedIn()) {
      this.http.get<ApiRes<{ items: CartLine[]; total: number }>>(this.url).subscribe({
        next: res => this.items.set(res.data.items),
        error: () => {}
      });
    } else {
      this.loadGuest();
    }
  }

  add(product: Product, qty: number): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http.post(this.url + '/items', { productId: product._id, qty }).pipe(tap(() => this.load()));
    }
    const guest = this.readGuest();
    const found = guest.find(g => g.productId === product._id);
    if (found) found.qty += qty;
    else guest.push({ productId: product._id, slug: product.slug, qty, priceAtAdd: product.price });
    this.saveGuest(guest);
    this.loadGuest();
    return of(true);
  }
  setQty(line: CartLine, qty: number): Observable<unknown> {
    if (qty < 1) return of(null);
    if (this.auth.isLoggedIn()) {
      return this.http.put(this.url + '/items/' + line.productId, { qty }).pipe(tap(() => this.load()));
    }
    const guest = this.readGuest();
    const found = guest.find(g => g.productId === line.productId);
    if (found) found.qty = qty;
    this.saveGuest(guest);
    this.loadGuest();
    return of(true);
  }

  remove(line: CartLine): Observable<unknown> {
    if (this.auth.isLoggedIn()) {
      return this.http.delete(this.url + '/items/' + line.productId).pipe(tap(() => this.load()));
    }
    this.saveGuest(this.readGuest().filter(g => g.productId !== line.productId));
    this.loadGuest();
    return of(true);
  }

  merge(): Observable<unknown> {
    const guest = this.readGuest();
    if (guest.length === 0) {
      this.load();
      return of(null);
    }
    const items = guest.map(g => ({ productId: g.productId, qty: g.qty }));
    return this.http.post(this.url + '/merge', { items }).pipe(
      tap(() => {
        localStorage.removeItem(this.KEY);
        this.load();
      })
    );
  }

  private readGuest(): GuestItem[] {
    try {
      return JSON.parse(localStorage.getItem(this.KEY) || '[]');
    } catch {
      return [];
    }
  }

  private saveGuest(list: GuestItem[]) {
    localStorage.setItem(this.KEY, JSON.stringify(list));
  }

  private loadGuest() {
    const guest = this.readGuest();
    if (guest.length === 0) {
      this.items.set([]);
      return;
    }
    forkJoin(
      guest.map(g =>
        this.productService.getOne(g.slug).pipe(
          map(res => ({
            productId: g.productId,
            slug: g.slug,
            name: res.data.name,
            imgURL: res.data.imgURL,
            qty: g.qty,
            oldPrice: g.priceAtAdd,
            currentPrice: res.data.price,
            isPriceChanged: g.priceAtAdd !== res.data.price,
            inStock: !res.data.outOfStock
          } as CartLine)),
          catchError(() => of({                       
            productId: g.productId,
            slug: g.slug,
            name: 'This product is no longer available',
            qty: g.qty,
            oldPrice: g.priceAtAdd,
            currentPrice: g.priceAtAdd,
            isPriceChanged: false,
            inStock: false
          } as CartLine))
        )
      )
    ).subscribe(lines => this.items.set(lines));
  }
}
