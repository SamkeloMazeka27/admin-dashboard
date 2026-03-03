// src/context/AuthContext.tsx
import React, { createContext, useEffect, useState } from 'react';
import { AuthContextType, User, RegisterFormData, ProfileFormData } from '../types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Ensure the user has all required fields
        const validatedUser: User = {
          id: parsedUser.id,
          name: parsedUser.name,
          email: parsedUser.email,
          role: parsedUser.role || 'user',
          address: parsedUser.address || '',
          phone: parsedUser.phone || '',
          avatar: parsedUser.avatar,
        };
        setUser(validatedUser);
      } catch (e) {
        console.error('Failed to parse user from localStorage');
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const foundUser = savedUsers.find((u: any) => u.email === email && u.password === password);
      
      if (foundUser) {
        // Create user object with all required fields
        const userWithoutPassword: User = {
          id: foundUser.id,
          name: foundUser.name,
          email: foundUser.email,
          role: foundUser.role || 'user',
          address: foundUser.address || '',
          phone: foundUser.phone || '',
          avatar: foundUser.avatar,
        };
        
        setUser(userWithoutPassword);
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (savedUsers.some((u: any) => u.email === data.email)) {
        throw new Error('Email already exists');
      }
      
      // Create new user with ALL required fields
      const newUser: User = {
        id: Date.now().toString(),
        name: data.name,
        email: data.email,
        password: data.password,
        address: data.address || '',
        phone: data.phone || '',
        role: 'user', // Explicitly set role
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
      };
      
      savedUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(savedUsers));
      
      // Create user without password for state
      const userWithoutPassword: User = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        address: newUser.address,
        phone: newUser.phone,
        avatar: newUser.avatar,
      };
      
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = async (data: ProfileFormData) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (!user) throw new Error('Not authenticated');
      
      const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = savedUsers.findIndex((u: any) => u.id === user.id);
      
      if (userIndex === -1) throw new Error('User not found');
      
      // Update user with all fields, ensuring role is preserved
      const updatedUser = {
        ...savedUsers[userIndex],
        name: data.name,
        email: data.email,
        address: data.address || '',
        phone: data.phone || '',
        role: savedUsers[userIndex].role || 'user',
      };
      
      // Update password if provided
      if (data.newPassword && data.newPassword.trim() !== '') {
        updatedUser.password = data.newPassword;
      }
      
      savedUsers[userIndex] = updatedUser;
      localStorage.setItem('users', JSON.stringify(savedUsers));
      
      // Create user without password for state
      const userWithoutPassword: User = {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        address: updatedUser.address || '',
        phone: updatedUser.phone || '',
        avatar: updatedUser.avatar,
      };
      
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      error,
      login,
      register,
      logout,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
};