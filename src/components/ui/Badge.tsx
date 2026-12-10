import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blush' | 'plum' | 'success' | 'warning' | 'danger';
  className?: string;
}

export function Badge({ children, variant = 'blush', className = '' }: BadgeProps) {
  const variantClass = variant === 'blush' ? '' : `badge-${variant}`;
  return <span className={`badge ${variantClass} ${className}`.trim()}>{children}</span>;
}
