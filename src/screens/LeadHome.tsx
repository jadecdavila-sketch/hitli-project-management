import type { AppState, AppAction } from '../hooks/use-app-state.ts';
import { Card } from '../components/shared/Card.tsx';
import { RiskFlag } from '../components/shared/RiskFlag.tsx';
import { Button } from '../components/shared/Button.tsx';
import { ConfidenceScore } from '../components/shared/ConfidenceScore.tsx';
import {
  davidProjects,
  actionItems,
  pendingApprovals,
  upcomingDeadlines,
  teamCapacity,
} from '../data/mock-data.ts';

interface LeadHomeProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export function LeadHome({ state, dispatch }: LeadHomeProps) {
  const projects = davidProjects.map((p) =>
    p.id === 'p1' && state.hasUpdatedConfidence
      ? { ...p, confidence: Math.round((92 + 88 + 85 + state.confidenceValue) / 4), flagLevel: 'yellow' as const }
      : p
  ).sort((a, b) => a.confidence - b.confidence);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-charcoal">Good morning, David</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {projects.length} active projects &middot; {actionItems.filter((a) => a.isNew).length} items need attention
          </p>
        </div>
      </div>

      <ActionsFeed state={state} dispatch={dispatch} />

      <ProjectsGrid projects={projects} dispatch={dispatch} />

      <div className="grid grid-cols-3 gap-6">
        <ApprovalsQueue />
        <DeadlinesPanel />
        <TeamCapacityPanel />
      </div>
    </div>
  );
}

// --- Actions Feed ---

