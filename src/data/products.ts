// src/data/products.ts
import { Product, Category } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'Electronics', icon: 'Laptop' },
  { id: '2', name: 'Clothing', icon: 'Shirt' },
  { id: '3', name: 'Books', icon: 'Book' },
  { id: '4', name: 'Home & Garden', icon: 'Home' },
  { id: '5', name: 'Sports', icon: 'Activity' },
  { id: '6', name: 'Toys', icon: 'Gamepad' },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    category: 'Electronics',
    rating: 4.5,
    stock: 50,
    featured: true
  },
  {
    id: '2',
    name: 'Smart Watch',
    description: 'Track your fitness, receive notifications, and more with this sleek smart watch.',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    category: 'Electronics',
    rating: 4.3,
    stock: 30,
    featured: true
  },
  {
    id: '3',
    name: 'Cotton T-Shirt',
    description: 'Comfortable 100% cotton t-shirt available in multiple colors.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    category: 'Clothing',
    rating: 4.7,
    stock: 100,
    featured: true
  },
  {
    id: '4',
    name: 'The Great Gatsby',
    description: 'F. Scott Fitzgerald\'s classic novel about the Jazz Age.',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
    category: 'Books',
    rating: 4.8,
    stock: 200,
    featured: false
  },
  {
    id: '5',
    name: 'Coffee Maker',
    description: 'Programmable coffee maker with thermal carafe.',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    category: 'Home & Garden',
    rating: 4.4,
    stock: 45,
    featured: true
  },
  {
    id: '6',
    name: 'Yoga Mat',
    description: 'Non-slip exercise mat perfect for yoga and pilates.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1592432675946-3a5a3ab9c5b0?w=500',
    category: 'Sports',
    rating: 4.6,
    stock: 75,
    featured: false
  },
  {
    id: '7',
    name: 'LEGO Space Station',
    description: 'Build your own space station with this 500+ piece set.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=500',
    category: 'Toys',
    rating: 4.9,
    stock: 25,
    featured: true
  },
  {
    id: '8',
    name: 'Running Shoes',
    description: 'Lightweight running shoes with superior cushioning.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Sports',
    rating: 4.5,
    stock: 60,
    featured: false
  }
];

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product => 
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};