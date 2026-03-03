// src/pages/Home.tsx
import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Clock } from 'lucide-react';
import { ProductCard } from '../components/products/ProductCard';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { products, categories, getFeaturedProducts } from '../data/products';

export const Home: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const featuredProducts = getFeaturedProducts();

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products.slice(0, 4);
    return products.filter(p => p.category === selectedCategory).slice(0, 4);
  }, [selectedCategory]);

  const benefits = [
    { icon: Truck, title: 'Free Shipping', description: 'On orders over $50' },
    { icon: Shield, title: 'Secure Payment', description: '100% secure transactions' },
    { icon: Clock, title: '24/7 Support', description: 'Dedicated customer service' },
    { icon: Star, title: 'Best Quality', description: 'Premium products only' },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-accent text-white">
        <div className="container-custom py-20">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Discover Amazing Products at Great Prices
            </h1>
            <p className="text-lg mb-8 text-white/90">
              Shop the latest trends in electronics, fashion, home decor, and more. 
              Quality products, fast shipping, and excellent customer service.
            </p>
            <Link to="/products">
              <Button variant="secondary" size="lg">
                Shop Now <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} className="p-6 text-center">
                <div className="inline-flex p-3 bg-primary/10 rounded-full mb-4">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark">
              Our hand-picked selection of top products
            </p>
          </div>
          <Link to="/products">
            <Button variant="outline">
              View All <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-card-light dark:bg-card-dark py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(category => (
              <Link
                key={category.id}
                to={`/products?category=${category.name}`}
                className="group"
              >
                <Card className="p-6 text-center hover-lift">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">
                    {category.icon === 'Laptop' && '💻'}
                    {category.icon === 'Shirt' && '👕'}
                    {category.icon === 'Book' && '📚'}
                    {category.icon === 'Home' && '🏠'}
                    {category.icon === 'Activity' && '⚽'}
                    {category.icon === 'Gamepad' && '🎮'}
                  </div>
                  <h3 className="font-medium">{category.name}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Popular Categories</h2>
          <div className="flex space-x-2">
            {categories.slice(0, 3).map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(
                  selectedCategory === category.name ? null : category.name
                )}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === category.name
                    ? 'bg-primary text-white'
                    : 'bg-card-light dark:bg-card-dark hover:bg-primary/10'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};