// src/pages/Dashboard.tsx
import React from 'react';
import { 
  Users, 
  DollarSign, 
  Activity, 
  TrendingUp,
  MoreVertical 
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SalesChart } from '../components/charts/SalesChart';  // Named import
import { StatsChart } from '../components/charts/StatsChart';  // Named import
import { metrics, recentActivity } from '../data/mockData';
import { IconName } from '../types';

const iconMap: Record<IconName, React.ElementType> = {
  Users: Users,
  DollarSign: DollarSign,
  Activity: Activity,
  TrendingUp: TrendingUp,
};

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
          <p className="text-light-text-secondary dark:text-dark-text-secondary mt-2">
            Welcome back, John! Here's what's happening with your store today.
          </p>
        </div>
        <Button>Download Report</Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => {
          const Icon = iconMap[metric.icon as IconName];
          const trendColor = 
            metric.trend === 'up' ? 'text-green-500' : 
            metric.trend === 'down' ? 'text-red-500' : 
            'text-yellow-500';
          
          return (
            <Card key={metric.id} className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-light-text-secondary dark:text-dark-text-secondary">
                    {metric.label}
                  </p>
                  <p className="text-2xl font-bold mt-2">{metric.value}</p>
                  <p className={`text-sm mt-2 ${trendColor}`}>
                    {metric.change > 0 ? '+' : ''}{metric.change}% from last month
                  </p>
                </div>
                {Icon && (
                  <div className="p-3 bg-light-primary/10 dark:bg-dark-primary/10 rounded-lg">
                    <Icon size={24} className="text-light-primary dark:text-dark-primary" />
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <div>
          <StatsChart />  {/* This should now work */}
        </div>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <Button variant="outline" size="sm">View All</Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-light-border dark:border-dark-border">
                <th className="text-left py-3 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">User</th>
                <th className="text-left py-3 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Action</th>
                <th className="text-left py-3 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Time</th>
                <th className="text-left py-3 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary">Status</th>
                <th className="text-left py-3 text-sm font-medium text-light-text-secondary dark:text-dark-text-secondary"></th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map((activity) => (
                <tr key={activity.id} className="border-b border-light-border dark:border-dark-border last:border-0">
                  <td className="py-3 text-sm">{activity.user}</td>
                  <td className="py-3 text-sm">{activity.action}</td>
                  <td className="py-3 text-sm text-light-text-secondary dark:text-dark-text-secondary">{activity.timestamp}</td>
                  <td className="py-3">
                    <span className={`
                      px-2 py-1 text-xs rounded-full
                      ${activity.status === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' : ''}
                      ${activity.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' : ''}
                      ${activity.status === 'failed' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' : ''}
                    `}>
                      {activity.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="text-light-text-secondary dark:text-dark-text-secondary hover:text-light-primary dark:hover:text-dark-primary">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;