function ActionsFeed({ state, dispatch }: { state: AppState; dispatch: React.Dispatch<AppAction> }) {
  const items = actionItems.map((item) =>
    item.id === 'ai1' && state.hasUpdatedConfidence
      ? { ...item, title: `Confidence dropped to ${state.confidenceValue}% on Stage 4: Design & Development`, detail: state.whatChangedText || item.detail }
      : item
  );

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-charcoal">Action Items</h2>
        <span className="text-xs text-gray-400">{items.filter((i) => i.isNew).length} new</span>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex items-start gap-3 p-3 rounded-md border transition-colors ${
              item.isNew ? 'border-status-yellow bg-status-yellow-light/30' : 'border-gray-100 bg-white'
            }`}
          >
            <div className="flex-shrink-0 mt-0.5">
              <ActionIcon type={item.type} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-charcoal">{item.title}</p>
                <RiskFlag level={item.flagLevel} />
              </div>
              <p className="text-xs text-gray-700 mt-0.5">{item.projectName}</p>
              <p className="text-xs text-gray-400 mt-1 italic">"{item.detail}"</p>
            </div>
            <div className="flex-shrink-0 flex flex-col items-end gap-1.5">
              <span className="text-[10px] text-gray-400 whitespace-nowrap">{item.timeAgo}</span>
              {item.id === 'ai1' && (
                <Button
                  variant="primary"
                  className="text-xs px-2.5 py-1"
                  onClick={() => dispatch({ type: 'NAVIGATE', screen: 3 })}
                >
                  View Project
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ActionIcon({ type }: { type: string }) {
  const icons: Record<string, { icon: string; color: string }> = {
    'confidence-drop': { icon: '\u25BC', color: 'text-status-yellow' },
    'approval-needed': { icon: '\u270B', color: 'text-status-yellow' },
    'overdue-task': { icon: '\u23F0', color: 'text-status-red' },
    'deadline-warning': { icon: '\u23F1', color: 'text-gray-400' },
  };
  const config = icons[type] ?? { icon: '\u2022', color: 'text-gray-400' };
  return <span className={`text-base ${config.color}`} aria-hidden="true">{config.icon}</span>;
}

// --- Projects Grid ---

function ProjectsGrid({ projects, dispatch }: { projects: typeof davidProjects; dispatch: React.Dispatch<AppAction> }) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-charcoal">My Projects</h2>
        <span className="text-xs text-gray-400">Sorted by confidence (lowest first)</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" aria-label="Active projects">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-2 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">Project</th>
              <th className="text-left py-2 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">Current Stage</th>
              <th className="text-center py-2 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">Confidence</th>
              <th className="text-center py-2 pr-4 text-xs font-semibold text-gray-400 uppercase tracking-wide">Status</th>
              <th className="text-right py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr
                key={p.id}
                className={`border-b border-gray-50 transition-colors ${
                  p.isHighlighted ? 'bg-status-yellow-light/30' : 'hover:bg-gray-100'
                } ${p.id === 'p1' ? 'cursor-pointer' : ''}`}
                onClick={() => { if (p.id === 'p1') dispatch({ type: 'NAVIGATE', screen: 3 }); }}
              >
                <td className="py-3 pr-4">
                  <span className="font-medium text-charcoal">{p.name}</span>
                </td>
                <td className="py-3 pr-4 text-gray-700">
                  <span className="text-[10px] text-gray-400 mr-1">S{p.stageNumber}</span>
                  {p.currentStage}
                </td>
                <td className="py-3 pr-4 text-center">
                  <ConfidenceScore value={p.confidence} size="sm" />
                </td>
                <td className="py-3 pr-4 text-center">
                  <RiskFlag level={p.flagLevel} />
                </td>
                <td className="py-3 text-right text-gray-400 text-xs">{p.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

// --- Approvals Queue ---

function ApprovalsQueue() {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-charcoal">Approvals Waiting on Me</h2>
        <span className="bg-hilti-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
          {pendingApprovals.length}
        </span>
      </div>
      <ul className="space-y-3 list-none p-0 m-0">
        {pendingApprovals.map((a) => (
          <li key={a.id} className="flex items-start gap-2.5">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-semibold flex-shrink-0 mt-0.5"
              style={{ backgroundColor: a.submittedBy.avatarColor }}
              aria-hidden="true"
            >
              {a.submittedBy.initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-charcoal truncate">{a.documentName}</p>
              <p className="text-xs text-gray-400 truncate">{a.projectName} &middot; {a.timeAgo}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// --- Deadlines Panel ---

function DeadlinesPanel() {
  return (
    <Card>
      <h2 className="text-sm font-semibold text-charcoal mb-3">Upcoming Deadlines</h2>
      <ul className="space-y-2.5 list-none p-0 m-0">
        {upcomingDeadlines.map((d) => (
          <li key={d.id} className="flex items-center justify-between text-sm">
            <div className="min-w-0 flex-1">
              <p className="text-charcoal font-medium truncate">{d.task}</p>
              <p className="text-xs text-gray-400 truncate">{d.projectName}</p>
            </div>
            <div className="text-right flex-shrink-0 ml-3">
              <span className={`text-xs font-semibold tabular-nums ${d.daysLeft <= 14 ? 'text-status-yellow' : 'text-gray-400'}`}>
                {d.daysLeft}d
              </span>
              <p className="text-[10px] text-gray-400">{d.dueDate}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// --- Team Capacity Panel ---

const capacityConfig = {
  available: { label: 'Available', bg: 'bg-status-green', barBg: 'bg-status-green-light' },
  busy: { label: 'Busy', bg: 'bg-status-yellow', barBg: 'bg-status-yellow-light' },
  overloaded: { label: 'Overloaded', bg: 'bg-status-red', barBg: 'bg-hilti-red-light' },
} as const;

function TeamCapacityPanel() {
  return (
    <Card>
      <h2 className="text-sm font-semibold text-charcoal mb-3">Team Capacity</h2>
      <ul className="space-y-2.5 list-none p-0 m-0">
        {teamCapacity.map((m) => {
          const config = capacityConfig[m.status];
          return (
            <li key={m.user.id} className="flex items-center gap-2.5">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[9px] font-semibold flex-shrink-0"
                style={{ backgroundColor: m.user.avatarColor }}
                aria-hidden="true"
              >
                {m.user.initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs font-medium text-charcoal truncate">{m.user.name}</span>
                  <span className={`text-[10px] font-semibold ${m.status === 'overloaded' ? 'text-status-red' : m.status === 'busy' ? 'text-status-yellow' : 'text-status-green'}`}>
                    {m.activeProjects}p / {m.openTasks}t
                  </span>
                </div>
                <div className={`h-1.5 rounded-full ${config.barBg}`}>
                  <div
                    className={`h-full rounded-full ${config.bg} transition-all`}
                    style={{ width: `${Math.min(100, (m.openTasks / 10) * 100)}%` }}
                    role="meter"
                    aria-label={`${m.user.name}: ${config.label}`}
                    aria-valuenow={m.openTasks}
                    aria-valuemin={0}
                    aria-valuemax={10}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
