import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-admin-pages',
  imports: [FormsModule],
  templateUrl: './admin-pages.html',
})
export class AdminPages {
  private content = inject(ContentService);

  slug = signal('terms');
  title = signal('');
  text = signal('');
  info = signal('');
  error = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.info.set('');
    this.error.set('');
    this.content.getPage(this.slug()).subscribe({
      next: res => { this.title.set(res.data.title); this.text.set(res.data.content); },
      error: () => { this.title.set(''); this.text.set(''); }      // nothing written yet
    });
  }

  onSlug(slug: string) {
    this.slug.set(slug);
    this.load();
  }

  save() {
    this.info.set('');
    this.error.set('');
    this.content.savePage(this.slug(), { title: this.title(), content: this.text() }).subscribe({
      next: () => this.info.set('Saved'),
      error: err => this.error.set(err.error?.error || 'Could not save')
    });
  }
}
