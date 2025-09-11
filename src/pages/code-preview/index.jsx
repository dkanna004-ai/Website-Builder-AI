import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionsToolbar from '../../components/ui/QuickActionsToolbar';
import AIChatAssistant from '../../components/ui/AIChatAssistant';

// Import page components
import FileTreeNavigator from './components/FileTreeNavigator';
import CodeEditor from './components/CodeEditor';
import LivePreview from './components/LivePreview';
import CodeToolbar from './components/CodeToolbar';
import ValidationPanel from './components/ValidationPanel';

const CodePreview = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState('src/pages/Home.jsx');
  const [currentCode, setCurrentCode] = useState('');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState('2 minutes ago');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showValidation, setShowValidation] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [layout, setLayout] = useState('split'); // 'split', 'code-only', 'preview-only'
  const [isMobile, setIsMobile] = useState(false);
  const [mobileTab, setMobileTab] = useState('code'); // 'files', 'code', 'preview'

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleFileSelect = (filePath, fileData) => {
    if (hasUnsavedChanges) {
      const confirmLeave = window.confirm('You have unsaved changes. Do you want to continue?');
      if (!confirmLeave) return;
    }
    
    setSelectedFile(filePath);
    setHasUnsavedChanges(false);
  };

  const handleCodeChange = (newCode) => {
    setCurrentCode(newCode);
    setHasUnsavedChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setHasUnsavedChanges(false);
    setIsSaving(false);
    setLastSaved('just now');
  };

  const handleExport = (format) => {
    console.log('Exporting as:', format);
    // Implementation for different export formats
  };

  const handleFormat = () => {
    // Code formatting logic would be handled by CodeEditor
    console.log('Formatting code...');
  };

  const handleSearch = () => {
    // Search functionality would be handled by CodeEditor
    console.log('Opening search...');
  };

  const layoutOptions = [
    { id: 'split', label: 'Split View', icon: 'Columns' },
    { id: 'code-only', label: 'Code Only', icon: 'Code' },
    { id: 'preview-only', label: 'Preview Only', icon: 'Eye' }
  ];

  const mobileTabOptions = [
    { id: 'files', label: 'Files', icon: 'FolderOpen' },
    { id: 'code', label: 'Code', icon: 'Code' },
    { id: 'preview', label: 'Preview', icon: 'Eye' }
  ];

  // Mobile Layout
  if (isMobile) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16">
          {/* Mobile Toolbar */}
          <div className="bg-card border-b border-border p-4">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-foreground">Code Preview</h1>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowValidation(!showValidation)}
              >
                <Icon name="AlertTriangle" size={16} />
              </Button>
            </div>
            
            {/* Mobile Tab Navigation */}
            <div className="flex space-x-1 bg-muted rounded-lg p-1">
              {mobileTabOptions?.map((tab) => (
                <Button
                  key={tab?.id}
                  variant={mobileTab === tab?.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setMobileTab(tab?.id)}
                  className="flex-1 flex items-center justify-center space-x-2"
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Mobile Content */}
          <div className="h-[calc(100vh-140px)]">
            {mobileTab === 'files' && (
              <FileTreeNavigator
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
              />
            )}
            
            {mobileTab === 'code' && (
              <div className="h-full flex flex-col">
                <CodeToolbar
                  onSave={handleSave}
                  onExport={handleExport}
                  onFormat={handleFormat}
                  onSearch={handleSearch}
                  isSaving={isSaving}
                  hasUnsavedChanges={hasUnsavedChanges}
                />
                <CodeEditor
                  selectedFile={selectedFile}
                  onCodeChange={handleCodeChange}
                  isModified={hasUnsavedChanges}
                />
              </div>
            )}
            
            {mobileTab === 'preview' && (
              <LivePreview
                code={currentCode}
                selectedFile={selectedFile}
              />
            )}
          </div>
        </div>
        <ValidationPanel
          isOpen={showValidation}
          onToggle={() => setShowValidation(!showValidation)}
        />
        <AIChatAssistant
          isOpen={isChatOpen}
          onToggle={() => setIsChatOpen(!isChatOpen)}
        />
      </div>
    );
  }

  // Desktop Layout
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar 
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      <div className={`pt-16 transition-all duration-300 ${
        sidebarCollapsed ? 'ml-16' : 'ml-60'
      }`}>
        <QuickActionsToolbar
          onSave={handleSave}
          onUndo={() => console.log('Undo action')}
          onRedo={() => console.log('Redo action')}
          onPreview={() => console.log('Preview action')}
          canUndo={true}
          canRedo={false}
          isSaving={isSaving}
          lastSaved={lastSaved}
        />

        {/* Main Content Area */}
        <div className="h-[calc(100vh-128px)] flex flex-col">
          {/* Layout Controls */}
          <div className="bg-card border-b border-border px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold text-foreground">Code Preview</h1>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Layout:</span>
                  {layoutOptions?.map((option) => (
                    <Button
                      key={option?.id}
                      variant={layout === option?.id ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setLayout(option?.id)}
                      title={option?.label}
                    >
                      <Icon name={option?.icon} size={16} />
                    </Button>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowValidation(!showValidation)}
                >
                  <Icon name="AlertTriangle" size={16} />
                  <span className="ml-2">Validation</span>
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/visual-editor')}
                >
                  <Icon name="ArrowLeft" size={16} />
                  <span className="ml-2">Back to Editor</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Code Interface */}
          <div className="flex-1 flex overflow-hidden">
            {/* File Tree */}
            <div className="w-64 border-r border-border">
              <FileTreeNavigator
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
              />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex">
              {/* Code Editor */}
              {(layout === 'split' || layout === 'code-only') && (
                <div className={`${layout === 'split' ? 'w-1/2' : 'w-full'} flex flex-col border-r border-border`}>
                  <CodeToolbar
                    onSave={handleSave}
                    onExport={handleExport}
                    onFormat={handleFormat}
                    onSearch={handleSearch}
                    isSaving={isSaving}
                    hasUnsavedChanges={hasUnsavedChanges}
                  />
                  <CodeEditor
                    selectedFile={selectedFile}
                    onCodeChange={handleCodeChange}
                    isModified={hasUnsavedChanges}
                  />
                </div>
              )}

              {/* Live Preview */}
              {(layout === 'split' || layout === 'preview-only') && (
                <div className={`${layout === 'split' ? 'w-1/2' : 'w-full'}`}>
                  <LivePreview
                    code={currentCode}
                    selectedFile={selectedFile}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <ValidationPanel
          isOpen={showValidation}
          onToggle={() => setShowValidation(!showValidation)}
        />

        <AIChatAssistant
          isOpen={isChatOpen}
          onToggle={() => setIsChatOpen(!isChatOpen)}
        />
      </div>
    </div>
  );
};

export default CodePreview;