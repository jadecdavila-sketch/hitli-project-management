import type { Stage } from '../../types/index.ts';
import { getConfidenceTailwind } from '../../tokens/design-tokens.ts';

interface StagePipelineProps {
  stages: Stage[];
  currentConfidence: number;
  onStageClick?: (stageId: number) => void;
}

export function StagePipeline({ stages, currentConfidence, onStageClick }: StagePipelineProps) {
  return (
    <div className="flex items-start gap-1 overflow-x-auto p-1" role="list" aria-label="Project stages">
      {stages.map((stage, index) => {
        const confidence = stage.id === 4 ? currentConfidence : stage.confidence;
        const colors = confidence !== null ? getConfidenceTailwind(confidence) : null;
        const isClickable = stage.status === 'current' && onStageClick;

        return (
          <div key={stage.id} className="flex items-start flex-shrink-0" role="listitem">
            {index > 0 && (
              <div className="w-4 h-px bg-gray-300 mt-5 flex-shrink-0" aria-hidden="true" />
            )}
            <button
              onClick={() => isClickable && onStageClick(stage.id)}
              disabled={!isClickable}
              className={`flex flex-col items-center w-[130px] p-2 rounded-md transition-all text-center
                ${stage.status === 'current' ? 'ring-2 ring-status-yellow bg-status-yellow-light animate-pulse' : ''}
                ${stage.status === 'completed' ? 'bg-status-green-light' : ''}
                ${stage.status === 'future' ? 'bg-gray-100 opacity-50' : ''}
                ${isClickable ? 'cursor-pointer hover:shadow-card-hover' : 'cursor-default'}
              `}
              aria-label={`Stage ${stage.id}: ${stage.name}${confidence !== null ? `, ${confidence}% confidence` : ''}`}
            >
              <div className="text-[10px] text-gray-400 mb-1">Stage {stage.id}</div>
              <div className="text-xs font-semibold text-charcoal leading-tight mb-1.5">
                {stage.name}
              </div>
              {stage.status === 'completed' && (
                <div className="flex items-center gap-1">
                  <span className="text-status-green text-xs">&#10003;</span>
                  <span className={`text-sm font-bold tabular-nums ${colors?.text ?? ''}`}>
                    {confidence}%
                  </span>
                </div>
              )}
              {stage.status === 'current' && confidence !== null && (
                <div className="flex items-center gap-1">
                  <span className="text-status-yellow text-xs">&#9888;</span>
                  <span className={`text-sm font-bold tabular-nums ${colors?.text ?? ''}`}>
                    {confidence}%
                  </span>
                </div>
              )}
              {stage.status === 'future' && (
                <span className="text-xs text-gray-400">&mdash;</span>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
