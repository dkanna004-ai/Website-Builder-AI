import React, { useState, useRef, useCallback, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CanvasArea = ({ 
  selectedComponent, 
  onComponentSelect, 
  onComponentUpdate,
  deviceSize,
  isPreviewMode 
}) => {
  const [canvasComponents, setCanvasComponents] = useState([
    {
      id: 'header-1',
      type: 'heading',
      content: 'Welcome to Your Website',
      styles: {
        fontSize: '2.5rem',
        fontWeight: '700',
        color: '#1E293B',
        textAlign: 'center',
        marginBottom: '1rem'
      },
      position: { x: 50, y: 50 },
      size: { width: 600, height: 80 }
    },
    {
      id: 'paragraph-1',
      type: 'paragraph',
      content: 'Start building your amazing website with our drag-and-drop editor. Add components, customize styles, and create something beautiful.',
      styles: {
        fontSize: '1.125rem',
        color: '#64748B',
        textAlign: 'center',
        lineHeight: '1.75',
        marginBottom: '2rem'
      },
      position: { x: 50, y: 150 },
      size: { width: 600, height: 100 }
    },
    {
      id: 'button-1',
      type: 'button',
      content: 'Get Started',
      styles: {
        backgroundColor: '#2563EB',
        color: '#FFFFFF',
        padding: '0.75rem 2rem',
        borderRadius: '0.5rem',
        fontSize: '1rem',
        fontWeight: '500',
        border: 'none',
        cursor: 'pointer'
      },
      position: { x: 300, y: 280 },
      size: { width: 150, height: 48 }
    }
  ]);

  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);
  const canvasRef = useRef(null);

  const getDeviceStyles = () => {
    switch (deviceSize) {
      case 'mobile':
        return { width: '375px', height: '667px' };
      case 'tablet':
        return { width: '768px', height: '1024px' };
      case 'desktop':
      default:
        return { width: '100%', height: '100%', minHeight: '600px' };
    }
  };

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    
    try {
      const componentData = JSON.parse(e?.dataTransfer?.getData('application/json'));
      const rect = canvasRef?.current?.getBoundingClientRect();
      const x = e?.clientX - rect?.left;
      const y = e?.clientY - rect?.top;

      const newComponent = {
        id: `${componentData?.id}-${Date.now()}`,
        type: componentData?.id,
        content: getDefaultContent(componentData?.id),
        styles: getDefaultStyles(componentData?.id),
        position: { x: Math.max(0, x - 50), y: Math.max(0, y - 25) },
        size: getDefaultSize(componentData?.id)
      };

      setCanvasComponents(prev => [...prev, newComponent]);
    } catch (error) {
      console.error('Error dropping component:', error);
    }
  }, []);

  const getDefaultContent = (type) => {
    const defaults = {
      heading: 'New Heading',
      paragraph: 'This is a new paragraph. Click to edit this text.',
      button: 'Click Me',
      input: '',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=300&fit=crop',
      card: 'Card Content'
    };
    return defaults?.[type] || 'New Component';
  };

  const getDefaultStyles = (type) => {
    const defaults = {
      heading: {
        fontSize: '2rem',
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: '1rem'
      },
      paragraph: {
        fontSize: '1rem',
        color: '#64748B',
        lineHeight: '1.5',
        marginBottom: '1rem'
      },
      button: {
        backgroundColor: '#2563EB',
        color: '#FFFFFF',
        padding: '0.5rem 1rem',
        borderRadius: '0.375rem',
        border: 'none',
        cursor: 'pointer'
      },
      input: {
        border: '1px solid #E2E8F0',
        borderRadius: '0.375rem',
        padding: '0.5rem',
        fontSize: '1rem'
      }
    };
    return defaults?.[type] || {};
  };

  const getDefaultSize = (type) => {
    const defaults = {
      heading: { width: 300, height: 60 },
      paragraph: { width: 400, height: 80 },
      button: { width: 120, height: 40 },
      input: { width: 200, height: 40 },
      image: { width: 300, height: 200 },
      card: { width: 300, height: 200 }
    };
    return defaults?.[type] || { width: 200, height: 100 };
  };

  const handleComponentClick = (component, e) => {
    e?.stopPropagation();
    if (!isPreviewMode) {
      onComponentSelect(component);
    }
  };

  const handleMouseDown = (component, e) => {
    if (isPreviewMode) return;
    
    e?.stopPropagation();
    setIsDragging(true);
    
    const rect = e?.currentTarget?.getBoundingClientRect();
    setDragOffset({
      x: e?.clientX - rect?.left,
      y: e?.clientY - rect?.top
    });
    
    onComponentSelect(component);
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !selectedComponent || isPreviewMode) return;

    const canvasRect = canvasRef?.current?.getBoundingClientRect();
    const newX = e?.clientX - canvasRect?.left - dragOffset?.x;
    const newY = e?.clientY - canvasRect?.top - dragOffset?.y;

    setCanvasComponents(prev => 
      prev?.map(comp => 
        comp?.id === selectedComponent?.id
          ? { ...comp, position: { x: Math.max(0, newX), y: Math.max(0, newY) } }
          : comp
      )
    );
  }, [isDragging, selectedComponent, dragOffset, isPreviewMode]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const renderComponent = (component) => {
    const isSelected = selectedComponent?.id === component?.id;
    
    const componentStyle = {
      position: 'absolute',
      left: `${component?.position?.x}px`,
      top: `${component?.position?.y}px`,
      width: `${component?.size?.width}px`,
      height: `${component?.size?.height}px`,
      ...component?.styles,
      cursor: isPreviewMode ? 'default' : 'move',
      border: isSelected && !isPreviewMode ? '2px solid #2563EB' : 'none',
      outline: isSelected && !isPreviewMode ? '1px solid rgba(37, 99, 235, 0.3)' : 'none',
      outlineOffset: isSelected && !isPreviewMode ? '2px' : '0'
    };

    const content = (() => {
      switch (component?.type) {
        case 'heading':
          return <h1 style={component?.styles}>{component?.content}</h1>;
        case 'paragraph':
          return <p style={component?.styles}>{component?.content}</p>;
        case 'button':
          return <button style={component?.styles}>{component?.content}</button>;
        case 'input':
          return <input style={component?.styles} placeholder={component?.content || 'Enter text...'} />;
        case 'image':
          return <img src={component?.content} alt="Component" style={{ width: '100%', height: '100%', objectFit: 'cover', ...component?.styles }} />;
        default:
          return <div style={component?.styles}>{component?.content}</div>;
      }
    })();

    return (
      <div
        key={component?.id}
        style={componentStyle}
        onClick={(e) => handleComponentClick(component, e)}
        onMouseDown={(e) => handleMouseDown(component, e)}
        className={`${isSelected && !isPreviewMode ? 'ring-2 ring-primary ring-opacity-50' : ''}`}
      >
        {content}
        {isSelected && !isPreviewMode && (
          <div className="absolute -top-6 left-0 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
            {component?.type}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 bg-background relative overflow-hidden">
      {/* Canvas Toolbar */}
      {!isPreviewMode && (
        <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-card border border-border rounded-lg p-2 shadow-elevation-2">
          <Button
            variant={showGrid ? "default" : "ghost"}
            size="sm"
            onClick={() => setShowGrid(!showGrid)}
          >
            <Icon name="Grid3X3" size={16} />
          </Button>
          <div className="w-px h-6 bg-border"></div>
          <span className="text-xs text-muted-foreground">
            {canvasComponents?.length} components
          </span>
        </div>
      )}
      {/* Device Frame */}
      <div className="w-full h-full flex items-center justify-center p-8">
        <div 
          className={`bg-white border border-border shadow-elevation-3 relative overflow-auto ${
            deviceSize === 'mobile' ? 'rounded-[2rem]' : 
            deviceSize === 'tablet' ? 'rounded-xl' : 'rounded-lg'
          }`}
          style={getDeviceStyles()}
        >
          {/* Canvas */}
          <div
            ref={canvasRef}
            className={`w-full h-full relative ${showGrid && !isPreviewMode ? 'bg-grid-pattern' : ''}`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => !isPreviewMode && onComponentSelect(null)}
          >
            {/* Grid Pattern */}
            {showGrid && !isPreviewMode && (
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(37, 99, 235, 0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(37, 99, 235, 0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px'
                }}
              />
            )}

            {/* Drop Zone Indicator */}
            {!isPreviewMode && canvasComponents?.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Icon name="MousePointer" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Start Building</h3>
                  <p className="text-muted-foreground">
                    Drag components from the library to start building your website
                  </p>
                </div>
              </div>
            )}

            {/* Render Components */}
            {canvasComponents?.map(renderComponent)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CanvasArea;