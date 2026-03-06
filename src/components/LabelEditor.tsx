import { useRef, useEffect, useCallback } from 'react';
import { Node, Connection, ViewState } from '../types';

interface LabelEditorProps {
  editingLabel: { id: string; type: 'node' | 'connection' };
  nodes: Node[];
  connections: Connection[];
  view: ViewState;
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  setConnections: React.Dispatch<React.SetStateAction<Connection[]>>;
  onClose: () => void;
}

function getNodeCenter(nodes: Node[], nodeId: string) {
  const node = nodes.find(n => n.id === nodeId);
  if (!node) return { x: 0, y: 0 };
  return { x: node.x + node.width / 2, y: node.y + node.height / 2 };
}

export function LabelEditor({
  editingLabel, nodes, connections, view,
  setNodes, setConnections, onClose,
}: LabelEditorProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, []);

  const handleChange = useCallback((value: string) => {
    if (editingLabel.type === 'node') {
      setNodes(prev => prev.map(n =>
        n.id === editingLabel.id ? { ...n, label: value } : n
      ));
    } else {
      setConnections(prev => prev.map(c =>
        c.id === editingLabel.id ? { ...c, label: value } : c
      ));
    }
  }, [editingLabel, setNodes, setConnections]);

  const item = editingLabel.type === 'node'
    ? nodes.find(n => n.id === editingLabel.id)
    : connections.find(c => c.id === editingLabel.id);

  if (!item) return null;

  const pos = editingLabel.type === 'node'
    ? {
        x: (item as Node).x + (item as Node).width / 2,
        y: (item as Node).y + (item as Node).height / 2,
      }
    : (() => {
        const conn = item as Connection;
        const from = getNodeCenter(nodes, conn.fromId);
        const to = getNodeCenter(nodes, conn.toId);
        return { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
      })();

  const value = editingLabel.type === 'node'
    ? (item as Node).label
    : (item as Connection).label || '';

  return (
    <input
      ref={inputRef}
      className="text-input"
      style={{
        left: pos.x * view.scale + view.x - 50,
        top: pos.y * view.scale + view.y - 10,
      }}
      value={value}
      onChange={(e) => handleChange(e.target.value)}
      onBlur={onClose}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onClose();
        if (e.key === 'Escape') onClose();
      }}
    />
  );
}
