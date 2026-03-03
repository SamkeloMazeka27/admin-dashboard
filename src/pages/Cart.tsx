// src/pages/Cart.tsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus,
  ArrowRight,
  ShoppingBag
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { items, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="container-custom py-12 text-center">
        <ShoppingBag size={64} className="mx-auto mb-4 text-text-secondary-light dark:text-text-secondary-dark" />
        <h2 className="text-2xl font-bold mb-4">Please Login to View Your Cart</h2>
        <Button onClick={() => navigate('/login')}>
          Go to Login
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-custom py-12 text-center">
        <ShoppingCart size={64} className="mx-auto mb-4 text-text-secondary-light dark:text-text-secondary-dark" />
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          Looks like you haven't added any items to your cart yet.
        </p>
        <Button onClick={() => navigate('/products')}>
          Start Shopping
        </Button>
      </div>
    );
  }

  const subtotal = total;
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.1; // 10% tax
  const grandTotal = subtotal + shipping + tax;

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={item.product.id} className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Product Image */}
                <Link to={`/product/${item.product.id}`} className="sm:w-32 h-32 flex-shrink-0">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </Link>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-semibold hover:text-primary transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="font-bold text-primary">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">
                    {item.product.category}
                  </p>

                  <div className="flex justify-between items-center">
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 border border-border-light dark:border-border-dark rounded hover:text-primary transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 border border-border-light dark:border-border-dark rounded hover:text-primary transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 hover:text-red-600 transition-colors flex items-center space-x-1"
                    >
                      <Trash2 size={16} />
                      <span className="text-sm">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {/* Cart Actions */}
          <div className="flex justify-between">
            <Button variant="outline" onClick={clearCart}>
              Clear Cart
            </Button>
            <Button variant="outline" onClick={() => navigate('/products')}>
              Continue Shopping
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-text-secondary-light dark:text-text-secondary-dark">
                  Subtotal ({items.length} items)
                </span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary-light dark:text-text-secondary-dark">
                  Shipping
                </span>
                <span className="font-medium">
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary-light dark:text-text-secondary-dark">
                  Tax (10%)
                </span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border-light dark:border-border-dark pt-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={20} className="ml-2" />
            </Button>

            <p className="text-xs text-center text-text-secondary-light dark:text-text-secondary-dark mt-4">
            Free shipping on orders over $50
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};