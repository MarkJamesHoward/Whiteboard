import { Tool, NodeType } from '../types';

interface ToolbarProps {
  tool: Tool;
  setTool: (tool: Tool) => void;
  onClear: () => void;
  onExport: () => void;
  onAddShape?: (type: NodeType) => void;
}

const SelectIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
  </svg>
);

const PanIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2v20M2 12h20M7 7l5-5 5 5M7 17l5 5 5-5M17 7l5 5-5 5M7 7l-5 5 5 5" />
  </svg>
);

const ConnectIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="5" cy="12" r="3" />
    <circle cx="19" cy="12" r="3" />
    <line x1="8" y1="12" x2="16" y2="12" />
    <polyline points="14,8 16,12 14,16" />
  </svg>
);

const ServerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="8" rx="2" />
    <rect x="2" y="13" width="20" height="8" rx="2" />
    <circle cx="6" cy="7" r="1" fill="currentColor" />
    <circle cx="6" cy="17" r="1" fill="currentColor" />
  </svg>
);

const DatabaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M21 5v14c0 1.66-4 3-9 3s-9-1.34-9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
);

const CacheIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const QueueIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="8" width="5" height="8" rx="1" />
    <rect x="9" y="8" width="5" height="8" rx="1" />
    <rect x="16" y="8" width="5" height="8" rx="1" />
    <polyline points="19,16 21,12 19,8" />
  </svg>
);

const LoadBalancerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12,2 22,20 2,20" />
    <line x1="12" y1="8" x2="6" y2="17" />
    <line x1="12" y1="8" x2="12" y2="17" />
    <line x1="12" y1="8" x2="18" y2="17" />
  </svg>
);

const ClientIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const CloudIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
  </svg>
);

const ContainerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" strokeDasharray="4,2" />
    <rect x="5" y="7" width="6" height="5" rx="1" />
    <rect x="13" y="7" width="6" height="5" rx="1" />
    <rect x="9" y="13" width="6" height="5" rx="1" />
  </svg>
);

const TextIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="4 7 4 4 20 4 20 7" />
    <line x1="12" y1="4" x2="12" y2="20" />
    <line x1="8" y1="20" x2="16" y2="20" />
  </svg>
);

export function Toolbar({ tool, setTool, onClear, onExport, onAddShape }: ToolbarProps) {
  const tools: { id: Tool; icon: React.FC; label: string }[] = [
    { id: 'select', icon: SelectIcon, label: 'Select' },
    { id: 'pan', icon: PanIcon, label: 'Pan' },
    { id: 'connect', icon: ConnectIcon, label: 'Connect' },
  ];

  const shapes: { id: Tool; icon: React.FC; label: string }[] = [
    { id: 'server', icon: ServerIcon, label: 'Server' },
    { id: 'database', icon: DatabaseIcon, label: 'Database' },
    { id: 'cache', icon: CacheIcon, label: 'Cache' },
    { id: 'queue', icon: QueueIcon, label: 'Queue' },
    { id: 'loadbalancer', icon: LoadBalancerIcon, label: 'Load Bal.' },
    { id: 'client', icon: ClientIcon, label: 'Client' },
    { id: 'cloud', icon: CloudIcon, label: 'Cloud' },
    { id: 'container', icon: ContainerIcon, label: 'Container' },
    { id: 'text', icon: TextIcon, label: 'Text' },
  ];

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        {tools.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            className={`tool-btn ${tool === id ? 'active' : ''}`}
            onClick={() => setTool(id)}
            title={label}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>

      <div className="toolbar-section">
        {shapes.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            className={`tool-btn ${tool === id ? 'active' : ''}`}
            onClick={() => setTool(id)}
            onDoubleClick={() => onAddShape?.(id as NodeType)}
            title={label}
          >
            <Icon />
            {label}
          </button>
        ))}
      </div>

      <div className="toolbar-section">
        <button className="action-btn secondary" onClick={onClear}>
          Clear
        </button>
        <button className="action-btn" onClick={onExport}>
          Export JSON
        </button>
        <button className="action-btn secondary" onClick={() => { throw new Error('Test Sentry error'); }}>
          Test Error
        </button>
      </div>
    </div>
  );
}
