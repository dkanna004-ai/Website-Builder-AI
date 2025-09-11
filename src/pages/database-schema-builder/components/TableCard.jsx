import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TableCard = ({ 
  table, 
  position, 
  onUpdateTable, 
  onDeleteTable, 
  onConnect, 
  isSelected, 
  onSelect,
  onDrag,
  isDragging 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [newField, setNewField] = useState({ name: '', type: 'VARCHAR', nullable: true });

  const dataTypes = [
    { value: 'VARCHAR', label: 'Text (VARCHAR)' },
    { value: 'INTEGER', label: 'Number (INTEGER)' },
    { value: 'BOOLEAN', label: 'Boolean' },
    { value: 'DATE', label: 'Date' },
    { value: 'TIMESTAMP', label: 'DateTime' },
    { value: 'TEXT', label: 'Long Text' },
    { value: 'DECIMAL', label: 'Decimal' },
    { value: 'UUID', label: 'UUID' }
  ];

  const handleAddField = () => {
    if (newField?.name?.trim()) {
      const updatedFields = [...table?.fields, { 
        ...newField, 
        id: Date.now(),
        isPrimary: false,
        isUnique: false
      }];
      onUpdateTable(table?.id, { ...table, fields: updatedFields });
      setNewField({ name: '', type: 'VARCHAR', nullable: true });
    }
  };

  const handleUpdateField = (fieldId, updates) => {
    const updatedFields = table?.fields?.map(field => 
      field?.id === fieldId ? { ...field, ...updates } : field
    );
    onUpdateTable(table?.id, { ...table, fields: updatedFields });
    setEditingField(null);
  };

  const handleDeleteField = (fieldId) => {
    const updatedFields = table?.fields?.filter(field => field?.id !== fieldId);
    onUpdateTable(table?.id, { ...table, fields: updatedFields });
  };

  const handleTableNameChange = (newName) => {
    onUpdateTable(table?.id, { ...table, name: newName });
    setIsEditing(false);
  };

  return (
    <div
      className={`absolute bg-card border-2 rounded-lg shadow-elevation-2 min-w-64 max-w-80 transition-all duration-200 ${
        isSelected ? 'border-primary shadow-elevation-3' : 'border-border'
      } ${isDragging ? 'opacity-50 scale-105' : ''}`}
      style={{ left: position?.x, top: position?.y }}
      onClick={() => onSelect(table?.id)}
    >
      {/* Table Header */}
      <div 
        className="flex items-center justify-between p-3 bg-muted rounded-t-lg cursor-move border-b border-border"
        onMouseDown={(e) => onDrag(e, table?.id)}
      >
        <div className="flex items-center space-x-2 flex-1">
          <Icon name="Table" size={16} className="text-primary" />
          {isEditing ? (
            <Input
              type="text"
              value={table?.name}
              onChange={(e) => handleTableNameChange(e?.target?.value)}
              onBlur={() => setIsEditing(false)}
              onKeyDown={(e) => {
                if (e?.key === 'Enter') handleTableNameChange(e?.target?.value);
                if (e?.key === 'Escape') setIsEditing(false);
              }}
              className="text-sm font-semibold"
              autoFocus
            />
          ) : (
            <h3 
              className="text-sm font-semibold text-foreground cursor-pointer hover:text-primary"
              onClick={(e) => {
                e?.stopPropagation();
                setIsEditing(true);
              }}
            >
              {table?.name}
            </h3>
          )}
        </div>
        
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
              e?.stopPropagation();
              onConnect(table?.id);
            }}
            title="Create Relationship"
          >
            <Icon name="Link" size={14} />
          </Button>
          <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
              e?.stopPropagation();
              onDeleteTable(table?.id);
            }}
            className="text-error hover:text-error"
            title="Delete Table"
          >
            <Icon name="Trash2" size={14} />
          </Button>
        </div>
      </div>
      {/* Fields List */}
      <div className="p-3 space-y-2 max-h-80 overflow-y-auto">
        {table?.fields?.map((field) => (
          <div key={field?.id} className="group">
            {editingField === field?.id ? (
              <div className="space-y-2 p-2 bg-muted rounded border">
                <Input
                  type="text"
                  value={field?.name}
                  onChange={(e) => handleUpdateField(field?.id, { name: e?.target?.value })}
                  placeholder="Field name"
                  className="text-xs"
                />
                <Select
                  options={dataTypes}
                  value={field?.type}
                  onChange={(value) => handleUpdateField(field?.id, { type: value })}
                  className="text-xs"
                />
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <label className="flex items-center space-x-1 text-xs">
                      <input
                        type="checkbox"
                        checked={field?.isPrimary}
                        onChange={(e) => handleUpdateField(field?.id, { isPrimary: e?.target?.checked })}
                        className="w-3 h-3"
                      />
                      <span>Primary</span>
                    </label>
                    <label className="flex items-center space-x-1 text-xs">
                      <input
                        type="checkbox"
                        checked={!field?.nullable}
                        onChange={(e) => handleUpdateField(field?.id, { nullable: !e?.target?.checked })}
                        className="w-3 h-3"
                      />
                      <span>Required</span>
                    </label>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => setEditingField(null)}
                    >
                      <Icon name="Check" size={12} />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div 
                className="flex items-center justify-between p-2 rounded hover:bg-muted cursor-pointer"
                onClick={() => setEditingField(field?.id)}
              >
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <div className="flex items-center space-x-1">
                    {field?.isPrimary && (
                      <Icon name="Key" size={12} className="text-warning" title="Primary Key" />
                    )}
                    {!field?.nullable && (
                      <Icon name="AlertCircle" size={12} className="text-error" title="Required" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{field?.name}</p>
                    <p className="text-xs text-muted-foreground">{field?.type}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => {
                    e?.stopPropagation();
                    handleDeleteField(field?.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 text-error hover:text-error"
                >
                  <Icon name="X" size={12} />
                </Button>
              </div>
            )}
          </div>
        ))}

        {/* Add New Field */}
        <div className="space-y-2 p-2 bg-muted/50 rounded border-dashed border-2 border-border">
          <Input
            type="text"
            placeholder="Field name"
            value={newField?.name}
            onChange={(e) => setNewField({ ...newField, name: e?.target?.value })}
            className="text-xs"
          />
          <div className="flex items-center space-x-2">
            <Select
              options={dataTypes}
              value={newField?.type}
              onChange={(value) => setNewField({ ...newField, type: value })}
              className="flex-1 text-xs"
            />
            <Button
              variant="default"
              size="xs"
              onClick={handleAddField}
              disabled={!newField?.name?.trim()}
            >
              <Icon name="Plus" size={12} />
            </Button>
          </div>
        </div>
      </div>
      {/* Connection Points */}
      <div className="absolute -right-2 top-1/2 w-4 h-4 bg-primary rounded-full border-2 border-card cursor-pointer hover:scale-110 transition-transform" />
      <div className="absolute -left-2 top-1/2 w-4 h-4 bg-primary rounded-full border-2 border-card cursor-pointer hover:scale-110 transition-transform" />
    </div>
  );
};

export default TableCard;