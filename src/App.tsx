import { useState, useRef, useCallback } from 'react';
import { Node, Connection, Tool, NodeType, generateId, getDefaultSize } from './types';
import { Toolbar } from './components/Toolbar';
import { NodeShape } from './components/NodeShape';
import { ConnectionLine, TempConnectionLine } from './components/ConnectionLine';
import { LabelEditor } from './components/LabelEditor';
import { ZoomControls } from './components/ZoomControls';
import { useHistory } from './hooks/useHistory';
import { useCanvasInteractions } from './hooks/useCanvasInteractions';
import { useKeyboard } from './hooks/useKeyboard';

export default function App() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [tool, setTool] = useState<Tool>('select');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingLabel, setEditingLabel] = useState<{ id: string; type: 'node' | 'connection' } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const { saveSnapshot, undo, redo } = useHistory(nodes, connections, setNodes, setConnections);

  const {
    view, setView, connecting,
    handleMouseDown, handleMouseMove, handleMouseUp,
    handleCanvasClick, handleWheel,
    handleNodeMouseDown, handleHandleMouseDown, handleResizeMouseDown,
  } = useCanvasInteractions({
    svgRef, nodes, setNodes, setConnections,
    tool, selectedId, setSelectedId, saveSnapshot,
  });

  useKeyboard({
    selectedId, setSelectedId, setNodes, setConnections,
    setTool, editingLabel: !!editingLabel, saveSnapshot, undo, redo,
  });

  const handleNodeDoubleClick = useCallback((e: React.MouseEvent, node: Node) => {
    e.stopPropagation();
    saveSnapshot();
    setEditingLabel({ id: node.id, type: 'node' });
  }, [saveSnapshot]);

  const handleAddShape = useCallback((type: NodeType) => {
    saveSnapshot();
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const centerX = (rect.width / 2 - view.x) / view.scale;
    const centerY = (rect.height / 2 - view.y) / view.scale;
    const size = getDefaultSize(type);
    const newNode: Node = {
      id: generateId(),
      type,
      x: centerX - size.width / 2,
      y: centerY - size.height / 2,
      ...size,
      label: type === 'text' ? 'Text' : type.charAt(0).toUpperCase() + type.slice(1),
    };
    setNodes(prev => [...prev, newNode]);
    setSelectedId(newNode.id);
  }, [saveSnapshot, view, svgRef]);

  const clearCanvas = useCallback(() => {
    saveSnapshot();
    setNodes([]);
    setConnections([]);
    setSelectedId(null);
  }, [saveSnapshot]);

  const exportJson = useCallback(() => {
    const data = { nodes, connections };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'system-design.json';
    a.click();
  }, [nodes, connections]);

  const connectingFromNode = connecting ? nodes.find(n => n.id === connecting.fromId) : null;

  return (
    <div className="app">
      <Toolbar tool={tool} setTool={setTool} onClear={clearCanvas} onExport={exportJson} onAddShape={handleAddShape} />

      <div className="canvas-container">
        <svg
          ref={svgRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleCanvasClick}
          onWheel={handleWheel}
        >
          <g transform={`translate(${view.x}, ${view.y}) scale(${view.scale})`}>
            {connections.map(conn => (
              <ConnectionLine
                key={conn.id}
                connection={conn}
                nodes={nodes}
                selected={selectedId === conn.id}
                onClick={(e) => { e.stopPropagation(); setSelectedId(conn.id); }}
                onDoubleClick={() => { saveSnapshot(); setEditingLabel({ id: conn.id, type: 'connection' }); }}
              />
            ))}

            {connecting && connectingFromNode && (
              <TempConnectionLine
                fromNode={connectingFromNode}
                toX={connecting.x}
                toY={connecting.y}
              />
            )}

            {nodes.map(node => (
              <NodeShape
                key={node.id}
                node={node}
                selected={selectedId === node.id}
                connectMode={tool === 'connect'}
                onMouseDown={(e) => handleNodeMouseDown(e, node)}
                onDoubleClick={(e) => handleNodeDoubleClick(e, node)}
                onHandleMouseDown={(e) => handleHandleMouseDown(e, node)}
                onResizeMouseDown={(e, dir) => handleResizeMouseDown(e, node, dir)}
              />
            ))}
          </g>
        </svg>

        {editingLabel && (
          <LabelEditor
            editingLabel={editingLabel}
            nodes={nodes}
            connections={connections}
            view={view}
            setNodes={setNodes}
            setConnections={setConnections}
            onClose={() => setEditingLabel(null)}
          />
        )}

        <div className="help-text">
          Scroll to zoom | Middle-click to pan | Double-click to edit labels | Delete to remove
        </div>

        <ZoomControls setView={setView} />
      </div>
    </div>
  );
}
