import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DevicePreview = ({ deviceSize, onDeviceChange, isPreviewMode, onPreviewToggle }) => {
  const devices = [
    {
      id: 'desktop',
      name: 'Desktop',
      icon: 'Monitor',
      width: '1920px',
      description: 'Desktop & Laptop'
    },
    {
      id: 'tablet',
      name: 'Tablet',
      icon: 'Tablet',
      width: '768px',
      description: 'iPad & Tablets'
    },
    {
      id: 'mobile',
      name: 'Mobile',
      icon: 'Smartphone',
      width: '375px',
      description: 'iPhone & Android'
    }
  ];

  return (
    <div className="flex items-center space-x-2 bg-card border border-border rounded-lg p-2">
      {/* Device Size Selector */}
      <div className="flex items-center space-x-1">
        {devices?.map((device) => (
          <Button
            key={device?.id}
            variant={deviceSize === device?.id ? "default" : "ghost"}
            size="sm"
            onClick={() => onDeviceChange(device?.id)}
            className="flex items-center space-x-2"
            title={`${device?.name} (${device?.width})`}
          >
            <Icon name={device?.icon} size={16} />
            <span className="hidden sm:inline">{device?.name}</span>
          </Button>
        ))}
      </div>
      <div className="w-px h-6 bg-border"></div>
      {/* Preview Mode Toggle */}
      <Button
        variant={isPreviewMode ? "default" : "outline"}
        size="sm"
        onClick={onPreviewToggle}
        className="flex items-center space-x-2"
      >
        <Icon name={isPreviewMode ? "Edit" : "Eye"} size={16} />
        <span className="hidden sm:inline">
          {isPreviewMode ? "Edit Mode" : "Preview"}
        </span>
      </Button>
      {/* Current Device Info */}
      <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
        <span>•</span>
        <span>{devices?.find(d => d?.id === deviceSize)?.width}</span>
      </div>
    </div>
  );
};

export default DevicePreview;