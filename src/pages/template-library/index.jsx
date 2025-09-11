import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import TemplateFilters from './components/TemplateFilters';
import CategorySection from './components/CategorySection';
import TemplateGrid from './components/TemplateGrid';
import TemplatePreviewModal from './components/TemplatePreviewModal';
import AIChatAssistant from '../../components/ui/AIChatAssistant';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TemplateLibrary = () => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [filteredTemplates, setFilteredTemplates] = useState([]);
  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Mock template data
  const mockTemplates = [
    {
      id: 1,
      name: "Modern E-commerce Store",
      category: "E-commerce",
      description: "A sleek and modern online store template with product catalog, shopping cart, and checkout functionality.",
      previewImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
      features: ["Shopping Cart", "Product Catalog", "Payment Integration", "Responsive Design"],
      complexity: "Medium",
      style: "modern",
      isPremium: false,
      isNew: true,
      usageCount: "2.3k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop" },
        { name: "Products", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop" },
        { name: "Cart", image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 2,
      name: "Creative Portfolio",
      category: "Portfolio",
      description: "Showcase your creative work with this stunning portfolio template featuring galleries and project showcases.",
      previewImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
      features: ["Image Gallery", "Project Showcase", "Contact Form", "Blog Integration"],
      complexity: "Simple",
      style: "creative",
      isPremium: false,
      isNew: false,
      usageCount: "1.8k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop" },
        { name: "Portfolio", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop" },
        { name: "About", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 3,
      name: "Corporate Business",
      category: "Business",
      description: "Professional business template perfect for corporate websites with team pages and service listings.",
      previewImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      features: ["Team Pages", "Service Listings", "Contact Forms", "News Section"],
      complexity: "Medium",
      style: "corporate",
      isPremium: true,
      isNew: false,
      usageCount: "3.1k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop" },
        { name: "Services", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop" },
        { name: "Team", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 4,
      name: "SaaS Landing Page",
      category: "Landing Page",
      description: "Convert visitors into customers with this high-converting SaaS landing page template.",
      previewImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      features: ["Hero Section", "Pricing Tables", "Feature Highlights", "CTA Buttons"],
      complexity: "Simple",
      style: "modern",
      isPremium: false,
      isNew: true,
      usageCount: "4.2k",
      pages: [
        { name: "Landing", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop" },
        { name: "Pricing", image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=600&fit=crop" },
        { name: "Features", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 5,
      name: "Food & Restaurant",
      category: "Restaurant",
      description: "Appetizing restaurant template with menu displays, reservation system, and location information.",
      previewImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      features: ["Menu Display", "Reservations", "Location Map", "Photo Gallery"],
      complexity: "Medium",
      style: "elegant",
      isPremium: true,
      isNew: false,
      usageCount: "1.5k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop" },
        { name: "Menu", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&h=600&fit=crop" },
        { name: "Contact", image: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 6,
      name: "Tech Blog",
      category: "Blog",
      description: "Clean and readable blog template perfect for tech writers and content creators.",
      previewImage: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop",
      features: ["Article Layouts", "Author Profiles", "Search Function", "Categories"],
      complexity: "Simple",
      style: "minimal",
      isPremium: false,
      isNew: false,
      usageCount: "2.7k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop" },
        { name: "Articles", image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=600&fit=crop" },
        { name: "Author", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 7,
      name: "Creative Agency",
      category: "Agency",
      description: "Bold and creative agency template to showcase your team\'s work and attract new clients.",
      previewImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
      features: ["Project Portfolio", "Team Showcase", "Client Testimonials", "Contact Forms"],
      complexity: "Advanced",
      style: "creative",
      isPremium: true,
      isNew: true,
      usageCount: "1.9k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop" },
        { name: "Work", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop" },
        { name: "About", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop" }
      ]
    },
    {
      id: 8,
      name: "Minimal Portfolio",
      category: "Portfolio",
      description: "Clean and minimal portfolio template that puts your work front and center.",
      previewImage: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
      features: ["Clean Design", "Project Grid", "About Section", "Contact Form"],
      complexity: "Simple",
      style: "minimal",
      isPremium: false,
      isNew: false,
      usageCount: "3.4k",
      pages: [
        { name: "Home", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop" },
        { name: "Work", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop" },
        { name: "Contact", image: "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&h=600&fit=crop" }
      ]
    }
  ];

  // Initialize templates
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setTemplates(mockTemplates);
      setFilteredTemplates(mockTemplates);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Filter templates based on search and filters
  useEffect(() => {
    let filtered = [...templates];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(template =>
        template?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        template?.features?.some(feature => feature?.toLowerCase()?.includes(searchQuery?.toLowerCase()))
      );
    }

    // Apply category filter
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered?.filter(template =>
        template?.category?.toLowerCase()?.replace(' ', '-') === selectedCategory
      );
    }

    // Apply other filters
    Object.entries(filters)?.forEach(([key, value]) => {
      if (value && value !== 'all') {
        switch (key) {
          case 'category':
            if (value !== 'all') {
              filtered = filtered?.filter(template =>
                template?.category?.toLowerCase()?.replace(' ', '-') === value
              );
            }
            break;
          case 'style':
            filtered = filtered?.filter(template => template?.style === value);
            break;
          case 'complexity':
            filtered = filtered?.filter(template => template?.complexity?.toLowerCase() === value);
            break;
          case 'isPremium':
            filtered = filtered?.filter(template => template?.isPremium === value);
            break;
          case 'isNew':
            filtered = filtered?.filter(template => template?.isNew === value);
            break;
          case 'sort':
            switch (value) {
              case 'popular':
                filtered?.sort((a, b) => parseFloat(b?.usageCount) - parseFloat(a?.usageCount));
                break;
              case 'newest':
                filtered?.sort((a, b) => b?.isNew - a?.isNew);
                break;
              case 'name':
                filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
                break;
              case 'complexity':
                const complexityOrder = { 'Simple': 1, 'Medium': 2, 'Advanced': 3 };
                filtered?.sort((a, b) => complexityOrder?.[a?.complexity] - complexityOrder?.[b?.complexity]);
                break;
            }
            break;
        }
      }
    });

    setFilteredTemplates(filtered);
  }, [templates, searchQuery, selectedCategory, filters]);

  const handlePreviewTemplate = (template) => {
    setPreviewTemplate(template);
    setIsPreviewOpen(true);
  };

  const handleUseTemplate = (template) => {
    // Navigate to visual editor with template
    navigate('/visual-editor', { 
      state: { 
        template: template,
        message: `Starting new project with ${template?.name} template`
      }
    });
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setFilters(prev => ({ ...prev, category: categoryId }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border-b border-border">
          <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="text-center space-y-4">
              <h1 className="text-4xl font-bold text-foreground">
                Choose Your Perfect Template
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Start your project with professionally designed templates. 
                Customize everything to match your brand and vision.
              </p>
              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Zap" size={16} className="text-primary" />
                  <span>Quick Setup</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Palette" size={16} className="text-primary" />
                  <span>Fully Customizable</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Smartphone" size={16} className="text-primary" />
                  <span>Mobile Responsive</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <CategorySection
                onCategorySelect={handleCategorySelect}
                selectedCategory={selectedCategory}
              />
              
              <TemplateFilters
                onFilterChange={setFilters}
                onSearchChange={setSearchQuery}
                totalResults={filteredTemplates?.length}
                activeFilters={filters}
                searchQuery={searchQuery}
              />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">
                    {selectedCategory === 'all' ? 'All Templates' : selectedCategory?.charAt(0)?.toUpperCase() + selectedCategory?.slice(1)?.replace('-', ' ') + ' Templates'}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {filteredTemplates?.length} templates available
                  </p>
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => navigate('/project-dashboard')}
                >
                  <Icon name="ArrowLeft" size={16} />
                  <span className="ml-2">Back to Dashboard</span>
                </Button>
              </div>

              {/* Templates Grid */}
              <TemplateGrid
                templates={filteredTemplates}
                onPreview={handlePreviewTemplate}
                onUseTemplate={handleUseTemplate}
                isLoading={isLoading}
                hasMore={false}
                onLoadMore={() => {}}
              />
            </div>
          </div>
        </div>
      </main>
      {/* Template Preview Modal */}
      <TemplatePreviewModal
        template={previewTemplate}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onUseTemplate={handleUseTemplate}
      />
      {/* AI Chat Assistant */}
      <AIChatAssistant
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
      />
    </div>
  );
};

export default TemplateLibrary;