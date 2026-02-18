import type { AppState, AppAction } from '../hooks/use-app-state.ts';
import { Breadcrumb } from '../components/layout/Breadcrumb.tsx';
import { Card } from '../components/shared/Card.tsx';
import { ConfidenceScore } from '../components/shared/ConfidenceScore.tsx';
import { RiskFlag } from '../components/shared/RiskFlag.tsx';
import { AvatarGroup } from '../components/shared/AvatarGroup.tsx';
import { TaskChecklist } from '../components/shared/TaskChecklist.tsx';
import { Button } from '../components/shared/Button.tsx';
import { DiagnosticCard } from '../components/diagnostics/DiagnosticCard.tsx';
import { getConfidenceColor } from '../tokens/design-tokens.ts';
import { stages, mayaChen } from '../data/mock-data.ts';

interface StageDetailProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export function StageDetail({ state, dispatch }: StageDetailProps) {
  const stage4 = stages[3]!;
  const confidence = state.hasUpdatedConfidence ? state.confidenceValue : 78;
  const flagLevel = getConfidenceColor(confidence).flag;

  return (
    <div className="space-y-6 pb-20">
      <Breadcrumb
        items={[
          { label: 'Projects', onClick: () => dispatch({ type: 'NAVIGATE', screen: 3 }) },
          { label: 'Sales Onboarding Program Redesign', onClick: () => dispatch({ type: 'NAVIGATE', screen: 3 }) },
          { label: 'Stage 4: Design & Development' },
        ]}
      />

      <Card>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-charcoal mb-1">
              Stage 4: Design & Development
            </h1>
            <p className="text-sm text-gray-700">
              Deadline: {stage4.deadline} &middot; {stage4.daysRemaining} days remaining
            </p>
          </div>
          <div className="flex items-center gap-3">
            <ConfidenceScore value={confidence} size="lg" />
            <RiskFlag level={flagLevel} />
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-700">Assigned:</span>
            <AvatarGroup users={stage4.assignees} />
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={() => {}}>
              Add Risk Note
            </Button>
            <Button variant="secondary" onClick={() => {}}>
              Adjust Timeline
            </Button>
            <Button onClick={() => dispatch({ type: 'OPEN_ESCALATION_MODAL' })}>
              Escalate to Sponsor
            </Button>
          </div>
        </div>
      </Card>

      {state.hasUpdatedConfidence && state.whatChangedText && (
        <Card className="border-l-4 border-l-status-yellow">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">What Changed</h2>
          <blockquote className="text-sm text-charcoal italic leading-relaxed border-none m-0 p-0">
            "{state.whatChangedText}"
          </blockquote>
          <p className="text-xs text-gray-400 mt-2">
            &mdash; {mayaChen.name} &middot; 10 min ago
          </p>
        </Card>
      )}

      <Card>
        <h2 className="text-base font-semibold text-charcoal mb-4">Diagnostic Check</h2>
        <div className="space-y-3">
          {state.diagnosticPrompts.map((prompt) => (
            <DiagnosticCard
              key={prompt.id}
              prompt={prompt}
              onToggle={(id) => dispatch({ type: 'TOGGLE_DIAGNOSTIC', id })}
              onResponseChange={(id, response) =>
                dispatch({ type: 'SET_DIAGNOSTIC_RESPONSE', id, response })
              }
            />
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="text-base font-semibold text-charcoal mb-3">Task Breakdown</h2>
        <TaskChecklist tasks={stage4.tasks} />
      </Card>

    </div>
  );
}
