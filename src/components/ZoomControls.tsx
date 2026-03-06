import { ViewState } from '../types';

interface ZoomControlsProps {
  setView: React.Dispatch<React.SetStateAction<ViewState>>;
}

export function ZoomControls({ setView }: ZoomControlsProps) {
  return (
    <div className="zoom-controls">
      <button
        className="zoom-btn"
        onClick={() => setView(prev => ({ ...prev, scale: Math.min(prev.scale * 1.2, 5) }))}
      >
        +
      </button>
      <button
        className="zoom-btn"
        onClick={() => setView(prev => ({ ...prev, scale: Math.max(prev.scale / 1.2, 0.1) }))}
      >
        −
      </button>
      <button
        className="zoom-btn"
        onClick={() => setView({ x: 0, y: 0, scale: 1 })}
      >
        ⌂
      </button>
    </div>
  );
}
