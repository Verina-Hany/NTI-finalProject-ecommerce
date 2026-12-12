import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Social } from '../../core/models';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-admin-social',
  imports: [FormsModule],
  templateUrl: './admin-social.html',
})
export class AdminSocial {
  private content = inject(ContentService);

  fields = ['facebook', 'instagram', 'twitter', 'tiktok', 'whatsapp'] as const;
  links = signal<Social>({});
  info = signal('');
  error = signal('');

  constructor() {
    this.content.getSocial().subscribe(res => this.links.set(res.data));
  }

  value(field: keyof Social) {
    return this.links()[field] ?? '';
  }

  setValue(field: keyof Social, value: string) {
    this.links.update(current => ({ ...current, [field]: value }));
  }

  save() {
    this.info.set('');
    this.error.set('');
    this.content.saveSocial(this.links()).subscribe({
      next: () => this.info.set('Saved'),
      error: err => this.error.set(err.error?.error || 'Could not save')
    });
  }
}
