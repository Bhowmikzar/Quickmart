export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  icon: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type AppView = 'categories' | 'products' | 'cart' | 'checkout';