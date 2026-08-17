export type ProductCategory = 
  | 'all'
  | 'laptops'
  | 'smartphones'
  | 'audio'
  | 'gaming'
  | 'wearables'
  | 'components'
  | 'smarthome'
  | 'accessories';

export interface ProductVariant {
  id: string;
  name: string;
  priceModifier?: number; // additional cost in USD
  colorHex?: string;
  inStock: boolean;
}

export interface ProductSpec {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number; // in USD
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  galleryImages: string[];
  description: string;
  shortTagline: string;
  inStock: boolean;
  stockCount: number;
  isFeatured?: boolean;
  isFlashDeal?: boolean;
  flashDealEnd?: string;
  badge?: 'Flagship' | 'Hot Deal' | 'New' | 'Bestseller' | 'Staff Pick';
  variants?: {
    colors?: ProductVariant[];
    storage?: ProductVariant[];
  };
  specs: ProductSpec[];
  keyFeatures: string[];
  warranty: string;
  releaseYear: number;
}

export interface CartItem {
  id: string; // unique item id including variant selection
  productId: string;
  product: Product;
  quantity: number;
  selectedColor?: ProductVariant;
  selectedStorage?: ProductVariant;
  unitPrice: number;
}

export interface FilterState {
  category: ProductCategory;
  brand: string[];
  priceRange: [number, number];
  minRating: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
  searchQuery: string;
}

export interface PromoCode {
  code: string;
  discountPercent?: number;
  discountFixedUsd?: number;
  minOrderUsd?: number;
  freeShipping?: boolean;
  description: string;
}

export type CurrencyCode = 'USD' | 'BDT';

export interface OrderItemSummary {
  productId: string;
  name: string;
  quantity: number;
  price: number;
  variantInfo?: string;
  image: string;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItemSummary[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: 'bkash' | 'nagad' | 'card' | 'cod' | 'crypto';
  status: 'placed' | 'confirmed' | 'processing' | 'shipped' | 'delivered';
  trackingNumber: string;
  estimatedDelivery: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'success' | 'info' | 'warning' | 'error';
}
