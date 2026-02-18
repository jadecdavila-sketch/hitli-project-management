import { useEffect, useState } from 'react';
import type { AppAction } from '../hooks/use-app-state.ts';

interface TransitionProps {
  confidenceValue: number;
  dispatch: React.Dispatch<AppAction>;
}

const DURATION_MS = 5000;

export function Transition({ confidenceValue, dispatch }: TransitionProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();

    const frame = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(elapsed / DURATION_MS, 1);
      setProgress(pct);

      if (pct < 1) {
        requestAnimationFrame(frame);
      } else {
        dispatch({ type: 'NAVIGATE', screen: 2 });
      }
    };

    const id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [dispatch]);

  return (
    <div className="flex items-center justify-center min-h-[70vh] pb-20">
      <div className="max-w-lg text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-status-yellow-light text-status-yellow text-xs font-semibold rounded-md">
            <span aria-hidden="true">&#9888;</span> Alert Triggered
          </div>

          <h1 className="text-2xl font-bold text-charcoal leading-snug">
            Maya updated confidence to {confidenceValue}%.
          </h1>

          <p className="text-base text-gray-700 leading-relaxed">
            The system detected a drop below the 70% threshold and automatically
            notified <span className="font-semibold">David Park</span>, the Project Lead.
          </p>

          <p className="text-sm text-gray-400">
            Loading David's dashboard...
          </p>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
          <div
            className="h-full bg-hilti-red rounded-full transition-none"
            style={{ width: `${progress * 100}%` }}
            role="progressbar"
            aria-valuenow={Math.round(progress * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Loading David's dashboard"
          />
        </div>

        <button
          onClick={() => dispatch({ type: 'NAVIGATE', screen: 2 })}
          className="text-sm text-gray-400 hover:text-charcoal transition-colors bg-transparent border-none cursor-pointer"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
