import React from 'react';
import * as Sentry from '@sentry/react';

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    Sentry.captureException(error, { extra: { componentStack: errorInfo.componentStack } });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', height: '100vh', background: '#0a0a1a',
          color: '#e2e8f0', fontFamily: 'monospace', padding: '2rem',
        }}>
          <h1 style={{ color: '#f87171', marginBottom: '1rem' }}>Something went wrong</h1>
          <pre style={{
            background: '#1a1a2e', padding: '1rem', borderRadius: '8px',
            maxWidth: '600px', overflow: 'auto', color: '#94a3b8',
          }}>
            {this.state.error?.message}
          </pre>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            style={{
              marginTop: '1.5rem', padding: '0.5rem 1.5rem', background: '#3b82f6',
              color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
