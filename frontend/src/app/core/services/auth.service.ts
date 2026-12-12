import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { environment } from '../../../environments/environment';
import { ApiRes, DecodedToken } from '../models';

@Injectable({ providedIn: 'root' })              
export class AuthService {
  private http = inject(HttpClient);
  private url = environment.apiUrl + '/auth';

  user = signal<DecodedToken | null>(this.readToken());   
  isLoggedIn = computed(() => this.user() !== null);       
  isAdmin = computed(() => this.user()?.role === 'admin');

  signup(body: { name: string; email: string; phone: string; password: string }) {
    return this.http.post<ApiRes<unknown>>(this.url + '/signup', body);
  }

  login(body: { email: string; password: string }) {
    return this.http.post<ApiRes<string>>(this.url + '/login', body).pipe(
      tap(res => {                                          
        localStorage.setItem('token', res.data);            
        this.user.set(this.readToken());
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    this.user.set(null);
  }

  private readToken(): DecodedToken | null {
    const token = localStorage.getItem('token');
    if (!token) return null;
    try {
      const decoded = jwtDecode<DecodedToken>(token);
      if (decoded.exp * 1000 < Date.now()) {                
        localStorage.removeItem('token');
        return null;
      }
      return decoded;
    } catch {
      localStorage.removeItem('token');                     
      return null;
    }
  }
}
