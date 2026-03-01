// Database Types
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: number;
  image_url?: string;
  images?: string[];
  category_id?: string;
  stock: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface OrderItem {
  product_id: string;
  name: string;
  price: number;
  quantity: number;
  image_url?: string;
}

export interface Order {
  id: string;
  user_id?: string;
  customer_name: string;
  phone: string;
  email?: string;
  address: string;
  city?: string;
  postal_code?: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  notes?: string;
  created_at: string;
  updated_at: string;
}

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Auth Types
export interface User {
  id: string;
  email?: string;
}

// Form Types
export interface CheckoutFormData {
  customer_name: string;
  phone: string;
  email?: string;
  address: string;
  city?: string;
  postal_code?: string;
  notes?: string;
}