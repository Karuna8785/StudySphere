import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'blush' | 'plum';
  className?: string;
  style?: React.CSSProperties;
}

export function Card({ children, variant = 'default', className = '', style }: CardProps) {
  const variantClass =
    variant === 'blush' ? 'card-blush' : variant === 'plum' ? 'card-plum' : '';
  return (
    <div className={`card ${variantClass} ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
