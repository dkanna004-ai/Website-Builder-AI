import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const ComponentLibrary = ({ isCollapsed, onDragStart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const componentCategories = [
    {
      id: 'all',
      name: 'All Components',
      icon: 'Grid3X3',
      components: []
    },
    {
      id: 'layout',
      name: 'Layout',
      icon: 'Layout',
      components: [
        { id: 'container', name: 'Container', icon: 'Square', description: 'Responsive container wrapper' },
        { id: 'section', name: 'Section', icon: 'Rectangle', description: 'Content section block' },
        { id: 'grid', name: 'Grid', icon: 'Grid3X3', description: 'CSS Grid layout' },
        { id: 'flexbox', name: 'Flexbox', icon: 'AlignLeft', description: 'Flexible box layout' },
        { id: 'columns', name: 'Columns', icon: 'Columns', description: 'Multi-column layout' }
      ]
    },
    {
      id: 'content',
      name: 'Content',
      icon: 'Type',
      components: [
        { id: 'heading', name: 'Heading', icon: 'Heading1', description: 'Text headings H1-H6' },
        { id: 'paragraph', name: 'Paragraph', icon: 'Type', description: 'Body text content' },
        { id: 'list', name: 'List', icon: 'List', description: 'Ordered/unordered lists' },
        { id: 'blockquote', name: 'Quote', icon: 'Quote', description: 'Blockquote element' },
        { id: 'divider', name: 'Divider', icon: 'Minus', description: 'Horizontal rule separator' }
      ]
    },
    {
      id: 'forms',
      name: 'Forms',
      icon: 'FileText',
      components: [
        { id: 'input', name: 'Text Input', icon: 'Type', description: 'Text input field' },
        { id: 'textarea', name: 'Textarea', icon: 'FileText', description: 'Multi-line text input' },
        { id: 'select', name: 'Select', icon: 'ChevronDown', description: 'Dropdown selection' },
        { id: 'checkbox', name: 'Checkbox', icon: 'CheckSquare', description: 'Checkbox input' },
        { id: 'radio', name: 'Radio', icon: 'Circle', description: 'Radio button group' },
        { id: 'button', name: 'Button', icon: 'MousePointer', description: 'Action button' },
        { id: 'form', name: 'Form', icon: 'FileText', description: 'Form container' }
      ]
    },
    {
      id: 'media',
      name: 'Media',
      icon: 'Image',
      components: [
        { id: 'image', name: 'Image', icon: 'Image', description: 'Image element' },
        { id: 'video', name: 'Video', icon: 'Video', description: 'Video player' },
        { id: 'gallery', name: 'Gallery', icon: 'Images', description: 'Image gallery' },
        { id: 'avatar', name: 'Avatar', icon: 'User', description: 'Profile picture' },
        { id: 'icon', name: 'Icon', icon: 'Star', description: 'Icon element' }
      ]
    },
    {
      id: 'navigation',
      name: 'Navigation',
      icon: 'Menu',
      components: [
        { id: 'navbar', name: 'Navigation Bar', icon: 'Menu', description: 'Top navigation' },
        { id: 'breadcrumb', name: 'Breadcrumb', icon: 'ChevronRight', description: 'Navigation breadcrumb' },
        { id: 'pagination', name: 'Pagination', icon: 'MoreHorizontal', description: 'Page navigation' },
        { id: 'tabs', name: 'Tabs', icon: 'Tabs', description: 'Tab navigation' },
        { id: 'sidebar', name: 'Sidebar', icon: 'PanelLeft', description: 'Side navigation' }
      ]
    },
    {
      id: 'components',
      name: 'Components',
      icon: 'Package',
      components: [
        { id: 'card', name: 'Card', icon: 'Square', description: 'Content card' },
        { id: 'modal', name: 'Modal', icon: 'Square', description: 'Dialog modal' },
        { id: 'tooltip', name: 'Tooltip', icon: 'MessageCircle', description: 'Hover tooltip' },
        { id: 'badge', name: 'Badge', icon: 'Tag', description: 'Status badge' },
        { id: 'alert', name: 'Alert', icon: 'AlertCircle', description: 'Alert message' },
        { id: 'progress', name: 'Progress', icon: 'BarChart3', description: 'Progress bar' }
      ]
    }
  ];

  const getAllComponents = () => {
    return componentCategories?.slice(1)?.flatMap(category => 
      category?.components?.map(comp => ({ ...comp, category: category?.name }))
    );
  };

  const getFilteredComponents = () => {
    const allComponents = getAllComponents();
    let filtered = activeCategory === 'all' 
      ? allComponents 
      : componentCategories?.find(cat => cat?.id === activeCategory)?.components || [];

    if (searchTerm) {
      filtered = filtered?.filter(comp => 
        comp?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        comp?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    }

    return filtered;
  };

  const handleDragStart = (e, component) => {
    e?.dataTransfer?.setData('application/json', JSON.stringify(component));
    onDragStart?.(component);
  };

  if (isCollapsed) {
    return (
      <div className="w-16 bg-card border-r border-border h-full flex flex-col items-center py-4 space-y-4">
        {componentCategories?.slice(1)?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setActiveCategory(category?.id)}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              activeCategory === category?.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
            }`}
            title={category?.name}
          >
            <Icon name={category?.icon} size={18} />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground mb-3">Components</h2>
        
        {/* Search */}
        <Input
          type="search"
          placeholder="Search components..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="mb-3"
        />

        {/* Categories */}
        <div className="flex flex-wrap gap-1">
          {componentCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                activeCategory === category?.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={category?.icon} size={14} />
              <span>{category?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Components List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {getFilteredComponents()?.map((component) => (
            <div
              key={component?.id}
              draggable
              onDragStart={(e) => handleDragStart(e, component)}
              className="group flex items-center space-x-3 p-3 rounded-lg border border-border bg-background hover:bg-muted cursor-grab active:cursor-grabbing transition-colors"
            >
              <div className="flex items-center justify-center w-10 h-10 bg-muted rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Icon name={component?.icon} size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground truncate">
                  {component?.name}
                </h3>
                <p className="text-xs text-muted-foreground truncate">
                  {component?.description}
                </p>
              </div>
              <Icon name="GripVertical" size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {getFilteredComponents()?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-sm font-medium text-foreground mb-2">No components found</h3>
            <p className="text-xs text-muted-foreground">
              Try adjusting your search or category filter
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComponentLibrary;