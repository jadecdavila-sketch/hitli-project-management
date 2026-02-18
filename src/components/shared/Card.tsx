import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  highlighted?: boolean;
}

export function Card({ children, className = '', highlighted = false }: CardProps) {
  return (
    <section
      className={`bg-white rounded-lg shadow-card p-6 ${highlighted ? 'ring-2 ring-status-yellow' : ''} ${className}`}
    >
      {children}
    </section>
  );
}
