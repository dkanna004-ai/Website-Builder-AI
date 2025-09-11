import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CategorySection = ({ onCategorySelect, selectedCategory }) => {
  const categories = [
    {
      id: 'all',
      name: 'All Templates',
      icon: 'Grid3x3',
      description: 'Browse all available templates',
      count: 156,
      color: 'bg-gray-100 text-gray-800 hover:bg-gray-200'
    },
    {
      id: 'e-commerce',
      name: 'E-commerce',
      icon: 'ShoppingCart',
      description: 'Online stores and marketplaces',
      count: 24,
      color: 'bg-blue-100 text-blue-800 hover:bg-blue-200'
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      icon: 'User',
      description: 'Personal and creative portfolios',
      count: 32,
      color: 'bg-purple-100 text-purple-800 hover:bg-purple-200'
    },
    {
      id: 'business',
      name: 'Business',
      icon: 'Building2',
      description: 'Corporate and professional sites',
      count: 28,
      color: 'bg-green-100 text-green-800 hover:bg-green-200'
    },
    {
      id: 'landing-page',
      name: 'Landing Page',
      icon: 'Zap',
      description: 'Marketing and conversion pages',
      count: 18,
      color: 'bg-orange-100 text-orange-800 hover:bg-orange-200'
    },
    {
      id: 'blog',
      name: 'Blog',
      icon: 'FileText',
      description: 'Content and publishing sites',
      count: 16,
      color: 'bg-pink-100 text-pink-800 hover:bg-pink-200'
    },
    {
      id: 'saas',
      name: 'SaaS',
      icon: 'Cloud',
      description: 'Software as a Service platforms',
      count: 22,
      color: 'bg-indigo-100 text-indigo-800 hover:bg-indigo-200'
    },
    {
      id: 'restaurant',
      name: 'Restaurant',
      icon: 'UtensilsCrossed',
      description: 'Food and hospitality businesses',
      count: 12,
      color: 'bg-red-100 text-red-800 hover:bg-red-200'
    },
    {
      id: 'agency',
      name: 'Agency',
      icon: 'Briefcase',
      description: 'Creative and marketing agencies',
      count: 14,
      color: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-2">Browse by Category</h2>
        <p className="text-sm text-muted-foreground">
          Choose from professionally designed templates for different industries and use cases
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories?.map((category) => (
          <Button
            key={category?.id}
            variant="ghost"
            onClick={() => onCategorySelect(category?.id)}
            className={`h-auto p-4 justify-start text-left transition-all duration-200 ${
              selectedCategory === category?.id 
                ? 'bg-primary/10 border-primary/20 border' :'hover:bg-muted border border-transparent'
            }`}
          >
            <div className="flex items-start space-x-3 w-full">
              <div className={`p-2 rounded-lg ${category?.color} transition-colors`}>
                <Icon name={category?.icon} size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-foreground text-sm">
                    {category?.name}
                  </h3>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {category?.count}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {category?.description}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
      {/* Popular Categories */}
      <div className="mt-6 pt-6 border-t border-border">
        <h3 className="text-sm font-medium text-foreground mb-3">Popular This Week</h3>
        <div className="flex flex-wrap gap-2">
          {['E-commerce', 'SaaS', 'Portfolio', 'Landing Page']?.map((category) => (
            <Button
              key={category}
              variant="outline"
              size="sm"
              onClick={() => onCategorySelect(category?.toLowerCase()?.replace(' ', '-'))}
              className="text-xs"
            >
              <Icon name="TrendingUp" size={12} />
              <span className="ml-1">{category}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategorySection;