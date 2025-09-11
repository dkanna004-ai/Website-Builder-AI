import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TemplatePreviewModal = ({ template, isOpen, onClose, onUseTemplate }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [currentDevice, setCurrentDevice] = useState('desktop');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !template) return null;

  const devices = [
    { id: 'desktop', label: 'Desktop', icon: 'Monitor', width: '100%' },
    { id: 'tablet', label: 'Tablet', icon: 'Tablet', width: '768px' },
    { id: 'mobile', label: 'Mobile', icon: 'Smartphone', width: '375px' }
  ];

  const pages = template?.pages || [
    { name: 'Home', image: template?.previewImage },
    { name: 'About', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop' },
    { name: 'Contact', image: 'https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&h=600&fit=crop' }
  ];

  const handleKeyDown = (e) => {
    if (e?.key === 'Escape') {
      onClose();
    } else if (e?.key === 'ArrowLeft' && currentPage > 0) {
      setCurrentPage(currentPage - 1);
    } else if (e?.key === 'ArrowRight' && currentPage < pages?.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, pages?.length]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevation-4 w-full max-w-7xl h-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div>
              <h2 className="text-xl font-semibold text-foreground">{template?.name}</h2>
              <p className="text-sm text-muted-foreground">{template?.category} Template</p>
            </div>
            <div className="flex items-center space-x-2">
              {template?.isPremium && (
                <span className="bg-warning text-warning-foreground px-2 py-1 rounded-full text-xs font-medium">
                  <Icon name="Crown" size={12} className="inline mr-1" />
                  Premium
                </span>
              )}
              {template?.isNew && (
                <span className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
                  New
                </span>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="default"
              onClick={() => onUseTemplate(template)}
            >
              <Icon name="Plus" size={16} />
              <span className="ml-2">Use This Template</span>
            </Button>
            <Button variant="ghost" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
          {/* Device Selector */}
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-foreground mr-2">Preview:</span>
            {devices?.map((device) => (
              <Button
                key={device?.id}
                variant={currentDevice === device?.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentDevice(device?.id)}
                className="flex items-center space-x-2"
              >
                <Icon name={device?.icon} size={14} />
                <span className="hidden sm:inline">{device?.label}</span>
              </Button>
            ))}
          </div>

          {/* Page Navigation */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
              >
                <Icon name="ChevronLeft" size={16} />
              </Button>
              
              <div className="flex items-center space-x-1">
                {pages?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentPage ? 'bg-primary' : 'bg-muted-foreground/30'
                    }`}
                  />
                ))}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(Math.min(pages?.length - 1, currentPage + 1))}
                disabled={currentPage === pages?.length - 1}
              >
                <Icon name="ChevronRight" size={16} />
              </Button>
            </div>
            
            <span className="text-sm text-muted-foreground">
              {pages?.[currentPage]?.name} ({currentPage + 1} of {pages?.length})
            </span>
          </div>
        </div>

        {/* Preview Area */}
        <div className="flex-1 p-6 bg-muted/20 overflow-hidden">
          <div className="h-full flex items-center justify-center">
            <div 
              className="bg-white rounded-lg shadow-elevation-2 overflow-hidden transition-all duration-300"
              style={{ 
                width: devices?.find(d => d?.id === currentDevice)?.width,
                maxWidth: '100%',
                height: currentDevice === 'mobile' ? '667px' : currentDevice === 'tablet' ? '1024px' : '100%',
                maxHeight: '100%'
              }}
            >
              <div className="w-full h-full relative">
                <Image
                  src={pages?.[currentPage]?.image || template?.previewImage}
                  alt={`${template?.name} - ${pages?.[currentPage]?.name} page preview`}
                  className="w-full h-full object-cover object-top"
                />
                
                {/* Loading Overlay */}
                <div className="absolute inset-0 bg-muted/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <div className="bg-card px-4 py-2 rounded-lg shadow-elevation-2">
                    <p className="text-sm text-foreground">Interactive preview coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border bg-muted/30">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-foreground">
                <strong>Features:</strong> {template?.features?.join(', ')}
              </p>
              <p className="text-xs text-muted-foreground">
                Used by {template?.usageCount} projects • {template?.complexity} complexity
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onClose}>
                Close Preview
              </Button>
              <Button
                variant="default"
                onClick={() => onUseTemplate(template)}
              >
                <Icon name="Plus" size={16} />
                <span className="ml-2">Use This Template</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplatePreviewModal;