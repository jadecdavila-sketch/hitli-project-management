import type { RiskLevel } from '../../tokens/design-tokens.ts';

interface RiskFlagProps {
  level: RiskLevel;
  badge?: string;
}

const flagConfig = {
  green: {
    bg: 'bg-status-green-light',
    text: 'text-status-green',
    dot: 'bg-status-green',
    label: 'Healthy',
  },
  yellow: {
    bg: 'bg-status-yellow-light',
    text: 'text-status-yellow',
    dot: 'bg-status-yellow',
    label: 'At Risk',
  },
  red: {
    bg: 'bg-hilti-red-light',
    text: 'text-status-red',
    dot: 'bg-status-red',
    label: 'Critical',
  },
} as const;

export function RiskFlag({ level, badge }: RiskFlagProps) {
  const config = flagConfig[level];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${config.bg} ${config.text} transition-colors duration-200`}
      aria-label={`Risk level: ${config.label}`}
    >
      <span className={`w-2 h-2 rounded-full ${config.dot}`} aria-hidden="true" />
      {config.label}
      {badge && (
        <span className="ml-1 text-[10px] opacity-75">({badge})</span>
      )}
    </span>
  );
}
