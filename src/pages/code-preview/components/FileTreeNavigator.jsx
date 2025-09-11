import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FileTreeNavigator = ({ onFileSelect, selectedFile }) => {
  const [expandedFolders, setExpandedFolders] = useState(['src', 'components', 'pages']);

  const fileStructure = [
    {
      name: 'src',
      type: 'folder',
      children: [
        {
          name: 'components',
          type: 'folder',
          children: [
            { name: 'Header.jsx', type: 'file', size: '2.1 KB', modified: '2 min ago' },
            { name: 'Footer.jsx', type: 'file', size: '1.8 KB', modified: '5 min ago' },
            { name: 'Button.jsx', type: 'file', size: '3.2 KB', modified: '10 min ago' },
            { name: 'Card.jsx', type: 'file', size: '2.7 KB', modified: '15 min ago' }
          ]
        },
        {
          name: 'pages',
          type: 'folder',
          children: [
            { name: 'Home.jsx', type: 'file', size: '4.5 KB', modified: '1 min ago' },
            { name: 'About.jsx', type: 'file', size: '3.1 KB', modified: '8 min ago' },
            { name: 'Contact.jsx', type: 'file', size: '2.9 KB', modified: '12 min ago' }
          ]
        },
        {
          name: 'styles',
          type: 'folder',
          children: [
            { name: 'globals.css', type: 'file', size: '1.2 KB', modified: '20 min ago' },
            { name: 'components.css', type: 'file', size: '0.8 KB', modified: '25 min ago' }
          ]
        },
        { name: 'App.jsx', type: 'file', size: '1.5 KB', modified: '3 min ago' },
        { name: 'index.js', type: 'file', size: '0.3 KB', modified: '30 min ago' }
      ]
    },
    { name: 'package.json', type: 'file', size: '1.1 KB', modified: '1 hour ago' },
    { name: 'vite.config.js', type: 'file', size: '0.5 KB', modified: '1 hour ago' },
    { name: 'tailwind.config.js', type: 'file', size: '0.7 KB', modified: '1 hour ago' }
  ];

  const toggleFolder = (folderPath) => {
    setExpandedFolders(prev => 
      prev?.includes(folderPath) 
        ? prev?.filter(path => path !== folderPath)
        : [...prev, folderPath]
    );
  };

  const getFileIcon = (fileName, type) => {
    if (type === 'folder') return 'Folder';
    
    const extension = fileName?.split('.')?.pop();
    switch (extension) {
      case 'jsx': case'js':
        return 'FileCode';
      case 'css':
        return 'Palette';
      case 'json':
        return 'FileText';
      case 'md':
        return 'FileText';
      default:
        return 'File';
    }
  };

  const renderFileTree = (items, level = 0, parentPath = '') => {
    return items?.map((item, index) => {
      const currentPath = parentPath ? `${parentPath}/${item?.name}` : item?.name;
      const isExpanded = expandedFolders?.includes(currentPath);
      const isSelected = selectedFile === currentPath;

      return (
        <div key={index}>
          <div
            className={`flex items-center space-x-2 px-2 py-1.5 text-sm cursor-pointer hover:bg-muted rounded-md transition-colors ${
              isSelected ? 'bg-primary/10 text-primary' : 'text-foreground'
            }`}
            style={{ paddingLeft: `${8 + level * 16}px` }}
            onClick={() => {
              if (item?.type === 'folder') {
                toggleFolder(currentPath);
              } else {
                onFileSelect(currentPath, item);
              }
            }}
          >
            {item?.type === 'folder' && (
              <Icon 
                name={isExpanded ? "ChevronDown" : "ChevronRight"} 
                size={14} 
                className="text-muted-foreground"
              />
            )}
            <Icon 
              name={getFileIcon(item?.name, item?.type)} 
              size={16} 
              className={item?.type === 'folder' ? 'text-accent' : 'text-muted-foreground'}
            />
            <span className="flex-1 truncate">{item?.name}</span>
            {item?.type === 'file' && (
              <span className="text-xs text-muted-foreground">{item?.size}</span>
            )}
          </div>
          {item?.type === 'folder' && isExpanded && item?.children && (
            <div>
              {renderFileTree(item?.children, level + 1, currentPath)}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="h-full bg-card border-r border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Project Files</h3>
          <div className="flex items-center space-x-1">
            <button
              className="p-1 hover:bg-muted rounded transition-colors"
              title="Refresh"
            >
              <Icon name="RefreshCw" size={14} />
            </button>
            <button
              className="p-1 hover:bg-muted rounded transition-colors"
              title="New File"
            >
              <Icon name="FilePlus" size={14} />
            </button>
            <button
              className="p-1 hover:bg-muted rounded transition-colors"
              title="New Folder"
            >
              <Icon name="FolderPlus" size={14} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2">
        {renderFileTree(fileStructure)}
      </div>
      
      <div className="p-3 border-t border-border bg-muted/30">
        <div className="text-xs text-muted-foreground space-y-1">
          <div className="flex justify-between">
            <span>Files:</span>
            <span>12</span>
          </div>
          <div className="flex justify-between">
            <span>Size:</span>
            <span>24.8 KB</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileTreeNavigator;