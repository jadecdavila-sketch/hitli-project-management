export const colors = {
  hiltiRed: '#D9242E',
  hiltiRedDark: '#B01E26',
  hiltiRedLight: '#FDEAEA',
  charcoal: '#333333',
  gray700: '#555555',
  gray400: '#9B9B9B',
  gray100: '#F5F5F5',
  white: '#FFFFFF',
  green: '#2E8B57',
  greenLight: '#E8F5EE',
  yellow: '#E6A817',
  yellowLight: '#FFF8E1',
  red: '#D9242E',
} as const;

export type RiskLevel = 'green' | 'yellow' | 'red';

export function getConfidenceColor(value: number): {
  bg: string;
  text: string;
  flag: RiskLevel;
} {
  if (value >= 80) return { bg: colors.greenLight, text: colors.green, flag: 'green' };
  if (value >= 70) return { bg: colors.yellowLight, text: colors.yellow, flag: 'yellow' };
  return { bg: colors.hiltiRedLight, text: colors.red, flag: 'red' };
}

export function getConfidenceTailwind(value: number) {
  if (value >= 80) return { bg: 'bg-status-green-light', text: 'text-status-green', border: 'border-status-green' };
  if (value >= 70) return { bg: 'bg-status-yellow-light', text: 'text-status-yellow', border: 'border-status-yellow' };
  return { bg: 'bg-hilti-red-light', text: 'text-status-red', border: 'border-status-red' };
}
