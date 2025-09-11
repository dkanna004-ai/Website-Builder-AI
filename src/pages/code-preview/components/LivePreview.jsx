import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LivePreview = ({ code, selectedFile }) => {
  const [viewportSize, setViewportSize] = useState('desktop');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showConsole, setShowConsole] = useState(false);
  const iframeRef = useRef(null);

  const viewportSizes = {
    mobile: { width: '375px', height: '667px', label: 'Mobile', icon: 'Smartphone' },
    tablet: { width: '768px', height: '1024px', label: 'Tablet', icon: 'Tablet' },
    desktop: { width: '100%', height: '100%', label: 'Desktop', icon: 'Monitor' }
  };

  const consoleMessages = [
    { type: 'info', message: 'Component rendered successfully', timestamp: '17:45:23' },
    { type: 'warning', message: 'Prop validation warning in Header component', timestamp: '17:45:18' },
    { type: 'error', message: 'Cannot read property of undefined', timestamp: '17:44:55' },
    { type: 'log', message: 'API call completed', timestamp: '17:44:32' }
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      if (iframeRef?.current) {
        iframeRef.current.src = iframeRef?.current?.src;
      }
      setIsRefreshing(false);
    }, 1000);
  };

  const handleViewportChange = (size) => {
    setViewportSize(size);
  };

  const getConsoleIcon = (type) => {
    switch (type) {
      case 'error': return 'AlertCircle';
      case 'warning': return 'AlertTriangle';
      case 'info': return 'Info';
      default: return 'Terminal';
    }
  };

  const getConsoleColor = (type) => {
    switch (type) {
      case 'error': return 'text-error';
      case 'warning': return 'text-warning';
      case 'info': return 'text-primary';
      default: return 'text-foreground';
    }
  };

  // Generate preview HTML content
  const generatePreviewHTML = () => {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Live Preview</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        body { margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
        .preview-container { min-height: 100vh; }
    </style>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        ${code || '// No code to preview'}
        
        // Render the component if it exists
        if (typeof Home !== 'undefined') {
            ReactDOM.render(React.createElement(Home), document.getElementById('root'));
        } else if (typeof Header !== 'undefined') {
            ReactDOM.render(React.createElement(Header), document.getElementById('root'));
        } else {
            ReactDOM.render(
                React.createElement('div', { 
                    className: 'flex items-center justify-center min-h-screen bg-gray-50' 
                }, 
                React.createElement('div', { 
                    className: 'text-center p-8' 
                }, 
                React.createElement('h2', { 
                    className: 'text-2xl font-bold text-gray-900 mb-4' 
                }, 'Live Preview'),
                React.createElement('p', { 
                    className: 'text-gray-600' 
                }, 'Select a component file to see the live preview')
                )), 
                document.getElementById('root')
            );
        }
    </script>
</body>
</html>`;
  };

  return (
    <div className="h-full bg-card flex flex-col">
      {/* Preview Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-foreground">Live Preview</span>
          {selectedFile && (
            <span className="text-xs text-muted-foreground">
              • {selectedFile}
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Viewport Size Controls */}
          <div className="flex items-center space-x-1 border border-border rounded-lg p-1">
            {Object.entries(viewportSizes)?.map(([key, size]) => (
              <Button
                key={key}
                variant={viewportSize === key ? "default" : "ghost"}
                size="sm"
                onClick={() => handleViewportChange(key)}
                title={size?.label}
              >
                <Icon name={size?.icon} size={14} />
              </Button>
            ))}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            title="Refresh Preview"
          >
            <Icon 
              name="RefreshCw" 
              size={14} 
              className={isRefreshing ? 'animate-spin' : ''}
            />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowConsole(!showConsole)}
            title="Toggle Console"
          >
            <Icon name="Terminal" size={14} />
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            title="Open in New Tab"
          >
            <Icon name="ExternalLink" size={14} />
          </Button>
        </div>
      </div>
      {/* Preview Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex items-center justify-center p-4 bg-muted/10">
          <div 
            className="bg-white border border-border shadow-lg transition-all duration-300"
            style={{
              width: viewportSizes?.[viewportSize]?.width,
              height: viewportSizes?.[viewportSize]?.height,
              maxWidth: '100%',
              maxHeight: '100%'
            }}
          >
            <iframe
              ref={iframeRef}
              srcDoc={generatePreviewHTML()}
              className="w-full h-full border-0"
              title="Live Preview"
              sandbox="allow-scripts allow-same-origin"
            />
          </div>
        </div>

        {/* Console Panel */}
        {showConsole && (
          <div className="h-48 border-t border-border bg-card">
            <div className="flex items-center justify-between p-3 border-b border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Terminal" size={16} />
                <span className="text-sm font-medium">Console</span>
                <span className="text-xs text-muted-foreground">
                  ({consoleMessages?.length} messages)
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowConsole(false)}
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
            
            <div className="h-full overflow-y-auto p-3 space-y-2 font-mono text-sm">
              {consoleMessages?.map((msg, index) => (
                <div key={index} className="flex items-start space-x-2">
                  <Icon 
                    name={getConsoleIcon(msg?.type)} 
                    size={14} 
                    className={getConsoleColor(msg?.type)}
                  />
                  <span className="text-xs text-muted-foreground">
                    {msg?.timestamp}
                  </span>
                  <span className={getConsoleColor(msg?.type)}>
                    {msg?.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Preview Status */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-muted/30 text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>Viewport: {viewportSizes?.[viewportSize]?.label}</span>
          <span>•</span>
          <span>Last updated: 2 min ago</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full"></div>
          <span>Live</span>
        </div>
      </div>
    </div>
  );
};

export default LivePreview;