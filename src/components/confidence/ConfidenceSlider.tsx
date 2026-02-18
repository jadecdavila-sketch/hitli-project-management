import * as Slider from '@radix-ui/react-slider';
import { getConfidenceColor } from '../../tokens/design-tokens.ts';

interface ConfidenceSliderProps {
  value: number;
  onChange: (value: number) => void;
  onCommit: () => void;
}

export function ConfidenceSlider({ value, onChange, onCommit }: ConfidenceSliderProps) {
  const color = getConfidenceColor(value);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-700 font-medium">Adjust confidence</span>
        <span
          className="text-lg font-bold tabular-nums transition-colors duration-200"
          style={{ color: color.text }}
          aria-live="polite"
        >
          {value}%
        </span>
      </div>
      <Slider.Root
        className="relative flex items-center select-none touch-none w-full h-5"
        value={[value]}
        onValueChange={([v]) => { if (v !== undefined) onChange(v); }}
        onValueCommit={() => onCommit()}
        min={0}
        max={100}
        step={1}
        aria-label="Confidence score"
      >
        <Slider.Track className="bg-gray-200 relative grow rounded-full h-2">
          <Slider.Range
            className="absolute rounded-full h-full transition-colors duration-200"
            style={{ backgroundColor: color.text }}
          />
        </Slider.Track>
        <Slider.Thumb
          className="block w-5 h-5 bg-white rounded-full shadow-card-hover border-2 transition-colors duration-200 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-hilti-red"
          style={{ borderColor: color.text }}
        />
      </Slider.Root>
      <div className="flex justify-between text-[10px] text-gray-400">
        <span>0%</span>
        <span className="text-status-red">70% threshold</span>
        <span>100%</span>
      </div>
    </div>
  );
}
