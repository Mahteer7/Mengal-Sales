/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MENGAL SALES — SHARED TYPE DEFINITIONS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  salePrice?: number;
  images: string[];
  category: string;
  gender: 'men' | 'women' | 'unisex';
  rating: number;
  reviewCount: number;
  stock: number;
  isNew?: boolean;
  isFeatured?: boolean;
  badge?: string;
  specs?: Record<string, string>;
  createdAt?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  slug: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: 'cod' | 'jazzcash' | 'easypaisa' | 'card';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'placed' | 'confirmed' | 'dispatched' | 'out_for_delivery' | 'delivered' | 'cancelled';
  shippingAddress: ShippingAddress;
  createdAt: string;
  trackingNumber?: string;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email?: string;
  street: string;
  city: string;
  province: string;
  postalCode: string;
  notes?: string;
}

export interface Review {
  id: string;
  productId: string;
  userId?: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin';
}

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  gender?: 'men' | 'women';
  parentId?: string;
  productCount?: number;
}

/* ── Pakistan-specific constants ── */

export const PAKISTANI_CITIES = [
  'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Quetta',
  'Peshawar', 'Multan', 'Faisalabad', 'Hyderabad', 'Sialkot',
  'Gujranwala', 'Bahawalpur', 'Sargodha', 'Sukkur', 'Larkana',
  'Mardan', 'Abbottabad', 'Mirpur', 'Muzaffarabad', 'Dera Ghazi Khan',
  'Sahiwal', 'Jhang', 'Rahim Yar Khan', 'Kasur', 'Okara',
  'Gujrat', 'Chiniot', 'Jhelum', 'Swat', 'Jacobabad',
  'Nawabshah', 'Khairpur', 'Mingora', 'Kohat', 'Dera Ismail Khan',
  'Chaman', 'Zhob', 'Turbat', 'Khuzdar', 'Hub', 'Gwadar',
] as const;

export const PAKISTANI_PROVINCES = [
  'Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan',
  'Islamabad Capital Territory', 'Azad Jammu & Kashmir', 'Gilgit-Baltistan',
] as const;
