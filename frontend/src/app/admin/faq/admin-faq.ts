import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Faq } from '../../core/models';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-admin-faq',
  imports: [FormsModule],
  templateUrl: './admin-faq.html',
})
export class AdminFaq {
  private content = inject(ContentService);

  faqs = signal<Faq[]>([]);
  editingId = signal('');                                
  question = signal('');
  answer = signal('');
  error = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.content.getFaqs().subscribe(res => this.faqs.set(res.data));
  }

  edit(f: Faq) {
    this.editingId.set(f._id);
    this.question.set(f.question);
    this.answer.set(f.answer);
  }

  clear() {
    this.editingId.set('');
    this.question.set('');
    this.answer.set('');
  }

  save() {
    this.error.set('');
    const body = { question: this.question().trim(), answer: this.answer().trim() };
    if (!body.question || !body.answer) {
      this.error.set('Write the question and the answer');
      return;
    }
    const call = this.editingId()
      ? this.content.updateFaq(this.editingId(), body)
      : this.content.addFaq(body);
    call.subscribe({
      next: () => { this.clear(); this.load(); },
      error: err => this.error.set(err.error?.error || 'Could not save')
    });
  }

  remove(f: Faq) {
    if (!confirm('Delete this question?')) return;
    this.content.deleteFaq(f._id).subscribe(() => this.load());
  }
}
