import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProjectCard from './components/ProjectCard';
import CreateProjectCard from './components/CreateProjectCard';
import ProjectFilters from './components/ProjectFilters';
import UsageMetrics from './components/UsageMetrics';
import QuickActions from './components/QuickActions';
import AIChatAssistant from '../../components/ui/AIChatAssistant';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ProjectDashboard = () => {
  const navigate = useNavigate();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('lastModified');
  const [filterStatus, setFilterStatus] = useState('all');
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);

  // Mock data for projects
  const mockProjects = [
    {
      id: 1,
      name: "E-commerce Store",
      description: "Modern online store with shopping cart and payment integration",
      thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      status: "live",
      lastModified: "2025-01-10T15:30:00Z",
      pages: 8,
      components: 24,
      liveUrl: "https://mystore.vercel.app"
    },
    {
      id: 2,
      name: "Portfolio Website",
      description: "Personal portfolio showcasing design and development work",
      thumbnail: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop",
      status: "draft",
      lastModified: "2025-01-10T12:15:00Z",
      pages: 5,
      components: 12,
      liveUrl: null
    },
    {
      id: 3,
      name: "Restaurant Menu",
      description: "Digital menu with online ordering system for local restaurant",
      thumbnail: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
      status: "building",
      lastModified: "2025-01-10T10:45:00Z",
      pages: 6,
      components: 18,
      liveUrl: null
    },
    {
      id: 4,
      name: "Blog Platform",
      description: "Content management system with user authentication and comments",
      thumbnail: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=300&fit=crop",
      status: "live",
      lastModified: "2025-01-09T16:20:00Z",
      pages: 12,
      components: 35,
      liveUrl: "https://myblog.vercel.app"
    },
    {
      id: 5,
      name: "Landing Page",
      description: "Marketing landing page with lead capture forms and analytics",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      status: "error",
      lastModified: "2025-01-09T14:10:00Z",
      pages: 3,
      components: 8,
      liveUrl: null
    },
    {
      id: 6,
      name: "SaaS Dashboard",
      description: "Admin dashboard with charts, tables, and user management",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      status: "draft",
      lastModified: "2025-01-08T11:30:00Z",
      pages: 15,
      components: 42,
      liveUrl: null
    }
  ];

  // Mock usage metrics
  const mockMetrics = {
    totalProjects: 6,
    projectLimit: 10,
    storageUsed: 245,
    storageLimit: 1000,
    deploymentsThisMonth: 12,
    deploymentLimit: 50,
    bandwidthUsed: 2.3,
    bandwidthLimit: 10,
    liveProjects: 2,
    totalViews: 1247
  };

  // Mock recent templates
  const mockTemplates = [
    {
      name: "Business Website",
      category: "Business",
      uses: 1200,
      color: "bg-gradient-to-br from-blue-400 to-blue-600"
    },
    {
      name: "E-commerce Store",
      category: "E-commerce",
      uses: 890,
      color: "bg-gradient-to-br from-green-400 to-green-600"
    },
    {
      name: "Portfolio",
      category: "Creative",
      uses: 650,
      color: "bg-gradient-to-br from-purple-400 to-purple-600"
    },
    {
      name: "Blog Template",
      category: "Content",
      uses: 420,
      color: "bg-gradient-to-br from-orange-400 to-orange-600"
    }
  ];

  useEffect(() => {
    setProjects(mockProjects);
  }, []);

  useEffect(() => {
    let filtered = [...projects];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered?.filter(project =>
        project?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        project?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered?.filter(project => project?.status === filterStatus);
    }

    // Sort projects
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'created':
          return new Date(b.lastModified) - new Date(a.lastModified);
        case 'status':
          return a?.status?.localeCompare(b?.status);
        case 'lastModified':
        default:
          return new Date(b.lastModified) - new Date(a.lastModified);
      }
    });

    setFilteredProjects(filtered);
  }, [projects, searchTerm, sortBy, filterStatus]);

  const handleDuplicateProject = (projectId) => {
    const projectToDuplicate = projects?.find(p => p?.id === projectId);
    if (projectToDuplicate) {
      const newProject = {
        ...projectToDuplicate,
        id: Date.now(),
        name: `${projectToDuplicate?.name} (Copy)`,
        status: 'draft',
        lastModified: new Date()?.toISOString(),
        liveUrl: null
      };
      setProjects(prev => [newProject, ...prev]);
    }
  };

  const handleDeleteProject = (projectId) => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      setProjects(prev => prev?.filter(p => p?.id !== projectId));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                My Projects
              </h1>
              <p className="text-muted-foreground">
                Manage your websites and applications from one central dashboard
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                onClick={() => navigate('/deployment-center')}
              >
                <Icon name="Activity" size={16} />
                <span className="ml-1 hidden sm:inline">Deployments</span>
              </Button>
              
              <Button
                variant="default"
                onClick={() => navigate('/visual-editor')}
              >
                <Icon name="Plus" size={16} />
                <span className="ml-1">New Project</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              {/* Filters */}
              <ProjectFilters
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                sortBy={sortBy}
                onSortChange={setSortBy}
                filterStatus={filterStatus}
                onFilterStatusChange={setFilterStatus}
                projectCount={filteredProjects?.length}
              />

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Create New Project Card */}
                <CreateProjectCard />
                
                {/* Project Cards */}
                {filteredProjects?.map(project => (
                  <ProjectCard
                    key={project?.id}
                    project={project}
                    onDuplicate={handleDuplicateProject}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>

              {/* Empty State */}
              {filteredProjects?.length === 0 && searchTerm && (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    No projects found
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search terms or filters
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setFilterStatus('all');
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="xl:col-span-1 space-y-6">
              <UsageMetrics metrics={mockMetrics} />
              <QuickActions recentTemplates={mockTemplates} />
            </div>
          </div>
        </div>
      </main>
      {/* AI Chat Assistant */}
      <AIChatAssistant
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
      />
    </div>
  );
};

export default ProjectDashboard;