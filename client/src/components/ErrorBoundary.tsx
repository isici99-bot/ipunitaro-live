import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // DOM 조작 관련 오류는 무시하고 계속 진행
    if (error.message.includes('removeChild') || 
        error.message.includes('DOM') ||
        error.message.includes('runtime-error-plugin')) {
      console.warn('DOM 조작 오류 무시:', error.message);
      return { hasError: false };
    }
    
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // DOM 조작 관련 오류는 로그만 남기고 무시
    if (error.message.includes('removeChild') || 
        error.message.includes('DOM') ||
        error.message.includes('runtime-error-plugin')) {
      console.warn('ErrorBoundary에서 DOM 오류 감지 (무시):', error, errorInfo);
      this.setState({ hasError: false });
      return;
    }
    
    console.error("ErrorBoundary에서 오류 감지:", error, errorInfo);

    // 서버에 오류 자동 보고 (프로덕션 디버깅용)
    try {
      fetch('/api/client-error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: error.message,
          stack: (error.stack || '').slice(0, 2000),
          componentStack: (errorInfo.componentStack || '').slice(0, 2000),
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
      }).catch(() => {});
    } catch (e) {
      // 보고 실패는 무시
    }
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