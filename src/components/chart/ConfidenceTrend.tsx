import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ReferenceArea,
  ResponsiveContainer,
} from 'recharts';
import type { ConfidenceDataPoint } from '../../types/index.ts';

interface ConfidenceTrendProps {
  data: ConfidenceDataPoint[];
}

export function ConfidenceTrend({ data }: ConfidenceTrendProps) {
  return (
    <div aria-label="Confidence trend over 30 days" role="img">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#9B9B9B' }}
            tickLine={false}
            interval={4}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: '#9B9B9B' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              fontSize: 12,
              borderRadius: 4,
              border: '1px solid #E5E7EB',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
            }}
            formatter={(value: number | undefined) => [`${value ?? 0}%`, 'Confidence']}
          />
          <ReferenceArea y1={0} y2={70} fill="#FFF8E1" fillOpacity={0.5} />
          <ReferenceLine
            y={70}
            stroke="#E6A817"
            strokeDasharray="6 4"
            label={{
              value: 'Alert Threshold (70%)',
              position: 'right',
              fontSize: 10,
              fill: '#E6A817',
            }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#333333"
            strokeWidth={2}
            dot={{ r: 2, fill: '#333333' }}
            activeDot={{ r: 4, fill: '#D9242E' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
