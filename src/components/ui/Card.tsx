import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
  return (
    <div className={`glass-card p-6 ${hover ? 'transition-transform hover:scale-[1.02] cursor-pointer' : ''} ${className}`}>
      {children}
    </div>
  );
};
