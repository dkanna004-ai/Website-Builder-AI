import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import AIChatAssistant from '../../components/ui/AIChatAssistant';
import QuickActionsToolbar from '../../components/ui/QuickActionsToolbar';
import DeploymentStatus from './components/DeploymentStatus';
import EnvironmentCard from './components/EnvironmentCard';
import DeploymentHistory from './components/DeploymentHistory';
import ConfigurationPanel from './components/ConfigurationPanel';
import PerformanceMetrics from './components/PerformanceMetrics';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const DeploymentCenter = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [deploymentStatus, setDeploymentStatus] = useState('idle');
  const [deploymentProgress, setDeploymentProgress] = useState(0);
  const [showConfiguration, setShowConfiguration] = useState(false);
  const [lastSaved, setLastSaved] = useState('2 minutes ago');

  // Mock deployment data
  const [deploymentData, setDeploymentData] = useState({
    currentDeployment: {
      status: 'success',
      progress: 100,
      buildTime: '2m 34s',
      lastDeployment: {
        time: '2 minutes ago',
        duration: '2m 34s',
        commit: 'feat: Add contact form validation'
      }
    },
    environments: [
      {
        environment: 'production',
        url: 'https://mysite.vercel.app',
        status: 'active',
        lastDeployed: '2 minutes ago',
        sslStatus: 'active',
        performanceScore: 94,
        uptime: 99.9
      },
      {
        environment: 'staging',
        url: 'https://mysite-staging.vercel.app',
        status: 'active',
        lastDeployed: '1 hour ago',
        sslStatus: 'active',
        performanceScore: 92,
        uptime: 99.8
      }
    ]
  });

  const handleDeploy = () => {
    setDeploymentStatus('building');
    setDeploymentProgress(0);
    
    // Simulate deployment progress
    const interval = setInterval(() => {
      setDeploymentProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDeploymentStatus('success');
          setLastSaved('Just now');
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleCancelDeployment = () => {
    setDeploymentStatus('cancelled');
    setDeploymentProgress(0);
  };

  const handleSaveConfiguration = (config) => {
    console.log('Saving configuration:', config);
    setShowConfiguration(false);
    setLastSaved('Just now');
  };

  const handleViewSite = (url) => {
    window.open(url, '_blank');
  };

  const handleManageEnvironment = (environment) => {
    console.log('Managing environment:', environment);
    setShowConfiguration(true);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'history', label: 'History', icon: 'History' },
    { id: 'performance', label: 'Performance', icon: 'BarChart3' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ];

  return (
    <>
      <Helmet>
        <title>Deployment Center - AI Website Builder</title>
        <meta name="description" content="Manage and monitor your website deployments with automated publishing to production environments." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} 
        />
        
        <main className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-60'} pt-16`}>
          <QuickActionsToolbar
            onSave={() => setLastSaved('Just now')}
            lastSaved={lastSaved}
            onUndo={() => {}}
            onRedo={() => {}}
            onPreview={() => {}}
          />

          <div className="p-6">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Deployment Center</h1>
                  <p className="text-muted-foreground mt-2">
                    Manage and monitor your website deployments with automated publishing
                  </p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowConfiguration(true)}
                    iconName="Settings"
                    iconPosition="left"
                  >
                    Configure
                  </Button>
                  <Button 
                    variant="default"
                    onClick={handleDeploy}
                    disabled={deploymentStatus === 'building'}
                    loading={deploymentStatus === 'building'}
                    iconName="Rocket"
                    iconPosition="left"
                  >
                    Deploy Now
                  </Button>
                </div>
              </div>
            </div>

            {/* Configuration Panel */}
            {showConfiguration && (
              <div className="mb-8">
                <ConfigurationPanel
                  onSave={handleSaveConfiguration}
                  onCancel={() => setShowConfiguration(false)}
                />
              </div>
            )}

            {/* Tabs Navigation */}
            <div className="border-b border-border mb-6">
              <nav className="flex space-x-8">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 text-sm font-medium border-b-2 transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Deployment Status */}
                <DeploymentStatus
                  status={deploymentStatus}
                  progress={deploymentProgress}
                  buildTime={deploymentData?.currentDeployment?.buildTime}
                  lastDeployment={deploymentData?.currentDeployment?.lastDeployment}
                  onDeploy={handleDeploy}
                  onCancel={handleCancelDeployment}
                  isDeploying={deploymentStatus === 'building'}
                />

                {/* Environment Cards */}
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-4">Environments</h2>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {deploymentData?.environments?.map((env, index) => (
                      <EnvironmentCard
                        key={index}
                        environment={env.environment}
                        url={env.url}
                        status={env.status}
                        lastDeployed={env.lastDeployed}
                        sslStatus={env.sslStatus}
                        performanceScore={env.performanceScore}
                        uptime={env.uptime}
                        onViewSite={() => handleViewSite(env.url)}
                        onManage={() => handleManageEnvironment(env.environment)}
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button variant="outline" className="justify-start h-auto p-4">
                      <div className="flex items-center space-x-3">
                        <Icon name="Globe" size={20} className="text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Custom Domain</p>
                          <p className="text-sm text-muted-foreground">Set up your domain</p>
                        </div>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="justify-start h-auto p-4">
                      <div className="flex items-center space-x-3">
                        <Icon name="Key" size={20} className="text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Environment Variables</p>
                          <p className="text-sm text-muted-foreground">Manage secrets</p>
                        </div>
                      </div>
                    </Button>
                    
                    <Button variant="outline" className="justify-start h-auto p-4">
                      <div className="flex items-center space-x-3">
                        <Icon name="Download" size={20} className="text-primary" />
                        <div className="text-left">
                          <p className="font-medium">Download Code</p>
                          <p className="text-sm text-muted-foreground">Export project</p>
                        </div>
                      </div>
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <DeploymentHistory />
            )}

            {activeTab === 'performance' && (
              <PerformanceMetrics />
            )}

            {activeTab === 'settings' && (
              <ConfigurationPanel
                onSave={handleSaveConfiguration}
                onCancel={() => {}}
              />
            )}
          </div>
        </main>

        <AIChatAssistant 
          isOpen={chatOpen} 
          onToggle={() => setChatOpen(!chatOpen)} 
        />
      </div>
    </>
  );
};

export default DeploymentCenter;