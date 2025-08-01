import * as React from "react";
import { useToast } from "@/hooks/use-toast-simple";

export function SimpleToaster() {
  const { toasts, dismiss } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            p-4 rounded-lg shadow-lg max-w-sm
            ${toast.variant === 'destructive' 
              ? 'bg-red-600 text-white' 
              : 'bg-white text-gray-900 border border-gray-200'
            }
          `}
        >
          <div className="flex justify-between items-start">
            <div>
              {toast.title && (
                <div className="font-semibold mb-1">{toast.title}</div>
              )}
              {toast.description && (
                <div className="text-sm opacity-90">{toast.description}</div>
              )}
            </div>
            <button
              onClick={() => dismiss(toast.id)}
              className="ml-2 text-lg leading-none hover:opacity-70"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}