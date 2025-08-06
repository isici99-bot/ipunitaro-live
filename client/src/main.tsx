import * as React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// 디버깅을 위한 React 상태 확인
console.log('React 버전:', React.version);
console.log('React 객체:', React);
console.log('useState 함수:', React.useState);

// React가 제대로 로드되지 않았을 경우 강제 재로드
if (!React.useState) {
  console.error('React useState가 null입니다. 페이지를 새로고침합니다.');
  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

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
  root.render(<App />);
  console.log('React 앱 렌더링 완료');
} catch (error) {
  console.error('React 앱 렌더링 실패:', error);
}
