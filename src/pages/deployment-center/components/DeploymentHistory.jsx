import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DeploymentHistory = ({ deployments = [] }) => {
  const [selectedDeployment, setSelectedDeployment] = useState(null);

  const mockDeployments = [
    {
      id: 1,
      status: 'success',
      timestamp: '2025-01-10T17:45:00Z',
      commit: 'feat: Add contact form validation',
      commitHash: 'a1b2c3d',
      duration: '2m 34s',
      environment: 'production',
      deployer: 'Auto Deploy',
      url: 'https://mysite-v1-2.vercel.app'
    },
    {
      id: 2,
      status: 'success',
      timestamp: '2025-01-10T15:20:00Z',
      commit: 'fix: Update responsive navigation',
      commitHash: 'e4f5g6h',
      duration: '1m 58s',
      environment: 'production',
      deployer: 'John Doe',
      url: 'https://mysite-v1-1.vercel.app'
    },
    {
      id: 3,
      status: 'failed',
      timestamp: '2025-01-10T14:10:00Z',
      commit: 'refactor: Optimize image loading',
      commitHash: 'i7j8k9l',
      duration: '45s',
      environment: 'production',
      deployer: 'Auto Deploy',
      error: 'Build failed: Missing environment variable API_KEY'
    },
    {
      id: 4,
      status: 'success',
      timestamp: '2025-01-10T12:30:00Z',
      commit: 'feat: Add dark mode toggle',
      commitHash: 'm0n1o2p',
      duration: '3m 12s',
      environment: 'staging',
      deployer: 'Jane Smith',
      url: 'https://mysite-staging-v1-0.vercel.app'
    }
  ];

  const activeDeployments = deployments?.length > 0 ? deployments : mockDeployments;

  const getStatusConfig = (status) => {
    switch (status) {
      case 'success':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'CheckCircle'
        };
      case 'failed':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: 'XCircle'
        };
      case 'building':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'Loader2'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'Circle'
        };
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - date) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date?.toLocaleDateString();
    }
  };

  const handleRollback = (deployment) => {
    console.log('Rolling back to deployment:', deployment?.id);
    // Implement rollback logic
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Deployment History</h3>
            <p className="text-sm text-muted-foreground">Track all deployments and rollback if needed</p>
          </div>
          <Button variant="outline" size="sm">
            <Icon name="RefreshCw" size={16} />
            Refresh
          </Button>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {activeDeployments?.map((deployment, index) => {
          const statusConfig = getStatusConfig(deployment?.status);
          const isLatest = index === 0;

          return (
            <div 
              key={deployment?.id}
              className={`p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors ${
                selectedDeployment?.id === deployment?.id ? 'bg-muted/50' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  {/* Status Icon */}
                  <div className={`w-8 h-8 rounded-full ${statusConfig?.bgColor} flex items-center justify-center mt-1`}>
                    <Icon 
                      name={statusConfig?.icon} 
                      size={16} 
                      className={`${statusConfig?.color} ${deployment?.status === 'building' ? 'animate-spin' : ''}`}
                    />
                  </div>

                  {/* Deployment Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-sm font-medium text-foreground truncate">
                        {deployment?.commit}
                      </h4>
                      {isLatest && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded">
                          Latest
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                      <span className="flex items-center space-x-1">
                        <Icon name="GitCommit" size={12} />
                        <span className="font-mono">{deployment?.commitHash}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="User" size={12} />
                        <span>{deployment?.deployer}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{formatTime(deployment?.timestamp)}</span>
                      </span>
                      {deployment?.duration && (
                        <span className="flex items-center space-x-1">
                          <Icon name="Timer" size={12} />
                          <span>{deployment?.duration}</span>
                        </span>
                      )}
                    </div>

                    {/* Environment Badge */}
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        deployment?.environment === 'production' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                      }`}>
                        {deployment?.environment}
                      </span>
                      
                      {deployment?.url && (
                        <button 
                          className="text-xs text-primary hover:text-primary/80 transition-colors"
                          onClick={() => window.open(deployment?.url, '_blank')}
                        >
                          View deployment
                        </button>
                      )}
                    </div>

                    {/* Error Message */}
                    {deployment?.error && (
                      <div className="mt-2 p-2 bg-error/10 border border-error/20 rounded text-xs text-error">
                        {deployment?.error}
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedDeployment(
                      selectedDeployment?.id === deployment?.id ? null : deployment
                    )}
                  >
                    <Icon name="MoreHorizontal" size={16} />
                  </Button>
                  
                  {deployment?.status === 'success' && !isLatest && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRollback(deployment)}
                    >
                      <Icon name="RotateCcw" size={14} />
                      Rollback
                    </Button>
                  )}
                </div>
              </div>
              {/* Expanded Details */}
              {selectedDeployment?.id === deployment?.id && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Deployment ID:</span>
                      <p className="font-mono text-foreground">{deployment?.id}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Build Time:</span>
                      <p className="text-foreground">{deployment?.duration || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Commit Hash:</span>
                      <p className="font-mono text-foreground">{deployment?.commitHash}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Environment:</span>
                      <p className="text-foreground capitalize">{deployment?.environment}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {activeDeployments?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="History" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">No Deployments Yet</h4>
          <p className="text-muted-foreground">Your deployment history will appear here once you start deploying.</p>
        </div>
      )}
    </div>
  );
};

export default DeploymentHistory;