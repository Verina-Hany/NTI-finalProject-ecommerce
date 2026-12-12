
export interface ApiRes<T> {            
  message: string;
  data: T;
}

export interface DecodedToken {         
  _id: string;
  name: string;
  role: 'admin' | 'user';
  exp: number;                         
}

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  isActive?: boolean;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  isActive?: boolean;
  subCategories: SubCategory[];
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  desc?: string;
  imgURL?: string;
  price: number;
  stock?: number;                      
  outOfStock: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
}

export interface AdminProduct {         
  _id: string;
  name: string;
  slug: string;
  desc?: string;
  imgURL?: string;
  price: number;
  stock: number;
  isAvailable: boolean;
  season: 'summer' | 'winter' | 'all';
  isNewArrival: boolean;
  isBestSeller: boolean;
  subCategory: { _id: string; name: string; slug: string } | null;
}

export interface Testimonial {
  _id: string;
  name: string;
  rating: number;
  message: string;
  createdAt: string;
}

export interface AdminTestimonial extends Testimonial {
  status: 'Pending' | 'Accepted' | 'Rejected';
  product: { _id: string; name: string } | null;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  imgURL?: string;
  qty: number;
  oldPrice: number;                     
  currentPrice: number;                 
  isPriceChanged: boolean;
  inStock: boolean;
}

export interface Address {
  _id: string;
  details: string;
  isDefault: boolean;
}

export interface OrderItem {
  product: string;
  name: string;
  qty: number;
  price: number;                        
}

export interface Order {
  _id: string;
  items: OrderItem[];
  address: string;
  phone: string;
  total: number;
  status: string;
  createdAt: string;
  user?: { name: string; email: string; phone: string };   
}

export interface Faq {
  _id: string;
  question: string;
  answer: string;
}

export interface PageContent {
  slug: string;
  title: string;
  content: string;
}

export interface Social {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  whatsapp?: string;
  tiktok?: string;
}

export interface ContactMsg {
  _id: string;
  name: string;
  email: string;
  message: string;
  isSeen: boolean;
  createdAt: string;
}

export interface Dashboard {
  pendingOrders: number;
  pendingTestimonials: number;
  unseenMessages: number;
  lowStock: { _id: string; name: string; slug: string; stock: number }[];
}

export interface SalesSummary {
  total: number;
  ordersCount: number;
  itemsSold: number;
  byDay: { date: string; orders: number; total: number }[];
  topProducts: { name: string; qty: number; revenue: number }[];
}

export interface SalesReport {
  current: SalesSummary;
  previous: { total: number; ordersCount: number };
  changePercent: number | null;
}
