import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private auth = inject(AuthService);
  private router = inject(Router);

  name = '';
  email = '';
  phone = '';
  password = '';
  error = signal('');
  loading = signal(false);

  submit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.signup({ name: this.name, email: this.email, phone: this.phone, password: this.password }).subscribe({
      next: () => this.router.navigate(['/login']),        // account created: go and login
      error: (err) => {
        this.error.set(err.error?.error || 'Something went wrong, try again');
        this.loading.set(false);
      }
    });
  }
}
