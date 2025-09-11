import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PropertyEditor = ({ selectedComponent, onComponentUpdate, isCollapsed }) => {
  const [activeTab, setActiveTab] = useState('content');
  const [localStyles, setLocalStyles] = useState({});

  useEffect(() => {
    if (selectedComponent) {
      setLocalStyles(selectedComponent?.styles || {});
    }
  }, [selectedComponent]);

  const tabs = [
    { id: 'content', name: 'Content', icon: 'Type' },
    { id: 'style', name: 'Style', icon: 'Palette' },
    { id: 'layout', name: 'Layout', icon: 'Layout' },
    { id: 'advanced', name: 'Advanced', icon: 'Settings' }
  ];

  const fontSizeOptions = [
    { value: '0.75rem', label: '12px' },
    { value: '0.875rem', label: '14px' },
    { value: '1rem', label: '16px' },
    { value: '1.125rem', label: '18px' },
    { value: '1.25rem', label: '20px' },
    { value: '1.5rem', label: '24px' },
    { value: '2rem', label: '32px' },
    { value: '2.5rem', label: '40px' },
    { value: '3rem', label: '48px' }
  ];

  const fontWeightOptions = [
    { value: '300', label: 'Light' },
    { value: '400', label: 'Normal' },
    { value: '500', label: 'Medium' },
    { value: '600', label: 'Semibold' },
    { value: '700', label: 'Bold' },
    { value: '800', label: 'Extra Bold' }
  ];

  const textAlignOptions = [
    { value: 'left', label: 'Left' },
    { value: 'center', label: 'Center' },
    { value: 'right', label: 'Right' },
    { value: 'justify', label: 'Justify' }
  ];

  const handleStyleChange = (property, value) => {
    const newStyles = { ...localStyles, [property]: value };
    setLocalStyles(newStyles);
    
    if (selectedComponent) {
      onComponentUpdate({
        ...selectedComponent,
        styles: newStyles
      });
    }
  };

  const handleContentChange = (value) => {
    if (selectedComponent) {
      onComponentUpdate({
        ...selectedComponent,
        content: value
      });
    }
  };

  const handleSizeChange = (dimension, value) => {
    if (selectedComponent) {
      onComponentUpdate({
        ...selectedComponent,
        size: {
          ...selectedComponent?.size,
          [dimension]: parseInt(value) || 0
        }
      });
    }
  };

  const handlePositionChange = (axis, value) => {
    if (selectedComponent) {
      onComponentUpdate({
        ...selectedComponent,
        position: {
          ...selectedComponent?.position,
          [axis]: parseInt(value) || 0
        }
      });
    }
  };

  if (isCollapsed) {
    return (
      <div className="w-16 bg-card border-l border-border h-full flex flex-col items-center py-4 space-y-4">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              activeTab === tab?.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
            title={tab?.name}
          >
            <Icon name={tab?.icon} size={18} />
          </button>
        ))}
      </div>
    );
  }

  if (!selectedComponent) {
    return (
      <div className="w-80 bg-card border-l border-border h-full flex items-center justify-center">
        <div className="text-center p-6">
          <Icon name="MousePointer" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Selection</h3>
          <p className="text-sm text-muted-foreground">
            Select a component on the canvas to edit its properties
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-l border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Properties</h2>
          <Button variant="ghost" size="sm">
            <Icon name="MoreHorizontal" size={16} />
          </Button>
        </div>
        
        <div className="flex items-center space-x-2 text-sm">
          <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
            <Icon name="Square" size={12} color="white" />
          </div>
          <span className="font-medium text-foreground">{selectedComponent?.type}</span>
          <span className="text-muted-foreground">#{selectedComponent?.id}</span>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mt-4">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={tab?.icon} size={14} />
              <span className="hidden sm:inline">{tab?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'content' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Content</label>
              {selectedComponent?.type === 'paragraph' || selectedComponent?.type === 'heading' ? (
                <textarea
                  value={selectedComponent?.content}
                  onChange={(e) => handleContentChange(e?.target?.value)}
                  className="w-full h-24 px-3 py-2 border border-border rounded-md bg-background text-foreground resize-none"
                  placeholder="Enter text content..."
                />
              ) : (
                <Input
                  type="text"
                  value={selectedComponent?.content}
                  onChange={(e) => handleContentChange(e?.target?.value)}
                  placeholder="Enter content..."
                />
              )}
            </div>

            {selectedComponent?.type === 'image' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Alt Text</label>
                <Input
                  type="text"
                  placeholder="Describe the image..."
                />
              </div>
            )}

            {selectedComponent?.type === 'button' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Action</label>
                <Select
                  options={[
                    { value: 'none', label: 'No Action' },
                    { value: 'link', label: 'Navigate to URL' },
                    { value: 'scroll', label: 'Scroll to Section' },
                    { value: 'modal', label: 'Open Modal' }
                  ]}
                  value="none"
                  onChange={() => {}}
                  placeholder="Select action..."
                />
              </div>
            )}
          </div>
        )}

        {activeTab === 'style' && (
          <div className="space-y-4">
            {/* Typography */}
            {(selectedComponent?.type === 'heading' || selectedComponent?.type === 'paragraph' || selectedComponent?.type === 'button') && (
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground">Typography</h4>
                
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Font Size</label>
                  <Select
                    options={fontSizeOptions}
                    value={localStyles?.fontSize || '1rem'}
                    onChange={(value) => handleStyleChange('fontSize', value)}
                  />
                </div>

                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Font Weight</label>
                  <Select
                    options={fontWeightOptions}
                    value={localStyles?.fontWeight || '400'}
                    onChange={(value) => handleStyleChange('fontWeight', value)}
                  />
                </div>

                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Text Align</label>
                  <Select
                    options={textAlignOptions}
                    value={localStyles?.textAlign || 'left'}
                    onChange={(value) => handleStyleChange('textAlign', value)}
                  />
                </div>

                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Color</label>
                  <div className="flex space-x-2">
                    <input
                      type="color"
                      value={localStyles?.color || '#000000'}
                      onChange={(e) => handleStyleChange('color', e?.target?.value)}
                      className="w-12 h-8 border border-border rounded cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={localStyles?.color || '#000000'}
                      onChange={(e) => handleStyleChange('color', e?.target?.value)}
                      placeholder="#000000"
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Background */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Background</h4>
              
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Background Color</label>
                <div className="flex space-x-2">
                  <input
                    type="color"
                    value={localStyles?.backgroundColor || '#ffffff'}
                    onChange={(e) => handleStyleChange('backgroundColor', e?.target?.value)}
                    className="w-12 h-8 border border-border rounded cursor-pointer"
                  />
                  <Input
                    type="text"
                    value={localStyles?.backgroundColor || '#ffffff'}
                    onChange={(e) => handleStyleChange('backgroundColor', e?.target?.value)}
                    placeholder="#ffffff"
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Border */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Border</h4>
              
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Border Radius</label>
                <Input
                  type="text"
                  value={localStyles?.borderRadius || '0'}
                  onChange={(e) => handleStyleChange('borderRadius', e?.target?.value)}
                  placeholder="0px"
                />
              </div>

              <div>
                <label className="block text-xs text-muted-foreground mb-1">Border Width</label>
                <Input
                  type="text"
                  value={localStyles?.borderWidth || '0'}
                  onChange={(e) => handleStyleChange('borderWidth', e?.target?.value)}
                  placeholder="0px"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'layout' && (
          <div className="space-y-4">
            {/* Position */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Position</h4>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">X</label>
                  <Input
                    type="number"
                    value={selectedComponent?.position?.x || 0}
                    onChange={(e) => handlePositionChange('x', e?.target?.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Y</label>
                  <Input
                    type="number"
                    value={selectedComponent?.position?.y || 0}
                    onChange={(e) => handlePositionChange('y', e?.target?.value)}
                  />
                </div>
              </div>
            </div>

            {/* Size */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Size</h4>
              
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Width</label>
                  <Input
                    type="number"
                    value={selectedComponent?.size?.width || 0}
                    onChange={(e) => handleSizeChange('width', e?.target?.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted-foreground mb-1">Height</label>
                  <Input
                    type="number"
                    value={selectedComponent?.size?.height || 0}
                    onChange={(e) => handleSizeChange('height', e?.target?.value)}
                  />
                </div>
              </div>
            </div>

            {/* Spacing */}
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Spacing</h4>
              
              <div>
                <label className="block text-xs text-muted-foreground mb-1">Padding</label>
                <Input
                  type="text"
                  value={localStyles?.padding || '0'}
                  onChange={(e) => handleStyleChange('padding', e?.target?.value)}
                  placeholder="0px"
                />
              </div>

              <div>
                <label className="block text-xs text-muted-foreground mb-1">Margin</label>
                <Input
                  type="text"
                  value={localStyles?.margin || '0'}
                  onChange={(e) => handleStyleChange('margin', e?.target?.value)}
                  placeholder="0px"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'advanced' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">CSS Classes</label>
              <Input
                type="text"
                placeholder="custom-class another-class"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Custom CSS</label>
              <textarea
                className="w-full h-32 px-3 py-2 border border-border rounded-md bg-background text-foreground font-mono text-sm resize-none"
                placeholder="/* Custom CSS */
.custom-class {
  /* Your styles here */
}"
              />
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium text-foreground">Actions</h4>
              <Button variant="outline" size="sm" className="w-full">
                <Icon name="Copy" size={14} />
                Duplicate Component
              </Button>
              <Button variant="destructive" size="sm" className="w-full">
                <Icon name="Trash2" size={14} />
                Delete Component
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyEditor;