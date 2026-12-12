import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private content = inject(ContentService);

  name = '';
  email = '';
  message = '';
  info = signal('');
  error = signal('');
  sending = signal(false);

  send(form: NgForm) {
    this.info.set('');
    this.error.set('');
    this.sending.set(true);
    this.content.sendMessage({ name: this.name, email: this.email, message: this.message }).subscribe({
      next: () => {
        this.info.set('Thank you! Your message was sent.');
        form.resetForm();                                   
        this.sending.set(false);
      },
      error: err => {
        this.error.set(err.error?.error || 'Could not send your message');
        this.sending.set(false);
      }
    });
  }
}
