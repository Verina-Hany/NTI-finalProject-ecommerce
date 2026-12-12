import { Component, inject, signal } from '@angular/core';
import { Faq as FaqItem } from '../../core/models';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-faq',
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  faqs = signal<FaqItem[]>([]);
  loading = signal(true);

  constructor() {
    inject(ContentService).getFaqs().subscribe(res => {
      this.faqs.set(res.data);
      this.loading.set(false);
    });
  }
}
