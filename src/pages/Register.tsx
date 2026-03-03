// src/pages/Register.tsx
import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Lock, Phone, MapPin, UserPlus } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { registerSchema, RegisterFormData } from '../utils/validation';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser, isLoading, error, isAuthenticated } = useAuth();
  
  const { register, handleSubmit, formState: { errors }, watch } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: 'onSubmit', // Only validate on submit
    reValidateMode: 'onChange', // Re-validate on change after submission
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      address: '',
      phone: '',
    }
  });

  // Watch password for strength indicator
  const password = watch('password');

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: RegisterFormData) => {
    await registerUser(data);
  };

  // Password strength checker
  const getPasswordStrength = (pass: string): { strength: number; message: string } => {
    if (!pass) return { strength: 0, message: '' };
    
    let strength = 0;
    if (pass.length >= 6) strength += 1;
    if (/[A-Z]/.test(pass)) strength += 1;
    if (/[0-9]/.test(pass)) strength += 1;
    if (/[^A-Za-z0-9]/.test(pass)) strength += 1;
    
    const messages = ['Weak', 'Fair', 'Good', 'Strong'];
    return { strength, message: messages[strength - 1] || 'Very Weak' };
  };

  const passwordStrength = getPasswordStrength(password || '');

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">Create Account</h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark">
            Join ShopHub today and start shopping
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              icon={<User size={18} />}
              error={errors.name?.message}
              disabled={isLoading}
              {...register('name')}
            />

            {/* Email */}
            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              icon={<Mail size={18} />}
              error={errors.email?.message}
              disabled={isLoading}
              {...register('email')}
            />

            {/* Password */}
            <div className="space-y-1">
              <Input
                label="Password"
                type="password"
                placeholder="Create a password"
                icon={<Lock size={18} />}
                error={errors.password?.message}
                disabled={isLoading}
                {...register('password')}
              />
              {password && password.length > 0 && (
                <div className="mt-1">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${
                          passwordStrength.strength <= 1 ? 'bg-red-500 w-1/4' :
                          passwordStrength.strength === 2 ? 'bg-yellow-500 w-2/4' :
                          passwordStrength.strength === 3 ? 'bg-blue-500 w-3/4' :
                          'bg-green-500 w-full'
                        }`}
                      />
                    </div>
                    <span className={`text-xs ${
                      passwordStrength.strength <= 1 ? 'text-red-500' :
                      passwordStrength.strength === 2 ? 'text-yellow-500' :
                      passwordStrength.strength === 3 ? 'text-blue-500' :
                      'text-green-500'
                    }`}>
                      {passwordStrength.message}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-1">
                    Password must be at least 6 characters with 1 uppercase letter and 1 number
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              icon={<Lock size={18} />}
              error={errors.confirmPassword?.message}
              disabled={isLoading}
              {...register('confirmPassword')}
            />

            {/* Phone Number */}
            <Input
              label="Phone Number"
              type="tel"
              placeholder="Enter your phone number"
              icon={<Phone size={18} />}
              error={errors.phone?.message}
              disabled={isLoading}
              {...register('phone')}
            />

            {/* Address */}
            <Input
              label="Address"
              placeholder="Enter your address"
              icon={<MapPin size={18} />}
              error={errors.address?.message}
              disabled={isLoading}
              {...register('address')}
            />
          </div>

          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <Button 
            type="submit" 
            fullWidth
            disabled={isLoading}
            size="lg"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating account...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <UserPlus size={20} className="mr-2" />
                Create Account
              </span>
            )}
          </Button>
        </form>

        <p className="text-sm text-center mt-6 text-text-secondary-light dark:text-text-secondary-dark">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline font-medium">
            Sign in
          </Link>
        </p>
      </Card>
    </div>
  );
};