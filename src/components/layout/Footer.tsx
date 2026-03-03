// src/components/layout/Footer.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-card-light dark:bg-card-dark border-t border-border-light dark:border-border-dark mt-auto">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-4">ShopHub</h3>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm">
              Your one-stop shop for everything. Quality products, best prices, and excellent customer service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products?category=Electronics" className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=Clothing" className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
                  Clothing
                </Link>
              </li>
              <li>
                <Link to="/products?category=Books" className="text-text-secondary-light dark:text-text-secondary-dark hover:text-primary transition-colors">
                  Books
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-text-secondary-light dark:text-text-secondary-dark">
                Email: support@shophub.com
              </li>
              <li className="text-text-secondary-light dark:text-text-secondary-dark">
                Phone: +1 (555) 123-4567
              </li>
              <li className="text-text-secondary-light dark:text-text-secondary-dark">
                Address: 123 Commerce St, City, Country
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border-light dark:border-border-dark mt-8 pt-8 text-center text-sm text-text-secondary-light dark:text-text-secondary-dark">
          <p className="flex items-center justify-center">
            Made with <Heart size={16} className="mx-1 text-red-500" /> by ShopHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};