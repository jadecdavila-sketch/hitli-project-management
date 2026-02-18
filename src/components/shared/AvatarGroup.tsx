import type { User } from '../../types/index.ts';

interface AvatarGroupProps {
  users: User[];
  max?: number;
}

export function AvatarGroup({ users, max = 4 }: AvatarGroupProps) {
  const visible = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className="flex items-center -space-x-2" role="group" aria-label="Assigned team members">
      {visible.map((user) => (
        <div
          key={user.id}
          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold border-2 border-white"
          style={{ backgroundColor: user.avatarColor }}
          title={user.name}
          aria-label={user.name}
        >
          {user.initials}
        </div>
      ))}
      {remaining > 0 && (
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-gray-700 text-xs font-semibold bg-gray-200 border-2 border-white"
          aria-label={`${remaining} more team members`}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}
