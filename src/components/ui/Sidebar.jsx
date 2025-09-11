import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();
  const [projectName] = useState('My Website Project');
  const [lastSaved] = useState('2 minutes ago');
  const [deploymentStatus] = useState('deployed');

  const navigationItems = [
    {
      section: 'Project Management',
      items: [
        { label: 'Projects', path: '/project-dashboard', icon: 'FolderOpen', description: 'Manage all projects' },
        { label: 'Templates', path: '/template-library', icon: 'Layout', description: 'Browse templates' },
      ]
    },
    {
      section: 'Building Tools',
      items: [
        { label: 'Editor', path: '/visual-editor', icon: 'Palette', description: 'Visual website builder' },
        { label: 'Database', path: '/database-schema-builder', icon: 'Database', description: 'Design data models' },
        { label: 'Code', path: '/code-preview', icon: 'Code', description: 'View generated code' },
        { label: 'Deploy', path: '/deployment-center', icon: 'Rocket', description: 'Publish your site' },
      ]
    }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed': return 'text-success';
      case 'building': return 'text-warning';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'deployed': return 'CheckCircle';
      case 'building': return 'Clock';
      case 'error': return 'AlertCircle';
      default: return 'Circle';
    }
  };

  return (
    <>
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 z-40 h-screen bg-card border-r border-border transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo and Toggle */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <Link to="/project-dashboard" className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
                  <Icon name="Zap" size={20} color="white" />
                </div>
                <span className="text-lg font-semibold text-foreground">AI Builder</span>
              </Link>
            )}
            
            {isCollapsed && (
              <Link to="/project-dashboard" className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg mx-auto">
                <Icon name="Zap" size={20} color="white" />
              </Link>
            )}

            {onToggleCollapse && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleCollapse}
                className={`${isCollapsed ? 'hidden' : 'flex'}`}
              >
                <Icon name="PanelLeftClose" size={16} />
              </Button>
            )}
          </div>

          {/* Project Status Indicator */}
          {!isCollapsed && (
            <div className="p-4 border-b border-border">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground truncate">{projectName}</h3>
                  <div className={`flex items-center space-x-1 ${getStatusColor(deploymentStatus)}`}>
                    <Icon name={getStatusIcon(deploymentStatus)} size={12} />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Saved {lastSaved}</p>
                <div className="flex items-center space-x-2 text-xs">
                  <span className="text-muted-foreground">Status:</span>
                  <span className={`capitalize ${getStatusColor(deploymentStatus)}`}>
                    {deploymentStatus}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-6">
            {navigationItems?.map((section) => (
              <div key={section?.section}>
                {!isCollapsed && (
                  <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                    {section?.section}
                  </h4>
                )}
                
                <div className="space-y-1">
                  {section?.items?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`group flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-muted ${
                        isActivePath(item?.path)
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground'
                      } ${isCollapsed ? 'justify-center' : ''}`}
                      title={isCollapsed ? item?.label : ''}
                    >
                      <Icon 
                        name={item?.icon} 
                        size={18} 
                        className={`${isActivePath(item?.path) ? 'text-primary-foreground' : ''}`}
                      />
                      {!isCollapsed && (
                        <div className="flex-1 min-w-0">
                          <span className="block truncate">{item?.label}</span>
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* Collapse Toggle (Bottom) */}
          {onToggleCollapse && (
            <div className="p-4 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                onClick={onToggleCollapse}
                className={`w-full ${isCollapsed ? 'justify-center' : 'justify-start'}`}
              >
                <Icon name={isCollapsed ? "PanelLeftOpen" : "PanelLeftClose"} size={16} />
                {!isCollapsed && <span className="ml-2">Collapse</span>}
              </Button>
            </div>
          )}
        </div>
      </aside>
      {/* Expand button for collapsed sidebar */}
      {isCollapsed && onToggleCollapse && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          className="fixed left-4 top-20 z-50 bg-card border border-border shadow-elevation-2"
        >
          <Icon name="PanelLeftOpen" size={16} />
        </Button>
      )}
    </>
  );
};

export default Sidebar;