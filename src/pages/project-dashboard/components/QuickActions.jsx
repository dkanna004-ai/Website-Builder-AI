import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ recentTemplates }) => {
  const quickActionItems = [
    {
      title: 'Visual Editor',
      description: 'Drag & drop website builder',
      icon: 'Palette',
      path: '/visual-editor',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Template Library',
      description: 'Pre-built website templates',
      icon: 'Layout',
      path: '/template-library',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      title: 'Database Builder',
      description: 'Design your data models',
      icon: 'Database',
      path: '/database-schema-builder',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Code Preview',
      description: 'View generated code',
      icon: 'Code',
      path: '/code-preview',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActionItems?.map((item, index) => (
            <Link
              key={index}
              to={item?.path}
              className="group p-4 border border-border rounded-lg hover:border-primary/20 hover:bg-muted/30 transition-all duration-200"
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg ${item?.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                  <Icon name={item?.icon} size={20} className={item?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {item?.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item?.description}
                  </p>
                </div>
                <Icon name="ArrowRight" size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
      {/* Recent Templates */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Popular Templates</h2>
          <Link to="/template-library">
            <Button variant="ghost" size="sm">
              <span className="mr-1">View All</span>
              <Icon name="ArrowRight" size={14} />
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {recentTemplates?.map((template, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:border-primary/20 hover:bg-muted/30 transition-all duration-200 cursor-pointer"
            >
              <div className="w-12 h-8 bg-muted rounded overflow-hidden">
                <div className={`w-full h-full ${template?.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground truncate">
                  {template?.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {template?.category} • {template?.uses} uses
                </p>
              </div>
              <Button variant="ghost" size="sm">
                <Icon name="Plus" size={14} />
              </Button>
            </div>
          ))}
        </div>
      </div>
      {/* Help & Resources */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Help & Resources</h2>
        
        <div className="space-y-3">
          <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-muted/50 rounded-lg transition-colors">
            <Icon name="BookOpen" size={16} className="text-primary" />
            <div>
              <div className="text-sm font-medium text-foreground">Documentation</div>
              <div className="text-xs text-muted-foreground">Learn how to use the platform</div>
            </div>
          </button>
          
          <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-muted/50 rounded-lg transition-colors">
            <Icon name="MessageCircle" size={16} className="text-accent" />
            <div>
              <div className="text-sm font-medium text-foreground">Community</div>
              <div className="text-xs text-muted-foreground">Get help from other users</div>
            </div>
          </button>
          
          <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-muted/50 rounded-lg transition-colors">
            <Icon name="Video" size={16} className="text-warning" />
            <div>
              <div className="text-sm font-medium text-foreground">Video Tutorials</div>
              <div className="text-xs text-muted-foreground">Step-by-step guides</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;