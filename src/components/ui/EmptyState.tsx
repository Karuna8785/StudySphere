import React from 'react';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div
      className="card"
      style={{
        textAlign: 'center',
        padding: '2.5rem 1.5rem',
        background: 'var(--color-blush-light)',
      }}
    >
      <div style={{ display: 'inline-flex', padding: '0.85rem', borderRadius: '999px', background: 'var(--color-blush)', marginBottom: '0.85rem', color: 'var(--color-plum)' }}>
        {icon}
      </div>
      <h3 style={{ marginBottom: '0.4rem' }}>{title}</h3>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 440, margin: '0 auto 1rem' }}>
        {description}
      </p>
      {action}
    </div>
  );
}
