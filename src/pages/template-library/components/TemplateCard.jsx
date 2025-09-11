import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TemplateCard = ({ template, onPreview, onUseTemplate }) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const getCategoryColor = (category) => {
    const colors = {
      'E-commerce': 'bg-blue-100 text-blue-800',
      'Portfolio': 'bg-purple-100 text-purple-800',
      'Business': 'bg-green-100 text-green-800',
      'Landing Page': 'bg-orange-100 text-orange-800',
      'Blog': 'bg-pink-100 text-pink-800',
      'SaaS': 'bg-indigo-100 text-indigo-800',
      'Restaurant': 'bg-red-100 text-red-800',
      'Agency': 'bg-yellow-100 text-yellow-800'
    };
    return colors?.[category] || 'bg-gray-100 text-gray-800';
  };

  const getComplexityIcon = (complexity) => {
    switch (complexity) {
      case 'Simple': return 'Circle';
      case 'Medium': return 'CircleDot';
      case 'Advanced': return 'Target';
      default: return 'Circle';
    }
  };

  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-elevation-2 transition-all duration-300 hover:border-primary/20">
      {/* Template Preview Image */}
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        <Image
          src={template?.previewImage}
          alt={`${template?.name} template preview`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onLoad={() => setIsImageLoaded(true)}
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onPreview(template)}
            className="bg-white/90 text-gray-900 hover:bg-white"
          >
            <Icon name="Eye" size={16} />
            <span className="ml-2">Preview</span>
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => onUseTemplate(template)}
          >
            <Icon name="Plus" size={16} />
            <span className="ml-2">Use Template</span>
          </Button>
        </div>

        {/* Premium Badge */}
        {template?.isPremium && (
          <div className="absolute top-3 right-3 bg-warning text-warning-foreground px-2 py-1 rounded-full text-xs font-medium">
            <Icon name="Crown" size={12} className="inline mr-1" />
            Premium
          </div>
        )}

        {/* New Badge */}
        {template?.isNew && (
          <div className="absolute top-3 left-3 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
            New
          </div>
        )}
      </div>
      {/* Template Info */}
      <div className="p-4 space-y-3">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-foreground text-lg leading-tight group-hover:text-primary transition-colors">
              {template?.name}
            </h3>
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Icon name={getComplexityIcon(template?.complexity)} size={14} />
              <span className="text-xs">{template?.complexity}</span>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2">
            {template?.description}
          </p>
        </div>

        {/* Category and Features */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(template?.category)}`}>
              {template?.category}
            </span>
            <div className="flex items-center space-x-1 text-muted-foreground">
              <Icon name="Users" size={12} />
              <span className="text-xs">{template?.usageCount}</span>
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-1">
            {template?.features?.slice(0, 3)?.map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground rounded text-xs"
              >
                {feature}
              </span>
            ))}
            {template?.features?.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                +{template?.features?.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPreview(template)}
            className="flex-1"
          >
            <Icon name="Eye" size={14} />
            <span className="ml-2">Preview</span>
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => onUseTemplate(template)}
            className="flex-1"
          >
            <Icon name="Plus" size={14} />
            <span className="ml-2">Use Template</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;