import * as React from "react";
import { createPrivateLogger } from "@shared/private-logger";
const console = createPrivateLogger("browser");
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TestApp from "./test-app";
import App from "./App";
import "./index.css";

// React import 상태 확인 - 더 상세한 로깅
console.log('=== React 상태 진단 ===');
console.log('React 버전:', React.version);
console.log('React 네임스페이스 키들:', Object.keys(React));
console.log('useState 존재 여부:', 'useState' in React);
console.log('useState 타입:', typeof React.useState);
console.log('useState 함수:', React.useState);

// React hooks 사용 가능 여부 확인
const hasUseState = 'useState' in React && typeof React.useState === 'function';
console.log('useState 사용 가능:', hasUseState);
console.log('=== React 진단 완료 ===');

// 오류 처리를 위한 전역 핸들러
window.addEventListener('error', (event) => {
  console.error('전역 오류 감지:', event.error);
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('처리되지 않은 Promise 거부:', event.reason);
});

// React 앱 렌더링
try {
  const rootElement = document.getElementById("root");
  if (!rootElement) {
    throw new Error("Root element not found");
  }
  
  console.log('React 앱 렌더링 시작...');
  const root = createRoot(rootElement);
  
  // React 상태 체크 후 조건부 렌더링
  if (hasUseState) {
    console.log('useState 정상 - 메인 앱 렌더링');
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  } else {
    console.warn('useState 문제 - 테스트 앱 렌더링');
    root.render(<TestApp />);
  }
  console.log('React 앱 렌더링 완료');
} catch (error) {
  console.error('React 앱 렌더링 실패:', error);
  // 에러 시 기본 메시지 표시
  const rootEl = document.getElementById("root");
  if (rootEl) {
    rootEl.innerHTML = `
      <div style="padding: 20px; text-align: center; font-family: Arial;">
        <h1>로딩 중...</h1>
        <p>앱을 불러오고 있습니다.</p>
      </div>
    `;
  }
}
