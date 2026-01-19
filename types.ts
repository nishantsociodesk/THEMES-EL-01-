export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Tinctures' | 'Gummies' | 'Pet' | 'Capsules';
  rating: number;
  reviews: number;
  image: string;
  isNew?: boolean;
  benefits: string[];
  ingredients: string;
}

export interface CartItem extends Product {
  quantity: number;
  subscription?: 'one-time' | 'weekly' | 'monthly';
}

export interface Order {
  id: string;
  customer: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  date: string;
}

export interface StatData {
  name: string;
  value: number;
}