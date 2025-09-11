import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeploymentStatus = ({ 
  status = 'idle',
  progress = 0,
  buildTime = null,
  lastDeployment = null,
  onDeploy,
  onCancel,
  isDeploying = false
}) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'building':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'Loader2',
          label: 'Building',
          description: 'Your site is being built and deployed...'
        };
      case 'success':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'CheckCircle',
          label: 'Deployed Successfully',
          description: 'Your site is live and accessible to users'
        };
      case 'failed':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: 'AlertCircle',
          label: 'Deployment Failed',
          description: 'There was an error during deployment'
        };
      case 'cancelled':
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'XCircle',
          label: 'Deployment Cancelled',
          description: 'The deployment was cancelled by user'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'Circle',
          label: 'Ready to Deploy',
          description: 'Click deploy to publish your website'
        };
    }
  };

  const statusConfig = getStatusConfig(status);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg ${statusConfig?.bgColor} flex items-center justify-center`}>
            <Icon 
              name={statusConfig?.icon} 
              size={24} 
              className={`${statusConfig?.color} ${status === 'building' ? 'animate-spin' : ''}`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{statusConfig?.label}</h3>
            <p className="text-sm text-muted-foreground">{statusConfig?.description}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {status === 'building' && (
            <Button variant="outline" size="sm" onClick={onCancel}>
              <Icon name="X" size={16} />
              Cancel
            </Button>
          )}
          
          {(status === 'idle' || status === 'failed' || status === 'success') && (
            <Button 
              variant="default" 
              onClick={onDeploy}
              loading={isDeploying}
              iconName="Rocket"
              iconPosition="left"
            >
              {status === 'success' ? 'Redeploy' : 'Deploy Now'}
            </Button>
          )}
        </div>
      </div>
      {/* Progress Bar for Building State */}
      {status === 'building' && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Build Progress</span>
            <span className="text-sm text-muted-foreground">{progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-warning h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          {buildTime && (
            <p className="text-xs text-muted-foreground mt-2">
              Build time: {buildTime}
            </p>
          )}
        </div>
      )}
      {/* Last Deployment Info */}
      {lastDeployment && status !== 'building' && (
        <div className="border-t border-border pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Last deployed:</span>
              <p className="font-medium text-foreground">{lastDeployment?.time}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Build duration:</span>
              <p className="font-medium text-foreground">{lastDeployment?.duration}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Commit:</span>
              <p className="font-medium text-foreground truncate">{lastDeployment?.commit}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeploymentStatus;