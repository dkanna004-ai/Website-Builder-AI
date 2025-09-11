import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onDuplicate, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'live': return 'text-success bg-success/10';
      case 'draft': return 'text-muted-foreground bg-muted';
      case 'building': return 'text-warning bg-warning/10';
      case 'error': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'live': return 'CheckCircle';
      case 'draft': return 'FileText';
      case 'building': return 'Clock';
      case 'error': return 'AlertCircle';
      default: return 'Circle';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date?.toLocaleDateString();
  };

  return (
    <div 
      className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-all duration-200 hover:border-primary/20"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Project Thumbnail */}
      <div className="relative h-40 bg-muted overflow-hidden">
        <Image
          src={project?.thumbnail}
          alt={`${project?.name} preview`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        
        {/* Status Badge */}
        <div className={`absolute top-3 right-3 flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project?.status)}`}>
          <Icon name={getStatusIcon(project?.status)} size={12} />
          <span className="capitalize">{project?.status}</span>
        </div>

        {/* Quick Actions Overlay */}
        {showActions && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Link to={`/visual-editor?project=${project?.id}`}>
              <Button variant="secondary" size="sm">
                <Icon name="Edit" size={16} />
                <span className="ml-1">Edit</span>
              </Button>
            </Link>
            
            {project?.status === 'live' && (
              <Button 
                variant="secondary" 
                size="sm"
                onClick={() => window.open(project?.liveUrl, '_blank')}
              >
                <Icon name="ExternalLink" size={16} />
                <span className="ml-1">View</span>
              </Button>
            )}
          </div>
        )}
      </div>
      {/* Project Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground truncate flex-1 mr-2">
            {project?.name}
          </h3>
          
          {/* Action Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Icon name="MoreVertical" size={16} />
            </Button>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {project?.description}
        </p>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Modified {formatDate(project?.lastModified)}</span>
          <div className="flex items-center space-x-3">
            <span>{project?.pages} pages</span>
            <span>•</span>
            <span>{project?.components} components</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 mt-4 pt-3 border-t border-border">
          <Link to={`/visual-editor?project=${project?.id}`} className="flex-1">
            <Button variant="default" size="sm" fullWidth>
              <Icon name="Edit" size={14} />
              <span className="ml-1">Edit</span>
            </Button>
          </Link>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDuplicate(project?.id)}
          >
            <Icon name="Copy" size={14} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDelete(project?.id)}
            className="text-error hover:text-error hover:bg-error/10"
          >
            <Icon name="Trash2" size={14} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;