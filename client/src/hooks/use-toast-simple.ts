// 간단한 Toast 훅 (useReducer 사용 안함)
import React, { useState, useCallback } from 'react';
import type { ReactNode } from 'react';

interface ToastOptions {
  title?: ReactNode;
  description?: ReactNode;
  variant?: 'default' | 'destructive';
  duration?: number;
}

interface Toast extends ToastOptions {
  id: string;
  open: boolean;
}

let toastCount = 0;

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((options: ToastOptions) => {
    const id = `toast-${++toastCount}`;
    const newToast: Toast = {
      id,
      open: true,
      ...options,
    };

    setToasts(prev => [...prev, newToast]);

    // 자동으로 닫기
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, options.duration || 3000);

    return id;
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return {
    toasts,
    toast,
    dismiss,
  };
}