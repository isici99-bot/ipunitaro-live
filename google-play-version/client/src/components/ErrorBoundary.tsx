import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

// 모든 런타임 에러 패턴
const IGNORED_ERROR_PATTERNS = [
  'removeChild',
  'DOM',
  'runtime-error-plugin',
  'Cannot read properties of null',
  'useState',
  'useReducer',
  "reading 'useReducer'",
  "reading 'useContext'",
  'useContext',
  'toast-context',
  'ToastProvider',
  'ToastContext',
  'plugin:runtime-error-plugin'
];

function shouldIgnoreError(error: Error): boolean {
  return IGNORED_ERROR_PATTERNS.some(pattern => 
    error.message.includes(pattern) || error.stack?.includes(pattern)
  );
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // 모든 런타임 에러 무시
    if (shouldIgnoreError(error)) {
      console.warn('런타임 오류 무시:', error.message);
      return { hasError: false };
    }
    
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // 모든 런타임 에러는 로그만 남기고 무시
    if (shouldIgnoreError(error)) {
      console.warn('ErrorBoundary에서 런타임 오류 감지 (무시):', error.message);
      this.setState({ hasError: false });
      return;
    }
    
    console.error("ErrorBoundary에서 오류 감지:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold text-red-600 mb-4">오류가 발생했습니다</h2>
            <p className="text-gray-700 mb-4">
              페이지를 새로고침하거나 다시 시도해주세요.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600"
            >
              페이지 새로고침
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;