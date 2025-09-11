import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ValidationPanel = ({ isOpen, onToggle }) => {
  const [activeTab, setActiveTab] = useState('errors');

  const validationData = {
    errors: [
      {
        id: 1,
        type: 'error',
        message: 'Cannot read property \'map\' of undefined',
        file: 'src/components/Header.jsx',
        line: 23,
        column: 15,
        severity: 'high',
        suggestion: 'Add null check before using .map() method'
      },
      {
        id: 2,
        type: 'error',
        message: 'React Hook useEffect has a missing dependency',
        file: 'src/pages/Home.jsx',
        line: 45,
        column: 8,
        severity: 'medium',
        suggestion: 'Add missing dependency to useEffect dependency array'
      }
    ],
    warnings: [
      {
        id: 3,
        type: 'warning',
        message: 'Prop validation: \'title\' is required but was not provided',
        file: 'src/components/Card.jsx',
        line: 12,
        column: 5,
        severity: 'low',
        suggestion: 'Add PropTypes or TypeScript for better type checking'
      },
      {
        id: 4,
        type: 'warning',
        message: 'Unused variable \'handleClick\'',
        file: 'src/components/Button.jsx',
        line: 8,
        column: 9,
        severity: 'low',
        suggestion: 'Remove unused variable or implement its usage'
      },
      {
        id: 5,
        type: 'warning',
        message: 'Missing key prop for list item',
        file: 'src/components/List.jsx',
        line: 18,
        column: 12,
        severity: 'medium',
        suggestion: 'Add unique key prop to each list item'
      }
    ],
    suggestions: [
      {
        id: 6,
        type: 'suggestion',
        message: 'Consider using React.memo for performance optimization',
        file: 'src/components/Header.jsx',
        line: 1,
        column: 1,
        severity: 'info',
        suggestion: 'Wrap component with React.memo to prevent unnecessary re-renders'
      },
      {
        id: 7,
        type: 'suggestion',
        message: 'Use semantic HTML elements for better accessibility',
        file: 'src/pages/Home.jsx',
        line: 35,
        column: 8,
        suggestion: 'Replace div with semantic elements like <main>, <section>, <article>'
      }
    ]
  };

  const tabs = [
    { 
      id: 'errors', 
      label: 'Errors', 
      count: validationData?.errors?.length, 
      icon: 'AlertCircle',
      color: 'text-error'
    },
    { 
      id: 'warnings', 
      label: 'Warnings', 
      count: validationData?.warnings?.length, 
      icon: 'AlertTriangle',
      color: 'text-warning'
    },
    { 
      id: 'suggestions', 
      label: 'Suggestions', 
      count: validationData?.suggestions?.length, 
      icon: 'Lightbulb',
      color: 'text-primary'
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-error';
      case 'medium': return 'text-warning';
      case 'low': return 'text-muted-foreground';
      default: return 'text-primary';
    }
  };

  const getSeverityIcon = (type) => {
    switch (type) {
      case 'error': return 'AlertCircle';
      case 'warning': return 'AlertTriangle';
      case 'suggestion': return 'Lightbulb';
      default: return 'Info';
    }
  };

  const handleFixIssue = (issue) => {
    console.log('Fixing issue:', issue);
    // Implementation for auto-fix functionality
  };

  const renderValidationItems = (items) => {
    if (items?.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <Icon name="CheckCircle" size={48} className="text-success mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            All Clear!
          </h3>
          <p className="text-muted-foreground">
            No {activeTab} found in your code.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {items?.map((item) => (
          <div key={item?.id} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                <Icon 
                  name={getSeverityIcon(item?.type)} 
                  size={16} 
                  className={getSeverityColor(item?.severity)}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground mb-1">
                    {item?.message}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                    <span>{item?.file}</span>
                    <span>Line {item?.line}:{item?.column}</span>
                    <span className={`capitalize ${getSeverityColor(item?.severity)}`}>
                      {item?.severity}
                    </span>
                  </div>
                  {item?.suggestion && (
                    <p className="text-xs text-muted-foreground bg-muted p-2 rounded">
                      💡 {item?.suggestion}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleFixIssue(item)}
                  title="Quick Fix"
                >
                  <Icon name="Wrench" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  title="Go to Line"
                >
                  <Icon name="ArrowRight" size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  if (!isOpen) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggle}
        className="fixed bottom-6 left-6 z-50 bg-card border border-border shadow-elevation-2"
      >
        <Icon name="AlertTriangle" size={16} />
        <span className="ml-2">
          {validationData?.errors?.length + validationData?.warnings?.length} issues
        </span>
      </Button>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border shadow-elevation-4 h-80">
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-4">
            <h3 className="text-lg font-semibold text-foreground">
              Code Validation
            </h3>
            <div className="flex items-center space-x-1">
              {tabs?.map((tab) => (
                <Button
                  key={tab?.id}
                  variant={activeTab === tab?.id ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab(tab?.id)}
                  className="flex items-center space-x-2"
                >
                  <Icon name={tab?.icon} size={14} className={tab?.color} />
                  <span>{tab?.label}</span>
                  {tab?.count > 0 && (
                    <span className="bg-muted text-muted-foreground px-1.5 py-0.5 rounded text-xs">
                      {tab?.count}
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" title="Refresh Validation">
              <Icon name="RefreshCw" size={16} />
            </Button>
            <Button variant="ghost" size="sm" onClick={onToggle}>
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {renderValidationItems(validationData?.[activeTab])}
        </div>
      </div>
    </div>
  );
};

export default ValidationPanel;