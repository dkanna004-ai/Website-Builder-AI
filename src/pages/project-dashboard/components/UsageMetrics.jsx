import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UsageMetrics = ({ metrics }) => {
  const metricCards = [
    {
      title: 'Projects',
      value: metrics?.totalProjects,
      limit: metrics?.projectLimit,
      icon: 'FolderOpen',
      color: 'text-primary'
    },
    {
      title: 'Storage Used',
      value: `${metrics?.storageUsed}MB`,
      limit: `${metrics?.storageLimit}MB`,
      icon: 'HardDrive',
      color: 'text-accent'
    },
    {
      title: 'Deployments',
      value: metrics?.deploymentsThisMonth,
      limit: metrics?.deploymentLimit,
      icon: 'Rocket',
      color: 'text-warning'
    },
    {
      title: 'Bandwidth',
      value: `${metrics?.bandwidthUsed}GB`,
      limit: `${metrics?.bandwidthLimit}GB`,
      icon: 'Activity',
      color: 'text-success'
    }
  ];

  const getUsagePercentage = (used, limit) => {
    if (typeof used === 'string') {
      used = parseFloat(used);
    }
    if (typeof limit === 'string') {
      limit = parseFloat(limit);
    }
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage) => {
    if (percentage >= 90) return 'bg-error';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-success';
  };

  // Calculate highest usage percentage for upgrade notice
  const getHighestUsagePercentage = () => {
    const percentages = metricCards?.map(metric => {
      return getUsagePercentage(metric?.value, metric?.limit);
    }) || [];
    return Math.max(...percentages, 0);
  };

  const highestUsagePercentage = getHighestUsagePercentage();

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Account Usage</h2>
        <Button variant="outline" size="sm">
          <Icon name="Settings" size={16} />
          <span className="ml-1 hidden sm:inline">Manage Plan</span>
        </Button>
      </div>
      <div className="space-y-4">
        {metricCards?.map((metric, index) => {
          const percentage = getUsagePercentage(metric?.value, metric?.limit);
          
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name={metric?.icon} size={16} className={metric?.color} />
                  <span className="text-sm font-medium text-foreground">{metric?.title}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {metric?.value} / {metric?.limit}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getUsageColor(percentage)}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {/* Quick Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-success">{metrics?.liveProjects}</div>
            <div className="text-xs text-muted-foreground">Live Sites</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{metrics?.totalViews}</div>
            <div className="text-xs text-muted-foreground">Total Views</div>
          </div>
        </div>
      </div>
      {/* Upgrade Notice */}
      {highestUsagePercentage >= 80 && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-warning">Usage Alert</p>
              <p className="text-xs text-muted-foreground mt-1">
                You're approaching your plan limits. Consider upgrading for more resources.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsageMetrics;