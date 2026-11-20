export type Gender = 'men' | 'women' | 'kids' | 'home' | 'beauty' | 'genz';

export interface Product {
  id: string;
  title: string;
  brand: string;
  gender: Gender;
  category: string;
  subCategory: string;
  image: string;
  images: string[];
  price: number; // discounted price (MRP)
  mrp: number; // original price
  discount: number; // percent
  sizes: string[];
  colors: string[];
  rating: number;
  ratingCount: number;
  description: string;
  specifications: { label: string; value: string }[];
  tags: string[];
  trending?: boolean;
  bestseller?: boolean;
  dealOfDay?: boolean;
}

export interface BagItem {
  productId: string;
  size: string;
  quantity: number;
  addedAt: number;
}

export interface Address {
  id: string;
  name: string;
  phone: string;
  pincode: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  type: 'Home' | 'Work' | 'Other';
  isDefault?: boolean;
}

export interface OrderItem {
  productId: string;
  title: string;
  brand: string;
  image: string;
  size: string;
  quantity: number;
  price: number;
  mrp: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  mrpTotal: number;
  discount: number;
  shipping: number;
  status: 'Placed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  placedAt: number;
  address: Address;
  paymentMethod: string;
  timeline: { status: string; date: string; done: boolean }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  gender?: 'male' | 'female' | 'other';
}
