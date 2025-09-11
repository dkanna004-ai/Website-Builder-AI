import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SchemaToolbar = ({ 
  onAddTable, 
  onGenerateSQL, 
  onImportSchema, 
  onExportSchema,
  tableCount,
  relationshipCount 
}) => {
  const [isAddingTable, setIsAddingTable] = useState(false);
  const [newTableName, setNewTableName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const tableTemplates = [
    { value: '', label: 'Custom Table' },
    { value: 'users', label: 'Users Table' },
    { value: 'products', label: 'Products Table' },
    { value: 'orders', label: 'Orders Table' },
    { value: 'categories', label: 'Categories Table' },
    { value: 'posts', label: 'Blog Posts Table' }
  ];

  const getTemplateFields = (template) => {
    switch (template) {
      case 'users':
        return [
          { name: 'id', type: 'UUID', isPrimary: true, nullable: false },
          { name: 'email', type: 'VARCHAR', nullable: false, isUnique: true },
          { name: 'password', type: 'VARCHAR', nullable: false },
          { name: 'first_name', type: 'VARCHAR', nullable: true },
          { name: 'last_name', type: 'VARCHAR', nullable: true },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false },
          { name: 'updated_at', type: 'TIMESTAMP', nullable: false }
        ];
      case 'products':
        return [
          { name: 'id', type: 'UUID', isPrimary: true, nullable: false },
          { name: 'name', type: 'VARCHAR', nullable: false },
          { name: 'description', type: 'TEXT', nullable: true },
          { name: 'price', type: 'DECIMAL', nullable: false },
          { name: 'stock_quantity', type: 'INTEGER', nullable: false },
          { name: 'category_id', type: 'UUID', nullable: true },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false }
        ];
      case 'orders':
        return [
          { name: 'id', type: 'UUID', isPrimary: true, nullable: false },
          { name: 'user_id', type: 'UUID', nullable: false },
          { name: 'total_amount', type: 'DECIMAL', nullable: false },
          { name: 'status', type: 'VARCHAR', nullable: false },
          { name: 'order_date', type: 'TIMESTAMP', nullable: false },
          { name: 'shipping_address', type: 'TEXT', nullable: true }
        ];
      case 'categories':
        return [
          { name: 'id', type: 'UUID', isPrimary: true, nullable: false },
          { name: 'name', type: 'VARCHAR', nullable: false },
          { name: 'description', type: 'TEXT', nullable: true },
          { name: 'parent_id', type: 'UUID', nullable: true },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false }
        ];
      case 'posts':
        return [
          { name: 'id', type: 'UUID', isPrimary: true, nullable: false },
          { name: 'title', type: 'VARCHAR', nullable: false },
          { name: 'content', type: 'TEXT', nullable: false },
          { name: 'author_id', type: 'UUID', nullable: false },
          { name: 'published', type: 'BOOLEAN', nullable: false },
          { name: 'published_at', type: 'TIMESTAMP', nullable: true },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false }
        ];
      default:
        return [
          { name: 'id', type: 'UUID', isPrimary: true, nullable: false },
          { name: 'created_at', type: 'TIMESTAMP', nullable: false }
        ];
    }
  };

  const handleAddTable = () => {
    if (!newTableName?.trim()) return;

    const fields = getTemplateFields(selectedTemplate)?.map((field, index) => ({
      ...field,
      id: Date.now() + index
    }));

    const newTable = {
      id: Date.now(),
      name: newTableName,
      fields,
      position: { x: 100 + (tableCount * 50), y: 100 + (tableCount * 50) }
    };

    onAddTable(newTable);
    setNewTableName('');
    setSelectedTemplate('');
    setIsAddingTable(false);
  };

  const handleQuickAdd = (templateType) => {
    const tableName = templateType?.charAt(0)?.toUpperCase() + templateType?.slice(1);
    const fields = getTemplateFields(templateType)?.map((field, index) => ({
      ...field,
      id: Date.now() + index
    }));

    const newTable = {
      id: Date.now(),
      name: tableName,
      fields,
      position: { x: 100 + (tableCount * 50), y: 100 + (tableCount * 50) }
    };

    onAddTable(newTable);
  };

  return (
    <div className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left Section - Add Table */}
        <div className="flex items-center space-x-4">
          {!isAddingTable ? (
            <Button
              variant="default"
              onClick={() => setIsAddingTable(true)}
              className="flex items-center space-x-2"
            >
              <Icon name="Plus" size={16} />
              <span>Add Table</span>
            </Button>
          ) : (
            <div className="flex items-center space-x-2">
              <Select
                options={tableTemplates}
                value={selectedTemplate}
                onChange={setSelectedTemplate}
                placeholder="Choose template"
                className="w-40"
              />
              <Input
                type="text"
                placeholder="Table name"
                value={newTableName}
                onChange={(e) => setNewTableName(e?.target?.value)}
                onKeyDown={(e) => {
                  if (e?.key === 'Enter') handleAddTable();
                  if (e?.key === 'Escape') setIsAddingTable(false);
                }}
                className="w-32"
                autoFocus
              />
              <Button
                variant="default"
                size="sm"
                onClick={handleAddTable}
                disabled={!newTableName?.trim()}
              >
                <Icon name="Check" size={14} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setIsAddingTable(false);
                  setNewTableName('');
                  setSelectedTemplate('');
                }}
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
          )}

          {/* Quick Add Templates */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Quick add:</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAdd('users')}
            >
              Users
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAdd('products')}
            >
              Products
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAdd('orders')}
            >
              Orders
            </Button>
          </div>
        </div>

        {/* Center Section - Stats */}
        <div className="flex items-center space-x-6 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Table" size={16} />
            <span>{tableCount} Tables</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Link" size={16} />
            <span>{relationshipCount} Relations</span>
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onImportSchema}
          >
            <Icon name="Upload" size={16} />
            <span className="hidden sm:inline ml-2">Import</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onExportSchema}
          >
            <Icon name="Download" size={16} />
            <span className="hidden sm:inline ml-2">Export</span>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={onGenerateSQL}
            disabled={tableCount === 0}
          >
            <Icon name="Code" size={16} />
            <span className="hidden sm:inline ml-2">Generate SQL</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SchemaToolbar;