import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const PropertiesPanel = ({ 
  selectedTable, 
  tables, 
  relationships,
  onUpdateTable, 
  onUpdateRelationship,
  isOpen, 
  onToggle 
}) => {
  const [activeTab, setActiveTab] = useState('table');

  const relationshipTypes = [
    { value: 'one-to-one', label: 'One to One (1:1)' },
    { value: 'one-to-many', label: 'One to Many (1:N)' },
    { value: 'many-to-many', label: 'Many to Many (N:N)' }
  ];

  const indexTypes = [
    { value: 'btree', label: 'B-Tree (Default)' },
    { value: 'hash', label: 'Hash' },
    { value: 'gin', label: 'GIN' },
    { value: 'gist', label: 'GiST' }
  ];

  const table = tables?.find(t => t?.id === selectedTable);
  const tableRelationships = relationships?.filter(r => 
    r?.fromTableId === selectedTable || r?.toTableId === selectedTable
  );

  const handleFieldUpdate = (fieldId, updates) => {
    if (!table) return;
    const updatedFields = table?.fields?.map(field => 
      field?.id === fieldId ? { ...field, ...updates } : field
    );
    onUpdateTable(table?.id, { ...table, fields: updatedFields });
  };

  const handleAddIndex = (fieldId) => {
    if (!table) return;
    const field = table?.fields?.find(f => f?.id === fieldId);
    if (field && !field?.hasIndex) {
      handleFieldUpdate(fieldId, { hasIndex: true, indexType: 'btree' });
    }
  };

  const handleRemoveIndex = (fieldId) => {
    if (!table) return;
    handleFieldUpdate(fieldId, { hasIndex: false, indexType: null });
  };

  if (!isOpen) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggle}
        className="fixed right-4 top-1/2 transform -translate-y-1/2 z-10 bg-card border border-border shadow-elevation-2"
      >
        <Icon name="PanelRight" size={16} />
      </Button>
    );
  }

  return (
    <div className="w-80 bg-card border-l border-border h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Properties</h2>
        <Button variant="ghost" size="sm" onClick={onToggle}>
          <Icon name="PanelRightClose" size={16} />
        </Button>
      </div>
      {!selectedTable ? (
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto">
              <Icon name="MousePointer" size={24} className="text-muted-foreground" />
            </div>
            <h3 className="text-sm font-medium text-foreground">No Table Selected</h3>
            <p className="text-xs text-muted-foreground">
              Select a table to view and edit its properties
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab('table')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'table' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Table
            </button>
            <button
              onClick={() => setActiveTab('relationships')}
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === 'relationships' ?'text-primary border-b-2 border-primary' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Relations
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {activeTab === 'table' && table && (
              <>
                {/* Table Info */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-foreground">Table Information</h3>
                  <Input
                    label="Table Name"
                    value={table?.name}
                    onChange={(e) => onUpdateTable(table?.id, { ...table, name: e?.target?.value })}
                  />
                  <Input
                    label="Description"
                    value={table?.description || ''}
                    onChange={(e) => onUpdateTable(table?.id, { ...table, description: e?.target?.value })}
                    placeholder="Optional table description"
                  />
                </div>

                {/* Fields Configuration */}
                <div className="space-y-4">
                  <h3 className="text-sm font-semibold text-foreground">Fields Configuration</h3>
                  <div className="space-y-3">
                    {table?.fields?.map((field) => (
                      <div key={field?.id} className="p-3 bg-muted rounded-lg space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-foreground">{field?.name}</h4>
                          <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded">
                            {field?.type}
                          </span>
                        </div>

                        {/* Field Properties */}
                        <div className="grid grid-cols-2 gap-3">
                          <Checkbox
                            label="Primary Key"
                            checked={field?.isPrimary || false}
                            onChange={(e) => handleFieldUpdate(field?.id, { isPrimary: e?.target?.checked })}
                          />
                          <Checkbox
                            label="Required"
                            checked={!field?.nullable}
                            onChange={(e) => handleFieldUpdate(field?.id, { nullable: !e?.target?.checked })}
                          />
                          <Checkbox
                            label="Unique"
                            checked={field?.isUnique || false}
                            onChange={(e) => handleFieldUpdate(field?.id, { isUnique: e?.target?.checked })}
                          />
                          <Checkbox
                            label="Auto Increment"
                            checked={field?.autoIncrement || false}
                            onChange={(e) => handleFieldUpdate(field?.id, { autoIncrement: e?.target?.checked })}
                          />
                        </div>

                        {/* Default Value */}
                        <Input
                          label="Default Value"
                          value={field?.defaultValue || ''}
                          onChange={(e) => handleFieldUpdate(field?.id, { defaultValue: e?.target?.value })}
                          placeholder="Optional default value"
                        />

                        {/* Index Configuration */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-foreground">Index</span>
                            {field?.hasIndex ? (
                              <Button
                                variant="outline"
                                size="xs"
                                onClick={() => handleRemoveIndex(field?.id)}
                              >
                                <Icon name="Minus" size={12} />
                                Remove
                              </Button>
                            ) : (
                              <Button
                                variant="default"
                                size="xs"
                                onClick={() => handleAddIndex(field?.id)}
                              >
                                <Icon name="Plus" size={12} />
                                Add
                              </Button>
                            )}
                          </div>
                          {field?.hasIndex && (
                            <Select
                              options={indexTypes}
                              value={field?.indexType || 'btree'}
                              onChange={(value) => handleFieldUpdate(field?.id, { indexType: value })}
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'relationships' && (
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-foreground">Relationships</h3>
                {tableRelationships?.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                      <Icon name="Link" size={24} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      No relationships found for this table
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {tableRelationships?.map((relationship) => {
                      const isFromTable = relationship?.fromTableId === selectedTable;
                      const relatedTable = tables?.find(t => 
                        t?.id === (isFromTable ? relationship?.toTableId : relationship?.fromTableId)
                      );

                      return (
                        <div key={relationship?.id} className="p-3 bg-muted rounded-lg space-y-3">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-medium text-foreground">
                              {isFromTable ? 'To' : 'From'} {relatedTable?.name}
                            </h4>
                            <span className="text-xs text-muted-foreground bg-background px-2 py-1 rounded">
                              {relationship?.type}
                            </span>
                          </div>
                          <Select
                            label="Relationship Type"
                            options={relationshipTypes}
                            value={relationship?.type}
                            onChange={(value) => onUpdateRelationship(relationship?.id, { type: value })}
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              label="From Field"
                              value={relationship?.fromField}
                              onChange={(e) => onUpdateRelationship(relationship?.id, { fromField: e?.target?.value })}
                            />
                            <Input
                              label="To Field"
                              value={relationship?.toField}
                              onChange={(e) => onUpdateRelationship(relationship?.id, { toField: e?.target?.value })}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default PropertiesPanel;