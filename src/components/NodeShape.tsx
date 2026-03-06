import { Node } from '../types';

export type ResizeDirection = 'nw' | 'ne' | 'sw' | 'se';

interface NodeShapeProps {
  node: Node;
  selected: boolean;
  connectMode: boolean;
  onMouseDown: (e: React.MouseEvent) => void;
  onDoubleClick: (e: React.MouseEvent) => void;
  onHandleMouseDown: (e: React.MouseEvent) => void;
  onResizeMouseDown: (e: React.MouseEvent, direction: ResizeDirection) => void;
}

export function NodeShape({ node, selected, connectMode, onMouseDown, onDoubleClick, onHandleMouseDown, onResizeMouseDown }: NodeShapeProps) {
  const { x, y, width, height, type, label } = node;

  const renderShape = () => {
    switch (type) {
      case 'server':
        return (
          <>
            <rect
              className="node-border"
              x={x}
              y={y}
              width={width}
              height={height}
              rx={4}
              fill="#1e3a5f"
              stroke="#3b82f6"
              strokeWidth={1.5}
            />
            {/* Server lines */}
            <line x1={x + 10} y1={y + 20} x2={x + width - 10} y2={y + 20} stroke="#3b82f6" strokeWidth={1} />
            <line x1={x + 10} y1={y + 35} x2={x + width - 10} y2={y + 35} stroke="#3b82f6" strokeWidth={1} />
            <circle cx={x + width - 18} cy={y + 27} r={4} fill="#4ade80" />
          </>
        );

      case 'database':
        const ellipseRy = 12;
        return (
          <>
            {/* Bottom ellipse */}
            <ellipse
              cx={x + width / 2}
              cy={y + height - ellipseRy}
              rx={width / 2}
              ry={ellipseRy}
              fill="#1e3a5f"
              stroke="#a855f7"
              strokeWidth={1.5}
            />
            {/* Body */}
            <rect
              x={x}
              y={y + ellipseRy}
              width={width}
              height={height - ellipseRy * 2}
              fill="#1e3a5f"
              stroke="none"
            />
            <line x1={x} y1={y + ellipseRy} x2={x} y2={y + height - ellipseRy} stroke="#a855f7" strokeWidth={1.5} />
            <line x1={x + width} y1={y + ellipseRy} x2={x + width} y2={y + height - ellipseRy} stroke="#a855f7" strokeWidth={1.5} />
            {/* Top ellipse */}
            <ellipse
              className="node-border"
              cx={x + width / 2}
              cy={y + ellipseRy}
              rx={width / 2}
              ry={ellipseRy}
              fill="#1e3a5f"
              stroke="#a855f7"
              strokeWidth={1.5}
            />
          </>
        );

      case 'cache':
        return (
          <>
            <rect
              className="node-border"
              x={x}
              y={y}
              width={width}
              height={height}
              rx={4}
              fill="#1e3a5f"
              stroke="#f59e0b"
              strokeWidth={1.5}
            />
            {/* Lightning bolt icon */}
            <path
              d={`M${x + width / 2 - 8},${y + 20} L${x + width / 2 + 4},${y + 20} L${x + width / 2},${y + 35} L${x + width / 2 + 12},${y + 35} L${x + width / 2 - 6},${y + 55} L${x + width / 2 - 2},${y + 40} L${x + width / 2 - 12},${y + 40} Z`}
              fill="#f59e0b"
              opacity={0.8}
            />
          </>
        );

      case 'queue':
        return (
          <>
            <rect
              className="node-border"
              x={x}
              y={y}
              width={width}
              height={height}
              rx={4}
              fill="#1e3a5f"
              stroke="#ec4899"
              strokeWidth={1.5}
            />
            {/* Queue items */}
            {[0, 1, 2, 3].map(i => (
              <rect
                key={i}
                x={x + 10 + i * 25}
                y={y + height / 2 - 10}
                width={20}
                height={20}
                rx={2}
                fill="#ec4899"
                opacity={0.3 + i * 0.2}
              />
            ))}
            {/* Arrow */}
            <path
              d={`M${x + width - 15},${y + height / 2} L${x + width - 5},${y + height / 2}`}
              stroke="#ec4899"
              strokeWidth={2}
              markerEnd="url(#arrow)"
            />
          </>
        );

      case 'loadbalancer':
        return (
          <>
            <polygon
              className="node-border"
              points={`
                ${x + width / 2},${y}
                ${x + width},${y + height}
                ${x},${y + height}
              `}
              fill="#1e3a5f"
              stroke="#06b6d4"
              strokeWidth={1.5}
            />
            {/* LB lines */}
            <line x1={x + width / 2} y1={y + 25} x2={x + 20} y2={y + height - 15} stroke="#06b6d4" strokeWidth={1} />
            <line x1={x + width / 2} y1={y + 25} x2={x + width / 2} y2={y + height - 15} stroke="#06b6d4" strokeWidth={1} />
            <line x1={x + width / 2} y1={y + 25} x2={x + width - 20} y2={y + height - 15} stroke="#06b6d4" strokeWidth={1} />
          </>
        );

      case 'client':
        return (
          <>
            <rect
              className="node-border"
              x={x}
              y={y}
              width={width}
              height={height - 10}
              rx={4}
              fill="#1e3a5f"
              stroke="#10b981"
              strokeWidth={1.5}
            />
            {/* Screen */}
            <rect
              x={x + 8}
              y={y + 8}
              width={width - 16}
              height={height - 30}
              rx={2}
              fill="#0f3460"
              stroke="#10b981"
              strokeWidth={1}
            />
            {/* Stand */}
            <rect
              x={x + width / 2 - 15}
              y={y + height - 12}
              width={30}
              height={4}
              fill="#10b981"
            />
            <rect
              x={x + width / 2 - 20}
              y={y + height - 8}
              width={40}
              height={4}
              rx={2}
              fill="#10b981"
            />
          </>
        );

      case 'cloud':
        const cloudPath = `
          M${x + 30},${y + height - 20}
          C${x + 10},${y + height - 20} ${x + 10},${y + height - 50} ${x + 30},${y + height - 50}
          C${x + 25},${y + 20} ${x + 55},${y + 10} ${x + 75},${y + 25}
          C${x + 90},${y + 10} ${x + 130},${y + 20} ${x + 120},${y + height - 50}
          C${x + 140},${y + height - 50} ${x + 140},${y + height - 20} ${x + 120},${y + height - 20}
          Z
        `;
        return (
          <path
            className="node-border"
            d={cloudPath}
            fill="#1e3a5f"
            stroke="#8b5cf6"
            strokeWidth={1.5}
          />
        );

      case 'container':
        return (
          <>
            <rect
              className="node-border"
              x={x}
              y={y}
              width={width}
              height={height}
              rx={4}
              fill="#1e3a5f"
              stroke="#0ea5e9"
              strokeWidth={1.5}
              strokeDasharray="8,4"
            />
            {/* Container icon */}
            <rect x={x + 15} y={y + 20} width={25} height={18} rx={2} fill="#0ea5e9" opacity={0.4} />
            <rect x={x + 45} y={y + 20} width={25} height={18} rx={2} fill="#0ea5e9" opacity={0.6} />
            <rect x={x + 30} y={y + 42} width={25} height={18} rx={2} fill="#0ea5e9" opacity={0.8} />
          </>
        );

      case 'text':
        return (
          <rect
            className="node-border"
            x={x}
            y={y}
            width={width}
            height={height}
            rx={2}
            fill="#1a1a2e"
            stroke="#4a4a6a"
            strokeWidth={1}
          />
        );

      default:
        return (
          <rect
            className="node-border"
            x={x}
            y={y}
            width={width}
            height={height}
            rx={4}
            fill="#1e3a5f"
            stroke="#64748b"
            strokeWidth={1.5}
          />
        );
    }
  };

  return (
    <g
      className={`node ${selected ? 'selected' : ''}`}
      onMouseDown={onMouseDown}
      onDoubleClick={onDoubleClick}
    >
      {renderShape()}
      {type === 'text' ? (
        <text
          className="node-label"
          x={x + width / 2}
          y={y + height / 2}
          dominantBaseline="central"
          style={{ fontSize: Math.min(height * 0.6, width / Math.max(label.length * 0.6, 1)) }}
        >
          {label}
        </text>
      ) : (
        <text
          className="node-label"
          x={x + width / 2}
          y={type === 'loadbalancer' ? y + height - 8 : y + height + 16}
        >
          {label}
        </text>
      )}
      {/* Connection handles */}
      <circle
        className={`connection-handle${connectMode ? ' visible' : ''}`}
        cx={x + width / 2}
        cy={y}
        r={6}
        onMouseDown={onHandleMouseDown}
      />
      <circle
        className={`connection-handle${connectMode ? ' visible' : ''}`}
        cx={x + width}
        cy={y + height / 2}
        r={6}
        onMouseDown={onHandleMouseDown}
      />
      <circle
        className={`connection-handle${connectMode ? ' visible' : ''}`}
        cx={x + width / 2}
        cy={y + height}
        r={6}
        onMouseDown={onHandleMouseDown}
      />
      <circle
        className={`connection-handle${connectMode ? ' visible' : ''}`}
        cx={x}
        cy={y + height / 2}
        r={6}
        onMouseDown={onHandleMouseDown}
      />
      {/* Resize handles */}
      {selected && (
        <>
          <rect className="resize-handle nw" x={x - 4} y={y - 4} width={8} height={8}
            onMouseDown={(e) => onResizeMouseDown(e, 'nw')} />
          <rect className="resize-handle ne" x={x + width - 4} y={y - 4} width={8} height={8}
            onMouseDown={(e) => onResizeMouseDown(e, 'ne')} />
          <rect className="resize-handle sw" x={x - 4} y={y + height - 4} width={8} height={8}
            onMouseDown={(e) => onResizeMouseDown(e, 'sw')} />
          <rect className="resize-handle se" x={x + width - 4} y={y + height - 4} width={8} height={8}
            onMouseDown={(e) => onResizeMouseDown(e, 'se')} />
        </>
      )}
    </g>
  );
}
