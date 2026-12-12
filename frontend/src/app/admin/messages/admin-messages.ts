import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ContactMsg } from '../../core/models';
import { AdminService } from '../../core/services/admin.service';

@Component({
  selector: 'app-admin-messages',
  imports: [DatePipe],
  templateUrl: './admin-messages.html',
})
export class AdminMessages {
  private admin = inject(AdminService);
  messages = signal<ContactMsg[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.admin.messages().subscribe(res => this.messages.set(res.data));
  }

  markSeen(m: ContactMsg) {
    this.admin.markSeen(m._id).subscribe(() => this.load());
  }
}
