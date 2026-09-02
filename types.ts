export type OrderStatus = "new" | "processing" | "shipped" | "completed" | "cancelled";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  stock: number;
  category: string;
  status: "active" | "draft";
  createdAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress: string;
  city: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: "cod";
  notes?: string;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  image?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  totalOrders: number;
  totalSpent: number;
  createdAt: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo?: string;
  template: "modern" | "classic" | "minimal";
  currency: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    whatsapp?: string;
  };
}

export interface DashboardStats {
  totalOrders: number;
  totalSales: number;
  totalProducts: number;
  totalCustomers: number;
  ordersToday: number;
  salesToday: number;
  pendingOrders: number;
  lowStockProducts: number;
}
