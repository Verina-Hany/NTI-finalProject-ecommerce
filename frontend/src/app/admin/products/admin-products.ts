import { Component, inject, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminProduct } from '../../core/models';
import { slugify } from '../../core/status';
import { AdminService } from '../../core/services/admin.service';
import { environment } from '../../../environments/environment';

const blank = () => ({
  name: '', slug: '', price: 0, stock: 0, desc: '',
  season: 'all', isAvailable: true, isNewArrival: false, isBestSeller: false,
  subCategorySlug: ''
});

@Component({
  selector: 'app-admin-products',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './admin-products.html',
})
export class AdminProducts {
  private admin = inject(AdminService);

  products = signal<AdminProduct[]>([]);
  subs = signal<{ slug: string; label: string }[]>([]);     
  editing = signal<'new' | AdminProduct | null>(null);      
  error = signal('');
  saving = signal(false);

  form = blank();
  file: File | null = null;

  constructor() {
    this.load();
    this.admin.categories().subscribe(res => {
      this.subs.set(res.data.flatMap(c => c.subCategories.map(s => ({ slug: s.slug, label: c.name + ' / ' + s.name }))));
    });
  }

  load() {
    this.admin.products().subscribe(res => this.products.set(res.data));
  }

  imageUrl(p: AdminProduct) {
    return p.imgURL ? environment.baseUrl + '/' + p.imgURL : '';
  }

  startNew() {
    this.form = blank();
    this.file = null;
    this.error.set('');
    this.editing.set('new');
  }

  startEdit(p: AdminProduct) {
    this.form = {
      name: p.name, slug: p.slug, price: p.price, stock: p.stock, desc: p.desc ?? '',
      season: p.season, isAvailable: p.isAvailable, isNewArrival: p.isNewArrival,
      isBestSeller: p.isBestSeller, subCategorySlug: p.subCategory?.slug ?? ''
    };
    this.file = null;
    this.error.set('');
    this.editing.set(p);
  }

  onName(name: string) {
    this.form.name = name;
    if (this.editing() === 'new') this.form.slug = slugify(name);   
  }

  onFile(event: Event) {
    this.file = (event.target as HTMLInputElement).files?.[0] ?? null;
  }

  save() {
    this.error.set('');
    this.saving.set(true);

    const data = new FormData();                           
    for (const [key, value] of Object.entries(this.form)) {
      data.append(key, String(value));
    }
    if (this.file) data.append('img', this.file);

    const editing = this.editing();
    const request = editing === 'new' || editing === null
      ? this.admin.addProduct(data)
      : this.admin.updateProduct(editing.slug, data);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(null);
        this.load();
      },
      error: err => {
        this.saving.set(false);
        this.error.set(err.error?.error || 'Could not save the product');
      }
    });
  }

  remove(p: AdminProduct) {
    if (!confirm('Delete ' + p.name + '? It will be hidden, not erased.')) return;
    this.admin.deleteProduct(p.slug).subscribe(() => this.load());
  }
}
