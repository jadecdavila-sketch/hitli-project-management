import { getConfidenceTailwind } from '../../tokens/design-tokens.ts';

interface ConfidenceScoreProps {
  value: number;
  size?: 'sm' | 'lg';
}

export function ConfidenceScore({ value, size = 'sm' }: ConfidenceScoreProps) {
  const colors = getConfidenceTailwind(value);
  const sizeClasses = size === 'lg'
    ? 'text-4xl font-bold'
    : 'text-xl font-bold';

  return (
    <span
      className={`${sizeClasses} ${colors.text} tabular-nums transition-colors duration-200`}
      aria-label={`Confidence score: ${value} percent`}
    >
      {value}%
    </span>
  );
}
