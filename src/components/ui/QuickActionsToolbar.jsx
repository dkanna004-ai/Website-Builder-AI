import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionsToolbar = ({ 
  onSave,
  onUndo,
  onRedo,
  onPreview,
  canUndo = false,
  canRedo = false,
  isSaving = false,
  lastSaved = null
}) => {
  const location = useLocation();
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const getContextualActions = () => {
    const path = location?.pathname;
    
    switch (path) {
      case '/visual-editor':
        return [
          { 
            label: 'Save', 
            icon: 'Save', 
            onClick: onSave, 
            disabled: isSaving,
            loading: isSaving,
            variant: 'default',
            shortcut: 'Ctrl+S'
          },
          { 
            label: 'Undo', 
            icon: 'Undo2', 
            onClick: onUndo, 
            disabled: !canUndo,
            shortcut: 'Ctrl+Z'
          },
          { 
            label: 'Redo', 
            icon: 'Redo2', 
            onClick: onRedo, 
            disabled: !canRedo,
            shortcut: 'Ctrl+Y'
          },
          { 
            label: isPreviewMode ? 'Edit' : 'Preview', 
            icon: isPreviewMode ? 'Edit' : 'Eye', 
            onClick: () => {
              setIsPreviewMode(!isPreviewMode);
              onPreview?.(!isPreviewMode);
            },
            variant: isPreviewMode ? 'secondary' : 'outline',
            shortcut: 'Ctrl+P'
          },
          { 
            label: 'Responsive', 
            icon: 'Smartphone', 
            onClick: () => {},
            variant: 'ghost'
          }
        ];
      
      case '/code-preview':
        return [
          { 
            label: 'Save', 
            icon: 'Save', 
            onClick: onSave, 
            disabled: isSaving,
            loading: isSaving,
            shortcut: 'Ctrl+S'
          },
          { 
            label: 'Copy Code', 
            icon: 'Copy', 
            onClick: () => {},
            shortcut: 'Ctrl+C'
          },
          { 
            label: 'Download', 
            icon: 'Download', 
            onClick: () => {},
            shortcut: 'Ctrl+D'
          },
          { 
            label: 'Format', 
            icon: 'Code', 
            onClick: () => {},
            variant: 'outline'
          }
        ];
      
      case '/database-schema-builder':
        return [
          { 
            label: 'Save Schema', 
            icon: 'Save', 
            onClick: onSave, 
            disabled: isSaving,
            loading: isSaving,
            shortcut: 'Ctrl+S'
          },
          { 
            label: 'Undo', 
            icon: 'Undo2', 
            onClick: onUndo, 
            disabled: !canUndo,
            shortcut: 'Ctrl+Z'
          },
          { 
            label: 'Add Table', 
            icon: 'Plus', 
            onClick: () => {},
            variant: 'default'
          },
          { 
            label: 'Generate SQL', 
            icon: 'Database', 
            onClick: () => {},
            variant: 'outline'
          }
        ];
      
      default:
        return [
          { 
            label: 'Save', 
            icon: 'Save', 
            onClick: onSave, 
            disabled: isSaving,
            loading: isSaving,
            shortcut: 'Ctrl+S'
          },
          { 
            label: 'Refresh', 
            icon: 'RefreshCw', 
            onClick: () => window.location?.reload(),
            variant: 'ghost'
          }
        ];
    }
  };

  const actions = getContextualActions();

  // Keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 's':
            e?.preventDefault();
            onSave?.();
            break;
          case 'z':
            if (!e?.shiftKey) {
              e?.preventDefault();
              onUndo?.();
            }
            break;
          case 'y':
            e?.preventDefault();
            onRedo?.();
            break;
          case 'p':
            e?.preventDefault();
            setIsPreviewMode(!isPreviewMode);
            onPreview?.(!isPreviewMode);
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSave, onUndo, onRedo, onPreview, isPreviewMode]);

  return (
    <div className="bg-card border-b border-border px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Actions */}
        <div className="flex items-center space-x-2">
          {actions?.map((action, index) => (
            <Button
              key={index}
              variant={action?.variant || 'ghost'}
              size="sm"
              onClick={action?.onClick}
              disabled={action?.disabled}
              loading={action?.loading}
              className="flex items-center space-x-2"
              title={action?.shortcut ? `${action?.label} (${action?.shortcut})` : action?.label}
            >
              <Icon name={action?.icon} size={16} />
              <span className="hidden sm:inline">{action?.label}</span>
            </Button>
          ))}
        </div>

        {/* Status Info */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          {lastSaved && (
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={14} />
              <span>Saved {lastSaved}</span>
            </div>
          )}
          
          {isSaving && (
            <div className="flex items-center space-x-2 text-warning">
              <Icon name="Loader2" size={14} className="animate-spin" />
              <span>Saving...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickActionsToolbar;