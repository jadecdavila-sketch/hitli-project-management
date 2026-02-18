import type { ProjectTask } from '../../types/index.ts';

interface TaskChecklistProps {
  tasks: ProjectTask[];
}

const statusIcons: Record<ProjectTask['status'], { icon: string; label: string; className: string }> = {
  'completed': { icon: '\u2705', label: 'Completed', className: 'text-status-green' },
  'in-progress': { icon: '\u23F3', label: 'In progress', className: 'text-status-yellow' },
  'blocked': { icon: '\u23F3', label: 'Blocked', className: 'text-status-red' },
  'not-started': { icon: '\u25CB', label: 'Not started', className: 'text-gray-400' },
};

export function TaskChecklist({ tasks }: TaskChecklistProps) {
  return (
    <ul className="space-y-2 list-none p-0 m-0" aria-label="Task checklist">
      {tasks.map((task) => {
        const status = statusIcons[task.status];
        return (
          <li key={task.id} className="flex items-center gap-2.5 text-sm">
            <span aria-label={status.label} className={status.className}>
              {status.icon}
            </span>
            <span className={task.status === 'completed' ? 'text-gray-400 line-through' : 'text-charcoal'}>
              {task.title}
            </span>
            {task.status === 'blocked' && (
              <span className="text-[10px] text-status-red font-medium bg-hilti-red-light px-1.5 py-0.5 rounded-sm">
                blocked
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
