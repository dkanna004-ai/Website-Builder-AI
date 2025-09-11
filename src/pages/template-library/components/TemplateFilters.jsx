import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TemplateFilters = ({ 
  onFilterChange, 
  onSearchChange, 
  totalResults,
  activeFilters = {},
  searchQuery = ''
}) => {
  const [isFiltersExpanded, setIsFiltersExpanded] = useState(false);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'e-commerce', label: 'E-commerce' },
    { value: 'portfolio', label: 'Portfolio' },
    { value: 'business', label: 'Business' },
    { value: 'landing-page', label: 'Landing Page' },
    { value: 'blog', label: 'Blog' },
    { value: 'saas', label: 'SaaS' },
    { value: 'restaurant', label: 'Restaurant' },
    { value: 'agency', label: 'Agency' }
  ];

  const styles = [
    { value: 'all', label: 'All Styles' },
    { value: 'modern', label: 'Modern' },
    { value: 'minimal', label: 'Minimal' },
    { value: 'creative', label: 'Creative' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'elegant', label: 'Elegant' }
  ];

  const complexities = [
    { value: 'all', label: 'All Levels' },
    { value: 'simple', label: 'Simple' },
    { value: 'medium', label: 'Medium' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'newest', label: 'Newest First' },
    { value: 'name', label: 'Name A-Z' },
    { value: 'complexity', label: 'Complexity' }
  ];

  const quickFilters = [
    { label: 'Popular', icon: 'TrendingUp', filter: { sort: 'popular' } },
    { label: 'New', icon: 'Sparkles', filter: { isNew: true } },
    { label: 'Free', icon: 'Gift', filter: { isPremium: false } },
    { label: 'Premium', icon: 'Crown', filter: { isPremium: true } }
  ];

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...activeFilters, [key]: value });
  };

  const clearAllFilters = () => {
    onFilterChange({});
    onSearchChange('');
  };

  const hasActiveFilters = Object.keys(activeFilters)?.length > 0 || searchQuery;

  return (
    <div className="bg-card border border-border rounded-lg p-6 space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Input
          type="search"
          placeholder="Search templates by name, category, or features..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e?.target?.value)}
          className="pl-10"
        />
        <Icon 
          name="Search" 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
      </div>
      {/* Quick Filters */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-foreground">Quick Filters</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {totalResults} templates found
            </span>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-xs"
              >
                <Icon name="X" size={12} />
                <span className="ml-1">Clear all</span>
              </Button>
            )}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {quickFilters?.map((filter) => (
            <Button
              key={filter?.label}
              variant="outline"
              size="sm"
              onClick={() => handleFilterChange(Object.keys(filter?.filter)?.[0], Object.values(filter?.filter)?.[0])}
              className="flex items-center space-x-2"
            >
              <Icon name={filter?.icon} size={14} />
              <span>{filter?.label}</span>
            </Button>
          ))}
        </div>
      </div>
      {/* Advanced Filters Toggle */}
      <div className="border-t border-border pt-4">
        <Button
          variant="ghost"
          onClick={() => setIsFiltersExpanded(!isFiltersExpanded)}
          className="flex items-center space-x-2 w-full justify-center"
        >
          <Icon name={isFiltersExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          <span>{isFiltersExpanded ? 'Hide' : 'Show'} Advanced Filters</span>
        </Button>
      </div>
      {/* Advanced Filters */}
      {isFiltersExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
          <Select
            label="Category"
            options={categories}
            value={activeFilters?.category || 'all'}
            onChange={(value) => handleFilterChange('category', value)}
          />
          
          <Select
            label="Style"
            options={styles}
            value={activeFilters?.style || 'all'}
            onChange={(value) => handleFilterChange('style', value)}
          />
          
          <Select
            label="Complexity"
            options={complexities}
            value={activeFilters?.complexity || 'all'}
            onChange={(value) => handleFilterChange('complexity', value)}
          />
          
          <Select
            label="Sort by"
            options={sortOptions}
            value={activeFilters?.sort || 'popular'}
            onChange={(value) => handleFilterChange('sort', value)}
          />
        </div>
      )}
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          {Object.entries(activeFilters)?.map(([key, value]) => (
            value !== 'all' && (
              <div
                key={key}
                className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
              >
                <span>{key}: {value}</span>
                <button
                  onClick={() => handleFilterChange(key, 'all')}
                  className="hover:bg-primary/20 rounded-full p-0.5"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )
          ))}
          {searchQuery && (
            <div className="flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm">
              <span>Search: "{searchQuery}"</span>
              <button
                onClick={() => onSearchChange('')}
                className="hover:bg-primary/20 rounded-full p-0.5"
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TemplateFilters;