interface ScreenNavProps {
  current: number;
  total: number;
  onNext: () => void;
  onBack: () => void;
  nextLabel?: string;
}

const screenNames = [
  'Confidence Update',
  'Transition',
  'Lead Home',
  'Project Dashboard',
  'Stage Detail',
];

export function ScreenNav({ current, total, onNext, onBack, nextLabel }: ScreenNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-8 py-3 flex items-center justify-between shadow-card z-50">
      <div className="flex items-center gap-3">
        <button
          onClick={onBack}
          disabled={current === 0}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          aria-label="Go to previous screen"
        >
          Back
        </button>
        <span className="text-sm text-gray-400">
          Screen {current + 1} of {total}: {screenNames[current]}
        </span>
      </div>
      {current < total - 1 && (
        <button
          onClick={onNext}
          className="px-4 py-2 text-sm font-medium text-white bg-hilti-red rounded-md hover:bg-hilti-red-dark transition-colors"
          aria-label="Go to next screen"
        >
          {nextLabel ?? 'Next Screen'}
        </button>
      )}
    </div>
  );
}
