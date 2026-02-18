import type { ReactNode } from 'react';
import type { User } from '../../types/index.ts';
import { NavBar } from './NavBar.tsx';

interface PageShellProps {
  children: ReactNode;
  currentUser: User;
}

export function PageShell({ children, currentUser }: PageShellProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <NavBar currentUser={currentUser} />
      <main id="main-content" className="max-w-[1440px] mx-auto px-8 py-6">
        {children}
      </main>
    </div>
  );
}
