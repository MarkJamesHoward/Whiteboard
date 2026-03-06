import { Connection, Node } from '../types';

interface ConnectionLineProps {
  connection: Connection;
  nodes: Node[];
  selected: boolean;
  onClick: (e: React.MouseEvent) => void;
  onDoubleClick: () => void;
}

function getNodeCenter(nodes: Node[], nodeId: string) {
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return { x: 0, y: 0 };
  return { x: node.x + node.width / 2, y: node.y + node.height / 2 };
}

export function ConnectionLine({ connection, nodes, selected, onClick, onDoubleClick }: ConnectionLineProps) {
  const from = getNodeCenter(nodes, connection.fromId);
  const to = getNodeCenter(nodes, connection.toId);
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const arrowSize = 10;

  return (
    <g
      className={`connection ${selected ? 'selected' : ''}`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      <line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke="#4ade80"
        strokeWidth={2}
      />
      <polygon
        points={`
          ${to.x},${to.y}
          ${to.x - arrowSize * Math.cos(angle - Math.PI / 6)},${to.y - arrowSize * Math.sin(angle - Math.PI / 6)}
          ${to.x - arrowSize * Math.cos(angle + Math.PI / 6)},${to.y - arrowSize * Math.sin(angle + Math.PI / 6)}
        `}
        fill="#4ade80"
      />
      {connection.label && (
        <text
          x={midX}
          y={midY - 8}
          fill="#a0a0a0"
          fontSize={11}
          textAnchor="middle"
        >
          {connection.label}
        </text>
      )}
    </g>
  );
}

interface TempConnectionLineProps {
  fromNode: Node;
  toX: number;
  toY: number;
}

export function TempConnectionLine({ fromNode, toX, toY }: TempConnectionLineProps) {
  const fromX = fromNode.x + fromNode.width / 2;
  const fromY = fromNode.y + fromNode.height / 2;

  return (
    <line
      x1={fromX}
      y1={fromY}
      x2={toX}
      y2={toY}
      stroke="#4ade80"
      strokeWidth={2}
      strokeDasharray="5,5"
    />
  );
}
