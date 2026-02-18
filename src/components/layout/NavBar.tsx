import type { User } from '../../types/index.ts';

interface NavBarProps {
  currentUser: User;
}

export function NavBar({ currentUser }: NavBarProps) {
  return (
    <nav className="bg-charcoal flex items-center justify-between px-6 py-3" aria-label="Main navigation">
      <div className="flex items-center gap-6">
        <img src={`${import.meta.env.BASE_URL}hilti.svg`} alt="Hilti" className="h-7" />
        <span className="text-gray-400 text-sm font-medium">Confidence PM</span>
      </div>
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold"
          style={{ backgroundColor: currentUser.avatarColor }}
          aria-hidden="true"
        >
          {currentUser.initials}
        </div>
        <span className="text-white text-sm">{currentUser.name}</span>
      </div>
    </nav>
  );
}
