import { Category, Product } from '../types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: 'Smartphone'
  },
  {
    id: '2',
    name: 'Groceries',
    image: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: 'ShoppingBasket'
  },
  {
    id: '3',
    name: 'Fashion',
    image: 'https://images.pexels.com/photos/994517/pexels-photo-994517.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: 'Shirt'
  },
  {
    id: '4',
    name: 'Books',
    image: 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: 'Book'
  },
  {
    id: '5',
    name: 'Home & Garden',
    image: 'https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: 'Home'
  },
  {
    id: '6',
    name: 'Sports',
    image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg?auto=compress&cs=tinysrgb&w=400',
    icon: 'Dumbbell'
  }
];

export const products: Product[] = [
  // Electronics
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 199.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'High-quality wireless headphones with noise cancellation',
    category: '1'
  },
  {
    id: '2',
    name: 'Smartphone',
    price: 699.99,
    image: 'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Latest smartphone with advanced camera and performance',
    category: '1'
  },
  {
    id: '3',
    name: 'Laptop',
    price: 999.99,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400',
    description: 'Powerful laptop for work and entertainment',
    category: '1'
  },
  
  // Groceries
  {
    id: '4',
    name: 'Fresh Bananas',
    price: 2.99,
    image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh organic bananas, per bunch',
    category: '2'
  },
  {
    id: '5',
    name: 'Whole Milk',
    price: 3.49,
    image: 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Fresh whole milk, 1 gallon',
    category: '2'
  },
  {
    id: '6',
    name: 'Bread Loaf',
    price: 2.49,
    image: 'https://images.pexels.com/photos/209196/pexels-photo-209196.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Freshly baked whole wheat bread',
    category: '2'
  },

  // Fashion
  {
    id: '7',
    name: 'Cotton T-Shirt',
    price: 29.99,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Comfortable cotton t-shirt in various colors',
    category: '3'
  },
  {
    id: '8',
    name: 'Denim Jeans',
    price: 79.99,
    image: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Classic fit denim jeans',
    category: '3'
  },

  // Books
  {
    id: '9',
    name: 'Programming Guide',
    price: 49.99,
    image: 'https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Complete guide to modern programming',
    category: '4'
  },
  {
    id: '10',
    name: 'Fiction Novel',
    price: 14.99,
    image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Bestselling fiction novel',
    category: '4'
  },

  // Home & Garden
  {
    id: '11',
    name: 'Indoor Plant',
    price: 24.99,
    image: 'https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Beautiful indoor plant for home decoration',
    category: '5'
  },
  {
    id: '12',
    name: 'Coffee Maker',
    price: 89.99,
    image: 'https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Automatic coffee maker with timer',
    category: '5'
  },

  // Sports
  {
    id: '13',
    name: 'Yoga Mat',
    price: 39.99,
    image: 'https://images.pexels.com/photos/4498318/pexels-photo-4498318.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Non-slip yoga mat with carrying strap',
    category: '6'
  },
  {
    id: '14',
    name: 'Running Shoes',
    price: 129.99,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Comfortable running shoes with cushioning',
    category: '6'
  }
];