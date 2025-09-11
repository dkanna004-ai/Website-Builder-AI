import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import QuickActionsToolbar from '../../components/ui/QuickActionsToolbar';
import AIChatAssistant from '../../components/ui/AIChatAssistant';
import ComponentLibrary from './components/ComponentLibrary';
import CanvasArea from './components/CanvasArea';
import PropertyEditor from './components/PropertyEditor';
import DevicePreview from './components/DevicePreview';
import LayersPanel from './components/LayersPanel';

const VisualEditor = () => {
  const navigate = useNavigate();
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [deviceSize, setDeviceSize] = useState('desktop');
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState('2 minutes ago');
  const [canUndo, setCanUndo] = useState(true);
  const [canRedo, setCanRedo] = useState(false);
  
  // Panel visibility states
  const [showComponentLibrary, setShowComponentLibrary] = useState(true);
  const [showPropertyEditor, setShowPropertyEditor] = useState(true);
  const [showLayersPanel, setShowLayersPanel] = useState(false);
  const [isComponentLibraryCollapsed, setIsComponentLibraryCollapsed] = useState(false);
  const [isPropertyEditorCollapsed, setIsPropertyEditorCollapsed] = useState(false);

  // Mock components data for layers panel
  const [canvasComponents, setCanvasComponents] = useState([
    {
      id: 'header-1',
      type: 'heading',
      content: 'Welcome to Your Website',
      styles: { fontSize: '2.5rem', fontWeight: '700', color: '#1E293B' },
      position: { x: 50, y: 50 },
      size: { width: 600, height: 80 }
    },
    {
      id: 'paragraph-1',
      type: 'paragraph',
      content: 'Start building your amazing website with our drag-and-drop editor.',
      styles: { fontSize: '1.125rem', color: '#64748B' },
      position: { x: 50, y: 150 },
      size: { width: 600, height: 100 }
    },
    {
      id: 'button-1',
      type: 'button',
      content: 'Get Started',
      styles: { backgroundColor: '#2563EB', color: '#FFFFFF' },
      position: { x: 300, y: 280 },
      size: { width: 150, height: 48 }
    }
  ]);

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    // Simulate save operation
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved('Just now');
    }, 1500);
  }, []);

  const handleUndo = useCallback(() => {
    // Implement undo logic
    console.log('Undo action');
  }, []);

  const handleRedo = useCallback(() => {
    // Implement redo logic
    console.log('Redo action');
  }, []);

  const handlePreview = useCallback((previewMode) => {
    setIsPreviewMode(previewMode);
  }, []);

  const handleComponentSelect = useCallback((component) => {
    setSelectedComponent(component);
  }, []);

  const handleComponentUpdate = useCallback((updatedComponent) => {
    setCanvasComponents(prev => 
      prev?.map(comp => 
        comp?.id === updatedComponent?.id ? updatedComponent : comp
      )
    );
    setSelectedComponent(updatedComponent);
  }, []);

  const handleComponentReorder = useCallback((draggedId, targetId) => {
    setCanvasComponents(prev => {
      const draggedIndex = prev?.findIndex(comp => comp?.id === draggedId);
      const targetIndex = prev?.findIndex(comp => comp?.id === targetId);
      
      if (draggedIndex === -1 || targetIndex === -1) return prev;
      
      const newComponents = [...prev];
      const [draggedComponent] = newComponents?.splice(draggedIndex, 1);
      newComponents?.splice(targetIndex, 0, draggedComponent);
      
      return newComponents;
    });
  }, []);

  const handleComponentDelete = useCallback((componentId) => {
    setCanvasComponents(prev => prev?.filter(comp => comp?.id !== componentId));
    if (selectedComponent?.id === componentId) {
      setSelectedComponent(null);
    }
  }, [selectedComponent]);

  const handleComponentToggleVisibility = useCallback((componentId) => {
    setCanvasComponents(prev => 
      prev?.map(comp => 
        comp?.id === componentId 
          ? { ...comp, hidden: !comp?.hidden }
          : comp
      )
    );
  }, []);

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <Header />
      {/* Quick Actions Toolbar */}
      <QuickActionsToolbar
        onSave={handleSave}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onPreview={handlePreview}
        canUndo={canUndo}
        canRedo={canRedo}
        isSaving={isSaving}
        lastSaved={lastSaved}
      />
      {/* Main Editor Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Component Library or Layers */}
        <div className="flex">
          {showComponentLibrary && (
            <ComponentLibrary
              isCollapsed={isComponentLibraryCollapsed}
              onDragStart={(component) => console.log('Dragging:', component)}
            />
          )}
          
          {showLayersPanel && (
            <LayersPanel
              components={canvasComponents}
              selectedComponent={selectedComponent}
              onComponentSelect={handleComponentSelect}
              onComponentReorder={handleComponentReorder}
              onComponentToggleVisibility={handleComponentToggleVisibility}
              onComponentDelete={handleComponentDelete}
            />
          )}
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Canvas Toolbar */}
          <div className="bg-card border-b border-border px-6 py-3 flex items-center justify-between">
            {/* Left Controls */}
            <div className="flex items-center space-x-2">
              <Button
                variant={showComponentLibrary ? "default" : "ghost"}
                size="sm"
                onClick={() => setShowComponentLibrary(!showComponentLibrary)}
              >
                <Icon name="Package" size={16} />
                <span className="hidden sm:inline ml-2">Components</span>
              </Button>
              
              <Button
                variant={showLayersPanel ? "default" : "ghost"}
                size="sm"
                onClick={() => setShowLayersPanel(!showLayersPanel)}
              >
                <Icon name="Layers" size={16} />
                <span className="hidden sm:inline ml-2">Layers</span>
              </Button>

              <div className="w-px h-6 bg-border"></div>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsComponentLibraryCollapsed(!isComponentLibraryCollapsed)}
                disabled={!showComponentLibrary}
              >
                <Icon name={isComponentLibraryCollapsed ? "PanelLeftOpen" : "PanelLeftClose"} size={16} />
              </Button>
            </div>

            {/* Center - Device Preview */}
            <DevicePreview
              deviceSize={deviceSize}
              onDeviceChange={setDeviceSize}
              isPreviewMode={isPreviewMode}
              onPreviewToggle={() => setIsPreviewMode(!isPreviewMode)}
            />

            {/* Right Controls */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsPropertyEditorCollapsed(!isPropertyEditorCollapsed)}
                disabled={!showPropertyEditor}
              >
                <Icon name={isPropertyEditorCollapsed ? "PanelRightOpen" : "PanelRightClose"} size={16} />
              </Button>

              <div className="w-px h-6 bg-border"></div>

              <Button
                variant={showPropertyEditor ? "default" : "ghost"}
                size="sm"
                onClick={() => setShowPropertyEditor(!showPropertyEditor)}
              >
                <Icon name="Settings" size={16} />
                <span className="hidden sm:inline ml-2">Properties</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/code-preview')}
              >
                <Icon name="Code" size={16} />
                <span className="hidden sm:inline ml-2">View Code</span>
              </Button>

              <Button
                variant="default"
                size="sm"
                onClick={() => navigate('/deployment-center')}
              >
                <Icon name="Rocket" size={16} />
                <span className="hidden sm:inline ml-2">Deploy</span>
              </Button>
            </div>
          </div>

          {/* Canvas */}
          <CanvasArea
            selectedComponent={selectedComponent}
            onComponentSelect={handleComponentSelect}
            onComponentUpdate={handleComponentUpdate}
            deviceSize={deviceSize}
            isPreviewMode={isPreviewMode}
          />
        </div>

        {/* Right Sidebar - Property Editor */}
        {showPropertyEditor && (
          <PropertyEditor
            selectedComponent={selectedComponent}
            onComponentUpdate={handleComponentUpdate}
            isCollapsed={isPropertyEditorCollapsed}
          />
        )}
      </div>
      {/* AI Chat Assistant */}
      <AIChatAssistant
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
      />
      {/* Status Bar */}
      <div className="bg-card border-t border-border px-6 py-2">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4 text-muted-foreground">
            <span>Canvas: {deviceSize}</span>
            <span>•</span>
            <span>{canvasComponents?.length} components</span>
            <span>•</span>
            <span>Mode: {isPreviewMode ? 'Preview' : 'Edit'}</span>
          </div>
          
          <div className="flex items-center space-x-4 text-muted-foreground">
            {selectedComponent && (
              <>
                <span>Selected: {selectedComponent?.type}</span>
                <span>•</span>
              </>
            )}
            <span>Zoom: 100%</span>
            <span>•</span>
            <span className={isSaving ? 'text-warning' : 'text-success'}>
              {isSaving ? 'Saving...' : `Saved ${lastSaved}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualEditor;