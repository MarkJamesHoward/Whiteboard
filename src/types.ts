export type NodeType =
  | 'server'
  | 'database'
  | 'cache'
  | 'queue'
  | 'loadbalancer'
  | 'client'
  | 'cloud'
  | 'container'
  | 'text';

export interface Node {
  id: string;
  type: NodeType;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
}

export interface Connection {
  id: string;
  fromId: string;
  toId: string;
  label?: string;
}

export type Tool =
  | 'select'
  | 'pan'
  | NodeType
  | 'connect';

export interface ViewState {
  x: number;
  y: number;
  scale: number;
}

export interface Snapshot {
  nodes: Node[];
  connections: Connection[];
}

export const NODE_TYPES: NodeType[] = [
  'server', 'database', 'cache', 'queue', 'loadbalancer', 'client', 'cloud', 'container', 'text',
];

export const generateId = () => Math.random().toString(36).substring(2, 11);

export const getDefaultSize = (type: NodeType): { width: number; height: number } => {
  switch (type) {
    case 'database':
      return { width: 80, height: 100 };
    case 'queue':
      return { width: 120, height: 60 };
    case 'cloud':
      return { width: 140, height: 100 };
    case 'text':
      return { width: 100, height: 30 };
    default:
      return { width: 100, height: 80 };
  }
};
