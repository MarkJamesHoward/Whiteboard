import { useRef, useCallback } from 'react';
import { Node, Connection, Snapshot } from '../types';

const MAX_HISTORY = 100;

export function useHistory(
  nodes: Node[],
  connections: Connection[],
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>,
  setConnections: React.Dispatch<React.SetStateAction<Connection[]>>,
) {
  const historyRef = useRef<Snapshot[]>([{ nodes: [], connections: [] }]);
  const historyIndexRef = useRef(0);
  const nodesRef = useRef(nodes);
  const connectionsRef = useRef(connections);
  nodesRef.current = nodes;
  connectionsRef.current = connections;

  const saveSnapshot = useCallback(() => {
    const snapshot: Snapshot = {
      nodes: nodesRef.current,
      connections: connectionsRef.current,
    };
    historyRef.current = historyRef.current.slice(0, historyIndexRef.current + 1);
    historyRef.current.push(snapshot);
    if (historyRef.current.length > MAX_HISTORY) {
      historyRef.current.shift();
    } else {
      historyIndexRef.current = historyRef.current.length - 1;
    }
  }, []);

  const undo = useCallback(() => {
    if (historyIndexRef.current <= 0) return;
    if (historyIndexRef.current === historyRef.current.length - 1) {
      historyRef.current.push({
        nodes: nodesRef.current,
        connections: connectionsRef.current,
      });
    }
    historyIndexRef.current--;
    const snapshot = historyRef.current[historyIndexRef.current];
    setNodes(snapshot.nodes);
    setConnections(snapshot.connections);
  }, [setNodes, setConnections]);

  const redo = useCallback(() => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    historyIndexRef.current++;
    const snapshot = historyRef.current[historyIndexRef.current];
    setNodes(snapshot.nodes);
    setConnections(snapshot.connections);
  }, [setNodes, setConnections]);

  return { saveSnapshot, undo, redo };
}
