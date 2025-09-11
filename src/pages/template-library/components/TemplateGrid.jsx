import React from 'react';
import TemplateCard from './TemplateCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TemplateGrid = ({ 
  templates, 
  onPreview, 
  onUseTemplate, 
  isLoading = false,
  hasMore = false,
  onLoadMore
}) => {
  if (isLoading && templates?.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 })?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
            <div className="aspect-[4/3] bg-muted"></div>
            <div className="p-4 space-y-3">
              <div className="h-4 bg-muted rounded w-3/4"></div>
              <div className="h-3 bg-muted rounded w-full"></div>
              <div className="h-3 bg-muted rounded w-2/3"></div>
              <div className="flex space-x-2">
                <div className="h-8 bg-muted rounded flex-1"></div>
                <div className="h-8 bg-muted rounded flex-1"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (templates?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No templates found</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          We couldn't find any templates matching your criteria. Try adjusting your filters or search terms.
        </p>
        <Button variant="outline">
          <Icon name="RotateCcw" size={16} />
          <span className="ml-2">Clear Filters</span>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {templates?.map((template) => (
          <TemplateCard
            key={template?.id}
            template={template}
            onPreview={onPreview}
            onUseTemplate={onUseTemplate}
          />
        ))}
      </div>
      {/* Load More */}
      {hasMore && (
        <div className="text-center py-8">
          <Button
            variant="outline"
            onClick={onLoadMore}
            disabled={isLoading}
            loading={isLoading}
          >
            {isLoading ? (
              <>
                <Icon name="Loader2" size={16} className="animate-spin" />
                <span className="ml-2">Loading more templates...</span>
              </>
            ) : (
              <>
                <Icon name="Plus" size={16} />
                <span className="ml-2">Load More Templates</span>
              </>
            )}
          </Button>
        </div>
      )}
      {/* Results Summary */}
      <div className="text-center text-sm text-muted-foreground">
        Showing {templates?.length} templates
        {hasMore && ' • More available'}
      </div>
    </div>
  );
};

export default TemplateGrid;