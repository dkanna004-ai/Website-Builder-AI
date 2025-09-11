import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const ConfigurationPanel = ({ onSave, onCancel }) => {
  const [config, setConfig] = useState({
    customDomain: '',
    autoDeployEnabled: true,
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    nodeVersion: '18.x',
    environmentVariables: [
      { key: 'REACT_APP_API_URL', value: 'https://api.mysite.com', isSecret: false },
      { key: 'DATABASE_URL', value: '***hidden***', isSecret: true }
    ]
  });

  const [newEnvVar, setNewEnvVar] = useState({ key: '', value: '', isSecret: false });
  const [activeTab, setActiveTab] = useState('general');

  const handleConfigChange = (field, value) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const handleAddEnvVar = () => {
    if (newEnvVar?.key && newEnvVar?.value) {
      setConfig(prev => ({
        ...prev,
        environmentVariables: [...prev?.environmentVariables, { ...newEnvVar }]
      }));
      setNewEnvVar({ key: '', value: '', isSecret: false });
    }
  };

  const handleRemoveEnvVar = (index) => {
    setConfig(prev => ({
      ...prev,
      environmentVariables: prev?.environmentVariables?.filter((_, i) => i !== index)
    }));
  };

  const handleSave = () => {
    onSave?.(config);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: 'Settings' },
    { id: 'domain', label: 'Domain', icon: 'Globe' },
    { id: 'environment', label: 'Environment', icon: 'Key' },
    { id: 'build', label: 'Build Settings', icon: 'Hammer' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Deployment Configuration</h3>
            <p className="text-sm text-muted-foreground">Configure your deployment settings and environment</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Icon name="Save" size={16} />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <nav className="flex space-x-8 px-6">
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
      <div className="p-6">
        {/* General Settings */}
        {activeTab === 'general' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-base font-medium text-foreground mb-4">Deployment Settings</h4>
              <div className="space-y-4">
                <Checkbox
                  label="Enable automatic deployments"
                  description="Automatically deploy when changes are pushed to the main branch"
                  checked={config?.autoDeployEnabled}
                  onChange={(e) => handleConfigChange('autoDeployEnabled', e?.target?.checked)}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Node.js Version"
                    type="text"
                    value={config?.nodeVersion}
                    onChange={(e) => handleConfigChange('nodeVersion', e?.target?.value)}
                    placeholder="18.x"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Domain Settings */}
        {activeTab === 'domain' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-base font-medium text-foreground mb-4">Custom Domain</h4>
              <div className="space-y-4">
                <Input
                  label="Domain Name"
                  type="text"
                  value={config?.customDomain}
                  onChange={(e) => handleConfigChange('customDomain', e?.target?.value)}
                  placeholder="www.mysite.com"
                  description="Enter your custom domain name"
                />
                
                <div className="bg-muted p-4 rounded-lg">
                  <h5 className="text-sm font-medium text-foreground mb-2">DNS Configuration</h5>
                  <p className="text-sm text-muted-foreground mb-3">
                    Add these DNS records to your domain provider:
                  </p>
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center justify-between p-2 bg-background rounded">
                      <span>A Record: @ → 76.76.19.61</span>
                      <Button variant="ghost" size="sm">
                        <Icon name="Copy" size={12} />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-background rounded">
                      <span>CNAME: www → mysite.vercel.app</span>
                      <Button variant="ghost" size="sm">
                        <Icon name="Copy" size={12} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Environment Variables */}
        {activeTab === 'environment' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-base font-medium text-foreground mb-4">Environment Variables</h4>
              
              {/* Existing Variables */}
              <div className="space-y-3 mb-6">
                {config?.environmentVariables?.map((envVar, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-xs text-muted-foreground">Key</span>
                        <p className="text-sm font-mono text-foreground">{envVar?.key}</p>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground">Value</span>
                        <p className="text-sm font-mono text-foreground">
                          {envVar?.isSecret ? '***hidden***' : envVar?.value}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {envVar?.isSecret && (
                        <Icon name="Eye" size={16} className="text-muted-foreground" />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveEnvVar(index)}
                      >
                        <Icon name="Trash2" size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Variable */}
              <div className="border border-border rounded-lg p-4">
                <h5 className="text-sm font-medium text-foreground mb-3">Add Environment Variable</h5>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  <Input
                    label="Key"
                    type="text"
                    value={newEnvVar?.key}
                    onChange={(e) => setNewEnvVar(prev => ({ ...prev, key: e?.target?.value }))}
                    placeholder="REACT_APP_API_URL"
                  />
                  <Input
                    label="Value"
                    type={newEnvVar?.isSecret ? 'password' : 'text'}
                    value={newEnvVar?.value}
                    onChange={(e) => setNewEnvVar(prev => ({ ...prev, value: e?.target?.value }))}
                    placeholder="https://api.example.com"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Checkbox
                    label="Secret variable"
                    checked={newEnvVar?.isSecret}
                    onChange={(e) => setNewEnvVar(prev => ({ ...prev, isSecret: e?.target?.checked }))}
                  />
                  <Button onClick={handleAddEnvVar} disabled={!newEnvVar?.key || !newEnvVar?.value}>
                    <Icon name="Plus" size={16} />
                    Add Variable
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Build Settings */}
        {activeTab === 'build' && (
          <div className="space-y-6">
            <div>
              <h4 className="text-base font-medium text-foreground mb-4">Build Configuration</h4>
              <div className="space-y-4">
                <Input
                  label="Build Command"
                  type="text"
                  value={config?.buildCommand}
                  onChange={(e) => handleConfigChange('buildCommand', e?.target?.value)}
                  placeholder="npm run build"
                  description="Command to build your application"
                />
                
                <Input
                  label="Output Directory"
                  type="text"
                  value={config?.outputDirectory}
                  onChange={(e) => handleConfigChange('outputDirectory', e?.target?.value)}
                  placeholder="dist"
                  description="Directory where build files are output"
                />
                
                <div className="bg-muted p-4 rounded-lg">
                  <h5 className="text-sm font-medium text-foreground mb-2">Build Optimization</h5>
                  <div className="space-y-2">
                    <Checkbox label="Enable build caching" checked />
                    <Checkbox label="Minify JavaScript" checked />
                    <Checkbox label="Optimize images" checked />
                    <Checkbox label="Generate source maps" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConfigurationPanel;