// src/pages/Profile.tsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Phone, MapPin, Lock, Save } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';
import { profileSchema, ProfileFormData } from '../utils/validation';

export const Profile: React.FC = () => {
  const { user, updateProfile, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      address: user?.address || '',
      phone: user?.phone || '',
      currentPassword: '',
      newPassword: '',
    }
  });

  const onSubmit = async (data: ProfileFormData) => {
    // data now has all required string fields with defaults
    await updateProfile(data);
    setSuccessMessage('Profile updated successfully!');
    setIsEditing(false);
    
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Sidebar */}
        <div className="lg:col-span-1">
          <Card className="p-6 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
              <User size={40} className="text-white" />
            </div>
            <h2 className="text-xl font-semibold mb-2">{user.name}</h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
              {user.email}
            </p>
            <div className="space-y-2 text-left">
              <div className="flex items-center space-x-2 text-sm">
                <Mail size={16} className="text-primary" />
                <span>{user.email}</span>
              </div>
              {user.phone && (
                <div className="flex items-center space-x-2 text-sm">
                  <Phone size={16} className="text-primary" />
                  <span>{user.phone}</span>
                </div>
              )}
              {user.address && (
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin size={16} className="text-primary" />
                  <span>{user.address}</span>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Profile Information</h2>
              {!isEditing && (
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </div>

            {successMessage && (
              <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg">
                {successMessage}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                icon={<User size={18} />}
                disabled={!isEditing}
                error={errors.name?.message}
                {...register('name')}
              />

              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                icon={<Mail size={18} />}
                disabled={!isEditing}
                error={errors.email?.message}
                {...register('email')}
              />

              <Input
                label="Phone Number"
                type="tel"
                placeholder="Enter your phone number"
                icon={<Phone size={18} />}
                disabled={!isEditing}
                error={errors.phone?.message}
                {...register('phone')}
              />

              <Input
                label="Address"
                placeholder="Enter your address"
                icon={<MapPin size={18} />}
                disabled={!isEditing}
                error={errors.address?.message}
                {...register('address')}
              />

              {isEditing && (
                <>
                  <div className="border-t border-border-light dark:border-border-dark pt-6">
                    <h3 className="font-medium mb-4 flex items-center">
                      <Lock size={18} className="mr-2" />
                      Change Password (Optional)
                    </h3>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-4">
                      Leave blank if you don't want to change your password
                    </p>

                    <Input
                      label="Current Password"
                      type="password"
                      placeholder="Enter current password"
                      icon={<Lock size={18} />}
                      {...register('currentPassword')}
                    />

                    <Input
                      label="New Password"
                      type="password"
                      placeholder="Enter new password"
                      icon={<Lock size={18} />}
                      {...register('newPassword')}
                    />
                  </div>

                  <div className="flex justify-end space-x-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isLoading}
                    >
                      <Save size={18} className="mr-2" />
                      {isLoading ? 'Saving...' : 'Save Changes'}
                    </Button>
                  </div>
                </>
              )}
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};