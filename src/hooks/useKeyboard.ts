import { useCallback, useEffect } from 'react';
import { Node, Connection, Tool } from '../types';

interface KeyboardArgs {
  selectedId: string | null;
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>;
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
  setConnections: React.Dispatch<React.SetStateAction<Connection[]>>;
  setTool: React.Dispatch<React.SetStateAction<Tool>>;
  editingLabel: boolean;
  saveSnapshot: () => void;
  undo: () => void;
  redo: () => void;
}

export function useKeyboard({
  selectedId, setSelectedId, setNodes, setConnections,
  setTool, editingLabel, saveSnapshot, undo, redo,
}: KeyboardArgs) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (editingLabel) return;

    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault();
      undo();
    } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
      e.preventDefault();
      redo();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
      saveSnapshot();
      setNodes(prev => prev.filter(n => n.id !== selectedId));
      setConnections(prev => prev.filter(c =>
        c.id !== selectedId && c.fromId !== selectedId && c.toId !== selectedId
      ));
      setSelectedId(null);
    } else if (e.key === 'Escape') {
      setSelectedId(null);
      setTool('select');
    }
  }, [selectedId, editingLabel, undo, redo, saveSnapshot, setNodes, setConnections, setSelectedId, setTool]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
