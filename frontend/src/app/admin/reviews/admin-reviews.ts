import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminTestimonial } from '../../core/models';
import { stars } from '../../core/status';
import { AdminService } from '../../core/services/admin.service';

@Component({
  selector: 'app-admin-reviews',
  imports: [FormsModule, DatePipe],
  templateUrl: './admin-reviews.html',
})
export class AdminReviews {
  private admin = inject(AdminService);
  stars = stars;

  reviews = signal<AdminTestimonial[]>([]);
  filter = signal('Pending');                              

  constructor() {
    this.load();
  }

  load() {
    this.admin.reviews(this.filter()).subscribe(res => this.reviews.set(res.data));
  }

  onFilter(status: string) {
    this.filter.set(status);
    this.load();
  }

  setStatus(r: AdminTestimonial, status: string) {
    this.admin.setReviewStatus(r._id, status).subscribe(() => this.load());
  }
}
