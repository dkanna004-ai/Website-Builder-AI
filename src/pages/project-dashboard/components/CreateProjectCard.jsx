import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CreateProjectCard = () => {
  return (
    <div className="bg-card border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center text-center hover:border-primary/50 hover:bg-muted/30 transition-all duration-200 min-h-[320px]">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
        <Icon name="Plus" size={32} className="text-primary" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        Create New Project
      </h3>
      
      <p className="text-muted-foreground mb-6 max-w-sm">
        Start building your website with our drag-and-drop editor or choose from our template library.
      </p>
      
      <div className="space-y-3 w-full max-w-xs">
        <Link to="/visual-editor" className="block">
          <Button variant="default" fullWidth>
            <Icon name="Palette" size={16} />
            <span className="ml-2">Start from Scratch</span>
          </Button>
        </Link>
        
        <Link to="/template-library" className="block">
          <Button variant="outline" fullWidth>
            <Icon name="Layout" size={16} />
            <span className="ml-2">Browse Templates</span>
          </Button>
        </Link>
      </div>
      
      <div className="mt-6 text-xs text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span className="flex items-center">
            <Icon name="Zap" size={12} className="mr-1" />
            AI-Powered
          </span>
          <span className="flex items-center">
            <Icon name="Smartphone" size={12} className="mr-1" />
            Responsive
          </span>
          <span className="flex items-center">
            <Icon name="Rocket" size={12} className="mr-1" />
            Deploy Ready
          </span>
        </div>
      </div>
    </div>
  );
};

export default CreateProjectCard;