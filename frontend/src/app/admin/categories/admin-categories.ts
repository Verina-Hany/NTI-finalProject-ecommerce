import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Category, SubCategory } from '../../core/models';
import { slugify } from '../../core/status';
import { AdminService } from '../../core/services/admin.service';

@Component({
  selector: 'app-admin-categories',
  imports: [FormsModule],
  templateUrl: './admin-categories.html',
})
export class AdminCategories {
  private admin = inject(AdminService);

  categories = signal<Category[]>([]);
  error = signal('');

  newCategory = signal('');
  subName = signal('');
  subParent = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.admin.categories().subscribe(res => this.categories.set(res.data));
  }

  private fail = (err: { error?: { error?: string } }) => this.error.set(err.error?.error || 'Something went wrong');

  addCategory() {
    const name = this.newCategory().trim();
    if (!name) return;
    this.error.set('');
    this.admin.addCategory({ name, slug: slugify(name) }).subscribe({
      next: () => { this.newCategory.set(''); this.load(); },
      error: this.fail
    });
  }

  addSub() {
    const name = this.subName().trim();
    if (!name || !this.subParent()) return;
    this.error.set('');
    // the subcategory link starts with its category, for example men-pants
    this.admin.addSub({ name, slug: this.subParent() + '-' + slugify(name), categorySlug: this.subParent() }).subscribe({
      next: () => { this.subName.set(''); this.load(); },
      error: this.fail
    });
  }

  rename(item: Category | SubCategory, isSub: boolean) {
    const name = prompt('New name', item.name)?.trim();
    if (!name) return;
    const call = isSub ? this.admin.updateSub(item.slug, { name }) : this.admin.updateCategory(item.slug, { name });
    call.subscribe({ next: () => this.load(), error: this.fail });
  }

  toggle(item: Category | SubCategory, isSub: boolean) {      // show or hide in the store
    const body = { isActive: !item.isActive };
    const call = isSub ? this.admin.updateSub(item.slug, body) : this.admin.updateCategory(item.slug, body);
    call.subscribe({ next: () => this.load(), error: this.fail });
  }

  remove(item: Category | SubCategory, isSub: boolean) {
    if (!confirm('Delete ' + item.name + '? It will be hidden, not erased.')) return;
    const call = isSub ? this.admin.deleteSub(item.slug) : this.admin.deleteCategory(item.slug);
    call.subscribe({ next: () => this.load(), error: this.fail });
  }
}
