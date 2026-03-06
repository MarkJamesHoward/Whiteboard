import { useState, useEffect, useCallback, useRef } from 'react';

export function ErrorToast() {
  const [errors, setErrors] = useState<{ id: number; message: string }[]>([]);
  const counterRef = useRef(0);
  const recentRef = useRef<string | null>(null);

  const addError = useCallback((message: string) => {
    if (recentRef.current === message) return;
    recentRef.current = message;
    setTimeout(() => { recentRef.current = null; }, 100);
    const id = ++counterRef.current;
    setErrors(prev => [...prev, { id, message }]);
    setTimeout(() => {
      setErrors(prev => prev.filter(e => e.id !== id));
    }, 5000);
  }, []);

  useEffect(() => {
    const onError = (e: ErrorEvent) => {
      addError(e.message || 'An unexpected error occurred');
    };
    const onUnhandledRejection = (e: PromiseRejectionEvent) => {
      addError(String(e.reason) || 'An unexpected error occurred');
    };

    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onUnhandledRejection);
    return () => {
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onUnhandledRejection);
    };
  }, [addError]);

  if (errors.length === 0) return null;

  return (
    <div className="error-toast-container">
      {errors.map(({ id, message }) => (
        <div key={id} className="error-toast">
          <span>{message}</span>
          <button
            className="error-toast-close"
            onClick={() => setErrors(prev => prev.filter(e => e.id !== id))}
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
}
