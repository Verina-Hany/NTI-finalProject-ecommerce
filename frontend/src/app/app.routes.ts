import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home } from './layout/home/home';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Products } from './pages/products/products';
import { ProductDetails } from './pages/product-details/product-details';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { Orders } from './pages/orders/orders';
import { Faq } from './pages/faq/faq';
import { Contact } from './pages/contact/contact';
import { ContentPage } from './pages/content-page/content-page';
import { AdminLayout } from './admin/layout/admin-layout';
import { AdminDashboard } from './admin/dashboard/admin-dashboard';
import { AdminOrders } from './admin/orders/admin-orders';
import { AdminProducts } from './admin/products/admin-products';
import { AdminCategories } from './admin/categories/admin-categories';
import { AdminReviews } from './admin/reviews/admin-reviews';
import { AdminMessages } from './admin/messages/admin-messages';
import { AdminFaq } from './admin/faq/admin-faq';
import { AdminPages } from './admin/pages/admin-pages';
import { AdminSocial } from './admin/social/admin-social';
import { NotFound } from './not-found/not-found';
import { adminGuard, authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // ---------- the store ----------
  { path: '', component: Layout, children: [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'products', component: Products },
    { path: 'products/:slug', component: ProductDetails },
    { path: 'cart', component: Cart },
    { path: 'checkout', component: Checkout, canActivate: [authGuard] },
    { path: 'orders', component: Orders, canActivate: [authGuard] },
    { path: 'faq', component: Faq },
    { path: 'contact', component: Contact },
    { path: 'page/:slug', component: ContentPage },
    { path: 'login', component: Login, canActivate: [guestGuard] },
    { path: 'signup', component: Signup, canActivate: [guestGuard] },
  ]},

  // ---------- the admin dashboard (admin only) ----------
  { path: 'admin', component: AdminLayout, canActivate: [adminGuard], children: [
    { path: '', component: AdminDashboard },
    { path: 'orders', component: AdminOrders },
    { path: 'products', component: AdminProducts },
    { path: 'categories', component: AdminCategories },
    { path: 'reviews', component: AdminReviews },
    { path: 'messages', component: AdminMessages },
    { path: 'faq', component: AdminFaq },
    { path: 'pages', component: AdminPages },
    { path: 'social', component: AdminSocial },
  ]},

  { path: '**', component: NotFound }
];
