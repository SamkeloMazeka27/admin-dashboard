// src/components/layout/Sidebar.tsx - FIXED
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  Settings,
  BarChart3,
  Menu,
  X
} from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Users, label: 'Users', href: '/users' },
  { icon: ShoppingCart, label: 'Orders', href: '/orders' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-light-card dark:bg-dark-card rounded-lg shadow-md"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed left-0 top-0 h-full bg-light-card dark:bg-dark-card border-r border-light-border dark:border-dark-border
          transition-all duration-300 z-40
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <Link 
            to="/"
            className={`
              h-16 flex items-center border-b border-light-border dark:border-dark-border
              ${isCollapsed ? 'justify-center' : 'px-6'}
            `}
          >
            {isCollapsed ? (
              <span className="text-2xl font-bold text-light-primary dark:text-dark-primary">A</span>
            ) : (
              <span className="text-xl font-bold bg-gradient-to-r from-light-primary to-light-accent dark:from-dark-primary dark:to-dark-accent bg-clip-text text-transparent">
                AdminHub
              </span>
            )}
          </Link>

          {/* Navigation */}
          <nav className="flex-1 py-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href;
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`
                    flex items-center px-6 py-3 text-light-text-secondary dark:text-dark-text-secondary
                    hover:text-light-primary dark:hover:text-dark-primary hover:bg-light-primary/5 dark:hover:bg-dark-primary/5
                    transition-all duration-300
                    ${isCollapsed ? 'justify-center' : 'space-x-4'}
                    ${isActive ? 'text-light-primary dark:text-dark-primary bg-light-primary/5 dark:bg-dark-primary/5' : ''}
                  `}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <Icon size={20} />
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Collapse toggle (desktop only) */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block m-4 p-2 text-light-text-secondary dark:text-dark-text-secondary hover:text-light-primary dark:hover:text-dark-primary"
          >
            <Menu size={20} />
          </button>
        </div>
      </aside>
    </>
  );
};