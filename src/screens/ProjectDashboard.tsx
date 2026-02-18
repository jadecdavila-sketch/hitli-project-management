import type { AppState, AppAction } from '../hooks/use-app-state.ts';
import { Card } from '../components/shared/Card.tsx';
import { ConfidenceScore } from '../components/shared/ConfidenceScore.tsx';
import { RiskFlag } from '../components/shared/RiskFlag.tsx';
import { StagePipeline } from '../components/pipeline/StagePipeline.tsx';
import { ConfidenceTrend } from '../components/chart/ConfidenceTrend.tsx';
import { Button } from '../components/shared/Button.tsx';
import { getConfidenceColor } from '../tokens/design-tokens.ts';
import { project, mayaChen } from '../data/mock-data.ts';

interface ProjectDashboardProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const docStatusIcons: Record<string, string> = {
  approved: '\u2705',
  pending: '\u23F3',
  'in-review': '\uD83D\uDD0D',
  draft: '\uD83D\uDCDD',
};

export function ProjectDashboard({ state, dispatch }: ProjectDashboardProps) {
  const overallConfidence = state.hasUpdatedConfidence
    ? Math.round((92 + 88 + 85 + state.confidenceValue) / 4)
    : project.overallConfidence;

  const flagLevel = getConfidenceColor(overallConfidence).flag;

  return (
    <div className="space-y-6 pb-20">
      <Card>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-charcoal mb-1">{project.name}</h1>
            <p className="text-sm text-gray-400">
              {project.timeline.start} &ndash; {project.timeline.end}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ConfidenceScore value={overallConfidence} size="lg" />
            <RiskFlag
              level={flagLevel}
              badge={state.escalationSent ? 'Action taken' : undefined}
            />
          </div>
        </div>
        <div className="flex gap-6 text-sm text-gray-700">
          <span>{project.stages.length} stages</span>
          <span>3 completed</span>
          <span>{project.teamSize} team members</span>
          <span>{project.pendingApprovals} pending approvals</span>
        </div>
      </Card>

      {state.hasUpdatedConfidence && !state.escalationSent && (
        <button
          onClick={() => dispatch({ type: 'NAVIGATE', screen: 4 })}
          className="w-full text-left bg-white border-l-4 border-l-status-yellow rounded-lg shadow-card p-4 flex items-start gap-4 hover:shadow-card-hover transition-shadow cursor-pointer border-t border-r border-b border-gray-100"
        >
          <div className="flex-shrink-0 mt-0.5">
            <RiskFlag level="yellow" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">
              Confidence dropped to {state.confidenceValue}% on Stage 4: Design & Development
            </p>
            <p className="text-xs text-gray-700 mt-0.5">
              Updated by {mayaChen.name} &middot; 10 min ago
            </p>
            {state.whatChangedText && (
              <p className="text-xs text-gray-400 mt-1 italic truncate">
                "{state.whatChangedText}"
              </p>
            )}
          </div>
          <div className="flex-shrink-0">
            <Button variant="primary" className="text-xs px-3 py-1.5" tabIndex={-1}>
              View Stage
            </Button>
          </div>
        </button>
      )}

      <Card>
        <h2 className="text-base font-semibold text-charcoal mb-4">Stage Pipeline</h2>
        <StagePipeline
          stages={project.stages}
          currentConfidence={state.hasUpdatedConfidence ? state.confidenceValue : 78}
          onStageClick={(id) => {
            if (id === 4) dispatch({ type: 'NAVIGATE', screen: 4 });
          }}
        />
      </Card>

      <Card>
        <h2 className="text-base font-semibold text-charcoal mb-4">Confidence Trend (30 Days)</h2>
        <ConfidenceTrend data={project.confidenceTrend} />
      </Card>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <h2 className="text-base font-semibold text-charcoal mb-3">Key Documents & Approvals</h2>
          <ul className="space-y-2 list-none p-0 m-0">
            {project.documents.map((doc) => (
              <li key={doc.id} className="flex items-center justify-between text-sm">
                <span className="text-charcoal">{doc.name}</span>
                <span className="text-gray-400 text-xs capitalize">
                  {docStatusIcons[doc.status] ?? ''} {doc.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-charcoal mb-3">Recent Activity</h2>
          <ul className="space-y-3 list-none p-0 m-0">
            {state.escalationSent && (
              <li className="text-sm border-l-2 border-l-hilti-red pl-3">
                <span className="text-charcoal">Escalation sent to Sarah Martinez re: SME availability</span>
                <span className="text-gray-400 block text-xs mt-0.5">Just now</span>
              </li>
            )}
            {project.activityLog.map((entry) => (
              <li key={entry.id} className="text-sm border-l-2 border-l-gray-200 pl-3">
                <span className="text-charcoal">{entry.message}</span>
                <span className="text-gray-400 block text-xs mt-0.5">{entry.timeAgo}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
