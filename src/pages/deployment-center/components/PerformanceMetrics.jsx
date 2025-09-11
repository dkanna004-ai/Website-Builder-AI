import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const PerformanceMetrics = () => {
  const performanceData = [
    { time: '00:00', loadTime: 1.2, uptime: 100 },
    { time: '04:00', loadTime: 1.1, uptime: 100 },
    { time: '08:00', loadTime: 1.4, uptime: 99.9 },
    { time: '12:00', loadTime: 1.3, uptime: 100 },
    { time: '16:00', loadTime: 1.5, uptime: 100 },
    { time: '20:00', loadTime: 1.2, uptime: 100 }
  ];

  const trafficData = [
    { day: 'Mon', visitors: 245, pageViews: 892 },
    { day: 'Tue', visitors: 312, pageViews: 1156 },
    { day: 'Wed', visitors: 189, pageViews: 743 },
    { day: 'Thu', visitors: 278, pageViews: 1034 },
    { day: 'Fri', visitors: 356, pageViews: 1289 },
    { day: 'Sat', visitors: 198, pageViews: 654 },
    { day: 'Sun', visitors: 167, pageViews: 578 }
  ];

  const metrics = [
    {
      title: 'Average Load Time',
      value: '1.3s',
      change: '-0.2s',
      trend: 'down',
      icon: 'Zap',
      color: 'text-success'
    },
    {
      title: 'Uptime',
      value: '99.9%',
      change: '+0.1%',
      trend: 'up',
      icon: 'Activity',
      color: 'text-success'
    },
    {
      title: 'Total Visitors',
      value: '1,745',
      change: '+12%',
      trend: 'up',
      icon: 'Users',
      color: 'text-primary'
    },
    {
      title: 'Page Views',
      value: '6,346',
      change: '+8%',
      trend: 'up',
      icon: 'Eye',
      color: 'text-primary'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics?.map((metric, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center`}>
                <Icon name={metric?.icon} size={16} className={metric?.color} />
              </div>
              <div className={`flex items-center space-x-1 text-xs ${
                metric?.trend === 'up' ? 'text-success' : metric?.trend === 'down' ? 'text-error' : 'text-muted-foreground'
              }`}>
                <Icon 
                  name={metric?.trend === 'up' ? 'TrendingUp' : metric?.trend === 'down' ? 'TrendingDown' : 'Minus'} 
                  size={12} 
                />
                <span>{metric?.change}</span>
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">{metric?.value}</h3>
              <p className="text-sm text-muted-foreground">{metric?.title}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Performance Trends</h3>
              <p className="text-sm text-muted-foreground">Load time and uptime over 24 hours</p>
            </div>
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} />
            </Button>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="time" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="loadTime" 
                  stroke="var(--color-primary)" 
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Weekly Traffic</h3>
              <p className="text-sm text-muted-foreground">Visitors and page views this week</p>
            </div>
            <Button variant="outline" size="sm">
              <Icon name="Download" size={16} />
            </Button>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis 
                  dataKey="day" 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <YAxis 
                  stroke="var(--color-muted-foreground)"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="visitors" 
                  fill="var(--color-primary)" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      {/* Performance Insights */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Performance Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center mt-0.5">
                <Icon name="CheckCircle" size={16} className="text-success" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">Excellent Core Web Vitals</h4>
                <p className="text-sm text-muted-foreground">Your site meets all Core Web Vitals thresholds for good user experience.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-warning/10 flex items-center justify-center mt-0.5">
                <Icon name="AlertTriangle" size={16} className="text-warning" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">Image Optimization Opportunity</h4>
                <p className="text-sm text-muted-foreground">Consider using WebP format for images to reduce load times by up to 30%.</p>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                <Icon name="Zap" size={16} className="text-primary" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">Fast Server Response</h4>
                <p className="text-sm text-muted-foreground">Your server response time is consistently under 200ms.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center mt-0.5">
                <Icon name="Shield" size={16} className="text-success" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-foreground">Security Headers Active</h4>
                <p className="text-sm text-muted-foreground">All recommended security headers are properly configured.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;