import { useState, useRef, useCallback, RefObject } from 'react';
import { Node, Connection, Tool, ViewState, NodeType, NODE_TYPES, generateId, getDefaultSize } from '../types';
import { ResizeDirection } from '../components/NodeShape';

interface CanvasInteractionsArgs {
  svgRef: RefObject<SVGSVGElement | null>;
  nodes: Node[];
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  setConnections: React.Dispatch<React.SetStateAction<Connection[]>>;
  tool: Tool;
  selectedId: string | null;
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>;
  saveSnapshot: () => void;
}

export function useCanvasInteractions({
  svgRef, nodes, setNodes, setConnections,
  tool, selectedId, setSelectedId, saveSnapshot,
}: CanvasInteractionsArgs) {
  const [view, setView] = useState<ViewState>({ x: 0, y: 0, scale: 1 });
  const [dragging, setDragging] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const [resizing, setResizing] = useState<{
    id: string;
    direction: ResizeDirection;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    origW: number;
    origH: number;
  } | null>(null);
  const [panning, setPanning] = useState<{ startX: number; startY: number } | null>(null);
  const [connecting, setConnecting] = useState<{ fromId: string; x: number; y: number } | null>(null);
  const justInteractedRef = useRef(false);

  const screenToWorld = useCallback((screenX: number, screenY: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (screenX - rect.left - view.x) / view.scale,
      y: (screenY - rect.top - view.y) / view.scale,
    };
  }, [view, svgRef]);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (e.target !== svgRef.current) return;
    if (justInteractedRef.current) {
      justInteractedRef.current = false;
      return;
    }

    if (NODE_TYPES.includes(tool as NodeType)) {
      saveSnapshot();
      const { x, y } = screenToWorld(e.clientX, e.clientY);
      const size = getDefaultSize(tool as NodeType);
      const newNode: Node = {
        id: generateId(),
        type: tool as NodeType,
        x: x - size.width / 2,
        y: y - size.height / 2,
        ...size,
        label: tool === 'text' ? 'Text' : tool.charAt(0).toUpperCase() + tool.slice(1),
      };
      setNodes(prev => [...prev, newNode]);
      setSelectedId(newNode.id);
    } else if (tool === 'select') {
      setSelectedId(null);
    }
  }, [tool, screenToWorld, saveSnapshot, setNodes, setSelectedId, svgRef]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (tool === 'pan' || e.button === 1) {
      e.preventDefault();
      setPanning({ startX: e.clientX - view.x, startY: e.clientY - view.y });
    }
  }, [tool, view]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (panning) {
      setView(prev => ({
        ...prev,
        x: e.clientX - panning.startX,
        y: e.clientY - panning.startY,
      }));
    } else if (resizing) {
      const { x, y } = screenToWorld(e.clientX, e.clientY);
      const dx = x - resizing.startX;
      const dy = y - resizing.startY;
      const minW = 40;
      const minH = 30;

      setNodes(prev => prev.map(node => {
        if (node.id !== resizing.id) return node;
        let newX = resizing.origX;
        let newY = resizing.origY;
        let newW = resizing.origW;
        let newH = resizing.origH;

        if (resizing.direction === 'se') {
          newW = Math.max(minW, resizing.origW + dx);
          newH = Math.max(minH, resizing.origH + dy);
        } else if (resizing.direction === 'sw') {
          newW = Math.max(minW, resizing.origW - dx);
          newH = Math.max(minH, resizing.origH + dy);
          newX = resizing.origX + resizing.origW - newW;
        } else if (resizing.direction === 'ne') {
          newW = Math.max(minW, resizing.origW + dx);
          newH = Math.max(minH, resizing.origH - dy);
          newY = resizing.origY + resizing.origH - newH;
        } else if (resizing.direction === 'nw') {
          newW = Math.max(minW, resizing.origW - dx);
          newH = Math.max(minH, resizing.origH - dy);
          newX = resizing.origX + resizing.origW - newW;
          newY = resizing.origY + resizing.origH - newH;
        }

        return { ...node, x: newX, y: newY, width: newW, height: newH };
      }));
    } else if (dragging) {
      const { x, y } = screenToWorld(e.clientX, e.clientY);
      setNodes(prev => prev.map(node =>
        node.id === dragging.id
          ? { ...node, x: x - dragging.offsetX, y: y - dragging.offsetY }
          : node
      ));
    } else if (connecting) {
      const { x, y } = screenToWorld(e.clientX, e.clientY);
      setConnecting(prev => prev ? { ...prev, x, y } : null);
    }
  }, [panning, resizing, dragging, connecting, screenToWorld, setNodes]);

  const handleMouseUp = useCallback(() => {
    if (connecting) {
      const targetNode = nodes.find(node => {
        const cx = node.x + node.width / 2;
        const cy = node.y + node.height / 2;
        const dx = connecting.x - cx;
        const dy = connecting.y - cy;
        return Math.sqrt(dx * dx + dy * dy) < 50 && node.id !== connecting.fromId;
      });

      if (targetNode) {
        saveSnapshot();
        const newConnection: Connection = {
          id: generateId(),
          fromId: connecting.fromId,
          toId: targetNode.id,
        };
        setConnections(prev => [...prev, newConnection]);
      }
    }

    if (dragging || panning || connecting || resizing) {
      justInteractedRef.current = true;
    }
    setPanning(null);
    setDragging(null);
    setConnecting(null);
    setResizing(null);
  }, [connecting, dragging, panning, resizing, nodes, saveSnapshot, setConnections]);

  const handleNodeMouseDown = useCallback((e: React.MouseEvent, node: Node) => {
    e.stopPropagation();
    e.preventDefault();
    saveSnapshot();
    const { x, y } = screenToWorld(e.clientX, e.clientY);
    setSelectedId(node.id);
    setDragging({
      id: node.id,
      offsetX: x - node.x,
      offsetY: y - node.y,
    });
  }, [screenToWorld, saveSnapshot, setSelectedId]);

  const handleHandleMouseDown = useCallback((e: React.MouseEvent, node: Node) => {
    e.stopPropagation();
    e.preventDefault();
    const { x, y } = screenToWorld(e.clientX, e.clientY);
    setConnecting({ fromId: node.id, x, y });
  }, [screenToWorld]);

  const handleResizeMouseDown = useCallback((e: React.MouseEvent, node: Node, direction: ResizeDirection) => {
    e.stopPropagation();
    e.preventDefault();
    saveSnapshot();
    const { x, y } = screenToWorld(e.clientX, e.clientY);
    setResizing({
      id: node.id,
      direction,
      startX: x,
      startY: y,
      origX: node.x,
      origY: node.y,
      origW: node.width,
      origH: node.height,
    });
  }, [screenToWorld, saveSnapshot]);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.min(Math.max(view.scale * delta, 0.1), 5);

    setView(prev => ({
      scale: newScale,
      x: mouseX - (mouseX - prev.x) * (newScale / prev.scale),
      y: mouseY - (mouseY - prev.y) * (newScale / prev.scale),
    }));
  }, [view, svgRef]);

  return {
    view, setView, connecting,
    handleMouseDown, handleMouseMove, handleMouseUp,
    handleCanvasClick, handleWheel,
    handleNodeMouseDown, handleHandleMouseDown, handleResizeMouseDown,
  };
}
