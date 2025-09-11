import React, { useState, useRef, useCallback } from 'react';
import TableCard from './TableCard';
import RelationshipConnector from './RelationshipConnector';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SchemaCanvas = ({ 
  tables, 
  relationships, 
  onUpdateTable, 
  onDeleteTable, 
  onAddRelationship, 
  onDeleteRelationship,
  selectedTable,
  onSelectTable 
}) => {
  const [dragState, setDragState] = useState({ isDragging: false, tableId: null, offset: { x: 0, y: 0 } });
  const [connectingFrom, setConnectingFrom] = useState(null);
  const [canvasOffset, setCanvasOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const canvasRef = useRef(null);

  const handleMouseDown = useCallback((e, tableId) => {
    e?.preventDefault();
    const table = tables?.find(t => t?.id === tableId);
    const rect = canvasRef?.current?.getBoundingClientRect();
    
    setDragState({
      isDragging: true,
      tableId,
      offset: {
        x: (e?.clientX - rect?.left) / zoom - table?.position?.x,
        y: (e?.clientY - rect?.top) / zoom - table?.position?.y
      }
    });
  }, [tables, zoom]);

  const handleMouseMove = useCallback((e) => {
    if (!dragState?.isDragging) return;
    
    const rect = canvasRef?.current?.getBoundingClientRect();
    const newX = (e?.clientX - rect?.left) / zoom - dragState?.offset?.x;
    const newY = (e?.clientY - rect?.top) / zoom - dragState?.offset?.y;
    
    onUpdateTable(dragState?.tableId, {
      ...tables?.find(t => t?.id === dragState?.tableId),
      position: { x: Math.max(0, newX), y: Math.max(0, newY) }
    });
  }, [dragState, onUpdateTable, tables, zoom]);

  const handleMouseUp = useCallback(() => {
    setDragState({ isDragging: false, tableId: null, offset: { x: 0, y: 0 } });
  }, []);

  const handleConnect = (tableId) => {
    if (connectingFrom === null) {
      setConnectingFrom(tableId);
    } else if (connectingFrom !== tableId) {
      // Create relationship
      const fromTable = tables?.find(t => t?.id === connectingFrom);
      const toTable = tables?.find(t => t?.id === tableId);
      
      if (fromTable && toTable) {
        const newRelationship = {
          id: Date.now(),
          fromTableId: connectingFrom,
          toTableId: tableId,
          fromField: fromTable?.fields?.[0]?.name || 'id',
          toField: toTable?.fields?.[0]?.name || 'id',
          type: 'one-to-many'
        };
        onAddRelationship(newRelationship);
      }
      setConnectingFrom(null);
    }
  };

  const handleCanvasClick = (e) => {
    if (e?.target === canvasRef?.current) {
      onSelectTable(null);
      setConnectingFrom(null);
    }
  };

  const handleZoom = (delta) => {
    setZoom(prev => Math.max(0.5, Math.min(2, prev + delta)));
  };

  const resetView = () => {
    setZoom(1);
    setCanvasOffset({ x: 0, y: 0 });
  };

  return (
    <div className="relative w-full h-full bg-background overflow-hidden">
      {/* Canvas Controls */}
      <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
        <div className="bg-card border border-border rounded-lg p-2 shadow-elevation-2">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleZoom(-0.1)}
              disabled={zoom <= 0.5}
            >
              <Icon name="ZoomOut" size={14} />
            </Button>
            <span className="text-xs text-muted-foreground min-w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => handleZoom(0.1)}
              disabled={zoom >= 2}
            >
              <Icon name="ZoomIn" size={14} />
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={resetView}
            >
              <Icon name="RotateCcw" size={14} />
            </Button>
          </div>
        </div>
      </div>
      {/* Connection Mode Indicator */}
      {connectingFrom && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-primary text-primary-foreground px-4 py-2 rounded-lg shadow-elevation-2 flex items-center space-x-2">
            <Icon name="Link" size={16} />
            <span className="text-sm">Click another table to create relationship</span>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setConnectingFrom(null)}
              className="text-primary-foreground hover:text-primary-foreground"
            >
              <Icon name="X" size={14} />
            </Button>
          </div>
        </div>
      )}
      {/* Canvas */}
      <div
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        style={{ transform: `scale(${zoom}) translate(${canvasOffset?.x}px, ${canvasOffset?.y}px)` }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleCanvasClick}
      >
        {/* Grid Background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" opacity="0.1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Relationships SVG Layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="#6B7280"
              />
            </marker>
          </defs>
          {relationships?.map(relationship => (
            <RelationshipConnector
              key={relationship?.id}
              relationship={relationship}
              tables={tables}
              onDeleteRelationship={onDeleteRelationship}
            />
          ))}
        </svg>

        {/* Tables Layer */}
        <div className="relative" style={{ zIndex: 2 }}>
          {tables?.map(table => (
            <TableCard
              key={table?.id}
              table={table}
              position={table?.position}
              onUpdateTable={onUpdateTable}
              onDeleteTable={onDeleteTable}
              onConnect={handleConnect}
              isSelected={selectedTable === table?.id}
              onSelect={onSelectTable}
              onDrag={handleMouseDown}
              isDragging={dragState?.isDragging && dragState?.tableId === table?.id}
            />
          ))}
        </div>

        {/* Empty State */}
        {tables?.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 max-w-md">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Icon name="Database" size={32} className="text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">No Tables Yet</h3>
              <p className="text-muted-foreground">
                Start building your database schema by adding your first table. 
                Click the "Add Table" button to get started.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SchemaCanvas;