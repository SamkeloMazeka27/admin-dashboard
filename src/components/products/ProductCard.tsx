// src/components/products/ProductCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Product } from '../../types';
import { useCart } from '../../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <Card className="p-0 overflow-hidden group">
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.featured && (
            <span className="absolute top-2 left-2 bg-primary text-white text-xs px-2 py-1 rounded">
              Featured
            </span>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
            <div className="flex items-center text-yellow-500">
              <Star size={16} fill="currentColor" />
              <span className="text-sm ml-1">{product.rating}</span>
            </div>
          </div>
          
          <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          
          <div className="flex justify-between items-center">
            <span className="text-xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </span>
            <Button 
              variant="primary" 
              size="sm"
              onClick={handleAddToCart}
            >
              <ShoppingCart size={16} className="mr-2" />
              Add
            </Button>
          </div>
        </div>
      </Link>
    </Card>
  );
};