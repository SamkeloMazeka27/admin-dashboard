// src/pages/Checkout.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreditCard, Truck, MapPin, Phone, User } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { checkoutSchema, CheckoutFormData } from '../utils/validation';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState<CheckoutFormData | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name || '',
      address: user?.address || '',
      city: '',
      postalCode: '',
      country: '',
      phone: user?.phone || '',
      paymentMethod: 'card',
    }
  });

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (items.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  const subtotal = total;
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.1;
  const grandTotal = subtotal + shipping + tax;

  const onSubmit = (data: CheckoutFormData) => {
    // Store order details
    setOrderDetails(data);
    
    // Simulate order placement
    setTimeout(() => {
      clearCart();
      setOrderPlaced(true);
      
      // You could also save the order to localStorage or send to an API here
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      const newOrder = {
        id: Date.now().toString(),
        ...data,
        items: items,
        subtotal,
        shipping,
        tax,
        total: grandTotal,
        date: new Date().toISOString(),
        status: 'pending'
      };
      orders.push(newOrder);
      localStorage.setItem('orders', JSON.stringify(orders));
      
    }, 1500);
  };

  if (orderPlaced) {
    return (
      <div className="container-custom py-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4">Order Placed Successfully!</h2>
          
          {orderDetails && (
            <div className="bg-card-light dark:bg-card-dark p-4 rounded-lg mb-6 text-left">
              <h3 className="font-semibold mb-2">Order Summary</h3>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                <span className="font-medium">Name:</span> {orderDetails.fullName}<br />
                <span className="font-medium">Address:</span> {orderDetails.address}, {orderDetails.city}, {orderDetails.postalCode}, {orderDetails.country}<br />
                <span className="font-medium">Phone:</span> {orderDetails.phone}<br />
                <span className="font-medium">Payment:</span> {orderDetails.paymentMethod === 'card' ? 'Credit Card' : orderDetails.paymentMethod === 'paypal' ? 'PayPal' : 'Cash on Delivery'}<br />
                <span className="font-medium">Total:</span> ${grandTotal.toFixed(2)}
              </p>
            </div>
          )}
          
          <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
            Thank you for your purchase. We'll send you an email with your order details.
          </p>
          <Button onClick={() => navigate('/products')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Progress Steps */}
            <div className="flex mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex items-center">
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-medium
                    ${s <= step 
                      ? 'bg-primary text-white' 
                      : 'bg-card-light dark:bg-card-dark text-text-secondary-light dark:text-text-secondary-dark'
                    }
                  `}>
                    {s}
                  </div>
                  {s < 3 && (
                    <div className={`
                      flex-1 h-1 mx-2
                      ${s < step ? 'bg-primary' : 'bg-border-light dark:bg-border-dark'}
                    `} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <Truck className="mr-2" size={24} />
                  Shipping Information
                </h2>

                <div className="space-y-6">
                  <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    icon={<User size={18} />}
                    error={errors.fullName?.message}
                    {...register('fullName')}
                  />

                  <Input
                    label="Address"
                    placeholder="Enter your street address"
                    icon={<MapPin size={18} />}
                    error={errors.address?.message}
                    {...register('address')}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      placeholder="City"
                      error={errors.city?.message}
                      {...register('city')}
                    />
                    <Input
                      label="Postal Code"
                      placeholder="Postal code"
                      error={errors.postalCode?.message}
                      {...register('postalCode')}
                    />
                  </div>

                  <Input
                    label="Country"
                    placeholder="Country"
                    error={errors.country?.message}
                    {...register('country')}
                  />

                  <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="Enter your phone number"
                    icon={<Phone size={18} />}
                    error={errors.phone?.message}
                    {...register('phone')}
                  />
                </div>

                <div className="flex justify-end mt-6">
                  <Button
                    type="button"
                    onClick={() => setStep(2)}
                  >
                    Continue to Payment
                  </Button>
                </div>
              </Card>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <CreditCard className="mr-2" size={24} />
                  Payment Method
                </h2>

                <div className="space-y-4">
                  <label className="flex items-center space-x-3 p-4 border border-border-light dark:border-border-dark rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      value="card"
                      defaultChecked
                      {...register('paymentMethod')}
                      className="w-4 h-4 text-primary"
                    />
                    <div className="flex-1">
                      <p className="font-medium">Credit / Debit Card</p>
                      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                        Pay securely with your card
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <span className="text-2xl">💳</span>
                    </div>
                  </label>

                  <label className="flex items-center space-x-3 p-4 border border-border-light dark:border-border-dark rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      value="paypal"
                      {...register('paymentMethod')}
                      className="w-4 h-4 text-primary"
                    />
                    <div className="flex-1">
                      <p className="font-medium">PayPal</p>
                      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                        Pay with your PayPal account
                      </p>
                    </div>
                    <span className="text-2xl">📧</span>
                  </label>

                  <label className="flex items-center space-x-3 p-4 border border-border-light dark:border-border-dark rounded-lg cursor-pointer hover:border-primary transition-colors">
                    <input
                      type="radio"
                      value="cash"
                      {...register('paymentMethod')}
                      className="w-4 h-4 text-primary"
                    />
                    <div className="flex-1">
                      <p className="font-medium">Cash on Delivery</p>
                      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                        Pay when you receive your order
                      </p>
                    </div>
                    <span className="text-2xl">💵</span>
                  </label>
                </div>

                <div className="flex justify-between mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={() => setStep(3)}
                  >
                    Review Order
                  </Button>
                </div>
              </Card>
            )}

            {/* Step 3: Review Order */}
            {step === 3 && (
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-6">Review Your Order</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium mb-3">Items</h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.product.id} className="flex justify-between text-sm">
                          <span>
                            {item.product.name} x {item.quantity}
                          </span>
                          <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-border-light dark:border-border-dark pt-4">
                    <h3 className="font-medium mb-3">Shipping Address</h3>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {user?.name}<br />
                      {user?.address}<br />
                      {user?.phone}
                    </p>
                  </div>

                  <div className="border-t border-border-light dark:border-border-dark pt-4">
                    <div className="flex justify-between mb-2">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Shipping</span>
                      <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span>Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                      <span>Total</span>
                      <span className="text-primary">${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </Button>
                  <Button type="submit">
                    Place Order
                  </Button>
                </div>
              </Card>
            )}
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4">
              {items.slice(0, 3).map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="truncate flex-1">
                    {item.product.name} x {item.quantity}
                  </span>
                  <span className="ml-4">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              {items.length > 3 && (
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                  +{items.length - 3} more items
                </p>
              )}
            </div>

            <div className="border-t border-border-light dark:border-border-dark pt-4">
              <div className="flex justify-between mb-2 text-sm">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2 text-sm">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between mb-2 text-sm">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold mt-4 pt-4 border-t border-border-light dark:border-border-dark">
                <span>Total</span>
                <span className="text-primary">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};