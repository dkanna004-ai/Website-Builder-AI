import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EnvironmentCard = ({ 
  environment = 'production',
  url = null,
  status = 'active',
  lastDeployed = null,
  sslStatus = 'active',
  performanceScore = null,
  uptime = null,
  onViewSite,
  onManage
}) => {
  const getEnvironmentConfig = (env) => {
    switch (env) {
      case 'production':
        return {
          title: 'Production',
          description: 'Live site accessible to users',
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'Globe'
        };
      case 'staging':
        return {
          title: 'Staging',
          description: 'Preview environment for testing',
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'TestTube'
        };
      default:
        return {
          title: 'Development',
          description: 'Development environment',
          color: 'text-primary',
          bgColor: 'bg-primary/10',
          icon: 'Code'
        };
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success';
      case 'inactive': return 'text-muted-foreground';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const envConfig = getEnvironmentConfig(environment);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg ${envConfig?.bgColor} flex items-center justify-center`}>
            <Icon name={envConfig?.icon} size={20} className={envConfig?.color} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{envConfig?.title}</h3>
            <p className="text-sm text-muted-foreground">{envConfig?.description}</p>
          </div>
        </div>
        
        <div className={`flex items-center space-x-1 ${getStatusColor(status)}`}>
          <div className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-success' : status === 'error' ? 'bg-error' : 'bg-muted-foreground'}`} />
          <span className="text-sm font-medium capitalize">{status}</span>
        </div>
      </div>
      {/* URL and Actions */}
      {url && (
        <div className="mb-4 p-3 bg-muted rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 min-w-0 flex-1">
              <Icon name="Link" size={16} className="text-muted-foreground flex-shrink-0" />
              <span className="text-sm font-mono text-foreground truncate">{url}</span>
            </div>
            <div className="flex items-center space-x-2 ml-2">
              <Button variant="ghost" size="sm" onClick={() => navigator.clipboard?.writeText(url)}>
                <Icon name="Copy" size={14} />
              </Button>
              <Button variant="outline" size="sm" onClick={onViewSite}>
                <Icon name="ExternalLink" size={14} />
                View
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* SSL Status */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Icon 
              name={sslStatus === 'active' ? 'Shield' : 'ShieldAlert'} 
              size={14} 
              className={sslStatus === 'active' ? 'text-success' : 'text-warning'}
            />
            <span className="text-xs text-muted-foreground">SSL Certificate</span>
          </div>
          <p className={`text-sm font-medium ${sslStatus === 'active' ? 'text-success' : 'text-warning'}`}>
            {sslStatus === 'active' ? 'Secure' : 'Pending'}
          </p>
        </div>

        {/* Performance Score */}
        {performanceScore && (
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={14} className="text-primary" />
              <span className="text-xs text-muted-foreground">Performance</span>
            </div>
            <p className="text-sm font-medium text-foreground">{performanceScore}/100</p>
          </div>
        )}

        {/* Uptime */}
        {uptime && (
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Icon name="Activity" size={14} className="text-success" />
              <span className="text-xs text-muted-foreground">Uptime</span>
            </div>
            <p className="text-sm font-medium text-foreground">{uptime}%</p>
          </div>
        )}

        {/* Last Deployed */}
        {lastDeployed && (
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Last Deploy</span>
            </div>
            <p className="text-sm font-medium text-foreground">{lastDeployed}</p>
          </div>
        )}
      </div>
      {/* Actions */}
      <div className="flex items-center space-x-2 pt-4 border-t border-border">
        <Button variant="outline" size="sm" onClick={onManage} className="flex-1">
          <Icon name="Settings" size={14} />
          Manage
        </Button>
        {url && (
          <Button variant="ghost" size="sm" onClick={onViewSite}>
            <Icon name="ExternalLink" size={14} />
          </Button>
        )}
      </div>
    </div>
  );
};

export default EnvironmentCard;