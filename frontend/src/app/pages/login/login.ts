import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private auth = inject(AuthService);
  private cart = inject(CartService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = '';
  password = '';
  error = signal('');                 
  loading = signal(false);

  submit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => {
        
        const goTo = this.route.snapshot.queryParamMap.get('returnUrl') || '/home';
        this.cart.merge().subscribe({
          next: () => this.router.navigateByUrl(goTo),
          error: () => this.router.navigateByUrl(goTo)
        });
      },
      error: (err) => {
        this.error.set(err.error?.error || 'Something went wrong, try again');
        this.loading.set(false);
      }
    });
  }
}
