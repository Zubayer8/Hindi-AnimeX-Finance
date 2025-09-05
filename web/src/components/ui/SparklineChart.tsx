import React from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface SparklineChartProps {
  data: { price: number }[];
  isPositive: boolean;
}

const SparklineChart: React.FC<SparklineChartProps> = ({ data, isPositive }) => {
  const chartData = data.map((p, index) => ({ name: index, value: p.price }));
  const strokeColor = isPositive ? '#22c55e' : '#ef4444'; // green-500 or red-500

  return (
    <div style={{ width: '100px', height: '40px' }}>
      <ResponsiveContainer>
        <LineChart data={chartData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={strokeColor}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SparklineChart;
