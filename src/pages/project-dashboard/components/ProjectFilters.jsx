import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProjectFilters = ({ 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  filterStatus, 
  onFilterStatusChange,
  projectCount 
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const sortOptions = [
    { value: 'lastModified', label: 'Last Modified' },
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'created', label: 'Date Created' },
    { value: 'status', label: 'Status' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Projects' },
    { value: 'live', label: 'Live Sites' },
    { value: 'draft', label: 'Drafts' },
    { value: 'building', label: 'Building' },
    { value: 'error', label: 'Failed Builds' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        {/* Search and Results Count */}
        <div className="flex items-center space-x-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Input
              type="search"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-10"
            />
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
          </div>
          
          <div className="text-sm text-muted-foreground whitespace-nowrap">
            {projectCount} project{projectCount !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center space-x-3">
          {/* Mobile Filter Toggle */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="lg:hidden"
          >
            <Icon name="Filter" size={16} />
            <span className="ml-1">Filters</span>
          </Button>

          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center space-x-3">
            <Select
              options={statusOptions}
              value={filterStatus}
              onChange={onFilterStatusChange}
              placeholder="Filter by status"
              className="w-40"
            />
            
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={onSortChange}
              placeholder="Sort by"
              className="w-40"
            />
          </div>

          {/* View Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <Button variant="ghost" size="sm" className="bg-background shadow-sm">
              <Icon name="Grid3X3" size={16} />
            </Button>
            <Button variant="ghost" size="sm">
              <Icon name="List" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Filter Panel */}
      {isFilterOpen && (
        <div className="lg:hidden mt-4 pt-4 border-t border-border space-y-3">
          <Select
            label="Filter by Status"
            options={statusOptions}
            value={filterStatus}
            onChange={onFilterStatusChange}
          />
          
          <Select
            label="Sort by"
            options={sortOptions}
            value={sortBy}
            onChange={onSortChange}
          />
        </div>
      )}
    </div>
  );
};

export default ProjectFilters;