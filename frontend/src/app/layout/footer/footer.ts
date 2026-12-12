import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Social } from '../../core/models';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  social = signal<Social>({});

  constructor() {
    inject(ContentService).getSocial().subscribe({
      next: res => this.social.set(res.data),
      error: () => {}
    });
  }
}
