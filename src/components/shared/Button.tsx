import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: ReactNode;
}

const variantClasses = {
  primary: 'bg-hilti-red text-white hover:bg-hilti-red-dark',
  secondary: 'bg-white text-charcoal border border-gray-300 hover:bg-gray-100',
  ghost: 'bg-transparent text-hilti-red hover:underline',
} as const;

export function Button({ variant = 'primary', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
