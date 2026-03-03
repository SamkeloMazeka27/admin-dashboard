// src/components/charts/SalesChart.tsx
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { Card } from '../ui/Card';
import { salesData } from '../../data/mockData';

export const SalesChart: React.FC = () => {
  return (
    <Card className="p-md">
      <h3 className="text-lg font-semibold mb-md">Sales Overview</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-light-border dark:stroke-dark-border" />
            <XAxis 
              dataKey="name" 
              className="text-xs text-light-text-secondary dark:text-dark-text-secondary"
            />
            <YAxis className="text-xs text-light-text-secondary dark:text-dark-text-secondary" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'white', 
                border: '1px solid #E2E8F0',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="sales" 
              stroke="#2563EB" 
              strokeWidth={2}
              dot={{ fill: '#2563EB' }}
            />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="#38BDF8" 
              strokeWidth={2}
              dot={{ fill: '#38BDF8' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};