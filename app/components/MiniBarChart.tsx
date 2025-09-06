'use client';

import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis } from 'recharts';

interface ChartData {
  name: string;
  value: number;
}

interface MiniBarChartProps {
  data: ChartData[];
  color?: string;
}

export default function MiniBarChart({ data, color = '#3B82F6' }: MiniBarChartProps) {
  return (
    <div className="h-16 sm:h-20 w-full mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
          barCategoryGap="20%"
        >
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: '#94a3b8' }}
            height={20}
          />
          <YAxis hide />
          <Bar 
            dataKey="value" 
            fill={color}
            radius={[2, 2, 0, 0]}
            maxBarSize={40}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
