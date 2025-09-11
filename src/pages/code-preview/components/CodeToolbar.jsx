import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CodeToolbar = ({ 
  onSave, 
  onExport, 
  onFormat, 
  onSearch,
  isSaving = false,
  hasUnsavedChanges = false 
}) => {
  const [exportFormat, setExportFormat] = useState('zip');
  const [showExportMenu, setShowExportMenu] = useState(false);

  const exportOptions = [
    { value: 'zip', label: 'Download ZIP', icon: 'Download' },
    { value: 'github', label: 'Push to GitHub', icon: 'Github' },
    { value: 'codesandbox', label: 'Open in CodeSandbox', icon: 'ExternalLink' },
    { value: 'stackblitz', label: 'Open in StackBlitz', icon: 'ExternalLink' }
  ];

  const handleExport = (format) => {
    setExportFormat(format);
    setShowExportMenu(false);
    onExport?.(format);
  };

  const quickActions = [
    { 
      label: 'Save', 
      icon: 'Save', 
      onClick: onSave, 
      disabled: isSaving,
      loading: isSaving,
      variant: hasUnsavedChanges ? 'default' : 'ghost',
      shortcut: 'Ctrl+S'
    },
    { 
      label: 'Format', 
      icon: 'Code', 
      onClick: onFormat,
      variant: 'ghost',
      shortcut: 'Shift+Alt+F'
    },
    { 
      label: 'Search', 
      icon: 'Search', 
      onClick: onSearch,
      variant: 'ghost',
      shortcut: 'Ctrl+F'
    },
    { 
      label: 'Find & Replace', 
      icon: 'Replace', 
      onClick: () => {},
      variant: 'ghost',
      shortcut: 'Ctrl+H'
    }
  ];

  return (
    <div className="bg-card border-b border-border px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Quick Actions */}
        <div className="flex items-center space-x-2">
          {quickActions?.map((action, index) => (
            <Button
              key={index}
              variant={action?.variant}
              size="sm"
              onClick={action?.onClick}
              disabled={action?.disabled}
              loading={action?.loading}
              title={`${action?.label} (${action?.shortcut})`}
              className="flex items-center space-x-2"
            >
              <Icon name={action?.icon} size={16} />
              <span className="hidden sm:inline">{action?.label}</span>
            </Button>
          ))}
        </div>

        {/* Export & Advanced Actions */}
        <div className="flex items-center space-x-2">
          {/* Export Dropdown */}
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center space-x-2"
            >
              <Icon name="Download" size={16} />
              <span className="hidden sm:inline">Export</span>
              <Icon name="ChevronDown" size={14} />
            </Button>

            {showExportMenu && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-popover border border-border rounded-lg shadow-elevation-3 py-2 z-50">
                {exportOptions?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => handleExport(option?.value)}
                    className="flex items-center space-x-3 w-full px-4 py-2 text-sm text-foreground hover:bg-muted transition-colors"
                  >
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Additional Tools */}
          <Button
            variant="ghost"
            size="sm"
            title="Settings"
          >
            <Icon name="Settings" size={16} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            title="Help"
          >
            <Icon name="HelpCircle" size={16} />
          </Button>
        </div>
      </div>
      {/* Status Indicators */}
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          {hasUnsavedChanges && (
            <div className="flex items-center space-x-2 text-warning">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span>Unsaved changes</span>
            </div>
          )}
          
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} />
            <span>Last saved: 2 minutes ago</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={14} />
            <span>1 editor active</span>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span>Syntax valid</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={14} />
            <span>Hot reload enabled</span>
          </div>
        </div>
      </div>
      {/* Overlay backdrop for export menu */}
      {showExportMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowExportMenu(false)}
        />
      )}
    </div>
  );
};

export default CodeToolbar;