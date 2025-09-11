import React from 'react';
import Icon from '../AppIcon';

const ProjectStatusIndicator = ({ 
  projectName = 'Untitled Project',
  lastSaved = 'Never',
  deploymentStatus = 'draft',
  isCompact = false 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed': return 'text-success';
      case 'building': return 'text-warning';
      case 'error': return 'text-error';
      case 'draft': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'deployed': return 'CheckCircle';
      case 'building': return 'Clock';
      case 'error': return 'AlertCircle';
      case 'draft': return 'FileText';
      default: return 'Circle';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'deployed': return 'Live';
      case 'building': return 'Building';
      case 'error': return 'Failed';
      case 'draft': return 'Draft';
      default: return 'Unknown';
    }
  };

  if (isCompact) {
    return (
      <div className="flex items-center space-x-2 px-3 py-2 bg-muted rounded-lg">
        <div className={`flex items-center space-x-1 ${getStatusColor(deploymentStatus)}`}>
          <Icon name={getStatusIcon(deploymentStatus)} size={14} />
          <span className="text-xs font-medium">{getStatusLabel(deploymentStatus)}</span>
        </div>
        <span className="text-xs text-muted-foreground">•</span>
        <span className="text-xs text-muted-foreground truncate max-w-32">{projectName}</span>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-foreground truncate flex-1 mr-2">
          {projectName}
        </h3>
        <div className={`flex items-center space-x-1 ${getStatusColor(deploymentStatus)}`}>
          <Icon name={getStatusIcon(deploymentStatus)} size={14} />
          <span className="text-xs font-medium">{getStatusLabel(deploymentStatus)}</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Last saved:</span>
          <span className="text-foreground">{lastSaved}</span>
        </div>
        
        {deploymentStatus === 'deployed' && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">URL:</span>
            <button className="text-primary hover:text-primary/80 transition-colors">
              View live site
            </button>
          </div>
        )}
        
        {deploymentStatus === 'building' && (
          <div className="w-full bg-muted rounded-full h-1.5">
            <div className="bg-warning h-1.5 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectStatusIndicator;