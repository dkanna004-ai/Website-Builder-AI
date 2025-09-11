import React from 'react';

const RelationshipConnector = ({ 
  relationship, 
  tables, 
  onDeleteRelationship 
}) => {
  const fromTable = tables?.find(t => t?.id === relationship?.fromTableId);
  const toTable = tables?.find(t => t?.id === relationship?.toTableId);

  if (!fromTable || !toTable) return null;

  // Calculate connection points
  const fromX = fromTable?.position?.x + 256; // Table width
  const fromY = fromTable?.position?.y + 60; // Approximate center
  const toX = toTable?.position?.x;
  const toY = toTable?.position?.y + 60;

  // Create SVG path for the connection
  const midX = (fromX + toX) / 2;
  const path = `M ${fromX} ${fromY} C ${midX} ${fromY}, ${midX} ${toY}, ${toX} ${toY}`;

  const getRelationshipSymbol = (type) => {
    switch (type) {
      case 'one-to-one': return '1:1';
      case 'one-to-many': return '1:N';
      case 'many-to-many': return 'N:N';
      default: return '1:N';
    }
  };

  const getRelationshipColor = (type) => {
    switch (type) {
      case 'one-to-one': return '#10B981'; // emerald-500
      case 'one-to-many': return '#3B82F6'; // blue-500
      case 'many-to-many': return '#8B5CF6'; // violet-500
      default: return '#6B7280'; // gray-500
    }
  };

  return (
    <g>
      {/* Connection Line */}
      <path
        d={path}
        stroke={getRelationshipColor(relationship?.type)}
        strokeWidth="2"
        fill="none"
        markerEnd="url(#arrowhead)"
        className="hover:stroke-width-3 cursor-pointer"
        onClick={() => onDeleteRelationship(relationship?.id)}
      />
      {/* Relationship Label */}
      <text
        x={midX}
        y={(fromY + toY) / 2 - 10}
        textAnchor="middle"
        className="text-xs fill-foreground font-medium pointer-events-none"
        style={{ fontSize: '12px' }}
      >
        {getRelationshipSymbol(relationship?.type)}
      </text>
      {/* Field Labels */}
      <text
        x={fromX - 10}
        y={fromY + 5}
        textAnchor="end"
        className="text-xs fill-muted-foreground pointer-events-none"
        style={{ fontSize: '10px' }}
      >
        {relationship?.fromField}
      </text>
      <text
        x={toX + 10}
        y={toY + 5}
        textAnchor="start"
        className="text-xs fill-muted-foreground pointer-events-none"
        style={{ fontSize: '10px' }}
      >
        {relationship?.toField}
      </text>
      {/* Delete Button */}
      <circle
        cx={midX}
        cy={(fromY + toY) / 2 + 15}
        r="8"
        fill="#DC2626"
        className="cursor-pointer hover:fill-red-700 opacity-0 hover:opacity-100 transition-opacity"
        onClick={() => onDeleteRelationship(relationship?.id)}
      />
      <text
        x={midX}
        y={(fromY + toY) / 2 + 19}
        textAnchor="middle"
        className="text-xs fill-white pointer-events-none"
        style={{ fontSize: '10px' }}
      >
        ×
      </text>
    </g>
  );
};

export default RelationshipConnector;