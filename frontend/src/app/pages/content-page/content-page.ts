import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageContent } from '../../core/models';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-content-page',
  templateUrl: './content-page.html',
  styleUrl: './content-page.css',
})
export class ContentPage {
  page = signal<PageContent | null>(null);
  empty = signal(false);

  constructor() {
    const route = inject(ActivatedRoute);
    const content = inject(ContentService);
    route.paramMap.subscribe(params => {                    
      this.page.set(null);
      this.empty.set(false);
      content.getPage(params.get('slug') ?? '').subscribe({
        next: res => this.page.set(res.data),
        error: () => this.empty.set(true)                   
      });
    });
  }
}
