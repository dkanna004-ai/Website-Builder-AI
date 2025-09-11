import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LayersPanel = ({ 
  components = [], 
  selectedComponent, 
  onComponentSelect, 
  onComponentReorder,
  onComponentToggleVisibility,
  onComponentDelete 
}) => {
  const [expandedGroups, setExpandedGroups] = useState(new Set(['root']));

  const toggleGroup = (groupId) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded?.has(groupId)) {
      newExpanded?.delete(groupId);
    } else {
      newExpanded?.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  const getComponentIcon = (type) => {
    const icons = {
      heading: 'Heading1',
      paragraph: 'Type',
      button: 'MousePointer',
      input: 'Type',
      image: 'Image',
      container: 'Square',
      section: 'Rectangle',
      grid: 'Grid3X3',
      flexbox: 'AlignLeft',
      card: 'Square',
      form: 'FileText'
    };
    return icons?.[type] || 'Square';
  };

  const handleDragStart = (e, component) => {
    e?.dataTransfer?.setData('text/plain', component?.id);
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
  };

  const handleDrop = (e, targetComponent) => {
    e?.preventDefault();
    const draggedId = e?.dataTransfer?.getData('text/plain');
    if (draggedId !== targetComponent?.id) {
      onComponentReorder?.(draggedId, targetComponent?.id);
    }
  };

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Layers</h2>
          <Button variant="ghost" size="sm">
            <Icon name="MoreHorizontal" size={16} />
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="flex-1">
            <Icon name="Eye" size={14} />
            <span className="ml-1">Show All</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-1">
            <Icon name="Lock" size={14} />
            <span className="ml-1">Lock All</span>
          </Button>
        </div>
      </div>
      {/* Layers Tree */}
      <div className="flex-1 overflow-y-auto p-2">
        {components?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Layers" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-sm font-medium text-foreground mb-2">No Components</h3>
            <p className="text-xs text-muted-foreground">
              Add components to the canvas to see them here
            </p>
          </div>
        ) : (
          <div className="space-y-1">
            {/* Root Group */}
            <div className="mb-2">
              <button
                onClick={() => toggleGroup('root')}
                className="flex items-center space-x-2 w-full p-2 rounded-md hover:bg-muted transition-colors"
              >
                <Icon 
                  name={expandedGroups?.has('root') ? "ChevronDown" : "ChevronRight"} 
                  size={14} 
                />
                <Icon name="Folder" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Page</span>
                <span className="text-xs text-muted-foreground ml-auto">
                  {components?.length}
                </span>
              </button>
            </div>

            {/* Components List */}
            {expandedGroups?.has('root') && (
              <div className="ml-4 space-y-1">
                {components?.map((component, index) => (
                  <div
                    key={component?.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, component)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, component)}
                    className={`group flex items-center space-x-2 p-2 rounded-md cursor-pointer transition-colors ${
                      selectedComponent?.id === component?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    }`}
                    onClick={() => onComponentSelect(component)}
                  >
                    {/* Drag Handle */}
                    <Icon 
                      name="GripVertical" 
                      size={12} 
                      className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" 
                    />

                    {/* Component Icon */}
                    <Icon 
                      name={getComponentIcon(component?.type)} 
                      size={16} 
                      className={selectedComponent?.id === component?.id ? 'text-primary-foreground' : 'text-muted-foreground'}
                    />

                    {/* Component Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium truncate">
                          {component?.type}
                        </span>
                        <span className="text-xs opacity-70">
                          #{index + 1}
                        </span>
                      </div>
                      {component?.content && (
                        <p className="text-xs opacity-70 truncate">
                          {typeof component?.content === 'string' 
                            ? component?.content?.substring(0, 20) + (component?.content?.length > 20 ? '...' : '')
                            : 'Component'
                          }
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e?.stopPropagation();
                          onComponentToggleVisibility?.(component?.id);
                        }}
                        className="p-1 rounded hover:bg-muted-foreground/20"
                        title="Toggle visibility"
                      >
                        <Icon name="Eye" size={12} />
                      </button>
                      <button
                        onClick={(e) => {
                          e?.stopPropagation();
                          onComponentDelete?.(component?.id);
                        }}
                        className="p-1 rounded hover:bg-destructive hover:text-destructive-foreground"
                        title="Delete component"
                      >
                        <Icon name="Trash2" size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      {/* Footer Actions */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{components?.length} components</span>
          <Button variant="ghost" size="sm">
            <Icon name="Plus" size={14} />
            <span className="ml-1">Add Group</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LayersPanel;