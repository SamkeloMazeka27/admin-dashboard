// src/data/mockData.ts - FIXED (with User import)
import { Metric, ChartData, Activity, User } from '../types';

export const metrics: Metric[] = [
  {
    id: '1',
    label: 'Total Users',
    value: '24,521',
    change: 12.5,
    trend: 'up',
    icon: 'Users'
  },
  {
    id: '2',
    label: 'Total Sales',
    value: '$84,293',
    change: 8.2,
    trend: 'up',
    icon: 'DollarSign'
  },
  {
    id: '3',
    label: 'Active Sessions',
    value: '1,429',
    change: -3.1,
    trend: 'down',
    icon: 'Activity'
  },
  {
    id: '4',
    label: 'Conversion Rate',
    value: '3.6%',
    change: 2.4,
    trend: 'up',
    icon: 'TrendingUp'
  }
];

export const salesData: ChartData[] = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 2000, revenue: 9800 },
  { name: 'Apr', sales: 2780, revenue: 3908 },
  { name: 'May', sales: 1890, revenue: 4800 },
  { name: 'Jun', sales: 2390, revenue: 3800 },
  { name: 'Jul', sales: 3490, revenue: 4300 },
];

export const recentActivity: Activity[] = [
  {
    id: '1',
    user: 'John Doe',
    action: 'Created new project',
    timestamp: '2 minutes ago',
    status: 'success'
  },
  {
    id: '2',
    user: 'Jane Smith',
    action: 'Updated settings',
    timestamp: '15 minutes ago',
    status: 'success'
  },
  {
    id: '3',
    user: 'Mike Johnson',
    action: 'Failed login attempt',
    timestamp: '1 hour ago',
    status: 'failed'
  },
  {
    id: '4',
    user: 'Sarah Wilson',
    action: 'Exported report',
    timestamp: '3 hours ago',
    status: 'success'
  },
  {
    id: '5',
    user: 'Alex Brown',
    action: 'Processing payment',
    timestamp: '5 hours ago',
    status: 'pending'
  }
];

export const users: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?u=1'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'user',
    avatar: 'https://i.pravatar.cc/150?u=2'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    role: 'viewer',
    avatar: 'https://i.pravatar.cc/150?u=3'
  }
];