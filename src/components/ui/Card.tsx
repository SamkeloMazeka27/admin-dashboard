// src/components/ui/Card.tsx
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  onClick,
  hover = true 
}) => {
  return (
    <div 
      className={`card ${hover ? 'hover-lift' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};