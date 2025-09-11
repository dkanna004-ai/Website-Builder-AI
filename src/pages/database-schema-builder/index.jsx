import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import QuickActionsToolbar from '../../components/ui/QuickActionsToolbar';
import AIChatAssistant from '../../components/ui/AIChatAssistant';
import SchemaCanvas from './components/SchemaCanvas';
import PropertiesPanel from './components/PropertiesPanel';
import SchemaToolbar from './components/SchemaToolbar';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const DatabaseSchemaBuilder = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [propertiesPanelOpen, setPropertiesPanelOpen] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedTable, setSelectedTable] = useState(null);
  const [lastSaved, setLastSaved] = useState('2 minutes ago');
  const [isSaving, setIsSaving] = useState(false);

  // Mock data for tables and relationships
  const [tables, setTables] = useState([
    {
      id: 1,
      name: 'Users',
      position: { x: 100, y: 100 },
      fields: [
        { id: 1, name: 'id', type: 'UUID', isPrimary: true, nullable: false, isUnique: true },
        { id: 2, name: 'email', type: 'VARCHAR', isPrimary: false, nullable: false, isUnique: true },
        { id: 3, name: 'password', type: 'VARCHAR', isPrimary: false, nullable: false, isUnique: false },
        { id: 4, name: 'first_name', type: 'VARCHAR', isPrimary: false, nullable: true, isUnique: false },
        { id: 5, name: 'last_name', type: 'VARCHAR', isPrimary: false, nullable: true, isUnique: false },
        { id: 6, name: 'created_at', type: 'TIMESTAMP', isPrimary: false, nullable: false, isUnique: false }
      ]
    },
    {
      id: 2,
      name: 'Products',
      position: { x: 450, y: 150 },
      fields: [
        { id: 7, name: 'id', type: 'UUID', isPrimary: true, nullable: false, isUnique: true },
        { id: 8, name: 'name', type: 'VARCHAR', isPrimary: false, nullable: false, isUnique: false },
        { id: 9, name: 'description', type: 'TEXT', isPrimary: false, nullable: true, isUnique: false },
        { id: 10, name: 'price', type: 'DECIMAL', isPrimary: false, nullable: false, isUnique: false },
        { id: 11, name: 'stock_quantity', type: 'INTEGER', isPrimary: false, nullable: false, isUnique: false },
        { id: 12, name: 'category_id', type: 'UUID', isPrimary: false, nullable: true, isUnique: false }
      ]
    },
    {
      id: 3,
      name: 'Orders',
      position: { x: 250, y: 350 },
      fields: [
        { id: 13, name: 'id', type: 'UUID', isPrimary: true, nullable: false, isUnique: true },
        { id: 14, name: 'user_id', type: 'UUID', isPrimary: false, nullable: false, isUnique: false },
        { id: 15, name: 'total_amount', type: 'DECIMAL', isPrimary: false, nullable: false, isUnique: false },
        { id: 16, name: 'status', type: 'VARCHAR', isPrimary: false, nullable: false, isUnique: false },
        { id: 17, name: 'order_date', type: 'TIMESTAMP', isPrimary: false, nullable: false, isUnique: false }
      ]
    }
  ]);

  const [relationships, setRelationships] = useState([
    {
      id: 1,
      fromTableId: 1,
      toTableId: 3,
      fromField: 'id',
      toField: 'user_id',
      type: 'one-to-many'
    },
    {
      id: 2,
      fromTableId: 2,
      toTableId: 3,
      fromField: 'id',
      toField: 'product_id',
      type: 'one-to-many'
    }
  ]);

  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  // Save current state to undo stack
  const saveToUndoStack = () => {
    setUndoStack(prev => [...prev, { tables: [...tables], relationships: [...relationships] }]);
    setRedoStack([]);
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate save operation
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved('just now');
    }, 1000);
  };

  const handleUndo = () => {
    if (undoStack?.length === 0) return;
    
    const previousState = undoStack?.[undoStack?.length - 1];
    setRedoStack(prev => [...prev, { tables: [...tables], relationships: [...relationships] }]);
    setTables(previousState?.tables);
    setRelationships(previousState?.relationships);
    setUndoStack(prev => prev?.slice(0, -1));
  };

  const handleRedo = () => {
    if (redoStack?.length === 0) return;
    
    const nextState = redoStack?.[redoStack?.length - 1];
    setUndoStack(prev => [...prev, { tables: [...tables], relationships: [...relationships] }]);
    setTables(nextState?.tables);
    setRelationships(nextState?.relationships);
    setRedoStack(prev => prev?.slice(0, -1));
  };

  const handleAddTable = (newTable) => {
    saveToUndoStack();
    setTables(prev => [...prev, newTable]);
  };

  const handleUpdateTable = (tableId, updatedTable) => {
    setTables(prev => prev?.map(table => 
      table?.id === tableId ? updatedTable : table
    ));
  };

  const handleDeleteTable = (tableId) => {
    saveToUndoStack();
    setTables(prev => prev?.filter(table => table?.id !== tableId));
    setRelationships(prev => prev?.filter(rel => 
      rel?.fromTableId !== tableId && rel?.toTableId !== tableId
    ));
    if (selectedTable === tableId) {
      setSelectedTable(null);
    }
  };

  const handleAddRelationship = (newRelationship) => {
    saveToUndoStack();
    setRelationships(prev => [...prev, newRelationship]);
  };

  const handleUpdateRelationship = (relationshipId, updates) => {
    setRelationships(prev => prev?.map(rel => 
      rel?.id === relationshipId ? { ...rel, ...updates } : rel
    ));
  };

  const handleDeleteRelationship = (relationshipId) => {
    saveToUndoStack();
    setRelationships(prev => prev?.filter(rel => rel?.id !== relationshipId));
  };

  const handleGenerateSQL = () => {
    // Navigate to code preview with SQL generation
    navigate('/code-preview', { 
      state: { 
        generatedCode: generateSQLFromSchema(),
        language: 'sql',
        title: 'Generated Database Schema'
      }
    });
  };

  const generateSQLFromSchema = () => {
    let sql = `-- Generated Database Schema\n-- Created: ${new Date()?.toLocaleString()}\n\n`;
    
    tables?.forEach(table => {
      sql += `CREATE TABLE ${table?.name?.toLowerCase()} (\n`;
      const fieldDefinitions = table?.fields?.map(field => {
        let definition = `  ${field?.name} ${field?.type}`;
        if (field?.isPrimary) definition += ' PRIMARY KEY';
        if (!field?.nullable) definition += ' NOT NULL';
        if (field?.isUnique && !field?.isPrimary) definition += ' UNIQUE';
        if (field?.defaultValue) definition += ` DEFAULT '${field?.defaultValue}'`;
        return definition;
      });
      sql += fieldDefinitions?.join(',\n');
      sql += `\n);\n\n`;
    });

    // Add foreign key constraints
    relationships?.forEach(rel => {
      const fromTable = tables?.find(t => t?.id === rel?.fromTableId);
      const toTable = tables?.find(t => t?.id === rel?.toTableId);
      if (fromTable && toTable) {
        sql += `ALTER TABLE ${toTable?.name?.toLowerCase()} ADD CONSTRAINT fk_${toTable?.name?.toLowerCase()}_${fromTable?.name?.toLowerCase()}\n`;
        sql += `  FOREIGN KEY (${rel?.toField}) REFERENCES ${fromTable?.name?.toLowerCase()}(${rel?.fromField});\n\n`;
      }
    });

    return sql;
  };

  const handleImportSchema = () => {
    // Mock import functionality
    console.log('Import schema functionality would be implemented here');
  };

  const handleExportSchema = () => {
    // Mock export functionality
    const schemaData = {
      tables,
      relationships,
      exportedAt: new Date()?.toISOString()
    };
    
    const blob = new Blob([JSON.stringify(schemaData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'database-schema.json';
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'z':
            if (e?.shiftKey) {
              e?.preventDefault();
              handleRedo();
            } else {
              e?.preventDefault();
              handleUndo();
            }
            break;
          case 'y':
            e?.preventDefault();
            handleRedo();
            break;
          case 's':
            e?.preventDefault();
            handleSave();
            break;
        }
      }
      
      if (e?.key === 'Delete' && selectedTable) {
        handleDeleteTable(selectedTable);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTable, undoStack, redoStack]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      <div className="flex h-screen pt-16">
        {/* Sidebar */}
        <Sidebar 
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />

        {/* Main Content */}
        <div 
          className={`flex-1 flex flex-col transition-all duration-300 ${
            sidebarCollapsed ? 'ml-16' : 'ml-60'
          }`}
        >
          {/* Quick Actions Toolbar */}
          <QuickActionsToolbar
            onSave={handleSave}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onPreview={handleGenerateSQL}
            canUndo={undoStack?.length > 0}
            canRedo={redoStack?.length > 0}
            isSaving={isSaving}
            lastSaved={lastSaved}
          />

          {/* Schema Toolbar */}
          <SchemaToolbar
            onAddTable={handleAddTable}
            onGenerateSQL={handleGenerateSQL}
            onImportSchema={handleImportSchema}
            onExportSchema={handleExportSchema}
            tableCount={tables?.length}
            relationshipCount={relationships?.length}
          />

          {/* Main Canvas Area */}
          <div className="flex-1 flex">
            {/* Schema Canvas */}
            <div className="flex-1 relative">
              <SchemaCanvas
                tables={tables}
                relationships={relationships}
                onUpdateTable={handleUpdateTable}
                onDeleteTable={handleDeleteTable}
                onAddRelationship={handleAddRelationship}
                onDeleteRelationship={handleDeleteRelationship}
                selectedTable={selectedTable}
                onSelectTable={setSelectedTable}
              />

              {/* Mobile Add Button */}
              <div className="md:hidden fixed bottom-20 left-4 z-10">
                <Button
                  variant="default"
                  className="w-14 h-14 rounded-full shadow-elevation-3"
                  onClick={() => {
                    const newTable = {
                      id: Date.now(),
                      name: `Table_${tables?.length + 1}`,
                      fields: [
                        { id: Date.now(), name: 'id', type: 'UUID', isPrimary: true, nullable: false }
                      ],
                      position: { x: 50, y: 50 }
                    };
                    handleAddTable(newTable);
                  }}
                >
                  <Icon name="Plus" size={24} />
                </Button>
              </div>
            </div>

            {/* Properties Panel */}
            <PropertiesPanel
              selectedTable={selectedTable}
              tables={tables}
              relationships={relationships}
              onUpdateTable={handleUpdateTable}
              onUpdateRelationship={handleUpdateRelationship}
              isOpen={propertiesPanelOpen}
              onToggle={() => setPropertiesPanelOpen(!propertiesPanelOpen)}
            />
          </div>
        </div>
      </div>
      {/* AI Chat Assistant */}
      <AIChatAssistant 
        isOpen={chatOpen}
        onToggle={() => setChatOpen(!chatOpen)}
      />
    </div>
  );
};

export default DatabaseSchemaBuilder;