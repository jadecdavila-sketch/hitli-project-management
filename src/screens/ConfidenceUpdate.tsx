import { useState } from 'react';
import type { AppState, AppAction } from '../hooks/use-app-state.ts';
import { Card } from '../components/shared/Card.tsx';
import { ConfidenceScore } from '../components/shared/ConfidenceScore.tsx';
import { RiskFlag } from '../components/shared/RiskFlag.tsx';
import { AvatarGroup } from '../components/shared/AvatarGroup.tsx';
import { TaskChecklist } from '../components/shared/TaskChecklist.tsx';
import { Button } from '../components/shared/Button.tsx';
import { ConfidenceSlider } from '../components/confidence/ConfidenceSlider.tsx';
import { StagePipeline } from '../components/pipeline/StagePipeline.tsx';
import { getConfidenceColor } from '../tokens/design-tokens.ts';
import { stages, mayaChen, project } from '../data/mock-data.ts';

interface ConfidenceUpdateProps {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

export function ConfidenceUpdate({ state, dispatch }: ConfidenceUpdateProps) {
  const [showSlider, setShowSlider] = useState(false);
  const stage4 = stages[3]!;
  const displayValue = showSlider || state.hasUpdatedConfidence ? state.sliderValue : state.confidenceValue;
  const flagLevel = getConfidenceColor(state.hasUpdatedConfidence ? state.confidenceValue : displayValue).flag;

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-xl font-bold text-charcoal">{project.name}</h1>
        <p className="text-sm text-gray-400 mt-0.5">
          {project.timeline.start} &ndash; {project.timeline.end}
        </p>
      </div>

      <StagePipeline
        stages={stages}
        currentConfidence={state.hasUpdatedConfidence ? state.confidenceValue : state.sliderValue}
      />

      <Card>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-charcoal mb-1">
              Stage 4: Design & Development
            </h2>
            <p className="text-sm text-gray-700">
              Assigned to: {stage4.assignees.map((u) => u.name).join(', ')}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Deadline: {stage4.deadline} &middot; {stage4.daysRemaining} days remaining
            </p>
          </div>
          <AvatarGroup users={stage4.assignees} />
        </div>

        <div className="flex items-center gap-4 mb-6">
          <ConfidenceScore
            value={state.hasUpdatedConfidence ? state.confidenceValue : displayValue}
            size="lg"
          />
          <RiskFlag level={flagLevel} />
        </div>

        {!showSlider && !state.hasUpdatedConfidence && (
          <Button onClick={() => setShowSlider(true)}>
            Update Confidence
          </Button>
        )}

        {showSlider && !state.hasUpdatedConfidence && (
          <div className="mt-4 p-4 bg-gray-100 rounded-md space-y-4">
            <ConfidenceSlider
              value={state.sliderValue}
              onChange={(v) => dispatch({ type: 'UPDATE_SLIDER', value: v })}
              onCommit={() => dispatch({ type: 'COMMIT_CONFIDENCE' })}
            />
            <p className="text-xs text-gray-400">
              Drag the slider and release to confirm your confidence update.
            </p>
          </div>
        )}

        {state.hasUpdatedConfidence && (
          <div className="mt-4 space-y-4">
            <div className="p-3 bg-status-yellow-light border border-status-yellow rounded-md text-sm">
              Confidence updated from 78% to {state.confidenceValue}%. Alert sent to project lead.
            </div>
            <div>
              <label htmlFor="what-changed" className="block text-sm font-semibold text-charcoal mb-1.5">
                What changed? <span className="text-status-red">*</span>
              </label>
              <textarea
                id="what-changed"
                value={state.whatChangedText}
                onChange={(e) => dispatch({ type: 'SET_WHAT_CHANGED', text: e.target.value })}
                placeholder="Describe what changed and why confidence dropped..."
                required
                className="w-full text-sm border border-gray-200 rounded-md p-3 resize-y min-h-[80px] focus:outline-none focus:ring-2 focus:ring-hilti-red focus:border-transparent"
                aria-describedby="what-changed-help"
              />
              <p id="what-changed-help" className="text-xs text-gray-400 mt-1">
                {mayaChen.name}'s note will be visible to the project lead and included in escalation reports.
              </p>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="text-base font-semibold text-charcoal mb-3">Task Checklist</h2>
        <TaskChecklist tasks={stage4.tasks} />
      </Card>
    </div>
  );
}
